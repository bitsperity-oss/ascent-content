// Makes public/hand.bin: the hand as one surface around its bones, with creases, the shade in its hollows, and what bends with which finger.
// Run it by hand after a change of the bones: node bake.js
import { writeFile } from "node:fs/promises";
import { HANDS, FINGERS, THUMB } from "./year/bones.js";

const STEP = Number(process.env.STEP ?? 0.056);
const LOW = [-4.5, -1.35, -6.7];
const HIGH = [2.7, 2.6, 4.9];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smin = (a, b, k) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * h * k * (1 / 6);
};
const smax = (a, b, k) => -smin(-a, -b, k);
const step = (a, b, x) => ((x = clamp((x - a) / (b - a))), x * x * (3 - 2 * x));

/** A bone with a different radius at each end. Gives distance and where along it. */
let along = 0;
function bone(x, y, z, a, b, ra, rb) {
  const [bx, by, bz] = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const [px, py, pz] = [x - a[0], y - a[1], z - a[2]];
  const t = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz));
  along = t;
  // Between the joints a finger is a little fuller on the palm side.
  const r = ra + (rb - ra) * t;
  return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - r;
}
function ellipsoid(x, y, z, [cx, cy, cz], [rx, ry, rz], turn = 0) {
  let [px, pz] = [x - cx, z - cz];
  if (turn) [px, pz] = [px * Math.cos(turn) - pz * Math.sin(turn), px * Math.sin(turn) + pz * Math.cos(turn)];
  const py = y - cy;
  const k0 = Math.hypot(px / rx, py / ry, pz / rz);
  const k1 = Math.hypot(px / (rx * rx), py / (ry * ry), pz / (rz * rz));
  return k1 < 1e-9 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1;
}
/** The pads on the palm side of every part of a finger. */
const pads = HANDS.map((hand, f) => hand.joints.slice(0, 3).map((a, i) => {
  const b = hand.joints[i + 1];
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const long = Math.hypot(...d);
  const n = d.map((v) => v / long);
  // Up, square to the bone.
  let up = [-n[1] * n[0], 1 - n[1] * n[1], -n[1] * n[2]];
  const size = Math.hypot(...up);
  up = up.map((v) => v / size);
  const t = i === 2 ? 0.62 : 0.5;
  const r = (hand.thick[i] + hand.thick[i + 1]) / 2;
  return { c: a.map((v, k) => v + d[k] * t + up[k] * r * 0.24), n, up, long: long * (i === 2 ? 0.44 : 0.4), r: r * 0.86, f };
}));
function pad(x, y, z, p) {
  const [a, b, c] = [x - p.c[0], y - p.c[1], z - p.c[2]];
  const t = a * p.n[0] + b * p.n[1] + c * p.n[2];
  const rest = Math.sqrt(Math.max(0, a * a + b * b + c * c - t * t));
  const k0 = Math.hypot(t / p.long, rest / p.r);
  const k1 = Math.hypot(t / (p.long * p.long), rest / (p.r * p.r));
  return k1 < 1e-9 ? -p.r : (k0 * (k0 - 1)) / k1;
}

function fingerAt(x, y, z, f) {
  const { joints, thick } = HANDS[f];
  let d = 9;
  let s = 0;
  let near = 9;
  for (let i = 0; i < 3; i++) {
    const one = bone(x, y, z, joints[i], joints[i + 1], thick[i], thick[i + 1]);
    if (one < near) [near, s] = [one, i + along];
    d = i ? smin(d, one, 0.1) : one;
  }
  for (const one of pads[f]) d = smin(d, pad(x, y, z, one), 0.16);
  return [d, s];
}

// Lines in the palm: [points, depth, width]
const LINES = [
  [[[1.62, -0.72], [1.0, -1.06], [0.2, -1.14], [-0.5, -1.35], [-0.95, -1.86]], 0.05, 0.075],
  [[[1.45, 0.12], [0.75, -0.36], [-0.2, -0.58], [-1.05, -0.72], [-1.86, -0.86]], 0.05, 0.075],
  [[[-1.9, -0.8], [-1.05, -0.5], [-0.42, 0.25], [-0.2, 1.2], [-0.35, 2.3]], 0.06, 0.085],
  [[[0.35, 1.9], [0.2, 0.9], [0.12, 0.2], [0.0, -0.8]], 0.018, 0.06],
  [[[-1.2, 2.62], [0, 2.75], [1.2, 2.62]], 0.045, 0.07],
  [[[-1.15, 2.9], [0, 3.0], [1.1, 2.9]], 0.025, 0.06],
].map(([points, deep, wide]) => {
  // Round the corners.
  let line = points;
  for (let k = 0; k < 3; k++) line = [line[0], ...line.slice(0, -1).flatMap((p, i) => [0.25, 0.75].map((t) => p.map((v, j) => v + (line[i + 1][j] - v) * t))), line.at(-1)];
  return { line, deep: deep * 0.85, wide: wide * 1.55 };
});
function groove(x, z) {
  let sum = 0;
  for (const { line, deep, wide } of LINES) {
    let best = 9;
    let at = 0;
    for (let i = 0; i + 1 < line.length; i++) {
      const [a, b] = [line[i], line[i + 1]];
      const [bx, bz] = [b[0] - a[0], b[1] - a[1]];
      const t = clamp(((x - a[0]) * bx + (z - a[1]) * bz) / (bx * bx + bz * bz));
      const d = Math.hypot(x - a[0] - bx * t, z - a[1] - bz * t);
      if (d < best) [best, at] = [d, (i + t) / (line.length - 1)];
    }
    sum += deep * Math.exp(-((best / wide) ** 2)) * Math.sin(Math.PI * clamp(at * 0.9 + 0.05)) ** 0.5;
  }
  return sum;
}

const PALM = [
  // From the wrist to every knuckle.
  ...FINGERS.map((one, i) => [[[-0.62, -0.62, 2.7], [-0.2, -0.64, 2.7], [0.25, -0.64, 2.7], [0.66, -0.6, 2.7]][i], one.joints[0], 0.6, one.thick[0] * 1.1]),
];
/** The whole hand. With `fine` also what is too small for the grid. */
function hand(x, y, z, fine = false) {
  let d = 9;
  for (const [a, b, ra, rb] of PALM) d = smin(d, bone(x, y, z, a, b, ra, rb), 0.5);
  // The wrist and the arm.
  d = smin(d, ellipsoid(x, y, z, [0, -0.66, 4.2], [1.28, 0.72, 3.0]), 0.7);
  // Ball of the thumb, the other ball, and the pads under the fingers.
  d = smin(d, ellipsoid(x, y, z, [-1.22, -0.2, 1.12], [0.82, 0.62, 1.42], -0.42), 0.55);
  d = smin(d, ellipsoid(x, y, z, [1.12, -0.24, 0.95], [0.66, 0.58, 1.6], 0.08), 0.5);
  for (const [cx, cz, r] of [[-1.36, -1.62, 0.4], [-0.47, -1.78, 0.38], [0.46, -1.66, 0.38], [1.3, -1.3, 0.36]]) d = smin(d, ellipsoid(x, y, z, [cx, -0.2, cz], [r * 1.15, 0.36, r * 1.1]), 0.4);
  // The hollow.
  d = smax(d, -ellipsoid(x, y, z, [0.02, 0.98, -0.35], [1.5, 1.05, 1.75]), 0.55);
  // The web between thumb and finger.
  d = smin(d, bone(x, y, z, [-2.15, -0.35, 0.5], [-1.5, -0.45, -1.3], 0.34, 0.36), 0.5);
  for (let f = 0; f < 5; f++) d = smin(d, fingerAt(x, y, z, f)[0], f === 4 ? 0.36 : 0.2);
  if (fine && y > -0.9) {
    d += groove(x, z) * step(-0.75, -0.3, y) * step(-2.2, -1.4, z + 0) ;
    // Creases at the joints of the fingers.
    for (let f = 0; f < 5; f++) {
      const { joints, thick } = HANDS[f];
      for (const i of [1, 2]) {
        const [a, b, c] = [joints[i - 1], joints[i], joints[i + 1]];
        const far = Math.hypot(x - b[0], y - b[1], z - b[2]);
        if (far > thick[i] * 1.7) continue;
        let n = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
        const l = Math.hypot(...n);
        n = n.map((v) => v / l);
        const t = (x - b[0]) * n[0] + (y - b[1]) * n[1] + (z - b[2]) * n[2];
        const isPalmSide = step(-0.1, 0.25, (y - b[1]) / thick[i]);
        const pair = i === 1 ? 0.05 : 0.0;
        d += isPalmSide * (0.030 * Math.exp(-(((t - pair) / 0.062) ** 2)) + (pair ? 0.016 * Math.exp(-(((t + pair * 1.6) / 0.055) ** 2)) : 0));
      }
      // Where the finger leaves the palm.
      if (f < 4) {
        const b = joints[0];
        const n = [Math.sin(HANDS[f].side), 0, -Math.cos(HANDS[f].side)];
        const t = (x - b[0]) * n[0] + (z - b[2]) * n[2] - (f === 3 ? 0.55 : 0.82);
        if (Math.abs(x - b[0]) < 0.62 && y > b[1]) d += 0.032 * Math.exp(-((t / 0.07) ** 2)) * step(0, 0.3, y - b[1]);
      }
    }
  }
  return d;
}
const slope = (x, y, z, e, fine) => {
  const n = [hand(x + e, y, z, fine) - hand(x - e, y, z, fine), hand(x, y + e, z, fine) - hand(x, y - e, z, fine), hand(x, y, z + e, fine) - hand(x, y, z - e, fine)];
  const l = Math.hypot(...n) || 1;
  return n.map((v) => v / l);
};

const size = LOW.map((v, i) => Math.ceil((HIGH[i] - v) / STEP) + 1);
const [X, Y, Z] = size;
const grid = new Float32Array(X * Y * Z);
const at = (i, j, k) => i + X * (j + Y * k);
for (let k = 0; k < Z; k++) for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) grid[at(i, j, k)] = hand(LOW[0] + i * STEP, LOW[1] + j * STEP, LOW[2] + k * STEP);

// One point in every cell the surface goes through, then pulled onto it.
const index = new Int32Array(X * Y * Z).fill(-1);
const points = [];
const EDGES = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
for (let k = 0; k + 1 < Z; k++) for (let j = 0; j + 1 < Y; j++) for (let i = 0; i + 1 < X; i++) {
  const v = Array.from({ length: 8 }, (_, c) => grid[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]);
  if (v.every((d) => d > 0) || v.every((d) => d <= 0)) continue;
  let [sx, sy, sz, n] = [0, 0, 0, 0];
  for (const [a, b] of EDGES) {
    if (v[a] > 0 === v[b] > 0) continue;
    const t = v[a] / (v[a] - v[b]);
    const mix = (s) => ((a >> s) & 1) + (((b >> s) & 1) - ((a >> s) & 1)) * t;
    sx += mix(0); sy += mix(1); sz += mix(2); n++;
  }
  let p = [LOW[0] + (i + sx / n) * STEP, LOW[1] + (j + sy / n) * STEP, LOW[2] + (k + sz / n) * STEP];
  for (let r = 0; r < 2; r++) {
    const g = slope(...p, 0.02, r === 1);
    const d = hand(...p, r === 1);
    p = p.map((c, q) => c - clamp(d, -0.05, 0.05) * g[q]);
  }
  index[at(i, j, k)] = points.length;
  points.push(p);
}
const faces = [];
const quad = (a, b, c, d, flip) => {
  if (a < 0 || b < 0 || c < 0 || d < 0) return;
  if (flip) faces.push(a, c, b, b, c, d);
  else faces.push(a, b, c, b, d, c);
};
for (let k = 1; k + 1 < Z; k++) for (let j = 1; j + 1 < Y; j++) for (let i = 1; i + 1 < X; i++) {
  const v = grid[at(i, j, k)] <= 0;
  if (v !== grid[at(i + 1, j, k)] <= 0) quad(index[at(i, j - 1, k - 1)], index[at(i, j, k - 1)], index[at(i, j - 1, k)], index[at(i, j, k)], !v);
  if (v !== grid[at(i, j + 1, k)] <= 0) quad(index[at(i - 1, j, k - 1)], index[at(i, j, k - 1)], index[at(i - 1, j, k)], index[at(i, j, k)], v);
  if (v !== grid[at(i, j, k + 1)] <= 0) quad(index[at(i - 1, j - 1, k)], index[at(i, j - 1, k)], index[at(i - 1, j, k)], index[at(i, j, k)], !v);
}
if (points.length > 65535) throw new Error(`${points.length} points`);

/** How much of the sky a place sees: eight walks away from the surface, near and far. */
const dirs = Array.from({ length: 24 }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / 24;
  const a = i * 2.39996;
  return [Math.cos(a) * Math.sqrt(1 - y * y), y, Math.sin(a) * Math.sqrt(1 - y * y)];
});
const shade = (p, n) => {
  let sum = 0;
  let all = 0;
  for (const d of dirs) {
    const c = d[0] * n[0] + d[1] * n[1] + d[2] * n[2];
    if (c < 0.1) continue;
    let open = 1;
    for (const t of [0.12, 0.3, 0.6, 1.1]) open = Math.min(open, clamp((hand(p[0] + d[0] * t + n[0] * 0.04, p[1] + d[1] * t + n[1] * 0.04, p[2] + d[2] * t + n[2] * 0.04) / t) * 2.2));
    sum += open * c;
    all += c;
  }
  return sum / all;
};
const N = points.length;
const place = new Int16Array(N * 3);
const facing = new Int8Array(N * 4);
const skin = new Uint8Array(N * 4);
points.forEach((p, i) => {
  const n = slope(...p, 0.012, true);
  p.forEach((v, k) => (place[i * 3 + k] = Math.round(v * 4000)));
  n.forEach((v, k) => (facing[i * 4 + k] = Math.round(v * 127)));
  facing[i * 4 + 3] = Math.round(shade(p, n) * 127);
  let [near, id, s] = [9, 0, 0];
  for (let f = 0; f < 5; f++) {
    const [d, t] = fingerAt(...p, f);
    if (d < near) [near, id, s] = [d, f, t];
  }
  // How much it belongs to that finger and not to the palm.
  skin.set([id, Math.round((s / 3) * 255), Math.round(255 * (1 - step(id === 4 ? 0.05 : 0.02, id === 4 ? 0.75 : 0.4, near))), 0], i * 4);
});
// How high the hand is over every place, for people who walk on it, for water that runs down it and for the light on it.
const [MW, MH] = [144, 232];
const heights = new Int16Array(MW * MH);
for (let k = 0; k < MH; k++) for (let i = 0; i < MW; i++) {
  const [x, z] = [LOW[0] + ((i + 0.5) / MW) * (HIGH[0] - LOW[0]), LOW[2] + ((k + 0.5) / MH) * (HIGH[2] - LOW[2])];
  let y = HIGH[1];
  for (let n = 0; n < 90 && y > LOW[1]; n++) {
    const d = hand(x, y, z, true);
    if (d < 0.003) break;
    y -= Math.max(0.004, d * 0.9);
  }
  heights[k * MW + i] = Math.round(Math.max(LOW[1], y) * 4000);
}
const head = new Uint32Array([N, faces.length, MW, MH]);
const parts = [head, place, facing, skin, new Uint16Array(faces), heights].map((a) => {
  const bytes = Buffer.from(a.buffer, a.byteOffset, a.byteLength);
  return Buffer.concat([bytes, Buffer.alloc((4 - (bytes.length % 4)) % 4)]);
});
await writeFile(new URL("public/hand.bin", import.meta.url), Buffer.concat(parts));
console.log(`${N} points, ${faces.length / 3} faces, ${(Buffer.concat(parts).length / 1024) | 0} KB`);
