// The picture: shadows of one sun, the scene, the ice and the water over it, a lens with a depth of field, and the print.
import * as THREE from "three";

export { THREE };
export const canvas = document.querySelector("#ice");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.autoClear = false;
renderer.setClearColor(0x000000, 0);
/** Solid things, then what light goes through. */
export const scene = new THREE.Scene();
export const clear = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 260);

/** Four kinds of noise in one picture that repeats, soft to fine. */
const noise = (() => {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  let seed = 11;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < 4; k++) {
    const sum = new Float32Array(size * size);
    for (let cells = 4 << (k >> 1), weight = 1; cells <= 128; cells *= 2, weight *= k % 2 ? 0.62 : 0.48) {
      const grid = Float32Array.from({ length: cells * cells }, random);
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        const [u, v] = [(x / size) * cells, (y / size) * cells];
        const [i, j] = [Math.floor(u), Math.floor(v)];
        const [a, b] = [u - i, v - j].map((f) => f * f * (3 - 2 * f));
        const at = (p, q) => grid[(q % cells) * cells + (p % cells)];
        sum[y * size + x] += weight * ((at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b);
      }
    }
    let [low, high] = [9, -9];
    for (const v of sum) [low, high] = [Math.min(low, v), Math.max(high, v)];
    sum.forEach((v, i) => (data[i * 4 + k] = (255 * (v - low)) / (high - low)));
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
})();

const target = (options) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, ...options });
const DARK = 2048;
const dark = new THREE.WebGLRenderTarget(DARK, DARK, { depthTexture: new THREE.DepthTexture(DARK, DARK, THREE.UnsignedIntType), format: THREE.RedFormat, type: THREE.UnsignedByteType });
export const caustic = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
const raw = target({ samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
const wet = target({ depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
const soft = target({ depthBuffer: false });
const small = [0, 1, 2, 3, 4, 5].map(() => target({ depthBuffer: false }));

/** What every thing on the stage knows. */
export const world = {
  time: { value: 0 },
  noise: { value: noise },
  eye: { value: camera.position },
  sun: { value: new THREE.Vector3(0.5, 0.62, -0.62).normalize() },
  sunIs: { value: new THREE.Color(0.98, 0.93, 0.84) },
  skyHigh: { value: new THREE.Color(0.13, 0.33, 0.54) },
  skyLow: { value: new THREE.Color(1.02, 1.07, 1.1) },
  /** snow, grass, gold of the grass, water that is not frozen */
  land: { value: new THREE.Vector4(1, 0, 0, 0) },
  haze: { value: 1 },
  /** How quickly the sky gets blue upwards, and how much the sun glows in it. */
  steep: { value: new THREE.Vector2(1.55, 0.1) },
  darkMap: { value: dark.depthTexture },
  darkFrom: { value: new THREE.Matrix4() },
  darkWide: { value: 15 },
  caustics: { value: caustic.texture },
  coinIn: { value: new THREE.Matrix4() },
  coinSun: { value: new THREE.Vector3(0, 1, 0) },
  coinLow: { value: -0.25 },
  coinIs: { value: 0 },
};

export const GLSL = `
uniform vec2 steep; uniform float time, haze, darkWide, coinLow, coinIs;
uniform sampler2D noise, darkMap, caustics;
uniform vec3 eye, sun, sunIs, skyHigh, skyLow, coinSun;
uniform vec4 land;
uniform mat4 darkFrom, coinIn;
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float edgeOn(float c){ c = 1. - clamp(c, 0., 1.); return c * c * c * c * c; }
vec3 skyAt(vec3 d){
  float y = max(d.y, 0.);
  vec3 c = mix(skyLow, skyHigh, 1. - exp(-y * steep.x));
  vec2 s = d.xz / (d.y + .22);
  float cloud = smoothstep(.45, .95, texture2D(noise, s * .055 + time * .0011).r * .62 + texture2D(noise, s * .17 - time * .0016).b * .38);
  c = mix(c, skyLow * 1.03, cloud * .8 * smoothstep(.02, .3, y));
  float a = max(dot(d, sun), 0.);
  return c + sunIs * (pow(a, 7.) * steep.y + pow(a, 90.) * .30);
}
/** The sun through a map of shadows: hard where a thing touches the ground, softer the farther it is. */
float sunAt(vec3 p, vec3 n){
  vec4 q = darkFrom * vec4(p + n * .035, 1.);
  vec3 u = q.xyz * .5 + .5;
  if (u.x < .002 || u.y < .002 || u.x > .998 || u.y > .998 || u.z > 1.) return 1.;
  float spin = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832, near = 0., found = 0.;
  mat2 turn = mat2(cos(spin), sin(spin), -sin(spin), cos(spin));
  for (int i = 0; i < 12; i++) {
    float r = (float(i) + .5) / 12., a = float(i) * 2.39996;
    float z = texture2D(darkMap, u.xy + turn * vec2(cos(a), sin(a)) * r * (.17 / darkWide)).r;
    if (z < u.z - .0004) { near += z; found += 1.; }
  }
  float gap = found > .5 ? (u.z - near / found) * 60. : .0;
  float wide = max(clamp(gap * .042, .010, .30) * .5 / darkWide, .0006), sum = 0.;
  // In the open a few looks are enough.
  int many = found > .5 ? 20 : 5;
  for (int i = 0; i < many; i++) {
    float r = sqrt((float(i) + .5) / float(many)), a = float(i) * 2.39996 + 1.;
    sum += step(u.z - .0004, texture2D(darkMap, u.xy + turn * vec2(cos(a), sin(a)) * r * wide).r);
  }
  return sum / float(many);
}
/** What the ice leaves of the sun, and where it throws it. */
vec3 throughIce(vec3 p){
  if (coinIs < .001) return vec3(1.);
  vec3 q = (coinIn * vec4(p, 1.)).xyz;
  if (q.y > .1) return vec3(1.);
  vec2 at = (q.xz - coinSun.xz / coinSun.y * (q.y - coinLow)) / 5.2 + .5;
  if (at.x < 0. || at.y < 0. || at.x > 1. || at.y > 1.) return vec3(1.);
  vec4 c = textureLod(caustics, at, .6);
  return mix(vec3(1.), c.rgb + (1. - min(c.a, 1.)), coinIs);
}
vec3 skyOn(vec3 n){
  vec3 above = mix(skyLow, skyHigh, .55) * .56;
  vec3 below = mix(vec3(.62,.66,.70), vec3(.30,.30,.20), land.y * (1. - land.x));
  return mix(below, above, n.y * .5 + .5);
}
vec3 mist(vec3 c, vec3 p){
  vec3 v = p - eye; float far = length(v);
  float a = 1. - exp(-pow(far * .0135 * haze, 1.7));
  a = clamp(a, 0., 1.);
  vec3 d = v / far;
  return mix(c, skyAt(vec3(d.x, .0, d.z)) , a);
}`;

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const PLAIN = "varying vec2 at; void main(){ at = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const shader = (uniforms, fragmentShader, more = {}) => new THREE.ShaderMaterial({ uniforms, vertexShader: PLAIN, fragmentShader, depthTest: false, depthWrite: false, ...more });
export const pass = (material, to) => {
  quad.material = material;
  renderer.setRenderTarget(to);
  renderer.render(quad, flat);
};

const back = { value: new THREE.Matrix4() };
export const screen = { behind: { value: raw.texture }, behindDeep: { value: raw.depthTexture }, view: { value: new THREE.Matrix4() }, size: { value: new THREE.Vector2(1, 1) } };
/** The sky behind all, and the depth handed on, so that ice can stand behind a finger. */
const copy = shader({ ...world, from: { value: raw.texture }, deep: { value: raw.depthTexture }, back }, `${GLSL}
uniform sampler2D from, deep; uniform mat4 back; varying vec2 at;
void main(){ float z = texture2D(deep, at).r; gl_FragColor = texture2D(from, at); gl_FragDepth = z; }`, { depthTest: true, depthWrite: true, depthFunc: THREE.AlwaysDepth });
const heaven = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
  uniforms: { ...world, back },
  vertexShader: "varying vec2 at; void main(){ at = uv; gl_Position = vec4(position.xy, 1., 1.); }",
  fragmentShader: `${GLSL} uniform mat4 back; varying vec2 at; void main(){ vec4 p = back * vec4(at * 2. - 1., 1., 1.); gl_FragColor = vec4(skyAt(normalize(p.xyz / p.w - eye)), 1.); }`,
  depthWrite: false,
  depthFunc: THREE.LessEqualDepth,
}));
heaven.frustumCulled = false;
heaven.renderOrder = 100;
scene.add(heaven);

export const lens = { focus: { value: 5 }, wide: { value: 1 }, bright: { value: 1 }, white: { value: 0 }, warm: { value: 0 }, rich: { value: 0 }, bloom: { value: 1 } };
const blurred = shader({ from: { value: wet.texture }, deep: { value: wet.depthTexture }, near: { value: 0.1 }, far: { value: 260 }, size: screen.size, ...lens }, `
uniform sampler2D from, deep; uniform vec2 size; uniform float near, far, focus, wide; varying vec2 at;
float away(vec2 p){ float z = textureLod(deep, p, 0.).r * 2. - 1.; return 2. * near * far / (far + near - z * (far - near)); }
float blur(float d){ return clamp((1. / focus - 1. / d) * wide * 30., -14., 14.) * size.y / 800.; }
void main(){
  float d = away(at), own = blur(d), most = 14. * size.y / 800.;
  float reach = max(abs(own), 0.);
  // What is in front and out of focus runs over its edge.
  for (int i = 0; i < 6; i++) { float a = float(i) * 1.047; float b = blur(away(at + vec2(cos(a), sin(a)) * most * .7 / size)); if (b < 0.) reach = max(reach, -b); }
  vec3 sum = textureLod(from, at, 0.).rgb; float all = 1.;
  if (reach > .6) for (int i = 0; i < 40; i++) {
    float r = sqrt((float(i) + .5) / 40.) * reach, a = float(i) * 2.39996;
    vec2 p = at + vec2(cos(a), sin(a)) * r / size;
    float e = away(p), b = abs(blur(e));
    float w = e > d ? min(b, abs(own) * 1.5) : b;
    w = smoothstep(r - 1., r + 1., w);
    vec3 s = min(textureLod(from, p, 0.).rgb, vec3(7.)); w *= 1. + .3 * max(s.r, s.b);
    sum += s * w; all += w;
  }
  gl_FragColor = vec4(sum / all, 1.);
}`);
const glow = shader({ from: { value: null }, way: { value: new THREE.Vector2() }, low: { value: 0 } }, `uniform sampler2D from; uniform vec2 way; uniform float low; varying vec2 at;
void main(){ vec3 c = vec3(0.); float n = 0.; for (int i = -6; i <= 6; i++) { float w = exp(-float(i * i) / 12.); vec3 s = texture2D(from, at + way * float(i)).rgb; if (low > 0.) s *= smoothstep(low, low + 1.2, max(s.r, max(s.g, s.b))); c += min(s, vec3(9.)) * w; n += w; } gl_FragColor = vec4(c / n, 1.); }`);
const print = shader({ from: { value: soft.texture }, a: { value: small[1].texture }, b: { value: small[3].texture }, c: { value: small[5].texture }, time: world.time, size: screen.size, ...lens }, `
uniform sampler2D from, a, b, c; uniform vec2 size; uniform float time, bright, white, warm, rich, bloom; varying vec2 at;
vec3 seen(vec2 p){ return textureLod(from, p, 0.).rgb; }
float luma(vec3 c){ return dot(c / (1. + c), vec3(.3, .59, .11)); }
/** Smooths the edges that were found by rays. */
vec3 smoothed(){
  vec2 px = 1. / size; vec3 m = seen(at);
  float l = luma(m), nw = luma(seen(at + px * vec2(-.5,-.5))), ne = luma(seen(at + px * vec2(.5,-.5))), sw = luma(seen(at + px * vec2(-.5,.5))), se = luma(seen(at + px * vec2(.5,.5)));
  float low = min(l, min(min(nw, ne), min(sw, se))), high = max(l, max(max(nw, ne), max(sw, se)));
  if (high - low < .035) return m;
  vec2 d = vec2(-((nw + ne) - (sw + se)), (nw + sw) - (ne + se));
  d = clamp(d / (min(abs(d.x), abs(d.y)) + .02), -6., 6.) * px;
  vec3 one = .5 * (seen(at + d * -.1667) + seen(at + d * .1667)), two = one * .5 + .25 * (seen(at - d * .5) + seen(at + d * .5));
  float t = luma(two); return t < low || t > high ? one : two;
}
void main(){
  vec3 x = smoothed();
  x += (texture2D(a, at).rgb * .10 + texture2D(b, at).rgb * .13 + texture2D(c, at).rgb * .16) * bloom;
  vec2 d = at - vec2(.5, .53); x *= 1. - dot(d, d) * .30;
  x *= bright;
  // High key: whites stay white and roll off late.
  x = x * (1. + x * .055) / (1. + x * .60) * 1.52;
  x = pow(clamp(x, 0., 1.), vec3(1. / 2.2));
  x = mix(x, x * x * (3. - 2. * x), .30);
  x = mix(x, x * vec3(1.03, 1., .95), warm);
  x = clamp(mix(vec3(dot(x, vec3(.3, .59, .11))), x, 1. + .24 * rich) * (1. - .02 * rich), 0., 1.); x = mix(x, x * x * (3. - 2. * x), .22 * rich);
  x = mix(x, vec3(1.), white);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(x + g * .016, 1.);
}`);

export function fit({ W, H, ratio }) {
  renderer.setPixelRatio(ratio);
  renderer.setSize(W, H, false);
  const [w, h] = [Math.round(W * ratio), Math.round(H * ratio)];
  for (const one of [raw, wet, soft]) one.setSize(w, h);
  small.forEach((one, i) => one.setSize(Math.max(1, w >> (2 + (i >> 1) * 1.5)), Math.max(1, h >> (2 + (i >> 1) * 1.5))));
  screen.size.value.set(w, h);
  camera.aspect = W / H;
}

const sunEye = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 60);
/** Where the shadows are looked at closely. */
export const shadowed = { at: new THREE.Vector3(0, 0, -5), wide: 15 };
/** Every solid thing brings a second material for its shadow. */
export const solid = (vertexShader, fragmentShader, uniforms = {}, more = {}) => {
  const all = { ...world, ...uniforms };
  const { cut, ...rest } = more;
  const material = new THREE.ShaderMaterial({ uniforms: all, vertexShader, fragmentShader: `${GLSL}\n${fragmentShader}`, ...rest });
  material.shadow = new THREE.ShaderMaterial({ uniforms: all, vertexShader, fragmentShader: cut ?? "void main(){ gl_FragColor = vec4(1.); }", side: THREE.DoubleSide });
  return material;
};

const lit = [];
let turns = 0;
function drawShadows() {
  const wide = shadowed.wide;
  Object.assign(sunEye, { left: -wide, right: wide, top: wide, bottom: -wide });
  sunEye.position.copy(shadowed.at).addScaledVector(world.sun.value, 30);
  sunEye.lookAt(shadowed.at);
  sunEye.updateProjectionMatrix();
  sunEye.updateMatrixWorld();
  world.darkWide.value = wide;
  world.darkFrom.value.multiplyMatrices(sunEye.projectionMatrix, sunEye.matrixWorldInverse);
  lit.length = 0;
  scene.traverseVisible((one) => one.isMesh && lit.push([one, one.material]));
  for (const [one, material] of lit) material.shadow && !one.userData.noShadow ? (one.material = material.shadow) : (one.visible = false);
  renderer.setRenderTarget(dark);
  renderer.clear();
  renderer.render(scene, sunEye);
  for (const [one, material] of lit) (one.material = material), (one.visible = true);
}
export function draw(extra) {
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  back.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
  screen.view.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);

  // Shadows are drawn in every other picture, nobody sees the difference.
  if (turns++ % 2 === 0) drawShadows();
  extra?.(renderer);

  renderer.setRenderTarget(raw);
  renderer.clear();
  renderer.render(scene, camera);
  renderer.setRenderTarget(wet);
  renderer.clear();
  pass(copy, wet);
  renderer.render(clear, camera);
  pass(blurred, soft);
  let from = soft.texture;
  for (let i = 0; i < 6; i++) {
    glow.uniforms.from.value = from;
    glow.uniforms.low.value = i ? 0 : 1.75;
    glow.uniforms.way.value.set(i % 2 ? 0 : 1 / small[i].width, i % 2 ? 1 / small[i].height : 0);
    pass(glow, small[i]);
    from = small[i].texture;
  }
  pass(print, null);
}
