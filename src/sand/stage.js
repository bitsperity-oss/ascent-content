// The picture: what the light is like, the passes one after the other, and the print at the end.
import * as THREE from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { clamp, mix, smooth } from "../../shared/together/film.js";

export const canvas = document.querySelector("#beach");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setClearColor(0x000000, 0);
renderer.autoClear = false;
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 1500);

/** Tiling noise: r soft clouds, g single grains, b lace (the distance to the wall of a bubble), a soft clouds again. */
const noise = (() => {
  const size = 512;
  const data = new Uint8Array(size * size * 4);
  let seed = 11;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const k of [0, 3]) {
    const sum = new Float32Array(size * size);
    for (let cells = 8, weight = 1; cells <= 128; cells *= 2, weight *= 0.55) {
      const grid = Float32Array.from({ length: cells * cells }, random);
      const step = size / cells;
      for (let y = 0; y < size; y++) {
        const j = Math.floor(y / step), b0 = y / step - j, b = b0 * b0 * (3 - 2 * b0);
        for (let x = 0; x < size; x++) {
          const i = Math.floor(x / step), a0 = x / step - i, a = a0 * a0 * (3 - 2 * a0);
          const i1 = (i + 1) % cells, j1 = (j + 1) % cells;
          sum[y * size + x] += weight * ((grid[j * cells + i] * (1 - a) + grid[j * cells + i1] * a) * (1 - b) + (grid[j1 * cells + i] * (1 - a) + grid[j1 * cells + i1] * a) * b);
        }
      }
    }
    let low = 9, high = -9;
    for (const v of sum) (low = Math.min(low, v)), (high = Math.max(high, v));
    sum.forEach((v, i) => (data[i * 4 + k] = (255 * (v - low)) / (high - low)));
  }
  for (let i = 0; i < size * size; i++) data[i * 4 + 1] = random() * 255;
  // Bubbles of two sizes.
  const lace = new Float32Array(size * size);
  for (const [cells, weight] of [[20, 0.62], [46, 0.38]]) {
    const points = Array.from({ length: cells * cells }, () => [random(), random()]);
    const step = size / cells;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const u = x / step, v = y / step, i = Math.floor(u), j = Math.floor(v);
      let a = 9, b = 9;
      for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) {
        const [px, py] = points[((j + q + cells) % cells) * cells + ((i + p + cells) % cells)];
        const d = Math.hypot(i + p + px - u, j + q + py - v);
        if (d < a) (b = a), (a = d);
        else if (d < b) b = d;
      }
      lace[y * size + x] += weight * clamp((b - a) * 1.7);
    }
  }
  lace.forEach((v, i) => (data[i * 4 + 2] = 255 * v));
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
})();

const vec = (...v) => ({ value: new THREE.Vector3(...v) });
/** What everything on the beach knows about the light. */
export const world = {
  time: { value: 0 },
  noise: { value: noise },
  eye: { value: camera.position },
  sunDir: vec(0, 1, 0),
  sunCol: vec(),
  zenith: vec(),
  horizon: vec(),
  glow: vec(),
  night: { value: 0 },
  /** Where the green light stands on the sand: x, z, radius, how bright. */
  pool: { value: new THREE.Vector4(0, 0, 1, 0) },
  lampAt: vec(0, 6, 0),
  lamp: { value: 0 },
  /** Where the two golden beams look, as an angle, and how bright they are. */
  beams: { value: new THREE.Vector2(0, 0) },
  /** 0 the world has a sky, 1 it lies in a glass box in a dark room. */
  boxed: { value: 0 },
  shadowMap: { value: null },
  shadowMat: { value: new THREE.Matrix4() },
};

const HOURS = [
  { at: 0, high: 19, side: -40, sun: [3.05, 2.1, 1.22], zenith: [0.1, 0.27, 0.5], horizon: [0.66, 0.56, 0.44], glow: [0.7, 0.42, 0.2] },
  { at: 0.35, high: 12, side: -32, sun: [2.9, 1.5, 0.66], zenith: [0.075, 0.17, 0.36], horizon: [0.78, 0.44, 0.27], glow: [1.0, 0.42, 0.15] },
  { at: 0.65, high: 4.5, side: -24, sun: [1.5, 0.52, 0.24], zenith: [0.018, 0.055, 0.155], horizon: [0.33, 0.155, 0.185], glow: [1.25, 0.36, 0.12] },
  { at: 1, high: 8, side: 30, sun: [0.018, 0.04, 0.06], zenith: [0.0022, 0.0085, 0.026], horizon: [0.0075, 0.036, 0.062], glow: [0.004, 0.02, 0.03] },
];
/** Sets the hour, 0 a bright late afternoon, 1 night. */
export function setHour(t) {
  let i = 0;
  while (i < HOURS.length - 2 && t > HOURS[i + 1].at) i++;
  const [a, b] = [HOURS[i], HOURS[i + 1]];
  const k = clamp((t - a.at) / (b.at - a.at));
  const of = (key) => a[key].map((v, n) => mix(v, b[key][n], k));
  // The sun goes down, and the moon does not walk across the sky to take its place.
  const last = i === 2;
  const high = (last ? mix(4.5, 2, smooth(k * 2)) + smooth(k * 2 - 1) * 20 : mix(a.high, b.high, k)) * (Math.PI / 180);
  const side = (last ? (k < 0.5 ? a.side : b.side) : mix(a.side, b.side, k)) * (Math.PI / 180);
  const dim = last ? Math.abs(1 - k * 2) ** 0.7 : 1;
  world.sunDir.value.set(Math.sin(side) * Math.cos(high), Math.sin(high), -Math.cos(side) * Math.cos(high));
  world.sunCol.value.set(...of("sun")).multiplyScalar(last && k < 0.5 ? dim * 1.0 : dim);
  world.zenith.value.set(...of("zenith"));
  world.horizon.value.set(...of("horizon"));
  world.glow.value.set(...of("glow")).multiplyScalar(last ? 1 - smooth(k * 1.4) * 0.8 : 1);
  world.night.value = smooth((t - 0.6) / 0.4);
}

export const GLSL = `
uniform float time, night, lamp, boxed;
uniform sampler2D noise, shadowMap;
uniform mat4 shadowMat;
uniform vec3 eye, sunDir, sunCol, zenith, horizon, glow, lampAt;
uniform vec4 pool; uniform vec2 beams;
const vec3 TEAL = vec3(.045,.92,.78);
const vec3 GOLD = vec3(1.,.62,.20);
float rand(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 skyAt(vec3 d){
  float y = max(d.y, 0.);
  vec3 c = mix(horizon, zenith, 1. - exp(-y * 3.4));
  float a = max(dot(d, sunDir), 0.);
  c += glow * (pow(a, 5.) * .30 + pow(a, 40.) * .55);
  return c * (1. - boxed);
}
vec3 skyFull(vec3 d){
  vec3 c = skyAt(d);
  vec2 s = d.xz / (max(d.y, 0.) + .16);
  float w = texture2D(noise, s * vec2(.035,.07) + time * .0007).r * .65 + texture2D(noise, s * vec2(.09,.2) - time * .001).a * .35;
  float cloud = smoothstep(.50, .86, w) * smoothstep(.0, .12, d.y);
  float a = max(dot(d, sunDir), 0.);
  vec3 lit = horizon * 1.15 + sunCol * (.10 + .5 * pow(a, 8.));
  c = mix(c, lit * (1. - boxed), cloud * mix(.62, .25, night));
  return c;
}
/** What reaches a place besides the sun: sky, the green light, the lamp and its two beams. */
vec3 softLight(vec3 p, vec3 n){
  vec3 c = mix(horizon * .34 + sunCol * .035, zenith * .75 + horizon * .32, n.y * .5 + .5) * (1. - boxed * .72);
  c += night * vec3(.010,.026,.040) * (n.y * .5 + .5);
  if (pool.w > 0.) {
    float far = length(p.xz - pool.xy);
    float ring = far / pool.z;
    c += TEAL * pool.w * (smoothstep(1.08, .86, ring) * .75 * (.3 + .7 * max(n.y, 0.)) + .34 / (1. + pow(max(far - pool.z * .7, 0.), 2.) * .42));
  }
  if (lamp + beams.y <= 0.) return c;
  vec3 v = lampAt - p; float d = length(v); v /= d;
  c += GOLD * lamp * (5.5 + boxed * 9.) * max(dot(n, v) * .8 + .2, 0.) / (5. + d * d * .55);
  float turn = atan(-v.x, -v.z) - beams.x;
  float off = abs(mod(turn + 1.5708, 3.14159) - 1.5708);
  c += GOLD * beams.y * exp(-off * off * 28.) * smoothstep(1.5, 7., d) * .42 / (1. + d * .03);
  return c;
}
float sunOn(vec3 p){
  vec4 q = shadowMat * vec4(p, 1.); vec3 s = q.xyz / q.w * .5 + .5;
  if (s.x < .002 || s.y < .002 || s.x > .998 || s.y > .998) return 1.;
  float sum = 0., turn = rand(gl_FragCoord.xy) * 6.28;
  for (int i = 0; i < 6; i++) { float a = turn + float(i) * 2.4; sum += step(s.z - .0007, texture2D(shadowMap, s.xy + vec2(cos(a), sin(a)) * .0011 * sqrt(float(i) + .4)).r); }
  return sum / 6.;
}
vec3 haze(vec3 c, vec3 p){
  vec3 v = p - eye; float d = length(v); v /= d;
  float k = 1. - exp(-pow(max(d - 12., 0.) / mix(95., 210., night), 1.25));
  return mix(c, skyAt(normalize(vec3(v.x, .015, v.z))), k * (1. - boxed));
}`;

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
export const VERTEX = "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }";
export const pass = (material, to) => {
  quad.material = material;
  renderer.setRenderTarget(to);
  renderer.render(quad, flat);
};
const target = (options) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, ...options });
const raw = target({ samples: 4 });
export const mirror = target({ samples: 0 });

// The shadow of everybody who stands on the beach, as the sun sees it.
const shade = new THREE.WebGLRenderTarget(1024, 1024, { depthTexture: new THREE.DepthTexture(1024, 1024, THREE.UnsignedIntType) });
shade.depthTexture.minFilter = shade.depthTexture.magFilter = THREE.NearestFilter;
world.shadowMap.value = shade.depthTexture;
const sunEye = new THREE.OrthographicCamera(-11, 11, 9, -9, 1, 80);
const onlyDepth = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide });
export const SHADOW = 1;
/** Things on this layer are seen by the mirror of the wet sand too. */
export const MIRRORED = 2;
const inMirror = new THREE.PerspectiveCamera();

const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.3, 0.7, 1.0);
// A single saturated sample used to spread over a whole side of the
// picture for one frame. Bound the glow *before* it enters the mip chain.
// The sun reaches 9 scene units. Preserve the colour of the lantern.
bloom.materialHighPassFilter.fragmentShader = `
  uniform sampler2D tDiffuse;
  uniform float luminosityThreshold, smoothWidth;
  varying vec2 vUv;
  void main() {
    vec3 light = texture2D(tDiffuse, vUv).rgb;
    if (any(isnan(light)) || any(isinf(light))) light = vec3(0.);
    light = max(vec3(0.), light);
    light *= 16. / max(16., max(light.r, max(light.g, light.b)));
    float open = smoothstep(luminosityThreshold, luminosityThreshold + smoothWidth, luminance(light));
    gl_FragColor = vec4(light * open, open);
  }
`;
export const lens = { picture: { value: raw.texture }, time: world.time, dark: { value: 0 }, shape: { value: 1 }, night: world.night, bright: { value: 1 }, warm: { value: 0 } };
const print = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: lens,
  vertexShader: VERTEX,
  fragmentShader: `varying vec2 uv_; uniform sampler2D picture; uniform float time, dark, shape, night, bright;
vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec2 d = uv_ - .5; vec2 o = d * vec2(min(shape, 1.35), 1.); float r = dot(o, o);
  vec3 c = vec3(texture2D(picture, uv_ - d * r * .0020).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + d * r * .0020).b);
  c *= 1. - smoothstep(.12, .95, r) * mix(.42, .62, night);
  c = film(clamp(c, 0., 32.) * bright * (1. - dark));
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .22);
  float l = dot(c, vec3(.3,.59,.11)); c = mix(vec3(l), c, 1.12);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .022, 1.);
}`,
});

export function fit({ W, H, ratio }) {
  renderer.setPixelRatio(ratio);
  renderer.setSize(W, H, false);
  const [w, h] = [Math.round(W * ratio), Math.round(H * ratio)];
  raw.setSize(w, h);
  bloom.setSize(w, h);
  mirror.setSize(Math.round(w / 2), Math.round(h / 2));
  camera.aspect = W / H;
  lens.shape.value = W / H;
}

const flip = new THREE.Matrix4();
const aside = new THREE.Matrix4().makeScale(-1, 1, 1);
const mirrored = new THREE.Vector3();
/** The height of the plane in which the wet sand mirrors. */
export const glass = { y: 0, isOn: true };
export function draw(dt, atScene = () => {}) {
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  // The sun looks at the middle of the beach.
  const { value: sun } = world.sunDir;
  sunEye.position.copy(sun).multiplyScalar(40).add({ x: 0, y: 0, z: -1 });
  sunEye.lookAt(0, 0, -1);
  sunEye.updateMatrixWorld();
  world.shadowMat.value.multiplyMatrices(sunEye.projectionMatrix, sunEye.matrixWorldInverse);
  sunEye.layers.set(SHADOW);
  scene.overrideMaterial = onlyDepth;
  renderer.setRenderTarget(shade);
  renderer.clear();
  renderer.render(scene, sunEye);
  scene.overrideMaterial = null;
  atScene("mirror");
  renderer.setRenderTarget(mirror);
  renderer.clear();
  if (glass.isOn) {
    // Turned once more from left to right, so that a front stays a front. The sand reads the picture the other way round.
    inMirror.projectionMatrix.copy(camera.projectionMatrix).premultiply(aside);
    inMirror.projectionMatrixInverse.copy(inMirror.projectionMatrix).invert();
    mirrored.set(camera.position.x, 2 * glass.y - camera.position.y, camera.position.z);
    world.eye.value = mirrored;
    flip.set(1, 0, 0, 0, 0, -1, 0, 2 * glass.y, 0, 0, 1, 0, 0, 0, 0, 1);
    inMirror.matrixAutoUpdate = false;
    inMirror.matrixWorldAutoUpdate = false;
    inMirror.matrixWorld.multiplyMatrices(flip, camera.matrixWorld);
    inMirror.matrixWorldInverse.copy(inMirror.matrixWorld).invert();
    inMirror.layers.set(MIRRORED);
    renderer.render(scene, inMirror);
    world.eye.value = camera.position;
  }
  atScene("picture");
  renderer.setRenderTarget(raw);
  renderer.clear();
  renderer.render(scene, camera);
  bloom.strength = mix(0.13, 0.3, world.night.value);
  bloom.threshold = mix(1.7, 0.85, world.night.value);
  bloom.render(renderer, null, raw, dt, false);
  pass(print, null);
}

// The sky is a dome that goes with the eye.
export const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 32), new THREE.ShaderMaterial({
  side: THREE.BackSide,
  depthWrite: false,
  uniforms: { ...world },
  vertexShader: "varying vec3 to; void main(){ to = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.); gl_Position.z = gl_Position.w * .99999; }",
  fragmentShader: `varying vec3 to; ${GLSL}
void main(){
  vec3 d = normalize(to); vec3 c = skyFull(vec3(d.x, max(d.y, 0.002), d.z));
  float a = dot(d, sunDir);
  c += sunCol * smoothstep(.99955, .99975, a) * 9. * (1. - smoothstep(.15, .5, night));
  // Stars, a few of them large, and the long cloud of all the others.
  if (night > .05) {
    float along = dot(d, normalize(vec3(.75, .28, .6))), off = dot(d, normalize(vec3(-.52, .70, .33))) - .34; vec2 m = vec2(atan(along, d.z) * .6, off);
    float fog_ = texture2D(noise, m * vec2(.55, .8) + .1).r * .6 + texture2D(noise, m * vec2(1.7, 2.3)).a * .4; float river = exp(-off * off * 26.) * smoothstep(.25, .8, fog_) * (1. - .75 * exp(-off * off * 300.) * smoothstep(.45, .65, texture2D(noise, m * vec2(1.2, 2.6) + .4).r));
    c += river * vec3(.030,.052,.075) * night * smoothstep(.04, .35, d.y) * (1. - boxed);
    vec3 q2 = d * 330.; vec3 i2 = floor(q2); float r2 = rand(i2.xy + i2.z * 9.1); c += step(.985 - river * .05, r2) * smoothstep(.45, .0, length(fract(q2) - .5)) * vec3(.10,.13,.16) * (.5 + river * 2.5) * night * smoothstep(.03, .25, d.y) * (1. - boxed);
    vec3 q = d * 160.; vec3 i = floor(q); vec3 f = fract(q) - .5; float r = rand(i.xy + i.z * 17.3);
    float on = step(.985, r); float s = rand(i.yz + i.x * 7.1);
    c += on * smoothstep(.34, .0, length(f)) * (.12 + 1.6 * pow(s, 9.)) * vec3(.75,.92,1.) * night * smoothstep(.02, .2, d.y) * (.75 + .25 * sin(time * (1. + s * 3.) + s * 40.)) * (1. - boxed);
  }
  gl_FragColor = vec4(c, 1.);
}`,
}));
sky.frustumCulled = false;
// After everything solid, so that it is only painted where one sees it.
sky.renderOrder = 50;
scene.add(sky);
