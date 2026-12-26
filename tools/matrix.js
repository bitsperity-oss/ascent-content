// Check passive playback in the actual Ascent frame. This accelerated test
// covers geometry, order, captions and the ending. Use listen.js at real speed
// and tours/*.js for the specific claims made by each film.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { written } from "../shared/together/figures.js";
import { fieldnotes } from "../shared/together/fieldnotes.js";

const series = Object.keys(fieldnotes);
const names = process.argv.length > 2 ? process.argv.slice(2) : series;
for (const name of names) assert(series.includes(name), "Unknown film: " + name);
const layouts = {
  desktop: { viewport: { width: 1280, height: 800 } },
  phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
};
const selects = new RegExp(process.env.FILTER ?? ".");
const pictures = new RegExp(process.env.PICTURES ?? "^$");

async function revision(name) {
  const hash = createHash("sha256");
  hash.update(await readFile(new URL(import.meta.url)));
  const folder = "works/" + name;
  for (const item of (await readdir(folder, { recursive: true })).sort()) {
    if (item === "preview.webp" || item === "work.json") continue;
    const bytes = await readFile(folder + "/" + item).catch(error => {
      if (error.code !== "EISDIR") throw error;
    });
    if (bytes) hash.update(item).update(bytes);
  }
  return hash.update(await readFile("src/" + name + "/spoken.json")).digest("hex");
}

function addressOf(host) {
  return new Promise((resolve, reject) => {
    let output = "";
    host.stdout.on("data", chunk => {
      output += chunk;
      const match = /Look at it: (\S+)\n/.exec(output);
      if (match) resolve(match[1]);
    });
    host.once("error", reject);
    host.once("exit", () => reject(new Error(output || "Could not open Ascent")));
  });
}

// Let the display clock perform layout and reveal animations. Only the
// film clock is advanced explicitly. Nobody clicks inside the frame.
async function observe() {
  const display = requestAnimationFrame, now = performance.now();
  globalThis.requestAnimationFrame = draw => display(() => draw(now));
  await document.fonts.ready;
  const line = document.getElementById("together-line");
  const controls = ["#together-tools", "#together-sound"].map(selector => document.querySelector(selector));
  const result = globalThis.screening = { starts: [], captions: [], issues: [] };
  const time = () => Math.round(film.time * 100) / 100;
  const controlsIn = (rect, control) => {
    if (!control?.getClientRects().length) return false;
    const box = control.getBoundingClientRect();
    return rect.bottom > box.top && rect.right > box.left && rect.top < box.bottom && rect.left < box.right;
  };
  let key = "", last = "";
  function inspect() {
    if (!line.classList.contains("shown")) {
      key = last = "";
      return;
    }
    const part = line.querySelector("span:not([hidden])") ?? line;
    const text = part.textContent.trim();
    if (key === line.dataset.key && last === text) return;
    if (key !== line.dataset.key) {
      key = line.dataset.key;
      result.starts.push({ key, at: time() });
    }
    last = text;
    const range = document.createRange();
    range.selectNodeContents(part);
    const rects = Array.from(range.getClientRects()).filter(rect => rect.width > 0);
    const issue = why => result.issues.push({ at: time(), key, text, why });
    if (!text || !rects.length) issue("empty caption");
    for (const rect of rects) {
      if (rect.left < -0.5 || rect.right > innerWidth + 0.5 || rect.top < -0.5 || rect.bottom > innerHeight + 0.5) issue("clipped caption");
      if (controls.some(control => controlsIn(rect, control))) issue("touch target over caption");
    }
    result.captions.push({ key, at: time(), text, rows: new Set(rects.map(rect => Math.round(rect.y))).size });
  }
  inspect();
  void film.during(900, inspect);
  return [innerWidth, innerHeight, document.documentElement.lang, matchMedia("(prefers-reduced-motion: reduce)").matches];
}

async function project(frames) {
  // At least one real paint every two seconds of projected time. Keep all
  // simulation steps and observe all subtitle changes even between paints.
  for (let i = 0; i < (frames ? 1 : 6); i++) {
    await film.run(1.99, 0.05);
    const again = document.querySelector("#together-again");
    if (again && !again.hidden) return { end: true, time: film.time };
    if (film.time > 600) throw Error("No ending by 600s: " + JSON.stringify(screening.starts.at(-1)));
  }
  const cue = document.querySelector("#together-line.shown");
  return { key: cue?.dataset.key, time: film.time };
}

async function visit(browser, address, name, size, language, calm, folder, archive) {
  const context = await browser.newContext({ ...layouts[size], locale: language, reducedMotion: calm ? "reduce" : "no-preference" });
  try {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    page.on("dialog", async dialog => { errors.push("dialog " + dialog.type()); await dialog.dismiss(); });
    page.on("request", request => {
      if (/^https?:/i.test(request.url()) && new URL(request.url()).origin !== new URL(address).origin) errors.push("network access");
    });
    await page.goto(address + "?language=" + language);
    const work = await (await page.waitForSelector("iframe")).contentFrame();
    await work.waitForFunction(() => globalThis.film?.run && document.querySelector("#together-line"), null, { timeout: 95000 });
    // Trade opens on the loader's animation clock until the town is
    // ready. Drop also compiles its water surface before the first shot.
    if (name === "trade") await work.waitForFunction(() => film.act !== "star", null, { timeout: 45000 });
    if (name === "drop") await work.waitForFunction(() => film.isReady, null, { timeout: 95000 });
    const { width, height } = layouts[size].viewport;
    assert.deepEqual(await work.evaluate(observe), [width, height, language, calm]);
    // A worker signs a hundred example notes. A fast virtual clock can
    // outrun message events, turning a real millisecond into a minute.
    if (name === "moonstone") await work.waitForFunction(() => film.S.isSigned, null, { timeout: 95000, polling: 120 });
    if (name === "pencil") await work.waitForFunction(() => film.isReady(), null, { timeout: 120000, polling: 120 });
    if (name === "silence") await work.waitForFunction(() => film.music.ready, null, { timeout: 90000, polling: 120 });
    const saved = new Set();
    let at;
    do {
      at = await work.evaluate(project, archive);
      if (archive && at.key && !saved.has(at.key)) {
        saved.add(at.key);
        await page.waitForTimeout(280);
        const image = String(saved.size).padStart(2, "0") + "-" + at.key + ".jpg";
        await page.screenshot({ type: "jpeg", quality: 92, scale: "css", path: folder + "/" + image });
      }
      assert.deepEqual(errors, []);
    } while (!at.end);
    await work.waitForSelector("#together-end.shown", { timeout: 8000 });
    const result = await work.evaluate(() => screening);
    result.seconds = Math.round(at.time * 100) / 100;
    result.images = saved.size;
    await writeFile(folder + "/positions.json", JSON.stringify(result, null, 2));
    const expected = JSON.parse(await readFile("src/" + name + "/spoken.json", "utf8"))[language];
    assert.deepEqual(result.starts.map(c => c.key), Object.keys(expected));
    const normalize = s => s.replace(/\s+/g, " ").trim();
    for (const [key, { line }] of Object.entries(expected)) {
      const printed = result.captions.filter(c => c.key === key).map(c => c.text).join(" ");
      assert.equal(normalize(printed), normalize(written(line, language)), key);
    }
    // Dead time in a scene should surface even when the subtitles are complete.
    const dialogue = Object.values(expected).reduce((sum, row) => sum + row.seconds, 0);
    assert(result.seconds < dialogue * 1.65 + 52, "Unexplained pause in " + name + " (" + result.seconds + " s)");
    assert.deepEqual(result.issues, []);
    assert.deepEqual(errors, []);
    return { seconds: result.seconds, lines: result.starts.length, parts: result.captions.length, rows: Math.max(...result.captions.map(c => c.rows)), images: saved.size };
  } finally {
    await context.close();
  }
}

const args = ["--disable-features=IsolateSandboxedIframes", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"];
if (process.platform === "linux") args.push("--use-angle=gl-egl");
const browser = await chromium.launch({ channel: "chromium", args });
try {
  for (const name of names) {
    const hash = await revision(name);
    let host, address;
    try {
      for (const size of Object.keys(layouts)) for (const language of ["de", "en"]) for (const calm of [false, true]) {
        const label = [name, size, language, calm ? "calm" : "motion"].join("-");
        if (!selects.test(label)) continue;
        const folder = ".look/matrix/" + label;
        await mkdir(folder, { recursive: true });
        const record = folder + "/complete.json";
        const previous = await readFile(record, "utf8").then(JSON.parse).catch(() => null);
        const archive = pictures.test(label);
        if (process.env.RECHECK !== "1" && previous?.hash === hash && (!archive || previous.images)) continue;
        if (!host) {
          host = spawn(process.execPath, ["node_modules/@bitsperity/ascent-work/dist/cli.js", "works/" + name, "--show", "--port", "0"]);
          address = await addressOf(host);
        }
        console.log("checking", label);
        const result = await visit(browser, address, name, size, language, calm, folder, archive);
        await writeFile(record, JSON.stringify({ hash, label, ...result }, null, 2));
        console.log("✓", label, result.seconds, result.lines, result.parts, result.rows);
      }
    } finally {
      host?.kill();
    }
  }
} finally {
  await browser.close();
}
