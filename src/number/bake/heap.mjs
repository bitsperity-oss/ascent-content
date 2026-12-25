// Lets the sand fall once, so that a heap lies there from the first picture on. node heap.mjs ../public
import { writeFileSync } from "node:fs";
import { createHeap, randomFrom } from "../heap.js";

const COUNT = 4600;
const heap = createHeap(COUNT), random = randomFrom(9);
let out = 0;
for (let t = 0; out < COUNT || (heap.moving > 0 && t < 3000); t++) {
  for (let k = 0; k < 9 && out < COUNT; k++, out++) {
    const a = random() * 6.283, r = Math.sqrt(random()) * 3.4;
    heap.put(out, Math.cos(a) * r, 15 + out * 0.0012 + k * 1.1, Math.sin(a) * r, 0, -8, 0);
  }
  heap.step(1 / 60);
  if (t % 100 === 0) console.log(t, out, heap.moving);
}
const buffer = Buffer.alloc(COUNT * 6);
let wide = 0, high = 0;
heap.at.forEach((v, i) => { buffer.writeInt16LE(Math.round(v * 512), i * 2); });
for (let i = 0; i < COUNT; i++) (wide = Math.max(wide, Math.hypot(heap.at[i * 3], heap.at[i * 3 + 2]))), (high = Math.max(high, heap.at[i * 3 + 1]));
const radii = Array.from({ length: COUNT }, (_, i) => Math.hypot(heap.at[i * 3], heap.at[i * 3 + 2])).sort((a, b) => a - b);
console.log("as wide as", wide, "as high as", high, "half within", radii[COUNT / 2], "90% within", radii[Math.floor(COUNT * 0.9)]);
writeFileSync(`${process.argv[2]}/heap.bin`, buffer);
