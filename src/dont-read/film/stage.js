// What every picture of the film goes through: a scene in real light, its glow, and the print.
import * as THREE from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

export const canvas = document.querySelector("#picture");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.autoClear = false;
export const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 4000);

/** Four different clouds that repeat without a seam. */
export const noise = (() => {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  let seed = 11;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < 4; k++) {
    const sum = new Float32Array(size * size);
    for (let cells = k === 3 ? 64 : 8, weight = 1; cells <= 128; cells *= 2, weight *= 0.52) {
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
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
})();

export const world = { time: { value: 0 }, noise: { value: noise } };

const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
sheet.frustumCulled = false;
export const VERTEX = "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }";
/** Draws one material over a whole target. */
export function pass(material, target = null) {
  sheet.material = material;
  renderer.setRenderTarget(target);
  renderer.render(sheet, flat);
}

const raw = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
const glow = new UnrealBloomPass(new THREE.Vector2(64, 64), 0.6, 0.7, 1);
// The glass is built from overlapping additive surfaces. A single
// unresolved sample at a ridge must never light up an entire blur mip.
// Roll off the top of the spectrum before the first downsample.
glow.materialHighPassFilter.fragmentShader = `
  uniform sampler2D tDiffuse;
  uniform float luminosityThreshold, smoothWidth;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb;
    if (any(isinf(c)) || any(isnan(c))) c = vec3(0.);
    c = max(c, vec3(0.));
    float peak = max(c.r, max(c.g, c.b));
    if (peak > 8.) c *= (16. - 64. / peak) / peak;
    float mask = smoothstep(luminosityThreshold, luminosityThreshold + smoothWidth, luminance(c));
    gl_FragColor = vec4(c * mask, mask);
  }
`;
export const print = {
  picture: { value: raw.texture },
  time: world.time,
  light: { value: 1 },
  shape: { value: 1 },
  shade: { value: 0 }, // the corners
  grain: { value: 0.012 },
  white: { value: 0 },
  mend: { value: 0 }, // 1: stairs at bright edges are smoothed
};
const lab = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: print,
  vertexShader: VERTEX,
  fragmentShader: `varying vec2 uv_; uniform sampler2D picture; uniform float time, light, shape, shade, grain, white, mend;
// Straight up to a light grey, then a soft shoulder, and what is far too bright turns white. In the end as an eye counts light.
vec3 toneAt(vec2 p){
  vec3 c = texture2D(picture, p).rgb * light;
  if (any(isinf(c)) || any(isnan(c))) return vec3(0.);
  c = max(vec3(0.), c);
  float top = max(c.r, max(c.g, c.b));
  c = mix(c, vec3(top), smoothstep(1.2, 9., top) * .75);
  c = mix(c, .78 + .22 * (1. - exp(-(c - .78) / .22)), step(.78, c));
  return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
}
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main(){
  // Samples of one point are mixed before the light is counted, so a bright edge on a dark sky stays a stair. Where the eye
  // still sees one, the picture is mixed again, along the edge.
  vec2 px = 1. / vec2(textureSize(picture, 0)); const vec3 GREY = vec3(.299, .587, .114);
  vec3 c = toneAt(uv_);
  if (mend > 0.) {
  float m = dot(c, GREY), nw = dot(toneAt(uv_ + vec2(-1., 1.) * px), GREY), ne = dot(toneAt(uv_ + px), GREY), sw = dot(toneAt(uv_ - px), GREY), se = dot(toneAt(uv_ + vec2(1., -1.) * px), GREY);
  float low = min(m, min(min(nw, ne), min(sw, se))), high = max(m, max(max(nw, ne), max(sw, se)));
  if (high - low > max(.05, high * .12)) {
    vec2 d = vec2((sw + se) - (nw + ne), (ne + se) - (nw + sw));
    float least = 1. / (min(abs(d.x), abs(d.y)) + max((nw + ne + sw + se) * .03125, .0078));
    d = clamp(d * least, -6., 6.) * px;
    vec3 a = .5 * (toneAt(uv_ - d / 6.) + toneAt(uv_ + d / 6.)), b = a * .5 + .25 * (toneAt(uv_ - d * .5) + toneAt(uv_ + d * .5));
    float l = dot(b, GREY); c = l < low || l > high ? a : b;
  }
  }
  vec2 e = (uv_ - .5) * vec2(min(shape, 1.4), 1.);
  c *= pow(1. - shade * smoothstep(.25, .95, length(e)), 1. / 2.2);
  c = mix(c, vec3(1.), white);
  c += (hash(gl_FragCoord.xy + fract(time * 7.) * 91.) + hash(gl_FragCoord.xy + fract(time * 5.) * 37.) - 1.) * grain;
  gl_FragColor = vec4(c, 1.);
}`,
});

export function fit(W, H, ratio) {
  renderer.setPixelRatio(ratio);
  renderer.setSize(W, H, false);
  const [w, h] = [Math.round(W * ratio), Math.round(H * ratio)];
  raw.setSize(w, h);
  glow.setSize(w, h);
  camera.aspect = W / H;
  camera.updateProjectionMatrix();
  print.shape.value = W / H;
}
/** How often a point is looked at. Through many panes that costs a lot, and there the print smooths the edges as well. */
export function samples(many) {
  if (raw.samples === many) return;
  raw.samples = many;
  raw.dispose();
}
/** Shows a scene. `strong` is how much the bright parts bleed. */
export function show(scene, strong = 0.6, wide = 0.7) {
  renderer.setRenderTarget(raw);
  renderer.clear();
  renderer.render(scene, camera);
  if (strong > 0) {
    glow.strength = strong;
    glow.radius = wide;
    glow.render(renderer, null, raw, 0, false);
  }
  pass(lab);
}
export { THREE };
