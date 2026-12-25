// From light to picture: one target of light, a bloom that falls off softly over seven sizes, then film.
import * as THREE from "three";

export const canvas = document.querySelector("#stage");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setClearColor(0x000000, 1);
renderer.autoClear = false;

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
export const VERTEX = "varying vec2 at; void main(){ at = uv; gl_Position = vec4(position.xy, 0., 1.); }";
export const full = (fragmentShader, uniforms, more = {}) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VERTEX, fragmentShader: `varying vec2 at;\n${fragmentShader}`, ...more });
export function pass(material, to) {
  quad.material = material;
  renderer.setRenderTarget(to);
  renderer.render(quad, flat);
}
export const target = (options) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...options });

/** Soft clouds in four channels, repeating. */
export const noise = (() => {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  let seed = 11;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < 4; k++) {
    const sum = new Float32Array(size * size);
    for (let cells = 8, weight = 1; cells <= 128; cells *= 2, weight *= 0.55) {
      const grid = Float32Array.from({ length: cells * cells }, random);
      const ease = Float32Array.from({ length: size }, (_, x) => ((f) => f * f * (3 - 2 * f))(((x / size) * cells) % 1));
      for (let y = 0; y < size; y++) {
        const j = Math.floor((y / size) * cells);
        const [low, high] = [j * cells, ((j + 1) % cells) * cells];
        for (let x = 0; x < size; x++) {
          const i = Math.floor((x / size) * cells);
          const n = (i + 1) % cells;
          const [a, b] = [ease[x], ease[y]];
          sum[y * size + x] += weight * ((grid[low + i] * (1 - a) + grid[low + n] * a) * (1 - b) + (grid[high + i] * (1 - a) + grid[high + n] * a) * b);
        }
      }
    }
    let [low, high] = [9, -9];
    for (const v of sum) [low, high] = [Math.min(low, v), Math.max(high, v)];
    for (let i = 0; i < sum.length; i++) data[i * 4 + k] = (255 * (sum[i] - low)) / (high - low);
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
})();

export const light = target();
const SIZES = 6;
const down = Array.from({ length: SIZES }, () => target());
const up = Array.from({ length: SIZES - 1 }, () => target());
const halve = full(
  `uniform sampler2D from; uniform vec2 one; uniform float first;
vec3 t(float x, float y){ return texture2D(from, at + vec2(x, y) * one).rgb; }
vec3 tame(vec3 c){ return c / (1. + max(c.r, max(c.g, c.b)) * .22 * first); }
void main(){
  vec3 c = (tame(t(-1.,-1.)) + tame(t(1.,-1.)) + tame(t(-1.,1.)) + tame(t(1.,1.))) * .125;
  c += tame(t(0.,0.)) * .125;
  c += (t(-2.,-2.) + t(2.,-2.) + t(-2.,2.) + t(2.,2.)) * .03125 / (1. + first * .8);
  c += (t(0.,-2.) + t(0.,2.) + t(-2.,0.) + t(2.,0.)) * .0625 / (1. + first * .8);
  gl_FragColor = vec4(min(c, vec3(40.)), 1.);
}`,
  { from: { value: null }, one: { value: new THREE.Vector2() }, first: { value: 0 } },
);
const grow = full(
  `uniform sampler2D from, own; uniform vec2 one; uniform float wide;
vec3 t(float x, float y){ return texture2D(from, at + vec2(x, y) * one).rgb; }
void main(){
  vec3 c = t(0.,0.) * 4. + (t(1.,0.) + t(-1.,0.) + t(0.,1.) + t(0.,-1.)) * 2. + t(1.,1.) + t(-1.,1.) + t(1.,-1.) + t(-1.,-1.);
  gl_FragColor = vec4(mix(texture2D(own, at).rgb, c / 16., wide), 1.);
}`,
  { from: { value: null }, own: { value: null }, one: { value: new THREE.Vector2() }, wide: { value: 0.62 } },
);

export const look = {
  picture: { value: light.texture },
  glow: { value: up[0].texture },
  time: { value: 0 },
  shape: { value: 1.6 },
  /** How much of the glow lies over the picture. */
  bloom: { value: 0.16 },
  exposure: { value: 1 },
  white: { value: 0 },
  whiteIs: { value: new THREE.Color(0.93, 0.9, 0.84) },
  split: { value: 0.0016 },
  dim: { value: 0 },
  warm: { value: 0 },
};
const print = full(
  `uniform sampler2D picture, glow; uniform float time, shape, bloom, exposure, white, split, dim, warm; uniform vec3 whiteIs;
vec3 film(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main(){
  vec2 d = at - .5; vec2 e = d * (shape > 1. ? vec2(1., 1. / shape * 1.25) : vec2(shape * 1.25, 1.)); float r = dot(e, e);
  vec2 s = d * r * split * 6.;
  vec3 c = vec3(texture2D(picture, at - s).r, texture2D(picture, at).g, texture2D(picture, at + s).b);
  c = mix(c, texture2D(glow, at).rgb, bloom) * exposure;
  c *= 1. - smoothstep(.10, .62, r) * mix(.62, .35, warm);
  c *= 1. - dim * .72;
  // Very bright light runs over into white, as on film.
  float top = max(c.r, max(c.g, c.b));
  c = mix(c, vec3(top), smoothstep(1.6, 9., top) * .55);
  c = film(c * 1.05);
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .25);
  c = mix(c, whiteIs, white);
  float g = hash(gl_FragCoord.xy + fract(time * 7.13) * 531.) - .5;
  c += g * .032 * (1. - .5 * dot(c, vec3(.333)));
  gl_FragColor = vec4(c, 1.);
}`,
  look,
);

export function fit(w, h) {
  light.setSize(w, h);
  look.shape.value = w / h;
  for (const [i, one] of down.entries()) one.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1)));
  for (const [i, one] of up.entries()) one.setSize(down[i].width, down[i].height);
}
export function develop() {
  let from = light;
  for (const [i, to] of down.entries()) {
    halve.uniforms.from.value = from.texture;
    halve.uniforms.one.value.set(1 / from.width, 1 / from.height);
    halve.uniforms.first.value = i === 0 ? 1 : 0;
    pass(halve, to);
    from = to;
  }
  for (let i = SIZES - 2; i >= 0; i--) {
    grow.uniforms.from.value = from.texture;
    grow.uniforms.own.value = down[i].texture;
    grow.uniforms.one.value.set(1 / from.width, 1 / from.height);
    pass(grow, up[i]);
    from = up[i];
  }
  pass(print, null);
}
