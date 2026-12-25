// Leaves corners out of the carved things where nobody can see it, and packs what stays into public/toys.bin. A thing with thousands of corners
// on the breadth of a thumb costs the graphics card more than all its light. Run by bake.mjs, or alone: node bake/fewer.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { MeshoptSimplifier } from "three/examples/jsm/libs/meshopt_simplifier.module.js";
import { unpack } from "../toys.js";
import { pack } from "./sdf.mjs";

// How far a corner may move, how much its paint and its shade count, and the least part that stays: up close, and small in the picture.
const LEVELS = [[0.0015, 0.3, 0.05], [0.007, 0.3, 0.03]];

export async function thinOut() {
  const at = (name) => new URL(name, import.meta.url);
  const toys = await unpack(new Uint8Array(gunzipSync(readFileSync(at("carved.bin")))));
  await MeshoptSimplifier.ready;
  const meshes = {};
  for (const [name, { attributes: { position, normal, paint, more }, index }] of Object.entries(toys)) {
    const looks = new Float32Array(position.count * 9);
    for (let i = 0; i < position.count; i++) looks.set([normal.getX(i), normal.getY(i), normal.getZ(i), paint.getX(i), paint.getY(i), paint.getZ(i), paint.getW(i), more.getX(i) * 4, more.getY(i) / 255], i * 9);
    const size = MeshoptSimplifier.getScale(position.array, 3), full = Uint32Array.from(index.array);
    const less = ([error, w, least], from) => MeshoptSimplifier.simplifyWithAttributes(from, position.array, 3, looks, 9, [w * 0.6, w * 0.6, w * 0.6, w * 1.6, w * 1.6, w * 1.6, w * 0.5, w * 2, w], null, Math.ceil((full.length * least) / 3) * 3, error / size, [])[0];
    const near = less(LEVELS[0], full), far = less(LEVELS[1], near);
    // Only the corners that are still used, in their old order.
    const used = [...new Set(near)].sort((a, b) => a - b), place = new Map(used.map((v, i) => [v, i]));
    const all = (read) => used.flatMap(read);
    meshes[name] = {
      position: all((i) => [position.getX(i), position.getY(i), position.getZ(i)]),
      normal: all((i) => [0, 1, 2].map((m) => normal.array[i * 4 + m] / 126)),
      colour: all((i) => [0, 1, 2].map((m) => paint.array[i * 4 + m])),
      shade: all((i) => paint.array[i * 4 + 3] / 252), mat: all((i) => more.getX(i)), edge: all((i) => more.getY(i) / 255),
      index: Array.from(near, (v) => place.get(v)), far: Array.from(far, (v) => place.get(v)),
    };
    console.log(name.padEnd(16), full.length / 3, near.length / 3, far.length / 3);
  }
  const file = gzipSync(pack(meshes), { level: 9 });
  writeFileSync(at("../public/toys.bin"), file);
  console.log(`${(file.length / 1e6).toFixed(2)} MB`);
}
if (process.argv[1]?.endsWith("fewer.mjs")) await thinOut();
