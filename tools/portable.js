// Make a portable screening folder. Everything needed for playback travels
// beside index.html. Use --proof while reviewing a partial set of prints.
import { strict as assert } from "node:assert";
import { copyFile, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fieldnotes } from "../shared/together/fieldnotes.js";
import { screening } from "./series/screening.js";
import { makeCredits, makeNotices } from "./series/credits.js";

const proof = process.argv.includes("--proof");
const portrait = process.argv.includes("--portrait");
const folder = "Filme";
const images = folder + "/Bilder";
const read = path => readFile(path, "utf8");
const json = async path => JSON.parse(await read(path));
const root = "shared/together/public/";
const films = [];
const all = Object.keys(fieldnotes);
function seconds(time) {
  const [h, m, s] = time.split(":").map(Number);
  return h * 3600 + m * 60 + s;
}
async function edition(name, language, number) {
  const dir = language === "de" ? "Deutsch" : "English";
  const base = number + "-" + name;
  const path = ".look/roll/" + language + "/" + name + "-1080-25-soft/";
  const file = dir + "/" + base + ".mp4";
  if (proof && (!existsSync(path + "proof.json") || !existsSync(folder + "/" + file))) return;
  const wide = await json(path + "proof.json");
  assert.equal(wide.file, folder + "/" + file);
  assert.deepEqual(wide.warnings, []);
  assert.deepEqual(wide.flashes, []);
  assert.equal(wide.exposure.frames, wide.frames);
  assert.deepEqual(wide.exposure.lost, []);
  const { duration, format, tracks, destination } = await json(path + "encoded.json");
  assert.equal(destination + ".mp4", folder + "/" + file);
  assert.equal((await stat(folder + "/" + file)).size, Number(format.size));
  const spoken = (await json("src/" + name + "/spoken.json"))[language];
  const cues = await json(path + "cues.json");
  assert.deepEqual(cues.lines.map(line => line.key), Object.keys(spoken));
  const times = [0, ...cues.lines.map(line => line.begin)];
  const vtt = await read(folder + "/" + dir + "/CC/" + base + ".vtt");
  const subtitles = vtt.trim().split(/\n\n+/).slice(1).map(block => {
    const [, time, ...lines] = block.split("\n");
    const [start, end] = time.split(" --> ").map(seconds);
    assert(end > start && start >= 0 && end <= duration);
    return [start, end, lines.join("\n")];
  });
  assert.equal(subtitles.length, tracks);
  const copy = { file, duration, times, vtt };
  if (portrait) {
    // One timing map for both screens. Only offer the phone version
    // after proving that its audio packets and captions are identical.
    const vertical = path.replace("/roll/", "/roll/portrait-");
    if (proof && !existsSync(vertical + "proof.json")) return;
    const upright = await json(vertical + "proof.json");
    assert.equal(upright.exposure.frames, upright.frames);
    assert.deepEqual(upright.exposure.lost, []);
    assert.equal(upright.paired, wide.sha256, "The portrait print belongs to another edition of " + name);
    assert.equal(upright.frames, wide.frames);
    assert.equal(upright.seconds, duration);
    assert.deepEqual(upright.warnings, []);
    assert.deepEqual(upright.flashes, []);
    assert(upright.audio && upright.captions.count === tracks);
    copy.portrait = "Hochformat/" + file;
    assert.equal(upright.file, folder + "/" + copy.portrait);
    const encoded = await json(vertical + "encoded.json");
    assert.equal((await stat(upright.file)).size, Number(encoded.format.size));
  }
  return copy;
}

for (const [i, name] of all.entries()) {
  const { title } = await json("works/" + name + "/work.json");
  const editions = {}, question = {};
  const number = String(i + 1).padStart(2, "0");
  for (const language of ["de", "en"]) {
    question[language] = fieldnotes[name][language].question;
    editions[language] = await edition(name, language, number);
  }
  if (proof && !editions.de) continue;
  assert.equal(editions.de.times.length, editions.en?.times.length ?? editions.de.times.length);
  films.push({ name, number, title, question, editions });
}
assert(films.length && (proof || films.length === 18));
const available = ["de", "en"].filter(lang => films.every(film => film.editions[lang]));
assert(proof || available.length === 2);
await mkdir(images, { recursive: true });
for (const name of ["fraunces.woff2", "plex-sans.woff2", "OFL-Fraunces.txt", "OFL-IBM-Plex.txt"]) {
  await copyFile(root + "fonts/" + name, images + "/" + name);
}
await copyFile(root + "star.webp", images + "/star.webp");
for (const film of films) await copyFile("works/" + film.name + "/preview.webp", images + "/" + film.name + ".webp");

const css = (await read("tools/series/style.css")).replaceAll("url(/", "url(Bilder/");
const js = (await Promise.all([
  "shared/together/dusk.js", "tools/series/catalogue.js", "tools/series/local.js",
].map(read))).join("\n");
await makeNotices(folder);
const cinema = !proof && process.argv.includes("--cinema") ? await screening(films) : undefined;
const data = JSON.stringify({ films, available, total: all.length, cinema }).replaceAll("<", "\\u003c");
const book = proof ? "" : '<footer><a id="book" href="Begleitbuch.html"></a><a id="credits" href="Abspann.html"></a><a id="cinema" hidden></a></footer>';
const html = (await read("tools/series/index.html"))
  .replace('<html lang="en">', '<html lang="de">')
  .replaceAll("/star.webp", "Bilder/star.webp")
  .replace('<link rel="stylesheet" href="/style.css">', () => "<style>\n" + css + "\n</style>")
  .replace('<script type="module" src="/main.js"></script>', "")
  .replace("<ol></ol>", "<ol></ol>" + book)
  .replace("</body>", () => '<script type="application/json" id="programme">' + data +
    '</script>\n<script type="module">\n' + js + "\n</script></body>");
await writeFile(folder + (proof ? "/Vorschau.html" : "/index.html"), html);
await makeCredits(folder, films, proof, cinema);
console.log(films.length, "films", available, html.length, "characters");
