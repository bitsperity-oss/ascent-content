// Make the continuous cut available only when it belongs to these prints.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";

const json = async file => JSON.parse(await readFile(file, "utf8"));

export async function screening(films) {
  const versions = {};
  for (const language of ["de", "en"]) {
    const path = ".look/cinema/" + language + "/screening/";
    const report = await json(path + "proof.json");
    const [, ...cuts] = await json(path + "edit.json");
    const file = language === "de" ? "Kino/Die-39-Minuten.mp4" : "Kino/The-39-Minutes.mp4";
    assert.equal(report.language, language);
    assert.equal(report.file, "Filme/" + file);
    assert.equal(report.size, (await stat(report.file)).size);
    assert.deepEqual(report.warnings, []);
    assert.equal(cuts.length, 18);
    assert.equal(report.shots.length, cuts.length);
    assert.equal(report.chapters.length, cuts.length);
    let tracks = 0;
    for (const [i, film] of films.entries()) {
      const cut = cuts[i], shot = report.shots[i];
      const roll = ".look/roll/" + language + "/" + film.name + "-1080-25-soft/";
      const source = await json(roll + "proof.json");
      assert.equal(cut.sha256, source.sha256);
      assert.equal(cut.name, film.name);
      assert.equal(shot.name, film.name);
      assert.equal(cut.title, report.chapters[i].tags.title);
      assert.equal(cut.lines, shot.lines.length);
      assert.equal(cut.at, shot.at);
      assert.equal(cut.file, "Filme/" + film.editions[language].file);
      tracks += source.captions.count;
    }
    assert.equal(report.captions.count, tracks);
    assert.equal(cuts.at(-1).at + cuts.at(-1).frames, report.frames);
    const hash = createHash("sha256");
    for await (const part of createReadStream(report.file)) hash.update(part);
    assert.equal(hash.digest("hex"), report.sha256);
    versions[language] = { file, seconds: report.frames / 25 };
  }
  return versions;
}
