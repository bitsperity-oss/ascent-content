// A small workshop for carved things: bodies are described by their distance to the surface, melted together, and cut into a mesh.
// Every corner of the mesh knows its colour, how deep it lies in a corner (for the shade) and how much it sticks out (where paint wears off).

const { hypot, max, min, abs, sin, cos, sqrt } = Math;
export const mixing = (a, b, k) => {
  if (k <= 0) return min(a, b);
  const h = max(k - abs(a - b), 0) / k;
  return min(a, b) - h * h * k * 0.25;
};
export const hex = (text) => [1, 3, 5].map((i) => parseInt(text.slice(i, i + 2), 16));

// ---- bodies, each a function (x, y, z) => distance
export const ball = (cx, cy, cz, r) => (x, y, z) => hypot(x - cx, y - cy, z - cz) - r;
export const egg = (cx, cy, cz, a, b, c) => (x, y, z) => {
  const [p, q, s] = [(x - cx) / a, (y - cy) / b, (z - cz) / c];
  const k0 = hypot(p, q, s), k1 = hypot(p / a, q / b, s / c);
  return k0 < 1e-6 ? -min(a, b, c) : (k0 * (k0 - 1)) / k1;
};
export const box = (cx, cy, cz, a, b, c, r = 0.02) => (x, y, z) => {
  const [p, q, s] = [abs(x - cx) - a + r, abs(y - cy) - b + r, abs(z - cz) - c + r];
  return hypot(max(p, 0), max(q, 0), max(s, 0)) + min(max(p, q, s), 0) - r;
};
/** A stick from a to b that may be thicker at one end. */
export const stick = (a, b, r1, r2 = r1) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const long = d[0] ** 2 + d[1] ** 2 + d[2] ** 2;
  return (x, y, z) => {
    const v = [x - a[0], y - a[1], z - a[2]];
    const t = min(1, max(0, (v[0] * d[0] + v[1] * d[1] + v[2] * d[2]) / long));
    return hypot(v[0] - d[0] * t, v[1] - d[1] * t, v[2] - d[2] * t) - (r1 + (r2 - r1) * t);
  };
};
export const bend = (points, r1, r2 = r1) => {
  const parts = points.slice(1).map((p, i) => stick(points[i], p, r1 + ((r2 - r1) * i) / (points.length - 1), r1 + ((r2 - r1) * (i + 1)) / (points.length - 1)));
  return (x, y, z) => parts.reduce((d, f) => mixing(d, f(x, y, z), 0.02), 9);
};
export const ring = (cx, cy, cz, R, r) => (x, y, z) => hypot(hypot(x - cx, z - cz) - R, y - cy) - r;
function polygon(points) {
  const n = points.length;
  return (x, y) => {
    let d = Infinity, s = 1;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const [ax, ay] = points[i], [bx, by] = points[j];
      const ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay;
      const t = min(1, max(0, (wx * ex + wy * ey) / (ex * ex + ey * ey || 1)));
      d = min(d, (wx - ex * t) ** 2 + (wy - ey * t) ** 2);
      const c1 = y >= ay, c2 = y < by, c3 = ex * wy > ey * wx;
      if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s;
    }
    return s * sqrt(d);
  };
}
/** Turned on a lathe: points [radius, height] from bottom to top. */
export const turned = (points, round = 0.02, [cx, cz] = [0, 0]) => {
  const edge = [[-0.6, points[0][1] + round], ...points.map(([r, y], i) => [max(0, r - round), y + (i === 0 ? round : i === points.length - 1 ? -round : 0)]), [-0.6, points.at(-1)[1] - round]];
  const f = polygon(edge);
  return (x, y, z) => f(hypot(x - cx, z - cz), y) - round;
};
/** A flat shape [x, y] sawn out of a board of the thickness 2 * c around z. */
export const sawn = (points, cz, c, round = 0.015) => {
  const f = polygon(points);
  return (x, y, z) => {
    const p = f(x, y) + round, q = abs(z - cz) - c + round;
    return hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - round;
  };
};
export const turn = (f, axis, angle, [cx, cy, cz] = [0, 0, 0]) => {
  const c = cos(-angle), s = sin(-angle);
  return (x, y, z) => {
    x -= cx; y -= cy; z -= cz;
    if (axis === "x") return f(x + cx, y * c - z * s + cy, y * s + z * c + cz);
    if (axis === "y") return f(x * c + z * s + cx, y + cy, -x * s + z * c + cz);
    return f(x * c - y * s + cx, x * s + y * c + cy, z + cz);
  };
};
export const move = (f, dx, dy, dz) => (x, y, z) => f(x - dx, y - dy, z - dz);
export const both = (f) => (x, y, z) => f(abs(x), y, z);
export const without = (f, g, k = 0) => (x, y, z) => -mixing(-f(x, y, z), g(x, y, z), k);
export const within = (f, g) => (x, y, z) => max(f(x, y, z), g(x, y, z));
export const shell = (f, thick) => (x, y, z) => abs(f(x, y, z)) - thick;

// ---- things made of bodies
const PAINT = { wood: 0, raw: 1, glaze: 2, metal: 3, light: 4, cloth: 5, pearl: 6, skin: 7 };
/** parts: [body, colour or (x,y,z) => colour, { mat, k, cut }]. Later parts are painted over earlier ones. */
export function thing(parts) {
  const list = parts.filter(Boolean).map(([body, paint, { mat = "wood", k = 0.03, cut = false, over = 0 } = {}]) => ({ body, paint: typeof paint === "string" ? hex(paint) : paint, mat: PAINT[mat], k, cut, over }));
  const distance = (x, y, z) => {
    let d = 9;
    for (const { body, k, cut } of list) d = cut ? -mixing(-d, body(x, y, z), k) : mixing(d, body(x, y, z), k);
    return d;
  };
  const skin = (x, y, z) => {
    let best = list[0], close = Infinity;
    for (const one of list) {
      const d = (one.cut ? abs(one.body(x, y, z)) : one.body(x, y, z)) - one.over;
      if (d < close + 0.0035) [best, close] = [one, min(d, close)];
    }
    return [typeof best.paint === "function" ? best.paint(x, y, z) : best.paint, best.mat];
  };
  return { distance, skin };
}

const chance = (i, j, k, n) => {
  let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 2147483647 ^ 0x5bd1e995) + Math.imul(n, 1274126177)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
/** The cut of the knife that made this spot: one direction for a whole small facet. */
function facet(x, y, z, size) {
  const [i, j, k] = [x, y, z].map((v) => Math.floor(v / size));
  let close = 9, found = [0, 0, 0];
  for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) for (let c = k - 1; c <= k + 1; c++) {
    const d = hypot(a + chance(a, b, c, 1) - x / size, (b + chance(a, b, c, 2) - y / size) * 0.7, c + chance(a, b, c, 3) - z / size);
    if (d < close) [close, found] = [d, [chance(a, b, c, 4) - 0.5, chance(a, b, c, 5) - 0.5, chance(a, b, c, 6) - 0.5]];
  }
  return found;
}

/** Cuts a thing into a mesh. step: how fine. carve: how much of the knife is left. floor: stands on the ground, so it gets dark there. */
export function cut({ distance, skin }, { low, high, step = 0.034, carve = 0.16, knife = 0.13, floor = false }) {
  const n = high.map((v, i) => Math.ceil((v - low[i]) / step) + 1);
  const at = (i, j, k) => i + n[0] * (j + n[1] * k);
  const field = new Float32Array(n[0] * n[1] * n[2]);
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) field[at(i, j, k)] = distance(low[0] + i * step, low[1] + j * step, low[2] + k * step);
  const which = new Int32Array(field.length).fill(-1);
  const spots = [];
  const corners = [0, 1, 2, 3, 4, 5, 6, 7].map((c) => [c & 1, (c >> 1) & 1, c >> 2]);
  const edges = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    const v = corners.map(([a, b, c]) => field[at(i + a, j + b, k + c)]);
    const inside = v.filter((d) => d < 0).length;
    if (!inside || inside === 8) continue;
    let sum = [0, 0, 0], count = 0;
    for (const [a, b] of edges) {
      if (v[a] < 0 === v[b] < 0) continue;
      const t = v[a] / (v[a] - v[b]);
      for (let m = 0; m < 3; m++) sum[m] += corners[a][m] + (corners[b][m] - corners[a][m]) * t;
      count++;
    }
    which[at(i, j, k)] = spots.length;
    spots.push([low[0] + (i + sum[0] / count) * step, low[1] + (j + sum[1] / count) * step, low[2] + (k + sum[2] / count) * step]);
  }
  const index = [];
  const quad = (a, b, c, d, flip) => (flip ? index.push(a, c, b, a, d, c) : index.push(a, b, c, a, c, d));
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const here = field[at(i, j, k)] < 0;
    if (here !== field[at(i + 1, j, k)] < 0) quad(which[at(i, j - 1, k - 1)], which[at(i, j, k - 1)], which[at(i, j, k)], which[at(i, j - 1, k)], !here);
    if (here !== field[at(i, j + 1, k)] < 0) quad(which[at(i - 1, j, k - 1)], which[at(i - 1, j, k)], which[at(i, j, k)], which[at(i, j, k - 1)], !here);
    if (here !== field[at(i, j, k + 1)] < 0) quad(which[at(i - 1, j - 1, k)], which[at(i, j - 1, k)], which[at(i, j, k)], which[at(i - 1, j, k)], !here);
  }
  const e = step * 0.3;
  const slope = ([x, y, z]) => {
    const g = [distance(x + e, y, z) - distance(x - e, y, z), distance(x, y + e, z) - distance(x, y - e, z), distance(x, y, z + e) - distance(x, y, z - e)];
    const long = hypot(...g) || 1;
    return g.map((v) => v / long);
  };
  const ground = floor ? (x, y, z) => min(distance(x, y, z), y) : distance;
  const out = { position: [], normal: [], colour: [], shade: [], edge: [], mat: [], index };
  for (const p of spots) {
    for (let turns = 0; turns < 3; turns++) {
      const g = slope(p), d = distance(...p);
      if (abs(d) > step) break;
      for (let m = 0; m < 3; m++) p[m] -= g[m] * d * 0.9;
    }
    const g = slope(p);
    let open = 0, weight = 0;
    for (let s = 1; s <= 5; s++) {
      const h = 0.03 * s * s * 0.62;
      open += max(0, min(1, ground(p[0] + g[0] * h, p[1] + g[1] * h, p[2] + g[2] * h) / h)) / s;
      weight += 1 / s;
    }
    const h = 0.03;
    const round = (distance(p[0] + h, p[1], p[2]) + distance(p[0] - h, p[1], p[2]) + distance(p[0], p[1] + h, p[2]) + distance(p[0], p[1] - h, p[2]) + distance(p[0], p[1], p[2] + h) + distance(p[0], p[1], p[2] - h) - 6 * distance(...p)) / h;
    const [colour, mat] = skin(...p);
    const cutOf = facet(...p, knife);
    const keen = [PAINT.wood, PAINT.raw].includes(mat) ? carve : mat === PAINT.skin ? carve * 0.35 : 0;
    const bent = g.map((v, m) => v + cutOf[m] * keen);
    const long = hypot(...bent);
    out.position.push(...p);
    out.normal.push(...bent.map((v) => v / long));
    out.colour.push(...colour);
    out.shade.push(open / weight);
    out.edge.push(max(0, min(1, (round - 0.25) * 1.1)));
    out.mat.push(mat);
  }
  return out;
}

/** Differences between neighbours, high and low bytes apart, squeeze well. */
const delta = (values, width, bytes) => {
  const count = values.length / width;
  const out = Buffer.alloc(values.length * bytes);
  let to = 0;
  for (let m = 0; m < width; m++) {
    for (let b = bytes - 1; b >= 0; b--) for (let i = 0; i < count; i++) {
      const d = values[i * width + m] - (i ? values[(i - 1) * width + m] : 0);
      const folded = bytes === 1 ? d : d < 0 ? -2 * d - 1 : 2 * d;
      out[to++] = (folded >> (8 * b)) & 255;
    }
  }
  return out;
};
/** Everything into one file: a line of JSON that says what lies where, then the numbers. unpack() in toys.js reads it. */
export function pack(meshes) {
  const parts = [], list = [];
  for (const [name, mesh] of Object.entries(meshes)) {
    const count = mesh.shade.length;
    const size = mesh.position.reduce((a, v) => max(a, abs(v)), 0) * 1.0001;
    const place = mesh.position.map((v) => Math.round((v / size) * 8191));
    const way = mesh.normal.map((v) => Math.round(v * 63) + 64);
    const look = [];
    for (let i = 0; i < count; i++) look.push(...[0, 1, 2].map((m) => max(0, min(255, Math.round(mesh.colour[i * 3 + m] / 2) * 2))), Math.round(mesh.shade[i] * 63) * 4, mesh.mat[i], Math.round(mesh.edge[i] * 15) * 17);
    list.push([name, count, +size.toFixed(5), mesh.index.length, mesh.far?.length ?? 0]);
    parts.push(delta(place, 3, 2), delta(way, 3, 1), delta(look, 6, 1), delta(mesh.index, 3, 3), delta(mesh.far ?? [], 3, 3));
  }
  const head = Buffer.from(JSON.stringify(list));
  const long = Buffer.alloc(4);
  long.writeUInt32LE(head.length);
  return Buffer.concat([long, head, ...parts]);
}
