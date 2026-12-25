// Everybody and everything that can stand on the paper: one mesh for each kind, one entry in it for each that is there.
import * as THREE from "three";
import { isSmall, material, put } from "./stage.js";

const PLACE = `
  seed = iForm.w; root = iAt.xyz; float size = iForm.x;
  vec3 p = position * size; p.y *= iForm.y; p.xz *= 1. / sqrt(max(iForm.y, .2));
  vec4 f = falling(iAt.xyz, seed); gone = f.w;
  float own = gather * 1.12 - .12 * seed, small = 1. - smoothstep(.86, 1., own);
  p *= small;
  mat2 T = turn(iAt.w); p.xz = T * p.xz; n.xz = T * n.xz;
  // On the way they turn with the whirl, bank a little like birds, and grow small.
  if (gone > 0.) { float t = (atan(f.z, f.x) - atan(iAt.z, iAt.x)) * step(.02, gone) * still, a = sin(gone * 5. + seed * 40.) * gone * .75 * still, b = cos(gone * 4. + seed * 70.) * gone * .75 * still;
    mat2 R = turn(t), A = turn(a), B = turn(b); p *= mix(1., .5, smoothstep(.25, .85, own)); p.y -= .8 * size * gone; p.xy = A * p.xy; n.xy = A * n.xy; p.yz = B * p.yz; n.yz = B * n.yz; p.xz = R * p.xz; n.xz = R * n.xz; }
  at = f.xyz + p; tone_ = tone * mix(vec3(1.), iTint, surf.w); surf_ = surf; hot_ = iForm.z;`;
const SKIN = `
  s.color = tone_; s.rough = surf_.x; s.metal = surf_.y; int kind = int(surf_.z + .5);
  float fine = 1. - smoothstep(35., 100., far);
  if (kind == 1) { float g = vary(vec2(o_.x * 6. + o_.z * 6., o_.y * 2.) ) * .5 + vary(vec2((o_.x + o_.z) * 26., o_.y * 5.)) * .5; s.color *= .74 + .5 * g; }
  else if (kind == 2) { float g = vary3(o_ * 5.) * .5 + vary3(o_ * 13.) * .5; s.color *= .66 + .68 * g; s.thin = s.color * vec3(.55, .7, .2); s.n = normalize(s.n + (vec3(vary3(o_ * 9.), vary3(o_ * 9. + 4.), vary3(o_ * 9. + 8.)) - .5) * .8 * fine); }
  else if (kind == 3) { float g = sin(o_.x * 95.) * sin(o_.y * 95. + o_.z * 95.); s.color *= .93 + .08 * g * fine + .1 * (vary3(o_ * 4.) - .5); s.thin = s.color * .08; }
  else if (kind == 4) { vec2 q = vec2((o_.x + o_.z) * 4.2, o_.y * 8.4); q.x += mod(floor(q.y), 2.) * .5; vec2 k = abs(fract(q) - .5); float seam = smoothstep(.40, .48, max(k.x, k.y)); s.color *= (.82 + .36 * hash2(floor(q))) * mix(1., .72, seam * fine); }
  else if (kind == 5) { s.coat = 1.; s.color *= .8; s.thin = s.color * .5; }
  else if (kind == 6) { s.glow = .5 + .3 * s.n.y; s.coat = .5; }
  else if (kind == 7) { s.coat = s.rough < .3 ? .9 : .25; s.color *= .95 + .1 * vary3(o_ * 6.); }
  else if (kind == 8) { s.color *= .72 + .56 * vary3(o_ * 7.) * (.6 + .8 * vary3(o_ * 19.)); s.n = normalize(s.n + (vec3(vary3(o_ * 12.), vary3(o_ * 12. + 4.), vary3(o_ * 12. + 8.)) - .5) * .5 * fine); }
  else if (kind == 9) { s.color *= .8 + .4 * vary3(o_ * vec3(9., 22., 22.)); s.thin = s.color * .12; }
  else if (kind == 10) { s.color *= .94 + .12 * vary3(o_ * 11.); s.thin = s.color * .10; s.n = normalize(s.n + (vec3(vary3(o_ * 16.), vary3(o_ * 16. + 4.), vary3(o_ * 16. + 8.)) - .5) * .22 * fine); }
  s.color = mix(s.color, vec3(1., .56, .10), min(hot_, 1.) * .42); s.glow += hot_ * .45;`;
const HEAD = "varying vec3 tone_; varying vec4 surf_; varying float hot_;";
const BONE = "attribute vec3 tone; attribute vec4 surf; attribute vec4 iAt, iForm; attribute vec3 iTint;";
const things = material({ side: THREE.DoubleSide, head: HEAD, bone: BONE, place: PLACE, skin: SKIN });
const people = material({
  side: THREE.DoubleSide, head: HEAD, bone: `${BONE} attribute vec3 position2;`, skin: SKIN,
  // Up slowly, down with weight.
  place: `float beat = time * (.62 + .3 * iForm.w) + iForm.w * 9.; float k = fract(beat); k = k < .62 ? smoothstep(0., .62, k) : 1. - smoothstep(.62, .80, k); k = 1. - k;\n${PLACE.replace("position * size", "mix(position, position2, k) * size")}`,
});

// The making takes a few seconds, so others do it while the film already runs: the first ones asked for come first.
const kinds = new Map();
const NAMES = { iAt: 4, iForm: 4, iTint: 3 };
const waiting = [];
let answer;
const makers = [];
const keyOf = (one) => (one.isPerson ? one.id : one.model);
const detail = isSmall ? 0.4 : 0.52;
function next(maker) {
  const job = waiting.shift();
  if (job) maker.postMessage(job);
  maker.isFree = !job;
}
function arrive({ key, near, far }) {
  const kind = kinds.get(key);
  const places = Object.entries(NAMES).map(([name, wide]) => [name, new THREE.InstancedBufferAttribute(kind[name], wide).setUsage(THREE.DynamicDrawUsage)]);
  const shape = ({ index, attributes }) => {
    const geometry = new THREE.InstancedBufferGeometry();
    if (index) geometry.setIndex(new THREE.BufferAttribute(index, 1));
    for (const [name, [array, wide]] of Object.entries(attributes)) geometry.setAttribute(name, new THREE.BufferAttribute(array, wide));
    for (const [name, place] of places) geometry.setAttribute(name, place);
    geometry.instanceCount = 0;
    return geometry;
  };
  Object.assign(kind, { near: shape(near), far: shape(far) });
  kind.geometry = isFar ? kind.far : kind.near;
  kind.mesh = put(kind.geometry, kind.isPerson ? people : things);
  kind.mesh.visible = false;
  show(kind);
}
let isFar = false;
/** From far away everybody is made of fewer corners. */
export function coarse(is) {
  if (is === isFar) return;
  isFar = is;
  for (const kind of kinds.values()) {
    if (!kind.mesh) continue;
    kind.mesh.geometry = kind.geometry = is ? kind.far : kind.near;
    show(kind);
  }
}
/** Puts those that can be seen into the front of the list and draws only them. */
function show(kind) {
  if (!kind.geometry) return;
  let n = 0;
  for (let i = 0; i < kind.used; i++) {
    if (!kind.shown[i] || !kind.seen[i]) continue;
    for (let k = 0; k < 4; k++) (kind.iAt[n * 4 + k] = kind.spots[i * 8 + k]), (kind.iForm[n * 4 + k] = kind.spots[i * 8 + 4 + k]);
    for (let k = 0; k < 3; k++) kind.iTint[n * 3 + k] = kind.tints[i * 3 + k];
    n++;
  }
  kind.geometry.instanceCount = n;
  kind.mesh.visible = n > 0;
  if (n) for (const name of Object.keys(NAMES)) kind.geometry.attributes[name].needsUpdate = true;
  kind.isNew = false;
}
/** Before every picture: sees(x, z) says whether somebody who stands there could be in it. */
export function muster(sees) {
  for (const kind of kinds.values()) {
    for (let i = 0; i < kind.used; i++) {
      const is = kind.shown[i] && sees(kind.spots[i * 8], kind.spots[i * 8 + 2]) ? 1 : 0;
      if (is !== kind.seen[i]) (kind.seen[i] = is), (kind.isNew = true);
    }
    if (kind.isNew) show(kind);
  }
}
/** Tells how many of each will be needed at most, in the order in which they will be needed. */
export function expect(all) {
  const counts = new Map();
  for (const one of all) counts.set(keyOf(one), (counts.get(keyOf(one)) ?? 0) + 1);
  for (const one of all) {
    const key = keyOf(one);
    if (kinds.has(key)) continue;
    const count = counts.get(key);
    kinds.set(key, { isPerson: one.isPerson, used: 0, shown: new Uint8Array(count), seen: new Uint8Array(count), spots: new Float32Array(count * 8), tints: new Float32Array(count * 3), isNew: true, iAt: new Float32Array(count * 4), iForm: new Float32Array(count * 4), iTint: new Float32Array(count * 3) });
    waiting.push({ key, detail, one: one.isPerson ? { id: one.id, hat: one.hat, tool: one.tool, act: one.act, hue: one.hue } : undefined });
  }
  for (let i = 0; i < 3; i++) {
    const maker = new Worker("maker.js");
    maker.onmessage = ({ data }) => (data.key === "crowd" ? answer(data) : arrive(data), next(maker));
    makers.push(maker);
    next(maker);
  }
}
/** Gives a job of another kind to whoever is free next. */
export const ask = (job) => new Promise((done) => {
  answer = done;
  const free = makers.find(({ isFree }) => isFree);
  if (free) free.postMessage(job);
  else waiting.splice(Math.min(waiting.length, 40), 0, job);
});
/** Whether this one has been made already. */
export const isMade = (one) => Boolean(kinds.get(keyOf(one))?.geometry);
const tint = new THREE.Color();
/** Somebody or something on the paper. set() puts them somewhere: size 0 is not there. */
export function hire(one, seed) {
  const kind = kinds.get(keyOf(one));
  const i = kind.used++;
  tint.set(one.isPerson ? "#ffffff" : one.hue).toArray(kind.tints, i * 3);
  kind.spots[i * 8 + 7] = seed;
  return (x, y, z, turn, size, squash = 1, hot = 0) => {
    const is = size > 0.001 ? 1 : 0;
    if (!is && !kind.shown[i]) return;
    const { spots } = kind;
    const at = i * 8;
    spots[at] = x;
    spots[at + 1] = y;
    spots[at + 2] = z;
    spots[at + 3] = turn;
    spots[at + 4] = size;
    spots[at + 5] = squash;
    spots[at + 6] = hot;
    kind.shown[i] = is;
    kind.isNew = true;
  };
}
