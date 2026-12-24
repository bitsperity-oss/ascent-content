import { cp, rm } from "node:fs/promises";
import { build } from "esbuild";

const OUT = "../../works/pythagoras";

await rm(OUT, { recursive: true, force: true });
await cp("public", OUT, { recursive: true });
await build({ entryPoints: ["film/main.js"], outfile: `${OUT}/main.js`, bundle: true, minify: true, format: "esm", target: "es2022", legalComments: "eof" });
