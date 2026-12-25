import { build } from "esbuild";
import { bundle } from "../../shared/together/build.js";

await bundle("rewrite");
// The search for a new seal runs beside the film, so that the picture never waits for it.
await build({ entryPoints: ["chain/forge.js"], outfile: "../../works/rewrite/forge.js", bundle: true, minify: true, format: "iife", target: "es2022", legalComments: "eof" });
