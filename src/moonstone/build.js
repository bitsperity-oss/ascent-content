import { build } from "esbuild";
import { bundle } from "../../shared/together/build.js";

await bundle("moonstone");
// The room with the keys runs beside the film, so that signing never makes a picture late.
await build({ entryPoints: ["signer.js"], outfile: "../../works/moonstone/signer.js", bundle: true, minify: true, format: "iife", target: "es2022", legalComments: "eof" });
