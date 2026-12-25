// Letters as distance fields: sharp from a speck to larger than the screen, and each one a thing that can move.
import * as THREE from "three";

const SIZE = 72;
const CELL = 112;
const LEFT = 20;
const BASE = 80;
const REACH = 12;
const ACROSS = 12;
const FONT = `400 ${SIZE}px Fraunces`;

const canvas = Object.assign(document.createElement("canvas"), { width: CELL, height: CELL });
const pen = canvas.getContext("2d", { willReadFrequently: true });
const cells = new Map();
const wide = new Map();
let data = new Uint8Array(0);
export const atlas = { value: null };
export const atlasSize = { value: new THREE.Vector2(1, 1) };

/** The nearest distance to a set of points along one line, after Felzenszwalb and Huttenlocher. */
function nearest(grid, at, step, n, f, v, z) {
  let k = 0;
  v[0] = 0;
  z[0] = -1e20;
  z[1] = 1e20;
  for (let q = 0; q < n; q++) f[q] = grid[at + q * step];
  for (let q = 1; q < n; q++) {
    let s;
    do s = (f[q] - f[v[k]] + q * q - v[k] * v[k]) / (q - v[k]) / 2;
    while (s <= z[k] && --k > -1);
    v[++k] = q;
    z[k] = s;
    z[k + 1] = 1e20;
  }
  for (let q = 0, j = 0; q < n; q++) {
    while (z[j + 1] < q) j++;
    grid[at + q * step] = f[v[j]] + (q - v[j]) ** 2;
  }
}
function draw(letter, to, x0, y0, stride) {
  pen.fillStyle = "#000";
  pen.fillRect(0, 0, CELL, CELL);
  pen.fillStyle = "#fff";
  pen.font = FONT;
  pen.fillText(letter, LEFT, BASE);
  const { data: seen } = pen.getImageData(0, 0, CELL, CELL);
  const many = CELL * CELL;
  const outer = new Float64Array(many);
  const inner = new Float64Array(many);
  for (let i = 0; i < many; i++) {
    const a = seen[i * 4] / 255;
    outer[i] = a >= 1 ? 0 : a <= 0 ? 1e20 : Math.max(0, 0.5 - a) ** 2;
    inner[i] = a <= 0 ? 0 : a >= 1 ? 1e20 : Math.max(0, a - 0.5) ** 2;
  }
  const [f, v, z] = [new Float64Array(CELL), new Uint16Array(CELL), new Float64Array(CELL + 1)];
  for (const grid of [outer, inner]) {
    for (let x = 0; x < CELL; x++) nearest(grid, x, CELL, CELL, f, v, z);
    for (let y = 0; y < CELL; y++) nearest(grid, y * CELL, 1, CELL, f, v, z);
  }
  for (let i = 0; i < many; i++) {
    const far = Math.sqrt(outer[i]) - Math.sqrt(inner[i]);
    to[(y0 + Math.floor(i / CELL)) * stride + x0 + (i % CELL)] = Math.round(255 * Math.min(1, Math.max(0, 0.5 - far / (2 * REACH))));
  }
}

/** Draws every letter of the text into the atlas. Call it before anything is set. */
export async function cut(text) {
  await document.fonts.load(FONT, "Aäß");
  const letters = [...new Set(text)].filter((letter) => letter.trim());
  const rows = Math.ceil(letters.length / ACROSS);
  const stride = ACROSS * CELL;
  data = new Uint8Array(stride * rows * CELL);
  letters.forEach((letter, i) => {
    cells.set(letter, i);
    draw(letter, data, (i % ACROSS) * CELL, Math.floor(i / ACROSS) * CELL, stride);
  });
  const texture = new THREE.DataTexture(data, stride, rows * CELL, THREE.RedFormat, THREE.UnsignedByteType);
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  atlas.value = texture;
  atlasSize.value.set(ACROSS, rows);
}

/** How far the pen goes on after a letter, in em, with the next one in mind. */
function step(letter, next) {
  const key = letter + next;
  if (!wide.has(key)) {
    pen.font = FONT;
    wide.set(key, (pen.measureText(key).width - (next ? pen.measureText(next).width : 0)) / SIZE);
  }
  return wide.get(key);
}
export function widthOf(text) {
  let x = 0;
  for (let i = 0; i < text.length; i++) x += step(text[i], text[i + 1] ?? "");
  return x;
}
/** Sets one line. Gives back [x, cell, index in the text] for every letter that can be seen. */
export function set(text) {
  const out = [];
  let x = 0;
  for (let i = 0; i < text.length; i++) {
    if (cells.has(text[i])) out.push([x, cells.get(text[i]), i]);
    x += step(text[i], text[i + 1] ?? "");
  }
  return out;
}

/** A quad for each letter. It is measured in em from the point where the pen stood: cornerOf(). */
export const quad = () => {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0], 3));
  g.setIndex([0, 1, 2, 2, 1, 3]);
  return g;
};
export const TYPE_VERTEX = `
uniform vec2 atlasSize; varying vec2 vCell;
vec2 cornerOf(vec2 c){ return (c * ${CELL}. - vec2(${LEFT}., ${CELL - BASE}.)) / ${SIZE}.; }
void cellOf(float cell, vec2 c){ vCell = (vec2(mod(cell, atlasSize.x), floor(cell / atlasSize.x)) + vec2(c.x, 1. - c.y)) / atlasSize; }`;
export const TYPE_FRAGMENT = `
uniform sampler2D atlas; varying vec2 vCell;
/** x: how much ink, y: distance to the edge in em, inside is positive */
vec2 inkOf(float fat){
  float d = (texture2D(atlas, vCell).r - .5) * ${(2 * REACH) / SIZE};
  vec2 px = vec2(length(dFdx(vCell)), length(dFdy(vCell))) * vec2(textureSize(atlas, 0)) / ${SIZE}.;
  float w = max(px.x, px.y) * .62;
  return vec2(smoothstep(-w, w, d + fat + w * .12), d);
}`;
export const typeUniforms = { atlas, atlasSize };
