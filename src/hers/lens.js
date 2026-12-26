// The camera: two sets (the field and the desk) with one strong light each, a lens with depth of field, glow and film grain.
import * as THREE from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

export { THREE };
export const canvas = document.querySelector("#picture");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setClearColor(0x000000, 1);
renderer.autoClear = true;
const isSmall = Math.min(screen.width, screen.height) < 600;

/** How long this machine needs for a fixed piece of work, in milliseconds. Asked once, before anything is compiled. */
export const effort = (() => {
  const card = new THREE.WebGLRenderTarget(512, 512, { depthBuffer: false });
  const work = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    depthTest: false,
    uniforms: { from: { value: 0 } },
    vertexShader: "varying vec2 q; void main(){ q = uv; gl_Position = vec4(position.xy, 0., 1.); }",
    fragmentShader: "varying vec2 q; uniform float from; void main(){ vec2 p = q + from; for (int i = 0; i < 300; i++) p = fract(p.yx * 1.7 + sin(p * 3.1) * .37 + .013); gl_FragColor = vec4(p, 0., 1.); }",
  }));
  work.frustumCulled = false;
  const scene = new THREE.Scene().add(work);
  const eye = new THREE.Camera();
  const pixel = new Uint8Array(4);
  const once = (i) => {
    work.material.uniforms.from.value = i * 0.1;
    renderer.setRenderTarget(card);
    renderer.render(scene, eye);
    renderer.readRenderTargetPixels(card, 0, 0, 1, 1, pixel);
  };
  once(0);
  const times = [1, 2, 3].map((i) => {
    const began = performance.now();
    once(i);
    return performance.now() - began;
  });
  renderer.setRenderTarget(null);
  card.dispose();
  work.material.dispose();
  return times.sort((a, b) => a - b)[1];
})();
/** A slow card draws the same film with fewer samples: softer grain in the shadows and the lens, nothing left out. */
// The projector can wait for every lens sample. Real-time playback
// adapts to the device, including when a phone is on battery.
export const isPlain = !matchMedia("print").matches && effort > 2.5;
export const pixelsOf = (many) => (isPlain || isSmall ? many / 2 : many);

/** Four different clouds of value noise, tileable, in one picture. */
const noise = (() => {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  let seed = 11;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < 4; k++) {
    const sum = new Float32Array(size * size);
    for (let cells = 8, weight = 1; cells <= 128; cells *= 2, weight *= 0.52) {
      const grid = Float32Array.from({ length: cells * cells }, random);
      const wide = size / cells;
      const ease = Float32Array.from({ length: wide }, (_, i) => (i / wide) ** 2 * (3 - (2 * i) / wide));
      for (let y = 0; y < size; y++) {
        const up = Math.floor(y / wide) * cells;
        const down = (up + cells) % grid.length;
        const b = ease[y % wide];
        for (let x = 0; x < size; x++) {
          const i = Math.floor(x / wide);
          const k = (i + 1) % cells;
          const a = ease[x % wide];
          sum[y * size + x] += weight * ((grid[up + i] * (1 - a) + grid[up + k] * a) * (1 - b) + (grid[down + i] * (1 - a) + grid[down + k] * a) * b);
        }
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

export const LIGHTS = 7;
export const time = { value: 0 };

const COMMON = `
#define TAPS ${isPlain ? 6 : 16}
uniform float time;
uniform sampler2D noise;
vec4 n4(vec2 p){ return texture(noise, p); }
float n1(vec2 p){ return texture(noise, p).r; }
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 hash3(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
`;
const LIGHT = `
uniform vec3 lightAt[${LIGHTS}], lightIs[${LIGHTS}];
uniform vec4 keyAt; // w 0: a direction, w 1: a place
uniform vec3 keyIs, keyTo, eye;
uniform vec2 keyCone;
uniform mat4 keyView;
uniform sampler2D keyMap;
uniform vec4 keyLens; // softness, bias, near, far (0 when it is a moon)
struct Stuff { vec3 color; vec3 n; float rough; float metal; float coat; vec3 soft; vec3 glow; float ao; };
float keyFar(float z){ return keyLens.w > 0. ? keyLens.z * keyLens.w / (keyLens.w - z * (keyLens.w - keyLens.z)) : z; }
float open(vec3 p, vec3 n, vec3 l){
  vec4 q = keyView * vec4(p + n * keyLens.y, 1.); vec3 s = q.xyz / q.w * .5 + .5;
  if (s.x < 0. || s.y < 0. || s.x > 1. || s.y > 1. || s.z > 1.) return 1.;
  float a = hash(gl_FragCoord.xy + fract(time) * 17.) * 6.2832, own = keyFar(s.z), near = 0., count = 0.;
  float eps = keyLens.w > 0. ? .03 : .0012;
  for (int i = 0; i < 8; i++) {
    float t = a + float(i) * 2.39996; vec2 o = vec2(cos(t), sin(t)) * sqrt((float(i) + .5) / 8.) * keyLens.x;
    float d = keyFar(texture(keyMap, s.xy + o).r);
    if (d < own - eps) { near += d; count++; }
  }
  if (count < .5) return 1.;
  near /= count;
  float wide = keyLens.w > 0. ? clamp((own - near) / near * 1.6, .07, 1.) : clamp((own - near) * 5., .10, 1.);
  float sum = 0.;
  for (int i = 0; i < TAPS; i++) {
    float t = a + float(i) * 2.39996; vec2 o = vec2(cos(t), sin(t)) * sqrt((float(i) + .5) / float(TAPS)) * keyLens.x * wide;
    sum += step(own - eps, keyFar(texture(keyMap, s.xy + o).r));
  }
  return sum / float(TAPS);
}
`;
const SHINE = `
float ggx(float nh, float a){ float d = nh * nh * (a * a - 1.) + 1.; return a * a / (3.1416 * d * d); }
vec3 one(Stuff s, vec3 l, vec3 v, vec3 is, float size){
  float nl = dot(s.n, l), wrap = max(nl, 0.);
  vec3 h = normalize(l + v); float nh = max(dot(s.n, h), 0.), nv = max(dot(s.n, v), .04), a = clamp(s.rough * s.rough + size, .004, 1.);
  vec3 f0 = mix(vec3(.04), s.color, s.metal), f = f0 + (1. - f0) * pow(1. - max(dot(h, v), 0.), 5.);
  float k = a * .5 + .02, g = 1. / ((wrap * (1. - k) + k) * (nv * (1. - k) + k) * 4.);
  vec3 body = s.color * (1. - s.metal) * (wrap + s.soft * (smoothstep(-.7, .9, nl) * .55)) ;
  vec3 gloss = f * ggx(nh, a) * g * wrap;
  float c = .10 + size; gloss += s.coat * (.04 + .96 * pow(1. - max(dot(h, v), 0.), 5.)) * ggx(nh, c * c + size) * wrap * 1.2;
  return is * (body + min(gloss, vec3(24.)));
}
vec3 shine(Stuff s, vec3 p){
  vec3 v = normalize(eye - p), sum = s.glow;
  vec3 l = keyAt.w > .5 ? keyAt.xyz - p : keyAt.xyz; float d = length(l); l /= d;
  vec3 is = keyIs * (keyAt.w > .5 ? smoothstep(keyCone.y, keyCone.x, dot(-l, keyTo)) / (d * d) : 1.);
  float lit = open(p, s.n, l);
  sum += one(s, l, v, is * lit, .012);
  // What passes through the material does not mind the shadow at its own edge so much.
  for (int i = 0; i < ${LIGHTS}; i++) {
    if (lightIs[i].r <= 0.) continue;
    vec3 w = lightAt[i] - p; float q = dot(w, w);
    sum += one(s, w / sqrt(q + 1e-4), v, lightIs[i] / (.06 + q), .03) * mix(1., s.ao, .5);
  }
  sum += s.color * (1. - s.metal) * around(p, s.n) * s.ao;
  vec3 r = reflect(-v, s.n); float fr = pow(1. - max(dot(s.n, v), 0.), 5.);
  vec3 f0 = mix(vec3(.04), s.color, s.metal);
  sum += mirror(p, r, s.rough) * (f0 + (1. - f0) * fr * (1. - s.rough * .8)) * mix(1., s.ao, .7);
  if (s.coat > 0.) sum += mirror(p, r, .06) * (.045 + .7 * fr) * s.coat * s.ao;
  return sum;
}`;

/**
 * A set: a scene with one key light that throws shadows. `air` is GLSL with
 *   vec3 around(vec3 p, vec3 n)  the soft light from all sides,   vec3 mirror(vec3 p, vec3 r, float rough)  what a shiny thing sees,
 *   vec3 veil(vec3 c, vec3 p)    the air between the thing and the eye.
 */
export function newSet({ air, key, uniforms: own = {}, glow = [0.35, 0.6, 0.8] }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 900);
  const dark = new THREE.WebGLRenderTarget(key.pixels, key.pixels, { depthTexture: new THREE.DepthTexture(key.pixels, key.pixels, THREE.UnsignedIntType) });
  key.camera.layers.set(1);
  const uniforms = {
    ...own,
    time,
    noise: { value: noise },
    eye: { value: camera.position },
    lightAt: { value: Array.from({ length: LIGHTS }, () => new THREE.Vector3(0, -500, 0)) },
    lightIs: { value: Array.from({ length: LIGHTS }, () => new THREE.Vector3()) },
    keyAt: { value: key.at },
    keyIs: { value: key.is },
    keyTo: { value: key.to ?? new THREE.Vector3(0, -1, 0) },
    keyCone: { value: key.cone ?? new THREE.Vector2(1, 0) },
    keyView: { value: new THREE.Matrix4() },
    keyMap: { value: dark.depthTexture },
    keyLens: { value: new THREE.Vector4(key.soft, key.bias, key.camera.near, key.at.w > 0.5 ? key.camera.far : 0) },
  };
  // To translate a program takes a card a quarter of a second, nearly all of it for the light, which is the same for everything.
  // So all that light falls on shares one program, all that is only colour another, and `kind` says what a pixel belongs to.
  const pools = [new Map(), new Map()];
  const materials = [];
  const add = (isLit, body, { shape = "", more = "", uniforms: extra = {}, ...options }) => {
    const recipes = pools[Number(isLit)];
    if (!recipes.has(shape + body)) recipes.set(shape + body, { kind: recipes.size, shape, body, more });
    const material = new THREE.ShaderMaterial({ uniforms: { ...uniforms, ...extra, kind: { value: recipes.get(shape + body).kind } } });
    materials.push({ material, isLit, options });
    return material;
  };
  let isTranslated = false;
  let seen = [];
  let rest = 0;
  // Once in a picture is enough, see shadows().
  scene.matrixWorldAutoUpdate = false;
  const set = {
    scene, camera, uniforms, key, glow,
    /** lift: how far the picture stands above the middle, in halves of its height. Below it is room for the narrator's line. */
    lens: { focus: 10, open: 0.4, lift: 0 },
    air,
    /** surface: GLSL that fills `s` (a Stuff) from P (place), N (normal), L (place in the thing itself) and U (uv). shape: moves `p` and `n`, or sets `m`. */
    stuff({ surface = "", ...recipe }) {
      const material = add(true, surface, recipe);
      material.userData.dark = new THREE.ShaderMaterial({ uniforms: material.uniforms, side: recipe.side ?? THREE.DoubleSide, fragmentShader: "void main(){ gl_FragColor = vec4(1.); }" });
      return material;
    },
    /** Light that is only colour: nothing shines on it. `paint` sets c and alpha. */
    paint: ({ paint, ...recipe }) => add(false, paint, recipe),
    /** Writes the programs and gives them to the card. Has to come after the last stuff and before the first picture. `run` is renderer.compile or compileAsync. */
    translate(run = "compile") {
      if (isTranslated) return;
      isTranslated = true;
      const programs = pools.map((recipes, isLit) => {
        const names = new Map();
        const texts = new Set();
        const tidy = (text) => text.replace(/(uniform|varying|attribute)\s+(\w+)\s+([^;]+);/g, (_, where, type, list) => (list.split(",").forEach((name) => names.set(name.trim(), [where, type])), "")).trim();
        for (const { more } of recipes.values()) for (const text of [more].flat()) texts.add(tidy(text));
        const shared = (isVertex) => `uniform int kind; ${[...names].filter(([, [where]]) => isVertex || where !== "attribute").map(([name, [where, type]]) => `${where} ${type} ${name};`).join(" ")}\n${[...texts].join("\n")}`;
        const cases = (part) => `switch (kind) {\n${[...recipes.values()].filter((one) => one[part]).map((one) => `case ${one.kind}: {\n${one[part]}\n} break;`).join("\n")}\ndefault: break;\n}`;
        return {
          names,
          vertexShader: `${COMMON}uniform vec3 eye; varying vec3 P, N, L; varying vec2 U;
${shared(true)}
void main(){
  vec3 p = position, n = normal; U = uv; L = position; mat4 m = modelMatrix;
  ${cases("shape")}
  vec4 w_ = m * vec4(p, 1.); P = w_.xyz; N = normalize(${isLit ? "transpose(inverse(mat3(m)))" : "mat3(m)"} * n);
  gl_Position = projectionMatrix * viewMatrix * w_;
}`,
          fragmentShader: `varying vec3 P, N, L; varying vec2 U;
${COMMON}${LIGHT}${air}${isLit ? SHINE : ""}
${shared(false)}
void main(){
  float alpha = 1.;
  ${isLit ? "Stuff s = Stuff(vec3(.5), normalize(gl_FrontFacing ? N : -N), .6, 0., 0., vec3(0.), vec3(0.), 1.);" : "vec3 c = vec3(0.);"}
  ${cases("body")}
  gl_FragColor = ${isLit ? "vec4(min(veil(shine(s, P), P), vec3(40.)), alpha)" : "vec4(clamp(c, vec3(0.), vec3(40.)), clamp(alpha, 0., 1.))"};
}`,
        };
      });
      for (const { material, isLit } of materials) {
        const { names, vertexShader, fragmentShader } = programs[Number(isLit)];
        // A picture that this kind does not use still has to be some picture.
        for (const [name, [, type]] of names) if (type === "sampler2D") material.uniforms[name] ??= uniforms.noise;
        Object.assign(material, { vertexShader, fragmentShader });
        if (isLit) material.userData.dark.vertexShader = vertexShader;
      }
      const done = renderer[run](scene, camera);
      // three would make another program for each side and for what is transparent, although nothing in it is different.
      // So it hears of them only now, and is told that it has looked at the material already.
      for (const { material, options } of materials) {
        Object.assign(material, options);
        renderer.properties.get(material).__version = material.version;
      }
      return done;
    },
    /** Many of a small thing in one stroke: `shape` finds the place of each from gl_InstanceID, or from numbers of its own. */
    many(geometry, material, count) {
      const all = new THREE.InstancedBufferGeometry().copy(geometry);
      all.instanceCount = count;
      const mesh = new THREE.Mesh(all, material);
      mesh.frustumCulled = false;
      scene.add(mesh);
      return mesh;
    },
    /** A thing of the set. With shadow: false it throws none. */
    thing(geometry, material, { at = [0, 0, 0], turn = [0, 0, 0], size = 1, shadow = true, in: parent = scene, order = 0 } = {}) {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(...at);
      mesh.rotation.set(...turn);
      if (Array.isArray(size)) mesh.scale.set(...size);
      else mesh.scale.setScalar(size);
      mesh.renderOrder = order;
      if (shadow) set.casts(mesh);
      parent.add(mesh);
      return mesh;
    },
    casts(mesh) {
      mesh.layers.enable(1);
      return mesh;
    },
    light(i, at, is) {
      uniforms.lightAt.value[i].set(...at);
      uniforms.lightIs.value[i].set(...is);
    },
    /** Whether anything that throws a shadow has moved since the last shadows. Most of the time nothing has, and the old ones are as good as new. */
    hasMoved() {
      const now = [...key.camera.position.toArray(), scene.id];
      scene.traverseVisible((one) => {
        if (!one.isMesh || !one.layers.isEnabled(1)) return;
        const { elements: e } = one.matrixWorld;
        now.push(one.id, e[0], e[1], e[2], e[5], e[8], e[12], e[13], e[14]);
        for (const name of ["amount", "press", "bend"]) if (one.material.uniforms?.[name]) now.push(one.material.uniforms[name].value);
      });
      const isNew = now.length !== seen.length || now.some((value, i) => Math.abs(value - seen[i]) > 0.0015);
      if (isNew) seen = now;
      // People breathe, but slowly.
      return isNew || (++rest % 4 === 0 && (set.guests ?? []).some((one) => one.group.visible));
    },
    shadows() {
      const lamp = key.camera;
      if (key.aim) key.aim(lamp);
      // A cached shadow of the raised paper briefly blacks out the
      // envelope as it closes. Keep the shadow and the paper in step.
      if (!set.hasMoved()) return;
      lamp.updateMatrixWorld();
      uniforms.keyView.value.multiplyMatrices(lamp.projectionMatrix, lamp.matrixWorldInverse);
      const swapped = [];
      scene.traverseVisible((one) => {
        if (one.isMesh && one.layers.isEnabled(1) && one.material.userData?.dark) {
          swapped.push([one, one.material]);
          one.material = one.material.userData.dark;
        }
      });
      renderer.setRenderTarget(dark);
      renderer.render(scene, lamp);
      for (const [one, material] of swapped) one.material = material;
    },
  };
  return set;
}

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const VERTEX = "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const target = (options) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, ...options });
const raw = target({ samples: isPlain ? 2 : 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
const sharp = [target({ depthBuffer: false }), target({ depthBuffer: false })];
const mixed = target({ depthBuffer: false });

const focus = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: { picture: { value: raw.texture }, depth: { value: raw.depthTexture }, range: { value: new THREE.Vector2() }, focus: { value: 10 }, open: { value: 0.4 }, pixel: { value: new THREE.Vector2() }, high: { value: 800 } },
  vertexShader: VERTEX,
  fragmentShader: `varying vec2 uv_; uniform sampler2D picture, depth; uniform vec2 range, pixel; uniform float focus, open, high;
float far(vec2 u){ float z = texture(depth, u).r; return range.x * range.y / (range.y - z * (range.y - range.x)); }
float blur(float z){ return clamp((1. / focus - 1. / z) * focus * open, -1., 1.) * high * .018; }
void main(){
  float z = far(uv_), own = blur(z);
  vec3 sum = texture(picture, uv_).rgb; float count = 1.; if (!(dot(sum, sum) < 1e6)) sum = vec3(0.);
  float turn = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 6.2832;
  // A look around first: how far does anything here reach?
  float wide = abs(own);
  for (int i = 0; i < ${isPlain ? 6 : 12}; i++) { float a = float(i) * 2.39996, r = sqrt((float(i) + 1.) / ${isPlain ? 6 : 12}.) * high * .017; float zz = far(uv_ + vec2(cos(a), sin(a)) * r * pixel); if (zz < z) wide = max(wide, abs(blur(zz))); }
  if (wide < .6) { gl_FragColor = vec4(sum, 1.); return; }
  wide += 1.;
  for (int i = 0; i < ${isPlain ? 12 : 30}; i++) {
    float r = sqrt((float(i) + .5) / ${isPlain ? 12 : 30}.) * wide, a = turn + float(i) * 2.39996;
    vec2 u = uv_ + vec2(cos(a), sin(a)) * r * pixel;
    float zz = far(u), b = blur(zz);
    // What lies behind something sharp must not bleed over it.
    float reach = zz > z + .02 * z ? min(abs(b), abs(own) * 1.6) : abs(b);
    float w = smoothstep(r - 1.2, r + 1.2, reach) / max(reach * reach, 1.) * wide * wide * .05;
    vec3 c = texture(picture, u).rgb;
    if (!(dot(c, c) < 1e6)) continue; sum += min(c, vec3(14.)) * w; count += w;
  }
  gl_FragColor = vec4(sum / count, 1.);
}`,
});
const join = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: { a: { value: null }, b: { value: null }, k: { value: 0 } },
  vertexShader: VERTEX,
  fragmentShader: "varying vec2 uv_; uniform sampler2D a, b; uniform float k; void main(){ vec3 c = texture(a, uv_).rgb; if (k > 0.) c = mix(c, texture(b, uv_).rgb, k); gl_FragColor = vec4(c, 1.); }",
});
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.35, 0.6, 0.8);
export const print = {
  picture: { value: mixed.texture },
  time,
  dark: { value: 0 },
  shape: { value: 1 },
  edge: { value: 0.5 },
  white: { value: 0 },
};
const paper = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: print,
  vertexShader: VERTEX,
  fragmentShader: `varying vec2 uv_; uniform sampler2D picture; uniform float time, dark, shape, edge, white;
vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec2 d = uv_ - .5; float r = dot(d * vec2(min(shape, 1.), 1.), d * vec2(min(shape, 1.), 1.));
  vec3 c = vec3(texture(picture, uv_ - d * r * .002).r, texture(picture, uv_).g, texture(picture, uv_ + d * r * .002).b);
  c *= 1. - smoothstep(.08, .8, r) * edge;
  c = mix(c, vec3(.75,.85,1.), white);
  c = film(c * (1. - dark));
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .22);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .024, 1.);
}`,
});

export let W = 1;
export let H = 1;
export const isPhone = isSmall;
let fine = 1;
export function fit({ W: w, H: h, ratio }) {
  [W, H] = [w, h];
  fine = ratio;
  renderer.setPixelRatio(ratio);
  renderer.setSize(w, h, false);
  const size = [Math.max(4, Math.round(w * ratio)), Math.max(4, Math.round(h * ratio))];
  for (const one of [raw, ...sharp, mixed]) one.setSize(...size);
  bloom.setSize(...size.map((n) => Math.max(4, isPlain ? n >> 1 : n)));
  print.shape.value = w / h;
}
const pass = (material, to) => {
  quad.material = material;
  renderer.setRenderTarget(to);
  renderer.render(quad, flat);
};
/** Brings the camera of a set up to date, so that onScreen knows where things are. */
export function aim({ camera, lens }) {
  camera.aspect = W / H;
  camera.updateProjectionMatrix();
  camera.projectionMatrix.elements[9] -= lens.lift;
  camera.updateMatrixWorld();
}
function shoot(set, to) {
  const { camera, lens } = set;
  aim(set);
  set.scene.updateMatrixWorld();
  set.shadows();
  set.before?.();
  renderer.setRenderTarget(raw);
  renderer.render(set.scene, camera);
  const u = focus.uniforms;
  u.range.value.set(camera.near, camera.far);
  u.focus.value = lens.focus;
  u.open.value = lens.open;
  u.high.value = Math.min(W * 1.3, H) * fine;
  u.pixel.value.set(1 / raw.width, 1 / raw.height);
  pass(focus, to);
}
/** Shows a set, or on the way from one to another two of them on top of each other. */
export function show(set, next, k, dt) {
  shoot(set, sharp[0]);
  if (next && k > 0) shoot(next, sharp[1]);
  join.uniforms.a.value = sharp[0].texture;
  join.uniforms.b.value = sharp[1].texture;
  join.uniforms.k.value = next ? k : 0;
  pass(join, mixed);
  const glow = next && k > 0.5 ? next.glow : set.glow;
  [bloom.strength, bloom.radius, bloom.threshold] = glow;
  bloom.render(renderer, null, mixed, dt, false);
  pass(paper, null);
}
/** Takes a still of a set into a texture, for a view through a window. */
export function still(set, camera, width, height) {
  const into = new THREE.WebGLRenderTarget(width, height, { type: THREE.HalfFloatType, samples: 4, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  return {
    camera,
    texture: into.texture,
    take() {
      const own = set.camera;
      set.uniforms.eye.value = camera.position;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      set.scene.updateMatrixWorld();
      set.shadows();
      renderer.setRenderTarget(into);
      renderer.render(set.scene, camera);
      set.uniforms.eye.value = own.position;
    },
  };
}
const spot = new THREE.Vector3();
/** Where a place of a set lies on the screen, in pixels. */
export function onScreen(set, x, y, z) {
  spot.set(x, y, z).project(set.camera);
  return { x: ((spot.x + 1) / 2) * W, y: ((1 - spot.y) / 2) * H, isBehind: spot.z > 1 };
}
