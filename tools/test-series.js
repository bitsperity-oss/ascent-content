// node tools/test-series.js [switch trade ...] after building. One locked window at a time, even on a small GPU.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { chromium } from "playwright";
import { written } from "../shared/together/figures.js";
import { fieldnotes } from "../shared/together/fieldnotes.js";

const series = Object.keys(fieldnotes);
assert.deepEqual([...series].sort(), readdirSync("src").filter((name) => existsSync(`src/${name}/spoken.json`)).sort());
const names = process.argv.length > 2 ? process.argv.slice(2) : series;
for (const name of names) assert(series.includes(name), `Unknown film: ${name}`);

function addressOf(server) {
  return new Promise((resolve, reject) => {
    let output = "";
    server.stdout.on("data", (chunk) => {
      output += chunk;
      const address = /Look at it: (\S+)\n/.exec(output)?.[1];
      if (address) resolve(address);
    });
    server.once("error", reject);
    server.once("exit", () => reject(new Error(output || "The locked window did not open.")));
  });
}

async function checkTranscript(reader, name, language) {
  const spoken = JSON.parse(readFileSync(`src/${name}/spoken.json`, "utf8"))[language];
  const times = JSON.parse(readFileSync(`src/${name}/voice.json`, "utf8"))[language];
  const keys = Object.keys(times);
  assert.deepEqual(Object.keys(spoken), keys);
  const note = fieldnotes[name][language];
  assert.equal(await reader.locator("h2").textContent(), note.question);
  const article = await reader.locator("article").textContent();
  for (const text of [note.simple, note.detail, note.tryIt]) assert(article.includes(text), `Missing ${language} note: ${text}`);
  const lines = reader.locator("button[data-line]");
  const toggle = reader.locator("#together-transcript");
  await toggle.click();
  await lines.first().waitFor();
  const actual = await lines.evaluateAll((buttons) => buttons.map((b) => [b.dataset.line, b.textContent.trim()]));
  assert.deepEqual(actual, keys.map((key) => [key, written(spoken[key].line, language)]));

  // Decode the packaged files in the sandbox, just as the narrator does. Allow for MP3 padding.
  const lengths = await reader.evaluate(async (_, { language, keys }) => {
    const audio = new OfflineAudioContext(1, 1, 48000);
    return Promise.all(keys.map(async (key) => {
      const file = await fetch(`voice/${language}/${key}.mp3`);
      if (!file.ok) throw new Error(`${language}/${key}.mp3 is missing`);
      return (await audio.decodeAudioData(await file.arrayBuffer())).duration;
    }));
  }, { language, keys });
  keys.forEach((key, index) => {
    assert.equal(times[key], spoken[key].seconds, `${language}/${key} timing`);
    assert(Math.abs(lengths[index] - times[key]) < 0.1, `${language}/${key}.mp3 lasts ${lengths[index]}s, expected ${times[key]}s`);
  });
  await lines.first().click();
  assert.equal(await lines.first().getAttribute("aria-pressed"), "true");
  await reader.locator("#together-notes").click();
  await lines.first().waitFor({ state: "hidden" });
}

// A real frame and audio clock are used here. Chromium headless cannot
// reliably background a tab. Exercise the same visibility event explicitly.
async function interruptions(page, work) {
  const view = await (await page.waitForSelector("iframe")).contentFrame();
  await view.waitForFunction(() => globalThis.film?.time > 0 && globalThis.outputClock?.state === "running", null, { timeout: 90000 });
  const visibility = hidden => view.evaluate(value => {
    if (value) Object.defineProperty(document, "hidden", { configurable: true, value });
    else delete document.hidden;
    document.dispatchEvent(new Event("visibilitychange"));
  }, hidden);
  const state = held => view.waitForFunction(value => outputClock.state === (value ? "suspended" : "running"), held, { timeout: 10000 });
  const now = () => view.evaluate(() => [film.time, outputClock.currentTime]);
  const cc = work.locator("#together-captions");
  await cc.click();
  assert.equal(await cc.getAttribute("aria-pressed"), "false");
  assert(await work.locator("html[data-no-captions]").count());
  await cc.click();
  assert.equal(await cc.getAttribute("aria-pressed"), "true");
  await visibility(true);
  await state(true);
  const before = await now();
  await page.waitForTimeout(330);
  assert.deepEqual(await now(), before, "film or audio advanced in the background");
  await visibility(false);
  await state(false);
  await view.waitForFunction(([image, audio]) => film.time > image && outputClock.currentTime > audio, before);
  const upright = page.viewportSize();
  const turn = async ({ width, height }) => {
    await page.setViewportSize({ width, height });
    await view.waitForFunction(([w, h]) => film.W === w && film.H === h, [width, height], { timeout: 15000 });
    assert(await work.locator("#together-pause").isVisible());
  };
  await turn({ width: upright.height, height: upright.width });
  await turn(upright);
}

async function play(page, address, name, languages) {
  await page.goto(`${address}?language=${languages[0]}`);
  const work = page.frameLocator("iframe");
  const pause = work.locator("#together-pause");
  const read = work.locator("#together-read");
  const reader = work.locator("dialog#together-reader[open]");
  const paused = (yes) => work.locator(yes ? "html[data-paused]" : "html:not([data-paused])").waitFor({ state: "attached" });
  await work.locator("#together-tools").waitFor({ timeout: 60_000 });
  await paused(false);
  await interruptions(page, work);
  const view = await (await page.waitForSelector("iframe")).contentFrame();
  await view.waitForFunction(() => {
    const line = document.getElementById("together-line");
    return line?.classList.contains("shown") && line.hasAttribute("data-voiced") &&
      globalThis.narration?.key === line.dataset.key && !narration.ended;
  }, null, { timeout: 95000 });
  await pause.click();
  await paused(true);
  await view.waitForFunction(() => outputClock.state === "suspended", null, { timeout: 10000 });
  const still = await view.evaluate(() => [film.time, outputClock.currentTime]);
  const active = await view.evaluate(() => {
    const line = document.getElementById("together-line");
    return { key: line.dataset.key, speaking: globalThis.narration?.key === line.dataset.key && !narration.ended };
  });
  await read.click();
  for (const language of languages) {
    if (language !== languages[0]) await page.evaluate((to) => work.prefer([to]), language);
    await work.locator(`html[lang="${language}"]`).waitFor({ state: "attached" });
    await reader.waitFor();
    if (active.speaking) {
      const current = await view.evaluate(() => {
        const line = document.getElementById("together-line");
        return { key: line.dataset.key, voiced: line.hasAttribute("data-voiced"),
          ended: narration.ended || narration.cut, text: line.textContent,
          visible: line.querySelector("span:not([hidden])")?.textContent ?? line.textContent };
      });
      const expected = JSON.parse(readFileSync(`src/${name}/spoken.json`, "utf8"))[language][active.key].line;
      assert.equal(current.key, active.key, "language switch restarted this shot");
      assert(!current.ended && current.voiced, "language switch cut the spoken line");
      assert.equal(current.text, written(expected, language), "current caption did not translate");
      assert(current.visible.trim().length <= 65, "entire translated paragraph shown at once");
    }
    await checkTranscript(reader, name, language);
  }
  await page.keyboard.press("Escape");
  await reader.waitFor({ state: "hidden" });
  await paused(true);
  assert.deepEqual(await view.evaluate(() => [film.time, outputClock.currentTime]), still, "replay advanced the main soundtrack");
  await pause.click();
  await paused(false);
  // Opening while the film runs should only pause it for the duration of the visit.
  await read.click();
  await reader.waitFor();
  await paused(true);
  await page.keyboard.press("Escape");
  await reader.waitFor({ state: "hidden" });
  await paused(false);
}

const args = ["--autoplay-policy=no-user-gesture-required", "--disable-features=IsolateSandboxedIframes", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"];
if (process.platform === "linux") args.push("--use-angle=gl-egl");
const browser = await chromium.launch({ channel: "chromium", args });
try {
  for (const [index, name] of names.entries()) {
    const phone = index % 2 === 1;
    const viewport = phone ? { width: 390, height: 844 } : { width: 960, height: 540 };
    const page = await browser.newPage({ viewport, isMobile: phone, hasTouch: phone });
    await page.addInitScript(() => {
      const connect = AudioNode.prototype.connect;
      AudioNode.prototype.connect = function (node, ...ports) {
        if (node instanceof AudioDestinationNode && this.context instanceof AudioContext) globalThis.outputClock ??= this.context;
        if (this instanceof AudioBufferSourceNode && this.context === globalThis.outputClock &&
            node instanceof GainNode && Math.abs(node.gain.value - .98) < .001) {
          const key = document.getElementById("together-line")?.dataset.key;
          const state = globalThis.narration = { key, cut: false, ended: false };
          const stop = this.stop.bind(this);
          this.stop = (...args) => { state.cut = true; return stop(...args); };
          this.addEventListener("ended", () => { state.ended = true; });
        }
        return connect.call(this, node, ...ports);
      };
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    const server = spawn(process.execPath, ["node_modules/@bitsperity/ascent-work/dist/cli.js", `works/${name}`, "--show", "--port", "0"], { stdio: ["ignore", "pipe", "inherit"] });
    try {
      const address = await addressOf(server);
      await play(page, address, name, ["en", "de"]);
      assert.deepEqual(errors, []);
      console.log(`✓ ${name} (${viewport.width} × ${viewport.height})`);
    } catch (error) {
      console.error(name, ...errors);
      throw error;
    } finally {
      server.kill();
      await page.close();
    }
  }
} finally {
  await browser.close();
}
