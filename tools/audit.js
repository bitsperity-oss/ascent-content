// Make a listening report only from actual measurements and proven final files.
// --proof is a working print and skips editions with unfinished measurements.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, createReadStream } from "node:fs";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { fieldnotes } from "../shared/together/fieldnotes.js";
import { captureVersion } from "./capture-version.js";
import { continuous } from "./series/screening.js";

const proof = process.argv.includes("--proof");
const portrait = process.argv.includes("--portrait");
const folder = proof ? ".look/player/audio" : "Filme";
const data = folder + "/Daten";
await mkdir(data, { recursive: true });
const read = file => readFile(file, "utf8");
const json = async file => JSON.parse(await read(file));
const digest = async file => {
  const sha = createHash("sha256");
  for await (const part of createReadStream(file)) sha.update(part);
  return sha.digest("hex");
};
const low = (list, key) => Math.min(...list.map(row => row[key]));
const high = (list, key) => Math.max(...list.map(row => row[key]));
const sum = (list, key) => list.reduce((total, row) => total + row[key], 0);
const pad = value => String(value).padStart(2, "0");
const number = (value, places = 1) => (value || 0).toLocaleString("de-DE", { minimumFractionDigits: places, maximumFractionDigits: places }).replace("-", "−");
const clock = seconds => pad(Math.floor(seconds / 60)) + ":" + pad(Math.floor(seconds % 60));
const escape = text => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
async function csv(name, list) {
  const field = value => typeof value === "number" ? String(value).replace(".", ",") : '"' + String(value ?? "").replaceAll('"', '""') + '"';
  const lines = [Object.keys(list[0]), ...list.map(row => Object.values(row))];
  await writeFile(`${data}/${name}.csv`, "\ufeff" + lines.map(line => line.map(field).join(";")).join("\r\n") + "\r\n");
}

// Keep the identity of the actual recording even after correcting a
// reference in the reader. A replay verifies timing, never a new picture.
async function confirmTiming(path, source, version, film, script) {
  const replay = await json(path + "timing-proof.json");
  assert.deepEqual(replay, {
    source, version, cues: await digest(path + "cues.json"),
    frames: film.frames, voices: Object.keys(script).length, captions: film.captions.count,
  }, path + " · repeat the timing comparison with VERIFY_CUES=1");
}

const master = await json(".look/voice-check.json");
const voices = new Map(master.map(row => [row.file, row]));
assert.equal(voices.size, master.length);
const list = Object.keys(fieldnotes);
assert.equal(list.length, 18);
const cuts = [], takes = [], analysed = new Set();

for (const language of ["de", "en"]) {
  for (const [i, name] of list.entries()) {
    const number = i + 1;
    const script = (await json(`src/${name}/spoken.json`))[language];
    const title = (await json(`works/${name}/work.json`)).title[language];
    const roll = `.look/roll/${language}/${name}-1080-25-soft/`;
    const native = `.look/mixes/${language}/${name}.measured.json`;
    const output = `.look/mixes/${language}-export/${name}.measured.json`;
    if (proof && ![native, output, roll + "proof.json"].every(existsSync)) continue;
    const a = await json(native), b = await json(output), video = await json(roll + "proof.json");
    if (proof && a.output !== "Ascent") continue;
    assert.equal(a.output, "Ascent");
    const performed = await read(roll + "version.txt");
    const current = await captureVersion(name);
    if (!proof && performed !== current) {
      await confirmTiming(roll, performed, current, video, script);
    }
    if (!proof) {
      const session = await json(`.look/mixes/${language}/${name}.json`);
      assert.equal(a.player, await digest(`works/${name}/main.js`), "Play the latest version of " + name + " in " + language);
      assert.equal(a.player, session.player);
      for (const voice of session.lines) {
        assert(voice.offset < .15 && voice.end >= voice.begin + voice.duration - .2, "Interrupted " + name + " " + voice.key);
      }
    }
    assert.equal(b.output, "MP4");
    const keys = Object.keys(script);
    for (const mix of [a, b]) {
      assert.equal(mix.language, language);
      assert.equal(mix.film, name);
      assert.deepEqual(mix.warnings, []);
      assert.deepEqual(mix.lines.map(item => item.key), keys);
      assert(Math.abs(mix.integrated + 16) <= 1 && mix.peak <= -2);
      for (const row of mix.lines) {
        assert(row.low >= -2 && row.high <= 2 && row.quiet >= -1.3 && row.loud <= 1);
      }
    }
    const file = `Filme/${language === "de" ? "Deutsch" : "English"}/${pad(number)}-${name}.mp4`;
    assert.equal(video.file, file);
    assert.deepEqual(video.warnings, []);
    assert.equal(video.frames, Math.round(video.seconds * 25));
    assert.equal(video.exposure.frames, video.frames);
    assert.deepEqual(video.exposure.lost, [], name + " · review clipped shadows and light");
    assert(Math.abs(b.seconds - video.seconds) < .043);
    assert(video.captions.maxCps <= 20 && video.captions.rows <= 2);
    assert.deepEqual(video.flashes, [], `${name} · review isolated flash`);
    assert.equal(await digest(file), video.sha256, `${file} changed since proof`);
    const alternate = {};
    if (portrait) {
      const second = roll.replace("/roll/", "/roll/portrait-");
      if (proof && !existsSync(second + "proof.json")) continue;
      const tall = await json(second + "proof.json");
      assert.equal(tall.paired, video.sha256);
      assert.equal(tall.file, file.replace("Filme/", "Filme/Hochformat/"));
      assert.equal(tall.frames, video.frames);
      assert.equal(tall.exposure.frames, tall.frames);
      assert.deepEqual(tall.exposure.lost, [], name + " · review portrait shadows and light");
      assert.equal(tall.seconds, video.seconds);
      const upright = await read(second + "version.txt");
      if (upright !== current) {
        // Only a matched pair from the same earlier production can use
        // this path. Verify the upright cues independently of the wide ones.
        assert(!proof && upright === performed, "Rebuild the portrait of " + name);
        await confirmTiming(second, upright, current, tall, script);
      }
      assert.match(tall.audio, /^[0-9a-f]{64}$/);
      assert.deepEqual(tall.warnings, []);
      assert.deepEqual(tall.flashes, [], name + " · review portrait flash");
      assert.deepEqual(tall.captions, video.captions);
      assert.equal(await digest(tall.file), tall.sha256);
      const phone = await json(output.replace("/mixes/", "/mixes/portrait-"));
      // Even matching packet streams can be placed at different times by
      // the container. Measure the decoded passages in both copies.
      for (const key of ["language", "film", "output", "integrated", "peak", "seconds", "lines", "warnings"]) {
        assert.deepEqual(phone[key], b[key], name + " · mobile audio · " + key);
      }
      alternate["Hochformat Bytes"] = (await stat(tall.file)).size;
      alternate["Fassung bei Aufnahme Hochformat"] = upright;
      alternate["Zeitvergleich Hochformat"] = upright === current ? "Gleiche Fassung" : "Erneut durchlaufen";
      alternate["SHA256 Hochformat MP4"] = tall.sha256;
      alternate["SHA256 Ton in beiden Bildformaten (AAC)"] = tall.audio;
    }
    const recordings = [];
    for (const [k, key] of keys.entries()) {
      const first = a.lines[k], last = b.lines[k];
      const file = `works/${name}/voice/${language}/${key}.mp3`;
      const voice = voices.get(file);
      assert(voice && Math.abs(voice.LUFS + 18) <= .301 && voice.dBTP <= -3.4, file);
      assert(!voice.speech || voice.speech.spread <= 4, file);
      assert(Math.abs(last.late) <= .042);
      assert(!analysed.has(file));
      analysed.add(file);
      recordings.push(voice);
      const current = `src/${name}/public/voice/${language}/${key}.mp3`;
      const sha = await digest(file);
      assert.equal(sha, await digest(current), `Rebuild ${file}`);
      takes.push({
        Folge: number, Werk: name, Sprache: language, Satz: key, "Start MP4 (s)": last.at,
        "Stimme mono (LUFS)": voice.LUFS, "Stimme mono (dBTP)": voice.dBTP,
        "Aktive Fenster 2 s": voice.speech?.windows || 0,
        "Aktiv min (dB K)": voice.speech?.quiet, "Aktiv max (dB K)": voice.speech?.loud,
        "Ascent min 0,5 s (dB)": first.low, "Ascent max 0,5 s (dB)": first.high,
        "Ascent min 1,5 s (dB)": first.quiet, "Ascent max 1,5 s (dB)": first.loud,
        "MP4 min 0,5 s (dB)": last.low, "MP4 max 0,5 s (dB)": last.high,
        "MP4 min 1,5 s (dB)": last.quiet, "MP4 max 1,5 s (dB)": last.loud,
        "MP4 Zeitversatz (ms)": Math.round(last.late * 1000), "SHA256 MP3": sha,
      });
    }
    const lines = [...a.lines, ...b.lines];
    cuts.push({
      Folge: number, Werk: name, Sprache: language, Titel: title, Sekunden: video.seconds,
      Bilder: video.frames, Bytes: (await stat(file)).size, Sprachaufnahmen: keys.length,
      "Stimme min (LUFS)": low(recordings, "LUFS"), "Stimme max (LUFS)": high(recordings, "LUFS"),
      "Ascent (LUFS)": a.integrated, "Ascent (dBTP)": a.peak, "MP4 (LUFS)": b.integrated, "MP4 (dBTP)": b.peak,
      "Min 0,5 s (dB)": low(lines, "low"), "Max 0,5 s (dB)": high(lines, "high"),
      "Min 1,5 s (dB)": low(lines, "quiet"), "Max 1,5 s (dB)": high(lines, "loud"),
      Untertitel: video.captions.count, "Zeichen pro Sekunde max": video.captions.maxCps,
      "SHA256 MP4": video.sha256, "SHA256 Ascent main.js": a.player,
      "Fassung bei Aufnahme": performed, "Fassung bei Abnahme": current,
      Zeitvergleich: performed === current ? "Gleiche Fassung" : proof ? "Arbeitsstand" : "Erneut durchlaufen",
      ...alternate,
    });
    console.log(language, pad(number), name, a.integrated, b.integrated, low(lines, "quiet"), high(lines, "loud"));
  }
}
assert(cuts.length && (proof || cuts.length === 2 * list.length));
if (!proof) assert.equal(analysed.size, master.length);
// Each continuous film is mixed from the uncompressed performances and
// encoded again. Measure the delivery file, including its own encoder delay.
const projections = {};
const cinema = process.argv.includes("--cinema");
if (cinema) {
  assert(!proof, "A projection needs the complete series");
  for (const language of ["de", "en"]) {
    const { report, cuts: chapters } = await continuous(language, list);
    projections[language] = report;
    const rows = cuts.filter(row => row.Sprache === language);
    for (const [i, shot] of report.shots.entries()) {
      const row = rows[i], chapter = chapters[i];
      const passages = takes.filter(t => t.Sprache === language && t.Werk === shot.name);
      assert.equal(row.Werk, shot.name);
      assert.equal(row["SHA256 MP4"], chapter.sha256);
      assert.deepEqual(shot.lines.map(item => item.key), passages.map(t => t.Satz));
      for (const [j, item] of shot.lines.entries()) {
        // item.at starts at this chapter's first source frame. Chapter
        // one's navigation marker also includes the preceding title.
        const at = shot.at / 25 + item.at;
        const line = passages[j];
        const expected = line["Start MP4 (s)"] + (shot.at - chapter.first) / 25;
        assert(Math.abs(at - expected) < .043 && Math.abs(item.late) <= .042);
        assert(item.at >= 0 && item.at < chapter.frames / 25);
        assert(item.low >= -2 && item.high <= 2 && item.quiet >= -1.3 && item.loud <= 1);
        Object.assign(line, {
          "Start Kino (s)": Number(at.toFixed(4)),
          "Kino min 0,5 s (dB)": item.low, "Kino max 0,5 s (dB)": item.high,
          "Kino min 1,5 s (dB)": item.quiet, "Kino max 1,5 s (dB)": item.loud,
          "Kino Zeitversatz (ms)": Math.round(item.late * 1000),
        });
      }
      Object.assign(row, {
        "Kapitelmarke Kino (s)": report.chapters[i].start / 1000,
        "Erstes Filmbild Kino (s)": shot.at / 25, "Bilder Kino ohne Vorspann": chapter.frames,
        "Verglichene Kinobilder": shot.pictures, "Bildvergleich Kino (SSIM Mittel)": shot.mean,
        "Bildvergleich Kino (SSIM Minimum)": shot.low, "Zeitpunkt des Minimums im Kino (s)": shot.frame / 25,
        "Kino min 1,5 s (dB)": low(shot.lines, "quiet"), "Kino max 1,5 s (dB)": high(shot.lines, "loud"),
        "Kinofassung gesamt (LUFS)": report.integrated, "Kinofassung gesamt (dBTP)": report.peak,
        "SHA256 Kinofassung": report.sha256,
      });
    }
  }
}
await csv("Tonspuren", takes);
await csv("Filmpruefung", cuts);

const before = (await read("vision/Sprachmessung-0603b8c.csv")).trim().split(/\r?\n/).slice(1).map(row => {
  const [, name, lang, id, , level] = row.split(";");
  return { name, lang, id, LUFS: Number(level.replace(",", ".")) };
});
assert(before.length && before.every(row => Number.isFinite(row.LUFS)));
const example = ["outage", "command", "hang"];
const old = example.map(id => before.find(row => row.name === "switch" && row.lang === "de" && row.id === id));
const fresh = example.map(id => voices.get(`works/switch/voice/de/${id}.mp3`));
const countBelow = list => list.filter(row => row.LUFS < -25).length;
const width = rows => high(rows, "LUFS") - low(rows, "LUFS");
const path = rows => rows.map((row, i) => [120 + i * 180, 39 + (-15 - row.LUFS) * 5.2]);
const line = (rows, colour, offset) => `
  <path d="M${path(rows).map(([x, y]) => x + "," + y).join("L")}" stroke="${colour}" stroke-linejoin="round" fill="none" stroke-width="2.5"/>
  ${path(rows).map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="#0b2b30" stroke-width="2.5" stroke="${colour}"/>
  <text class="reading${offset > 0 ? " earlier" : ""}" x="${x}" y="${y + offset}" fill="${colour}" text-anchor="middle" font-weight="570">${number(rows[i].LUFS)}</text>`).join("")}`;
const lines = `<svg viewBox="0 0 600 218" role="img" aria-label="Drei Sprachaufnahmen in Film 1, gemessen in LUFS. Der Wartungsbefehl lag bei ${number(old[1].LUFS)} und liegt heute bei ${number(fresh[1].LUFS)}.">
  <g stroke="#c5e1de" stroke-opacity=".22">${[0, 5, 10, 15, 20, 25].map(d => `<path d="M54,${39+d*5.2}h520"/>`).join("")}</g>
  <g class="scale" fill="#ccdcda" font-size="12" text-anchor="end">${[0, 5, 10, 15, 20, 25].map(d => `<text x="46" y="${43+d*5.2}">−${15+d}</text>`).join("")}</g>
  ${line(old, "#ffbd7c", 21)}
  ${line(fresh, "#97eed0", -13)}
  <g class="moments" fill="#fff3d9" font-size="15" text-anchor="middle">
  <text x="120" y="205">Ausfall</text><text x="300" y="205">Wartungsbefehl</text><text x="480" y="205">Folgen</text>
  </g></svg>`;
const cover = `<article class="first">
  <header><span>bitsperity · Ascent</span><span>${proof ? "Arbeitsstand · " : ""}Tonprotokoll</span></header>
  <h1>Die 39 Minuten</h1>
  <p class="lead">Die Stimme im Vordergrund</p>
  <p>Im ersten Film hörte man den Satz über den Wartungsbefehl kaum. Die Aufnahme war um ${number(old[0].LUFS - old[1].LUFS)} LU leiser als die direkt davor. Jetzt liegen diese drei Passagen innerhalb von ${number(width(fresh))} LU.</p>
  <figure><figcaption>01 · Ein Schalter &nbsp; / &nbsp; Mono · LUFS <i>Vorher · 0603b8c</i><b>Heute</b></figcaption>${lines}</figure>
  <div class="columns">
    <div><h2>Einzelne Passagen</h2>
      <p>Im Ausgangsstand lagen ${countBelow(before)} von ${before.length} Aufnahmen unter −25 LUFS. Die aktuelle Reihe hat ${master.length} deutsche und englische Aufnahmen. Alle liegen zwischen ${number(low(master, "LUFS"))} und ${number(high(master, "LUFS"))} LUFS.</p>
      <p>Wir messen die fertigen MP3-Dateien. Die neuen Texte und Pausen sind anders geschnitten. Die Grafik vergleicht dieselben drei Erzählmomente.</p></div>
    <div><h2>Während des Films</h2>
      <p>Wir spielen jede Fassung in Ascent ab und vergleichen die hörbare Stimme mit der Originalaufnahme. Dieselbe Messung durchläuft die Tonspur aus dem fertigen MP4. Musik und Geräusche bleiben dabei hörbar.</p>
      <p>Die Stimme läuft mit einem festen Faktor von 0,98. ${portrait ? "Quer- und Hochformat enthalten bitgenau dieselbe Tonspur." : "Ausdruck, Atempausen und der Abstand zur Musik dürfen sich verändern."}</p></div>
  </div>
  <p class="note"><strong>Leseschlüssel</strong> · LUFS ist ein Maß für die Lautheit. Je näher die Werte hier an null liegen, desto lauter die Passage. Der Abstand zweier Messwerte heißt LU. Wir vergleichen die Monoaufnahmen untereinander und die fertigen Stereomischungen untereinander.</p>
  <footer><span>${cuts.length} geprüfte ${portrait ? "Tonspuren in zwei Bildformaten" : "Fassungen"} · ${takes.length} Passagen</span><span>01</span></footer>
</article>`;
function page(lang, position) {
  const films = cuts.filter(f => f.Sprache === lang);
  const title = lang === "de" ? "Deutsch" : "Englisch";
  if (!films.length) return "";
  const programme = sum(films, "Sekunden");
  const frames = sum(films, "Bilder");
  const a = low(films, "Min 1,5 s (dB)"), b = high(films, "Max 1,5 s (dB)");
  const drift = row => number(row["Min 1,5 s (dB)"], 2) + " bis " + number(row["Max 1,5 s (dB)"], 2);
  return `<article>
    <header><span>Die 39 Minuten</span><span>${proof ? "Arbeitsstand · " : ""}Tonprotokoll · ${title}</span></header>
    <h1>${title}</h1>
    <p class="kicker">${films.length} Filme · ${clock(programme)} min · ${number(frames,0)} Bilder${portrait ? " je Format" : ""} · ${number(sum(films, "Untertitel"),0)} Untertitel</p>
    <table><thead><tr><th>Film</th><th>min</th><th>Ascent<br>LUFS</th><th>MP4<br>LUFS</th><th>Spitze<br>dBTP</th><th>Stimme<br>1,5 s · dB</th></tr></thead><tbody>
    ${films.map(row => `<tr><th><span>${pad(row.Folge)}</span>${escape(row.Titel)}</th>
      <td data-label="Länge · min">${clock(row.Sekunden)}</td>
      <td data-label="Ascent · LUFS">${number(row["Ascent (LUFS)"])}</td>
      <td data-label="MP4 · LUFS">${number(row["MP4 (LUFS)"])}</td>
      <td data-label="Spitze · dBTP">${number(Math.max(row["Ascent (dBTP)"], row["MP4 (dBTP)"]))}</td>
      <td data-label="Stimme · 1,5 s · dB">${drift(row)}</td></tr>`).join("")}
    </tbody></table>
    <div class="columns">
      <div><h2>Die Mischung</h2>
        <p>Je ein Messwert für die mittlere Lautheit der gesamten Stereofassung in Ascent und im MP4. Unser Ziel ist −16 LUFS ±1. Die Spitze ist der höchste True Peak beider Ausgaben. Die Grenze liegt bei −2 dBTP.</p>
        <p>Die Dauer bezieht sich auf das MP4. In Ascent können Ladezeiten und Bildrate die Laufzeit beeinflussen.</p></div>
      <div><h2>Die Stimme</h2>
        <p>„Stimme“ zeigt den geschätzten Pegel der Stimme relativ zum Original. Über beide Ausgaben reicht er von ${number(a,2)} bis ${number(b,2)} dB. Wir prüfen aktive 1,5-Sekunden-Abschnitte alle 250 ms, bei sehr kurzen Passagen den Median der halben Sekunden.</p>
        <p>Musik und Umwandlungen beeinflussen die Schätzung. Das Wiedergabegerät ist in der Messung außen vor.</p></div>
    </div>
    <footer><span>Daten · Filmpruefung.csv &nbsp; / &nbsp; Tonspuren.csv</span><span>${pad(position)}</span></footer>
  </article>`;
}
function projectionPage() {
  const overview = (report, name) => `<div><h2>${name} · ${clock(report.frames / 25)} min</h2>
    <p>${number(report.integrated)} LUFS über den gesamten Film, ${number(report.peak)} dBTP an der lautesten Spitze.
    Die Prüfung erfasst ${report.shots.flatMap(s => s.lines).length} Sprechpassagen und ${report.captions.count} Untertitel.</p></div>`;
  const cells = (report, i, language) => {
    const { lines } = report.shots[i];
    return `<td data-label="${language} · ab">${clock(report.chapters[i].start / 1000)}</td><td data-label="Stimme · 1,5 s · dB">${number(low(lines,"quiet"),2)} bis ${number(high(lines,"loud"),2)}</td>`;
  };
  const { de, en } = projections;
  const rows = cuts.filter(row => row.Sprache === "de");
  return `<article>
    <header><span>Die 39 Minuten</span><span>Tonprotokoll · Kino</span></header>
    <h1>Die Kinofassungen</h1>
    <p class="kicker">Kapitelanfang · Pegel der Stimme gegenüber der Einzelaufnahme</p>
    <table><thead><tr><th>Kapitel</th><th>Deutsch<br>ab</th><th>Stimme<br>1,5 s · dB</th><th>Englisch<br>ab</th><th>Stimme<br>1,5 s · dB</th></tr></thead><tbody>
    ${rows.map((row, i) => `<tr><th><span>${pad(i + 1)}</span>${escape(row.Titel)}</th>${cells(de,i,"Deutsch")}${cells(en,i,"Englisch")}</tr>`).join("")}
    </tbody></table>
    <div class="columns">${overview(de,"Deutsch")}${overview(en,"Englisch")}</div>
    <p>An jedem Schnitt geht das Wasser vom Ende einer Szene in die nächste über. Die Überblendung liegt in der Sprechpause. Wir messen die Stimme erneut in beiden fertigen Kinodateien.</p>
    <p>Die erste Kapitelmarke schließt den Vorspann ein. Die Zeiten sind auf volle Sekunden abgerundet. In den Tabellen stehen auch die genauen Einsätze und die Prüfsummen beider Filme.</p>
    <footer><span>Daten · Filmpruefung.csv &nbsp; / &nbsp; Tonspuren.csv</span><span>04</span></footer>
  </article>`;
}
const css = await read("tools/series/report.css");
const location = proof ? "../../../Filme/Bilder/" : "Bilder/";
const html = `<!doctype html><html lang="de"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Die 39 Minuten · Tonprotokoll</title>
<style>${css.replaceAll("Bilder/",location)}</style></head>
<body>${cover}${page("de",2)}${page("en",3)}${cinema ? projectionPage() : ""}</body></html>`;
await writeFile(folder + "/Tonprotokoll.html", html);
console.log("checked", cuts.length, "editions", takes.length, "passages", sum(cuts,"Bilder"), "frames");

if (process.argv.includes("--pdf")) {
  const { chromium } = await import("playwright");
  const { pathToFileURL } = await import("node:url");
  const browser = await chromium.launch({ channel: "chromium" });
  try {
    const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
    const faults = [];
    page.on("pageerror", e => faults.push(e.message));
    page.on("console", event => { if (event.type() === "error") faults.push(event.text()); });
    await page.goto(pathToFileURL(folder + "/Tonprotokoll.html").href);
    for (const width of [320, 390, 840, 841]) {
      await page.setViewportSize({ width, height: 800 });
      await page.evaluate(() => document.fonts.ready);
      const issues = await page.evaluate(() => [...document.querySelectorAll("article, h1, table, tbody th, td")]
        .filter(el => el.scrollWidth > el.clientWidth + 1 || (el.tagName === "TD" && !el.dataset.label))
        .map(el => el.outerHTML.slice(0, 80)));
      assert.deepEqual(issues, [], "Tonprotokoll " + width + "px " + issues);
      const readings = await page.locator("svg .reading").evaluateAll(nodes => nodes.map(n => {
        const height = parseFloat(getComputedStyle(n).fontSize) * n.getScreenCTM().d;
        return height >= 12;
      }));
      assert.deepEqual(readings, Array(6).fill(true), "Unreadable levels at " + width + "px");
    }
    await page.setViewportSize({ width: 794, height: 1123 });
    await page.emulateMedia({ media: "print" });
    await page.evaluate(() => document.fonts.ready);
    const check = () => page.evaluate(() => [...document.querySelectorAll("article")].map(article => {
      const footer = article.querySelector("footer").getBoundingClientRect();
      return [
        Math.round(article.getBoundingClientRect().bottom - footer.bottom),
        article.scrollWidth - article.clientWidth,
      ];
    }));
    if (proof) {
      // Check the fit with the remaining rows reserved but blank.
      await page.evaluate(() => {
        for (const body of document.querySelectorAll("tbody")) {
          for (let i = body.rows.length; i < 18; i++) {
            const row = body.rows[0].cloneNode(true);
            row.setAttribute("data-reserved", "");
            row.style.visibility = "hidden";
            body.append(row);
          }
        }
      });
      const fit = await check();
      console.log("fit", fit);
      assert(fit.every(([spare, wide]) => spare >= 38 && wide <= 1), JSON.stringify(fit));
      await page.evaluate(() => document.querySelectorAll("[data-reserved]").forEach(row => row.remove()));
    }
    const sizes = await check();
    assert(sizes.every(([spare, wide]) => spare >= 38 && wide <= 1), JSON.stringify(sizes));
    assert.deepEqual(faults, []);
    const pdf = await page.pdf({ path: folder + "/Tonprotokoll.pdf", tagged: true, printBackground: true, preferCSSPageSize: true });
    const sheets = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length;
    assert.equal(sheets, sizes.length);
    console.log("print", sizes, sheets, "pages");
  } finally { await browser.close(); }
}
