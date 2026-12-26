// Check the local Ascent shelf or run against a portable file, e.g.
// node tools/test-library.js Filme/index.html. Uses only test profiles.
import { strict as assert } from "node:assert";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const copy = process.argv[2];
const proof = copy?.includes("Vorschau");
const label = !copy ? "series" : proof ? "preview" : "local";
const output = ".look/player/" + label;
await mkdir(output, { recursive: true });
const server = copy ? null : spawn(process.execPath, ["tools/series.js"], { stdio: ["ignore", "pipe", "inherit"] });
const address = copy ? pathToFileURL(copy).href : await new Promise((resolve, reject) => {
  server.stdout.on("data", data => {
    const match = /http:\/\/127\.0\.0\.1:\d+\//.exec(data);
    if (match) resolve(match[0]);
  });
  server.once("exit", () => reject(new Error("Cannot start the local series")));
});
// A file on removable storage can fail to open on the first attempt.
// Feed one empty video to the real decoder. Leave all files on disk intact.
async function retryPassage(browser, viewport, link, expected) {
  const page = await browser.newPage({ viewport });
  try {
    await page.addInitScript(() => {
      document.addEventListener("loadstart", function fail(event) {
        if (!(event.target instanceof HTMLVideoElement)) return;
        document.removeEventListener("loadstart", fail, true);
        event.target.src = "data:video/mp4,";
      }, true);
    });
    await page.goto(link);
    await page.locator("#retry").waitFor();
    assert(await page.locator("video").evaluate(v => !!v.error));
    await page.locator("#retry").click();
    await page.waitForFunction(() => {
      const v = document.querySelector("video");
      return !v.paused && v.readyState >= 2 && !v.seeking && document.getElementById("loading").hidden;
    });
    const time = await page.locator("video").evaluate(v => v.currentTime);
    assert(time > expected - .3 && time < expected + 4, "retry lost the requested passage");
  } finally { await page.close(); }
}

// Use ordinary autoplay rules. A click on a film is our only unlock.
const args = ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"];
if (process.platform === "linux") args.push("--use-angle=gl-egl");
const channel = copy && existsSync("/usr/bin/google-chrome-stable") ? "chrome" : "chromium";
let browser;
try {
  browser = await chromium.launch({ channel, args });
  for (const phone of [false, true]) {
    const size = phone ? "phone" : "desktop";
    const viewport = phone ? { width: 390, height: 844 } : { width: 1440, height: 900 };
    const page = await browser.newPage({ viewport, locale: "de", isMobile: phone, hasTouch: phone });
    if (!copy) await page.addInitScript(() => {
      // Observe the actual audio destination. No resume() or synthetic
      // gesture is injected when the next film loads in a fresh frame.
      const connect = AudioNode.prototype.connect;
      AudioNode.prototype.connect = function (node, ...rest) {
        if (node instanceof AudioDestinationNode) globalThis.outputContext = this.context;
        return connect.call(this, node, ...rest);
      };
    });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", event => { if (event.type() === "error") errors.push(event.text()); });
    page.on("request", request => {
      if (/^https?:/i.test(request.url()) && !request.url().startsWith(address)) errors.push("external request");
    });
    const snap = async name => page.screenshot({ path: output + "/" + size + "-" + name + ".jpg", quality: 92, type: "jpeg" });
    try {
      await page.goto(address);
      await page.locator("#library").waitFor();
      await page.evaluate(() => document.fonts.ready);
      const cards = page.locator("a[data-film]");
      const count = await cards.count();
      assert(proof ? count > 0 : count === 18);
      assert.equal(await page.getAttribute("html", "lang"), "de");
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.waitForTimeout(600);
      await snap("01-start");
      if (!proof) {
        for (const [i, total] of [[1, 6], [2, 8], [3, 4], [0, 18]]) {
          await page.locator("#filters button").nth(i).click();
          assert.equal(await cards.count(), total);
        }
      }
      const bilingual = await page.isVisible("#language");
      const cinema = await page.isVisible("#cinema");
      if (cinema) assert.equal(await page.getAttribute("#cinema", "href"), "Kino/Die-39-Minuten.html");
      if (bilingual) {
        await page.click("#language");
        assert.equal(await page.getAttribute("html", "lang"), "en");
        if (cinema) assert.equal(await page.getAttribute("#cinema", "href"), "Kino/The-39-Minutes.html");
        await page.click("#language");
      }
      await cards.first().scrollIntoViewIfNeeded();
      // Do not block on lazy thumbnails many rows below a phone viewport.
      await page.evaluate(async () => {
        const visible = [...document.querySelectorAll("li img")].filter(image => {
          const box = image.getBoundingClientRect();
          return box.top < innerHeight && box.bottom > 0;
        });
        await Promise.all(visible.map(image => image.decode()));
      });
      await snap("02-list");
      const ready = async (keepCaptions = false) => {
        await page.locator("#player").waitFor();
        await page.locator("#loading").waitFor({ state: "hidden", timeout: 95000 });
        if (copy) {
          await page.waitForFunction(() => {
            const video = document.querySelector("video");
            return video.readyState >= 2 && video.currentTime > .1 && !video.paused;
          }, null, { timeout: 45000 });
          const [{ videoWidth, videoHeight, mode, path }, upright] = await page.evaluate(() => {
            const video = document.querySelector("video");
            const film = JSON.parse(document.querySelector("#programme").textContent).films[0];
            return [{ videoWidth: video.videoWidth, videoHeight: video.videoHeight,
              mode: video.classList.contains("upright"), path: video.currentSrc }, !!film.editions.de.portrait];
          });
          const portrait = phone && upright;
          assert.equal(mode, portrait);
          assert.equal(path.includes("/Hochformat/"), portrait);
          assert.deepEqual([videoWidth, videoHeight], portrait ? [1080, 1920] : [1920, 1080]);
          if (keepCaptions) assert.equal(await page.locator("track").evaluate(track => track.track.mode), "showing");
          else await page.locator("track").evaluate(track => { track.track.mode = "showing"; });
          await page.waitForFunction(() => {
            const element = document.querySelector("track");
            if (element.readyState === 3) throw new Error("Cannot load captions");
            return element.track.cues?.length > 10;
          }, null, { timeout: 8000 });
        } else {
          const view = await (await page.waitForSelector("#stage iframe")).contentFrame();
          await view.waitForFunction(() => globalThis.film?.time > 1, null, { timeout: 95000 });
          assert.equal(await view.evaluate(() => globalThis.outputContext?.state), "running", "sound locked");
          assert(await view.evaluate(() => globalThis.outputContext.currentTime > .1));
        }
        assert.deepEqual(errors, []);
      };
      const firstName = await cards.first().getAttribute("data-film");
      const nextName = count > 1 ? await cards.nth(1).getAttribute("data-film") : null;
      const nextNumber = count > 1 ? (await cards.nth(1).locator("span").textContent()).split(" ")[0] : null;
      if (!proof) assert.equal(nextNumber, "02");
      await cards.first().click();
      await ready();
      assert(await page.isDisabled("#previous"));
      await snap("03-film");
      if (copy && phone) {
        const before = await page.locator("video").evaluate(video => {
          video.addEventListener("loadstart", () => { video.dataset.reloaded = "1"; }, { once: true });
          return { source: video.currentSrc, at: video.currentTime };
        });
        await page.setViewportSize({ width: viewport.height, height: viewport.width });
        await page.waitForFunction(t => document.querySelector("video").currentTime >= t + .5, before.at);
        await page.setViewportSize(viewport);
        assert(await page.locator("video").evaluate((video, source) =>
          !video.dataset.reloaded && video.currentSrc === source && !video.paused &&
          video.querySelector("track").track.mode === "showing", before.source));
      }
      if (bilingual) {
        if (copy) {
          await page.locator("video").evaluate(video => {
            video.pause();
            video.currentTime = video.duration * .43;
            video.volume = .65;
            video.playbackRate = .9;
          });
          await page.waitForFunction(() => !document.querySelector("video").seeking);
          if (phone) await page.locator("video").evaluate(video => {
            // Simulate a viewer choosing a built-in MP4 subtitle track
            // in a browser that also exposes the VTT. At the next load
            // the browser's own track selection clears both choices.
            const embedded = video.addTextTrack("subtitles", "Deutsch", "de");
            video.querySelector("track").track.mode = "disabled";
            embedded.mode = "showing";
            video.addEventListener("emptied", () => { embedded.mode = "disabled"; }, { once: true });
            video.addEventListener("loadedmetadata", () => {
              const next = video.querySelector("track");
              if (next) next.track.mode = "disabled";
            }, { once: true });
          });
        }
        await page.click("#language");
        if (copy) {
          await page.waitForFunction(() => {
            const video = document.querySelector("video");
            return video.readyState >= 2 && video.currentSrc.includes("English") && !video.seeking &&
              video.currentTime > 0 && video.querySelector("track")?.track.mode === "showing";
          });
          assert(await page.locator("video").evaluate(video =>
            video.volume === .65 && video.playbackRate === .9 && video.paused && Math.abs(video.currentTime / video.duration - .43) < .15 &&
            video.querySelector("track").track.mode === "showing"));
          await page.locator("video").evaluate(video => video.play());
        } else {
          await page.frameLocator("iframe").locator('html[lang="en"]').waitFor({ state: "attached" });
        }
        await page.click("#language");
      }
      if (count > 1) {
        if (copy) {
          await page.waitForFunction(() => {
            const video = document.querySelector("video");
            return video.readyState >= 2 && !video.seeking && video.currentSrc.includes("Deutsch");
          });
          await page.locator("video").evaluate(video => { video.currentTime = video.duration - .35; });
        } else if (phone) await page.click("#next");
        else {
          // The matrix reaches the real ending of every film. Here check
          // that Ascent’s completion message advances the whole screening.
          const view = await (await page.waitForSelector("#stage iframe")).contentFrame();
          await view.evaluate(() => { void ascent.finished(); });
        }
        await page.waitForFunction(({ number, name, local }) => {
          const selected = new URLSearchParams(local ? location.hash.slice(1) : location.search);
          return document.querySelector("#position").textContent === number + " / 18" && selected.get("film") === name;
        }, { number: nextNumber, name: nextName, local: !!copy });
        await ready(true);
        if (copy && bilingual) assert.deepEqual(await page.locator("video").evaluate(video =>
          [video.volume, video.playbackRate, video.querySelector("track").track.mode]), [.65, .9, "showing"]);
        await snap("04-next");
        await page.click("#previous");
        await ready();
      }
      await page.click("#all");
      await page.locator("#library").waitFor();
      assert(await page.isHidden("#player"));
      if (copy) {
        const path = file => new URL(file, address).href;
        if (!proof) {
          assert.equal(await page.getAttribute("#book", "href"), "Begleitbuch.html?language=de");
          await page.locator("#credits").click();
          await page.waitForURL(/Abspann\.html/);
        } else await page.goto(path("Abspann-Probe.html"));
        for (const language of ["de", "en"]) {
          await page.waitForSelector("main." + language);
          await page.evaluate(() => document.fonts.ready);
          assert.equal(await page.getAttribute("html", "lang"), language);
          const links = await page.evaluate(() => [...document.querySelectorAll("a[href]")].map(a => a.href));
          for (const url of links) {
            if (url.startsWith("file:")) assert(existsSync(fileURLToPath(url)), url);
            else assert(url.startsWith("https://"), url);
          }
          assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
          if (language === "de") {
            await snap("05-credits");
            await page.locator("main.de nav a[hreflang=en]").click();
          }
        }
        if (!proof) {
          await page.goto(path("Daten/Bildprotokoll.html"));
          const strip = page.locator("article .stills").first();
          await strip.scrollIntoViewIfNeeded();
          await strip.evaluate(node => Promise.all([...node.querySelectorAll("img")].map(image => image.decode())));
          await page.evaluate(() => document.fonts.ready);
          const layout = await strip.evaluate(node => {
            const frames = [...node.querySelectorAll("img")];
            return frames.map(image => {
              const { x, top, width, height } = image.getBoundingClientRect();
              const style = getComputedStyle(image);
              return { x, top, width, height, natural: [image.naturalWidth, image.naturalHeight],
                fit: style.objectFit, part: parseFloat(style.objectPosition) };
            });
          });
          assert.equal(layout.length, 4);
          const columns = phone ? 2 : 4;
          for (const [k, item] of layout.entries()) {
            assert.deepEqual(item.natural, [1536, 216]);
            assert.equal(item.fit, "cover");
            assert(Math.abs(item.part - k * 100 / 3) < .01);
            assert(Math.abs(item.width * 9 / 16 - item.height) < 1);
            assert(item.x >= 0 && item.x + item.width <= viewport.width + 1);
            assert.equal(item.top, layout[k - k % columns].top);
            if (k >= columns) assert(item.top > layout[k - columns].top);
          }
          await snap("05-stills");
        }
        // Open a later sentence directly from the book. Play() may have
        // succeeded before loadedmetadata. Seeking has to survive that race.
        const book = proof ? "Leseprobe.html" : "Begleitbuch.html";
        await page.goto(path(book + "?language=de#de-" + firstName));
        const jump = page.locator("#de-" + firstName + ' .markers a[href*="passage="]').nth(2);
        const passage = Number(new URLSearchParams(new URL(await jump.getAttribute("href"), address).hash.slice(1)).get("passage"));
        assert(passage >= 3);
        await jump.click();
        await page.locator("#loading").waitFor({ state: "hidden" });
        await page.waitForFunction(() => {
          const film = document.querySelector("video");
          return film?.readyState >= 2 && !film.seeking && (!film.paused || !document.querySelector("#play-here")?.hidden);
        });
        if (await page.locator("#play-here").isVisible()) {
          await page.waitForFunction(() => document.querySelector("video").readyState >= 3);
          await page.waitForTimeout(500);
          assert(!await page.locator("video").evaluate(video => video.controls));
          await snap("06-passage");
          await page.locator("#play-here").click();
          await page.locator("#play-here").waitFor({ state: "hidden" });
          assert(await page.locator("video").evaluate(video => video.controls));
        }
        await ready();
        const drift = await page.evaluate(n => {
          const film = JSON.parse(document.querySelector("#programme").textContent).films[0];
          return document.querySelector("video").currentTime - film.editions.de.times[n];
        }, passage);
        assert(drift > -.3 && drift < 4, "passage opened " + drift + "s from its cue");
        // Look at a long caption over a real frame in both compositions.
        // Wait for Chromium to finish seeking and switch the displayed cue.
        const cue = await page.locator("video").evaluate(video => {
          const cues = [...video.querySelector("track").track.cues];
          const near = cues.filter(cue => cue.startTime > video.currentTime && cue.startTime < video.currentTime + 40);
          const long = (near.length ? near : cues).sort((a, b) => b.text.length - a.text.length)[0];
          video.pause();
          video.currentTime = (long.startTime + long.endTime) / 2;
          return long.text;
        });
        await page.waitForFunction(text => {
          const video = document.querySelector("video");
          return video.readyState >= 3 && !video.seeking && video.querySelector("track").track.activeCues?.[0]?.text === text;
        }, cue);
        await page.waitForTimeout(500);
        await snap("07-caption");
        if (bilingual) {
          // A second switch can happen before the new file has metadata.
          // In that interval the browser reports time 0 and speed 1.
          const settings = () => page.locator("video").evaluate(v =>
            [v.currentTime, v.paused, v.volume, v.playbackRate, v.querySelector("track").track.mode, location.hash]);
          await page.locator("video").evaluate(v => { v.volume = .62; v.playbackRate = .89; });
          const before = await settings();
          await page.evaluate(() => {
            const button = document.getElementById("language");
            button.click();
            button.click();
          });
          await page.waitForFunction(() => {
            const v = document.querySelector("video");
            return v.readyState >= 2 && !v.seeking && v.querySelector("track")?.track.cues?.length;
          });
          assert.deepEqual(await settings(), before);
        }
        if (!phone) {
          const expected = await page.evaluate(n =>
            JSON.parse(document.getElementById("programme").textContent).films[0].editions.de.times[n], passage);
          assert.equal(new URLSearchParams(new URL(page.url()).hash.slice(1)).get("passage"), String(passage));
          await retryPassage(browser, viewport, page.url(), expected);
        }
      }
      assert.deepEqual(errors, []);
      console.log("✓", label, size, count, bilingual ? "de en" : "de");
    } catch (error) {
      console.error(errors.slice(0, 4));
      await snap("error").catch(() => {});
      throw error;
    } finally {
      await page.close();
    }
  }
} finally {
  await browser?.close();
  server?.kill();
}
