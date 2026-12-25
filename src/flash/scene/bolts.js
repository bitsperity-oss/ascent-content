// Every light that travels in this film is drawn here, by one routine: the leader that feels its way out of a cloud, the flash that runs back,
// and every payment. A way has a beginning and an end. Out goes a faint front from the beginning, back comes the bright one from the end.
import * as THREE from "three";
import { clamp } from "../../../shared/together/film.js";
import { dice } from "./dice.js";
import { crinkle, Growth } from "./growth.js";
import { BASE } from "./sky.js";
import { world } from "./world.js";

const WAYS = 1024;
/** Two pictures per way. First: out (metres), back (metres), faint, bright. Second: turned round or not, length, tail (metres), warmth. */
const told = new Float32Array(WAYS * 2 * 4);
const telling = new THREE.DataTexture(told, WAYS, 2, THREE.RGBAFormat, THREE.FloatType);
telling.needsUpdate = true;

export const boltLook = {
  time: world.time,
  telling: { value: telling },
  shape: { value: new THREE.Vector2(1280, 800) },
  depth: { value: null },
  isMirror: { value: 0 },
  thin: { value: 1 },
  near: { value: 1 },
};
const material = new THREE.ShaderMaterial({
  uniforms: boltLook,
  transparent: true,
  depthTest: false,
  depthWrite: false,
  side: THREE.DoubleSide,
  blending: THREE.CustomBlending,
  blendEquation: THREE.MaxEquation,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneFactor,
  vertexShader: `
in vec3 a, b; in vec4 along; in vec4 kind; // along: out at a, out at b, back at a, back at b. kind: way, strength, luck, is it the main channel
uniform sampler2D telling; uniform vec2 shape; uniform float thin, near, time;
out vec2 at; out float long_, wide, side_; flat out vec2 lit; out float deep; flat out float warm;
float outs(float s, float front, float tail){
  if (s > front) return 0.;
  float d = front - s;
  return .20 + 1.5 * exp(-d / (tail * .10)) + .30 * exp(-d / (tail * .8));
}
float backs(float s, float front, float tail){
  if (s > front) return 0.;
  float d = front - s;
  return .30 + .9 * exp(-d / (tail * .22)) + .55 * exp(-d / tail);
}
void main(){
  int way = int(kind.x + .5);
  vec4 one = texelFetch(telling, ivec2(way, 0), 0), two = texelFetch(telling, ivec2(way, 1), 0);
  vec4 s = two.x > .5 ? along.zwxy : along;
  float faint = max(outs(s.x, one.x, two.z), outs(s.y, one.x, two.z)) * one.z * (.35 + .65 * max(kind.w, kind.y));
  float bright = max(backs(s.z, one.y, two.z), backs(s.w, one.y, two.z)) * one.w * kind.y;
  lit = vec2(faint, bright);
  warm = two.w;
  vec4 A = projectionMatrix * viewMatrix * vec4(a, 1.), B = projectionMatrix * viewMatrix * vec4(b, 1.);
  if (faint + bright < .004 || A.w < 1. || B.w < 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
  vec2 p = A.xy / A.w * shape * .5, q = B.xy / B.w * shape * .5;
  float w = mix(A.w, B.w, .5);
  // Thickness follows the distance, but a flash is never thinner than what a lens makes of it.
  wide = thin * clamp(near * shape.y / w * (.20 + 1.05 * kind.y) * (.55 + min(bright, 1.6) * .75) / thin, .85, 3.4);
  float reach = wide * 3. + min(bright, 3.) * shape.y * .028 + faint * 3. * thin;
  vec2 d = q - p; float l = max(length(d), .001); d /= l;
  vec2 n = vec2(-d.y, d.x);
  float u = position.x, v = position.y;
  vec2 to = mix(p, q, u) + d * (u * 2. - 1.) * reach + n * v * reach;
  at = vec2(u * l + (u * 2. - 1.) * reach, v * reach);
  long_ = l;
  float W = mix(A.w, B.w, u);
  deep = mix(A.z / A.w, B.z / B.w, u) * .5 + .5;
  side_ = mix(a.y, b.y, u);
  gl_Position = vec4(to / (shape * .5) * W, mix(A.z, B.z, u), W);
}`,
  fragmentShader: `
in vec2 at; in float long_, wide, side_, deep; flat in vec2 lit; flat in float warm;
uniform sampler2D depth; uniform vec2 shape; uniform float isMirror;
out vec4 to;
void main(){
  float x = at.x - clamp(at.x, 0., long_), r = length(vec2(x, at.y)) / wide;
  float seen = 1.;
  if (isMirror < .5) { float z = texture(depth, gl_FragCoord.xy / shape).r; seen = smoothstep(-.00035, .00005, z - deep); }
  // In the cloud the channel itself is veiled, and only its light comes out.
  seen *= 1. - .985 * smoothstep(${BASE - 130}., ${BASE + 90}., side_);
  float core = exp(-r * r * 1.6), skin = exp(-r * 1.15), air = 1. / (1. + r * r * .55) * smoothstep(1., .0, length(vec2(x, at.y)) / (wide * 3. + min(lit.y, 3.) * shape.y * .028 + lit.x * 3.));
  vec3 cold = mix(vec3(.50, .42, 1.), vec3(1., .72, .36), warm);
  vec3 c = lit.x * (mix(cold, vec3(1.), .45) * core * 1.1 + cold * skin * .35);
  float e = lit.y;
  // The brighter it is, the whiter. A small one keeps its colour.
  vec3 tint = mix(vec3(.58, .44, 1.), vec3(1., .62, .24), warm);
  c += e * (mix(tint * 1.1, vec3(1., .97, 1.), smoothstep(.25, .95, e)) * core * mix(4., 6.5, smoothstep(.3, 1., e)) + tint * (skin * 1.5 + air * .13));
  to = vec4(c * seen, 0.);
}`,
  glslVersion: THREE.GLSL3,
});

const quad = () => {
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0]), 3));
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  return geometry;
};

/** A bundle of ways that lies in one mesh. */
class Bundle {
  constructor(most) {
    this.most = most;
    this.count = 0;
    this.geometry = quad();
    for (const [name, size] of [["a", 3], ["b", 3], ["along", 4], ["kind", 4]]) {
      this[name] = new Float32Array(most * size);
      this.geometry.setAttribute(name, new THREE.InstancedBufferAttribute(this[name], size).setUsage(THREE.DynamicDrawUsage));
    }
    this.geometry.instanceCount = 0;
    this.mesh = new THREE.Mesh(this.geometry, material);
    this.mesh.frustumCulled = false;
  }
  put(a, b, along, way, strong, luck, isMain) {
    const n = this.count;
    if (n >= this.most) return -1;
    this.a.set([a.x, a.y, a.z], n * 3);
    this.b.set([b.x, b.y, b.z], n * 3);
    this.along.set(along, n * 4);
    this.kind.set([way, strong, luck, isMain], n * 4);
    this.count++;
    return n;
  }
  sent(names = ["a", "b", "along", "kind"]) {
    for (const name of names) this.geometry.attributes[name].needsUpdate = true;
    this.geometry.instanceCount = this.count;
  }
}

/** Tells one way how far its light is. */
export function tell(way, { out = 0, back = 0, faint = 0, bright = 0, isTurned = 0, long = 1, tail = 200, warm = 0 }) {
  told.set([out, back, faint, bright], way * 4);
  told.set([isTurned, long, tail, warm], (WAYS + way) * 4);
  telling.needsUpdate = true;
}

/** The strength of the side branches: thicker where more hangs on them. */
function measure(growth, end = growth.nearest) {
  const { sites } = growth;
  const main = growth.chain(end);
  const isMain = new Uint8Array(sites.length);
  for (const i of main) isMain[i] = 1;
  const back = new Float32Array(sites.length);
  const out = new Float32Array(sites.length);
  const carries = new Float32Array(sites.length).fill(1);
  for (let i = sites.length - 1; i > 0; i--) carries[sites[i].parent] += carries[i];
  const step = (i) => Math.hypot(sites[i].x - sites[sites[i].parent].x, sites[i].y - sites[sites[i].parent].y, sites[i].z - sites[sites[i].parent].z);
  for (let n = 1; n < main.length; n++) back[main[n]] = back[main[n - 1]] + step(main[n - 1]);
  for (let i = 1; i < sites.length; i++) {
    out[i] = out[sites[i].parent] + step(i);
    if (!isMain[i]) back[i] = back[sites[i].parent] + step(i);
  }
  const most = Math.max(1, ...sites.map((s, i) => (!isMain[i] && s.parent >= 0 && isMain[s.parent] ? carries[i] : 0)));
  const strong = (i) => (isMain[i] ? 1 : 0.05 + 0.38 * clamp(carries[i] / most) ** 0.55);
  return { main, isMain, back, out, strong, long: back[0] };
}

/** A flash that grows while one looks: out of the cloud towards the hand. It lies in way 0 or 1. */
export class Leader {
  constructor(way, most = 1500) {
    this.way = way;
    this.fine = 4;
    this.bundle = new Bundle(most * this.fine);
    this.mesh = this.bundle.mesh;
    this.state = { out: 0, back: 0, faint: 0, bright: 0, long: 1, tail: 260 };
  }
  begin(set) {
    this.growth = new Growth(set);
    this.random = dice((set.seed ?? 1) + 99);
    this.bundle.count = 0;
    this.drawn = 1;
    this.length = 0;
    this.isMet = false;
    Object.assign(this.state, { out: 0, back: 0, faint: 1, bright: 0 });
    return this;
  }
  get tip() {
    return this.growth.sites[this.growth.nearest];
  }
  /** Draws what has grown. Every new place comes later, so the front runs along with it. */
  grow(steps) {
    const { growth, bundle } = this;
    let fresh = 0;
    for (let i = 0; i < steps; i++) if (growth.step()) fresh++;
    for (; this.drawn < growth.sites.length; this.drawn++) {
      const site = growth.sites[this.drawn];
      const before = growth.sites[site.parent];
      this.length += growth.cell * 0.34;
      crinkle(before, site, 2, 0.34, this.random, (a, b) => bundle.put(a, b, [this.length, this.length, 1e6, 1e6], this.way, 0.5, this.random(), 0));
    }
    this.state.out = this.length;
    this.glint();
    bundle.sent();
    return fresh;
  }
  /** The way from the cloud to the tip shines a little more than what it tried on the side. */
  glint() {
    const { bundle, growth, fine } = this;
    for (let n = 0; n < bundle.count; n++) bundle.kind[n * 4 + 3] *= 0.86;
    for (const i of growth.chain()) if (i > 0) for (let f = 0; f < fine; f++) bundle.kind[((i - 1) * fine + f) * 4 + 3] = Math.min(1, bundle.kind[((i - 1) * fine + f) * 4 + 3] + 0.3);
  }
  /** It has touched. From now on every place knows how far it is from the ground. */
  meet() {
    const { bundle, growth, fine } = this;
    const { back, strong, isMain, long, main } = measure(growth);
    this.state.long = long;
    this.path = main.map((i) => ({ ...growth.sites[i], back: back[i] }));
    for (let i = 1; i < growth.sites.length; i++) {
      const parent = growth.sites[i].parent;
      for (let f = 0; f < fine; f++) {
        const n = (i - 1) * fine + f;
        bundle.along[n * 4 + 2] = back[parent] + ((back[i] - back[parent]) * f) / fine;
        bundle.along[n * 4 + 3] = back[parent] + ((back[i] - back[parent]) * (f + 1)) / fine;
        bundle.kind[n * 4 + 1] = strong(i);
        bundle.kind[n * 4 + 3] = isMain[i];
      }
    }
    this.isMet = true;
    bundle.sent(["along", "kind"]);
    return long;
  }
  /** Where the channel is so many metres above the ground. */
  place(metres) {
    const { path } = this;
    let n = 1;
    while (n < path.length - 1 && path[n].back < metres) n++;
    const [a, b] = [path[n - 1], path[n]];
    const k = clamp((metres - a.back) / (b.back - a.back || 1));
    return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k };
  }
  show() {
    tell(this.way, this.state);
  }
}

/** Ways that lie ready between the huts, from hut to hut. Each was grown like a flash. */
export class Ways {
  constructor(first, pairs) {
    this.first = first;
    this.bundle = new Bundle(pairs.length * 160);
    this.mesh = this.bundle.mesh;
    this.long = [];
    this.paths = [];
    // Twenty flashes, turned and stretched into every place where one is needed.
    const drafts = Array.from({ length: 26 }, (_, i) => {
      const growth = new Growth({ from: { x: 0, y: 0, z: 0 }, to: { x: 1, y: 0, z: 0 }, cell: 1 / (i < 20 ? 13 : 30), seed: 40 + i, pull: 0.85, sharp: 1.6, most: 260 }).reach(1.2);
      return { growth, ...measure(growth) };
    });
    pairs.forEach(([from, to], n) => {
      const random = dice(n + 700);
      const long = Math.hypot(to.x - from.x, to.y - from.y, to.z - from.z);
      const draft = long > 190 ? drafts[20 + (n % 6)] : drafts[(n * 7) % 20];
      const X = new THREE.Vector3(to.x - from.x, to.y - from.y, to.z - from.z).normalize();
      const Z = new THREE.Vector3().crossVectors(X, new THREE.Vector3(0, 1, 0)).normalize();
      const Y = new THREE.Vector3().crossVectors(Z, X);
      const turn = random() * Math.PI * 2;
      const [end] = draft.main;
      const last = draft.growth.sites[end];
      const spots = draft.growth.sites.map((site) => {
        const k = site.x / last.x;
        const [y, z] = [site.y - last.y * k, site.z - last.z * k];
        const [v, w] = [y * Math.cos(turn) - z * Math.sin(turn), (y * Math.sin(turn) + z * Math.cos(turn)) * 0.7];
        const bow = 4 * k * (1 - k) * Math.min(long * 0.17, 60);
        return { x: from.x + (X.x * k + Y.x * v + Z.x * w) * long, y: from.y + (X.y * k + Y.y * v + Z.y * w) * long + (k > 0 && k < 1 ? bow : 0), z: from.z + (X.z * k + Y.z * v + Z.z * w) * long };
      });
      const scale = long / draft.long;
      for (let i = 1; i < spots.length; i++) {
        const { parent } = draft.growth.sites[i];
        const [o0, o1, b0, b1] = [draft.out[parent], draft.out[i], draft.back[parent], draft.back[i]].map((value) => value * scale);
        crinkle(spots[parent], spots[i], long > 190 ? 2 : 1, 0.3, random, (a, b, ka, kb) => this.bundle.put(a, b, [o0 + (o1 - o0) * ka, o0 + (o1 - o0) * kb, b0 + (b1 - b0) * ka, b0 + (b1 - b0) * kb], first + n, draft.strong(i), random(), draft.isMain[i]));
      }
      this.long.push(long);
      this.paths.push(draft.main.map((i) => spots[i]).reverse());
    });
    this.bundle.sent();
  }
  /** Where the light is on this way, k from 0 at its first hut to 1 at its second. */
  place(n, k) {
    const path = this.paths[n];
    const at = clamp(k) * (path.length - 1);
    const i = Math.min(path.length - 2, Math.floor(at));
    const [a, b, f] = [path[i], path[i + 1], at - i];
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, z: a.z + (b.z - a.z) * f };
  }
  tell(n, state) {
    tell(this.first + n, { long: this.long[n], tail: this.long[n], ...state });
  }
}
