// The narrator, the numbered steps and the sentence to take home. For people who hear of all this for the first time.
// const teller = createTeller(film, sound, words, times); await teller.tell("problem"); teller.step(1, "stepAsk");
// `times` is voice.json, written by shared/together/speak.py: seconds per line and language. The sound of a line is voice/<language>/<line>.mp3.
import { createReader } from "./reader.js";
import { cue } from "./timing.js";

export function createTeller(film, sound, words, times) {
  const heard = new Map();
  const clock = sound.inside.audio;
  film.followAudio(clock);
  let speaking, endsAt;
  const unfinished = () => speaking && !film.seeking && sound.isAwake && clock.currentTime < endsAt;
  let latestSteps;
  let turn = 0;

  const fetched = (language, key) => {
    const file = `voice/${language}/${key}.mp3`;
    if (!heard.has(file)) {
      heard.set(file, (async () => {
        const answer = await fetch(file);
        if (!answer.ok) throw new Error(`${file} is missing`);
        return sound.inside.audio.decodeAudioData(await answer.arrayBuffer());
      })().catch((error) => console.warn(error.message)));
    }
    return heard.get(file);
  };
  const reader = createReader(film, sound, words, times, fetched);
  const next = (key) => {
    const keys = Object.keys(times[words.language]);
    const start = Math.max(0, keys.indexOf(key));
    for (const line of keys.slice(start, start + 3)) void fetched(words.language, line);
  };
  next();
  for (const name of __CUES__) void sound.load(name);
  const quiet = () => {
    speaking?.stop();
    speaking = undefined;
  };
  async function speak(key) {
    const mine = ++turn;
    quiet();
    const began = film.time;
    const buffer = await fetched(words.language, key);
    if (mine !== turn || !buffer || film.seeking) return;
    const { audio, out } = sound.inside;
    // The main context may still be awaiting the browser's first gesture.
    // If playback is unlocked halfway through a line, join it at that word.
    if (!sound.isAwake) await film.until(() => mine !== turn || sound.isAwake, buffer.duration);
    const offset = film.time - began;
    if (mine !== turn || offset >= buffer.duration || !sound.isAwake) return;
    speaking = new AudioBufferSourceNode(audio, { buffer });
    speaking.connect(out);
    speaking.start(0, offset);
    endsAt = audio.currentTime + buffer.duration - offset;
  }

  const row = Object.assign(document.createElement("ol"), { id: "together-steps", hidden: true });
  document.body.append(row);
  function steps(keys, now) {
    latestSteps = { keys, now };
    row.hidden = false;
    row.replaceChildren(...keys.map((key, i) => {
      const one = Object.assign(document.createElement("li"), { textContent: words.of(key) });
      one.dataset.order = String(i + 1).padStart(2, "0");
      if (i + 1 === now) one.setAttribute("aria-current", "step");
      else if (i + 1 < now) one.className = "done";
      return one;
    }));
    requestAnimationFrame(() => row.classList.add("shown"));
  }
  words.onChange(() => {
    // Do not cut speech on a language change. The new subtitles appear
    // immediately and the next complete passage uses the new voice.
    next(reader.current);
    if (latestSteps) steps(latestSteps.keys, latestSteps.now);
  });
  // Lines that are spoken as well may be smaller, and leave more of the picture free.
  document.getElementById("together-line").classList.add("told");

  return {
    /** Loads the lines that come next, so that no line waits for its sound. */
    ready: (...keys) => keys.forEach((key) => void fetched(words.language, key)),
    at(key, phrase) {
      return cue(words.of(key), words.language, key, times[words.language][key], phrase);
    },
    /** Says a line and shows it. The promise is kept when it is said, with or without sound. `rest`: seconds of silence after it. */
    async tell(key, { at, rest = 0.25, fill, isShown = true } = {}) {
      // Shader compilation or a delayed decode can consume the rest
      // between two takes. Preserve the final syllable in that case too.
      if (unfinished()) await film.until(() => !unfinished());
      const long = times[words.language]?.[key];
      if (!long) throw new Error(`Nobody has spoken the line ${key}`);
      reader.current = key;
      next(key);
      void speak(key);
      // What stands in the picture already need not be shown once more.
      await (isShown ? words.say(key, { seconds: long + rest, at, fill, spokenFor: long, times }) : film.wait(long + rest));
    },
    /** Shows step `now` of the steps, each a short name. The ones before stay, the ones after are still pale. */
    steps,
    noSteps() {
      latestSteps = undefined;
      row.classList.remove("shown");
    },
    stop() {
      turn++;
      quiet();
    },
  };
}
