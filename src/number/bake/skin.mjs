// Makes the open hand: the slender hand of "It Never Left" (generic-hand, see ASSETS.md), opened, divided once more and laid
// under the sand, with the light of the low sun and the dark of the hollows in every corner. node skin.mjs ../public
// All lengths in centimetres. The origin is the deepest place of the palm, the fingers point to -z, the thumb to +x.
import { readFileSync, writeFileSync } from "node:fs";
import { Matrix4, Vector3 } from "three";

const SUN = new Vector3(-0.8, 0.36, -0.48).normalize();
const RAD = Math.PI / 180;
const LARGE = 10.8;
const PALM = [0.02, 0.47];
const HOLLOW = 5.2;

// ---- the hand as it was packed
const file = readFileSync(new URL("../../moonstone/public/hand.bin", import.meta.url));
const data = file.buffer.slice(file.byteOffset, file.byteOffset + file.length);
const [n0, f0, n1, f1] = new Uint32Array(data, 0, 4);
let at = 16;
const take = (Kind, count) => {
  const part = new Kind(data, at, count);
  at += Math.ceil((count * Kind.BYTES_PER_ELEMENT) / 4) * 4;
  return part;
};
const rest = take(Float32Array, 300);
for (const [Kind, count] of [[Int16Array, n0 * 4], [Int8Array, n0 * 4], [Uint8Array, n0 * 4], [Uint8Array, n0 * 4], [Uint16Array, f0]]) take(Kind, count);
const [places, , joints, weights, faces] = [take(Int16Array, n1 * 4), take(Int8Array, n1 * 4), take(Uint8Array, n1 * 4), take(Uint8Array, n1 * 4), take(Uint16Array, f1)];

// ---- opened. Degrees: how far each joint bends, how far each finger goes sideways.
const POSE = { bend: [[4, 10, 18], [8, 14, 9], [11, 16, 10], [13, 17, 10], [12, 15, 10]], fan: [-10, 3, 0, -3, -8], cup: 6, thumbOut: 3 };
const FINGERS = [[1, 2, 3, 4], [5, 6, 7, 8, 9], [10, 11, 12, 13, 14], [15, 16, 17, 18, 19], [20, 21, 22, 23, 24]];
const PARENT = new Int8Array(25).fill(0);
PARENT[0] = -1;
for (const finger of FINGERS) finger.forEach((bone, i) => (PARENT[bone] = i ? finger[i - 1] : 0));
const home = Array.from({ length: 25 }, (_, i) => {
  const [x, y, z, p] = [0, 1, 2, 3].map((k) => new Vector3().fromArray(rest, i * 12 + k * 3));
  return new Matrix4().makeBasis(x, y, z).setPosition(p);
});
const back = home.map((m) => m.clone().invert());
const now = [], bones = [];
for (let i = 0; i < 25; i++) {
  const parent = PARENT[i];
  now[i] = parent < 0 ? home[i].clone() : now[parent].clone().multiply(back[parent]).multiply(home[i]);
  const x = (v) => now[i].multiply(new Matrix4().makeRotationX(-v * RAD)), y = (v) => now[i].multiply(new Matrix4().makeRotationY(v * RAD));
  const f = i === 0 ? -1 : i < 5 ? 0 : Math.floor((i - 5) / 5) + 1, k = f === 0 ? i - 1 : (i - 5) % 5;
  if (f === 0) {
    if (k === 0) y(-POSE.thumbOut), x(POSE.bend[0][0]);
    else if (k < 3) x(POSE.bend[0][k]);
  } else if (f > 0) {
    if (k === 0) x(POSE.cup * [0, 0.1, 0.25, 0.6, 1][f]);
    else if (k < 4) {
      if (k === 1) y(POSE.fan[f]);
      x(POSE.bend[f][k - 1]);
    }
  }
  bones[i] = now[i].clone().multiply(back[i]);
}
/** A corner: where it is, and where it lies on the map of the flat hand. */
let points = Array.from({ length: n1 }, (_, i) => {
  const flat = new Vector3().fromArray(places, i * 4).divideScalar(12000), p = new Vector3();
  for (let k = 0; k < 4; k++) if (weights[i * 4 + k]) p.addScaledVector(flat.clone().applyMatrix4(bones[joints[i * 4 + k]]), weights[i * 4 + k] / 255);
  return [...p, flat.x, flat.y];
});
let triangles = Array.from({ length: f1 / 3 }, (_, i) => [...faces.subarray(i * 3, i * 3 + 3)]);

// Some corners lie under the arm and belong to no triangle.
{
  const used = [...new Set(triangles.flat())], place = new Map(used.map((i, k) => [i, k]));
  points = used.map((i) => points[i]);
  triangles = triangles.map((t) => t.map((i) => place.get(i)));
}

// The arm is a tube of its own that begins inside of the wrist. For a hand of skin both have to be one: the tube is cut
// below its beginning, and the two rims are sewn together.
{
  const CUT = -0.17;
  const owner = points.map((_, i) => i);
  const find = (i) => (owner[i] === i ? i : (owner[i] = find(owner[i])));
  for (const [a, b, c] of triangles) (owner[find(a)] = find(b)), (owner[find(b)] = find(c));
  const arm = find(points.reduce((low, p, i) => (p[4] < points[low][4] ? i : low), 0));
  triangles = triangles.filter((t) => find(t[0]) !== arm || Math.max(...t.map((i) => points[i][4])) < CUT);
  const next = new Map();
  for (const [a, b, c] of triangles) for (const [i, j] of [[a, b], [b, c], [c, a]]) next.set(`${i},${j}`, [i, j]);
  const rim = [...next.values()].filter(([i, j]) => !next.has(`${j},${i}`));
  const loop = (isArm) => {
    const to = new Map(rim.filter(([i]) => (find(i) === arm) === isArm && points[i][4] > -1));
    const loop = [[...to.keys()][0]];
    while (to.get(loop.at(-1)) !== loop[0]) loop.push(to.get(loop.at(-1)));
    if (loop.length !== to.size) throw new Error("The rim is no single ring");
    return loop;
  };
  const [top, low] = [loop(false), loop(true).reverse()];
  const middle = [0, 2].map((c) => low.reduce((sum, i) => sum + points[i][c], 0) / low.length);
  const angle = (i) => Math.atan2(points[i][2] - middle[1], points[i][0] - middle[0]);
  const apart = (i, j) => Math.abs(((angle(i) - angle(j) + 9 * Math.PI) % (2 * Math.PI)) - Math.PI);
  const start = low.reduce((best, i, k) => (apart(i, top[0]) < apart(low[best], top[0]) ? k : best), 0);
  low.push(...low.splice(0, start));
  for (let i = 0, j = 0; i < top.length || j < low.length;) {
    const [a, b] = [top[i % top.length], low[j % low.length]];
    const isTop = j >= low.length || (i < top.length && i / top.length <= j / low.length);
    if (isTop) triangles.push([a, b, top[++i % top.length]]);
    else triangles.push([a, b, low[++j % low.length]]);
  }
  // The seam is smoothed until nobody finds it.
  const around = points.map(() => new Set());
  for (const t of triangles) for (const i of t) for (const j of t) if (i !== j) around[i].add(j);
  for (let round = 0; round < 14; round++) {
    const moved = points.map((p, i) => {
      const much = 0.6 * Math.max(0, 1 - Math.abs(p[4] + 0.12) / 0.17);
      if (!much || !around[i].size) return p;
      const mean = [0, 1, 2, 3, 4].map((c) => [...around[i]].reduce((sum, j) => sum + points[j][c], 0) / around[i].size);
      return p.map((v, c) => v + (mean[c] - v) * much);
    });
    points = moved;
  }
  const used = [...new Set(triangles.flat())], place = new Map(used.map((i, k) => [i, k]));
  points = used.map((i) => points[i]);
  triangles = triangles.map((t) => t.map((i) => place.get(i)));
}

/** Loop's rule: every triangle becomes four, and the corners give in a little. */
function divide() {
  const edges = new Map(), around = points.map(() => new Set());
  const key = (i, j) => (i < j ? i * 1e6 + j : j * 1e6 + i);
  for (const [a, b, c] of triangles) for (const [i, j, k] of [[a, b, c], [b, c, a], [c, a, b]]) {
    around[i].add(j), around[j].add(i);
    if (!edges.has(key(i, j))) edges.set(key(i, j), { ends: [i, j], far: [] });
    edges.get(key(i, j)).far.push(k);
  }
  const blend = (list) => [0, 1, 2, 3, 4].map((c) => list.reduce((sum, [i, much]) => sum + points[i][c] * much, 0));
  const open = new Set([...edges.values()].filter(({ far }) => far.length === 1).flatMap(({ ends }) => ends));
  const next = points.map((p, i) => {
    if (open.has(i)) return p;
    const n = around[i].size, beta = n === 3 ? 3 / 16 : 3 / (8 * n);
    return blend([[i, 1 - n * beta], ...[...around[i]].map((j) => [j, beta])]);
  });
  for (const one of edges.values()) {
    one.at = next.length;
    next.push(one.far.length === 2 ? blend([...one.ends.map((i) => [i, 3 / 8]), ...one.far.map((i) => [i, 1 / 8])]) : blend(one.ends.map((i) => [i, 0.5])));
  }
  triangles = triangles.flatMap(([a, b, c]) => {
    const [x, y, z] = [[a, b], [b, c], [c, a]].map(([i, j]) => edges.get(key(i, j)).at);
    return [[a, x, z], [x, b, y], [z, y, c], [x, y, z]];
  });
  points = next;
}
function normals() {
  const all = points.map(() => new Vector3());
  const [a, b, c] = [new Vector3(), new Vector3(), new Vector3()];
  for (const t of triangles) {
    [a, b, c].forEach((v, i) => v.fromArray(points[t[i]]));
    b.sub(a), c.sub(a);
    a.crossVectors(b, c);
    for (const i of t) all[i].add(a);
  }
  return all.map((n) => n.normalize());
}

// ---- laid down, in centimetres, with the arm that goes to the sleeve
const middle = points.filter(([x, y]) => Math.hypot(x - PALM[0], y - PALM[1]) < 0.06);
const deep = Math.max(...middle.map(([, , z]) => z));
for (const p of points) {
  let [x, y, z] = [(p[0] - PALM[0]) * LARGE, (p[2] - deep) * LARGE, -(p[1] - PALM[1]) * LARGE];
  const far = Math.max(0, z - 6.5);
  const bend = (far * far) / (far + 5);
  p.splice(0, 3, x + bend * 0.62, y - bend * 0.55, z);
}
// The hollow in which the sand lies is a part of a ball, so that the falling grains know its floor.
{
  const n = normals();
  points.forEach((p, i) => {
    const r = Math.hypot(p[0], p[2]);
    if (r > 3.6 || n[i].y < 0.2) return;
    const floor = HOLLOW - Math.sqrt(HOLLOW * HOLLOW - r * r);
    const k = 1 - Math.min(1, Math.max(0, (r - 1.6) / 2));
    p[1] += (floor - p[1]) * k * k * (3 - 2 * k);
  });
}
const rough = { points: points.map((p) => p.slice(0, 3)), triangles };
divide();
const n = normals();

// ---- light: what of the sun and of the sky reaches a corner. Asked of the rougher hand, through a tree of boxes.
const box = (list) => {
  const low = [1e9, 1e9, 1e9], high = [-1e9, -1e9, -1e9];
  for (const t of list) for (const i of t) for (let c = 0; c < 3; c++) (low[c] = Math.min(low[c], rough.points[i][c])), (high[c] = Math.max(high[c], rough.points[i][c]));
  return { low, high };
};
const tree = (list) => {
  const { low, high } = box(list);
  if (list.length < 9) return { low, high, list: list.map(([a, b, c]) => { const [p, q, r] = [a, b, c].map((i) => rough.points[i]); return [p, q.map((v, k) => v - p[k]), r.map((v, k) => v - p[k])]; }) };
  const c = [0, 1, 2].sort((a, b) => high[b] - low[b] - high[a] + low[a])[0];
  const sorted = [...list].sort((s, t) => s.reduce((sum, i) => sum + rough.points[i][c], 0) - t.reduce((sum, i) => sum + rough.points[i][c], 0));
  return { low, high, parts: [tree(sorted.slice(0, list.length >> 1)), tree(sorted.slice(list.length >> 1))] };
};
const root = tree(rough.triangles);
function hits(node, o, d, most) {
  let [near, far] = [0, most];
  for (let c = 0; c < 3; c++) {
    const [a, b] = [(node.low[c] - o[c]) / d[c], (node.high[c] - o[c]) / d[c]];
    near = Math.max(near, Math.min(a, b)), (far = Math.min(far, Math.max(a, b)));
  }
  if (near > far) return most;
  if (node.parts) return hits(node.parts[1], o, d, hits(node.parts[0], o, d, most));
  for (const [p, u, v] of node.list) {
    const h = [d[1] * v[2] - d[2] * v[1], d[2] * v[0] - d[0] * v[2], d[0] * v[1] - d[1] * v[0]];
    const det = u[0] * h[0] + u[1] * h[1] + u[2] * h[2];
    if (Math.abs(det) < 1e-9) continue;
    const s = [o[0] - p[0], o[1] - p[1], o[2] - p[2]], a = (s[0] * h[0] + s[1] * h[1] + s[2] * h[2]) / det;
    if (a < 0 || a > 1) continue;
    const q = [s[1] * u[2] - s[2] * u[1], s[2] * u[0] - s[0] * u[2], s[0] * u[1] - s[1] * u[0]], b = (d[0] * q[0] + d[1] * q[1] + d[2] * q[2]) / det;
    if (b < 0 || a + b > 1) continue;
    const t = (v[0] * q[0] + v[1] * q[1] + v[2] * q[2]) / det;
    if (t > 0 && t < most) most = t;
  }
  return most;
}
const spiral = (many, wide) => Array.from({ length: many }, (_, i) => { const z = 1 - (1 - Math.cos(wide)) * ((i + 0.5) / many), r = Math.sqrt(1 - z * z), t = i * 2.39996; return [r * Math.cos(t), r * Math.sin(t), z]; });
const [sky, sun] = [spiral(48, Math.PI / 2), spiral(14, 0.13)];
const REACH = 7;
const [u, v] = [new Vector3(), new Vector3()];
/** How much of the rays around an axis get away. */
function free(p, axis, rays, reach, isWeighed) {
  u.set(0, 1, 0).cross(axis);
  if (u.lengthSq() < 0.05) u.set(1, 0, 0).cross(axis);
  u.normalize(), v.crossVectors(axis, u);
  let sum = 0, all = 0;
  for (const [x, y, z] of rays) {
    const much = isWeighed ? z : 1;
    all += much;
    sum += much * Math.min(1, hits(root, p, [u.x * x + v.x * y + axis.x * z, u.y * x + v.y * y + axis.y * z, u.z * x + v.z * y + axis.z * z], reach) / reach) ** (isWeighed ? 1 : 8);
  }
  return sum / all;
}
const light = points.map((p, i) => {
  const from = [p[0] + n[i].x * 0.09, p[1] + n[i].y * 0.09, p[2] + n[i].z * 0.09];
  return [n[i].dot(SUN) < -0.3 ? 0 : free(from, SUN, sun, 30), free(from, n[i], sky, REACH, true)];
});

if (points.length > 65535) throw new Error(`${points.length} corners`);
const WIDE = 16;
const out = Buffer.alloc(8 + points.length * WIDE + triangles.length * 6);
out.writeUInt32LE(points.length, 0), out.writeUInt32LE(triangles.length * 3, 4);
points.forEach((p, i) => {
  const o = 8 + i * WIDE;
  for (let c = 0; c < 3; c++) out.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(p[c] * 1000))), o + c * 2), out.writeInt8(Math.round(n[i].getComponent(c) * 127), o + 6 + c);
  out.writeUInt8(Math.round(255 * light[i][0]), o + 9), out.writeUInt8(Math.round(255 * light[i][1]), o + 10);
  // Where it lies on the map of the palm.
  out.writeInt16LE(Math.round(p[3] * 10000), o + 12), out.writeInt16LE(Math.round(Math.max(-3.2, p[4]) * 10000), o + 14);
});
triangles.flat().forEach((i, k) => out.writeUInt16LE(i, 8 + points.length * WIDE + k * 2));
writeFileSync(`${process.argv[2]}/hand.bin`, out);
console.log(points.length, "corners,", triangles.length, "triangles,", out.length, "bytes; x y z", [0, 1, 2].map((c) => [Math.min, Math.max].map((f) => f(...points.map((p) => p[c])).toFixed(1)).join("…")).join(" | "));
