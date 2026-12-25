// Unpacks what bake/ has carved: toys.bin holds the corners of every thing, as differences between neighbours, squeezed.
import * as THREE from "three";

/** `rest` is asked between the things, so that the page can breathe. */
export async function loadToys(rest = () => {}) {
  const squeezed = await (await fetch("toys.bin")).arrayBuffer();
  const bytes = new Uint8Array(await new Response(new Blob([squeezed]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
  const long = new DataView(bytes.buffer).getUint32(0, true);
  const list = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + long)));
  let at = 4 + long;
  const read = (count, width, wide) => {
    const out = new Int32Array(count * width);
    for (let m = 0; m < width; m++) {
      let before = 0;
      for (let i = 0; i < count; i++) {
        let v = 0;
        for (let b = 0; b < wide; b++) v = (v << 8) | bytes[at + b * count + i];
        if (wide === 1) before = (before + v) & 255;
        else before += v & 1 ? -((v + 1) >> 1) : v >> 1;
        out[i * width + m] = before;
      }
      at += count * wide;
    }
    return out;
  };
  const toys = {};
  for (const [name, count, size, corners] of list) {
    const place = read(count, 3, 2), way = read(count, 3, 1), look = read(count, 6, 1), index = read(corners / 3, 3, 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(Float32Array.from(place, (v) => (v / 8191) * size), 3));
    geometry.setAttribute("normal", new THREE.BufferAttribute(Int8Array.from({ length: count * 4 }, (_, i) => (i % 4 === 3 ? 0 : (way[((i / 4) | 0) * 3 + (i % 4)] - 64) * 2)), 4, true));
    const paint = new Uint8Array(count * 4), more = new Uint8Array(count * 4);
    for (let i = 0; i < count; i++) {
      for (let m = 0; m < 4; m++) paint[i * 4 + m] = look[i * 6 + m];
      more[i * 4] = look[i * 6 + 4];
      more[i * 4 + 1] = look[i * 6 + 5];
    }
    geometry.setAttribute("paint", new THREE.BufferAttribute(paint, 4, true));
    geometry.setAttribute("more", new THREE.BufferAttribute(more, 4, false));
    geometry.setIndex(new THREE.BufferAttribute(count > 65535 ? Uint32Array.from(index) : Uint16Array.from(index), 1));
    geometry.computeBoundingSphere();
    toys[name] = geometry;
    await rest();
  }
  return toys;
}
