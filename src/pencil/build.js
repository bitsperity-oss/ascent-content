import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { bundle } from "../../shared/together/build.js";

await bundle("pencil");
const here = (path) => fileURLToPath(new URL(path, import.meta.url));
await build({ entryPoints: [here("maker.js")], outfile: here("../../works/pencil/maker.js"), bundle: true, minify: true, format: "iife", target: "es2022", legalComments: "eof" });
