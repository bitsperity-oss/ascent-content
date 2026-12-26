// The continuous screening opens on the same lake as the 18 films.
// Draw this one short passage at the film clock. The star settles where
// the first film will pick it up. No page, font or image is read online.
import { chromium } from "playwright";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";

const input = "shared/together/";
const painting = await readFile(input + "dusk.js", "utf8");
const [star, serif, sans] = await Promise.all(["star.webp", "fonts/fraunces.woff2", "fonts/plex-sans.woff2"]
  .map(async name => (await readFile(input + "public/" + name)).toString("base64")));
const hash = createHash("sha256").update(painting).update(star).update(serif).update(sans)
  .update(await readFile(import.meta.filename)).digest("hex");
const posterOnly = process.argv.includes("--poster");
const requested = process.argv.slice(2).filter(value => !["--proof", "--poster"].includes(value));
const languages = requested.length ? requested : ["de", "en"];
assert(languages.every(language => ["de", "en"].includes(language)));
const frames = 224;
const inspect = process.argv.includes("--proof");
const browser = await chromium.launch({ channel: "chromium" });
try {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.addScriptTag({ type: "module", content: painting + "\nwindow.lake = paint;" });
  await page.waitForFunction(() => window.lake);
  await page.evaluate(async ({ star, serif, sans }) => {
    const mark = new Image();
    mark.src = "data:image/webp;base64," + star;
    const face = (name, data) => new FontFace(name, "url(data:font/woff2;base64," + data + ")", { weight: "100 900" })
      .load().then(font => document.fonts.add(font));
    await Promise.all([mark.decode(), face("Fraunces", serif), face("Plex", sans)]);
    const { sin, cos, PI, exp } = Math;
    const ease = x => (x = Math.max(0, Math.min(1, x)), x * x * x * (10 + x * (-15 + x * 6)));
    const canvas = () => document.createElement("canvas");
    const landscape = canvas(), out = Object.assign(canvas(), { width: 1920, height: 1080 });
    const still = lake(landscape, 1788, 1006);
    const c = out.getContext("2d", { alpha: false });
    const centre = 960, summit = 1080 * .42, water = 1080 * .599;
    const veil = c.createLinearGradient(0, 0, 0, 1080);
    for (const [a, b] of [[0, "#03101eb3"], [.34,"#0719299c"], [.56,"#09162417"], [.73, "#05192c33"], [1, "#03101eb3"]]) veil.addColorStop(a,b);
    const sparks = Array.from({ length: 18 }, (_, i) => {
      const x = (i - 8.5) / 8.5;
      return { x, phase: i * 4.183, size: 6 + 4 * sin(i * 5.3) ** 2, delay: 1.16 * Math.abs(x) + .25 * sin(i), depth: .23 + .66 * cos(8 * i) ** 2 };
    });
    function fleck(x, y, r, a, reflected) {
      if (a <= 0) return;
      c.save();
      c.globalAlpha = a;
      c.translate(x, y);
      c.scale(reflected ? 2.45 : 1, reflected ? .17 : 1);
      const g = c.createRadialGradient(0,0,0,0,0,r * 3);
      g.addColorStop(0,"#ffdf95");
      g.addColorStop(.24,"#fdb1527d");
      g.addColorStop(1,"#e17e2d00");
      c.fillStyle = g;
      c.fillRect(-3*r,-3*r,6*r,6*r);
      c.fillStyle = "#fff8d3";
      c.beginPath();
      c.moveTo(0, -r);
      for (let i = 0; i < 4; i++) {
        c.quadraticCurveTo(.075 * r, -.075 * r, r, 0);
        c.rotate(PI / 2);
      }
      c.fill();
      c.restore();
    }
    function words(title, y, font, colour, tracking, a) {
      c.save();
      c.font = font;
      c.letterSpacing = tracking + "px";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillStyle = colour;
      c.shadowColor = "#03101f";
      c.shadowBlur = 21;
      c.shadowOffsetY = 3;
      c.globalAlpha = a;
      c.fillText(title, centre, y, 1670);
      c.restore();
    }
    window.titleFrame = ([n, language, poster = false]) => {
      const t = n / 25, de = language === "de";
      still(t + 2.1);
      c.fillStyle = "#04060d";
      c.fillRect(0, 0, 1920, 1080);
      const opening = ease(t / 1.25);
      c.globalAlpha = opening;
      c.drawImage(landscape, 0, 0, 1920, 1080);
      c.globalAlpha = 1 - ease((t - 5.59) / 2.2);
      c.fillStyle = veil;
      c.fillRect(0, 0, 1920, 1080);
      c.globalAlpha = 1;
      const arrive = ease((t - 6.32) / 2.15);
      for (const { x, size, phase, delay, depth } of sparks) {
        const lift = ease((t - delay * .7 - .09) / 3.64);
        const join = ease((t - 5.03 - .78 * (1.3 - delay)) / 1.88);
        const u = lift * (1 - join);
        const a = ease((t - .05 - delay * .19) / .86) * (1 - ease((t - 6.9) / .64));
        const sparkle = (.74 + .26 * sin(phase + 2.2 * t)) * a;
        const X = centre + x * (286 + 345 * lift) * (1 - join) + (1 - join) * sin(t * 1.3 + phase) * 4;
        const Y = water + depth * 173 * (1 - lift) - (98 + 65 * (1 - x * x)) * lift
          + (summit - water + 98 + 65 * (1 - x * x)) * join + u * 3 * cos(1.7 * t + phase);
        const R = size * (.67 + .33 * sin(phase + t * 1.1) ** 2);
        fleck(X, Y, R, sparkle, false);
        const y = water + (water - Y) * .86;
        if (y > water) {
          for (let b = 0; b < 5; b++) fleck(X + 6 * sin(t * 2.2 + b * 3.9 + phase),
            y - b * 6 + 1.8 * cos(t * 1.7 + phase), R * (.78 - .091 * b), sparkle * .28 * (1 - join) * lift, true);
        }
      }
      const type = ease((t - .45) / 1.26) * (1 - ease((t - 5.2) / 1.42));
      const print = ease((t - .73) / 1.21) * (1 - ease((t - 5.55) / 1.1));
      words("bitsperity", 167 - 6 * type, "400 41px Fraunces", "#ffe4b2", 1.3, type);
      words(de ? "Die 39 Minuten" : "The 39 Minutes", 337 - 18 * print, "425 137px Fraunces", "#fff4df", -3.1, print);
      const note = ease((t - 1.15) / 1.1) * (1 - ease((t - 6.12) / .96));
      // The programme has a live, accessible warning below the player.
      // Keep the text in the film itself when it travels without that page.
      if (poster) {
        words(de ? "18 KAPITEL" : "18 CHAPTERS", 880, "500 36px Plex", "#ffe5b6", 6.5, note);
      } else {
        words(de ? "18 KAPITEL" : "18 CHAPTERS", 847, "500 27px Plex", "#ffe5b6", 5.7, note);
        words(de ? "In Kapitel 13 und 18 sind helle Blitze zu sehen." : "Chapters 13 and 18 contain bright flashes.",
          914, "420 29px Plex", "#d4e5e2", .1, note);
      }
      const side = 1080 * .30 * (100 / 86) * (.04 + .99 * arrive);
      c.globalAlpha = ease((t - 6.32) / 1.25);
      c.drawImage(mark, centre - side / 2, summit - side / 2, side, side);
      c.globalAlpha = 1;
      return out.toDataURL("image/jpeg", .978).split(",")[1];
    };
  }, { star, serif, sans });
  for (const language of languages) {
    const base = ".look/cinema/" + language;
    const folder = posterOnly ? JSON.parse(await readFile(base + "/title.json", "utf8")).folder
      : base + "/title/" + hash.slice(0,16);
    assert(folder.startsWith(base + "/title/") && /^[a-f0-9]{16}$/.test(folder.slice(base.length + 7)));
    await mkdir(folder, { recursive: true });
    const poster = await page.evaluate(options => window.titleFrame(options), [98, language, true]);
    await writeFile(folder + "/poster.jpg", Buffer.from(poster, "base64"));
    if (posterOnly) continue;
    const chosen = new Set([0, 22, 38, 65, 98, 125, 141, 158, 169, 180, 193, 205, frames - 1]);
    for (let n = 0; n < frames; n++) {
      if (inspect && !chosen.has(n)) continue;
      const file = folder + "/" + String(n).padStart(4, "0") + ".jpg";
      const jpeg = await page.evaluate(options => window.titleFrame(options), [n, language]);
      await writeFile(file + ".part", Buffer.from(jpeg, "base64"));
      await rename(file + ".part", file);
    }
    if (!inspect) {
      await writeFile(".look/cinema/" + language + "/title.json", JSON.stringify({ folder, language, hash, frames }, null, 2));
    }
    console.log(language, inspect ? "study" : frames, folder);
  }
} finally {
  await browser.close();
}
