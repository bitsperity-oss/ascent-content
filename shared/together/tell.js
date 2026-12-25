// The narrator, the numbered steps and the sentence to take home. For people who hear of all this for the first time.
// const teller = createTeller(film, sound, words, times); await teller.tell("problem"); teller.step(1, "stepAsk");
// `times` is voice.json, written by shared/together/speak.py: seconds per line and language. The sound of a line is voice/<language>/<line>.mp3.
const VOICE = 0.55;

export function createTeller(film, sound, words, times) {
  const heard = new Map();
  let speaking;
  let turn = 0;

  const fetched = (language, key) => {
    const file = `voice/${language}/${key}.mp3`;
    if (!heard.has(file)) {
      heard.set(file, (async () => {
        const answer = await fetch(file);
        if (!answer.ok) throw new Error(`${file} is missing`);
        return new OfflineAudioContext(1, 1, 48000).decodeAudioData(await answer.arrayBuffer());
      })().catch((error) => console.warn(error.message)));
    }
    return heard.get(file);
  };
  const quiet = () => {
    speaking?.stop();
    speaking = undefined;
  };
  async function speak(key) {
    const mine = ++turn;
    quiet();
    const buffer = await fetched(words.language, key);
    if (mine !== turn || !buffer || !sound.isAwake) return;
    const { audio, out, gain } = sound.inside;
    speaking = new AudioBufferSourceNode(audio, { buffer });
    speaking.connect(gain(VOICE, out));
    speaking.start();
    sound.duck(true);
    speaking.onended = () => mine === turn && sound.duck(false);
  }

  const row = Object.assign(document.createElement("ol"), { id: "together-steps", hidden: true });
  document.body.append(row);
  // Lines that are spoken as well may be smaller, and leave more of the picture free.
  document.getElementById("together-line").classList.add("told");

  return {
    /** Loads the lines that come next, so that no line waits for its sound. */
    ready: (...keys) => keys.forEach((key) => void fetched(words.language, key)),
    /** Says a line and shows it. The promise is kept when it is said, with or without sound. `rest`: seconds of silence after it. */
    async tell(key, { at, rest = 0.25, fill, isShown = true } = {}) {
      const long = times[words.language]?.[key];
      if (!long) throw new Error(`Nobody has spoken the line ${key}`);
      void speak(key);
      // What stands in the picture already need not be shown once more.
      await (isShown ? words.say(key, { seconds: long + rest, at, fill }) : film.wait(long + rest));
    },
    /** Shows step `now` of the steps, each a short name. The ones before stay, the ones after are still pale. */
    steps(keys, now) {
      row.hidden = false;
      row.replaceChildren(...keys.map((key, i) => {
        const one = Object.assign(document.createElement("li"), { textContent: words.of(key) });
        if (i + 1 === now) one.setAttribute("aria-current", "step");
        else if (i + 1 < now) one.className = "done";
        return one;
      }));
      requestAnimationFrame(() => row.classList.add("shown"));
    },
    noSteps() {
      row.classList.remove("shown");
    },
    stop() {
      turn++;
      quiet();
      sound.duck(false);
    },
  };
}
