// Sand and water. The sand is a field of heights that a finger pushes aside; the water is a second one that flows over it.
// Both are computed on the graphics card: the sand slumps where it is too steep, the water runs downhill with its own weight.
import * as THREE from "three";
import { GLSL, mirror, pass, renderer, scene, VERTEX, world } from "./stage.js";

export const LOW = { x: -12, z: -9 };
export const SIZE = { x: 24, z: 16 };
/** A phone gets coarser grains. */
const isSmall = Math.min(screen.width, screen.height) < 500;
const SAND = isSmall ? [1152, 768] : [1536, 1024];
const WATER = isSmall ? [480, 320] : [768, 512];
const CELL = SIZE.x / WATER[0];

/** Where the water ends when the sea is quiet. On both sides the land reaches far out, and the bay gets narrower and narrower. */
export const coastAt = (x) => -4.6 + 0.35 * Math.sin(x * 0.42 + 0.6);
/** How far from the middle the land begins at a place out there. */
export function narrowAt(z, side) {
  const out = Math.max(-4.6 - z, 0);
  const r = (out / 34) ** 0.909;
  const hill = (at, wide) => Math.exp(-(((out - at) / wide) ** 2));
  // Small coves everywhere, and on each side a headland that stands out into the water.
  const own = side > 0
    ? 4.6 * Math.sin(out * 0.047 + 0.5) + 2.6 * Math.sin(out * 0.125 + 2) - 11 * hill(92, 17) + 7 * hill(140, 24)
    : 5.2 * Math.sin(out * 0.034 + 2.6) + 2.2 * Math.sin(out * 0.15) - 9 * hill(52, 12) + 8 * hill(84, 17) - 12 * hill(205, 30);
  return 14 + (36 * r) / (1 + r) + own * Math.min(1, out / 22) * (1 + out * 0.004);
}
const inland = (x, z) => Math.max(z - coastAt(x), (Math.abs(x) - narrowAt(z, x)) * 0.9);
export const bedAt = (x, z) => Math.max(-2.5, 0.052 * inland(x, z)) + 0.028 * Math.sin(x * 0.5 + 1.3 * Math.sin(z * 0.35)) * Math.sin(z * 0.62 + 0.4);
const BED = `
float coastAt(float x){ return -4.6 + .35 * sin(x * .42 + .6); }
float hill(float o, float at, float wide){ float q = (o - at) / wide; return exp(-q * q); }
float narrowAt(float z, float side){ float o = max(-4.6 - z, 0.), r = pow(o / 34., .909); float own = side > 0. ? 4.6 * sin(o * .047 + .5) + 2.6 * sin(o * .125 + 2.) - 11. * hill(o, 92., 17.) + 7. * hill(o, 140., 24.) : 5.2 * sin(o * .034 + 2.6) + 2.2 * sin(o * .15) - 9. * hill(o, 52., 12.) + 8. * hill(o, 84., 17.) - 12. * hill(o, 205., 30.); return 14. + 36. * r / (1. + r) + own * min(1., o / 22.) * (1. + o * .004); }
float inland(vec2 p){ return max(p.y - coastAt(p.x), (abs(p.x) - narrowAt(p.y, p.x)) * .9); }
float bedAt(vec2 p){ return max(-2.5, .052 * inland(p)) + .028 * sin(p.x * .5 + 1.3 * sin(p.y * .35)) * sin(p.y * .62 + .4); }
const vec2 LOW = vec2(${LOW.x.toFixed(1)}, ${LOW.z.toFixed(1)}), SIZE = vec2(${SIZE.x.toFixed(1)}, ${SIZE.z.toFixed(1)});
uniform float level, crest; uniform vec3 bore;
/** The long low waves that come in from outside. */
float waveAt(vec2 p, float t){ float w = p.y * .62 - t * 1.25 + .5 * sin(p.x * .21 + t * .13) + .25 * sin(p.x * .57); return crest * (pow(.5 + .5 * sin(w), 7.) * 1.1 + pow(.5 + .5 * sin(w * .61 + 2.), 9.) * .8 - .12); }
/** The one large wave: where it is, how high, how steep. */
float boreAt(vec2 p){ float d = p.y + 1.6 * sin(p.x * .06 + .4) - bore.x; return bore.y * (d > 0. ? exp(-d * d * bore.z) : exp(-d * d * bore.z * .07)); }
`;

const field = (size, options = {}) => new THREE.WebGLRenderTarget(...size, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...options });
let sand = [field(SAND), field(SAND)];
let water = [field(WATER), field(WATER)];
let flow = [field(WATER, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), field(WATER, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter })];
const marks = field(SAND);
// The ground under the water: beach, sand and tower, once for each picture. All steps of the water read it from here.
const whole = { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, format: THREE.RedFormat, type: renderer.extensions.has("EXT_color_buffer_float") ? THREE.FloatType : THREE.HalfFloatType };
const floor = field(WATER, whole);
/** The beach alone. It never changes. */
const beach = field(WATER, whole);
/** Where the sand is not flat, in patches of a quarter of a metre: only there it can throw shadows on itself. */
const PATCHES = [SAND[0] / 16, SAND[1] / 16];
const patches = field(PATCHES, { format: THREE.RedFormat }), rough = field(PATCHES, { format: THREE.RedFormat });

export const sea = {
  level: { value: 0 },
  crest: { value: 0.09 },
  /** Up to where the hand holds the water, in z. */
  front: { value: -20 },
  /** What stands in the water and is not washed away: x, z, radius, 0 or 1. */
  tower: { value: new THREE.Vector4(0, 0, 1, 0) },
  /** A push: x, z and where to. */
  push: { value: new THREE.Vector4(0, 0, 0, 0) },
  erode: { value: 1 },
  /** How much more it foams than usual. */
  wild: { value: 0 },
  /** How high the sand is still wet from the last flood. */
  soaked: { value: 0 },
  bore: { value: new THREE.Vector3(-90, 0, 1.4) },
};
const shared = { sandMap: { value: null }, waterMap: { value: null }, flowMap: { value: null }, marks: { value: marks.texture }, floorMap: { value: floor.texture }, bedMap: { value: beach.texture }, patchMap: { value: patches.texture }, dt: { value: 0.005 }, noise: world.noise, time: world.time, ...sea };
const compute = (fragment, uniforms = shared) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VERTEX, fragmentShader: `varying vec2 uv_; uniform sampler2D sandMap, waterMap, flowMap, floorMap, bedMap, patchMap, marks, noise; uniform float dt, time, front, erode, wild; uniform vec4 tower, push; ${BED}
const vec2 E = 1. / vec2(${WATER.map((n) => n.toFixed(1)).join(", ")}); const vec2 G = 1. / vec2(${SAND.map((n) => n.toFixed(1)).join(", ")}); const float CELL = ${CELL.toFixed(6)};
float rand(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
${fragment}` });

const bedding = compute("void main(){ gl_FragColor = vec4(bedAt(LOW + uv_ * SIZE)); }");
const grounding = compute(`
void main(){ vec2 p = LOW + uv_ * SIZE; gl_FragColor = vec4(texture2D(bedMap, uv_).r + texture2D(sandMap, uv_).r + tower.w * 2. * smoothstep(tower.z + .05, tower.z - .12, length(p - tower.xy))); }`);
const patching = compute(`
void main(){ float most = 0.; for (int j = 0; j < 8; j++) for (int i = 0; i < 8; i++) most = max(most, abs(texture2D(sandMap, uv_ + (vec2(float(i), float(j)) * 2. - 7.) * G).r)); gl_FragColor = vec4(most); }`);
const spreading = compute(`
void main(){ float most = 0.; for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) most = max(most, texture2D(patchMap, uv_ + vec2(float(i), float(j)) * 16. * G).r); gl_FragColor = vec4(most); }`);
const flowing = compute(`
void main(){
  float d = texture2D(waterMap, uv_).r;
  // Nothing runs off dry sand.
  if (d <= 0.) { gl_FragColor = vec4(0.); return; }
  float b = texture2D(floorMap, uv_).r;
  vec4 f = texture2D(flowMap, uv_), next = vec4(0.);
  vec2 way[4]; way[0] = vec2(-E.x, 0.); way[1] = vec2(E.x, 0.); way[2] = vec2(0., -E.y); way[3] = vec2(0., E.y);
  for (int i = 0; i < 4; i++) {
    vec2 u = uv_ + way[i];
    if (u.x < 0. || u.x > 1. || u.y < 0. || u.y > 1.) continue;
    float dn = texture2D(waterMap, u).r, bn = texture2D(floorMap, u).r;
    float gap = b + d - bn - dn;
    float deep = clamp(max(b + d, bn + dn) - max(b, bn), 0., .9);
    next[i] = max(0., f[i] * exp(-dt * (.35 + .012 / max(d, .004))) + dt * 13. * deep * gap / CELL);
  }
  vec2 p = LOW + uv_ * SIZE; vec2 o = p - push.xy; float near = exp(-dot(o, o) * 1.1) * dt * d;
  next.x += max(-push.z, 0.) * near; next.y += max(push.z, 0.) * near; next.z += max(-push.w, 0.) * near; next.w += max(push.w, 0.) * near;
  float sum = (next.x + next.y + next.z + next.w) * dt / CELL;
  gl_FragColor = next * min(1., d / max(sum, 1e-5));
}`);
const settling = compute(`
void main(){
  vec4 w = texture2D(waterMap, uv_), f = texture2D(flowMap, uv_);
  float l = texture2D(flowMap, uv_ - vec2(E.x, 0.)).y * step(E.x, uv_.x), r = texture2D(flowMap, uv_ + vec2(E.x, 0.)).x * step(uv_.x, 1. - E.x);
  float t = texture2D(flowMap, uv_ - vec2(0., E.y)).w * step(E.y, uv_.y), b = texture2D(flowMap, uv_ + vec2(0., E.y)).z * step(uv_.y, 1. - E.y);
  float d = max(0., w.r + dt / CELL * (l + r + t + b - f.x - f.y - f.z - f.w));
  float mid = max((w.r + d) * .5, .012);
  vec2 v = clamp(vec2(l - f.x + f.y - r, t - f.z + f.w - b) * .5 / mid, -4., 4.);
  vec2 p = LOW + uv_ * SIZE;
  // Outside the sea does what it wants. At the edges and where the hand holds it, the water follows.
  float k = smoothstep(-7.4, -8.6, p.y) * 9.; k = max(k, smoothstep(9.6, 11.8, abs(p.x)) * 6.);
  k = max(k, smoothstep(front - 1.5, front - 4., p.y + (texture2D(noise, p * .02).r - .5) * 3.) * 2.);
  if (k > 0.) d = mix(d, max(0., level + waveAt(p, time) + boreAt(p) - texture2D(floorMap, uv_).r), 1. - exp(-dt * k));
  // The sand drinks.
  d = max(0., d - dt * .006 * step(d, .03) - dt * .0015);
  float gone = length(v) * smoothstep(.14, .015, d) * smoothstep(.001, .008, d);
  // The first water that comes over dry sand foams.
  gone = max(gone, smoothstep(.015, .09, (d - w.r) / dt) * smoothstep(.06, .015, d) * smoothstep(.001, .006, d));
  gl_FragColor = vec4(d, v, mix(w.a, gone, .3));
}`);
const lying = compute(`
void main(){
  vec4 s = texture2D(sandMap, uv_); vec4 w = texture2D(waterMap, uv_); vec4 m = texture2D(marks, uv_);
  vec2 p = LOW + uv_ * SIZE; float r = rand(gl_FragCoord.xy + fract(time) * 531.7);
  float h = s.r, wet = s.g, foam = s.b, turned = s.a;
  // Too steep a slope gives way, damp sand holds more. What one grain loses its neighbour gets.
  float cell = SIZE.x * G.x, run = 0., sum = 0.;
  for (int i = 0; i < 4; i++) {
    vec2 o = i == 0 ? vec2(G.x, 0.) : i == 1 ? vec2(-G.x, 0.) : i == 2 ? vec2(0., G.y) : vec2(0., -G.y);
    vec4 n = texture2D(sandMap, uv_ + o); float gap = n.r - h; sum += n.r;
    float hold = cell * (.58 + .35 * (wet + n.g));
    run += sign(gap) * max(abs(gap) - hold, 0.);
  }
  h += run * .2;
  // The finger: out of the furrow, onto the rim, in lumps.
  float lump = m.r + m.g > 0. || w.r > .002 ? texture2D(noise, p * .9).r * .7 + texture2D(noise, p * 3.1).a * .6 : 0.;
  if (m.r > 0.) { h = min(h, -m.r + (lump - .6) * .012); turned = max(turned, smoothstep(0., .03, m.r)); }
  // Hardly any of it falls into a furrow that is already there.
  h += m.g * (.62 + .62 * lump) * (1. - smoothstep(.045, .10, h)) * (1. - smoothstep(0., .012, m.r)) * mix(.12, 1., smoothstep(-.022, -.004, h));
  turned = max(turned, smoothstep(.012, .05, m.g) * .65 * lump);
  // Water smooths, softens and carries away.
  float d = w.r, fast = length(w.yz), under = smoothstep(.003, .03, d);
  float wash = under * dt * erode * (.35 + 2.1 * min(fast, 1.6));
  h += (sum * .25 - h) * min(.8, wash * 3.); h *= 1. - min(.5, wash * 1.05);
  turned *= 1. - min(1., wash * 2.);
  wet = max(wet, smoothstep(.0008, .006, d));
  float base = 1. - smoothstep(.015, .20, texture2D(bedMap, uv_).r + .055);
  float dry = step(r, .08) / .08;
  if (d < .002) { wet += (max(base, turned * .45) - wet) * dt * .085 * dry; turned -= dt * .012 * dry * step(.0, turned); }
  // Foam is born where the water is shallow and quick, swims with it and is left behind on the sand.
  vec2 back = uv_ - w.yz * dt / SIZE;
  if (d > .002) foam = texture2D(sandMap, back).b;
  float seaward = smoothstep(-8.8, -6.8, p.y);
  // The first edge of the water carries a white line, and where it runs over a rim it breaks.
  float relief = d < .002 || d > .14 ? 0. : abs(h - .25 * (texture2D(sandMap, uv_ + vec2(5., 0.) * G).r + texture2D(sandMap, uv_ - vec2(5., 0.) * G).r + texture2D(sandMap, uv_ + vec2(0., 5.) * G).r + texture2D(sandMap, uv_ - vec2(0., 5.) * G).r));
  foam += dt * seaward * (smoothstep(.05, .22, w.z) * smoothstep(.003, .010, d) * smoothstep(.055, .018, d) * max(lump - .25, 0.) * 5. + smoothstep(.10, .40, fast) * smoothstep(.002, .01, d) * 34. * relief * smoothstep(.14, .03, d));
  foam += dt * (w.a * (w.z > -.03 ? 4.4 : .75) * (1. + wild) + wild * (1.2 * smoothstep(.12, .7, fast) + tower.w * 2.6 * exp(-max(length(p - tower.xy) - tower.z, 0.) * 1.1)) * under) * seaward * smoothstep(.25, .8, w.a + lump * .3 + wild * .3);
  foam *= exp(-dt * (d > .002 ? .52 + 3.6 * smoothstep(.08, .28, d) * (1. - wild) : .95)); foam = clamp(foam, 0., .86);
  gl_FragColor = vec4(clamp(h, -.3, .3), clamp(wet, 0., 1.), foam, clamp(turned, 0., 1.));
}`);

// Marks: each is a capsule from a to b. All that come in one step are drawn at once, the deepest wins.
const MOST = 1500;
const line = new THREE.InstancedBufferGeometry();
line.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
line.setIndex([0, 1, 2, 0, 2, 3]);
const ends = new THREE.InstancedBufferAttribute(new Float32Array(MOST * 4), 4);
const kinds = new THREE.InstancedBufferAttribute(new Float32Array(MOST * 4), 4);
line.setAttribute("ends", ends);
line.setAttribute("kind", kinds);
line.instanceCount = 0;
const marking = new THREE.Mesh(line, new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  blending: THREE.CustomBlending,
  blendEquation: THREE.MaxEquation,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneFactor,
  uniforms: { noise: world.noise },
  vertexShader: `attribute vec4 ends, kind; varying vec2 p; varying vec4 e, k; ${BED}
void main(){ e = ends; k = kind; vec2 a = ends.xy, b = ends.zw; vec2 mid = (a + b) * .5, half_ = abs(a - b) * .5 + kind.x * 2.6; p = mid + position.xy * half_; gl_Position = vec4((p - LOW) / SIZE * 2. - 1., 0., 1.); }`,
  // kind: radius, depth, rim, how rough the edge is
  fragmentShader: `varying vec2 p; varying vec4 e, k; uniform sampler2D noise;
void main(){ vec2 a = e.xy, b = e.zw - a, o = p - a; float t = clamp(dot(o, b) / max(dot(b, b), 1e-6), 0., 1.); float q = length(o - b * t) / k.x;
  q += (texture2D(noise, p * 1.7).r - .5) * .42 * k.w;
  float cut = k.y * (1. - pow(min(q, 1.), 2.4));
  float l = length(b), raw = dot(o, b) / max(l, 1e-4);
  // The sand goes to the sides. One piece of the line joins the next without a lump.
  float side = l < .012 ? 1. : smoothstep(-.016, 0., raw) * smoothstep(l + .016, l, raw);
  float rim = k.z * exp(-pow((q - 1.38) / .36, 2.)) * side;
  gl_FragColor = vec4(q < 1. ? max(cut, 0.0001) : 0., rim, 0., 1.); }`,
}));
marking.frustumCulled = false;
const marker = new THREE.Scene();
marker.add(marking);
const nowhere = new THREE.Camera();
const waiting = [];
/** A finger goes from a to b. radius and depth in metres; rim: how much sand it throws up at its sides. */
export function mark(ax, az, bx, bz, { radius = 0.1, depth = 0.06, rim = 0.045, rough = 1 } = {}) {
  waiting.push([ax, az, bx, bz, radius, depth, rim, rough]);
}

function swap(material, pair, name) {
  pass(material, pair[1]);
  pair.reverse();
  shared[name].value = pair[0].texture;
}
for (const one of [...sand, ...water, ...flow, marks]) {
  renderer.setRenderTarget(one);
  renderer.clear();
}
shared.sandMap.value = sand[0].texture;
shared.waterMap.value = water[0].texture;
shared.flowMap.value = flow[0].texture;

pass(bedding, beach);

const LONGEST = isSmall ? 0.0068 : 0.0043;
let owed = 0;
/** isSlow: a machine that does not keep up moves the water every second picture. */
export function flowOn(passed, isSlow) {
  owed += passed;
  if (owed <= 0 || (isSlow && owed < 0.028)) return;
  const dt = Math.min(owed, 0.05);
  owed = 0;
  renderer.setRenderTarget(marks);
  renderer.clear();
  if (waiting.length) {
    const now = waiting.splice(0, MOST);
    now.forEach((m, i) => (ends.setXYZW(i, m[0], m[1], m[2], m[3]), kinds.setXYZW(i, m[4], m[5], m[6], m[7])));
    ends.needsUpdate = kinds.needsUpdate = true;
    line.instanceCount = now.length;
    renderer.render(marker, nowhere);
  }
  const times = Math.min(9, Math.ceil(dt / LONGEST));
  shared.dt.value = Math.min(LONGEST, dt / times);
  pass(grounding, floor);
  for (let i = 0; i < times; i++) {
    swap(flowing, flow, "flowMap");
    swap(settling, water, "waterMap");
  }
  shared.dt.value = dt;
  swap(lying, sand, "sandMap");
  pass(patching, patches);
  pass(spreading, rough);
}

// ---------------------------------------------------------------------------------------------------------------- the picture
export const look = {
  ...world,
  ...sea,
  sandMap: shared.sandMap,
  waterMap: shared.waterMap,
  roughMap: { value: rough.texture },
  mirrorMap: { value: mirror.texture },
  screen: { value: new THREE.Vector2(1, 1) },
  /** Dark round places under things: x, z, radius, how dark. */
  under: { value: Array.from({ length: 10 }, () => new THREE.Vector4(0, 0, 1, 0)) },
};
const FACE = `
varying vec3 at, lies; varying vec2 uv_;
uniform sampler2D sandMap, waterMap, mirrorMap, roughMap; uniform vec2 screen; uniform vec4 under[10], tower; uniform float soaked;
${GLSL}
${BED}
vec2 uvOf(vec2 p){ return (p - LOW) / SIZE; }
float inside(vec2 u){ vec2 e = min(u, 1. - u) * SIZE; return smoothstep(0., .5, e.y) * smoothstep(0., 2.2, e.x); }
const vec2 G = 1. / vec2(${SAND.map((n) => n.toFixed(1)).join(", ")});
const vec2 E = 1. / vec2(${WATER.map((n) => n.toFixed(1)).join(", ")});
float H(vec2 u){ return texture2D(sandMap, u).r; }
/** The colour of the sand at a place with all the light on it. wetness and film come back for the shine. */
vec3 sandAt(vec2 p, float bed, vec2 slope, float in_, vec3 to, float px, float drown, out vec3 n, out float wet, out float film){
  vec2 u = uvOf(p); vec4 s = texture2D(sandMap, u) * in_;
  float rest = 1. - smoothstep(.015, .20, bed + .055); rest = max(rest, .64 * (1. - smoothstep(-.02, .12, bed - soaked)));
  wet = in_ > 0. ? mix(rest, s.g, in_) : rest;
  // Whether there is a furrow or a heap anywhere near.
  bool isRough = in_ > 0. && texture2D(roughMap, u).r > .0008;
  vec2 cell = SIZE * G;
  if (isRough) slope += in_ * vec2(H(u + vec2(G.x, 0.)) - H(u - vec2(G.x, 0.)), H(u + vec2(0., G.y)) - H(u - vec2(0., G.y))) / (2. * cell);
  // Wind has combed the dry part, and nothing is quite flat.
  float near = 1. / (1. + px * 60.);
  vec4 big = texture2D(noise, p * .11), mid_ = texture2D(noise, p * .83), fine = texture2D(noise, p * 3.7);
  float dry = 1. - smoothstep(.05, .6, wet);
  float calm = 1. - clamp(s.a * 2. + abs(s.r) * 22., 0., 1.);
  slope += vec2(.05, .20) * cos((p.y + p.x * .22 + (big.r - .5) * 1.7 + (mid_.r - .5) * .16) * 15.) * dry * calm * smoothstep(.25, .75, big.a) * near;
  slope += (vec2(mid_.r, mid_.a) - .5) * (.20 + .35 * s.a) + (vec2(fine.r, fine.a) - .5) * (.34 + .9 * s.a) * near;
  vec4 g1 = texture2D(noise, p * 1.31), g2 = texture2D(noise, p * 2.7 + .37);
  slope += (vec2(g1.g, g2.g) - .5) * mix(.75, .30, wet) * near;
  n = normalize(vec3(-slope.x, 1., -slope.y));
  vec3 dryC = mix(vec3(.47,.315,.180), vec3(.56,.395,.24), big.r * .7 + mid_.a * .3);
  dryC *= .84 + .32 * g1.g; dryC = mix(dryC, vec3(.20,.13,.09), step(.955, g2.g) * near * .6); dryC = mix(dryC, vec3(.92,.84,.72), step(.97, g1.g) * near * .5);
  vec3 wetC = pow(dryC, vec3(1.42)) * vec3(.40,.38,.38);
  float dark = clamp(wet * .95 + s.a * .42 * (1. - wet), 0., 1.);
  vec3 c = mix(dryC, wetC, dark);
  vec3 q = vec3(p.x, bed + s.r, p.y);
  // The low sun: every rim throws its own shadow.
  float lit = 1.; vec2 way = sunDir.xz / max(length(sunDir.xz), .001); float climb = sunDir.y / max(length(sunDir.xz), .001);
  if (isRough && night < .99) {
    float t = .014 + .008 * rand(gl_FragCoord.xy + time);
    for (int i = 0; i < 13; i++) { float over = H(uvOf(p + way * t)) * in_ - s.r - climb * t + dot(way, vec2(0., .052)) * t; lit = min(lit, 1. - smoothstep(-.002, .004 + t * .035, over)); t *= 1.31; }
  }
  lit *= sunOn(q);
  float nl = max(dot(n, sunDir), 0.);
  float open = 1.; if (isRough) { float around = (H(u + vec2(6., 0.) * G) + H(u - vec2(6., 0.) * G) + H(u + vec2(0., 6.) * G) + H(u - vec2(0., 6.) * G)) * .25; open = clamp(1. - (around - s.r) * 11., .32, 1.25); }
  float covered = 1.; for (int i = 0; i < 10; i++) { float o = length(p - under[i].xy) / under[i].z; covered *= 1. - under[i].w * smoothstep(1., .15, o); }
  vec3 light = sunCol * lit * pow(nl, .82) * 1.0 + softLight(q, n) * open * covered;
  light += sunCol * vec3(.10,.055,.03) * (1. - lit) * open; // light that wanders through the sand
  vec3 out_ = c * light;
  // Single grains catch the sun.
  float size = exp2(ceil(log2(max(px * .8, .003)))); vec2 id = floor(p / size); float r1 = rand(id), r2 = rand(id + 71.3);
  vec3 h = normalize(to + sunDir); vec3 gn = normalize(n + (vec3(r1, .5, r2) - .5) * 1.5);
  float spark = pow(max(dot(gn, h), 0.), 900.) * step(.72, rand(id + 13.1)) * (1. - drown) * in_;
  out_ += (sunCol * lit * 5. + vec3(.05,.5,.45) * pool.w * step(length(p - pool.xy), pool.z * 2.2) * 2.) * spark * mix(1., .4, wet);
  film = smoothstep(.72, 1., wet) * (1. - clamp(s.a * 1.6, 0., .9));
  return out_;
}
void main(){
  vec2 p = at.xz; vec2 u = uvOf(p);
  #ifndef OUTER
  // The net is coarse. From where it lies the look goes on to where the sand really is.
  if (tower.w <= 0. && min(u.x, u.y) > 0. && max(u.x, u.y) < 1.) {
    vec3 ray = normalize(eye - at); vec2 lean = ray.xz / max(ray.y, .2);
    for (int i = 0; i < 2; i++) { u = uvOf(p); p = at.xz + lean * clamp((lies.x + dot(lies.yz, p - at.xz) + H(u) + texture2D(waterMap, u).r - at.y) * inside(u), -.12, .12); }
    u = uvOf(p);
  }
  #endif
  float in_ = u.x > 0. && u.x < 1. && u.y > 0. && u.y < 1. ? inside(u) : 0.;
  #ifdef OUTER
  if (boxed > .995) discard;
  #endif
  vec3 to = eye - at; float far = length(to); to /= far;
  float px = far * screen.y / max(to.y, .12);
  #ifdef OUTER
  float bed = bedAt(p); vec2 slope = vec2(bedAt(p + vec2(.2, 0.)), bedAt(p + vec2(0., .2))) / .2 - bed / .2;
  #else
  float bed = lies.x + dot(lies.yz, p - at.xz); vec2 slope = lies.yz;
  #endif
  vec4 w = in_ > 0. ? texture2D(waterMap, u) : vec4(0.);
  float out_ = in_ >= 1. ? 0. : max(level + waveAt(p, time) * smoothstep(60., 10., length(p)) + boreAt(p) - bed, 0.);
  float d = mix(out_, w.r, in_); vec2 v = w.yz * in_;
  float under_ = smoothstep(.0015, .016, d);
  // The skin of the water.
  float k = 1. / (1. + px * 10.);
  vec2 wn = vec2(0.);
  if (d > .001) {
    vec2 a = p * vec2(.055,.10) + time * vec2(.012, .028), b = p * vec2(.17,.31) + time * vec2(-.02, .045), c = p * vec2(.61, .93) + vec2(time * .06, time * .07);
    float open_ = smoothstep(.0, .5, d);
    wn = (texture2D(noise, a).ra - .5) * .42 * open_ + (texture2D(noise, b).ar - .5) * (.12 + .30 * open_) + (texture2D(noise, c).ra - .5) * (.10 + .10 * open_) * k;
    wn += v * .02;
    if (in_ > 0.) { vec2 o = E * 1.0; vec2 q = vec2(
      H(u + vec2(o.x, 0.)) + texture2D(waterMap, u + vec2(o.x, 0.)).r - H(u - vec2(o.x, 0.)) - texture2D(waterMap, u - vec2(o.x, 0.)).r,
      H(u + vec2(0., o.y)) + texture2D(waterMap, u + vec2(0., o.y)).r - H(u - vec2(0., o.y)) - texture2D(waterMap, u - vec2(0., o.y)).r) / (2. * o * SIZE) + slope;
      wn += q * 1.7 * in_ * smoothstep(-8.6, -6.6, p.y); }
    if (bore.y > .01) wn.y += (1. - in_) * (boreAt(p + vec2(0., .2)) - boreAt(p - vec2(0., .2))) * 2.;
    wn *= mix(1., .35, smoothstep(30., 220., far));
  }
  vec3 n; float wet, film;
  vec2 bent = p - wn * min(d, .5) * .7;
  vec3 gone = exp(-d * vec3(4.4, 1.05, .95) * (1. + .5 / max(to.y, .3)));
  bent = mix(p, bent, under_);
  vec3 c = vec3(0.); n = vec3(0., 1., 0.); wet = film = 0.;
  // Nobody sees the ground where the water is deep.
  if (gone.z > .012) c = sandAt(bent, bed + dot(slope, bent - p), slope, in_, to, px, under_, n, wet, film);
  vec3 skin = normalize(vec3(-wn.x, 1., -wn.y));
  vec3 shine = normalize(mix(mix(n, vec3(0.,1.,0.), film * .86), skin, under_));
  float lit = sunOn(at);
  if (d > .001) {
    // Light bundles on the ground, and the deeper the greener.
    float web = texture2D(noise, p * .13 + wn * .12 + time * vec2(.012, .008)).b * texture2D(noise, p * .11 - time * vec2(.010, .007) + .3).b;
    c *= mix(1., .80 + 1.1 * pow(1. - web, 4.) * lit * (1. - night), under_ * exp(-d * 1.2) * smoothstep(.01, .10, d));
    vec3 body = vec3(.012,.155,.150) * (zenith * .9 + horizon * .55 + sunCol * .13 * lit + TEAL * pool.w * .5 * exp(-max(length(p - pool.xy) - pool.z, 0.) * .5));
    body += night * vec3(.001,.014,.022) + boxed * (TEAL * .050 + vec3(.0,.012,.02));
    float crestLight = max(dot(normalize(vec3(-sunDir.x, 0., -sunDir.z)), vec3(skin.x, 0., skin.z)), 0.);
    body += vec3(.03,.42,.34) * sunCol * crestLight * .55 * smoothstep(.05, .4, d);
    c = mix(c, c * gone + body * (1. - gone), under_);
  }
  // The shine: the sky, the things that stand there, and the sun itself.
  float glossy = max(film * .92, under_);
  if (glossy > .01) {
    float edge = .025 + .975 * pow(max(1. - max(dot(shine, to), 0.), 0.), 5.);
    edge = mix(edge * .8, edge, under_);
    vec3 r = reflect(-to, shine); r.y = abs(r.y) + .01; r = normalize(r);
    vec3 back = skyAt(r); if (far < 130.) back = mix(back, skyFull(r), .4);
    vec2 suv = gl_FragCoord.xy * screen + vec2(shine.x, -shine.z) * vec2(.16, .22); vec4 m = texture2D(mirrorMap, vec2(1. - suv.x, suv.y));
    float hit = clamp(m.a, 0., 1.);
    back = back * (1. - hit) + m.rgb;
    back = min(back, vec3(24.));
    c = mix(c, c * (1. - edge) + back * edge, glossy);
    vec3 h = normalize(to + sunDir); float nh = max(dot(shine, h), 0.);
    float sharp = mix(1800., 260., clamp(px * 14., 0., 1.));
    c += sunCol * lit * glossy * (pow(nh, sharp) * 7. + pow(nh, 60.) * .10) * (.25 + 3. * edge) * (1. - night * .3);
    // Lamp and beams lie on the water as long broken paths.
    vec3 v2 = lampAt - at; float l = length(v2); v2 /= l; vec3 h2 = normalize(to + v2);
    c += GOLD * lamp * glossy * pow(max(dot(shine, h2), 0.), 240.) * 4.5 / (1. + l * .05);
  }
  // Foam: a net of bubbles that swims with the water, drawn twice and faded over so that it never tears.
  float f = in_ > 0. ? texture2D(sandMap, u).b * in_ : 0.;
  f += (1. - in_) * smoothstep(.30, .0, d) * smoothstep(.0, .02, d) * .55 * smoothstep(120., 20., far);
  if (p.y < -6.) { float top = smoothstep(.02, .10, waveAt(p, time)) * smoothstep(.55, .85, texture2D(noise, p * vec2(.13, .5) + time * .01).r + .12) * smoothstep(-6., -9., p.y); f += top * .45 * step(.05, d); }
  if (bore.y > .1) { float roll = boreAt(p); f += (1. - in_ * .5) * smoothstep(.62, .95, roll / max(bore.y, .01)) * smoothstep(.1, .5, bore.y) * (.5 + .8 * texture2D(noise, p * vec2(.09, .3)).r); }
  if (f > .01) {
    float t1 = fract(time * .5), t2 = fract(time * .5 + .5);
    vec2 curl = (texture2D(noise, p * .16).ra - .5) * .9;
    vec2 o1 = p + curl - v * t1 * .8, o2 = p + curl - v * t2 * .8 + 3.3;
    vec2 b1 = vec2(texture2D(noise, o1 * .17).b, texture2D(noise, o1 * .56).b), b2 = vec2(texture2D(noise, o2 * .17).b, texture2D(noise, o2 * .56).b);
    vec2 cells = mix(b1, b2, abs(t1 * 2. - 1.)); float fizz = texture2D(noise, p * 2.6 - v * t1 * .4).b;
    float thick = f * (.72 + .7 * texture2D(noise, p * .33 - v * t1 * .3).a);
    float web = cells.x * .55 + cells.y * .33 + fizz * .22;
    float a = smoothstep(web - .02, web + .20, thick * .95 - .05) * smoothstep(.02, .16, f);
    float puff = clamp((thick - web) * 1.6, 0., 1.);
    vec3 fn = normalize(vec3((fizz - .5) * .8 + curl.x * .5 + (cells.y - .5) * .5, 1., (texture2D(noise, p * 2.6 + .4).b - .5) * .8 + curl.y * .5) + vec3(n.x, 0., n.z) * .5);
    vec3 white = mix(vec3(.62,.70,.68), vec3(.90,.90,.87), puff) * (sunCol * lit * (.10 + .74 * max(dot(fn, sunDir), 0.)) + softLight(at, fn) * 1.05);
    c = mix(c * (1. - .35 * smoothstep(web - .25, web, thick * .95 - .05) * (1. - under_ * .5)), white, a * mix(.62, .96, puff));
    // Its small shadow on the sand makes it thick.
  }
  c = haze(c, at);
  gl_FragColor = vec4(c, 1.);
}`;
const LIFT = `
varying vec3 at, lies; varying vec2 uv_; uniform sampler2D sandMap, waterMap, noise; uniform float time;
${BED}
void main(){
  vec2 p = position.xz; vec2 u = (p - LOW) / SIZE; float b = bedAt(p), y;
  #ifdef OUTER
  float s = inland(p); float wide = smoothstep(14., 24., abs(p.x));
  b += wide * (smoothstep(4., 60., s) * (5. + 13. * texture2D(noise, p * .0023).r) * (.35 + texture2D(noise, p * .007 + .2).a) + smoothstep(25., 210., s) * (30. + 90. * pow(texture2D(noise, p * .00105 + .13).r, 1.6)) + smoothstep(2.5, 9., s) * 1.5 * texture2D(noise, p * .03).r);
  y = max(b, level + waveAt(p, time) * smoothstep(60., 10., length(p)) + boreAt(p));
  #else
  vec2 e = min(u, 1. - u) * SIZE; float in_ = smoothstep(0., .5, e.y) * smoothstep(0., 2.2, e.x);
  float d = mix(max(level + waveAt(p, time) + boreAt(p) - b, 0.), texture2D(waterMap, u).r, in_);
  y = b + texture2D(sandMap, u).r * in_ + d;
  lies = vec3(b, vec2(bedAt(p + vec2(.1, 0.)), bedAt(p + vec2(0., .1))) / .1 - b / .1);
  #endif
  at = vec3(p.x, y, p.y); uv_ = u; gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.);
}`;
const face = (defines = {}) => new THREE.ShaderMaterial({ defines, uniforms: look, vertexShader: LIFT, fragmentShader: FACE });

const net = new THREE.PlaneGeometry(SIZE.x, SIZE.z, isSmall ? 360 : 560, isSmall ? 240 : 384).rotateX(-Math.PI / 2).translate(LOW.x + SIZE.x / 2, 0, LOW.z + SIZE.z / 2);
const inner = new THREE.Mesh(net, face());
/** Only every few points of the net are used. Small triangles cost the most of all, and the picture finds the furrows by itself. */
const nets = new Map([[1, net.index]]);
export function weave(step) {
  if (!nets.has(step)) {
    const { widthSegments: w, heightSegments: h } = net.parameters;
    const list = [];
    for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
      const [a, b] = [y * (w + 1) + x, (y + step) * (w + 1) + x];
      list.push(a, b, a + step, b, b + step, a + step);
    }
    nets.set(step, new THREE.BufferAttribute(new Uint32Array(list), 1));
  }
  if (net.index !== nets.get(step)) net.setIndex(nets.get(step));
}
inner.frustumCulled = false;
scene.add(inner);
export const outer = (() => {
  const steps = (from, to, first, grow) => {
    const all = [from];
    for (let x = from, s = first; Math.abs(x) < Math.abs(to); s *= grow) all.push((x += Math.sign(to - from) * s));
    return all;
  };
  const xs = [...steps(LOW.x, -520, 0.6, 1.07).reverse(), ...Array.from({ length: 39 }, (_, i) => LOW.x + ((i + 1) * SIZE.x) / 40), ...steps(LOW.x + SIZE.x, 520, 0.6, 1.07)];
  const zs = [...steps(LOW.z, -640, 0.4, 1.055).reverse(), ...Array.from({ length: 27 }, (_, i) => LOW.z + ((i + 1) * SIZE.z) / 28), ...steps(LOW.z + SIZE.z, 90, 0.6, 1.12)];
  const position = [];
  for (const z of zs) for (const x of xs) position.push(x, 0, z);
  const index = [];
  const isIn = (x, z) => x > LOW.x && x < LOW.x + SIZE.x && z > LOW.z && z < LOW.z + SIZE.z;
  for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < xs.length - 1; i++) {
    if (isIn((xs[i] + xs[i + 1]) / 2, (zs[j] + zs[j + 1]) / 2)) continue;
    const a = j * xs.length + i;
    index.push(a, a + xs.length, a + 1, a + 1, a + xs.length, a + xs.length + 1);
  }
  const shape = new THREE.BufferGeometry();
  shape.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  shape.setIndex(index);
  const mesh = new THREE.Mesh(shape, face({ OUTER: 1 }));
  mesh.frustumCulled = false;
  scene.add(mesh);
  return mesh;
})();
