// Check the end of each local file and a captioned passage in its successor.
// One click per screening. Seek inside each resource without firing fake
// events or calling play(). Keep the viewer's audio and caption settings.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { fieldnotes } from "../shared/together/fieldnotes.js";

const fullscreen = process.argv.includes("--fullscreen");
const [file = "Filme/index.html", lang, shape] = process.argv.slice(2).filter(arg => arg !== "--fullscreen");
const proof = file.endsWith("Vorschau.html");
const url = pathToFileURL(file);
const browser = await chromium.launch({ channel: existsSync("/usr/bin/google-chrome-stable") ? "chrome" : "chromium" });
const output = ".look/player/" + (proof ? "preview" : "local") + (fullscreen ? "/fullscreen" : "/playthrough");
await mkdir(output, { recursive: true });

async function run(language, phone) {
  const size = phone ? "phone" : "wide";
  const viewport = phone ? { width: 360, height: 780 } : { width: 1280, height: 760 };
  const page = await browser.newPage({ viewport, locale: language, hasTouch: phone, isMobile: phone });
  const errors = [];
  if (fullscreen) await page.addInitScript(() => {
    window.screenChanges = [];
    document.addEventListener("fullscreenchange", () => window.screenChanges.push(document.fullscreenElement?.tagName ?? "exit"));
  });
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", event => { if (event.type() === "error") errors.push(event.text()); });
  page.on("request", r => { if (!/^(file|data):/.test(r.url())) errors.push(r.url().slice(0, 100)); });
  page.on("dialog", dialog => { errors.push(dialog.message()); return dialog.dismiss(); });
  const snap = label => page.screenshot({ path: output + "/" + language + "-" + size + "-" + label + ".jpg", quality: 90 });
  try {
    await page.goto(url.href + "#language=" + language);
    await page.locator("#begin").waitFor();
    assert.equal(await page.getAttribute("html", "lang"), language);
    const items = await page.evaluate(lang => JSON.parse(document.getElementById("programme").textContent).films.map(f => {
      const edition = f.editions[lang];
      return { name: f.name, title: f.title[lang], number: f.number, seconds: edition.duration,
        captions: edition.vtt.trim().split(/\n\n+/).length - 1, portrait: !!edition.portrait };
    }), language);
    if (!proof) assert.deepEqual(items.map(item => item.name), Object.keys(fieldnotes));
    assert(items.length > 1);
    const player = page.locator("#stage video");
    await page.locator("#begin").click();
    for (const [i, item] of items.entries()) {
      const upright = phone && item.portrait;
      const path = (upright ? "Hochformat/" : "") + (language === "de" ? "Deutsch/" : "English/") + item.number + "-" + item.name + ".mp4";
      await page.waitForFunction(source => {
        const video = document.querySelector("video");
        if (video?.error) throw Error(video.error.message);
        return video?.currentSrc === source && !video.paused && video.readyState >= 2 && video.currentTime > .1
          && video.querySelector("track") && document.querySelector("#loading").hidden;
      }, new URL(path, url).href, { timeout: 45000 });
      assert.equal(await page.getAttribute("video", "title"), item.title);
      assert.equal(await page.textContent("#position"), item.number + " / 18");
      assert.equal(new URLSearchParams(new URL(page.url()).hash.slice(1)).get("film"), item.name);
      if (i === 0) {
        if (fullscreen) {
          await player.evaluate(v => v.requestFullscreen());
          await page.waitForFunction(() => window.screenChanges.length);
        }
        await player.evaluate(v => {
          v.volume = .64;
          v.playbackRate = .95;
          v.querySelector("track").track.mode = "showing";
        });
      }
      const state = await player.evaluate(v => [v.videoWidth, v.videoHeight, v.volume, v.muted, v.playbackRate,
        v.querySelector("track").track.mode, v.querySelector("track").srclang, v.duration]);
      const duration = state.pop();
      assert(Math.abs(duration - item.seconds) < .045, item.name);
      assert.deepEqual(state, [...(upright ? [1080, 1920] : [1920, 1080]), .64, false, .95, "showing", language]);
      await page.waitForFunction(n => document.querySelector("track")?.track.cues?.length === n, item.captions);
      const sample = await player.evaluate(video => {
        const cues = [...video.querySelector("track").track.cues];
        const longest = cues.sort((a, b) => b.text.length - a.text.length)[0];
        const inside = longest.startTime + .4 * (longest.endTime - longest.startTime);
        video.currentTime = inside;
        return { at: inside, text: longest.text };
      });
      await page.waitForFunction(({ at, text }) => {
        const video = document.querySelector("video");
        return video.readyState >= 2 && !video.seeking && video.currentTime > at + .12 &&
          video.querySelector("track").track.activeCues?.[0]?.text === text;
      }, sample);
      // Closing and remounting the element at a cut exits fullscreen.
      // Checking just the viewport dimensions would miss that interruption.
      if (fullscreen) {
        assert(await player.evaluate(v => document.fullscreenElement === v), item.name);
        assert.deepEqual(await page.evaluate(() => window.screenChanges), ["VIDEO"]);
      }
      const audio = await player.evaluate(v => v.webkitAudioDecodedByteCount);
      if (audio !== undefined) assert(audio > 0, "No audio decoded for " + path);
      await snap(item.number);
      assert.deepEqual(errors, []);
      assert.equal(await page.isDisabled("#next"), i === items.length - 1);
      console.log(language, size, item.number, item.name, item.captions, "captions");
      await player.evaluate(v => { v.currentTime = v.duration - .38; });
    }
    await page.waitForFunction(() => document.querySelector("video").ended);
    assert.deepEqual(errors, []);
    console.log("✓", language, size, fullscreen ? "fullscreen" : "inline", items.length, "films /", items.length - 1, "automatic transitions");
  } catch (error) {
    await snap("error").catch(() => {});
    console.error(errors.slice(0, 4));
    throw error;
  } finally { await page.close(); }
}

try {
  assert(!lang || ["de", "en"].includes(lang));
  assert(!shape || ["phone", "wide"].includes(shape));
  for (const language of lang ? [lang] : ["de", "en"]) {
    for (const size of shape ? [shape] : ["wide", "phone"]) await run(language, size === "phone");
  }
} finally { await browser.close(); }
