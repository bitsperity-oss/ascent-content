// The audio report and the portable shelf must refer to the same projection.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { makeProgramme } from "./programme.js";

const json = async file => JSON.parse(await readFile(file, "utf8"));

export async function continuous(language, names) {
  const path = ".look/cinema/" + language + "/screening/";
  const report = await json(path + "proof.json");
  const [opening, ...cuts] = await json(path + "edit.json");
  const file = language === "de" ? "Kino/Die-39-Minuten.mp4" : "Kino/The-39-Minutes.mp4";
  assert.equal(report.language, language);
  assert.equal(report.file, "Filme/" + file);
  assert.equal(report.size, (await stat(report.file)).size);
  assert.deepEqual(report.warnings, []);
  assert(Math.abs(report.integrated + 16) <= 1 && report.peak <= -2);
  assert.equal(names.length, 18);
  assert.equal(cuts.length, names.length);
  assert.equal(report.shots.length, cuts.length);
  assert.equal(report.chapters.length, cuts.length);
  let tracks = 0;
  let next = opening.frames;
  for (const [i, name] of names.entries()) {
    const cut = cuts[i], shot = report.shots[i], chapter = report.chapters[i];
    const roll = ".look/roll/" + language + "/" + name + "-1080-25-soft/";
    const source = await json(roll + "proof.json");
    assert.equal(cut.sha256, source.sha256);
    assert.equal(cut.file, source.file);
    assert.equal(cut.name, name);
    assert.equal(shot.name, name);
    assert.equal(cut.title, chapter.tags.title);
    assert.equal(cut.lines, shot.lines.length);
    assert.equal(cut.at, shot.at);
    assert.equal(cut.at, next);
    assert.equal(chapter.time_base, "1/1000");
    assert.equal(chapter.start, i ? 40 * next : 0);
    next += cut.frames;
    assert.equal(chapter.end, 40 * next);
    tracks += source.captions.count;
  }
  assert.equal(report.captions.count, tracks);
  assert.equal(next, report.frames);
  const hash = createHash("sha256");
  for await (const part of createReadStream(report.file)) hash.update(part);
  assert.equal(hash.digest("hex"), report.sha256);
  return { report, cuts, opening, file };
}

export async function screening(films) {
  const versions = {};
  for (const language of ["de", "en"]) {
    const { report, cuts, opening, file } = await continuous(language, films.map(f => f.name));
    for (const [i, film] of films.entries()) {
      assert.equal(cuts[i].file, "Filme/" + film.editions[language].file);
    }
    const sheet = await makeProgramme(report, cuts, opening);
    assert.equal(sheet, "Filme/" + file.replace(/\.mp4$/, ".html"));
    versions[language] = { file, programme: sheet.slice("Filme/".length), seconds: report.frames / 25 };
  }
  return versions;
}
