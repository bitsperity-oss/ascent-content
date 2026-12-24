import { cp, rm } from "node:fs/promises";
import { build } from "esbuild";

const OUT = "../../works/rewrite";

await rm(OUT, { recursive: true, force: true });
await cp("public", OUT, { recursive: true });
// Named differently here, because Ascent takes every folder with a work.json for a work.
await cp("about.json", `${OUT}/work.json`);
const usual = { bundle: true, minify: true, format: "esm", target: "es2022", legalComments: "eof" };
await build({ ...usual, entryPoints: ["chain/main.js"], outfile: `${OUT}/main.js` });
await build({ ...usual, entryPoints: ["chain/forge.js"], outfile: `${OUT}/forge.js`, format: "iife" });
