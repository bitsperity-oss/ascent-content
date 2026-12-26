// An author can run this on a clean build without a browser or local recordings.
// The real film, audio levels and exact cut points are checked separately.
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";
import { printCaptions } from "./captions.js";
import { fieldnotes } from "../shared/together/fieldnotes.js";
import { direction } from "./series/direction.js";
import { scenes } from "./series/scenes.js";

const json = async file => JSON.parse(await readFile(file, "utf8"));
const names = Object.keys(fieldnotes);
assert.equal(names.length, 18);
assert.deepEqual(Object.keys(scenes), names);
assert.deepEqual(Object.keys(direction), names);

for (const name of names) {
  test(name + " · both sets of speech, word marks and printed captions", async () => {
    const source = "src/" + name + "/";
    const box = "works/" + name + "/";
    const spoken = await json(source + "spoken.json");
    const lengths = await json(source + "voice.json");
    const marks = await json(source + "timing.json");
    const keys = Object.keys(spoken.de);
    assert.deepEqual(Object.keys(spoken.en), keys);
    for (const [k] of scenes[name].moments) assert(keys.includes(k), "Book marker " + k);
    for (const [k, , , de, en] of direction[name]) {
      assert(keys.includes(k), "Missing scene " + k);
      if (de || en) {
        assert(de && spoken.de[k].line.includes(de), "German cue " + k);
        assert(en && spoken.en[k].line.includes(en), "English cue " + k);
      }
    }
    for (const lang of ["de", "en"]) {
      const voices = box + "voice/" + lang + "/";
      assert.deepEqual((await readdir(voices)).filter(file => file.endsWith(".mp3")).sort(), keys.map(key => key + ".mp3").sort());
      assert.deepEqual(Object.keys(marks[lang]), keys);
      assert.deepEqual(Object.keys(lengths[lang]), keys);
      // Put each take on a 25 fps clock with one normal breath between
      // takes. Actual Web Audio clock boundaries still need a playback pass.
      let begin = 1;
      const lines = [], changes = [], fps = 25;
      for (const key of keys) {
        const { line, seconds } = spoken[lang][key];
        const id = name + "/" + lang + "/" + key;
        assert.equal(lengths[lang][key], seconds, id);
        assert(seconds > 0 && line.trim(), id);
        const timing = marks[lang][key];
        assert.equal(timing.length, line.match(/\S+/gu).length, id);
        // The aligner may give two adjacent words the same onset.
        for (const [i, stamp] of timing.entries()) {
          assert(Number.isInteger(stamp) && stamp >= (timing[i - 1] ?? 0) && stamp / 100 <= seconds, id);
        }
        lines.push({ key, begin, offset: 0 });
        changes.push({ key, n: Math.round(begin * fps), text: line });
        begin += seconds + .85;
      }
      const cues = { fps, lines, changes, end: Math.round(begin * fps) };
      const captions = printCaptions(cues, spoken[lang], marks[lang], lang);
      for (const { key, text, n, end } of captions) {
        const row = text.split("\n");
        // The wrapper aims for 39 and allows a 40th character to keep a phrase together.
        assert(row.length <= 2 && row.every(line => line.length <= 40), key + " · " + text);
        assert(text.length * fps <= (end - n) * 20, key + " · " + text);
      }
    }
  });
}
