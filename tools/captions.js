// Subtitles for a fixed-size screening print. Ascent can wrap the same
// phrases to fit the phone, even after turning it during a sentence.
import assert from "node:assert/strict";
import { carry, segments } from "../shared/together/timing.js";
import { typeset, written } from "../shared/together/figures.js";
export { written };

export function wrap(line) {
  if (line.length <= 39) return line;
  const parts = Array.from(line.matchAll(/ /g), match => {
    const left = line.slice(0, match.index);
    const right = line.slice(match.index + 1);
    const length = Math.max(left.length, right.length);
    const last = left.split(" ").at(-1), next = right.split(" ")[0];
    const stranded = carry(last, next);
    const split = /^(?:als|aber|bei|in|weil|bis|wenn|und|ob|der|wer|wie|die|für|von|vor|or|but|by|when|with|for|from|if|into|and|to)$/iu.test(next);
    const score = length + (stranded ? 13 : 0) - (/[.!?]$/.test(left) ? 10 : /[,:]$/.test(left) ? 7 : split ? 3 : 0)
      + 3 * Math.max(0, length - 39) + 22 * Math.max(0, length - 40);
    return { score, pair: left + "\n" + right };
  });
  return parts.sort((a, b) => a.score - b.score)[0]?.pair ?? line;
}

export function printCaptions(cues, spoken, timing, language) {
  const clean = text => text.replace(/\s+/gu, " ").trim();
  const result = [];
  const { fps, changes } = cues;
  assert.deepEqual(cues.lines.map(line => line.key), Object.keys(spoken));
  for (const [i, line] of cues.lines.entries()) {
    const key = line.key;
    const source = spoken[key];
    const visible = changes.filter(change => change.key === key);

    assert.equal(source.line.match(/\S+/gu).length, timing[key].length, key + " needs word marks");
    const { text, timing: printed } = typeset(source.line, language, timing[key]);
    // Older picture takes use written-out numbers. Both representations
    // have to agree with the exact words in the final voice recording.
    const picture = clean(visible.map(c => c.text).join(" "));
    assert(picture === clean(text) || picture === clean(source.line), "Caption drift at " + key);
    const start = visible[0].n;
    const next = cues.lines[i + 1];
    // Leave room to finish reading across a natural breath. The voice
    // and sound effects always stay on the original performance clock.
    const till = next ? Math.round((next.begin - next.offset) * fps) - 2 : cues.end;
    const end = Math.min(till, start + Math.round((source.seconds + .84) * fps));
    const duration = (end - start) / fps;
    const pieces = segments(text, source.seconds, printed, duration);
    const frames = pieces.map(piece => start + Math.round(piece.at * fps));
    frames.push(end);
    for (const [j, piece] of pieces.entries()) {
      const n = frames[j], stop = frames[j + 1];
      assert(stop > n && (!result.length || result.at(-1).end <= n));
      result.push({ key, n, end: stop, text: wrap(piece.text.trim()) });
    }
    assert.equal(clean(result.filter(r => r.key === key).map(r => r.text).join(" ")), clean(text));
  }
  return result;
}
