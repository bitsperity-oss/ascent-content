// An offline, bilingual companion. Make a proof before all the local
// prints are ready with node tools/guide.js --proof, then run without it.
import assert from "node:assert/strict";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fieldnotes } from "../shared/together/fieldnotes.js";
import { annual as waves } from "../src/drop/figures.js";
import { scenes } from "./series/scenes.js";
import { firstPlate, glossary } from "./series/glossary.js";
import { appendix } from "./series/appendix.js";
import { makeCovers } from "./covers.js";
import { written } from "./captions.js";

const proof = process.argv.includes("--proof");
const read = file => readFile(file, "utf8");
const json = async file => JSON.parse(await read(file));
const root = "Filme", directory = root + "/Bilder";
const prefix = proof ? "Leseprobe" : "Begleitbuch";
const screening = proof ? "Vorschau.html" : "index.html";
const two = n => String(n).padStart(2, "0");
const clock = seconds => two(Math.floor(seconds / 60)) + ":" + two(Math.floor(seconds % 60));
const escape = text => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const films = Object.keys(fieldnotes);
assert.deepEqual(Object.keys(scenes), films);
assert.equal(films.length, 18);
await mkdir(directory, { recursive: true });
if (!["Steg", "Tal"].every(name => existsSync(directory + "/" + name + ".webp")) || process.argv.includes("--covers")) {
  await makeCovers(directory);
}
await mkdir(root + "/Daten", { recursive: true });
for (const name of ["Rechenwege.xlsx", "Schwankungen.csv", "Tagesbewegungen.csv"]) {
  await copyFile("vision/" + name, root + "/Daten/" + name);
}
const source = "shared/together/public/";
for (const file of ["fraunces.woff2", "plex-sans.woff2", "OFL-Fraunces.txt", "OFL-IBM-Plex.txt"]) {
  await copyFile(source + "fonts/" + file, directory + "/" + file);
}
await copyFile(source + "star.webp", directory + "/star.webp");
const records = [];
for (const [i, name] of films.entries()) {
  await copyFile(`${proof ? "src/" + name + "/public" : "works/" + name}/preview.webp`, directory + "/" + name + ".webp");
  const work = await json(`src/${name}/about.json`);
  const spoken = await json(`src/${name}/spoken.json`);
  const scene = scenes[name], data = fieldnotes[name], editions = {};
  const number = two(i + 1);
  assert.equal(scene.moments.length, 3);
  assert.deepEqual(Object.keys(spoken.de), Object.keys(spoken.en));
  let previous = -1;
  for (const [key, de, en] of scene.moments) {
    const j = Object.keys(spoken.de).indexOf(key);
    assert(de && en && j > previous, `${name} / ${key}`);
    previous = j;
  }
  for (const language of ["de", "en"]) {
    const path = `.look/roll/${language}/${name}-1080-25-soft/`;
    if (proof && !existsSync(path + "encoded.json")) continue;
    const { destination, duration } = await json(path + "encoded.json");
    const { lines } = await json(path + "cues.json");
    assert(existsSync(destination + ".mp4"));
    assert.deepEqual(lines.map(line => line.key), Object.keys(spoken[language]));
    editions[language] = { duration, lines };
  }
  records.push({ i, name, number, work, spoken, data, scene, editions });
}

const brand = '<span class="brand"><img alt="" src="Bilder/star.webp"><b>bitsperity</b> Ascent</span>';
const annual = (await read("vision/Schwankungen.csv")).trim().split(/\r?\n/).slice(1).map(row => row.split(",").map(Number));
assert.equal(annual.length, 14);
assert.deepEqual(annual.map(([year, days]) => [year, days]), Array.from({ length: 14 }, (_, i) => {
  const year = 2012 + i;
  return [year, (Date.UTC(year + 1, 0) - Date.UTC(year, 0)) / 86400000];
}));
assert.deepEqual(annual.map(row => row[2]), waves, "Film and book must use the same Bitstamp series");
const book = language => {
  const de = language === "de", j = de ? 0 : 1;
  const title = de ? "Die 39 Minuten" : "The 39 Minutes";
  const toc = de ? "Inhalt" : "Contents";
  const groups = de ? ["Deine Stimme", "Dein Geld", "Was wir gemeinsam bauen"] : ["Your voice", "Your money", "What we build together"];
  const group = i => groups[i < 6 ? 0 : i < 14 ? 1 : 2];
  const parts = ["I", "II", "III"];
  const extras = de ? ["Kaufkraft und Zeit", "Geldmenge und Macht", "Die Wellen im Kurs"] : ["Purchasing power and time", "Money and power", "Waves in the price"];
  const extraKeys = ["time", "power", "waves"];
  const link = (id, text) => `<a href="#${language}-${id}">${text}</a>`;
  const heading = (number, heading, side = title) => `<div class="running"><span>${number} &nbsp;·&nbsp; ${heading}</span><span>${side}</span></div>`;
  const page = (id, number, body, extra = "") => `<section class="page ${extra}" id="${language}-${id}" aria-labelledby="${language}-${id}-title">
    ${body.replace("<h2>", '<h2 id="' + language + '-' + id + '-title">')}
    <footer><span>bitsperity &nbsp; · &nbsp; Ascent</span><span>${link("toc", toc)} &nbsp; / &nbsp; ${two(number)}</span></footer>
  </section>`;
  function sources(refs) {
    return `<div class="sources"><strong>${de ? "Quellen" : "Sources"}</strong>${refs.map(([name, url]) => {
      assert(url.startsWith("https://"));
      return `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(name)}<span aria-hidden="true"> ↗</span></a>`;
    }).join("")}</div>`;
  }
  const cover = `<section class="cover page" id="${language}-front">
    <img class="vista" alt="" src="Bilder/Tal.webp">
    ${brand}
    <div><p>${de ? "Begleitbuch zu 18 Kurzfilmen" : "Field notes for 18 short films"}</p><h1>${title}</h1></div>
    <p>${de ? "Was würdest du mit einem Morgen anfangen,<br>der dir wieder gehört?" : "What would you do with a morning<br>that belonged to you again?"}</p>
  </section>`;
  const total = records.every(f => f.editions[language])
    ? Math.round(records.reduce((sum, f) => sum + f.editions[language].duration, 0) / 60) : null;
  const index = page("toc", 2, heading("18", de ? "Kurzfilme" : "Short films", total ? total + " min" : title) + `
    <h2>${de ? "Ein Weg durch das Tal" : "A path through the valley"}</h2>
    <p class="lead">${de
      ? "Nora kann die Backstube von ihrer Haustür aus sehen. Warum ist das Brot jedes Mal kalt, wenn sie ankommt?"
      : "Nora can see the bakery from her doorstep. Why is the bread cold every time she gets there?"}</p>
    <div class="toc">${groups.map((label, part) => `<div><h3>${parts[part]} &nbsp; ${label}</h3>
      ${records.filter(f => group(f.i) === label).map(({ i, number, work, name }) => link(name, `<span>${number}</span><b>${escape(work.title[language])}</b><span>${two(i + 3)}</span>`)).join("")}
      </div>`).join("")}
      <div><h3>${de ? "Zum Nachschlagen" : "For reference"}</h3>
      ${extras.map((label, i) => link(extraKeys[i], `<span>${["A", "B", "C"][i]}</span><b>${label}</b><span>${21 + i}</span>`)).join("")}
      ${link(firstPlate, `<span>D</span><b>${de ? "Bilderwörterbuch" : "Illustrated glossary"}</b><span>24</span>`)}</div>
    </div>
    <p class="imprint">${de ? "Nora, Mira und die Menschen im Tal sind erfunden. Die Figuren und ihre Rechnungen helfen, reale Zusammenhänge zu prüfen. Historische Daten und Modelle sind getrennt ausgewiesen. Die Reihe verwendet eigens gestaltete synthetische Stimmen. In den Filmen 13 und 18 sind helle Blitze zu sehen."
      : "Nora, Mira and the people of the valley are fictional. Their choices and calculations help us test ideas. Historical data and models are identified separately. Original synthetic voices were designed for the German and English narrations. Films 13 and 18 contain bright flashes."}</p>`, "index");
  function passage(name, key, text) {
    const print = records.find(r => r.name === name).editions[language];
    if (!print) return `<span>${text}</span>`;
    const n = print.lines.findIndex(line => line.key === key);
    assert(n >= 0, name + " / " + key);
    const time = clock(print.lines[n].begin);
    const target = `${screening}#film=${name}&amp;language=${language}&amp;passage=${n + 1}`;
    return `<a href="${target}"><time>${time}</time>${text}</a>`;
  }
  function movie({ i, name, number, work, spoken, scene, data, editions }) {
    const note = data[language], print = editions[language];
    const timed = (key, text) => passage(name, key, text);
    const transcript = Object.entries(spoken[language]).map(([key, { line }]) =>
      `<p>${timed(key, escape(written(line, language)))}</p>`).join("");
    const back = name === "drop" ? 2 : name === "breaks" ? 1 : ["hold", "morning"].includes(name) ? 0 : -1;
    const aside = back < 0 ? "" : `<p class="cross">${link(extraKeys[back], extras[back] + " &nbsp; → &nbsp; " + (21 + back))}</p>`;
    const light = work.warning ? (de ? " · Enthält helle Blitze" : " · Contains bright flashes") : "";
    return page(name, i + 3, heading(number, group(i) + light, print ? clock(print.duration) : title) + `
      <header><img src="Bilder/${name}.webp" alt="">
        <div><h2>${escape(work.title[language])}</h2><p>${escape(note.question)}</p></div>
      </header>
      <div class="markers">${scene.moments.map(([key, german, english]) => timed(key, escape(de ? german : english))).join("")}</div>
      <p class="lead">${escape(note.simple)}</p>
      <div class="columns">
        <div><h3>${de ? "Beim zweiten Hinsehen" : "Look again"}</h3>
          <p>${escape(note.detail)}</p><p class="prompt">${escape(note.tryIt)}</p>${aside}</div>
        <div><h3>${escape(scene.title[j])}</h3>
          <p>${escape(scene.detail[j])}</p><p>${escape(scene.note[j])}</p></div>
      </div>
      <details class="transcript"><summary>${de ? "Gesprochenen Text lesen" : "Read the narration"}</summary>${transcript}</details>
      ${sources([...data.sources, ...(scene.sources ?? [])])}`, "film");
  }
  const more = appendix({ de, annual, extras, extraKeys, page, heading, link, passage });
  const lexicon = glossary({ de, records, page, heading, link, escape });
  const back = `<section class="cover page back" id="${language}-back">
    <img class="vista" alt="" src="Bilder/Steg.webp">
    <p>${de ? "Am nächsten freien Morgen<br>nimmt sie den langen Weg." : "On her next morning off,<br>she takes the long way."}</p>
    ${brand}
  </section>`;
  return `<main class="${language}" lang="${language}">${cover}${index}${records.map(movie).join("")}${more}${lexicon}${back}</main>`;
};
const ui = await read("tools/series/guide.html");
const css = await read("tools/series/guide.css");
const document = ui.replace("/* stylesheet */", () => css)
  .replace("<!-- content -->", () => book("de") + book("en"))
  .replaceAll("index.html#", screening + "#");
await writeFile(root + "/" + prefix + ".html", document);
console.log(prefix, "·", records.length, "films ·", 2 * records.length * 3, "passages");
