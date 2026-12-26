// Print the two paintings with the same drawing code as the opening
// and the final walk. Use the actual portrait composition, without a crop.
import { build } from "esbuild";
import { chromium } from "playwright";
import { writeFile, mkdir } from "node:fs/promises";

export async function makeCovers(directory) {
  await mkdir(directory, { recursive: true });
  const result = await build({
    stdin: {
      contents: 'import { paint } from "./shared/together/dusk.js"; import { painting } from "./shared/together/reach.js"; globalThis.plates = { paint, painting };',
      resolveDir: process.cwd(),
    },
    format: "iife", bundle: true, minify: true, write: false,
  });
  const browser = await chromium.launch({ channel: "chromium" });
  try {
    const page = await browser.newPage();
    await page.addScriptTag({ content: result.outputFiles[0].text });
    for (const front of [true, false]) {
      const webp = await page.evaluate(front => {
        const panel = document.createElement("canvas");
        const w = 800, h = Math.round(w * 297 / 210), ratio = 2;
        panel.width = w * ratio;
        panel.height = h * ratio;
        if (front) {
          plates.paint(panel, panel.width, panel.height)(1.8);
        } else {
          const c = panel.getContext("2d");
          c.lineCap = c.lineJoin = "round";
          c.scale(ratio, ratio);
          const cache = (_, draw) => {
            c.save();
            draw(c);
            c.restore();
          };
          const state = { dawn: true, close: 0, walk: .55, built: true, ink: 0, flood: 0, friends: true, way: 0, minutes: false };
          plates.painting({ c, w, h, cache, t: 4.4 }, state);
        }
        return panel.toDataURL("image/webp", .94).split(",")[1];
      }, front);
      const file = front ? "/Tal.webp" : "/Steg.webp";
      await writeFile(directory + file, Buffer.from(webp, "base64"));
    }
  } finally {
    await browser.close();
  }
}
