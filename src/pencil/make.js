// Makes one thing or one person and gives back plain lists of numbers, so that a worker can hand them over.
import { figure } from "./figures.js";
import { thing } from "./things.js";

const listsOf = (geometry) => Object.fromEntries(Object.entries(geometry.attributes).map(([name, { array, itemSize }]) => [name, [array, itemSize]]));
export function make({ key, one, detail }) {
  const geometry = one ? figure(one, detail) : thing(key);
  const near = { index: geometry.index?.array, attributes: listsOf(geometry) };
  return { key, near, far: coarse(near) };
}
/** The same from far away: corners that lie close together become one, and the triangles between them are gone. */
function coarse({ index, attributes }, cell = 0.13) {
  const [at] = attributes.position;
  const count = at.length / 3;
  const order = index ?? Uint32Array.from({ length: count }, (_, i) => i);
  const { tone: [tone], surf: [surf], normal: [normal] } = attributes;
  const first = new Map();
  const to = new Uint32Array(count);
  const kept = [];
  for (let i = 0; i < count; i++) {
    const spot = [0, 1, 2].map((k) => Math.round(at[i * 3 + k] / cell));
    const side = [0, 1, 2].map((k) => Math.round(normal[i * 3 + k] * 0.8));
    const key = `${spot} ${side} ${Math.round(tone[i * 3] * 9)} ${Math.round(tone[i * 3 + 1] * 9)} ${Math.round(tone[i * 3 + 2] * 9)} ${surf[i * 4 + 2]}`;
    if (!first.has(key)) first.set(key, kept.push(i) - 1);
    to[i] = first.get(key);
  }
  const spotOf = (i) => [0, 1, 2].map((k) => Math.round(at[kept[i] * 3 + k] / cell)).join();
  const spots = kept.map((_, i) => spotOf(i));
  const triangles = [];
  for (let i = 0; i < order.length; i += 3) {
    const [a, b, c] = [to[order[i]], to[order[i + 1]], to[order[i + 2]]];
    if (spots[a] !== spots[b] && spots[b] !== spots[c] && spots[a] !== spots[c]) triangles.push(a, b, c);
  }
  return {
    index: Uint16Array.from(triangles),
    attributes: Object.fromEntries(Object.entries(attributes).map(([name, [array, wide]]) => {
      const less = new array.constructor(kept.length * wide);
      kept.forEach((from, i) => less.set(array.subarray(from * wide, from * wide + wide), i * wide));
      return [name, [less, wide]];
    })),
  };
}
