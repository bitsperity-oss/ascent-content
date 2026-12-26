// An entry per printed word, in centiseconds. Speech is aligned after the
// edit so that e.g. a name pronounced slowly doesn't move the next shot.
import { typeset } from "./figures.js";

const marks = typeof __WORDS_AT__ === "undefined" ? {} : __WORDS_AT__;

function wordsOf(text, seconds, timing) {
  return Array.from(text.matchAll(/\S+/gu), (found, i) => ({
    word: found[0], index: found.index,
    at: timing?.[i] != null ? timing[i] / 100 : seconds * found.index / text.length,
  }));
}

/** Time of a character offset or literal phrase in the spoken take. */
export function cue(text, language, key, seconds, phrase) {
  const offset = typeof phrase === "number" ? phrase : text.indexOf(phrase);
  if (!(offset >= 0)) throw new Error("Missing speech cue in " + language + "/" + key + " · " + phrase);
  if (offset >= text.length) return seconds;
  return wordsOf(text, seconds, marks[language]?.[key]).findLast((word) => word.index <= offset)?.at ?? 0;
}

// Plan a whole take at once. Let a break move a few tenths within the
// spoken phrase so that a short, fast clause can borrow a reading beat.
// Keep the exact printed words, including spaces, for the transcript.
const stop = /[.!?…][’”»"]?$/u;
// Keep determiners with nouns, prepositions with their objects, and a
// number with its unit. The same phrasing is used when a film is printed.
const attached = new Set((
  "alle als am an auch auf aus bei beide beim bis das dass dem den denn der die diese diesem diesen dieser dieses " +
  "durch ein eine einem einen einer eines für ihr ihre ihren ihrem im in jede jedem jeden jeder kein keine " +
  "keinem keinen mit nach nur ohne seit seine seinen seinem um und unter vom von vor wenn wie wo zu zum zur über " +
  "dein deine deinen deinem " +
  "a about after an and are as at because before between by can could each every for from has her his if into " +
  "is it’s its must of on one only or our that’s the their these this than to was were what when which who " +
  "why with without would your"
).split(" "));
const unit = /^(?:euro|euros|cents?|sats?|satoshis?|bitcoin|jahre[n]?|tage[n]?|minuten|monate[n]?|prozent|millionen|münzen|stunden|punkte?|years?|days?|minutes?|hours?|percent|million|coins?|thousand|hundred|blocks?|blöcken?|sekunden|seconds?)[,.?!]?$/iu;
const amount = /^(?:\d+(?:[.,]\d+)*|one|two|three|four|five|six|seven|eight|nine|ten|half|ein[es]?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf)$/iu;
export function carry(word, next) {
  return attached.has(word.toLowerCase()) || (amount.test(word) && unit.test(next))
    || (word === "United" && next.startsWith("States"))
    || (word === "checking" && next.startsWith("accounts"))
    || (word === "eigenen," && next === "abgeschirmten")
    || (/^(?:Dezember|December|October|Oktober)$/u.test(word) && /^\d/.test(next))
    || (word === "more" && next.startsWith("point"))
    || (/^(?:lässt|lassen|ließen|lohnt|kann|hat)$/iu.test(word) && next === "sich");
}
const clause = /^(und|and|or|but|aber|denn|als|oder|wo|mit|where|when|that|wenn|weil|bis|dass|ob|wie|how|so|sondern)$/iu;
export function segments(text, seconds, timing, visible = seconds) {
  const all = wordsOf(text, seconds, timing);
  const n = all.length;
  if (!n) return [];
  const best = [];
  best[n] = [{ at: visible, score: 0 }];
  for (let i = n - 1; i >= 0; i--) {
    const start = all[i];
    const starts = i ? [-.36, -.22, -.08, .04, .16, .28, .40].map(d => start.at + d) : [0];
    const candidates = starts.map(at => ({ at, score: Infinity }));
    let stops = 0;
    for (let j = i + 1; j <= n; j++) {
      const after = all[j];
      const last = all[j - 1].word;
      const end = after?.index ?? text.length;
      const size = end - start.index - Number(Boolean(after));
      if (j > i + 1 && size > 65) break;
      const full = !after || stop.test(last);
      const breakCost = full ? 0 : carry(last, after.word) ? 24
        : /[,–—:;]$/u.test(last) || clause.test(after.word) ? 2 : 7;
      const phrase = breakCost + 2.4 + ((size - 41) / 21) ** 2 + 0.065 * Math.max(0, size - 54) ** 2
        + stops * (full ? 2 : 11);
      if (full) stops++;
      for (const here of candidates) for (const next of best[j]) {
        const duration = next.at - here.at;
        if (duration < .3 || next.score === Infinity) continue;
        const rate = size / duration;
        const score = phrase + next.score + 29 * Math.max(0, 1.65 - duration) ** 2
          + 1.9 * Math.max(0, duration - 4.7) ** 2 + 1.6 * Math.max(0, rate - 17.4) ** 2
          + 8 * Math.max(0, rate - 19.5) ** 2 + (i ? 42 * (here.at - start.at + .08) ** 2 : 0);
        if (score < here.score) Object.assign(here, { score, end, j, next });
      }
    }
    best[i] = candidates;
  }
  const parts = [];
  let row = best[0][0];
  for (let i = 0; i < n; ) {
    if (!row?.next) return [{ at: 0, text }];
    parts.push({ at: row.at, text: text.slice(all[i].index, row.end) });
    i = row.j;
    row = row.next;
  }
  return parts;
}

export function captions(text, language, key, seconds, visible, translated = seconds) {
  // On a mid-sentence language change the current voice finishes its
  // thought. Fit the translated words to the time already in the scene.
  const at = marks[language]?.[key];
  const scaled = !translated || translated === seconds ? at : at?.map(t => t * seconds / translated);
  const printed = typeset(text, language, scaled);
  return segments(printed.text, seconds, printed.timing, visible);
}
