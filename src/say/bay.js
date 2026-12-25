// Thousands of lanterns over the bay. Each carries a sentence, a name and the knot of a real signature; from near they can all be read.
import * as THREE from "three";
import { drawKnot, knotOf } from "./knot.js";
import { PAPER, paper, setLetters, shapeOf, writeLetters, KNOT, PAGE } from "./lantern.js";
import { camera, CLIP, dice, GLSL, scene, world } from "./stage.js";

const CELL = 256;
const TALL = 340;
const [ACROSS, DOWN] = [8, 6];
export const VOICES = ACROSS * DOWN;
const canvas = Object.assign(document.createElement("canvas"), { width: CELL * ACROSS, height: TALL * DOWN });
const context = canvas.getContext("2d");
context.fillStyle = "#000";
context.fillRect(0, 0, canvas.width, canvas.height);
const pages = new THREE.CanvasTexture(canvas);
pages.minFilter = THREE.LinearMipmapLinearFilter;
pages.anisotropy = 8;

/** Draws one voice into its field: red is ink, green the knot. */
export function drawVoice(i, { cells, hand, by, sig }) {
  const [x, y] = [(i % ACROSS) * CELL, Math.floor(i / ACROSS) * TALL];
  context.save();
  context.beginPath();
  context.rect(x, y, CELL, TALL);
  context.clip();
  context.translate(x, y);
  context.globalCompositeOperation = "source-over";
  context.fillStyle = "#000";
  context.fillRect(0, 0, CELL, TALL);
  context.globalCompositeOperation = "lighter";
  context.fillStyle = "#f00";
  const isTyped = hand === "Plex Mono";
  const set = setLetters(context, cells, { hand, size: CELL, middle: 0.47, wide: 226, high: 160, most: isTyped ? 27 : 52, spread: isTyped ? 1.25 : 0.98 });
  writeLetters(context, cells, set, hand);
  context.font = by.startsWith("npub") ? '11px "Plex Mono"' : `17px "${hand}", serif`;
  context.fillText(by, (CELL - context.measureText(by).width) / 2, 226);
  drawKnot(context, knotOf(sig), CELL / 2, 293, 49, ["#0b0", "#0f0"], 1.9);
  context.restore();
  pages.needsUpdate = true;
}

const bodies = [shapeOf(28, 14), shapeOf(12, 7)];
const CLOSE = 260;
let count = 0;
let mesh;
let sparks;
export const swarm = {
  uniforms: { ...world, paper: { value: paper }, pages: { value: pages }, wave: { value: -1 }, from: { value: new THREE.Vector3() }, gone: { value: new THREE.Vector4(0, 0, 0, -1) }, joy: { value: 0 }, breath: { value: new THREE.Vector4(0, 0, 0, -99) } },
  spots: [],
};

const MOVE = `
uniform float wave, joy; uniform vec3 from; uniform vec4 gone, breath;
attribute vec4 spot; attribute vec4 more; // place and size; voice, turn, beat, number
vec3 drift(out float lit_){
  float b = more.z;
  vec3 p = spot.xyz + vec3(sin(time * .13 + b) * .5, sin(time * .21 + b * 1.7) * .22, cos(time * .11 + b * 2.3) * .5) * min(spot.w, 1.);
  float away = distance(spot.xz, from.xz);
  // The light runs out over the bay: whatever it reaches wakes, and rises the last metre.
  lit_ = smoothstep(0., 1., (wave - away) / (7. + away * .10));
  p.y -= (1. - lit_) * .6;
  float ring = time - breath.w; float r = distance(p, breath.xyz);
  p.y += .28 * exp(-sq((r - ring * 16.) * .22)) * exp(-ring * .5) * step(0., ring);
  if (abs(more.w - gone.w) < .5) lit_ = 0.;
  return p;
}
float power(float lit_){
  float ring = time - breath.w; float r = distance(spot.xyz, breath.xyz);
  return lit_ * (.86 + .14 * sin(time * (.7 + fract(more.z) * .9) + more.z * 7.) + joy * .3 + 1.1 * exp(-sq((r - ring * 16.) * .16)) * exp(-ring * .45) * step(0., ring));
}`;

/**
 * Hangs the lanterns so that the picture is composed as it is seen from `eye`: near ones apart from each other, many far away, an open middle.
 * `view` is { position, target, fov, aspect }.
 */
export function hang(view, { many = 1500, seed = 11 } = {}) {
  if (mesh) scene.remove(mesh, sparks), mesh.children.forEach((part) => part.geometry.dispose()), sparks.geometry.dispose();
  const random = dice(seed);
  const eye = new THREE.PerspectiveCamera(view.fov, view.aspect, 0.1, 1000);
  eye.position.copy(view.position);
  eye.lookAt(view.target);
  eye.updateMatrixWorld();
  const spots = [];
  const taken = [];
  const p = new THREE.Vector3();
  for (let tries = 0; tries < many * 9; tries++) {
    // Nine throws for each; whoever finds no free place stays at home.
    const k = tries / (many * 9);
    if (spots.length > many * k + 1) continue;
    // The first are near. Every further one stands a little farther out.
    const far = k < 0.012 ? 5.2 + random() * 4 : 9 * Math.exp(Math.pow(k, 0.42) * 4.1) * (0.75 + random() * 0.5);
    const [x, y] = [(random() * 2 - 1) * 1.12, (random() * 2 - 1) * 1.1];
    p.set(x, y, 0.5).unproject(eye).sub(eye.position).normalize().multiplyScalar(far).add(eye.position);
    const size = k < 0.2 ? 1 : 1 + random() * 0.25;
    if (p.y < 0.05) {
      if (p.y < -far * 0.2) continue;
      p.y = 0.03;
    }
    if (p.y > 4 + far * 0.62) continue;
    // Seen from here nobody hides behind somebody near.
    const wide = 0.5 / far;
    const isFree = taken.every((one) => Math.hypot((one.x - x) * view.aspect, one.y - y) > (one.wide + wide) * (far < 30 ? 3.6 : 1.5) || Math.min(one.far, far) > 60);
    if (!isFree) continue;
    // They ride on the wind in long bands, with dark water and dark sky between.
    if (far > 16 && Math.sin(x * 2.9 + Math.sin(y * 2.6 + 0.6) * 1.5 + 0.9) * 0.5 + 0.5 < random() * 0.92) continue;
    // The middle is kept free for the one that came from here.
    if (far < 24 && Math.abs(x) < Math.max(0.3 / view.aspect, 0.16) && y > -0.8 && y < 0.16) continue;
    // And the lower edge for the spoken line.
    if (far < 18 && Math.abs(x) < 0.5 && y > -1.02 && y < -0.62) continue;
    taken.push({ x, y, wide, far });
    spots.push({ at: p.clone(), size, far });
  }
  count = spots.length;
  const [places, more] = [new Float32Array(count * 4), new Float32Array(count * 4)];
  const order = Array.from({ length: VOICES }, (_, i) => i);
  spots.forEach((one, i) => {
    if (i % VOICES === 0) order.sort(() => random() - 0.5);
    const face = Math.atan2(eye.position.x - one.at.x, eye.position.z - one.at.z);
    Object.assign(one, { voice: order[i % VOICES], turn: face + (random() - 0.5) * (one.far < 14 ? 0.5 : 1.3), beat: random() * 40 });
    places.set([one.at.x, one.at.y, one.at.z, one.size], i * 4);
    more.set([one.voice, one.turn, one.beat, i], i * 4);
  });
  swarm.spots = spots;
  const [spotOfAll, moreOfAll] = [new THREE.InstancedBufferAttribute(places, 4), new THREE.InstancedBufferAttribute(more, 4)];
  const material = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: swarm.uniforms,
      vertexShader: `attribute vec2 place; varying vec3 local_, at_, n_; varying vec2 place_; varying vec4 it_; uniform float time;
float sq(float x){ return x * x; }
${MOVE}
void main(){
  float lit_; vec3 p = drift(lit_);
  local_ = position; place_ = place;
  float a = more.y + sin(time * .17 + more.z) * .16, c = cos(a), s = sin(a);
  float tip = sin(time * .5 + more.z) * .04;
  mat3 m = mat3(c, 0., -s, 0., 1., 0., s, 0., c) * mat3(cos(tip), sin(tip), 0., -sin(tip), cos(tip), 0., 0., 0., 1.);
  float seen = smoothstep(.0, .05, lit_) * (abs(more.w - gone.w) < .5 ? 0. : 1.);
  at_ = p + m * position * spot.w * seen; n_ = m * normal;
  it_ = vec4(more.x, power(lit_), distance(p, cameraPosition), more.z);
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,
      fragmentShader: `varying vec3 local_, at_, n_; varying vec2 place_; varying vec4 it_; uniform sampler2D paper, pages;
${GLSL}
${PAPER}
void main(){
  ${CLIP}
  vec3 v = normalize(cameraPosition - at_), n = normalize(n_); bool isIn = !gl_FrontFacing; if (isIn) n = -n;
  vec3 fibre = texture2D(paper, mix(place_, local_.xz, smoothstep(.7, .84, local_.y)) * 1.15 + it_.w).rgb;
  float edge = rim(n, v, 1.6);
  vec3 c = glow(local_, it_.y) * clamp(.30 + 1.25 * fibre.r - .5 * fibre.g, .1, 1.5) * mix(1., .55, edge) * (isIn ? 1.9 : 1.);
  if (abs(local_.z) > .18 && !isIn) {
    vec2 page = vec2(local_.x * sign(local_.z) / ${(PAGE.half * 2).toFixed(3)} + .5, clamp((local_.y - .10) / .76, 0., 1.));
    float which = floor(it_.x + .5); vec2 cell = vec2(mod(which, ${ACROSS}.), ${DOWN - 1}. - floor((which + .5) / ${ACROSS}.));
    vec4 t = texture2D(pages, (cell + clamp(page, .01, .99)) / vec2(${ACROSS}., ${DOWN}.));
    float o = length(vec2(local_.x, local_.y - ${KNOT.toFixed(3)})) / .128;
    c *= exp(-smoothstep(1.03, .93, o) * vec3(4.2, 2.8, 1.1) * .95);
    c *= exp(-t.r * vec3(3.4, 5., 6.4));
    c = mix(c, vec3(1.05,.60,.16) * (.25 + it_.y * .55), min(t.g * 1.25, 1.) * step(o, 1.1));
  }
  c += mix(vec3(.72,.70,.66), vec3(.6,.52,.42), fibre.g * .6) * lit(at_, n) * .45;
  c += edge * skyAt(reflect(-v, n)) * .14;
  gl_FragColor = vec4(c, 1.);
}`,
  });
  // The first ones are near and round, the many behind them have fewer corners.
  mesh = new THREE.Group();
  bodies.forEach((body, k) => {
    const [from, to] = k ? [Math.min(CLOSE, count), count] : [0, Math.min(CLOSE, count)];
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setIndex(body.index);
    for (const name of ["position", "normal", "place"]) geometry.setAttribute(name, body.attributes[name]);
    geometry.setAttribute("spot", new THREE.InstancedBufferAttribute(places.subarray(from * 4, to * 4), 4));
    geometry.setAttribute("more", new THREE.InstancedBufferAttribute(more.subarray(from * 4, to * 4), 4));
    geometry.instanceCount = to - from;
    const part = new THREE.Mesh(geometry, material);
    part.frustumCulled = false;
    mesh.add(part);
  });
  // Around each a breath of light in the damp air. Far away it is all that is left of a lantern.
  const dots = new THREE.InstancedBufferGeometry();
  dots.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  dots.setIndex([0, 1, 2, 0, 2, 3]);
  dots.setAttribute("spot", spotOfAll);
  dots.setAttribute("more", moreOfAll);
  dots.instanceCount = count;
  sparks = new THREE.Mesh(
    dots,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneFactor,
      uniforms: { ...swarm.uniforms, size: { value: new THREE.Vector2() } },
      vertexShader: `uniform float time, isUnder; uniform vec2 size; varying vec2 on_; varying float power_; varying vec3 at_;
float sq(float x){ return x * x; }
${MOVE}
void main(){
  float lit_; vec3 p = drift(lit_) + vec3(0., .36 * spot.w, 0.); at_ = p; on_ = position.xy;
  vec4 v = viewMatrix * vec4(p, 1.);
  v.xy += position.xy * spot.w * (1.05 + -v.z * .006);
  power_ = power(lit_);
  gl_Position = projectionMatrix * v;
}`,
      fragmentShader: `varying vec2 on_; varying float power_; varying vec3 at_; uniform float isUnder;
void main(){
  if (isUnder > .5 && at_.y < 0.) discard;
  float r = length(on_); float g = exp(-r * r * 7.) * .075 + exp(-r * r * 60.) * .06;
  gl_FragColor = vec4(vec3(1.,.42,.12) * g * power_ * smoothstep(1., .6, r), 1.);
}`,
    }),
  );
  sparks.frustumCulled = false;
  sparks.renderOrder = 5;
  scene.add(mesh, sparks);
  mesh.visible = sparks.visible = false;
}
export function show(isShown) {
  if (mesh) mesh.visible = sparks.visible = isShown;
}

/** Where a lantern floats now, the same as in the shader. */
export function spotOf(i, time, to = new THREE.Vector3()) {
  const { at, beat: b, size } = swarm.spots[i];
  const k = Math.min(size, 1);
  return to.set(at.x + Math.sin(time * 0.13 + b) * 0.5 * k, at.y + Math.sin(time * 0.21 + b * 1.7) * 0.22 * k, at.z + Math.cos(time * 0.11 + b * 2.3) * 0.5 * k);
}
const seen = new THREE.Vector3();
/** The lantern under a finger: the nearest to the eye of those that are close to it. */
export function find(x, y, time, W, H, reach = 26) {
  let best;
  swarm.spots.forEach((spot, i) => {
    if (i === swarm.uniforms.gone.value.w) return;
    spotOf(i, time, seen).y += 0.45;
    const far = seen.distanceTo(camera.position);
    seen.project(camera);
    if (seen.z > 1) return;
    const [px, py] = [((seen.x + 1) / 2) * W, ((1 - seen.y) / 2) * H];
    const tall = (0.5 / far) * camera.projectionMatrix.elements[5] * (H / 2);
    const off = Math.hypot(Math.max(0, Math.abs(px - x) - tall * 0.7), Math.max(0, Math.abs(py - y) - tall));
    if (off > reach) return;
    const cost = far + off * 3;
    if (!best || cost < best.cost) best = { i, cost, far };
  });
  return best;
}
