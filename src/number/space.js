// What comes after the Earth: balls of sand, a galaxy whose stars they are, galaxies without end, and all of it as one ball.
import * as THREE from "three";
import { randomFrom } from "./heap.js";
import { EARTH, earth } from "./ground.js";
import { GLSL, VERTEX, camera, fill, isSmall, renderer, world } from "./stage.js";

const added = { transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor };

// ---- four galaxies from above: light in red, green and blue, dust in alpha
const maps = new THREE.WebGLRenderTarget(isSmall ? 1024 : 2048, isSmall ? 1024 : 2048, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
const painter = new THREE.ShaderMaterial({
  depthTest: false, depthWrite: false, uniforms: world, vertexShader: VERTEX,
  fragmentShader: `varying vec2 uv_;
${GLSL}
float cloud(vec2 p){ return n2(p) * .5 + n2(p * 2.13 + .3) * .27 + n2(p * 4.7 + .7) * .15 + n2(p * 9.7 + .1) * .08; }
void main(){
  vec2 cell = floor(uv_ * 2.); float kind = cell.x + cell.y * 2.;
  vec2 p = (fract(uv_ * 2.) * 2. - 1.) * 1.02;
  float r = length(p), a = atan(p.y, p.x);
  vec2 q = p + kind * 3.7;
  vec2 bend = (vec2(cloud(q * .35), cloud(q * .35 + 5.)) - .5) * .30;
  p += bend * smoothstep(.1, .8, r) * .55; float R = length(p); a = atan(p.y, p.x);
  float arms = kind < .5 ? 2. : kind < 1.5 ? 4. : kind < 2.5 ? 2. : 3.;
  float wind = kind < .5 ? 5.2 : kind < 1.5 ? 6.6 : kind < 2.5 ? 4.0 : 8.5;
  float phase = arms * a - wind * log(R + .035);
  if (kind > 1.5 && kind < 2.5) phase = mix(arms * a, phase, smoothstep(.20, .34, R));
  float fine = cloud(q * .8), rough = n2(q * 1.9 + .2) * .55 + n2(q * 4.3) * .45;
  float wave = .5 + .5 * cos(phase + (fine - .5) * 2.6);
  float arm = pow(wave, 2.4), inner = smoothstep(.05, .20, R), rim = smoothstep(1., .52, r);
  float disc = exp(-R * 3.7);
  // Between two arms there are bridges and feathers.
  float feather = pow(.5 + .5 * cos(phase * 2.5 + R * 40. + rough * 9.), 3.) * .35;
  float gas = arm * (.35 + 1.5 * pow(rough, 2.)) + feather * .3 * wave;
  vec3 c = vec3(1., .72, .42) * (exp(-R * 7.5) * 1.5 + disc * .42 * (.6 + .5 * fine));
  if (kind > 1.5 && kind < 2.5) { float bar = exp(-pow(abs(p.y * cos(.9) - p.x * sin(.9)) * 13., 1.5)) * exp(-pow(abs(p.x * cos(.9) + p.y * sin(.9)) * 3.6, 4.)); c += vec3(1., .74, .45) * bar * .9; }
  c += vec3(.40, .62, 1.10) * gas * inner * disc * 2.6;
  c += vec3(.62, .78, 1.15) * gas * gas * inner * exp(-R * 2.2) * .8;
  // Clouds in which stars are born glow pink, young clusters are blue points.
  float knots = smoothstep(.70, .92, n2(q * 5.1 + .33)) * smoothstep(.3, .75, arm);
  c += vec3(1.25, .30, .46) * knots * inner * exp(-R * 1.7) * 1.5;
  float dots = pow(n2(q * 11. + .6), 9.) * arm; c += vec3(.75, .9, 1.4) * dots * inner * 5. * exp(-R * 1.2);
  float lane = pow(.5 + .5 * cos(phase + 1.15 + (fine - .5) * 3.4), 5.) * (.25 + 1.3 * pow(cloud(q * 1.7 + 2.), 1.5));
  float veins = pow(1. - abs(n2(q * 2.7 + bend) * 2. - 1.), 6.) * .45 * wave;
  float dust = (lane * 1.9 + veins) * smoothstep(.04, .16, R) * exp(-R * 1.5) * 1.6;
  gl_FragColor = vec4(c * rim * rim, dust * rim);
}`,
});

/** Light along a ray through a galaxy that lies in the plane y = 0 with the radius one. */
const GALAXY = `
uniform sampler2D maps;
vec4 above(vec2 p, float kind, float blur){
  vec2 cell = vec2(mod(kind, 2.), floor(kind / 2.));
  vec2 q = clamp(p / 1.02 * .5 + .5, .004, .996);
  return length(p) > 1. ? vec4(0.) : textureLod(maps, (q + cell) * .5, blur);
}
vec3 through(vec3 o, vec3 d, float kind, float blur, int layers, float j, float old){
  vec3 c = vec3(0.); float clear = 1.;
  float dy = abs(d.y) < .03 ? (d.y < 0. ? -.03 : .03) : d.y;
  float side = dy < 0. ? 1. : -1.;
  float steep = min(1. / abs(dy), 7.) * smoothstep(.0, .09, abs(d.y));
  // The old stars around the middle: a ball of light, half of it behind the dust.
  float t0 = -dot(o, d); vec3 mid = o + d * max(t0, 0.); mid.y *= 1.5;
  float ball = length(mid);
  vec3 bulge = vec3(1., .74, .45) * (exp(-ball * 17.) * 1.9 + exp(-ball * 6.) * .13) * (t0 > 0. ? 1. : exp(t0 * 6.));
  if (old > .5) return vec3(1., .75, .48) * (exp(-ball * 9.) * 1.4 + exp(-ball * 3.3) * .16) * smoothstep(1., .5, length(mid));
  for (int i = 0; i < layers; i++) {
    float h = 1. - 2. * (float(i) + j) / float(layers);
    float level = side * h * abs(h) * .040;
    float t = (level - o.y) / dy;
    if (t < 0.) continue;
    vec3 p = o + d * t;
    vec4 m = above(p.xz, kind, blur + abs(h) * 3.);
    float r = length(p.xz);
    float part = (abs(h) + .06) * 2. / float(layers);
    float thin = exp(-abs(level) / .009), thick = exp(-abs(level) / .024);
    c += clear * m.rgb * (thin * .75 + thick * .45) * part * steep * .85;
    clear *= exp(-m.a * exp(-abs(level) / .006) * part * steep * 1.7);
    if (i == layers / 2) c += clear * bulge * .55;
  }
  return c + bulge * .45 * clear;
}`;
const galaxyKnows = { ...world, maps: { value: maps.texture } };

// ---- our galaxy, large
export const UNIT = 1; // one unit: the galaxy from edge to edge
const tilt = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.36, 0.5, -0.30));
/** Where we are in it: half way out. */
export const HOME = new THREE.Vector3(0.23, 0.001, 0.12).applyQuaternion(tilt);
export const hero = {
  ...galaxyKnows,
  eye: { value: new THREE.Vector3() },
  back: { value: new THREE.Matrix4() },
  turned: { value: new THREE.Matrix3() },
  there: { value: 1 },
};
export const galaxy = new THREE.ShaderMaterial({
  ...added,
  uniforms: hero,
  vertexShader: VERTEX,
  fragmentShader: `varying vec2 uv_;
${GLSL}${GALAXY}
uniform vec3 eye; uniform mat4 back; uniform mat3 turned; uniform float there;
void main(){
  vec4 to = back * vec4(uv_ * 2. - 1., 1., 1.);
  vec3 d = normalize(turned * (to.xyz / to.w));
  float b = dot(eye, d); if (dot(eye, eye) - b * b > 1.05 || (b > 0. && dot(eye, eye) > 1.05)) discard;
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  gl_FragColor = vec4(through(eye, d, 0., 0., ${isSmall ? 10 : 18}, j, 0.) * there * .62, 0.);
}`,
});
const [untilt, eyeIn] = [tilt.clone().invert(), new THREE.Vector3()];
export function lookAtGalaxy() {
  hero.eye.value.copy(eyeIn.copy(camera.position).applyQuaternion(untilt).multiplyScalar(2));
  hero.back.value.copy(camera.projectionMatrixInverse);
  hero.turned.value.setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(untilt).multiply(camera.matrixWorld));
}

// ---- points: stars that are balls of sand
const pointVertex = `
attribute vec4 tone; varying vec4 tone_; varying float big;
uniform float high, shine, grow, gain;
void main(){
  vec4 v = modelViewMatrix * vec4(position, 1.);
  gl_Position = projectionMatrix * v;
  float far = length(v.xyz);
  float px = tone.a * grow * high / far;
  big = clamp(px, 1.35, 6.);
  gl_PointSize = big * 2.;
  tone_ = vec4(tone.rgb * min(1., px * px / 1.8) * min(1., 10. / px) * shine * gain, 1.);
}`;
const pointFragment = `varying vec4 tone_; varying float big;
void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard;
  float a = exp(-r * 3.4) * (1. - r); gl_FragColor = vec4(tone_.rgb * a, 0.); }`;
const SHARES = 8;
function createPoints(count, make, { shine = 1, grow = 1, isBehind = false } = {}) {
  const [at, tone] = [new Float32Array(count * 3), new Float32Array(count * 4)];
  {
    // Light that is added needs no order. So neighbours are drawn one after the other, which the graphics card likes, in eight
    // shares that each hold a fair sample of all: where the picture is small, a few shares are enough.
    const [at_, tone_] = [new Float32Array(count * 3), new Float32Array(count * 4)];
    for (let i = 0; i < count; i++) make(i, at_, tone_);
    let most = 0;
    for (const x of at_) most = Math.max(most, Math.abs(x));
    const part = (x) => Math.min(511, Math.floor((x / most) * 256 + 256));
    const order = Float64Array.from({ length: count }, (_, i) => {
      const [x, y, z] = [part(at_[i * 3]), part(at_[i * 3 + 1]), part(at_[i * 3 + 2])];
      let key = i % SHARES;
      for (let bit = 8; bit >= 0; bit--) key = key * 8 + ((x >> bit) & 1) * 4 + ((y >> bit) & 1) * 2 + ((z >> bit) & 1);
      return key * 2 ** 18 + i;
    }).sort();
    order.forEach((key, to) => {
      const i = key % 2 ** 18;
      at.set(at_.subarray(i * 3, i * 3 + 3), to * 3);
      tone.set(tone_.subarray(i * 4, i * 4 + 4), to * 4);
    });
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(at, 3));
  geometry.setAttribute("tone", new THREE.BufferAttribute(tone, 4));
  const uniforms = { ...world, shine: { value: shine }, grow: { value: grow }, gain: { value: 1 } };
  const points = new THREE.Points(geometry, new THREE.ShaderMaterial({ ...added, depthTest: isBehind, uniforms, vertexShader: pointVertex, fragmentShader: pointFragment }));
  points.frustumCulled = false;
  return {
    points, uniforms,
    /** Thins them out when they are more than enough for so many pixels. The light stays the same. */
    spread(pixels) {
      const shares = Math.max(1, Math.min(SHARES, Math.ceil((SHARES * pixels * 7) / count)));
      geometry.setDrawRange(0, Math.ceil((count * shares) / SHARES));
      uniforms.gain.value = SHARES / shares;
    },
  };
}
const random = randomFrom(77);
const normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(6.28318 * random());
const direction = (v = new THREE.Vector3()) => v.set(normal(), normal(), normal()).normalize();
const v = new THREE.Vector3();

/** Stars at every distance: from the edge of the picture there is always one coming in. Units: ten to the power of what the film counts. */
export const stars = createPoints(isSmall ? 5000 : 9000, (i, at, tone) => {
  const far = 10 ** (8.6 + 5.4 * random());
  direction(v).multiplyScalar(far).toArray(at, i * 3);
  const warm = random();
  tone.set([1, 0.93 - warm * 0.28, 0.84 - warm * 0.5, far * 0.0016 * (0.5 + 2.2 * random() ** 6)], i * 4);
}, { isBehind: true });
export const starScene = new THREE.Scene();
starScene.add(stars.points);

// ---- the balls of sand among them
const RAD = Math.PI / 180;
/** Close by the way of the eye: [height, elevation, azimuth of the way there, how far to the right, how far up, how large]. */
const PASSING = [[8.42, 26, -60, 1.75, -0.55, 0.42], [9.45, 18, -59, 1.6, 0.8, 0.36], [10.25, 17, -63, 0.7, -1.7, 0.34]].map(([q, el, az, side, high, r]) => {
  const p = 10 ** q, [e, a] = [el * RAD, az * RAD];
  const to = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e));
  const right = new THREE.Vector3(Math.cos(a), 0, -Math.sin(a)), up = new THREE.Vector3().crossVectors(to, right);
  const at = to.multiplyScalar(p).addScaledVector(right, side * p * r).addScaledVector(up, high * p * r);
  return new THREE.Vector4(at.x, at.y, at.z, p * r);
});
const BALLS = isSmall ? 110 : 170;
export let ballsOf;
export const balls = { ...world, key: { value: 1 }, earth: { value: earth } };
{
  const geometry = new THREE.InstancedBufferGeometry().copy(new THREE.SphereGeometry(1, 64, 44));
  const [at, about] = [new Float32Array(BALLS * 4), new Float32Array(BALLS * 4)];
  for (let i = 0; i < BALLS; i++) {
    const far = 10 ** (8.05 + (4.2 * (i + random())) / BALLS);
    direction(v);
    v.y *= 0.7; v.normalize();
    v.multiplyScalar(far).toArray(at, i * 4);
    at[i * 4 + 3] = far * (0.022 + 0.13 * random() ** 3.2);
    about.set([random(), random(), random(), random()], i * 4);
    // Four are left for the ones that come by close to the eye.
    if (i < PASSING.length) PASSING[i].toArray(at, i * 4);
  }
  geometry.setAttribute("at", new THREE.InstancedBufferAttribute(at, 4));
  geometry.setAttribute("about", new THREE.InstancedBufferAttribute(about, 4));
  geometry.instanceCount = BALLS;
  ballsOf = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    uniforms: balls, transparent: true,
    vertexShader: `attribute vec4 at, about; varying vec3 n_, way; varying vec4 mine;
void main(){ n_ = position; mine = about; vec3 p = at.xyz + position * at.w; way = p - cameraPosition; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: `varying vec3 n_, way; varying vec4 mine;
${GLSL}
uniform float key;
${EARTH}
void main(){
  vec3 n = normalize(n_), d = normalize(way);
  float t = mine.x * 6.28; mat2 m = mat2(cos(t), sin(t), -sin(t), cos(t));
  vec3 q = n; q.yz = m * q.yz;
  // The pictures are laid on from three sides, so that no pole shows.
  vec3 w = pow(abs(q), vec3(5.)); w /= w.x + w.y + w.z;
  float wide = .55 + mine.y * .9; vec2 off = mine.zw * 3.;
  vec3 east = normalize(vec3(n.y + .001, -n.x, 0.)), south = cross(east, n);
  vec2 slope = vec2(0.); float dark = 0.;
  #define LAY(at_, k) { vec3 a = texture(dunes, (at_) * wide + off).rgb, b = texture(dunes, (at_) * wide * 3.3 + off + .3).rgb, e = texture(ripples, (at_) * wide * 5. + off).rgb; \
    slope += k * ((a.rg * 2. - 1.) * .24 + (b.rg * 2. - 1.) * .34 + (e.rg * 2. - 1.) * .22); dark += k * a.b * b.b; }
  LAY(q.zy, w.x) LAY(q.xz, w.y) LAY(q.xy, w.z)
  // What comes by close has small dunes too, and single grains that flash.
  float near_ = smoothstep(3., .6, length(way) / length(cameraPosition));
  if (near_ > .01) {
    vec2 at_ = w.x > .5 ? q.zy : w.y > .5 ? q.xz : q.xy;
    vec3 g = texture(ripples, at_ * wide * 17. + off).rgb, h = texture(dunes, at_ * wide * 11. + off).rgb, j = texture(grains, at_ * wide * 60.).rgb;
    slope += near_ * ((g.rg * 2. - 1.) * .5 + (h.rg * 2. - 1.) * .5 + (j.rg * 2. - 1.) * .55); dark = mix(dark, dark * h.b, near_ * .7);
  }
  vec3 s = normalize(n - east * slope.x - south * slope.y);
  float facing = dot(n, sun);
  float light = max(dot(s, sun), 0.) * smoothstep(-.05, .15, facing) * mix(1., dark, .5);
  vec3 sand = mix(mix(vec3(1., .84, .60), vec3(1., .70, .40), mine.z), vec3(1., .93, .84), step(.72, mine.w));
  sand *= .62 + .7 * n2(q.xz * .4 + q.y * .3 + off);
  // Each is an Earth full of sand: one still sees where its seas have been.
  float sea = coastal(land(q).r) + (n2(q.xy * 1.7 + q.z) - .5) * 1.8e5;
  sand *= mix(.30, 1.05, smoothstep(-2.0e5, 3e4, sea));
  vec3 c = sand * LIGHT * light * 1.05 + vec3(.0015, .002, .0035);
  c += vec3(1., .78, .5) * pow(1. - max(dot(n, -d), 0.), 4.) * smoothstep(-.2, .5, facing) * .5;
  gl_FragColor = vec4(c, key);
}` }));
  ballsOf.frustumCulled = false;
  starScene.add(ballsOf);
}

// ---- the stars of the galaxy, thrown where the picture of it is bright
const GRAINS = isSmall ? 45000 : 130000;
export let dust;
export const galaxyScene = new THREE.Scene();
export function sow() {
  fill(painter, maps);
  const size = 256;
  const little = new THREE.WebGLRenderTarget(size, size, { type: THREE.FloatType, depthBuffer: false });
  fill(new THREE.ShaderMaterial({ uniforms: { maps: { value: maps.texture } }, vertexShader: VERTEX, fragmentShader: "varying vec2 uv_; uniform sampler2D maps; void main(){ gl_FragColor = texture2D(maps, uv_ * .5); }" }), little);
  const seen = new Float32Array(size * size * 4);
  renderer.readRenderTargetPixels(little, 0, 0, size, size, seen);
  little.dispose();
  const sums = new Float32Array(size * size);
  let sum = 0;
  for (let i = 0; i < sums.length; i++) sums[i] = sum += (seen[i * 4 + 2] * 1.1 + seen[i * 4] * 0.5) * Math.max(0.15, 1 - seen[i * 4 + 3] * 0.6);
  dust = createPoints(GRAINS, (i, at, tone) => {
    const wanted = random() * sum;
    let [low, high] = [0, sums.length - 1];
    while (low < high) { const mid = (low + high) >> 1; if (sums[mid] < wanted) low = mid + 1; else high = mid; }
    const [x, y] = [((low % size) + random()) / size, (Math.floor(low / size) + random()) / size];
    const [r, g, b] = [seen[low * 4], seen[low * 4 + 1], seen[low * 4 + 2]], most = Math.max(r, g, b, 0.001);
    v.set((x * 2 - 1) * 0.51, normal() * 0.0065, (y * 2 - 1) * 0.51);
    v.applyQuaternion(tilt).toArray(at, i * 3);
    const bright = 0.35 + 0.65 * random();
    // Grains of sand, white and gold, that have taken a little of the colour around them.
    tone.set([bright * (0.55 + (0.5 * r) / most), bright * (0.5 + (0.45 * g) / most), bright * (0.36 + (0.65 * b) / most), 0.0009 * (0.5 + 1.6 * random() ** 8)], i * 4);
  });
  galaxyScene.add(dust.points);
}

// ---- galaxies without end
const MANY = isSmall ? 2200 : 4200;
export const EDGE = 1500; // where what can be seen ends, in galaxies
export const field = { ...galaxyKnows, shine: { value: 1 }, eyeAt: { value: new THREE.Vector3() } };
export const fieldScene = new THREE.Scene();
{
  const geometry = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2, 2));
  const [at, turn, about] = [new Float32Array(MANY * 4), new Float32Array(MANY * 4), new Float32Array(MANY * 4)];
  const q = new THREE.Quaternion();
  // They keep together in clouds.
  const clouds = Array.from({ length: 260 }, (_, i) => {
    const far = 10 ** (0.55 + (2.75 * (i + random())) / 260);
    return { mid: direction().multiplyScalar(far), far };
  });
  for (let i = 0; i < MANY; i++) {
    const cloud = clouds[Math.floor((i / MANY) * clouds.length)];
    const isAlone = random() < 0.34;
    if (isAlone) direction(v).multiplyScalar(cloud.far * (0.7 + 0.8 * random()));
    else v.set(normal(), normal(), normal()).multiplyScalar(cloud.far * 0.13).add(cloud.mid);
    const far = v.length();
    if (far < 4.6) v.multiplyScalar((4.6 + random()) / far);
    v.toArray(at, i * 4);
    const size = (0.32 + 0.75 * random() ** 1.7) * Math.max(1, far / 9) ** 0.62;
    at[i * 4 + 3] = size;
    q.set(normal(), normal(), normal(), normal()).normalize().toArray(turn, i * 4);
    const old = random() < 0.2 ? 1 : 0;
    // kind, old, how far its light has aged, how bright
    about.set([Math.floor(random() * 4), old, random(), 0.55 + 0.75 * random() ** 2], i * 4);
  }
  geometry.setAttribute("at", new THREE.InstancedBufferAttribute(at, 4));
  geometry.setAttribute("turn", new THREE.InstancedBufferAttribute(turn, 4));
  geometry.setAttribute("about", new THREE.InstancedBufferAttribute(about, 4));
  geometry.instanceCount = MANY;
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    ...added,
    uniforms: field,
    vertexShader: `attribute vec4 at, turn, about; varying vec3 from, to; varying vec4 mine; varying float px;
uniform float high;
vec3 unspin(vec4 q, vec3 v){ q.xyz = -q.xyz; return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void main(){
  float r = at.w * .5;
  vec3 z = normalize(cameraPosition - at.xyz), x = normalize(cross(vec3(.03, 1., .02), z)), y = cross(z, x);
  float far = length(cameraPosition - at.xyz);
  px = r * high * 1.6 / far;
  float grow = max(1., 1.6 / px); // never smaller than a point
  vec3 p = at.xyz + (x * position.x + y * position.y) * r * 1.04 * grow;
  from = unspin(turn, (cameraPosition - at.xyz) / r); to = unspin(turn, (p - at.xyz) / r);
  mine = vec4(about.xyz, about.w / (grow * grow));
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  if (far < r * 1.3) gl_Position = vec4(2., 2., 2., 1.);
}`,
    fragmentShader: `varying vec3 from, to; varying vec4 mine; varying float px;
${GLSL}${GALAXY}
uniform float shine;
void main(){
  vec3 d = normalize(to - from);
  float blur = clamp(log2(${isSmall ? "512." : "1024."} / max(px * 2., 1.)), 0., 7.);
  vec3 c = through(from + d * max(dot(-from, d) - 1.2, 0.), d, mine.x, blur, px > 60. ? 9 : px > 14. ? 5 : 3, .5, mine.y);
  float grey = dot(c, vec3(.4, .4, .2));
  c = mix(vec3(grey), c, 1.35);
  c *= mix(vec3(1.), mix(vec3(1.25, .74, .46), vec3(.72, .92, 1.35), step(.5, mine.z)), .42);
  gl_FragColor = vec4(max(c, 0.) * mine.w * shine * .95, 0.);
}` }));
  mesh.frustumCulled = false;
  fieldScene.add(mesh);
}

// ---- threads of galaxies up to the edge
const knots = Array.from({ length: 270 }, () => direction().multiplyScalar(EDGE * 0.97 * Math.cbrt(0.004 + 0.996 * random())));
const threads = knots.flatMap((a, i) => knots.map((b, k) => [a.distanceTo(b), k]).sort((p, q) => p[0] - q[0]).slice(1, 4).filter(([, k]) => k > i || random() < 0.4).map(([, k]) => [a, knots[k], direction()]));
export const web = createPoints(isSmall ? 40000 : 110000, (i, at, tone) => {
  const [a, b, c] = threads[Math.floor(random() * threads.length)];
  const isKnot = random() < 0.26, t = isKnot ? 0 : random();
  const wide = EDGE * (isKnot ? 0.013 : 0.005 + 0.004 * Math.sin(t * Math.PI));
  v.lerpVectors(a, b, t).addScaledVector(c, Math.sin(t * Math.PI) * a.distanceTo(b) * 0.14);
  v.x += normal() * wide; v.y += normal() * wide; v.z += normal() * wide;
  if (v.length() > EDGE) v.setLength(EDGE * (0.97 + 0.03 * random()));
  v.toArray(at, i * 3);
  const hue = random(), strong = isKnot ? 1 : 0.45;
  const [r, g, bl] = isKnot ? [1, 0.72, 0.42] : hue < 0.55 ? [0.42, 0.58, 1.05] : hue < 0.8 ? [0.8, 0.42, 0.95] : [0.95, 0.8, 0.7];
  tone.set([r * strong, g * strong, bl * strong, EDGE * 0.0011 * (0.6 + 1.6 * random() ** 5)], i * 4);
});
export const webScene = new THREE.Scene();
webScene.add(web.points);

// ---- a photograph of the galaxies, which every grain of the last beach carries inside
export const deep = new THREE.WebGLRenderTarget(1024, 1024, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.MirroredRepeatWrapping, wrapT: THREE.MirroredRepeatWrapping });
export function photograph() {
  const eye = new THREE.PerspectiveCamera(48, 1, 0.1, 5000);
  eye.position.set(3, 14, 26);
  eye.lookAt(0, 0, 0);
  const before = world.high.value;
  world.high.value = 1024;
  field.shine.value = 1.6;
  renderer.setRenderTarget(deep);
  renderer.clear();
  renderer.render(fieldScene, eye);
  field.shine.value = 1;
  world.high.value = before;
}
