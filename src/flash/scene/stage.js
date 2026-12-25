// The camera, the film in it and the order of things: clouds, land, the mirror in the sea, the flashes, the wet air in between, the rain before the lens.
import * as THREE from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { boltLook } from "./bolts.js";
import { seaLook } from "./land.js";
import { buildRain, rainLook } from "./rain.js";
import { BASE, sky } from "./sky.js";
import { GLSL, LAMPS, world } from "./world.js";

export const canvas = document.querySelector("#storm");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setClearColor(0x000000, 0);
renderer.autoClear = false;
export const camera = new THREE.PerspectiveCamera(46, 1, 1, 9000);
const under = new THREE.PerspectiveCamera(46, 1, 1, 9000);
/** land: solid things. air: what glows in the air. bolts: the flashes. sea: only seen by the real eye. */
export const land = new THREE.Scene();
export const air = new THREE.Scene();
export const bolts = new THREE.Scene();
export const sea = new THREE.Scene();
export const front = new THREE.Scene();
const rain = new THREE.Scene();
rain.add(buildRain(innerWidth < 700 ? 2600 : 5200));

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const VERTEX = "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const target = (options) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, ...options });
const raw = target({ samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
const clouds = target({ depthBuffer: false });
const softer = target({ depthBuffer: false });
const mirror = target({});
const flashes = target({ depthBuffer: false });
const hazy = target({ depthBuffer: false });
const drops = target({ depthBuffer: false });
seaLook.mirror.value = mirror.texture;
seaLook.sky.value = softer.texture;

const pass = (fragmentShader, uniforms, set = {}) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VERTEX, fragmentShader, ...set });
/** Takes the grain out of the clouds. */
const soften = pass(`varying vec2 uv_; uniform sampler2D picture; uniform vec2 dot_;
void main(){ vec4 c = texture2D(picture, uv_) * .25;
for (int i = 0; i < 4; i++) { float a = float(i) * 1.5708; vec2 d = vec2(cos(a), sin(a)); c += texture2D(picture, uv_ + d * dot_ * 1.2) * .115; c += texture2D(picture, uv_ + vec2(d.x - d.y, d.x + d.y) * dot_ * 1.3) * .0725; }
gl_FragColor = c; }`, { picture: { value: clouds.texture }, dot_: { value: new THREE.Vector2() } });

export const haze = pass(`varying vec2 uv_;
uniform sampler2D picture, depth, clouds, flashes; uniform mat4 back; uniform float thick;
${GLSL}
void main(){
  float z = texture2D(depth, uv_).r;
  vec4 at = back * vec4(vec3(uv_, z) * 2. - 1., 1.); at.xyz /= at.w;
  vec3 ray = at.xyz - eye; float far = length(ray); ray /= far;
  vec3 above = texture2D(clouds, uv_).rgb, c;
  if (z >= 1.) { c = above; far = 2600.; }
  else {
    c = texture2D(picture, uv_).rgb;
    vec3 p = at.xyz;
    // The mountain goes up into the clouds, and rain hangs before all that is far.
    float wisp = texture2D(noise, p.xy * .0021 + time * .002).r + .5 * texture2D(noise, p.xy * .0083 - time * .004).g;
    float into = smoothstep(${BASE - 170}., ${BASE + 30}., p.y + (wisp - .75) * 210.);
    float veil = 1. - exp(-pow(far / 1250., 1.7) * (.55 + .5 * wet));
    // Banks of mist lie on the slope.
    float bank = smoothstep(.62, 1.15, wisp) * smoothstep(20., 120., p.y) * .30 * wet;
    vec3 mist = vec3(.028,.033,.058) + glow * .42 * mix(vec3(1.), VIOLET, .85);
    c = mix(c, mist, clamp(bank * smoothstep(120., 500., far), 0., 1.));
    c = mix(c, mist * 1.05, veil * (p.y < .5 ? mix(.72, 1., smoothstep(700., 2300., far)) : 1.));
    c = mix(c, above, into);
  }
  // Every light hangs in the wet air.
  for (int i = 0; i < ${LAMPS}; i++) {
    if (i >= lampCount) break;
    if (lampAt[i].w < 0.) continue;
    vec3 v = lampAt[i].xyz - eye; float b = dot(v, ray), size = lampAt[i].w * .6 + 6., q = sqrt(max(dot(v, v) - b * b, 0.) + size * size);
    float s = (atan((far - b) / q) + atan(b / q)) / q;
    c += lampIs[i] * mix(vec3(.80,.72,1.), VIOLET, clamp(q / 200., 0., .9)) * s * thick * exp(-q * .0016) * (.35 + .65 * wet) * smoothstep(${BASE + 260}., ${BASE - 60}., lampAt[i].y);
  }
  vec4 f = texture2D(flashes, uv_);
  c = c * (1. - clamp(f.a, 0., 1.)) + f.rgb;
  gl_FragColor = vec4(c, 1.);
}`, { ...world, picture: { value: raw.texture }, depth: { value: raw.depthTexture }, clouds: { value: softer.texture }, flashes: { value: flashes.texture }, back: { value: new THREE.Matrix4() }, thick: { value: 0.10 } });

export const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.40, 0.72, 1.0);

export const lens = {
  picture: { value: hazy.texture }, drops: { value: drops.texture }, clock: { value: 0 }, light: { value: 1 }, shape: { value: 1 }, wideGlow: { value: new THREE.Vector3() },
};
const print = pass(`varying vec2 uv_; uniform sampler2D picture, drops; uniform float clock, light, shape; uniform vec3 wideGlow;
vec3 film(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
void main(){
  vec4 w = texture2D(drops, uv_);
  vec2 d = uv_ - .5; vec2 e = d * vec2(min(shape, 1.), min(1. / shape, 1.) * .5 + .5); float r = dot(e, e);
  vec2 off = w.a > .001 ? w.xy / vec2(max(shape, 1.), max(1. / shape, 1.)) : vec2(0.);
  vec2 u = clamp(uv_ + off, .003, .997);
  vec3 c = vec3(texture2D(picture, u - d * r * .0026).r, texture2D(picture, u).g, texture2D(picture, u + d * r * .0026).b);
  c = mix(c, c * 1.2 + (vec3(.075,.088,.135) + wideGlow * 7.) * w.z / max(w.a, .001), w.a);
  c *= 1. - smoothstep(.12, .62, r) * .55;
  c = film(c * light);
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .5);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(clock * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .026 * (1. - .5 * c), 1.);
}`, lens);

export let W = 1, H = 1;
export function fit({ W: w, H: h, ratio }) {
  [W, H] = [w, h];
  renderer.setPixelRatio(ratio);
  renderer.setSize(W, H, false);
  const [x, y] = [Math.round(W * ratio), Math.round(H * ratio)];
  for (const one of [raw, flashes, hazy, drops]) one.setSize(x, y);
  mirror.setSize(Math.round(x * 0.4), Math.round(y * 0.4));
  const share = Math.min(0.5, 470 / Math.max(x, y));
  const [cx, cy] = [Math.round(x * share), Math.round(y * share)];
  clouds.setSize(cx, cy);
  softer.setSize(cx, cy);
  soften.uniforms.dot_.value.set(1 / cx, 1 / cy);
  bloom.setSize(x >> 1, y >> 1);
  boltLook.shape.value.set(x, y);
  boltLook.thin.value = ratio;
  rainLook.shape.value.set(x, y);
  lens.shape.value = W / H;
  camera.aspect = W / H;
}

const skipped = new Set();
const run = (material, to) => {
  if (skipped.has(material)) return;
  quad.material = material;
  renderer.setRenderTarget(to);
  renderer.render(quad, flat);
};
const flip = new THREE.Matrix4().makeScale(1, -1, 1);
/** Turned a second time, so that the faces of things still look outwards. */
const sideways = new THREE.Matrix4().makeScale(-1, 1, 1);
export function draw(dt) {
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  world.eye.value.copy(camera.position);
  const back = new THREE.Matrix4().multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
  sky.uniforms.back.value.copy(back);
  sky.uniforms.frame.value = (sky.uniforms.frame.value + 1) % 64;
  haze.uniforms.back.value.copy(back);
  seaLook.skyBy.value.multiplyMatrices(camera.projectionMatrix, new THREE.Matrix4().extractRotation(camera.matrixWorldInverse));
  rainLook.turn.value.setFromMatrix4(camera.matrixWorld);
  run(sky, clouds);
  run(soften, softer);

  // What the sea shows: the same things, seen from below it.
  under.projectionMatrix.multiplyMatrices(sideways, camera.projectionMatrix);
  under.projectionMatrixInverse.copy(under.projectionMatrix).invert();
  under.matrixWorldInverse.multiplyMatrices(camera.matrixWorldInverse, flip);
  under.matrixWorld.copy(under.matrixWorldInverse).invert();
  under.matrixAutoUpdate = under.matrixWorldAutoUpdate = false;
  seaLook.mirrorBy.value.multiplyMatrices(under.projectionMatrix, camera.matrixWorldInverse).multiply(flip);
  renderer.setRenderTarget(mirror);
  renderer.clear();
  for (const one of land.children) one.userData.thin?.(0.35);
  renderer.render(land, under);
  for (const one of land.children) one.userData.thin?.(1);
  renderer.render(air, under);
  // The depth of the real picture does not count down there, and three.js must not touch it before it has its size.
  boltLook.depth.value = null;
  boltLook.isMirror.value = 1;
  renderer.render(bolts, under);
  boltLook.isMirror.value = 0;

  renderer.setRenderTarget(raw);
  renderer.clear();
  renderer.render(land, camera);
  renderer.render(sea, camera);
  renderer.render(air, camera);
  boltLook.depth.value = raw.depthTexture;
  renderer.setRenderTarget(flashes);
  renderer.clear();
  renderer.render(bolts, camera);
  renderer.render(front, camera);
  run(haze, hazy);
  if (!skipped.has(bloom)) bloom.render(renderer, null, hazy, dt, false);
  renderer.setRenderTarget(drops);
  renderer.clear();
  renderer.render(rain, camera);
  run(print, null);
}
export const parts = { land, air, bolts, sea, front, rain, sky, haze, bloom, print, skipped };
