// The form of the mountain: ridges in space, from which the slopes hang like cloth. It is the mark of Ascent, given a depth.
// One unit is EM letters high. x to the right, y away from the eye, z up. The summit stands at 0, 0.
import { netOf } from "./net.js";
import { pass, renderer, THREE, VERTEX } from "./stage.js";

export const EM = 14;
/** What the picture of the ground covers. */
export const LAND = { x: -16, y: -13, w: 32, h: 24 };

// Each ridge: points [x, y, z, how brightly its edge shines], and how steeply the cloth falls.
const RIDGES = [
  { steep: 1.75, line: [[0, 0, 8, 1], [-0.12, -0.7, 7.1, 1], [-0.42, -1.6, 5.84, 1]] },
  { steep: 1.5, line: [[-0.42, -1.6, 5.84, 1], [-1.75, -2.2, 5.0, 0.9], [-3.3, -2.8, 4.1, 0.8], [-4.15, -3.3, 3.35, 0.6], [-5.7, -4, 2.3, 0.4], [-7.6, -4.6, 1.5, 0.2]] },
  { steep: 1.5, line: [[-0.42, -1.6, 5.84, 0.7], [0.4, -2.05, 5.42, 0.4], [1.2, -2.6, 5.27, 0.9]] },
  { steep: 1.7, line: [[1.2, -2.6, 5.27, 1], [0.98, -3.5, 4.75, 1], [0.75, -4.5, 4.1, 1]] },
  { steep: 1.35, line: [[1.2, -2.6, 5.27, 1], [-0.7, -4, 3.95, 1], [-1.6, -4.4, 3.45, 0.9], [-3, -5, 2.75, 0.8], [-5, -6, 1.95, 0.6], [-7.4, -7.1, 1.35, 0.35], [-9.6, -7.7, 0.8, 0.1]] },
  { steep: 1.35, line: [[0.75, -4.5, 4.1, 1], [-0.6, -5.6, 3.2, 0.9], [-1.6, -6.4, 2.6, 0.7], [-2.6, -7.3, 1.9, 0.45], [-3.8, -8.6, 1.0, 0.15]] },
  { steep: 1.35, line: [[0.75, -4.5, 4.1, 1], [1.9, -5.4, 3.2, 0.8], [3.1, -6, 2.45, 0.6], [4.5, -6.6, 1.7, 0.4], [6.2, -7.4, 1.0, 0.1]] },
  { steep: 1.5, line: [[1.2, -2.6, 5.27, 0.8], [2.2, -2.2, 4.6, 1], [3.15, -2, 3.85, 0.9], [4.3, -2.6, 2.95, 0.6], [5.6, -3.2, 2.1, 0.35], [7.8, -4, 1.2, 0.1]] },
  { steep: 1.6, line: [[0, 0, 8, 1], [-1, -0.25, 6.45, 1], [-2.05, -0.5, 5.02, 0.8], [-2.72, -0.8, 5.18, 0.8], [-4.2, -0.6, 3.5, 0.7], [-5.8, -0.4, 2.1, 0.5], [-8, 0, 1.1, 0.2]] },
  { steep: 1.5, line: [[-2.72, -0.8, 5.18, 0.9], [-3.5, -1.6, 4.0, 0.7], [-4.4, -2.4, 2.9, 0.4], [-5.2, -3.2, 2.2, 0.2]] },
  { steep: 1.6, line: [[0, 0, 8, 1], [1.6, -0.3, 5.55, 1], [3.2, -0.6, 3.25, 0.9], [3.97, -0.7, 3.2, 0.6], [5.5, -0.8, 1.95, 0.5], [8, -1, 0.9, 0.2]] },
  { steep: 1.5, line: [[0, 0, 8, 0.4], [0.2, 2, 5.6, 0.4], [0.6, 4, 3.4, 0.2], [1, 7, 1.2, 0]] },
  // Folds between them, faint
  { steep: 1.5, line: [[-1, -0.25, 6.45, 0.3], [-1.45, -1.2, 5.25, 0.35], [-1.75, -2.2, 5, 0.1]] },
  { steep: 1.35, line: [[-1.75, -2.2, 5.0, 0.3], [-2.2, -3.2, 3.9, 0.35], [-2.9, -4.1, 3.0, 0.2]] },
  { steep: 1.35, line: [[-3.3, -2.8, 4.1, 0.3], [-4, -3.9, 3.0, 0.3], [-5.2, -5, 2.1, 0.1]] },
  { steep: 1.35, line: [[3.15, -2, 3.85, 0.5], [3.4, -3.3, 2.95, 0.35], [4, -4.6, 2.1, 0.15]] },
  { steep: 1.5, line: [[1.6, -0.3, 5.55, 0.25], [1.95, -1.2, 4.85, 0.3], [2.2, -2.2, 4.6, 0.1]] },
];
const own = RIDGES.length;
/** A ridge is a curve through its points, not a row of sticks. */
for (const ridge of RIDGES) {
  const line = ridge.line;
  const of = (i) => line[Math.min(line.length - 1, Math.max(0, i))];
  // Where it has a peak of its own it is sharp.
  const isPeak = (i) => i > 0 && i < line.length - 1 && line[i][2] > line[i - 1][2] && line[i][2] >= line[i + 1][2];
  ridge.line = line.slice(1).flatMap((_, i) => [0, 1, 2, 3].map((k) => {
    const [b, c, t] = [of(i), of(i + 1), k / 4];
    const beyond = (p, q) => p.map((v, j) => 2 * v - q[j]);
    const [a, d] = [isPeak(i) || i === 0 ? beyond(b, c) : of(i - 1), isPeak(i + 1) || i + 2 === line.length ? beyond(c, b) : of(i + 2)];
    return b.map((v, j) => 0.5 * (2 * v + (c[j] - a[j]) * t + (2 * a[j] - 5 * v + 4 * c[j] - d[j]) * t * t + (3 * v - a[j] - 3 * c[j] + d[j]) * t ** 3));
  }));
  ridge.line.push(line.at(-1));
}
/** The ridges of the mountain itself, from the summit down. */
export const OWN = RIDGES.slice(0, own);
export const ALL = RIDGES;
let seed = 5;
const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
/** The range around it: lower mountains to the sides and behind, and soft folds in front. */
function around(x, y, high, wide, shine) {
  const bend = (random() - 0.5) * 1.4;
  const top = [x, y, high, shine];
  for (const way of [-1, 1]) {
    const line = [top];
    for (let k = 1; k <= 3; k++) line.push([x + way * wide * k * (0.32 + 0.1 * random()), y + bend * k * 0.5 - 0.35 * k * random(), high * (1 - k * 0.27) * (0.9 + 0.2 * random()), shine * (1 - k * 0.28)]);
    RIDGES.push({ steep: 1.3, line });
  }
  const down = [top];
  for (let k = 1; k <= 3; k++) down.push([x + (random() - 0.5) * 0.8 * k, y - (0.55 + 0.3 * random()) * k, high * (1 - k * 0.29), shine * (1 - k * 0.25)]);
  RIDGES.push({ steep: 1.4, line: down });
}
for (const [x, y, high, wide] of [[-7.2, 2.4, 3.3, 3.6], [-11, 1.2, 2.5, 4], [6.9, 2.2, 3.5, 3.4], [10.6, 0.6, 2.4, 4], [-13.5, 4.5, 3.1, 4], [13.4, 4.4, 3.4, 4.4], [3.6, 4.6, 4.2, 3], [-3.6, 5, 4.4, 3], [-10.2, 6.5, 4.0, 4], [9.6, 6.8, 4.2, 4], [0.4, 8, 3.8, 5]]) around(x, y, high, wide, 0.35);
for (const [x, y, high, wide] of [[-9.8, -3.6, 1.4, 2.6], [9.6, -3.6, 1.5, 2.6], [-11.5, -7.6, 0.85, 3], [11, -7.2, 0.95, 3], [7.2, -9.2, 0.5, 2.5], [-7.6, -9.8, 0.5, 2.6]]) around(x, y, high, wide, 0.2);

const pieces = RIDGES.flatMap(({ steep, line }) => line.slice(1).map((b, i) => [line[i], b, steep]));
const list = new Float32Array(pieces.length * 12);
pieces.forEach(([a, b, steep], i) => {
  list.set(a, i * 12);
  list.set(b, i * 12 + 4);
  list.set([steep, 0, 0, 0], i * 12 + 8);
});
const texture = new THREE.DataTexture(list, 3, pieces.length, THREE.RGBAFormat, THREE.FloatType);
texture.needsUpdate = true;

const FIELD = `
uniform sampler2D ridges;
const int MANY = ${pieces.length};
vec2 slope;
/** x height, y how far to the ridge the cloth hangs from, z how it shines, w how much lower the next cloth lies */
vec4 field(vec2 p){
  float high = 0., second = 0., all = 1e-6; vec2 light = vec2(9., 0.) * all; slope = vec2(0.);
  for (int i = 0; i < MANY; i++) {
    vec4 a = texelFetch(ridges, ivec2(0, i), 0), b = texelFetch(ridges, ivec2(1, i), 0);
    float steep = texelFetch(ridges, ivec2(2, i), 0).x;
    vec2 v = b.xy - a.xy; float vv = dot(v, v), free = dot(p - a.xy, v) / vv, t = clamp(free, 0., 1.);
    vec2 off = p - a.xy - v * t; float d = length(off), top = mix(a.z, b.z, t);
    float soft = top * .85 + .35, k = steep / soft, fall = exp(-d * k), h = top * fall;
    // Where two cloths meet their light runs into each other, or one would see a seam.
    float w = exp(h * 9.); light += vec2(d, mix(a.w, b.w, t)) * w; all += w;
    // The same for how it falls. Else every short piece of a ridge would cast a fold of its own. The edge itself is a little round.
    bool isBeside = free > -1. && free < 2.; vec2 away = isBeside ? p - a.xy - v * free : off;
    slope -= h * k * away / max(length(away), .05) * w;
    if (isBeside) slope += v / vv * (b.z - a.z) * fall * (1. + top * d * k * .85 / soft) * w;
    if (h > high) {
      second = high; high = h;
    } else second = max(second, h);
  }
  slope /= all;
  return vec4(high, light / all, high - second);
}`;

/** The same for one place, without the graphics card: [height, how much lower the next cloth lies]. */
export function fieldAt(x, y) {
  let [high, second] = [0, 0];
  for (const [a, b, steep] of pieces) {
    const [vx, vy] = [b[0] - a[0], b[1] - a[1]];
    const t = Math.min(1, Math.max(0, ((x - a[0]) * vx + (y - a[1]) * vy) / (vx * vx + vy * vy)));
    const top = a[2] + (b[2] - a[2]) * t;
    const h = top * Math.exp((-Math.hypot(x - a[0] - vx * t, y - a[1] - vy * t) * steep) / (top * 0.85 + 0.35));
    if (h > high) [high, second] = [h, high];
    else if (h > second) second = h;
  }
  return [high, high - second];
}

const half = (w, h, options) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping, ...options });
/** r height, g and b how it rises to x and y, a distance to the ridge */
const FINE = innerWidth < 700 ? 1 : 2;
const form = half(1024 * FINE, 768 * FINE);
/** r light of the sun that arrives, g open sky, b how the ridge shines, a valley */
const light = half(1024 * FINE, 768 * FINE);
export const SUN = new THREE.Vector3(-0.86, -0.2, 0.4).normalize();
const at = `vec2(${LAND.x}., ${LAND.y}.) + uv_ * vec2(${LAND.w}., ${LAND.h}.)`;

export function bake() {
  const shared = { ridges: { value: texture }, form: { value: form.texture }, sun: { value: SUN } };
  const options = { depthTest: false, depthWrite: false, uniforms: shared, vertexShader: VERTEX };
  pass(new THREE.ShaderMaterial({ ...options, fragmentShader: `varying vec2 uv_; ${FIELD}
void main(){ vec4 f = field(${at}); gl_FragColor = vec4(f.x, slope, f.y); }` }), form);
  pass(new THREE.ShaderMaterial({ ...options, fragmentShader: `varying vec2 uv_; uniform sampler2D form; uniform vec3 sun; ${FIELD}
float h(vec2 p){ return texture2D(form, (p - vec2(${LAND.x}., ${LAND.y}.)) / vec2(${LAND.w}., ${LAND.h}.)).r; }
void main(){ vec2 p = ${at}; vec4 f = field(p);
 // Towards the sun: how narrowly does the ray get past what stands in its way?
 float lit = 1.; for (int i = 4; i < 90; i++) { float t = float(i) * .075; float over = f.x + .012 + sun.z / length(sun.xy) * t - h(p + normalize(sun.xy) * t); lit = min(lit, .5 + over * 5.5 / (t + .25)); }
 float open = 0.; for (int k = 0; k < 16; k++) { float a = float(k) * .3927 + .2, top = 0.; for (int i = 1; i < 14; i++) { float t = float(i * i) * .016; top = max(top, (h(p + vec2(cos(a), sin(a)) * t) - f.x) / t); } open += 1. - top / sqrt(1. + top * top); }
 gl_FragColor = vec4(smoothstep(0., 1., clamp(lit, 0., 1.)), open / 16., f.z, f.w); }` }), light);
  // A small copy for the feet of people and the way of the camera.
  const small = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, depthBuffer: false });
  pass(new THREE.ShaderMaterial({ ...options, fragmentShader: `varying vec2 uv_; ${FIELD} void main(){ gl_FragColor = field(${at}); }` }), small);
  seen = new Float32Array(W * H * 4);
  renderer.readRenderTargetPixels(small, 0, 0, W, H, seen);
  small.dispose();
  return { form: { value: form.texture }, light: { value: light.texture } };
}
const [W, H] = [384, 288];
let seen;
/** How high the ground is, in units. */
export function heightAt(x, y) {
  const u = Math.min(W - 1.01, Math.max(0, ((x - LAND.x) / LAND.w) * W - 0.5));
  const v = Math.min(H - 1.01, Math.max(0, ((y - LAND.y) / LAND.h) * H - 0.5));
  const [i, j] = [Math.floor(u), Math.floor(v)];
  const at = (a, b) => seen[(b * W + a) * 4];
  const [f, g] = [u - i, v - j];
  return (at(i, j) * (1 - f) + at(i + 1, j) * f) * (1 - g) + (at(i, j + 1) * (1 - f) + at(i + 1, j + 1) * f) * g;
}

/** A line, walked in even steps: [x, y, z, shine, and the direction it goes][]. */
export function walk(line, step) {
  const steps = [];
  let left = 0;
  line.slice(1).forEach((b, i) => {
    const a = line[i];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6;
    const way = [(b[0] - a[0]) / long, (b[1] - a[1]) / long];
    for (; left < long; left += step) steps.push([...a.map((v, j) => v + ((b[j] - v) * left) / long), ...way]);
    left -= long;
  });
  const [a, b] = line.slice(-2);
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6;
  steps.push([...b, (b[0] - a[0]) / long, (b[1] - a[1]) / long]);
  return steps;
}

/** The ground as triangles whose edges run along the ridges and through the valleys: { at: [x, y, height of the ridge or -1][], index }. */
export function createNet() {
  const spots = [];
  const near = new Map();
  const [CELL, key] = [0.4, (i, j) => i * 4096 + j];
  const add = (x, y, free, crest = -1) => {
    const [i, j] = [Math.floor(x / CELL) + 2000, Math.floor(y / CELL) + 2000];
    for (let u = i - 1; u <= i + 1; u++) for (let v = j - 1; v <= j + 1; v++) for (const k of near.get(key(u, v)) ?? []) if (Math.hypot(spots[k][0] - x, spots[k][1] - y) < free) return;
    if (!near.has(key(i, j))) near.set(key(i, j), []);
    near.get(key(i, j)).push(spots.length);
    spots.push([x, y, crest]);
  };
  const isFine = innerWidth >= 700;
  const ridges = RIDGES.map(({ line }, i) => walk(line, i < own ? 0.13 : 0.4));
  for (const line of ridges) for (const [x, y, z] of line) if (fieldAt(x, y)[0] < z + 0.004) add(x, y, 0.05, z);
  // Valleys, where two cloths touch
  for (let j = 1; j < H - 1; j++) {
    for (let i = 1; i < W - 1; i++) {
      const k = (j * W + i) * 4;
      if (seen[k] < 0.35 || seen[k + 3] > 0.05) continue;
      const [x, y] = [LAND.x + ((i + 0.5) / W) * LAND.w, LAND.y + ((j + 0.5) / H) * LAND.h];
      if (Math.abs(x) < 9 && y > -10 && y < 2) add(x, y, 0.09);
    }
  }
  const rows = isFine ? [0.09, 0.2, 0.33, 0.48, 0.65, 0.84, 1.06, 1.3, 1.6, 1.95] : [0.1, 0.25, 0.45, 0.7, 1, 1.4, 1.9];
  ridges.forEach((line, i) => {
    for (const d of i < own ? rows : [0.3, 0.7, 1.2]) for (const side of [-1, 1]) for (const [x, y, , , wx, wy] of line) add(x - wy * d * side, y + wx * d * side, i < own ? 0.08 + d * 0.1 : 0.3);
  });
  for (let y = LAND.y + 0.02; y <= LAND.y + LAND.h; y += 0.3) for (let x = LAND.x; x <= LAND.x + LAND.w + 0.01; x += 0.32) add(x, y, Math.abs(x) < 8 && y < 2 ? 0.24 : 0.6);
  // And far behind whoever looks
  for (const y of [-15, -18, -22, -27, -33, -40, -48]) for (let x = -48; x <= 48; x += 6) add(x, y, 1);
  add(-48, LAND.y, 1);
  add(48, LAND.y, 1);
  return { spots, index: netOf(spots.flatMap(([x, y], i) => [x + Math.sin(i * 12.9) * 1e-6, y + Math.sin(i * 7.7) * 1e-6])) };
}

/** Ways up along the ridges, each from the foot towards the summit: lists of [x, y, z]. */
const up = (...which) => which.flatMap((k) => [...RIDGES[k].line].reverse().map(([x, y, z]) => [x, y, z]));
export const WAYS = [up(4, 2, 0), up(5, 3, 2, 0), up(6, 3, 2, 0), up(7, 2, 0), up(1, 0), up(8), up(10), up(9, 8)];
/** A point on such a way, u from 0 to 1, and where it leads. */
export function along(way, u) {
  const long = way.slice(1).map((b, i) => Math.hypot(b[0] - way[i][0], b[1] - way[i][1], b[2] - way[i][2]));
  let left = Math.min(1, Math.max(0, u)) * long.reduce((a, b) => a + b, 0);
  let i = 0;
  while (i < long.length - 1 && left > long[i]) left -= long[i++];
  const [a, b] = [way[i], way[i + 1]];
  const t = long[i] ? Math.min(1, left / long[i]) : 0;
  return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, z: a[2] + (b[2] - a[2]) * t, to: [b[0] - a[0], b[1] - a[1]] };
}
