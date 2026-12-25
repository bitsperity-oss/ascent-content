// Builds one work of the series into works/<name>/: the shared star, fonts and style, then its own files, then its script.
import { existsSync } from "node:fs";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = fileURLToPath(new URL("../../", import.meta.url));

export async function bundle(name, options = {}) {
  const [from, to] = [`${root}src/${name}`, `${root}works/${name}`];
  await rm(to, { recursive: true, force: true });
  await mkdir(to, { recursive: true });
  await cp(`${root}shared/together/public`, to, { recursive: true });
  await cp(`${root}shared/together/together.css`, `${to}/together.css`);
  await cp(`${from}/public`, to, { recursive: true });
  // Named differently in the sources, because Ascent takes every folder with a work.json for a work.
  if (existsSync(`${from}/about.json`)) await cp(`${from}/about.json`, `${to}/work.json`);
  else await writeFile(`${to}/work.json`, JSON.stringify({ name, title: name, summary: name, description: name, kind: "film", place: ["Technology"], languages: ["en", "de"], preview: "star.webp", minutes: 3, devices: ["phone", "desktop"], license: "MIT AND CC-BY-SA-4.0" }));
  // The star is part of the page, so it stands there before the film begins to work. The script waits until it has been seen.
  const page = await readFile(`${to}/index.html`, "utf8");
  await writeFile(`${to}/index.html`, page.replace("<body>", '<body>\n<div id="together-wait"><img src="star.webp" alt="" draggable="false"></div>'));
  const banner = { js: 'await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));' };
  await build({ entryPoints: [`${from}/main.js`], outfile: `${to}/main.js`, bundle: true, minify: true, format: "esm", target: "es2022", legalComments: "eof", loader: { ".glsl": "text" }, banner, ...options });
}
