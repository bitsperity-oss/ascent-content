// The picture. The world is drawn once from below the water and once from above, then the mist is laid through it, the lens blurs what is
// near and far, bright things glow, and film is printed.
import * as THREE from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

export const canvas = document.querySelector("#water");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.autoClear = false;
renderer.setClearColor(0x000000, 1);
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(34, 1, 0.08, 1500);
const under = new THREE.PerspectiveCamera(34, 1, 0.08, 1500);

/** Always the same dice, so that every evening looks as it was composed. */
export const dice = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const tiled = (data, size) => {
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
};
/** Clouds of noise in r and g, and in b and a the slope of a third cloud, for waves. */
const noise = (() => {
  const size = 256;
  const random = dice(7);
  const fields = [0, 1, 2].map(() => {
    const sum = new Float32Array(size * size);
    for (let cells = 6, weight = 1; cells <= 96; cells *= 2, weight *= 0.5) {
      const grid = Float32Array.from({ length: cells * cells }, random);
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const [u, v] = [(x / size) * cells, (y / size) * cells];
          const [i, j] = [Math.floor(u), Math.floor(v)];
          const [a, b] = [u - i, v - j].map((f) => f * f * f * (f * (f * 6 - 15) + 10));
          const at = (p, q) => grid[(q % cells) * cells + (p % cells)];
          sum[y * size + x] += weight * ((at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b);
        }
      }
    }
    const [low, high] = sum.reduce(([l, h], v) => [Math.min(l, v), Math.max(h, v)], [9, -9]);
    return sum.map((v) => (v - low) / (high - low));
  });
  const data = new Uint8Array(size * size * 4);
  const wave = fields[2];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const dx = wave[y * size + ((x + 1) % size)] - wave[y * size + ((x + size - 1) % size)];
      const dy = wave[((y + 1) % size) * size + x] - wave[((y + size - 1) % size) * size + x];
      data.set([fields[0][i] * 255, fields[1][i] * 255, 128 + THREE.MathUtils.clamp(dx * 9, -1, 1) * 127, 128 + THREE.MathUtils.clamp(dy * 9, -1, 1) * 127], i * 4);
    }
  }
  return tiled(data, size);
})();

export const LIGHTS = 5;
const RINGS = 8;
/** What everything in the picture knows. */
export const world = {
  time: { value: 0 },
  noise: { value: noise },
  /** 1 while the sky is still bright, 0.35 when it is night. */
  dusk: { value: 1 },
  lightAt: { value: Array.from({ length: LIGHTS }, () => new THREE.Vector3(0, -90, 0)) },
  lightIs: { value: Array.from({ length: LIGHTS }, () => new THREE.Vector3()) },
  /** What a sky full of lanterns gives to everything below. */
  many: { value: 0 },
  isUnder: { value: 0 },
};

export const GLSL = `
uniform float time, dusk, many, isUnder;
uniform sampler2D noise;
uniform vec3 lightAt[${LIGHTS}], lightIs[${LIGHTS}];
float n2(vec2 p){ return texture2D(noise, p).r; }
float n3(vec2 p){ return texture2D(noise, p).g; }
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float sq(float x){ return x * x; }
float rim(vec3 n, vec3 v, float k){ return pow(clamp(1. - abs(dot(n, v)), 0., 1.), k); }
const vec2 WEST = vec2(-.30, -.954);
vec3 skyAt(vec3 d){
  float y = max(d.y, 0.);
  float side = max(dot(normalize(d.xz + 1e-5), WEST) * .5 + .5, 0.);
  float g = pow(side, 5.);
  vec3 c = mix(vec3(.098,.190,.292), vec3(.036,.098,.205), smoothstep(0., .16, y));
  c = mix(c, vec3(.0105,.038,.108), smoothstep(.07, .40, y));
  c = mix(c, vec3(.0035,.012,.046), smoothstep(.30, .90, y));
  c += g * (vec3(.40,.165,.085) * exp(-y * 17.) + vec3(.080,.032,.052) * exp(-y * 6.));
  return c * dusk + many * vec3(.050,.022,.008) * exp(-y * 4.);
}
vec3 mistAt(vec3 d){ return skyAt(vec3(d.x, .02, d.z)) * vec3(.52,.62,.70); }
/** The light of the evening and of the lanterns on something that is not paper. */
vec3 lit(vec3 p, vec3 n){
  vec3 c = mix(vec3(.010,.024,.042), vec3(.038,.082,.160), n.y * .5 + .5) * dusk;
  c += sq(max(dot(n.xz, WEST), 0.)) * vec3(.15,.075,.07) * dusk;
  c += many * vec3(.10,.045,.016) * (.6 + .4 * n.y);
  for (int i = 0; i < ${LIGHTS}; i++) {
    vec3 v = lightAt[i] - p; float d = dot(v, v);
    c += lightIs[i] * (.12 + .88 * max(dot(n, v / sqrt(d + .001)), 0.)) / (.25 + d);
  }
  return c;
}`;
/** In front of what lies under the water in the mirror. */
export const CLIP = "if (isUnder > .5 && at_.y < -.002) discard;";

// Sky, the mountains around the bay and the windows of the two villages.
const dome = new THREE.Mesh(
  new THREE.SphereGeometry(1200, 48, 32),
  new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: world,
    vertexShader: "varying vec3 to_; void main(){ to_ = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }",
    fragmentShader: `varying vec3 to_;
${GLSL}
float ridge(float a, float k){ return n2(vec2(a * k, k * .37)); }
void main(){
  vec3 d = normalize(to_);
  vec3 c = skyAt(d);
  float a = atan(d.x, -d.z);
  // Long thin clouds, lit from below by what is left of the day.
  float bank = n2(vec2(a * .16 + time * .0005, d.y * 1.7)) * .65 + n3(vec2(a * .55 - time * .0004, d.y * 6.)) * .35;
  float cloud = smoothstep(.50, .84, bank) * smoothstep(.015, .10, d.y) * (1. - smoothstep(.26, .62, d.y));
  float side = pow(max(dot(normalize(d.xz), WEST) * .5 + .5, 0.), 4.);
  c = mix(c, c * vec3(.62,.68,.80) + side * vec3(.26,.085,.075) * dusk * exp(-d.y * 6.), cloud * .85);
  // The first stars.
  vec3 s = d * 110.; vec3 cell = floor(s); float h = hash(cell.xy + cell.z * 17.3);
  if (h > .984 && d.y > .05) {
    vec3 o = fract(s) - .5 - (vec3(hash(cell.yz), hash(cell.zx), h * 61. - floor(h * 61.)) - .5) * .5;
    c += exp(-dot(o, o) * 90.) * smoothstep(.10, .5, d.y) * (1.25 - dusk) * vec3(.8,.9,1.1) * (.6 + .4 * sin(time * (1. + h * 9.) + h * 900.)) * 1.7 * (1. - cloud) * (1. - isUnder * .85);
  }
  // Four rows of mountains. Each stands at a distance of its own, so they part when the eye rises.
  float up = cameraPosition.y;
  vec3 mist = mistAt(d);
  float w = fwidth(d.y) * 1.2 + .00015;
  float e1 = d.y + up / 2600., e2 = d.y + up / 1700., e3 = d.y + up / 1050., e4 = d.y + up / 680.;
  float great = .215 * exp(-sq((a - .34) / .30)) + .100 * exp(-sq((a - .72) / .22)) + .07 * exp(-sq((a + .05) / .16));
  float h1 = .035 + great * .92 + (ridge(a, .55) - .5) * .060 + (ridge(a, 2.3) - .5) * .026 + (ridge(a, 8.) - .5) * .007;
  float h2 = .030 + .085 * smoothstep(.12, .85, abs(a + .05)) + (ridge(a, .8) - .5) * .070 + (ridge(a, 3.1) - .5) * .018 + (ridge(a, 13.) - .5) * .004;
  float h3 = .012 + .075 * smoothstep(.20, 1.1, abs(a + .02)) + (ridge(a + 3., 1.1) - .5) * .050 + (ridge(a, 6.) - .5) * .010 + (ridge(a, 31.) - .5) * .004;
  float h4 = -.004 + .055 * smoothstep(.30, 1.2, abs(a)) + (ridge(a + 5., 1.7) - .5) * .026 + (ridge(a, 17.) - .5) * .008 + (ridge(a, 60.) - .5) * .006;
  // Rock, folded four times and lit from the bright side of the sky. Snow stays where it is not too steep.
  float slope_ = 0., side_ = 0.;
  if (e1 < h1 + .01 && d.y > 0.) {
    vec2 rock = vec2(a * 8. + e1 * 5., e1 * 9.);
    float part = .5;
    for (int i = 0; i < 4; i++) {
      float here = 1. - abs(n3(rock) * 2. - 1.), next = 1. - abs(n3(rock + vec2(-.10, .13)) * 2. - 1.);
      slope_ += here * part; side_ += (here - next) * part;
      rock = mat2(1.62, 1.18, -1.18, 1.62) * rock + 7.3; part *= .52;
    }
  }
  side_ = clamp(side_ * 3.4, -1., 1.);
  float snow = smoothstep(.06, .21, e1 + (slope_ - .5) * .16) * smoothstep(-.95, -.15, side_);
  float in1 = smoothstep(-w, w, h1 - e1), in2 = smoothstep(-w, w, h2 - e2), in3 = smoothstep(-w, w, h3 - e3), in4 = smoothstep(-w, w, h4 - e4);
  vec3 far = mix(vec3(.030,.060,.112), vec3(.105,.150,.225) * (1. + side_ * .30), snow * .85) * dusk;
  c = mix(c, mix(far, mist, .30 + .55 * exp(-max(e1, 0.) * 26.)), in1);
  c = mix(c, mix(vec3(.014,.033,.066) * dusk, mist, .22 + .62 * exp(-max(e2, 0.) * 40.)), in2);
  c = mix(c, mix(vec3(.007,.018,.037) * dusk, mist, .10 + .60 * exp(-max(e3, 0.) * 62.)), in3);
  c = mix(c, mix(vec3(.0035,.010,.020) * dusk, mist, .04 + .60 * exp(-max(e4, 0.) * 95.)), in4);
  // Windows: a village on either side, dark in the gorge between them.
  vec2 g = vec2(a * 330., e3 * 330.); vec2 id = floor(g); float b = hash(id * .731 + 3.7);
  float town = exp(-sq((a + .235) / .085)) + exp(-sq((a - .185) / .075));
  town *= smoothstep(.002, .006, e3) * exp(-max(e3, 0.) * 48.);
  if (b < town * .42 * in3) {
    vec2 o = fract(g) - .5 - (vec2(hash(id + 9.), hash(id + 4.)) - .5) * .4;
    c += vec3(1.,.60,.24) * exp(-dot(o, o) * 30.) * (.8 + 1.3 * hash(id + 2.)) * (.9 + .1 * sin(time * 2. + b * 700.)) * (1.45 - dusk * .5);
  }
  gl_FragColor = vec4(c, 1.);
}`,
  }),
);
dome.frustumCulled = false;
dome.renderOrder = -10;
scene.add(dome);

// The water.
const mirror = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
const rings = Array.from({ length: RINGS }, () => new THREE.Vector4(0, 0, -99, 0));
let ringed = 0;
/** Something touches the water: a ring runs out from there. */
export function touchWater(x, z, strong = 1) {
  rings[ringed++ % RINGS].set(x, z, world.time.value, strong);
}
const mirrored = new THREE.Matrix4();
const water = new THREE.Mesh(
  new THREE.CircleGeometry(690, 96).rotateX(-Math.PI / 2),
  new THREE.ShaderMaterial({
    uniforms: { ...world, picture: { value: mirror.texture }, mirrored: { value: mirrored }, rings: { value: rings } },
    vertexShader: "varying vec3 at_; varying vec4 in_; uniform mat4 mirrored; void main(){ at_ = (modelMatrix * vec4(position, 1.)).xyz; in_ = mirrored * vec4(at_, 1.); gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",
    fragmentShader: `varying vec3 at_; varying vec4 in_;
uniform sampler2D picture; uniform vec4 rings[${RINGS}];
${GLSL}
vec2 slope(vec2 p){ return texture2D(noise, p).ba * 2. - 1. - .004; }
void main(){
  vec3 to = at_ - cameraPosition; float far = length(to); vec3 v = to / far;
  vec2 p = at_.xz;
  float breeze = .35 + .9 * smoothstep(.35, .8, n2(p * .006 + time * .002));
  vec2 s = slope(p * .055 + vec2(time * .0050, time * .0032)) * .50
         + slope(p * .021 - vec2(time * .0022, -time * .0030)) * .45
         + slope(p * .23 + vec2(-time * .013, time * .017)) * .34 * breeze * exp(-far * .012);
  // Far away one sees many small waves at once, and they even out.
  s *= .038 * mix(1., .42, smoothstep(9., 45., far));
  for (int i = 0; i < ${RINGS}; i++) {
    float age = time - rings[i].z; if (age < 0. || age > 9.) continue;
    vec2 q = p - rings[i].xy; float r = length(q) + .001, front = age * .42;
    float x = (r - front) * 15.;
    float wave = sin(x) * exp(-x * x * .035) * exp(-age * .55) * smoothstep(0., .25, age) / (1. + r * .7);
    s += q / r * wave * rings[i].w * .13;
  }
  vec3 n = normalize(vec3(-s.x, 1., -s.y));
  vec2 uv = in_.xy / in_.w;
  // The slope moves the picture in the mirror, the farther away the flatter, and always more up and down than sideways.
  vec2 off = vec2(s.x * .55, s.y * 1.15) * (1. + 2.2 / (1. + far * .25));
  float rough = .0035 + .010 * breeze * smoothstep(2., 40., far);
  vec3 c = vec3(0.); float sum = 0.;
  for (int i = 0; i < 7; i++) {
    float k = (float(i) - 3.) / 3.; float weight = exp(-k * k * 1.6);
    float j = (hash(gl_FragCoord.xy + float(i) * 7.) - .5) * .25;
    c += texture2D(picture, clamp(uv + off + vec2((n3(p * .9 + k) - .5) * rough * .5, (k + j) * rough * 1.7), .002, .998)).rgb * weight; sum += weight;
  }
  c /= sum;
  // Warm light keeps its warmth in the water.
  c *= mix(vec3(1.), vec3(1.32,.96,.66), smoothstep(.05, .6, c.r - c.b));
  float look = max(dot(-v, n), 0.);
  float fresnel = .045 + .955 * pow(max(1. - look, 0.), 4.2);
  vec3 deep = vec3(.0035,.013,.024) * (.4 + dusk) + many * vec3(.004,.003,.002);
  c = mix(deep, c * vec3(.90,.95,1.), clamp(fresnel * 1.18 + .06, 0., 1.));
  gl_FragColor = vec4(c, 1.);
}`,
  }),
);
water.renderOrder = -5;
scene.add(water);

// Mist, lens, glow and film.
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const VERTEX = "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const target = (options) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, ...options });
const raw = target({ samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
const hazy = target({ depthBuffer: false });
const [half, wide, soft] = [0, 1, 2].map(() => target({ depthBuffer: false }));
const flatPass = (uniforms, fragmentShader) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VERTEX, fragmentShader });

export const air = { thick: { value: 1 } };
const mist = flatPass(
  { ...world, ...air, picture: { value: raw.texture }, depth: { value: raw.depthTexture }, back: { value: new THREE.Matrix4() } },
  `varying vec2 uv_;
uniform sampler2D picture, depth; uniform mat4 back; uniform float thick;
${GLSL}
void main(){
  float z = texture2D(depth, uv_).r;
  vec4 at = back * vec4(vec3(uv_, min(z, .99999)) * 2. - 1., 1.); at.xyz /= at.w;
  vec3 ray = at.xyz - cameraPosition; float far = length(ray); ray /= far;
  bool isSky = z >= 1.;
  vec3 c = texture2D(picture, uv_).rgb;
  if (!(c.r + c.g + c.b < 900.)) c = vec3(0.);
  if (isSky) far = 640.;
  float j = hash(gl_FragCoord.xy + fract(time) * 61.);
  vec3 m = mistAt(ray) + many * vec3(.040,.021,.012);
  // Veils over the water, each at a pace of its own.
  float clear = 1.;
  for (int i = 0; i < 9; i++) {
    float d = 7. * pow(1.62, float(i)) * (.90 + .20 * j);
    if (d > far) break;
    vec3 p = cameraPosition + ray * d;
    float low = exp(-max(p.y, 0.) * (1.25 / (1. + d * .022)));
    vec2 q = p.xz * (.030 / (1. + d * .02)) + vec2(p.y * .10, 0.) + vec2(time * .0042, float(i) * .37);
    float bank = smoothstep(.34, .86, n2(q) * .62 + n3(q * 2.3 + 3.1) * .38);
    clear *= 1. - clamp(thick * low * (.018 + bank * .34), 0., .9) * smoothstep(6., 26., d);
  }
  float veil = isSky ? 0. : 1. - exp(-pow(far / 330., 1.5) * thick);
  c = mix(m, c, clear * (1. - veil));
  // Each light that is near wears a small halo.
  for (int i = 0; i < ${LIGHTS}; i++) {
    vec3 v = lightAt[i] - cameraPosition; float b = dot(v, ray), q = sqrt(max(dot(v, v) - b * b, .10));
    c += lightIs[i] * ((atan((far - b) / q) + atan(b / q)) / q) * .0030 * thick;
  }
  gl_FragColor = vec4(c, 1.);
}`,
);

/** Where the lens is sharp (in metres), and how wide it is open. */
export const focus = { at: { value: 3 }, open: { value: 1 } };
const glass = { depth: { value: raw.depthTexture }, at: focus.at, open: focus.open, planes: { value: new THREE.Vector2(camera.near, camera.far) }, most: { value: 12 } };
const BLUR = `varying vec2 uv_; uniform sampler2D picture, depth; uniform float at, open, most; uniform vec2 planes;
float away(vec2 uv){ float z = texture2D(depth, uv).r * 2. - 1.; return 2. * planes.x * planes.y / (planes.y + planes.x - z * (planes.y - planes.x)); }
float blurOf(float d){ return clamp(abs(1. / at - 1. / d) * open * 3.2, 0., 1.) * most; }`;
// Half as large: first the picture with its blur in the fourth number, then the round of the lens gathers it.
const halve = flatPass({ ...glass, picture: { value: hazy.texture } }, `${BLUR} void main(){ gl_FragColor = vec4(min(texture2D(picture, uv_).rgb, vec3(14.)), away(uv_)); }`);
const lens = flatPass(
  { ...glass, picture: { value: half.texture }, pixel: { value: new THREE.Vector2() } },
  `${BLUR} uniform vec2 pixel;
void main(){
  vec4 here = texture2D(picture, uv_); float d0 = here.a, b0 = blurOf(d0);
  vec3 sum = here.rgb; float count = 1., front = 0.;
  float k = most * most / 88., r = max(sqrt(k), .5);
  for (int i = 0; i < 44; i++) {
    float a = float(i) * 2.39996323;
    vec4 t = texture2D(picture, uv_ + vec2(cos(a), sin(a)) * pixel * r);
    float b = blurOf(t.a);
    if (t.a > d0) b = min(b, b0 * 2.);
    float m = smoothstep(r - .7, r + .7, b);
    if (t.a < d0 * .96) front += m;
    sum += mix(sum / count, t.rgb, m); count += 1.;
    r += k / r;
    if (r > most) break;
  }
  gl_FragColor = vec4(sum / count, max(smoothstep(.35, 1.3, b0), min(front / 9., 1.)));
}`,
);
const lay = flatPass(
  { ...glass, picture: { value: hazy.texture }, blurred: { value: wide.texture } },
  // Each point asks for itself too, so that no sharp light behind shines through along an edge.
  `${BLUR} uniform sampler2D blurred; void main(){ vec4 b = texture2D(blurred, uv_); float own = smoothstep(.35, 1.3, blurOf(away(uv_))); gl_FragColor = vec4(mix(texture2D(picture, uv_).rgb, b.rgb, max(b.a, own)), 1.); }`,
);

const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.3, 0.7, 0.85);
export const print = {
  picture: { value: soft.texture },
  time: world.time,
  shape: { value: 1 },
  bright: { value: 1.25 },
  /** A breath of white gold over everything, for the great moment. */
  flash: { value: 0 },
  /** How dark the lower edge is, so that a line can be read in front of a thousand lights. */
  quiet: { value: 0 },
};
const film = flatPass(
  print,
  `varying vec2 uv_; uniform sampler2D picture; uniform float time, shape, bright, flash, quiet;
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec2 d = (uv_ - .5) * vec2(min(shape, 1.), min(1. / shape, 1.) * .5 + .5); float r = dot(d, d);
  vec2 k = (uv_ - .5) * r * .0024;
  vec3 c = vec3(texture2D(picture, uv_ - k).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + k).b);
  c *= 1. - smoothstep(.10, .62, r) * .50;
  c *= 1. - quiet * .74 * smoothstep(shape < 1. ? .34 : .33, shape < 1. ? .24 : .20, uv_.y);
  c = c * bright + flash * vec3(1.,.72,.42);
  c = aces(c);
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .18);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .020, 1.);
}`,
);

/** How far the middle of the picture is moved in the lens, -1 to 1. */
export const shift = { x: 0, y: 0 };
export function resize({ W, H, ratio }) {
  renderer.setPixelRatio(ratio);
  renderer.setSize(W, H, false);
  const [w, h] = [Math.max(2, Math.round(W * ratio)), Math.max(2, Math.round(H * ratio))];
  for (const one of [raw, hazy, soft]) one.setSize(w, h);
  mirror.setSize(Math.round(w * 0.5), Math.round(h * 0.5));
  bloom.setSize(w / 2, h / 2);
  const [w2, h2] = [Math.max(1, w >> 1), Math.max(1, h >> 1)];
  half.setSize(w2, h2);
  wide.setSize(w2, h2);
  lens.uniforms.pixel.value.set(1 / w2, 1 / h2);
  glass.most.value = Math.min(11, Math.max(3.5, Math.min(w2, h2) * 0.0165));
  camera.aspect = W / H;
  print.shape.value = W / H;
}

export function aim() {
  camera.updateProjectionMatrix();
  camera.projectionMatrix.elements[8] += shift.x;
  camera.projectionMatrix.elements[9] += shift.y;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  camera.updateMatrixWorld();
}

const pass = (material, to) => {
  quad.material = material;
  renderer.setRenderTarget(to);
  renderer.render(quad, flat);
};
const bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
const ahead = new THREE.Vector3();
export function draw(dt) {
  aim();
  // From below: the same eye, turned over at the water.
  under.position.copy(camera.position).setY(-camera.position.y);
  camera.getWorldDirection(ahead);
  under.up.set(0, 1, 0).applyQuaternion(camera.quaternion);
  under.up.y *= -1;
  under.lookAt(under.position.x + ahead.x, under.position.y - ahead.y, under.position.z + ahead.z);
  under.projectionMatrix.copy(camera.projectionMatrix);
  under.projectionMatrix.elements[8] *= -1;
  under.projectionMatrixInverse.copy(under.projectionMatrix).invert();
  under.updateMatrixWorld();
  mirrored.copy(bias).multiply(under.projectionMatrix).multiply(under.matrixWorldInverse);
  water.visible = false;
  world.isUnder.value = 1;
  renderer.setRenderTarget(mirror);
  renderer.clear();
  renderer.render(scene, under);
  water.visible = true;
  world.isUnder.value = 0;
  renderer.setRenderTarget(raw);
  renderer.clear();
  renderer.render(scene, camera);
  mist.uniforms.back.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
  pass(mist, hazy);
  pass(halve, half);
  pass(lens, wide);
  pass(lay, soft);
  bloom.render(renderer, null, soft, dt, false);
  pass(film, null);
}
