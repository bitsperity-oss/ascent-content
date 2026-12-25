// Makes public/hand.bin out of generic-hand.glb: welded, turned so that the fingers point up (+y) and the palm looks at us (+z),
// once as it is (for crowds) and once divided and smoothed (for close up). Run it by hand: node hand/pack.js
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Matrix4, Vector3 } from "three";

const here = (name) => fileURLToPath(new URL(name, import.meta.url));
const file = readFileSync(here("generic-hand.glb"));
const headLong = file.readUInt32LE(12);
const head = JSON.parse(file.subarray(20, 20 + headLong));
const body = file.subarray(28 + headLong);
const KINDS = { 5126: Float32Array, 5121: Uint8Array, 5123: Uint16Array };
const WIDE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
const read = (i) => {
  const { bufferView, componentType, count, type, byteOffset = 0 } = head.accessors[i];
  const Kind = KINDS[componentType];
  const start = (head.bufferViews[bufferView].byteOffset ?? 0) + byteOffset;
  const long = count * WIDE[type];
  return new Kind(body.buffer.slice(body.byteOffset + start, body.byteOffset + start + long * Kind.BYTES_PER_ELEMENT));
};
const { attributes, indices } = head.meshes[0].primitives[0];
const [positions, joints, weights, faces] = [read(attributes.POSITION), read(attributes.JOINTS_0), read(attributes.WEIGHTS_0), read(indices)];
const skin = head.skins[0];
const inverse = read(skin.inverseBindMatrices);
const rest = skin.joints.map((_, i) => new Matrix4().fromArray(inverse, i * 16).invert());
const at = (i) => new Vector3().setFromMatrixPosition(rest[i]);
const names = skin.joints.map((i) => head.nodes[i].name);

// The space of the hand: up is from the wrist to the middle finger, out is out of the palm.
const wrist = at(names.indexOf("wrist"));
const middle = at(names.indexOf("middle-finger-phalanx-proximal"));
const [index, pinky] = ["index", "pinky"].map((name) => at(names.indexOf(`${name}-finger-phalanx-proximal`)));
const up = middle.clone().sub(wrist).normalize();
const across = index.clone().sub(pinky);
const out = new Vector3().crossVectors(across, up).normalize();
// The bones have +y on the back of the hand.
const back = new Vector3().setFromMatrixColumn(rest[names.indexOf("middle-finger-phalanx-proximal")], 1);
if (out.dot(back) > 0) out.negate();
const side = new Vector3().crossVectors(up, out).normalize();
const SCALE = 10;
const turn = new Matrix4().makeBasis(side, up, out).setPosition(wrist).invert().premultiply(new Matrix4().makeScale(SCALE, SCALE, SCALE));

let points = [];
const same = new Map();
const which = [];
for (let i = 0; i < positions.length / 3; i++) {
  const p = [positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]];
  const key = p.map((v) => Math.round(v * 2e5)).join();
  if (!same.has(key)) {
    same.set(key, points.length);
    const w = new Float64Array(25);
    for (let k = 0; k < 4; k++) w[joints[i * 4 + k]] += weights[i * 4 + k];
    points.push({ p: new Vector3(...p).applyMatrix4(turn), w });
  }
  which.push(same.get(key));
}
let triangles = [];
for (let i = 0; i < faces.length; i += 3) {
  const t = [which[faces[i]], which[faces[i + 1]], which[faces[i + 2]]];
  if (new Set(t).size === 3) triangles.push(t);
}

// Slender: the fingers get longer and thinner, the palm flatter. A drawing wants a more elegant hand than a glove does.
const LONGER = 1.17;
const THINNER = 0.8;
const spots = rest.map((m) => new Vector3().setFromMatrixPosition(turn.clone().multiply(m)));
const slim = spots.map((p) => p.clone());
const CHAINS = [[1, 2, 3, 4], [6, 7, 8, 9], [11, 12, 13, 14], [16, 17, 18, 19], [21, 22, 23, 24]];
CHAINS.forEach((chain, f) => chain.forEach((bone, i) => i && slim[bone].copy(slim[chain[i - 1]]).addScaledVector(spots[bone].clone().sub(spots[chain[i - 1]]), f ? LONGER : 1.08)));
for (const point of points) {
  const to = new Vector3();
  let all = 0;
  point.w.forEach((much, bone) => {
    if (!much) return;
    const chain = CHAINS.find((one) => one.includes(bone));
    let q;
    if (!chain) q = new Vector3(point.p.x * 0.97, point.p.y, point.p.z * 0.9);
    else {
      const i = chain.indexOf(bone);
      const [a, b] = i < chain.length - 1 ? [chain[i], chain[i + 1]] : [chain[i - 1], chain[i]];
      const axis = spots[b].clone().sub(spots[a]);
      const long = axis.length();
      axis.divideScalar(long);
      const along = point.p.clone().sub(spots[a]).dot(axis);
      const off = point.p.clone().sub(spots[a]).addScaledVector(axis, -along);
      const thin = chain[0] === 1 && i === 0 ? 0.94 : THINNER;
      q = slim[a].clone().addScaledVector(axis, along * (chain[0] === 1 ? 1.08 : LONGER)).addScaledVector(off, thin);
    }
    to.addScaledVector(q, much);
    all += much;
  });
  point.p.copy(to.divideScalar(all));
}
// An arm that runs out into the dark: a tube as wide as the wrist is all around, that begins inside of it.
{
  const near = points.filter(({ p }) => p.y < -0.1 && p.y > -0.19).map(({ p }) => p);
  const reach = (axis) => [Math.min, Math.max].map((f) => f(...near.map((p) => p[axis])));
  const [[left, right], [behind, front]] = [reach("x"), reach("z")];
  const middle = new Vector3((left + right) / 2, 0, (behind + front) / 2);
  const [a, b] = [(right - left) / 2, (front - behind) / 2];
  triangles = triangles.filter((t) => Math.max(...t.map((i) => points[i].p.y)) > -0.05);
  const MANY = 22;
  let before;
  for (const [y, much] of [[0.03, 0.8], [-0.03, 0.94], [-0.1, 0.99], [-0.19, 1.0], [-0.36, 1.02], [-0.6, 1.07], [-0.95, 1.16], [-1.4, 1.28], [-1.9, 1.36]]) {
    const from = points.length;
    for (let i = 0; i < MANY; i++) {
      const angle = (i / MANY) * Math.PI * 2;
      const w = new Float64Array(25);
      w[0] = 1;
      points.push({ p: new Vector3(middle.x + Math.cos(angle) * a * much, y, middle.z + Math.sin(angle) * b * much), w });
    }
    if (before !== undefined) for (let i = 0; i < MANY; i++) {
      const j = (i + 1) % MANY;
      triangles.push([before + i, before + j, from + i], [before + j, from + j, from + i]);
    }
    before = from;
  }
}

/** Loop's rule: every triangle becomes four, and the corners give in a little. */
function divide(points, triangles) {
  const edges = new Map();
  const around = points.map(() => new Set());
  for (const [a, b, c] of triangles) for (const [i, j, k] of [[a, b, c], [b, c, a], [c, a, b]]) {
    around[i].add(j), around[j].add(i);
    const key = i < j ? `${i},${j}` : `${j},${i}`;
    if (!edges.has(key)) edges.set(key, { ends: [i, j], far: [] });
    edges.get(key).far.push(k);
  }
  const blend = (list) => {
    const p = new Vector3();
    const w = new Float64Array(25);
    for (const [i, much] of list) {
      p.addScaledVector(points[i].p, much);
      points[i].w.forEach((v, k) => (w[k] += v * much));
    }
    return { p, w };
  };
  const isOpen = new Map();
  for (const { ends, far } of edges.values()) if (far.length === 1) for (const [i, j] of [ends, [...ends].reverse()]) isOpen.set(i, [...(isOpen.get(i) ?? []), j]);
  const next = points.map((_, i) => {
    const rim = isOpen.get(i);
    if (rim) return blend([[i, 0.75], ...rim.slice(0, 2).map((j) => [j, 0.25 / Math.min(2, rim.length)])]);
    const n = around[i].size;
    const beta = n === 3 ? 3 / 16 : 3 / (8 * n);
    return blend([[i, 1 - n * beta], ...[...around[i]].map((j) => [j, beta])]);
  });
  for (const one of edges.values()) {
    one.at = next.length;
    next.push(one.far.length === 2 ? blend([[one.ends[0], 3 / 8], [one.ends[1], 3 / 8], [one.far[0], 1 / 8], [one.far[1], 1 / 8]]) : blend([[one.ends[0], 0.5], [one.ends[1], 0.5]]));
  }
  const between = (i, j) => edges.get(i < j ? `${i},${j}` : `${j},${i}`).at;
  const finer = triangles.flatMap(([a, b, c]) => {
    const [x, y, z] = [between(a, b), between(b, c), between(c, a)];
    return [[a, x, z], [x, b, y], [z, y, c], [x, y, z]];
  });
  return [next, finer];
}
function normals(points, triangles) {
  const all = points.map(() => new Vector3());
  for (const [a, b, c] of triangles) {
    const n = new Vector3().crossVectors(points[b].p.clone().sub(points[a].p), points[c].p.clone().sub(points[a].p));
    for (const i of [a, b, c]) all[i].add(n);
  }
  return all.map((n) => n.normalize());
}

const parts = [];
const put = (list) => {
  const bytes = new Uint8Array(list.buffer);
  parts.push(bytes, new Uint8Array((4 - (bytes.length % 4)) % 4));
};
const sizes = [];
const meshes = [[points, triangles], divide(points, triangles)];
put(new Float32Array(rest.flatMap((m, i) => {
  const bone = turn.clone().multiply(m);
  const [x, y, z] = [0, 1, 2].map((k) => new Vector3().setFromMatrixColumn(bone, k).normalize());
  const p = slim[i];
  return [x, y, z, p].flatMap((v) => v.toArray());
})));
for (const [points, triangles] of meshes) {
  const n = normals(points, triangles);
  sizes.push(points.length, triangles.length * 3);
  put(new Int16Array(points.flatMap(({ p }) => [...p.toArray().map((v) => Math.round(v * 12000)), 0])));
  put(new Int8Array(n.flatMap((v) => [...v.toArray().map((k) => Math.round(k * 127)), 0])));
  const [js, ws] = [[], []];
  for (const { w } of points) {
    const best = [...w.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
    const all = best.reduce((sum, [, v]) => sum + v, 0);
    const parts = best.map(([, v]) => Math.round((v / all) * 255));
    parts[0] += 255 - parts.reduce((a, b) => a + b, 0);
    js.push(...best.map(([k]) => k)), ws.push(...parts);
  }
  put(new Uint8Array(js));
  put(new Uint8Array(ws));
  put(new Uint16Array(triangles.flat()));
}
const first = new Uint8Array(new Uint32Array(sizes).buffer);
writeFileSync(here("../public/hand.bin"), Buffer.concat([first, ...parts]));
const box = [0, 1, 2].map((k) => [Math.min, Math.max].map((f) => f(...points.map(({ p }) => p.getComponent(k))).toFixed(2)));
if (process.argv[2]) console.log(names.join(" "), sizes, box.join(" | "));
if (process.argv[2]) rest.forEach((m, i) => { const b = turn.clone().multiply(m); console.log(names[i], new Vector3().setFromMatrixPosition(b).toArray().map((v) => v.toFixed(2)).join(" "), "z", new Vector3().setFromMatrixColumn(b, 2).normalize().toArray().map((v) => v.toFixed(2)).join(" "), "y", new Vector3().setFromMatrixColumn(b, 1).normalize().toArray().map((v) => v.toFixed(2)).join(" ")); });
