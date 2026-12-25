// The fall. Every bit of water left the edge at some moment and has fallen since then as long as it takes: so when the river gets
// narrower above, the gap comes down the wall at the speed of the water.
import * as THREE from "three";
import { AIR, FOOT, focal, HIGH, isSmall, onlyDirect, pass, scene, WALL, WIDE, world } from "./stage.js";
import { ring } from "./lake.js";

// It falls faster and faster until the air holds it. Metres and seconds of the film, about four times as fast as in truth.
const FAST = 178;
const PULL = 84;
export const fallen = (t) => ((FAST * FAST) / PULL) * Math.log(Math.cosh((PULL * t) / FAST));
export const lasts = (deep) => (FAST / PULL) * Math.acosh(Math.exp((Math.max(0, deep) * PULL) / FAST ** 2));

/** The width of the river in the last seconds, as halvings: 0 is all of it, 1 the half. The second number is what a hand pulls out. */
const SPAN = 12;
const STEPS = 256;
const past = new Float32Array(STEPS * 4);
const pastPicture = new THREE.DataTexture(past, STEPS, 1, THREE.RGBAFormat, THREE.FloatType);
pastPicture.minFilter = pastPicture.magFilter = THREE.NearestFilter;
let written = 0;
export const river = { halved: 0, forced: 0 };
const forced = { value: 0 };

const WATER = `
uniform sampler2D past; uniform float now;
const float FAST = ${FAST.toFixed(1)}, PULL = ${PULL.toFixed(1)}, HIGH = ${HIGH.toFixed(1)};
float fallen(float t){ return FAST * FAST / PULL * log(cosh(PULL * t / FAST)); }
/** It shoots out over the edge and then goes straight down. */
float zAt(float age){ return ${(WALL - 22).toFixed(1)} + 46. * smoothstep(0., .42, age) + 20. * min(age / 2.5, 1.); }
float lasts(float deep){ float e = exp(max(deep, 0.) * PULL / (FAST * FAST)); return FAST / PULL * log(e + sqrt(max(e * e - 1., 0.))); }
/** How wide the river was when water of this age went over the edge. */
vec2 riverAt(float age){ float i = clamp(age / ${SPAN}. * ${STEPS}., 0., ${STEPS - 2}.); float k = floor(i); vec4 a = texelFetch(past, ivec2(int(k), 0), 0), b = texelFetch(past, ivec2(int(k) + 1, 0), 0); vec4 c = mix(a, b, i - k);
  return vec2(${WIDE}. * (exp2(-c.x) + c.y), c.y); }`;
export const carry = { value: 0 }; // 1: the pearls carry the gold
const shared = { ...world, carry, past: { value: pastPicture }, now: { value: 0 }, focal };

// A picture of falling water: heads that hurry ahead and veils that stay behind. It repeats in both directions.
const veils = new THREE.WebGLRenderTarget(512, 1024, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
veils.texture.wrapS = veils.texture.wrapT = THREE.RepeatWrapping;
veils.texture.anisotropy = 8;
pass(new THREE.ShaderMaterial({
  depthTest: false,
  uniforms: { noise: world.noise },
  vertexShader: "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",
  fragmentShader: `varying vec2 uv_; uniform sampler2D noise;
vec3 h3(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
float layer(vec2 cells, float seed){ float sum = 0.; vec2 p = uv_ * cells, c = floor(p);
  for (int j = -2; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 k = c + vec2(i, j); vec3 h = h3(mod(k, cells) + seed); vec2 d = p - k - vec2(h.x, h.y);
    d.x += (texture2D(noise, uv_ * vec2(1., 2.) + seed).r - .5) * .7 * smoothstep(0., 1.6, d.y);
    // d.y > 0 is above the head: the tail, wider and thinner the older.
    float wide = .10 + .34 * h.z * clamp(d.y * .8 + .15, 0., 1.);
    float along = d.y > 0. ? exp(-d.y * 2.1) * (1. - smoothstep(1.4, 1.95, d.y)) : exp(-d.y * d.y * 90.);
    sum += exp(-d.x * d.x / (wide * wide)) * along * (.35 + h.z);
  } return sum; }
void main(){ float a = layer(vec2(9., 7.), 3.), b = layer(vec2(22., 17.), 11.), c = layer(vec2(52., 34.), 29.);
  float fibre = texture2D(noise, uv_ * vec2(3., .5)).g * .6 + texture2D(noise, uv_ * vec2(9., 1.)).b * .4;
  gl_FragColor = vec4(a, b, c, fibre); }`,
}), veils);

const sheet = new THREE.PlaneGeometry(1, 1, 120, 90);
const body = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
  uniforms: { ...shared, veils: { value: veils.texture } },
  vertexShader: `varying vec3 at; varying float age; varying float across; ${WATER} uniform float level;
void main(){ float high = position.y + .5; float w0 = position.x * 640.;
  // The edge is no ruler: the river leaves it a little higher here, a little lower there.
  float brink = HIGH + 11. * sin(w0 * .027 + 1.) + 6. * sin(w0 * .071) + 3. * sin(w0 * .19 + 2.) - 9.; float y = mix(level - 2., brink, high); float deep = brink - y; age = lasts(deep);
  float w = 640. + 80. * age; across = position.x * w;
  at = vec3(across, y, zAt(age));
  gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
  fragmentShader: `varying vec3 at; varying float age; varying float across; uniform sampler2D veils;
${AIR}${WATER}
float waterAt(vec2 x, float t, float age_){ // x across in metres, t the moment it left
  vec4 a = texture2D(veils, vec2(x.x / 560., t * .17)), b = texture2D(veils, vec2(x.x / 330. + .37, t * .27 + .2)), c = texture2D(veils, vec2(x.x / 150. + .11, t * .52));
  float old = clamp(age_ / 5.2, 0., 1.);
  float heads = a.r * .52 + b.r * .44 + b.g * .30 + c.g * .16 + c.r * .12;
  float smoothly = .40 + .60 * a.a + .55 * (c.a - .5) + .20 * b.g;
  return mix(smoothly, heads * 1.12, smoothstep(.02, .55, old)); }
void main(){
  if (isMirror > .5 && at.y < level) discard;
  // In the air it wanders a little to the side, all of one height together and each strand for itself.
  float t = now - age, old = age / 5.2;
  float sway = (texture2D(noise, vec2(t * .035, .2)).r - .5) * 46. * old * old + (texture2D(noise, vec2(across * .006, t * .16)).g - .5) * 34. * old;
  float x = (across + sway) / (1. + .22 * old + .20 * old * old);
  float ragged = (texture2D(noise, vec2(x * .02 + 3., t * .5)).b - .5);
  vec2 w = riverAt(age + ragged * .55); float half_ = w.x * .5;
  float border = (texture2D(noise, vec2(sign(x) * .3, t * .55)).r - .5) * (8. + half_ * .34) + (texture2D(noise, vec2(sign(x) * .7, t * 3.1)).g - .5) * (4. + 12. * old);
  float soft = 1.5 + min(half_ * .42, 10. + 74. * old);
  float side = smoothstep(half_ + border + soft * .5, half_ + border - soft, abs(x));
  if (side <= .001) discard;
  float d = waterAt(vec2(x, 0.), t, age), e = waterAt(vec2(x + 5., 0.), t, age), behind = texture2D(veils, vec2(x / 430. + .4, t * .21)).r * .8 + texture2D(veils, vec2(x / 190. + .7, t * .45)).r * .5;
  float a = mix(smoothstep(.06, .60, d), smoothstep(.04, .80, d + .10), clamp(old * 1.4, 0., 1.));
  a = max(a, .72 * smoothstep(.10, .0, old));
  // Boulders on the edge part it, and further down it closes again.
  float split = texture2D(noise, vec2(across * .0071 + .13, .41)).a * .65 + texture2D(noise, vec2(across * .023, .77)).r * .35 + .4 * exp(-across * across / 2600.);
  a *= mix(1., smoothstep(.30, .42, split + (ragged * .10) + old * .34), smoothstep(12., 60., w.x));
  // Veils have a lit side and a dark one.
  float relief = clamp(.5 + (d - e) * 1.6, 0., 1.35);
  float hole = lightHere(at);
  float thick = clamp(d, 0., 1.5);
  vec3 c = SILVER * hole * (.08 + .58 * relief * (.30 + .70 * thick) + .20 * thick * thick);
  c += vec3(.016,.026,.050);
  // A second curtain hangs behind the first.
  float back_ = smoothstep(.05, .6, behind) * .74; c = mix(SILVER * hole * (.055 + .15 * behind) + vec3(.010,.017,.034), c, a / (a + back_ * (1. - a) + .001)); a = a + back_ * (1. - a);
  c *= mix(1., .82, old);
  // The star shines through it from behind.
  vec2 s = (at.xy - star.xy) / vec2(1., 1.25); float l = length(s);
  float through = star.w * (1.9 * exp(-l * l / 420.) + .85 * exp(-l / 34.) + .22 * exp(-l / 130.));
  c += GOLD * through * (.55 + .7 * thick);
  // What a hand pulled out belongs to nobody: it turns to mist before it is down.
  float own = (w.x - ${WIDE.toFixed(1)} * w.y) * .5; float extra = smoothstep(own, own + 6., abs(x)) * step(.002, w.y);
  a *= 1. - extra * smoothstep(${(HIGH * 0.98).toFixed(1)}, ${(HIGH * 0.40).toFixed(1)}, at.y + (texture2D(noise, vec2(x * .006, now * .05)).r - .5) * 360.);
  c = mix(c, c * vec3(1.35, .62, .55), extra); // and it is of another colour
  // It frays: the thin veils at the borders go first.
  a = clamp(a * 1.05 - (1. - side) * mix(1.5, 1.05, thick) * smoothstep(3., 40., w.x), 0., 1.) * mix(side, 1., smoothstep(3., 40., w.x));
  // When it is only a thread, it holds together as one.
  float thread = smoothstep(80., 16., w.x) * side; float knots = texture2D(veils, vec2(.31, t * .9)).g * .7 + texture2D(veils, vec2(.62, t * 1.7)).r * .5;
  a = max(a, thread * (.40 + .60 * smoothstep(.1, .7, knots))); c += SILVER * hole * thread * (.06 + .30 * knots);
  a *= smoothstep(.3, 5., w.x) * smoothstep(level - 1., level + 26., at.y + 12.);
  gl_FragColor = vec4(throughAir(c, at), a * .96);
}`,
});
const parts = [];
let share = () => {};
const curtain = new THREE.Mesh(sheet, body);
parts.push(curtain);
curtain.frustumCulled = false;
curtain.renderOrder = 4;
scene.add(curtain);

// Single splashes that fly out of it: streaks as long as their way in a blink.
const COUNT = isSmall ? 4000 : 8000;
{
  const shape = new THREE.InstancedBufferGeometry();
  shape.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0]), 3));
  shape.setIndex([0, 1, 2, 2, 1, 3]);
  let seed = 3;
  const random = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
  shape.setAttribute("seed", new THREE.InstancedBufferAttribute(Float32Array.from({ length: COUNT * 4 }, random), 4));
  shape.instanceCount = COUNT;
  const drops = new THREE.Mesh(shape, new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: shared,
    vertexShader: `attribute vec4 seed; varying vec4 c; varying vec2 q; uniform float focal; ${AIR}${WATER}
void main(){
  float whole = lasts(HIGH - level), t = now / whole + seed.x; float life = fract(t), k = floor(t); float age = life * whole;
  float a = fract(seed.y + k * .618), b = fract(seed.z + k * .3819);
  float x0 = (a - .5) * ${WIDE}. * 1.02; vec2 w = riverAt(age); float half_ = w.x * .5;
  // Most of them live at the borders, where the air tears at the water.
  float out_ = step(.5, seed.w) * smoothstep(12., 60., half_); x0 = mix(x0, sign(a - .5) * half_ * (1. - b * .8), out_);
  float old = age / whole; float wild = (seed.w - .5) * 2.;
  float x = x0 * (1. + .22 * old + .20 * old * old) + (texture2D(noise, vec2((now - age) * .035, .2)).r - .5) * -46. * old * old + sign(x0) * out_ * b * 70. * old * min(1., .12 + half_ / 60.) + wild * 9. * old * min(1., .15 + half_ / 50.);
  float y = HIGH - fallen(age) + b * 3.;
  vec3 at = vec3(x, y, zAt(age) + 5. + b * 26. * old);
  float speed = FAST * tanh(PULL * age / FAST); float far = length(at - eye);
  float wide = max((.35 + seed.z * .9) * (1. + old), .75 * far / focal);
  float length_ = (2. + speed * (.06 + .09 * seed.x));
  vec3 right = normalize(cross(vec3(0., 1., 0.), eye - at)); q = position.xy;
  vec3 p = at + right * position.x * wide + vec3(0., position.y * length_, 0.);
  float on = mix(1., smoothstep(.05, .5, old), out_) * step(abs(x0), half_ + .5) * smoothstep(.02, .30, old) * step(level, y) * smoothstep(1., .9, old);
  if (w.y > .002) on *= mix(1., smoothstep(${(HIGH * 0.40).toFixed(1)}, ${(HIGH * 0.95).toFixed(1)}, y), step((w.x - ${WIDE}. * w.y) * .5, abs(x0)));
  on *= smoothstep(.6, 6., w.x);
  vec3 light = SILVER * lightHere(at) * (.006 + mix(.040, .085, out_) * seed.z * seed.z) + GOLD * star.w * .5 * exp(-length(at.xy - star.xy) / 40.);
  c = vec4(throughAir(light, at) * on * min(1., (.35 + seed.z * .9) * (1. + old) / wide + .25), 1.);
  gl_Position = on > .001 ? projectionMatrix * viewMatrix * vec4(p, 1.) : vec4(2., 2., 2., 1.);
}`,
    fragmentShader: "varying vec4 c; varying vec2 q; void main(){ float a = max(1. - q.x * q.x, 0.) * smoothstep(0., .12, q.y) * pow(max(1. - q.y, 0.), 1.4); gl_FragColor = vec4(c.rgb * a * 1.5, 1.); }",
  }));
  drops.frustumCulled = false;
  drops.renderOrder = 5;
  parts.push(drops);
  onlyDirect.push(drops);
  share = () => (shape.instanceCount = Math.ceil(COUNT * Math.min(1, 0.04 + 1.1 * Math.max(world.roar.value, river.forced))));
  scene.add(drops);
}

// Spray that rises where it lands and is carried away over the lake.
const PUFFS = isSmall ? 40 : 70;
{
  const shape = new THREE.InstancedBufferGeometry();
  shape.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]), 3));
  shape.setIndex([0, 1, 2, 2, 1, 3]);
  let seed = 9;
  const random = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
  shape.setAttribute("seed", new THREE.InstancedBufferAttribute(Float32Array.from({ length: PUFFS * 4 }, random), 4));
  shape.instanceCount = PUFFS;
  const puffs = new THREE.Mesh(shape, new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...shared, forced },
    vertexShader: `attribute vec4 seed; varying vec2 q; varying vec3 at, k, lit, shine, air; ${AIR}${WATER} uniform float forced;
void main(){
  float whole = 7. + 9. * seed.x, t = now / whole + seed.y, life = fract(t), i = floor(t); float a = fract(seed.z + i * .618), b = fract(seed.w + i * .755);
  float wide = max(roar, .01) * ${WIDE}.; float size = (60. + 190. * life + 90. * b) * (.35 + .65 * sqrt(spray));
  vec3 p = vec3((a - .5) * wide * 1.15 + (a - .5) * life * 260. * spray + life * (60. + 150. * a), level + size * .30 + life * (1. - life * .45) * (130. + 210. * b) * spray, ${FOOT}. + 26. + life * (190. * b + 60.) * spray + b * 20.);
  // What was pulled out beyond the rule hangs half way down as mist and drifts off.
  float lost = step(seed.w, .55) * smoothstep(.02, .5, forced); if (lost > 0.) { size *= 1.25; p.x = (a - .5) * 330. * forced + life * 90.; p.y = ${(HIGH * 0.36).toFixed(1)} + 260. * b + life * 90.; p.z = ${FOOT}. + 10. + 90. * life; }
  vec3 z = normalize(eye - p), x = normalize(cross(vec3(0., 1., 0.), z)), y = cross(z, x); q = position.xy;
  at = p + (x * position.x * 1.25 + y * position.y) * size; k = vec3(seed.x * 7. + i, smoothstep(0., .12, life) * pow(max(1. - life, 0.), 1.3) * mix(1., 1.1 * lost, step(.001, lost)), life);
  // Light and air are reckoned at the corners: these are many large layers.
  lit = SILVER * lightHere(p); shine = GOLD * star.w * .20 * exp(-length(p - star.xyz) / 170.); air = throughAir(vec3(0.), at);
  gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragmentShader: `varying vec2 q; varying vec3 at, k, lit, shine, air; uniform float forced; ${AIR}
void main(){ if (at.y < level) discard; float r = dot(q, q); if (r > 1.) discard;
  vec2 u = q * .17 + k.x * .37 + vec2(0., -time * .010); float n = texture2D(noise, u).r * .55 + texture2D(noise, u * 2.6 + time * .008).g * .30 + texture2D(noise, u * 6.).b * .15;
  float n2 = texture2D(noise, u + vec2(.022, .016)).r * .55 + texture2D(noise, (u + vec2(.022, .016)) * 2.6 + time * .008).g * .30;
  float a = smoothstep(.36, .98, n + .26 * (1. - r)) * pow(max(1. - r, 0.), 1.1) * k.y * smoothstep(level - 6., level + 62., at.y) * min(1., max(spray, forced) * 1.6);
  vec3 c = lit * (.09 + .30 * clamp(.42 + (n - n2) * 5., 0., 1.)) + shine;
  gl_FragColor = vec4(c * (1. - clamp(air.b * 1.6, 0., .6)) + air, a * .42); }`,
  }));
  puffs.frustumCulled = false;
  puffs.renderOrder = 6;
  parts.push(puffs);
  scene.add(puffs);
}

// When hardly anything is left, it comes as single pearls, and each one can be heard.
const PEARLS = 160;
const pearls = [];
const pearlPlaces = new Float32Array(PEARLS * 4).fill(-9999);
const pearlShape = new THREE.BufferGeometry();
pearlShape.setAttribute("position", new THREE.BufferAttribute(new Float32Array(PEARLS * 3), 3));
pearlShape.setAttribute("pearl", new THREE.BufferAttribute(pearlPlaces, 4));
{
  const string = new THREE.Points(pearlShape, new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: shared,
    vertexShader: `attribute vec4 pearl; varying vec3 c; uniform float focal, carry; ${AIR}
void main(){ vec3 at = pearl.xyz; float far = length(at - eye); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); float px = 2.6 * focal / far;
  gl_PointSize = mix(clamp(px * 1.4, 8.5 * focal / 1200., 60.), clamp(px * 5., 34. * focal / 700., 260.), carry); if (pearl.w <= 0. || at.y < level) gl_Position = vec4(2., 2., 2., 1.);
  c = throughAir(mix(SILVER * 2.4, GOLD * 6., carry) + GOLD * star.w * 1.8 * exp(-abs(at.y - star.y) / 30.), at) * pearl.w; }`,
    fragmentShader: `varying vec3 c; uniform float carry; void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard;
  // The one that carries the light has four points.
  float star_ = exp(-r * 130.) * 2.2 + exp(-pow(abs(p.x * p.y) * 900., .5)) * exp(-sqrt(r) * 5.) * .8 + .05 * pow(1. - r, 3.);
  gl_FragColor = vec4(c * mix(exp(-r * 5.) * 1.4 + .25 * pow(1. - r, 2.), star_, carry), 1.); }`,
  }));
  string.frustumCulled = false;
  string.renderOrder = 5;
  scene.add(string);
}
/** Lets one drop go at the edge. onLand is called when it meets the lake. */
/** age: for how many seconds it has fallen already. */
export function letGo({ x = 0, light = 1, age = 0, onLand } = {}) {
  const one = { x, y: HIGH - fallen(age), light, age, onLand };
  if (pearls.length < PEARLS) pearls.push(one);
  return one;
}
export const pearlsInTheAir = () => pearls.length;

export function moveFall(dt) {
  shared.now.value += dt;
  forced.value = river.forced;
  const isThere = river.halved < 9 || river.forced > 0.001 || past[(STEPS - 40) * 4] < 9;
  for (const one of parts) one.visible = isThere;
  parts[1].isAway = !isThere;
  share();
  written += (dt / SPAN) * STEPS;
  let steps = Math.floor(written);
  written -= steps;
  steps = Math.min(steps, STEPS);
  if (steps > 0) {
    past.copyWithin(steps * 4, 0, (STEPS - steps) * 4);
    for (let i = 0; i < steps; i++) past.set([river.halved, river.forced, 0, 0], i * 4);
    pastPicture.needsUpdate = true;
  }
  const { value: level } = world.level;
  for (let i = pearls.length - 1; i >= 0; i--) {
    const one = pearls[i];
    one.age += dt;
    one.y = HIGH - fallen(one.age);
    if (one.y > level) continue;
    pearls.splice(i, 1);
    if (one.onLand) one.onLand(one);
    else ring(one.x, FOOT, { strong: 0.12 * one.light, pace: 46, reach: 420, broad: 7 });
  }
  for (let i = 0; i < PEARLS; i++) {
    const one = pearls[i];
    pearlPlaces.set(one ? [one.x, one.y, WALL + 24 + 20 * Math.min(one.age / 2.5, 1), one.light] : [0, -9999, 0, 0], i * 4);
  }
  pearlShape.attributes.pearl.needsUpdate = true;
}
/** Fills the past with one width, after a jump. */
export function forget() {
  for (let i = 0; i < STEPS; i++) past.set([river.halved, river.forced, 0, 0], i * 4);
  pastPicture.needsUpdate = true;
  pearls.length = 0;
}
export const reached = () => {
  // How wide it is where it lands now, 1 at the beginning.
  const i = Math.min(STEPS - 1, Math.round((lasts(HIGH - world.level.value) / SPAN) * STEPS));
  return 2 ** -past[i * 4];
};
