// Scissors: outlines become sheets with an edge that catches the light.
import { THREE } from "./stage.js";

const color = new THREE.Color();
/** The colours of the whole film. */
export const INK = {
  night: "#1d0f28", plum: "#3c1b41", wine: "#5b2450", mauve: "#7c4a80", lilac: "#a57cb8", pale: "#cbacd6", grey: "#cdbfc3", rose: "#e79aa8", coral: "#f4745f", ember: "#d64b46",
  peach: "#ffb18c", cream: "#fff0d6", gold: "#e3a233", brown: "#6d3b27", dark: "#2a1326", white: "#fff8ee",
};
export const rgb = (name) => color.set(INK[name] ?? name).clone();

/** Gives a geometry its colour. extra: [shines by itself, number of the sheet, lets light through, free] */
export function dye(geometry, ink, extra = [0, 0, 0, 0], shade, white = 0.2) {
  const count = geometry.attributes.position.count;
  const [tints, extras] = [new Float32Array(count * 3), new Float32Array(count * 4)];
  const c = rgb(ink);
  const { array } = geometry.attributes.position;
  const normals = geometry.attributes.normal?.array;
  for (let i = 0; i < count; i++) {
    const by = shade ? shade(array[i * 3], array[i * 3 + 1]) : 1;
    // Card is dyed on its face. Where it was cut one sees the white inside.
    const raw = normals && normals[i * 3 + 2] < 0.95 ? white : 0;
    tints.set([c.r, c.g, c.b].map((v) => v * by * (1 - raw) + 0.92 * raw), i * 3);
    extras.set(extra, i * 4);
  }
  geometry.setAttribute("tint", new THREE.BufferAttribute(tints, 3));
  geometry.setAttribute("extra", new THREE.BufferAttribute(extras, 4));
  if (!geometry.attributes.uv) geometry.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  return geometry;
}

/** "M x y L x y Q cx cy x y C ... Z" as an outline. */
export function outline(path) {
  const shape = new THREE.Shape();
  const words = path.trim().match(/[MLQCZ]|-?[\d.]+/g);
  let i = 0;
  let kind;
  const n = () => Number(words[i++]);
  while (i < words.length) {
    if (/[MLQCZ]/.test(words[i])) kind = words[i++];
    if (kind === "Z") {
      shape.closePath();
      continue;
    }
    if (kind === "M") shape.moveTo(n(), n()), (kind = "L");
    else if (kind === "L") shape.lineTo(n(), n());
    else if (kind === "Q") shape.quadraticCurveTo(n(), n(), n(), n());
    else shape.bezierCurveTo(n(), n(), n(), n(), n(), n());
  }
  return shape;
}
export const circle = (x, y, r, ry = r) => {
  const shape = new THREE.Shape();
  shape.absellipse(x, y, r, ry, 0, Math.PI * 2);
  return shape;
};

/** One piece of paper. z: its front, thick: how thick, edge: how much of the edge is seen. */
export function cut(shape, ink, { z = 0, thick = 0.03, edge = 0.01, fine = 10, sheet = 0, shines = 0, through = 0, free = 0, shade, map, white } = {}) {
  const solid = new THREE.ExtrudeGeometry(typeof shape === "string" ? outline(shape) : shape, { depth: thick, bevelEnabled: edge > 0, bevelSize: edge, bevelOffset: -edge, bevelThickness: edge, bevelSegments: 1, curveSegments: fine, steps: 1 });
  solid.translate(0, 0, z - thick);
  // Nobody ever sees the back.
  const [p, n] = [solid.attributes.position.array, solid.attributes.normal.array];
  const [keptP, keptN] = [[], []];
  for (let i = 0; i < p.length; i += 9) {
    if (n[i + 2] < -0.3) continue;
    for (let k = i; k < i + 9; k++) keptP.push(p[k]), keptN.push(n[k]);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(keptP), 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(keptN), 3));
  const uv = new Float32Array((keptP.length / 3) * 2);
  if (map) for (let i = 0; i < uv.length / 2; i++) uv.set(map(keptP[i * 3], keptP[i * 3 + 1]), i * 2);
  geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return dye(geometry, ink, [shines, sheet, through, free], shade, white);
}
/** Lays pieces together into one thing. */
export function glue(pieces) {
  const all = new THREE.BufferGeometry();
  for (const [name, size] of [["position", 3], ["normal", 3], ["uv", 2], ["tint", 3], ["extra", 4]]) {
    const long = pieces.reduce((sum, one) => sum + one.attributes[name].array.length, 0);
    const array = new Float32Array(long);
    let at = 0;
    for (const one of pieces) array.set(one.attributes[name].array, at), (at += one.attributes[name].array.length);
    all.setAttribute(name, new THREE.BufferAttribute(array, size));
  }
  return all;
}
export const luck = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
