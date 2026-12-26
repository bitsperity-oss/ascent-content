// Production register separate from the audience-facing films. Re-read the
// MP4, including captions, with proof.py before extracting its sample frames.
// node tools/sight.js --proof [name …] makes a partial register during editing.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, createReadStream } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { direction } from "./series/direction.js";
import { scenes } from "./series/scenes.js";
import { fieldnotes } from "../shared/together/fieldnotes.js";
import { written } from "./captions.js";

const proof = process.argv.includes("--proof");
const subset = new Set(process.argv.slice(2).filter(name => !name.startsWith("--")));
const root = "Filme/Daten";
const cache = ".look/player/sight";
const read = file => readFile(file, "utf8");
const json = async file => JSON.parse(await read(file));
const escape = text => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const pad = n => String(n).padStart(2, "0");
const number = (n, digits = 2) => n.toFixed(digits).replace(".", ",").replace("-", "−");
const clock = frame => `${pad(Math.floor(frame / 1500))}:${pad(Math.floor(frame / 25) % 60)},${pad(frame % 25 * 4)}`;
const list = Object.keys(direction);
const references = work => [...fieldnotes[work].sources, ...(scenes[work].sources ?? [])];
assert.deepEqual(list, Object.keys(fieldnotes));
assert(proof || subset.size === 0);
for (const name of subset) assert(list.includes(name));
await mkdir(cache, { recursive: true });

function collect(name, language, spoken, timing, roll, verify, mix) {
  const keys = Object.keys(spoken);
  const parts = new Map(direction[name].map(([key, movement, refs = [], de, en], i) => {
    const phrase = language === "de" ? de : en;
    const anchors = phrase ? spoken[key].line.indexOf(phrase) : null;
    assert(keys.includes(key) && (i === 0 ? key === keys[0] : keys.indexOf(key) > keys.indexOf(direction[name][i - 1][0])));
    assert(anchors === null || anchors >= 0);
    const sources = refs.map(id => {
      const [work, index] = Array.isArray(id) ? id : [name, id];
      const ref = references(work)[index];
      assert(ref && /^https:\/\//.test(ref[1]));
      return ref;
    });
    return [key, { key, movement, sources, phrase, i: i + 1 }];
  }));
  assert.equal(parts.size, direction[name].length);
  for (const data of [mix.lines, roll.lines, verify.movement]) assert.deepEqual(data.map(line => line.key), keys);
  assert.equal(verify.frames, roll.frames);
  assert.equal(roll.fps, 25);
  let group;
  return keys.map((key, i) => {
    const text = spoken[key].line;
    const delta = verify.movement[i];
    const { begin, duration } = roll.lines[i];
    const dialogue = mix.lines[i];
    const start = Math.round(begin * 25);
    const last = Math.min(delta.until - 2, Math.floor((begin + duration) * 25) - 3);
    group = parts.get(key) ?? group;
    const aim = group.key === key ? group.phrase : undefined;
    let centre = Math.round(begin * 25 + duration * 12.5);
    if (aim) {
      // Inspect a real spoken word in the post-edit alignment. Allow the
      // image six frames after the start of the word to answer the voice.
      const offset = text.indexOf(aim);
      const n = [...text.matchAll(/\S+/gu)].findLastIndex(hit => hit.index <= offset);
      assert(n >= 0 && timing[key][n] != null);
      centre = start + Math.round(timing[key][n] / 4) + 6;
    }
    const contact = Math.max(start + 1, Math.min(last - 1, centre));
    const after = Math.floor((last + delta.until) / 2);
    const samples = [start, contact, last, after];
    assert(samples.every((n, k) => (!k || samples[k-1] < n) && n >= delta.start && n < delta.until));
    return { key, group, text: written(text, language), samples, aim, delta, dialogue };
  });
}

// Read the actual delivered video. One WebP strip per passage. No user
// input, easing or re-rendered data are substituted in the proof.
async function strips(file, sha, folder, lines) {
  const dir = root + "/" + folder;
  await mkdir(dir, { recursive: true });
  const targets = lines.flatMap(line => line.samples);
  assert(targets.every((n, i) => i === 0 || targets[i - 1] < n));
  const select = targets.map(n => `eq(n\\,${n})`).join("+");
  const filters = `select=${select},scale=384:216:flags=lanczos:in_color_matrix=bt709:out_color_matrix=bt601,tile=4x1`;
  const tag = cache + "/" + folder.split("/").at(-1) + ".txt";
  const revision = createHash("sha256").update(sha).update(filters).digest("hex");
  const have = () => lines.every((_, i) => existsSync(dir + "/" + pad(i + 1) + ".webp"));
  if (existsSync(tag) && await read(tag) === revision && have()) return;
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(file)) hash.update(chunk);
  assert.equal(hash.digest("hex"), sha);
  const decoder = process.env.VIDEO_DECODER === "cuvid" ? ["-c:v", "h264_cuvid"] : [];
  execFileSync("ffmpeg", ["-y", "-nostdin", "-v", "error", "-xerror", "-threads", "3", ...decoder, "-i", file, "-map", "0:v:0",
    "-vsync", "0", "-filter_threads", "1", "-vf", "format=yuv420p," + filters, "-frames:v", String(lines.length),
    "-c:v", "libwebp", "-quality", "87", "-compression_level", "3", "-threads", "1", dir + "/%02d.webp"],
  { stdio: "inherit" });
  assert(have());
  await writeFile(tag, revision);
}

const prints = [];
for (const [index, name] of list.entries()) {
  if (subset.size && !subset.has(name)) continue;
  const edition = pad(index + 1);
  const title = (await json(`works/${name}/work.json`)).title;
  const script = await json(`src/${name}/spoken.json`);
  const timing = await json(`src/${name}/timing.json`);
  for (const language of ["de", "en"]) {
    const roll = `.look/roll/${language}/${name}-1080-25-soft/`;
    const audio = `.look/mixes/${language}-export/${name}`;
    const stamp = roll + "proof.json";
    if (proof && !existsSync(stamp)) continue;
    const verify = await json(stamp);
    if (proof && !verify.movement) continue;
    const mix = await json(audio + ".measured.json");
    const levels = await json(audio + ".levels.json");
    const cues = await json(roll + "cues.json");
    assert.equal(verify.language, language);
    assert.equal(verify.name, name);
    assert.deepEqual(verify.warnings, []);
    assert.deepEqual(mix.warnings, []);
    assert.deepEqual(verify.flashes, []);
    const folder = `Szenen/${edition}-${name}-${language}`;
    const lines = collect(name, language, script[language], timing[language], cues, verify, mix);
    await strips(verify.file, verify.sha256, folder, lines);
    prints.push({ name, edition, title: title[language], language, lines, verify, levels, mix, folder });
    console.log("✓", edition, name, language, lines.length, "passages", verify.frames, "frames");
  }
}
assert(prints.length && (proof || prints.length === 2 * list.length));

const base = proof ? "Bildprobe" : "Bildprotokoll";
const csv = [["Folge", "Film", "Sprache", "Szene", "Einstellung", "Passage", "Sprechbeginn (s)",
  "Aussage", "Einsatzwort", "Beginn (Bild)", "Bezug (Bild)", "Ende (Bild)", "Übergang (Bild)",
  "Stärkste Änderung (Bild)", "Mittlere Änderung (RMS)", "Größte Änderung (RMS)",
  "Stimme 1,5 s min (dB)", "Stimme 1,5 s max (dB)", "Tonversatz (ms)", "Fachquellen", "Bildstreifen", "Prüfung"]];
function trace({ levels, verify, lines }) {
  // A 400 ms bar is centred on its window. Do not join the two
  // recordings or warp quiet moments to match the voice.
  const x = t => Math.round(1000 * t / verify.seconds);
  const y = level => Math.round(10 + 3 * (-9 - Math.min(-9, Math.max(-36, level))));
  const path = (data, half) => data.map((level, i) => (i ? "L" : "M") + x((i * levels.hop) + half) + " " + y(level)).join("");
  const bars = lines.map(({ samples }) => `<rect x="${x(samples[0] / 25)}" width="${Math.max(1, x(samples[2] / 25) - x(samples[0] / 25))}" y="97" height="5"/>`).join("");
  return `<svg class="trace" role="img" aria-label="Lautheitsverlauf des fertigen Films. Helle Streifen markieren Sprechpassagen." viewBox="-27 0 1027 108" preserveAspectRatio="none">
    ${[-12, -18, -24, -30].map(level => `<path d="M0 ${y(level)}h1000" stroke="#385058"/><text x="-27" y="${y(level) + 3}">${level}</text>`).join("")}
    <path d="${path(levels.momentary, .20)}" stroke="#77aeb2" opacity=".8" fill="none"/>
    <path d="${path(levels.short, 1.5)}" stroke="#f4cf90" stroke-width="2" fill="none"/>
    <g fill="#e7edd4">${bars}</g>
  </svg>`;
}
const editionLink = print => "f" + print.edition + print.language;
const label = print => print.edition + " · " + print.language.toUpperCase();
const programmes = prints.map(print => {
  const { name, title, edition, language, verify, lines, mix, folder } = print;
  const bars = trace(print);
  const head = `<header id="${editionLink(print)}"><span>${label(print)}</span><h2 lang="${language}">${escape(title)}</h2>
    <p>${clock(verify.frames)} min · ${verify.frames} Bilder · ${lines.length} Aufnahmen · ${verify.captions.count} Untertitel · ${number(mix.integrated, 1)} LUFS · ${number(mix.peak, 1)} dBTP</p>
    ${bars}<p class="small">Gesamtton in LUFS · <span class="fast">400 ms</span> &nbsp; <span class="slow">3 s</span> &nbsp; Sprechzeiten in Weiß</p>
    <a class="up" href="#register">Zum Verzeichnis ↑</a>
  </header>`;
  const parts = lines.map(({ key, group, text, aim, samples, delta, dialogue }, i) => {
    const source = group.sources.length ? group.sources.map(([label, url]) =>
      `<a target="_blank" rel="noopener noreferrer" href="${escape(url)}">${escape(label)} ↗</a>`).join(" · ") : "Filmszene oder Modell";
    const opening = group.key === key ? `<section><b>${edition}.${pad(group.i)}</b>
      <h3>${escape(group.movement)}</h3><div class="refs">${source}</div></section>` : "";
    const visual = folder + "/" + pad(i + 1) + ".webp";
    const time = clock(samples[0]);
    const target = "../" + (proof ? "Vorschau" : "index") + ".html#film=" + name + "&amp;language=" + language + "&amp;passage=" + (i + 1);
    const link = `<a class="time" href="${target}" aria-label="Film ${label(print)}, Passage ${i+1}">${time} ►</a>`;
    const tag = aim ? "„" + escape(aim) + "“" : "Mitte";
    const shift = Math.round(dialogue.late * 1000);
    const ok = Math.abs(shift) <= 42 && dialogue.low >= -2 && dialogue.high <= 2 && dialogue.quiet >= -1.3 && dialogue.loud <= 1;
    assert(ok);
    const brief = `<small>Tonversatz ${shift} ms · Stimme ${number(dialogue.quiet)} bis ${number(dialogue.loud)} dB · Größter Bildwechsel bei ${clock(delta.strongest)} &nbsp; (${number(delta.maximum, 1)} RMS)</small>`;
    csv.push([edition, name, language, group.i, group.movement, key, number(dialogue.at, 4), text,
      aim ?? "", ...samples, delta.strongest, number(delta.mean, 3), number(delta.maximum, 3),
      number(dialogue.quiet), number(dialogue.loud), shift, group.sources.map(pair => pair[1]).join(" "), visual, "Bildfolge und Ton geprüft"]);
    // All four views share one strip. Keep the time under its own frame
    // when the second pair moves to the next line on a small screen.
    const stills = samples.map((n, k) => `<figure>
      <img width="384" height="216" alt="Bild ${k + 1} von 4, Passage ${i+1}" src="${visual}" loading="lazy" decoding="async">
      <figcaption><span>${clock(n)}</span> ${["Stimme", tag, "Ausklang", "Danach"][k]}</figcaption>
    </figure>`).join("");
    return `${opening}<article id="${editionLink(print)}-${key}">
      <p>${link} <span lang="${language}">${escape(text)}</span></p>
      <div class="stills">${stills}</div>${brief}
    </article>`;
  });
  return `<div class="film">${head}${parts.join("")}</div>`;
});
const nav = list.map((name, i) => {
  const group = prints.filter(p => p.name === name);
  if (!group.length) return "";
  const title = group.find(p => p.language === "de")?.title ?? group[0].title;
  return `<li><b>${pad(i + 1)}</b><span>${escape(title)}</span>${group.map(p => `<a href="#${editionLink(p)}">${p.language.toUpperCase()}</a>`).join("")}</li>`;
}).join("");
const css = await read("tools/series/sight.css");
const seen = new Set(prints.map(p => p.name));
const sections = [...seen].reduce((count, name) => count + direction[name].length, 0);
const overall = prints.reduce((count, p) => count + p.verify.frames, 0);
const document = `<!doctype html>
<html lang="de">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Die 39 Minuten · Bildprotokoll</title>
<link rel="icon" href="../Bilder/star.webp"><style>${css}</style></head>
<body><main id="register">
<div class="opening"><img src="../Bilder/star.webp" alt="">bitsperity · Ascent &nbsp; / &nbsp; ${proof ? "Zwischenstand" : "Produktionsunterlagen"}</div>
<h1>Die 39 Minuten</h1>
<p>${sections} Szenen · ${prints.length} Filmfassungen · ${csv.length - 1} Sprechpassagen · ${overall.toLocaleString("de-DE")} geprüfte Einzelbilder</p>
<nav><ol>${nav}</ol></nav>
<div class="guide">
  <p>Jede Zeile führt zur entsprechenden Stelle im Film. Die vier Bilder stammen aus der MP4-Datei. Sie zeigen den Beginn der Stimme, das Bild kurz nach einem ausgewählten Wort oder in der Mitte der Passage, den Ausklang und einen Moment vor dem nächsten Einsatz. Bei einem Wort liegt die Probe sechs Bilder nach dessen Beginn, spätestens kurz vor dem Ausklang.</p>
  <p>Die Bildprüfung erfasst auch die Bilder zwischen den Proben. Für jedes Bild messen wir die quadratische Mittelabweichung der Helligkeit vom vorigen Bild bei 160 × 90 Pixeln. Ein hoher Wert kann Bewegung, einen Schnitt oder eine Lichtänderung anzeigen. Auch ein winziges Detail wie ein wechselndes Siegel verdient eine eigene Sichtung.</p>
  <p>Die Tonspur wird gegen die ursprünglichen Aufnahmen geprüft. Der Bereich in dB bezieht sich auf den Sprachanteil in überlappenden Fenstern von 1,5 Sekunden, der Versatz auf den gemessenen Einsatz im Vergleich zum Bildtakt. Quellen stehen bei der jeweiligen Szene. Alle Messwerte gibt es auch als <a href="${base}.csv">Tabelle</a>.</p>
  <p>Die Prüfungen dokumentieren Technik und Inszenierung. Eine Lernstudie mit Publikum steht aus.</p>
</div>
${programmes.join("\n")}
<footer><a href="#register">Zum Verzeichnis ↑</a></footer>
</main></body></html>`;
const field = value => '"' + String(value).replaceAll('"', '""') + '"';
await writeFile(root + "/" + base + ".csv", "\ufeff" + csv.map(row => row.map(field).join(";")).join("\r\n") + "\r\n");
await writeFile(root + "/" + base + ".html", document);
console.log(base, sections, "scenes", csv.length - 1, "passages", overall, "frames");
