// Models the open hand and the one it belongs to out of round shapes that melt into each other, turns them into a skin of
// triangles and bakes the light of the low sun and the dark of the hollows into every corner. node hand.mjs ../public
// All lengths in centimetres. The origin is the deepest place of the palm, the fingers point to -z, the thumb to +x.
import { writeFileSync } from "node:fs";

const SUN = (([x, y, z]) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; })([-0.8, 0.36, -0.48]);
const GROUND = -30;
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
const smax = (a, b, k) => -smin(-a, -b, k);
/** A cone with round ends, from a with radius r to b with radius s. */
const bone = (a, b, r, s = r) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = d[0] ** 2 + d[1] ** 2 + d[2] ** 2;
  return (x, y, z) => {
    const t = Math.min(1, Math.max(0, ((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / l));
    return Math.sqrt((x - a[0] - d[0] * t) ** 2 + (y - a[1] - d[1] * t) ** 2 + (z - a[2] - d[2] * t) ** 2) - (r + (s - r) * t);
  };
};
/** An egg, turned around y. */
const egg = ([cx, cy, cz], [a, b, c], turn = 0, tilt = 0) => {
  const [p, q, u, v] = [Math.cos(turn), Math.sin(turn), Math.cos(tilt), Math.sin(tilt)];
  return (x, y, z) => {
    x -= cx; y -= cy; z -= cz;
    let X = x * p - z * q, Z = x * q + z * p;
    const Y = y * u - Z * v; Z = y * v + Z * u;
    const k0 = Math.hypot(X / a, Y / b, Z / c), k1 = Math.hypot(X / a / a, Y / b / b, Z / c / c);
    return k0 < 1e-4 ? -Math.min(a, b, c) : (k0 * (k0 - 1)) / k1;
  };
};
const RAD = Math.PI / 180;

// ---- the hand
const palm = [
  egg([0.1, -1.55, 0.9], [4.0, 1.75, 5.2]),
  egg([3.0, -0.75, 2.7], [1.55, 1.45, 3.0], -0.5),
  egg([-2.95, -0.85, 2.7], [1.35, 1.35, 3.3], 0.12),
  egg([0.2, -1.2, -3.9], [3.9, 1.15, 1.35], -0.06),
  bone([-1.0, -1.7, 5.6], [-1.35, -2.0, 9.5], 1.7, 1.55),
  bone([1.2, -1.7, 5.6], [1.15, -2.0, 9.5], 1.75, 1.6),
  bone([-1.35, -2.0, 9.5], [3.0, -5.2, 19], 1.55, 2.7),
  bone([1.15, -2.0, 9.5], [4.6, -5.2, 19], 1.6, 2.7),
];
const fingers = [
  { from: [3.05, -1.25, -3.6], long: [4.5, 2.7, 2.1], thick: 0.98, yaw: 7, up: [10, 22, 20] },
  { from: [1.0, -1.4, -4.1], long: [5.0, 3.1, 2.2], thick: 1.0, yaw: 1.5, up: [12, 25, 22] },
  { from: [-1.1, -1.35, -3.8], long: [4.6, 2.9, 2.1], thick: 0.95, yaw: -4, up: [16, 28, 24] },
  { from: [-3.0, -1.1, -2.9], long: [3.6, 2.1, 1.8], thick: 0.82, yaw: -12, up: [20, 30, 26] },
].map(({ from, long, thick, yaw, up }) => {
  const parts = [], creases = [];
  let at = from, pitch = 0;
  long.forEach((l, i) => {
    pitch += up[i] * RAD;
    const dir = [Math.sin(yaw * RAD) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw * RAD) * Math.cos(pitch)];
    const top = [-Math.sin(yaw * RAD) * Math.sin(pitch), Math.cos(pitch), Math.cos(yaw * RAD) * Math.sin(pitch)];
    const to = at.map((v, k) => v + dir[k] * l);
    const [r, s] = [[1.04, 0.96], [0.95, 0.87], [0.86, 0.66]][i].map((v) => v * thick);
    parts.push(bone(at, to, r, s));
    // The soft cushion between two joints.
    const mid = at.map((v, k) => v + dir[k] * l * (i === 2 ? 0.55 : 0.5) + top[k] * thick * 0.2);
    const half = l * 0.3;
    parts.push(bone(mid.map((v, k) => v - dir[k] * half), mid.map((v, k) => v + dir[k] * half), r * 0.86, r * 0.82));
    if (i < 2) creases.push({ at: to.map((v, k) => v + top[k] * s), dir });
    else creases.push({ at: at.map((v, k) => v + top[k] * r), dir });
    if (i === 0) creases.push({ at: at.map((v, k) => v + dir[k] * 1.3 + top[k] * r), dir });
    at = to;
  });
  return { parts, creases };
});
const thumb = [
  bone([2.6, -1.3, 4.6], [5.1, -0.7, 0.9], 1.45, 1.12), bone([5.1, -0.7, 0.9], [6.7, 0.35, -1.9], 1.06, 0.96),
  bone([6.7, 0.35, -1.9], [7.35, 1.35, -4.1], 0.96, 0.7), bone([6.95, 0.75, -2.5], [7.2, 1.2, -3.6], 0.84, 0.76),
];
const HOLLOW = 4.5;
const lines = [
  [[4.3, -2.3], [2.7, -2.0], [1.5, -0.6], [0.9, 1.4], [0.9, 3.6], [1.3, 5.4]], // life
  [[4.2, -2.2], [2.0, -1.7], [-0.4, -0.7], [-2.6, 0.9]], // head
  [[-4.0, -1.5], [-2.2, -2.2], [0, -2.7], [1.7, -3.8]], // heart
  [[-2.6, 7.6], [-0.4, 7.9], [2.3, 7.6]],
].map((points) => {
  const fine = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p = (k) => points[Math.min(points.length - 1, Math.max(0, i + k))];
    for (let t = 0; t < 1; t += 0.1) fine.push([0, 1].map((c) => { const [a, b, e, f] = [p(-1)[c], p(0)[c], p(1)[c], p(2)[c]]; return 0.5 * (2 * b + (e - a) * t + (2 * a - 5 * b + 4 * e - f) * t * t + (3 * b - a - 3 * e + f) * t ** 3); }));
  }
  return fine;
});
const lined = (x, z) => {
  let near = 9;
  lines.forEach((line, i) => {
    for (let k = 1; k < line.length; k++) {
      const [[a, b], [c, d]] = [line[k - 1], line[k]], [u, v] = [c - a, d - b];
      const t = Math.min(1, Math.max(0, ((x - a) * u + (z - b) * v) / (u * u + v * v + 1e-9)));
      near = Math.min(near, Math.sqrt((x - a - u * t) ** 2 + (z - b - v * t) ** 2) * (i > 2 ? 2.2 : 1.15));
    }
  });
  return Math.exp(-((near / 0.13) ** 2));
};
function hand(x, y, z, isFine = true) {
  let d = 99;
  for (const f of palm) d = smin(d, f(x, y, z), 1.5);
  let t = 99;
  for (const f of thumb) t = smin(t, f(x, y, z), 0.45);
  d = smin(d, t, 1.5);
  for (const { parts } of fingers) {
    let f = 99;
    for (const part of parts) f = smin(f, part(x, y, z), 0.35);
    d = smin(d, f, 0.75);
  }
  // The hollow in which the sand lies: a part of a ball, so that the falling grains know its floor exactly.
  if (d < 3) d = smax(d, HOLLOW - Math.hypot(x, y - HOLLOW, z), 0.55);
  if (!isFine) return d;
  if (d < 1 && y > -2 && y < 2) d += 0.075 * lined(x, z);
  if (d < 1) for (const { creases } of fingers) for (const { at, dir } of creases) {
    const [a, b, c] = [x - at[0], y - at[1], z - at[2]], along = a * dir[0] + b * dir[1] + c * dir[2], far = Math.hypot(a, b, c);
    if (far < 1.3) d += 0.09 * Math.exp(-((along / 0.13) ** 2)) * (1 - far / 1.3);
  }
  return d;
}

// ---- the one it belongs to
const wave = (x, y, z) => Math.sin(x * 0.31 + Math.sin(y * 0.17) * 2.1) * Math.sin(y * 0.23 + z * 0.19 + 1) * Math.sin(z * 0.27 - x * 0.11);
const body = [
  bone([-17, -16, 53], [-17, 4, 48], 15, 14.5), bone([-17, 4, 48], [-17, 17, 42], 14.5, 11.5), bone([-33, 17, 42], [-1, 17, 41], 7.5, 7.5),
  egg([-17, -22, 48], [24, 10, 18]),
  bone([-9, -20, 50], [9, -20, 16], 9, 6.6), bone([9, -20, 16], [-20, -25, 13], 6, 4.4),
  bone([-26, -20, 50], [-45, -20, 18], 9, 6.6), bone([-45, -20, 18], [-12, -25, 22], 6, 4.4),
];
const sleeves = [
  bone([1, 17, 41], [6.4, -8.5, 27], 6.6, 5.2), bone([6.4, -8.5, 27], [2.4, -4.0, 14.2], 5.2, 4.3),
  bone([-35, 17, 42], [-42, -7, 33], 6.6, 5.2), bone([-42, -7, 33], [-41, -11, 17], 5.2, 4.2),
];
const scarf = [bone([-22, 24, 41], [-12, 24, 41], 6.4), bone([-18, 23, 35], [-14, 22, 36], 5)];
const head = [egg([-16.5, 38.5, 36.5], [7.6, 9.6, 9.2], 0, 0.35)];
const cap = [egg([-16.7, 41.5, 38], [8.8, 8.6, 10.2], 0, 0.35), egg([-16.8, 50.2, 40.5], [2.6, 2.5, 2.6])];
const other = [egg([-41, -12.4, 9.5], [4.2, 2.6, 6.8], 0.1), bone([-41, -13, 5], [-41, -15, 0], 2.4, 1.6)];
const shoes = [egg([-22, -26.5, 10], [7.5, 4, 4.6]), egg([-8, -26.6, 20], [7.5, 4, 4.4])];
function person(x, y, z, kind) {
  let cloth = 99;
  for (const f of body) cloth = smin(cloth, f(x, y, z), 7);
  let arm = 99;
  for (const f of sleeves) arm = smin(arm, f(x, y, z), 3);
  cloth = smin(cloth, arm, 3.5);
  cloth += wave(x, y, z) * 0.9 + 0.35 * Math.sin(y * 1.1 + wave(x * 1.3, y, z) * 4) * Math.exp(-((arm / 4) ** 2));
  let wool = 99;
  for (const f of scarf) wool = smin(wool, f(x, y, z), 4);
  wool += wave(x * 1.7, y * 2, z * 1.7) * 0.8;
  let hat = 99;
  for (const f of cap) hat = smin(hat, f(x, y, z), 1.2);
  hat = Math.max(hat, 37.5 - y + (z - 36) * 0.35);
  const skin = Math.min(head[0](x, y, z), smin(other[0](x, y, z), other[1](x, y, z), 2));
  const foot = Math.min(...shoes.map((f) => f(x, y, z)));
  const all = [cloth, wool, hat, skin, foot];
  if (kind) return all.indexOf(Math.min(...all));
  return Math.max(Math.min(smin(cloth, wool, 1), hat, skin, foot), GROUND - y);
}
const both = (x, y, z) => Math.min(x > -9 && x < 13 && z < 22 && y < 12 && y > -14 ? hand(x, y, z, false) : Math.max(2, Math.hypot(x - 1, y + 1, z - 2) - 16), z > -4 && x < 24 ? person(x, y, z) : Math.max(2.5, Math.hypot(x + 16, y, z - 35) - 62));

// ---- a skin of triangles (surface nets)
function skin(sdf, low, high, cell) {
  const n = low.map((l, i) => Math.ceil((high[i] - l) / cell) + 1);
  const field = new Float32Array(n[0] * n[1] * n[2]);
  const at = (i, j, k) => i + n[0] * (j + n[1] * k);
  // First coarse: what is far away needs no exact answer.
  for (let k = 0; k < n[2]; k += 4) for (let j = 0; j < n[1]; j += 4) for (let i = 0; i < n[0]; i += 4) {
    const d = sdf(low[0] + (i + 1.5) * cell, low[1] + (j + 1.5) * cell, low[2] + (k + 1.5) * cell);
    const isNear = Math.abs(d) < cell * 7;
    for (let c = k; c < Math.min(n[2], k + 4); c++) for (let b = j; b < Math.min(n[1], j + 4); b++) for (let a = i; a < Math.min(n[0], i + 4); a++) field[at(a, b, c)] = isNear ? sdf(low[0] + a * cell, low[1] + b * cell, low[2] + c * cell) : d;
  }
  const index = new Int32Array(field.length).fill(-1), places = [], triangles = [];
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    let count = 0;
    const sum = [0, 0, 0];
    for (const [a, b] of EDGES) {
      const [p, q] = [CORNERS[a], CORNERS[b]];
      const [u, v] = [field[at(i + p[0], j + p[1], k + p[2])], field[at(i + q[0], j + q[1], k + q[2])]];
      if (u < 0 === v < 0) continue;
      const t = u / (u - v);
      for (let c = 0; c < 3; c++) sum[c] += p[c] + (q[c] - p[c]) * t;
      count++;
    }
    if (!count) continue;
    index[at(i, j, k)] = places.length;
    const place = [i, j, k].map((v, c) => low[c] + (v + sum[c] / count) * cell);
    for (let turn = 0; turn < 3; turn++) {
      const d = sdf(...place), g = slope(sdf, place, cell * 0.25);
      for (let c = 0; c < 3; c++) place[c] -= g[c] * Math.max(-cell / 2, Math.min(cell / 2, d));
    }
    places.push(place);
  }
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const here = field[at(i, j, k)] < 0;
    [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((d, axis) => {
      const there = field[at(i + d[0], j + d[1], k + d[2])] < 0;
      if (here === there) return;
      const [u, v] = [[0, 0, 0], [0, 0, 0]];
      u[(axis + 1) % 3] = 1; v[(axis + 2) % 3] = 1;
      const q = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b]) => index[at(i - u[0] * a - v[0] * b, j - u[1] * a - v[1] * b, k - u[2] * a - v[2] * b)]);
      if (q.some((w) => w < 0)) return;
      if (here) triangles.push(q[0], q[1], q[2], q[0], q[2], q[3]);
      else triangles.push(q[0], q[2], q[1], q[0], q[3], q[2]);
    });
  }
  return { places, triangles };
}
const CORNERS = Array.from({ length: 8 }, (_, i) => [i & 1, (i >> 1) & 1, i >> 2]);
const EDGES = CORNERS.flatMap((_, i) => [1, 2, 4].filter((bit) => !(i & bit)).map((bit) => [i, i | bit]));
function slope(sdf, [x, y, z], e) {
  const g = [sdf(x + e, y, z) - sdf(x - e, y, z), sdf(x, y + e, z) - sdf(x, y - e, z), sdf(x, y, z + e) - sdf(x, y, z - e)];
  const l = Math.hypot(...g) || 1;
  return g.map((v) => v / l);
}
function sunAt(p, normal, soft, start) {
  let light = 1;
  for (let t = start; t < 160;) {
    const d = both(p[0] + normal[0] * start * 0.5 + SUN[0] * t, p[1] + normal[1] * start * 0.5 + SUN[1] * t, p[2] + normal[2] * start * 0.5 + SUN[2] * t);
    light = Math.min(light, 0.5 + (soft * d) / t);
    if (light <= 0) return 0;
    t += Math.max(start * 0.4, d * 0.7);
  }
  return light * light * (3 - 2 * light);
}
const rays = Array.from({ length: 40 }, (_, i) => { const z = 1 - (i + 0.5) / 40, r = Math.sqrt(1 - z * z), t = i * 2.39996; return [r * Math.cos(t), r * Math.sin(t), z]; });
function openness(p, n, reach) {
  const a = Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  let u = [n[1] * a[2] - n[2] * a[1], n[2] * a[0] - n[0] * a[2], n[0] * a[1] - n[1] * a[0]];
  const l = Math.hypot(...u); u = u.map((v) => v / l);
  const v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
  let sum = 0, whole = 0;
  for (const [x, y, z] of rays) {
    const d = [0, 1, 2].map((c) => u[c] * x + v[c] * y + n[c] * z);
    let free = 1;
    for (let t = reach * 0.03; t < reach;) {
      const s = both(p[0] + n[0] * 0.05 + d[0] * t, p[1] + n[1] * 0.05 + d[1] * t, p[2] + n[2] * 0.05 + d[2] * t);
      if (s < reach * 0.004) { free = Math.min(1, t / reach) * 0.8; break; }
      t += Math.max(reach * 0.03, s);
    }
    sum += free * z; whole += z;
  }
  return sum / whole;
}

const COLOURS = [0, 1, 2, 3, 4];
function pack({ places, triangles }, sdf, { fine, soft, start, reach, kind, unit }) {
  const n = places.length;
  const buffer = Buffer.alloc(8 + n * 12 + triangles.length * 2);
  if (n > 65535) throw new Error(`${n} corners`);
  buffer.writeUInt32LE(n, 0);
  buffer.writeUInt32LE(triangles.length, 4);
  places.forEach((p, i) => {
    const normal = slope(sdf, p, fine);
    const o = 8 + i * 12;
    p.forEach((v, c) => buffer.writeInt16LE(Math.round(v * unit), o + c * 2));
    normal.forEach((v, c) => buffer.writeInt8(Math.round(v * 127), o + 6 + c));
    buffer.writeUInt8(Math.round(255 * sunAt(p, normal, soft, start)), o + 9);
    buffer.writeUInt8(Math.round(255 * openness(p, normal, reach)), o + 10);
    buffer.writeUInt8(kind(p), o + 11);
  });
  triangles.forEach((v, i) => buffer.writeUInt16LE(v, 8 + n * 12 + i * 2));
  console.log(n, "corners,", triangles.length / 3, "triangles");
  return buffer;
}

const to = process.argv[2];
console.time("hand");
writeFileSync(`${to}/hand.bin`, pack(skin(hand, [-7.5, -5, -15.5], [10, 6, 13.6], 0.125), hand, { fine: 0.05, soft: 5, start: 0.12, reach: 7, unit: 1000, kind: (p) => Math.round(255 * Math.min(1, lined(p[0], p[2]) * (p[1] > -1.2 && p[1] < 1.4 ? 1 : 0))) }));
console.timeEnd("hand");
console.time("person");
writeFileSync(`${to}/person.bin`, pack(skin(person, [-62, -31.5, -4], [22, 56, 74], 1.15), person, { fine: 0.4, soft: 5, start: 1.1, reach: 40, unit: 300, kind: (p) => COLOURS[person(...p, true)] * 40 }));
console.timeEnd("person");
// The shadow both throw on the sand, 5 m on a side: light, and how open the sky is.
const size = 256, shadow = Buffer.alloc(size * size * 2);
for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
  const p = [-150 + (500 * (i + 0.5)) / size, GROUND, -150 + (500 * (j + 0.5)) / size];
  shadow[(j * size + i) * 2] = 255 * sunAt(p, [0, 1, 0], 6, 1.2);
  const near = both(...p);
  shadow[(j * size + i) * 2 + 1] = 255 * Math.min(1, Math.max(0, near > 60 ? 1 : openness(p, [0, 1, 0], 60)));
}
writeFileSync(`${to}/shadow.bin`, shadow);
