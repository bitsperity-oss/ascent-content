// The picture: one canvas, one pass of the world, a soft glow, and the print. Nothing here knows the film.
import * as THREE from "three";

export const canvas = document.getElementById("fair");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(34, 1, 0.3, 2400);
/** exposure, how much the bright glows, old: 1 is a photograph of 1929, dark: 1 is black, white: a flash. */
export const lens = { exposure: { value: 1 }, glow: { value: 0.55 }, old: { value: 1 }, dark: { value: 0 }, shape: { value: 1 }, time: { value: 0 } };

const half = (depthBuffer, samples = 0) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer, samples });
const raw = half(true, 4);
const steps = Array.from({ length: 5 }, () => half(false));
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const sheet = new THREE.Mesh(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)));
sheet.frustumCulled = false;
const alone = new THREE.Scene();
alone.add(sheet);
const over = (uniforms, fragmentShader, options = {}) => new THREE.ShaderMaterial({ uniforms, fragmentShader: `varying vec2 at;\n${fragmentShader}`, vertexShader: "varying vec2 at; void main(){ at = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }", depthTest: false, depthWrite: false, ...options });

const down = over({ from: { value: null }, dot_: { value: new THREE.Vector2() }, first: { value: 0 } }, `uniform sampler2D from; uniform vec2 dot_; uniform float first;
  vec3 of(vec2 o){ vec3 c = texture2D(from, at + o * dot_).rgb; if (first > .5) { float l = max(c.r, max(c.g, c.b)); c = min(c, 24.) * smoothstep(.75, 1.7, l); } return c; }
  void main(){ gl_FragColor = vec4((of(vec2(-1., -1.)) + of(vec2(1., -1.)) + of(vec2(-1., 1.)) + of(vec2(1., 1.))) * .25, 1.); }`);
const up = over({ from: { value: null }, dot_: { value: new THREE.Vector2() } }, `uniform sampler2D from; uniform vec2 dot_;
  void main(){ vec3 c = texture2D(from, at).rgb * .25; for (int i = 0; i < 4; i++) { float a = float(i) * 1.5708; vec2 o = vec2(cos(a), sin(a)); c += texture2D(from, at + o * dot_ * 1.6).rgb * .125 + texture2D(from, at + vec2(o.x - o.y, o.x + o.y) * dot_).rgb * .0625; } gl_FragColor = vec4(c * .82, 1.); }`, { blending: THREE.AdditiveBlending, transparent: true });
const print = over({ from: { value: raw.texture }, soft: { value: steps[0].texture }, ...lens }, `uniform sampler2D from, soft; uniform float exposure, glow, old, dark, shape, time;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  vec3 film(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
  void main(){
    vec2 d = at - .5; float r = dot(d * vec2(min(shape, 1.4), 1.), d * vec2(min(shape, 1.4), 1.));
    vec3 c = texture2D(from, at).rgb + texture2D(soft, at).rgb * glow;
    c *= exposure * (1. - smoothstep(.10, .95, r) * mix(.55, .8, old)) * (1. - dark);
    float grey = dot(c, vec3(.30, .55, .15));
    c = mix(c, mix(vec3(grey), c, .16 + .55 * smoothstep(.45, .75, 1. - c.b / max(c.r, 1e-4)) * step(c.g, c.r) * smoothstep(.55, .72, c.g / max(c.r, 1e-4))) * vec3(1.08, 1., .87), old);
    c = pow(film(c * 1.25), vec3(1. / 2.2));
    c = mix(c, c * c * (3. - 2. * c), .28);
    float n = hash(gl_FragCoord.xy + fract(time * 7.) * 91.) + hash(gl_FragCoord.yx + fract(time * 5.) * 57.) - 1.;
    gl_FragColor = vec4(c + n * mix(.012, .045, old), 1.);
  }`);
const pass = (material, to) => {
  sheet.material = material;
  renderer.setRenderTarget(to);
  renderer.autoClear = false;
  renderer.render(alone, flat);
  renderer.autoClear = true;
};

export function fit({ W, H, ratio }) {
  renderer.setPixelRatio(ratio);
  renderer.setSize(W, H, false);
  let [w, h] = [Math.round(W * ratio), Math.round(H * ratio)];
  const samples = ratio > 1.3 || ratio < 0.85 ? 2 : 4;
  if (raw.samples !== samples) {
    raw.samples = samples;
    raw.dispose();
  }
  raw.setSize(w, h);
  for (const one of steps) one.setSize((w = Math.max(2, w >> 1)), (h = Math.max(2, h >> 1)));
  lens.shape.value = W / H;
}
export function draw() {
  renderer.setRenderTarget(raw);
  renderer.render(scene, camera);
  let from = raw;
  steps.forEach((to, i) => {
    down.uniforms.from.value = from.texture;
    down.uniforms.dot_.value.set(1 / from.width, 1 / from.height);
    down.uniforms.first.value = i ? 0 : 1;
    pass(down, to);
    from = to;
  });
  for (let i = steps.length - 1; i > 0; i--) {
    up.uniforms.from.value = steps[i].texture;
    up.uniforms.dot_.value.set(1 / steps[i].width, 1 / steps[i].height);
    pass(up, steps[i - 1]);
  }
  pass(print, null);
}
