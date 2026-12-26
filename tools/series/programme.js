// A travelling screening is just this sheet and one MP4. The poster
// comes from the actual prologue. All times come from the delivered file.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import { fieldnotes } from "../../shared/together/fieldnotes.js";
import { scenes } from "./scenes.js";
import { filmmakers } from "./credits.js";

const escape = text => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const pad = n => String(n).padStart(2, "0");
const clock = seconds => [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map(pad).join(":");
const vttTime = ms => clock(Math.floor(ms / 1000)) + "." + String(ms % 1000).padStart(3, "0");
const uri = (mime, file) => "data:" + mime + ";base64," + readFileSync(file, "base64");
function notice(file, title) {
  const url = uri("text/plain;charset=utf-8", join("Filme", file));
  return `<a href="${url}" download="${basename(file)}">${escape(title)}</a>`;
}

// A miniature of the valley for the paper programme. The screen already
// shows the lake on the poster. Keep the printed page mostly uninked.
function valley() {
  const cabin = (x, y, scale) => `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M-17 0V-13L-5-25H10L21-14V0Z" fill="#f3ead4"/>
    <path d="M6-14H21V0H6Z" fill="#416567"/>
    <path d="M-6-25H12L24-13H6Z" fill="#193f49"/>
    <path d="M-20-11L-6-25 7-12M-17-12V0H21V-13M6-13V0M9-26V-29H13V-24" stroke="#1b4850" stroke-width="1.7" fill="none"/>
    <path d="M-8 0V-9H-3V0" fill="#653e2b"/>
    <path d="M-19-12L-6-25H12L23-14M-6-25 6-13H23" stroke="#f8f3da" stroke-width="1.5"/>
    <path d="M-14-10H-10V-6H-14ZM0-10H4V-6H0ZM9-10H13V-6H9ZM15-10H19V-6H15Z" fill="#e69f3e"/>
  </g>`;
  const forest = [[18,56,.5],[28,55,.83],[40,56,1.22],[54,55,.87],[63,56,.56],
    [98,55,.48],[252,56,.54],[305,55,.69],[319,55,1.11],[333,56,.8],[344,56,.45]];
  return `<svg class="valley" viewBox="0 0 360 92" aria-hidden="true" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <circle cx="194" cy="33" r="15" fill="#f7be66"/>
    <path d="M30 46L67 29 86 37 129 9 143 22 149 18 179 40 195 36 231 13 255 33 263 28 285 39 320 33 341 51Z" fill="#dbe8df"/>
    <path d="M82 40L129 9 117 29 134 24 113 45ZM198 36L231 13 216 36 245 25 255 34 235 44Z" fill="#96b9b4"/>
    <path d="M94 41L136 28 178 45 226 32 262 36 308 29 335 50 263 49 213 54H133Z" fill="#adc8be"/>
    <path d="M21 46L71 36Q96 33 126 45L165 55H239L276 38 322 44 311 56H30Z" fill="#719b96"/>
    <path d="M164 14q4-1 6 3 2-4 7-4M181 8q3-1 4 2 2-3 5-3" stroke="#215159" stroke-width="1.3"/>
    ${forest.map(([x,y,s]) => `<path transform="translate(${x} ${y}) scale(${s})" fill="#17414a"
      d="M0-40L-5-25-2-26-8-15-4-17-11-6-6-8-12-1-1-4V1H1V-4L11-1 6-7 10-6 4-17 8-15 2-27 5-25Z"/>`).join("")}
    ${cabin(80, 55, .74)}${cabin(280, 55, .96)}
    <path d="M0 56Q64 51 115 56L151 84 124 72 92 69 55 60ZM360 56Q291 51 246 56L215 81 235 72 268 65 322 60Z" fill="#153d48"/>
    <path d="M116 54V45H245V54M116 45L138 54 160 45 182 54 204 45 226 54 245 45M138 45V54M160 45V54M182 45V54M204 45V54M226 45V54" stroke="#ac6129" stroke-width="1.35"/>
    <path d="M105 54H252M121 62Q180 46 239 62M135 58.5L129 54M224 58.5L230 54M148 56V54M211 56V54" stroke="#6b442b" stroke-width="2"/>
    <path d="M242 58L289 57 257 59 241 64 246 60 226 73ZM110 56L83 57 112 60 129 68Z" fill="#306568"/>
    <path d="M164 67H197M183 71H211M152 76H190M196 76H203M170 82H216M146 86H175" stroke="#74a39d" stroke-width="1.25"/>
    <path d="M190 70H196M176 76H186M182 82H200" stroke="#dd8d37" stroke-width="2"/>
  </svg>`;
}

export async function makeProgramme(report, cuts, opening) {
  const { language, file, chapters, frames } = report;
  const de = language === "de";
  const either = (a, b) => de ? a : b;
  const name = basename(file, ".mp4");
  const directory = dirname(file);
  const title = either("Die 39 Minuten", "The 39 Minutes");
  const audio = either("Deutsch", "English");
  const light = either("In Kapitel 13 und 18 sind helle Blitze zu sehen.", "Chapters 13 and 18 contain bright flashes.");
  const parts = [either("Deine Stimme", "Your voice"), either("Dein Geld", "Your money"), either("Was wir gemeinsam bauen", "What we build together")];
  const numbers = ["I", "II", "III"];
  const items = parts.map(() => []);
  const sources = [];
  let markers = "WEBVTT\n\n";
  const list = Object.keys(fieldnotes);
  assert.equal(chapters.length, cuts.length);
  assert.deepEqual(report.warnings, []);
  for (const [i, cut] of cuts.entries()) {
    const { start, end, tags, time_base } = chapters[i];
    const index = list.indexOf(cut.name) + 1;
    const number = pad(index);
    assert(index > 0 && cut.title.startsWith(number + " · "));
    assert.equal(tags.title, cut.title);
    assert.equal(time_base, "1/1000");
    assert.equal(start, i ? chapters[i - 1].end : 0);
    assert.equal(start, i ? cut.at * 40 : 0);
    assert.equal(end, (cut.at + cut.frames) * 40);
    assert(start < end && end <= frames * 40);
    const act = index <= 6 ? 0 : index <= 14 ? 1 : 2;
    const heading = escape(cut.title.slice(5));
    const notes = fieldnotes[cut.name];
    const question = escape(notes[language].question);
    markers += `${i + 1}\n${vttTime(start)} --> ${vttTime(end)}\n${cut.title}\n\n`;
    items[act].push(`<li><button type="button" data-start="${start / 1000}">
      <span class="no">${number}</span><b>${heading}</b><span class="question">${question}</span>
      <time datetime="PT${start / 1000}S">${clock(Math.floor(start / 1000))}</time>
    </button></li>`);
    const refs = [...notes.sources, ...(scenes[cut.name].sources ?? [])];
    const links = refs.map(([label, url]) => {
      assert.equal(new URL(url).protocol, "https:");
      return `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}&nbsp;↗</a>`;
    });
    sources.push(`<div><h3>${number} &nbsp; ${heading}</h3><p>${escape(notes[language].detail)}</p><p>${links.join(" &nbsp; · &nbsp; ")}</p></div>`);
  }
  assert.equal(chapters.at(-1).end, frames * 40);

  const poster = uri("image/jpeg", opening.file.replace("%04d", "poster"));
  const vtt = join(directory, "CC", name + ".vtt");
  const text = await readFile(vtt, "utf8");
  assert.equal(text.trim().split(/\n\n+/).length, report.captions.count + 1);
  const root = "shared/together/public/";
  const star = uri("image/webp", root + "star.webp");
  const font = file => uri("font/woff2", root + "fonts/" + file + ".woff2");
  const css = (await readFile("tools/series/programme.css", "utf8"))
    .replace("__SERIF__", font("fraunces")).replace("__SANS__", font("plex-sans"));
  const behaviour = await readFile("tools/series/projection.js", "utf8");
  const house = either("Kinofassung", "Continuous cut");
  const track = kind => "data:text/vtt;charset=utf-8," + encodeURIComponent(kind);
  const duration = clock(Math.floor(frames / 25));
  const html = `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} · ${house} · bitsperity</title>
  <link rel="icon" href="${star}">
  <style>${css}</style>
</head>
<body>
  <main>
    <header>
      <div class="brand"><img alt="" src="${star}">bitsperity <span>Ascent</span></div>
      <span>${audio} &nbsp; · &nbsp; ${duration}</span>
    </header>
    ${valley()}
    <h1>${title}</h1>
    <div class="stage">
    <video src="${name}.mp4" poster="${poster}" controls playsinline preload="metadata" width="1920" height="1080"
           aria-label="${title}" aria-describedby="warning">
      <track kind="captions" label="${audio}" srclang="${language}" src="${track(text)}">
      <track kind="chapters" label="${either("Kapitel", "Chapters")}" srclang="${language}" src="${track(markers)}">
    </video>
    <button id="begin" hidden aria-describedby="warning" aria-label="${either("Film starten", "Play film")}">
      <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path d="M10 6q0-2 2-1l16 10q2 1 0 2L12 27q-2 1-2-1z"/></svg>
    </button>
    </div>
    <p id="missing" hidden>${either("Lege diese Seite und die zugehörige MP4 in denselben Ordner. Alternativ öffne die MP4 direkt im Videoplayer.",
      "Keep this page and its MP4 in the same folder. You can also open the MP4 directly in a video player.")}</p>
    <div class="note"><span id="warning">${light}</span><a href="${name}.mp4">${either("MP4 direkt öffnen", "Open MP4")} ↗</a></div>
    <div class="list">
      ${parts.map((part, i) => items[i].length ? `<section><h2><i>${numbers[i]}</i>${part}</h2><ol>${items[i].join("")}</ol></section>` : "").join("")}
    </div>
    <details>
      <summary>${either("Beim zweiten Hinsehen · Quellen", "A closer look · Sources")}</summary>
      <div class="reading">${sources.join("")}</div>
    </details>
    <details>
      <summary>${either("Abspann & Lizenzen", "Credits & licences")}</summary>
      ${filmmakers(language, notice)}
    </details>
    <footer><span>bitsperity &nbsp; · &nbsp; Ascent</span>
      <span>${title} &nbsp; · &nbsp; ${house}</span></footer>
  </main>
  <script>${behaviour}</script>
</body></html>`;
  const result = join(directory, name + ".html");
  await writeFile(result, html);
  return result;
}
