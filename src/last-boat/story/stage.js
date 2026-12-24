// The picture: a scene drawn into depth and colour, then the fog laid through it with every light that hangs in it.
import * as THREE from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

export const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const canvas = document.querySelector("#sea");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setClearColor(0x000000, 1);
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(38, 1, 0.5, 600);

export const LIGHTS = 10;
/** The first lights are lanterns and hang in the fog. The others are only the glow of windows on what stands near them. */
const HALOS = 7;
const noise = (() => {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < 4; k++) {
    const sum = new Float32Array(size * size);
    for (let cells = 8, weight = 1; cells <= 128; cells *= 2, weight *= 0.52) {
      const grid = Float32Array.from({ length: cells * cells }, random);
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const [u, v] = [(x / size) * cells, (y / size) * cells];
          const [i, j] = [Math.floor(u), Math.floor(v)];
          const [a, b] = [u - i, v - j].map((f) => f * f * (3 - 2 * f));
          const at = (p, q) => grid[(q % cells) * cells + (p % cells)];
          sum[y * size + x] += weight * ((at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b);
        }
      }
    }
    const [low, high] = sum.reduce(([l, h], v) => [Math.min(l, v), Math.max(h, v)], [9, -9]);
    sum.forEach((v, i) => (data[i * 4 + k] = (255 * (v - low)) / (high - low)));
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
})();

/** What everything on the stage knows: the time, the lamp, the small lights, the ring of the bell and the morning. */
export const world = {
  time: { value: 0 },
  noise: { value: noise },
  lightAt: { value: Array.from({ length: LIGHTS }, () => new THREE.Vector3(0, -50, 0)) },
  lightIs: { value: Array.from({ length: LIGHTS }, () => new THREE.Vector3()) },
  lampAt: { value: new THREE.Vector3() },
  lampTo: { value: new THREE.Vector3(0, -0.2, -1) },
  lamp: { value: 1 },
  wide: { value: 0.062 },
  ring: { value: new THREE.Vector4(0, 0, 0, 0) },
  dawn: { value: 0 },
  eye: { value: camera.position },
};

export const GLSL = `
uniform float time, lamp, wide, dawn;
uniform sampler2D noise;
uniform vec3 lightAt[${LIGHTS}], lightIs[${LIGHTS}];
uniform vec3 lampAt, lampTo, eye;
uniform vec4 ring;
const vec3 SUN = normalize(vec3(.30, .075, -1.));
const vec3 LAMP = vec3(1., .80, .50);
float n2(vec2 p){ return texture2D(noise, p).r; }
vec3 skyAt(vec3 d){
  float y = max(d.y, 0.);
  vec3 night = mix(vec3(.030,.058,.072), vec3(.006,.013,.022), smoothstep(0., .5, y));
  float a = max(dot(d, SUN), 0.);
  vec3 morning = mix(vec3(.52,.21,.12), vec3(.13,.16,.27), smoothstep(-.02, .26, y));
  morning = mix(morning, vec3(.035,.070,.17), smoothstep(.15, .7, y));
  morning += vec3(1.,.36,.10) * pow(a, 12.) * .30 + vec3(1.,.62,.3) * pow(a, 220.) * .7;
  return mix(night, morning, dawn);
}
vec3 lampOn(vec3 p, vec3 n, out float cone){
  vec3 v = p - lampAt;
  float along = dot(v, lampTo);
  float off = length(v - lampTo * along);
  float w = .5 + along * wide;
  cone = along > 0. ? exp(-2.2 * off * off / (w * w)) : 0.;
  return LAMP * lamp * cone * (.35 + .65 * max(dot(n, -normalize(v)), 0.)) * 150. / (10. + along);
}
vec3 lit(vec3 p, vec3 n){
  vec3 c = mix(vec3(.010,.019,.026), vec3(.030,.055,.075), n.y * .5 + .5);
  c = mix(c, mix(vec3(.085,.070,.095), vec3(.12,.15,.24), n.y * .5 + .5), dawn);
  c += dawn * vec3(1.25,.50,.20) * max(dot(n, SUN) + .12, 0.);
  for (int i = 0; i < ${LIGHTS}; i++) {
    vec3 v = lightAt[i] - p; float d = dot(v, v);
    c += lightIs[i] * (.25 + .75 * max(dot(n, v / sqrt(d + .01)), 0.)) / (1.2 + d * .55);
  }
  float cone;
  return c + lampOn(p, n, cone);
}`;

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const VERTEX = "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const target = (options) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, ...options });
const raw = target({ samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
const hazy = target({ depthBuffer: false });

const fog = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: { ...world, picture: { value: raw.texture }, depth: { value: raw.depthTexture }, back: { value: new THREE.Matrix4() }, thick: { value: 1 }, glare: { value: 0 } },
  vertexShader: VERTEX,
  fragmentShader: `varying vec2 uv_;
uniform sampler2D picture, depth; uniform mat4 back; uniform float thick, glare;
${GLSL}
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  float z = texture2D(depth, uv_).r;
  vec4 at = back * vec4(vec3(uv_, z) * 2. - 1., 1.); at.xyz /= at.w;
  vec3 ray = at.xyz - eye; float far = length(ray); ray /= far;
  bool isSky = z >= 1.;
  vec3 c = isSky ? skyAt(ray) : texture2D(picture, uv_).rgb;
  float j = hash(gl_FragCoord.xy + fract(time) * 61.);
  if (isSky) {
    far = 420.;
    vec2 s = ray.xz / (ray.y + .12);
    float cloud = n2(s * .05 + time * .0012) * .6 + n2(s * .13 - time * .002) * .4;
    c = mix(c, c * (.55 + cloud * 1.0) + dawn * vec3(1.,.30,.16) * smoothstep(.45,.9,cloud) * .34 * smoothstep(.0,.25,ray.y), .85);
    float disc = smoothstep(.99885, .99900, dot(ray, SUN));
    c = mix(c, vec3(5., 2.7, 1.1), disc * dawn);
  }
  // Fog in banks: eight layers that drift at their own pace.
  float clear = 1., lay = 0.;
  vec3 mist = mix(vec3(.016,.034,.044), vec3(.30,.19,.19), dawn);
  mist += dawn * vec3(1.,.40,.14) * pow(max(dot(ray, SUN), 0.), 10.) * .28;
  for (int i = 0; i < 8; i++) {
    float d = 38. * pow(1.33, float(i)) * (.93 + .14 * j);
    if (d > far) break;
    vec3 p = eye + ray * d;
    float low = exp(-max(p.y, 0.) * .055);
    vec2 q = p.xz * .0075 + vec2(p.y * .012, p.y * .02) + vec2(time * .0035, float(i) * .37);
    float bank = smoothstep(.28, .82, n2(q) * .65 + n2(q * 2.7 + 3.1) * .35);
    float a = 1. - exp(-thick * low * (.02 + bank * .50));
    lay += clear * a; clear *= 1. - a;
  }
  float veil = (1. - exp(-pow(far / 175., 2.) * thick)) * (isSky ? exp(-max(ray.y, 0.) * 7.) : 1.);
  lay += clear * veil; clear *= 1. - veil;
  c = c * clear + mist * lay;

  // The lamp cuts through the fog.
  if (lamp > .001) {
    vec3 w = eye - lampAt; float b = dot(ray, lampTo), d0 = dot(ray, w), e0 = dot(lampTo, w), k = max(1. - b * b, .0005);
    float mid = (b * e0 - d0) / k, along = clamp((e0 - b * d0) / k, 0., 130.);
    float half_ = min((.6 + along * wide) * 1.9 / sqrt(k), 46.);
    float from = max(mid - half_, 0.), to = min(mid + half_, far), sum = 0.;
    if (to > from) {
      float dt = (to - from) / 14.;
      for (int i = 0; i < 14; i++) {
        vec3 p = eye + ray * (from + (float(i) + j) * dt);
        vec3 v = p - lampAt; float a = dot(v, lampTo); if (a < 0.) continue;
        float r = length(v - lampTo * a), wd = .42 + a * wide;
        float dust = .35 + 1.25 * smoothstep(.25, .85, n2(p.xz * .018 + vec2(time * .010, p.y * .03)) * .6 + n2(p.xy * .05 - time * .014) * .4);
        sum += exp(-2.4 * r * r / (wd * wd)) * dust * dt * exp(-a * .012) / (1.8 + a * .16);
      }
      c += LAMP * lamp * sum * .20 * (.35 + thick);
    }
  }
  // Each small light wears a halo.
  for (int i = 0; i < ${HALOS}; i++) {
    vec3 v = lightAt[i] - eye; float b = dot(v, ray), q = sqrt(max(dot(v, v) - b * b, .012));
    float s = (atan((far - b) / q) + atan(b / q)) / q;
    c += lightIs[i] * s * .0036 * (.25 + thick) * exp(-length(v) * .006 * thick) * (1. - .75 * dawn);
  }
  { vec3 v = lampAt - eye; float b = dot(v, ray), q = sqrt(max(dot(v, v) - b * b, .05));
    c += LAMP * lamp * ((atan((far - b) / q) + atan(b / q)) / q) * (.05 + glare * .5) * (.25 + thick); }
  // The bell is a ring that runs over the water.
  if (ring.w > .001 && ray.y < -.001) {
    vec3 p = eye - ray * eye.y / ray.y; float r = length(p.xz - ring.xy), g = exp(-pow((r - ring.z) * .55, 2.)) + .35 * exp(-pow((r - ring.z + 5.) * .35, 2.));
    c += vec3(1.,.74,.40) * g * ring.w * .28 * (isSky ? 0. : 1.);
  }
  gl_FragColor = vec4(c, 1.);
}`,
});

const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.42, 0.62, 0.7);

export const lens = {
  picture: { value: hazy.texture },
  time: world.time,
  dawn: world.dawn,
  dark: { value: 1 },
  shape: { value: 1 },
};
const print = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: lens,
  vertexShader: VERTEX,
  fragmentShader: `varying vec2 uv_; uniform sampler2D picture; uniform float time, dark, shape, dawn;
vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec2 d = uv_ - .5; float r = dot(d * vec2(min(shape, 1.), 1.), d * vec2(min(shape, 1.), 1.));
  vec3 c = vec3(texture2D(picture, uv_ - d * r * .0022).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + d * r * .0022).b);
  c *= 1. - smoothstep(.1, .75, r) * .55;
  c = film(c * mix(1.5, 1.15, dawn) * (1. - dark));
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .28);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .022, 1.);
}`,
});

export let W = 1;
export let H = 1;
let ratio = Math.min(devicePixelRatio || 1, 2);
export function fit() {
  W = innerWidth;
  H = innerHeight;
  renderer.setPixelRatio(ratio);
  renderer.setSize(W, H, false);
  const [w, h] = [Math.round(W * ratio), Math.round(H * ratio)];
  raw.setSize(w, h);
  hazy.setSize(w, h);
  bloom.setSize(w, h);
  camera.aspect = W / H;
  lens.shape.value = W / H;
}

let isHeld = false;
/** For the preview: every pixel, however long it takes. */
export function sharpen() {
  isHeld = true;
  ratio = 2;
  fit();
}

let spent = 0;
let counted = 0;
/** A slow machine gets fewer pixels until it keeps up. */
export function measure(dt) {
  if (isHeld) return;
  spent += dt;
  if (++counted < 45) return;
  if (spent / counted > 0.03 && ratio > 0.7) {
    ratio = Math.max(0.7, ratio * 0.8);
    fit();
  }
  spent = counted = 0;
}

const pass = (material, to) => {
  quad.material = material;
  renderer.setRenderTarget(to);
  renderer.render(quad, flat);
};
export const haze = fog.uniforms;
export function draw(dt) {
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  fog.uniforms.back.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
  renderer.setRenderTarget(raw);
  renderer.render(scene, camera);
  pass(fog, hazy);
  bloom.render(renderer, null, hazy, dt, false);
  pass(print, null);
}
