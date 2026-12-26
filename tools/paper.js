// Check the local, bilingual reading edition and print both books.
import { strict as assert } from "node:assert";
import { mkdir, readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { fieldnotes } from "../shared/together/fieldnotes.js";
import { written } from "./captions.js";

const proof = process.argv.includes("--proof");
const folder = ".look/player/book";
const address = pathToFileURL("Filme/" + (proof ? "Leseprobe" : "Begleitbuch") + ".html").href;
const output = proof ? folder : "Filme";
await mkdir(folder, { recursive: true });
const browser = await chromium.launch({ channel: "chromium" });
const faults = [];
try {
  for (const language of ["de", "en"]) {
    const page = await browser.newPage({ viewport: { width: 1200, height: 980 } });
    page.on("pageerror", e => faults.push(e.message));
    page.on("console", event => { if (event.type() === "error") faults.push(event.text()); });
    page.on("request", r => { if (/^https?:/i.test(r.url())) faults.push("unexpected request"); });
    await page.goto(address + "?language=" + language);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => Promise.all(Array.from(document.images, image => image.decode())));
    const active = page.locator("main:visible");
    assert.equal(await active.count(), 1);
    assert.equal(await active.getAttribute("lang"), language);
    assert.equal(await active.locator(".page").count(), 28);
    assert.equal(await active.locator(".lexicon dt").count(), 24);
    assert.equal(await active.locator(".film").count(), 18);
    assert.equal(await active.locator(".markers > *").count(), 54);
    if (!proof) assert.equal(await active.locator(".markers > a").count(), 54);
    const scripts = await Promise.all(Object.keys(fieldnotes).map(async name => {
      const voices = JSON.parse(await readFile(`src/${name}/spoken.json`, "utf8"))[language];
      return Object.values(voices).map(({ line }) => written(line, language));
    }));
    const actual = await active.locator(".transcript").evaluateAll(sections =>
      sections.map(section => Array.from(section.querySelectorAll("p"), p => {
        const copy = p.cloneNode(true);
        copy.querySelector("time")?.remove();
        return copy.textContent;
      })));
    assert.deepEqual(actual, scripts, "Every spoken line must appear in its own film and language");
    // A handwritten chapter mark and the same line in the transcript
    // must lead to the identical spoken passage in this language.
    const timings = await active.evaluate(book => {
      const bad = [];
      const clock = s => { const [m, sec] = s.split(":").map(Number); return 60 * m + sec; };
      for (const section of book.querySelectorAll(".film")) {
        const transcript = [...section.querySelectorAll(".transcript a")];
        if (!transcript.length) continue;
        let last = -1;
        for (const [i, a] of transcript.entries()) {
          const slug = new URLSearchParams(a.hash.slice(1));
          const time = clock(a.querySelector("time").textContent);
          if (slug.get("language") !== book.lang || book.lang + "-" + slug.get("film") !== section.id ||
              Number(slug.get("passage")) !== i + 1 || !(time > last)) bad.push([section.id, a.hash]);
          last = time;
        }
        for (const a of section.querySelectorAll(".markers a")) {
          const line = transcript.find(b => b.href === a.href);
          if (line?.querySelector("time").textContent !== a.querySelector("time").textContent) bad.push([section.id, a.hash]);
        }
      }
      for (const a of book.querySelectorAll(".appendix a:has(time)")) {
        const line = Array.from(book.querySelectorAll(".transcript a")).find(b => b.href === a.href);
        if (line?.querySelector("time").textContent !== a.querySelector("time").textContent) bad.push(["appendix", a.hash]);
      }
      return bad;
    });
    assert.deepEqual(timings, [], "chapter timing");
    const missing = await page.evaluate(() => Array.from(document.querySelectorAll('a[href^="#"]')).map(a => a.hash).filter(h => !document.getElementById(h.slice(1))));
    assert.deepEqual(missing, [], "dead anchor");
    const save = async (label, id) => {
      const area = page.locator("#" + language + "-" + id);
      await area.screenshot({ style: "nav { visibility: hidden !important }", path: `${folder}/${language}-${label}-${id}.jpg`, type: "jpeg", quality: 93, timeout: 50000 });
    };
    if (language === "de") {
      for (const item of ["front", "toc", "drop", "breaks", "power", "waves", "words", "change", "money", "payment", "back"]) await save("desktop", item);
    }
    for (const width of [320, 390, 720, 768, 1024]) {
      await page.setViewportSize({ width, height: 844 });
      const overflow = await active.evaluate(book => {
        for (const d of book.querySelectorAll("details")) d.open = true;
        const spill = [...book.querySelectorAll(".page")].filter(div => div.scrollWidth - div.clientWidth > 1).map(div => div.id);
        for (const svg of book.querySelectorAll(".lexicon svg")) {
          const box = svg.getBoundingClientRect();
          for (const text of svg.querySelectorAll("text")) {
            const rect = text.getBoundingClientRect();
            if (rect.left < box.left || rect.top < box.top || rect.right > box.right || rect.bottom > box.bottom) {
              spill.push([svg.closest(".lexicon").id, text.textContent]);
            }
          }
        }
        if (document.documentElement.scrollWidth > innerWidth + 1) spill.push("page");
        for (const d of book.querySelectorAll("details")) d.open = false;
        return spill;
      });
      if (overflow.length) faults.push([language, width, ...overflow]);
      if (width === 390 && language === "de") for (const id of ["front", "drop", "time", "money", "payment"]) await save("phone", id);
    }
    await page.setViewportSize({ width: 794, height: 1123 });
    await page.emulateMedia({ media: "print" });
    await page.evaluate(() => document.fonts.ready);
    // Chromium expands embedded WebP images to uncompressed print
    // bitmaps. Keep linework and text as vectors, and embed photographs
    // directly as high-resolution JPEGs. The HTML images stay untouched.
    for (const image of await active.locator("img:not(.brand img)").all()) {
      const file = await image.getAttribute("src");
      assert.match(file, /^Bilder\/[a-zA-Z0-9-]+\.webp$/);
      const content = await readFile("Filme/" + file);
      await image.evaluate(async (image, webp) => {
        image.src = "data:image/webp;base64," + webp;
        await image.decode();
        const panel = document.createElement("canvas");
        const scale = Math.min(1, (image.classList.contains("vista") ? 1800 : 1200) / image.naturalWidth);
        panel.width = Math.round(image.naturalWidth * scale);
        panel.height = Math.round(image.naturalHeight * scale);
        const c = panel.getContext("2d", { alpha: false });
        c.imageSmoothingQuality = "high";
        c.drawImage(image, 0, 0, panel.width, panel.height);
        image.src = panel.toDataURL("image/jpeg", .95);
        await image.decode();
      }, content.toString("base64"));
    }
    const sizes = await active.evaluate(book => [...book.querySelectorAll(".page:not(.cover)")].map(div => {
      const rect = div.getBoundingClientRect();
      const spare = rect.bottom - div.querySelector("footer").getBoundingClientRect().bottom;
      return [div.id, Math.round(spare), div.scrollWidth - div.clientWidth];
    }));
    const crowded = sizes.filter(([, spare, wide]) => spare < 40 || wide > 1);
    if (crowded.length) faults.push(crowded);
    console.log(language, "print", sizes.map(([, spare]) => spare).join(" "));
    const title = language === "de" ? "Die-39-Minuten" : "The-39-Minutes";
    // PDF viewers differ in their handling of file URLs. Keep the
    // external sources and internal navigation. Only the HTML book
    // uses local files, including its timed links to the screening.
    await page.evaluate(() => {
      for (const a of document.querySelectorAll("a")) {
        if (a.protocol === "file:" && !a.getAttribute("href")?.startsWith("#")) a.removeAttribute("href");
      }
    });
    const data = await page.pdf({ path: `${output}/${title}.pdf`, printBackground: true, tagged: true, preferCSSPageSize: true, outline: true });
    const pages = data.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length;
    if (pages !== 28) faults.push([language, pages, "pages"]);
    console.log(title, pages, "pages", Math.ceil(data.length / 1e3), "KB");
    await page.close();
  }
} finally {
  await browser.close();
}
assert.deepEqual(faults, []);
