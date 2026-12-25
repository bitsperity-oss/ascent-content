// Carves everything in toys.mjs into carved.bin, many at a time. Run by the build when the workshop has changed. fewer.mjs makes of it what the film loads.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { Worker, isMainThread, parentPort } from "node:worker_threads";
import { gzipSync } from "node:zlib";
import { cut, pack } from "./sdf.mjs";
import { toys } from "./toys.mjs";

if (isMainThread) {
  const at = (name) => new URL(name, import.meta.url);
  const mark = createHash("sha256").update(readFileSync(at("sdf.mjs"))).update(readFileSync(at("toys.mjs"))).digest("hex").slice(0, 16);
  const stamp = at("baked.txt");
  if (!existsSync(at("carved.bin")) || !existsSync(stamp) || readFileSync(stamp, "utf8") !== mark) {
    const names = Object.keys(toys), waiting = [...names], meshes = {};
    await Promise.all(Array.from({ length: 10 }, () => new Promise((done, failed) => {
      const worker = new Worker(new URL(import.meta.url));
      const next = () => (waiting.length ? worker.postMessage(waiting.shift()) : (void worker.terminate(), done()));
      worker.on("message", ([name, mesh]) => ((meshes[name] = mesh), next()));
      worker.on("error", failed);
      next();
    })));
    const file = gzipSync(pack(Object.fromEntries(names.map((name) => [name, meshes[name]]))), { level: 9 });
    writeFileSync(at("carved.bin"), file);
    writeFileSync(stamp, mark);
    await (await import("./fewer.mjs")).thinOut();
    console.log(`carved ${names.length} things, ${names.reduce((n, name) => n + meshes[name].shade.length, 0)} corners, ${(file.length / 1e6).toFixed(2)} MB`);
  }
} else parentPort.on("message", (name) => parentPort.postMessage([name, cut(toys[name].thing, toys[name].options)]));
