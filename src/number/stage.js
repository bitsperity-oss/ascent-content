// The picture: many worlds of very different size, drawn one behind the other by the same eye, then the lens on top.
import * as THREE from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { randomFrom } from "./heap.js";

export const canvas = document.querySelector("#picture");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setClearColor(0x000000, 1);
renderer.autoClear = false;
export const isSmall = Math.min(innerWidth, innerHeight) < 600;
export const camera = new THREE.PerspectiveCamera(34, 1, 0.01, 100);

/** Where the low sun stands. The same direction is baked into the dunes and the hand. */
export const SUN = new THREE.Vector3(-0.8, 0.36, -0.48).normalize();
const noise = (() => {
  const size = 256, random = randomFrom(12);
  const data = new Uint8Array(size * size * 4);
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
    let [low, high] = [9, -9];
    for (const v of sum) (low = Math.min(low, v)), (high = Math.max(high, v));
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
const loader = new THREE.TextureLoader();
export const tile = (address) => {
  const texture = loader.load(address);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.NoColorSpace;
  texture.anisotropy = 8;
  return { value: texture };
};

/** What every shader knows. */
export const world = {
  time: { value: 0 },
  noise: { value: noise },
  dunes: tile("dunes.webp"),
  ripples: tile("ripples.webp"),
  grains: tile("grains.webp"),
  sun: { value: SUN },
  high: { value: 800 }, // the picture in real pixels
};
export const GLSL = `
uniform float time, high;
uniform sampler2D noise, dunes, ripples, grains;
uniform vec3 sun;
float n2(vec2 p){ return texture(noise, p).r; }
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
const vec3 LIGHT = vec3(1., .885, .70);
`;

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
export const VERTEX = "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const target = (options) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, ...options });
const raw = target({ samples: isSmall ? 2 : 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
const soft = target(); // the same for worlds of light and mist, which have no edges to smooth
const seen = target({ depthBuffer: false });
const veiled = target({ depthBuffer: false }); // the picture, and in its fourth part how blurred each point is
const most = [0, 1].map(() => target({ depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }));

/** Draws a material over a whole target. */
export function fill(material, to, clear = true) {
  quad.material = material;
  renderer.setRenderTarget(to);
  if (clear) renderer.clear();
  renderer.render(quad, flat);
}
/** Draws a material over the picture, behind what comes after it. */
export function wash(material) {
  quad.material = material;
  renderer.render(quad, flat);
}

export const lens = {
  picture: { value: raw.texture },
  depth: { value: raw.depthTexture },
  time: world.time,
  near: { value: 0.1 },
  far: { value: 100 },
  sharp: { value: 1 }, // the distance that is sharp
  open: { value: 0 }, // how wide the lens is open
  rush: { value: 0 }, // how much the picture grows or shrinks while the shutter is open
  middle: { value: new THREE.Vector2(0.5, 0.58) },
  shape: { value: 1 },
};
const pass = (uniforms, fragmentShader, defines = {}) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, blending: THREE.NoBlending, uniforms, defines, vertexShader: VERTEX, fragmentShader });
const WIDEST = 0.034; // so far a point is blurred at most, as a share of the picture's height
const block = { value: 16 };
/** The shutter stays open while everything flies to one point or away from it. */
const rushing = pass(lens, `varying vec2 uv_;
uniform sampler2D picture; uniform float rush, time; uniform vec2 middle;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main(){
  float j = ign(gl_FragCoord.xy + fract(time * 3.7) * 64.);
  vec3 sum = vec3(0.); float all = 0.;
  vec2 v = uv_ - middle;
  for (int i = 0; i < 18; i++) {
    float t = (float(i) + j) / 18.;
    float w = 1. - t * .75;
    vec3 c = texture2D(picture, middle + v * (1. - rush * t)).rgb;
    sum += min(c, vec3(6.)) * w; all += w;
  }
  gl_FragColor = vec4(sum / all, 1.);
}`);
const veil = pass(lens, `varying vec2 uv_;
uniform sampler2D picture, depth; uniform float near, far, sharp, open;
void main(){
  float z = texture2D(depth, uv_).r * 2. - 1.;
  float d = 2. * near * far / (far + near - z * (far - near));
  gl_FragColor = vec4(min(texture2D(picture, uv_).rgb, vec3(9.)), clamp(abs(1. - sharp / d) * open, 0., ${WIDEST}));
}`);
// Keep the direct path in the same scene-light range as the lens.
// A subpixel face of a falling crystal can produce an isolated, extreme
// sample. Do not scatter it through the five levels of the glow.
const plain = pass(lens, `varying vec2 uv_; uniform sampler2D picture;
void main(){
  vec3 c = texture2D(picture, uv_).rgb;
  if (any(isinf(c)) || any(isnan(c))) c = vec3(0.);
  gl_FragColor = vec4(clamp(c, 0., 9.), 1.);
}`);
/** The strongest blur in each block, and then in each block and its neighbours: nothing else can reach a point. */
const strongest = pass({ from: { value: veiled.texture }, block }, `uniform sampler2D from; uniform int block;
void main(){
  ivec2 at = ivec2(gl_FragCoord.xy) * block, end = min(at + block, textureSize(from, 0));
  float m = 0.;
  for (int y = at.y; y < end.y; y++) for (int x = at.x; x < end.x; x++) m = max(m, texelFetch(from, ivec2(x, y), 0).a);
  gl_FragColor = vec4(m);
}`);
const around = pass({ from: { value: most[0].texture } }, `uniform sampler2D from;
void main(){
  ivec2 at = ivec2(gl_FragCoord.xy), end = textureSize(from, 0) - 1;
  float m = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) m = max(m, texelFetch(from, clamp(at + ivec2(x, y), ivec2(0), end), 0).r);
  gl_FragColor = vec4(m);
}`);
const blurring = pass({ from: { value: veiled.texture }, most: { value: most[1].texture }, block, shape: lens.shape, time: world.time }, `varying vec2 uv_;
uniform sampler2D from, most; uniform int block; uniform float shape, time;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main(){
  vec4 c = texture2D(from, uv_);
  float reach = texelFetch(most, ivec2(gl_FragCoord.xy) / block, 0).r + .0022;
  float j = ign(gl_FragCoord.xy + fract(time * 3.7) * 64.) * 6.283;
  vec3 sum = c.rgb; float all = 1.;
  vec2 way = vec2(cos(j), sin(j));
  const mat2 on = mat2(-.737369, .675490, -.675490, -.737369); // a golden angle further
  for (int i = 0; i < TAPS; i++) {
    float r = sqrt((float(i) + .5) / float(TAPS)) * ${WIDEST};
    if (r > reach) break;
    vec4 s = texture2D(from, uv_ + way * vec2(r / shape, r));
    // What lies in front spills over, what lies behind does not.
    float w = smoothstep(r - .0022, r + .0022, max(s.a, min(c.a, s.a + .004)));
    sum += s.rgb * w; all += w;
    way = on * way;
  }
  gl_FragColor = vec4(sum / all, 1.);
}`, { TAPS: isSmall ? 32 : 64 });

const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.4, 0.62, 0.85);
export const look = {
  picture: { value: seen.texture },
  time: world.time,
  light: { value: 1 },
  shape: lens.shape,
};
const print = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: look,
  vertexShader: VERTEX,
  fragmentShader: `varying vec2 uv_; uniform sampler2D picture; uniform float time, light, shape;
vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec2 d = uv_ - .5; float r = dot(d * vec2(min(shape, 1.), 1.), d * vec2(min(shape, 1.), 1.));
  vec3 c = vec3(texture2D(picture, uv_ - d * r * .0026).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + d * r * .0026).b);
  c *= 1. - smoothstep(.12, .8, r) * .6;
  c = film(c * light * 1.1);
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .25);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .02 * (1. - c.g * .6), 1.);
}`,
});

export function fit({ W, H, ratio }) {
  renderer.setPixelRatio(ratio);
  renderer.setSize(W, H, false);
  const [w, h] = [Math.round(W * ratio), Math.round(H * ratio)];
  raw.setSize(w, h);
  soft.setSize(w, h);
  seen.setSize(w, h);
  veiled.setSize(w, h);
  block.value = Math.ceil(WIDEST * h) + 1;
  for (const one of most) one.setSize(Math.ceil(w / block.value), Math.ceil(h / block.value));
  bloom.setSize(w, h);
  world.high.value = h;
  lens.shape.value = W / H;
  camera.aspect = W / H;
  const wide = Math.tan((34 * Math.PI) / 360); // the short side of the picture always shows as much
  camera.fov = (Math.atan(W < H ? wide / Math.max(0.62, W / H) : wide) * 360) / Math.PI;
  // The middle of what is looked at stands a little above the middle of the picture, where the star does.
  camera.setViewOffset(W, H, 0, H * 0.08, W, H);
  lens.middle.value.set(0.5, 0.58);
}

/** The eye looks at `aim` from the direction `dir` out of a distance. Every world has its own unit, so its own distance. */
/** The north of the Earth, seen from the hand. */
const NORTH = new THREE.Vector3(0.156, 0.515, -0.843);
/** `north`: from 0 to 1, how much the north shall be above. */
export function stand(dir, aim, far, roll = 0, north = 0) {
  camera.up.set(Math.sin(roll), Math.cos(roll), 0).lerp(NORTH, north);
  camera.near = far * 0.02;
  camera.far = far * 400;
  camera.position.copy(aim).addScaledVector(dir, far);
  camera.lookAt(aim);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}
export function begin(hasEdges = true) {
  const to = hasEdges ? raw : soft;
  lens.picture.value = to.texture;
  renderer.setRenderTarget(to);
  renderer.clear();
}
export function layer(scene, isAnew = true) {
  if (isAnew) renderer.clearDepth();
  renderer.render(scene, camera);
}
export function finish(dt) {
  if (lens.rush.value > 0.004) fill(rushing, seen);
  else if (lens.open.value > 0.0005) {
    fill(veil, veiled);
    fill(strongest, most[0]);
    fill(around, most[1]);
    fill(blurring, seen);
  } else fill(plain, seen);
  bloom.render(renderer, null, seen, dt, false);
  fill(print, null);
}
export { bloom, raw };
