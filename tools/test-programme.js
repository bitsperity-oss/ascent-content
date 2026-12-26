// Check the small screening in a fresh browser without a server. Every
// requested file must be the one HTML page or the one matching MP4.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const study = process.argv.includes("--study");
const print = process.argv.includes("--print");
assert(!(study && print), "Only print checked continuous cuts");
const selected = process.argv.slice(2).filter(lang => !["--study", "--print"].includes(lang));
const editions = selected.length ? selected : study ? ["de"] : ["de", "en"];
const output = ".look/player/" + (study ? "study" : "cinema");
await mkdir(output, { recursive: true });
const channel = existsSync("/usr/bin/google-chrome-stable") ? "chrome" : "chromium";
const browser = await chromium.launch({ channel });
const handouts = [];
try {
  for (const language of editions) {
    assert(["de", "en"].includes(language));
    const folder = ".look/cinema/" + language + (study ? "/study/" : "/screening/");
    const report = JSON.parse(await readFile(folder + "proof.json", "utf8"));
    assert.deepEqual(report.warnings, []);
    if (print) assert.equal(report.compared, report.frames);
    const video = pathToFileURL(report.file).href;
    const pageURL = video.replace(/\.mp4$/, ".html");
    assert(study || report.chapters.length === 18);
    for (const phone of [false, true]) {
      const viewport = phone ? { width: 360, height: 800 } : { width: 1360, height: 850 };
      const prefix = output + "/" + language + (phone ? "-phone" : "-wide");
      const page = await browser.newPage({ viewport, locale: language, isMobile: phone, hasTouch: phone });
      const errors = [];
      page.on("pageerror", e => errors.push(e.message));
      page.on("console", event => { if (event.type() === "error") errors.push(event.text()); });
      page.on("request", r => {
        if (![video, pageURL].includes(r.url()) && !r.url().startsWith("data:")) errors.push(r.url().slice(0, 100));
      });
      const snap = label => page.screenshot({ path: prefix + "-" + label + ".jpg", type: "jpeg", quality: 91 });
      try {
        await page.goto(pageURL, { waitUntil: "domcontentloaded" });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForFunction(() => {
          const film = document.querySelector("video");
          if (film.error) throw Error(film.error.message);
          return film.readyState > 0;
        });
        const clip = page.locator("video");
        assert.equal(await page.getAttribute("html", "lang"), language);
        assert.equal(await clip.evaluate(element => element.currentSrc), video);
        assert(await clip.evaluate((film, frames) => film.paused && Math.abs(film.duration - frames/25) < .045, report.frames));
        assert(await page.isHidden("#missing"));
        await page.locator("#begin").waitFor();
        await snap("01");
        await page.locator("#begin").click();
        await page.waitForFunction(() => {
          const film = document.querySelector("video");
          return !film.paused && film.currentTime > .25 && film.controls && document.getElementById("begin").hidden;
        });
        await clip.evaluate(film => film.pause());
        const jump = page.locator("button[data-start]");
        const at = await jump.evaluateAll(buttons => buttons.map(button => +button.dataset.start));
        assert.deepEqual(at, report.chapters.map(chapter => +chapter.start_time));
        const printed = await jump.evaluateAll(buttons => buttons.map(button =>
          [button.querySelector(".no").textContent + " · " + button.querySelector("b").textContent,
            button.querySelector("time").textContent]));
        const stamp = seconds => new Date(Math.floor(seconds) * 1000).toISOString().slice(11, 19);
        assert.deepEqual(printed, report.chapters.map(row => [row.tags.title, stamp(+row.start_time)]));
        await page.locator(".list").scrollIntoViewIfNeeded();
        await snap("02");
        for (const item of await page.locator("summary").all()) await item.click();
        assert(await page.evaluate(() => [...document.querySelectorAll('a[href]')].every(a =>
          a.href.startsWith("https://") || a.hasAttribute("download") && a.href.startsWith("data:text/plain")
          || a.href === document.querySelector("video").currentSrc)));
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        for (const item of await page.locator("summary").all()) await item.click();
        await clip.evaluate(film => {
          film.volume = .64;
          film.querySelector('track[kind="captions"]').track.mode = "showing";
          film.querySelector('track[kind="chapters"]').track.mode = "hidden";
        });
        await page.waitForFunction(() => [...document.querySelectorAll("track")].every(e => {
          if (e.readyState === 3) throw Error("Text track failed");
          return e.readyState === 2;
        }));
        const stamps = await page.evaluate(() => [...document.querySelectorAll("track")].map(e =>
          [...e.track.cues].map(cue => [cue.startTime, cue.endTime, cue.text])));
        assert.equal(stamps[0].length, report.captions.count);
        assert.deepEqual(stamps[1], report.chapters.map(row => [+row.start_time, +row.end_time, row.tags.title]));
        const samples = study ? [1, 0] : phone ? [11, 0, 13, 17, 10] : at.map((_, n) => n);
        for (const index of samples) {
          await jump.nth(index).click();
          await page.waitForFunction(t => {
            const film = document.querySelector("video");
            return !film.paused && film.readyState >= 2 && !film.seeking && film.currentTime >= t && film.currentTime < t + 6
              && document.querySelector("button[aria-current]")?.dataset.start === String(t);
          }, at[index], { timeout: 35000 });
          assert(await clip.evaluate(film => film.volume === .64 && film.querySelector("track").track.mode === "showing"));
        }
        const index = study ? 0 : 10;
        const segment = stamps[0].filter(([start]) => start >= at[index] + 8 && start < at[index] + 45);
        const [start, end, phrase] = segment.sort((a, b) => b[2].length - a[2].length)[0];
        await clip.evaluate((film, time) => { film.pause(); film.currentTime = time; }, (start + end) / 2);
        await page.waitForFunction(txt => {
          const film = document.querySelector("video");
          return film.readyState >= 2 && !film.seeking && film.querySelector("track").track.activeCues?.[0]?.text === txt;
        }, phrase);
        await page.waitForTimeout(500);
        await snap("03");
        if (!phone) {
          const pdf = await page.pdf({ path: output + "/" + language + ".pdf", tagged: true, printBackground: true, preferCSSPageSize: true });
          assert.equal(pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length, 1, "Fit the printed programme on one sheet");
          if (print) {
            const digest = data => createHash("sha256").update(data).digest("hex");
            const html = await readFile(new URL(pageURL));
            handouts.push({ language, pdf, proof: { movie: report.sha256, sheet: digest(html), pdf: digest(pdf) } });
          }
        }
        assert.deepEqual(errors, []);
        console.log("✓", prefix, samples.length, "chapter jumps", stamps[0].length, "captions");
      } catch (error) {
        console.error(errors.slice(0, 4));
        await snap("error").catch(() => {});
        throw error;
      } finally {
        await page.close();
      }
    }
  }
} finally {
  await browser.close();
}

// Share the two one-page handouts only after both screen sizes have passed.
// Each is useful on its own, without a browser, a player or the other films.
if (print) {
  for (const { language, pdf, proof } of handouts) {
    const file = language === "de" ? "Programm-DE.pdf" : "Programme-EN.pdf";
    await writeFile("Filme/Kino/" + file, pdf);
    await writeFile(output + "/" + language + "-print.json", JSON.stringify(proof));
    console.log("Filme/Kino/" + file);
  }
}
