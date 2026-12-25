// The picture: everything solid is drawn first, with light that has come through the water. Then the water itself is laid over it,
// for every pixel on the side of the surface on which it lies. So the eye may be above, below, or right in the line between.
import * as THREE from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { isCalm } from "../../../shared/together/film.js";
import { TILE, createWater } from "./water.js";

export const canvas = document.querySelector("#sea");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.autoClear = false;
renderer.setClearColor(0x000000, 0);
export const isSmall = Math.min(screen.width, screen.height) < 600;
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(50, 1, 0.12, 900);
export const water = createWater(renderer, isSmall);

const noise = (() => {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  let seed = 11;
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

const SHADE = isSmall ? 1024 : 1536;
const shade = new THREE.WebGLRenderTarget(SHADE, SHADE, { depthTexture: new THREE.DepthTexture(SHADE, SHADE, THREE.UnsignedIntType) });
shade.depthTexture.minFilter = shade.depthTexture.magFilter = THREE.NearestFilter;

/** What everything on the stage knows. */
export const world = {
  time: { value: 0 },
  waves: { value: 0 },
  noise: { value: noise },
  surface: { value: water.surface },
  light: { value: water.light },
  /** How high the sea stands over the zero of the scene. */
  sea: { value: 0 },
  /** Height of the long waves in metres, and of the short ones (1 is a calm lagoon). */
  swell: { value: 0 },
  chop: { value: 1 },
  /** 1 calms the sea right in front of the eye, so that the line between above and below stands still. */
  still: { value: 0 },
  /** Towards the sun, in the air and, bent at the surface, in the water. */
  sun: { value: new THREE.Vector3(0, 1, 0) },
  sunUnder: { value: new THREE.Vector3(0, 1, 0) },
  sunIs: { value: new THREE.Vector3(1, 0.93, 0.8) },
  storm: { value: 0 },
  /** What a metre of water takes from the light, and what it gives back. */
  take: { value: new THREE.Vector3(0.11, 0.03, 0.021) },
  give: { value: new THREE.Vector3(0.0004, 0.0052, 0.0082) },
  shafts: { value: 1 },
  /** The stone, for its shadow and the beam through its hole. */
  stoneAt: { value: new THREE.Vector3(0, -99, 0) },
  stoneTo: { value: new THREE.Vector3(0, 0, 1) },
  stoneIs: { value: new THREE.Vector3(1.4, 0.3, 0.17) },
  /** A ring that runs through water and air from a touch: middle, radius, strength. */
  ringAt: { value: new THREE.Vector3() },
  ring: { value: new THREE.Vector2(0, 0) },
  eye: { value: camera.position },
  isShade: { value: 0 },
  shadeTo: { value: new THREE.Matrix4() },
  shadeMap: { value: null },
  shadeOn: { value: 0 },
};

const f = (x) => x.toFixed(4);
export const LONG = [
  [0.92, 0.39, 41, 0.42, 0.3],
  [0.99, -0.12, 27, 0.27, 1.9],
  [0.7, 0.71, 18.5, 0.19, 4.1],
  [0.86, -0.5, 12.3, 0.12, 2.6],
].map(([x, z, length, high, phase]) => ({ x, z, k: 6.2832 / length, speed: Math.sqrt((9.81 * 6.2832) / length), high, phase }));

export const GLSL = `
uniform float time, waves, still, sea, swell, chop, storm, shafts, isShade, shadeOn;
uniform sampler2D noise, surface, light, shadeMap;
uniform vec3 sun, sunUnder, sunIs, take, give, stoneAt, stoneTo, stoneIs, ringAt, eye;
uniform vec2 ring;
uniform mat4 shadeTo;
float n2(vec2 p){ return texture2D(noise, p).r; }
vec3 sides = vec3(.3333); // how much a surface looks along each axis
float n3(vec3 p){
  return texture2D(noise, p.xy).r * sides.z + texture2D(noise, p.yz + .37).g * sides.x + texture2D(noise, p.zx + .71).b * sides.y;
}
bool isStone = false;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

// Height of the sea over its zero, and its slope.
vec3 waveAt(vec2 p, float lod){
  vec3 s = textureLod(surface, p / ${f(TILE)}, lod).rgb;
  vec2 q = vec2(p.x * .8 - p.y * .6, p.x * .6 + p.y * .8) * .37;
  vec3 b = textureLod(surface, q / ${f(TILE)} + .31, lod).rgb;
  s += vec3(b.x, vec2(b.y * .8 + b.z * .6, -b.y * .6 + b.z * .8)) * .55;
  s *= chop * mix(1., smoothstep(1., 18., length(p - eye.xz)), still);
  if (swell > .001) {
    ${LONG.map(({ x, z, k, speed, high, phase }) => `{ float a = ${f(k)} * dot(p, vec2(${f(x)}, ${f(z)})) - ${f(speed)} * waves + ${f(phase)}; float c = max(.5 + .5 * sin(a), 0.); s += swell * ${f(high)} * vec3(2.6 * pow(c, 1.7) - 1.1, 2.6 * .85 * pow(c, .7) * cos(a) * ${f(k)} * vec2(${f(x)}, ${f(z)})); }`).join("\n    ")}
  }
  return s;
}

vec3 cloudy(vec3 d, vec3 c, vec3 up){
  if (d.y < .015) return c;
  vec2 p = d.xz / (d.y + .16) * .085 + vec2(time * .0009, 0.) + vec2(.12, .4);
  float a = n2(p) * .62 + n2(p * 2.9 + .3) * .26 + n2(p * 8.1 - .2) * .12;
  vec2 to = sun.xz * .012;
  float b = n2(p + to) * .62 + n2((p + to) * 2.9 + .3) * .26 + n2((p + to) * 8.1 - .2) * .12;
  float is = smoothstep(mix(.53, .30, storm), mix(.72, .62, storm), a);
  float lit = clamp(.62 + (a - b) * 7., 0., 1.25);
  vec3 cloud = mix(up * .85 + .16, vec3(1.05, 1.0, .94) * (.45 + .75 * lit), .8);
  cloud = mix(cloud, mix(vec3(.03,.045,.055), vec3(.16,.19,.20), lit * (1.3 - a)), storm);
  return mix(c, cloud, is * smoothstep(.015, .13, d.y));
}
vec3 skyAt(vec3 d){
  float y = max(d.y, 0.), a = max(dot(d, sun), 0.);
  vec3 up = vec3(.07, .27, .66), low = vec3(.52, .78, .92);
  vec3 c = mix(low, up, pow(smoothstep(-.04, .85, y), .55));
  c += vec3(1., .82, .55) * (pow(a, 6.) * .16 + pow(a, 60.) * .35);
  c = mix(c, mix(vec3(.10, .135, .15), vec3(.025, .035, .045), smoothstep(0., .5, y)), storm);
  c += storm * vec3(.62, .60, .50) * exp(-(y - .035) * (y - .035) * 256.) * (.25 + .75 * pow(max(dot(normalize(d.xz), vec2(.35, -.94)), 0.), 3.));
  c = cloudy(d, c, up);
  return c + vec3(1., .9, .72) * smoothstep(.99955, .99985, a) * 60. * (1. - storm);
}

// Whether the stone stands between a point and the sun: a thick round wall with a hole in it.
float pastStone(vec3 p, vec3 to){
  float along = dot(to, stoneTo);
  float lean = max(abs(along), .02);
  vec3 v = stoneAt - p;
  float t = dot(v, stoneTo) / (along < 0. ? -lean : lean);
  if (t < -stoneIs.z / lean) return 1.;
  vec3 q = p + to * max(t, 0.) - stoneAt;
  float r = length(q - stoneTo * dot(q, stoneTo));
  float blur = .012 + max(t, 0.) * .022;
  float hole = max(stoneIs.y - stoneIs.z * .55 * sqrt(max(1. - along * along, 0.)) / lean, .03);
  return 1. - (1. - smoothstep(stoneIs.x - blur, stoneIs.x + blur, r)) * smoothstep(hole - blur, hole + blur, r);
}
float pastThings(vec3 p, float bias){
  if (shadeOn < .5) return 1.;
  vec4 q = shadeTo * vec4(p, 1.); q.xyz = q.xyz * .5 + .5;
  if (q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1. || q.z > 1.) return 1.;
  float s = 0., turn = hash(gl_FragCoord.xy) * 6.28;
  for (int i = 0; i < 5; i++) {
    float a = turn + float(i) * 2.4;
    s += step(q.z - bias, texture2D(shadeMap, q.xy + vec2(cos(a), sin(a)) * sqrt((float(i) + .5) / 5.) * ${f(2.2 / SHADE)}).r);
  }
  return s / 5.;
}
// Sunlight that has come through the waves to a point under water.
vec3 netAt(vec3 p, float lod){
  float d = max(sea - p.y, 0.);
  vec2 q = (p.xz + sunUnder.xz / sunUnder.y * d) / ${f(TILE)};
  vec3 c = textureLod(light, q, lod + d * .05).rgb;
  return mix(vec3(1.), c, smoothstep(0., .9, d));
}
vec3 left(float metres){ return exp(-take * metres); }
vec3 sunAt(vec3 p){
  if (p.y > sea) return sunIs * 1.25 * (1. - storm * .93) * pastThings(p, .0011);
  float d = sea - p.y;
  return sunIs * 1.6 * (1. - storm * .9) * left(d / sunUnder.y * .7) * mix(vec3(.75), netAt(p, 0.), .92 * (1. - storm)) * (isStone ? 1. : pastStone(p, sunUnder)) * pastThings(p, .0013);
}
vec3 around(vec3 p, vec3 n){
  float up = n.y * .5 + .5;
  if (p.y > sea) return mix(vec3(.17, .15, .10), vec3(.17, .26, .38), up) * mix(1., .20, storm);
  float d = sea - p.y;
  return mix(vec3(.20, .30, .28), vec3(.18, .40, .47), up) * left(d * 1.1) * mix(1., .3, storm);
}
/** The light on something at p that looks to n. soft: lets light through, like a leaf or a coral. shine: 0 to 1. */
vec3 lit(vec3 p, vec3 n, vec3 c, float soft, float shine, float self){
  vec3 to = p.y > sea ? sun : sunUnder;
  float face = dot(n, to);
  vec3 s = sunAt(p + n * .02);
  vec3 out_ = c * (around(p, n) + s * (max(face, 0.) + soft * (.25 + .45 * max(-face, 0.))) * self);
  vec3 v = normalize(eye - p), h = normalize(v + to);
  out_ += s * shine * pow(max(dot(n, h), 0.), 40.) * .9 * self + around(p, n) * shine * pow(1. - max(dot(n, v), 0.), 4.) * .7;
  float r = length(p - ringAt);
  out_ += c * vec3(1., .85, .5) * ring.y * exp(-(r - ring.x) * (r - ring.x) * 2.56) * 2.2;
  return out_;
}`;

/**
 * Everything solid. vertex may change p and n (in the thing) or at and wn (in the world), fragment may change c, n, soft, shine, self and glow.
 * The same material draws the shadow, so what moves in the wind moves in its shadow.
 */
export function matter({ uniforms = {}, head = "", vertex = "", late = "", fragment = "", side = THREE.FrontSide, defines = {} }) {
  return new THREE.ShaderMaterial({
    uniforms: { ...world, ...uniforms },
    vertexColors: true,
    side,
    defines,
    vertexShader: `${GLSL.replace(/hash\(gl_FragCoord.xy\)/g, "0.")}
varying vec3 at, nor, tone, loc, own; ${head.replaceAll("varying_", "varying")}
void main(){
  vec3 p = position, n = normal, tint = color;
  #ifdef USE_INSTANCING
  mat4 m = modelMatrix * instanceMatrix;
  #else
  mat4 m = modelMatrix;
  #endif
  loc = p; own = n;
  ${vertex}
  vec3 to = (m * vec4(p, 1.)).xyz, wn = normalize(mat3(m) * n);
  ${late}
  at = to; nor = wn; tone = tint;
  gl_Position = isShade > .5 ? shadeTo * vec4(to, 1.) : projectionMatrix * viewMatrix * vec4(to, 1.);
}`,
    fragmentShader: `${GLSL}
varying vec3 at, nor, tone, loc, own; ${head.replace(/^\s*attribute .*$/gm, "").replaceAll("varying_", "varying")}
void main(){
  vec3 c = tone, n = normalize(nor) * (gl_FrontFacing ? 1. : -1.), glow = vec3(0.);
  float soft = 0., shine = 0., self = 1.; sides = pow(abs(own) + .02, vec3(5.)); sides /= sides.x + sides.y + sides.z;
  ${fragment}
  if (isShade > .5) { gl_FragColor = vec4(1.); return; }
  gl_FragColor = vec4(lit(at, normalize(n), c, soft, shine, self) + glow, 1.);
}`,
  });
}

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const VERTEX = "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const target = (options) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, ...options });
const raw = target({ samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
const hazy = target({ depthBuffer: false });
const full = (uniforms, fragmentShader) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VERTEX, fragmentShader });

const beamed = target({ depthBuffer: false });
const wetUniforms = { ...world, beams: { value: beamed.texture }, cell: { value: new THREE.Vector2() }, picture: { value: raw.texture }, depth: { value: raw.depthTexture }, back: { value: new THREE.Matrix4() }, toEye: { value: new THREE.Matrix4() }, near: { value: 0.12 }, foamOn: { value: 1 } };
const WET = `varying vec2 uv_;
uniform sampler2D picture, depth, beams; uniform mat4 back, toEye; uniform float near, foamOn; uniform vec2 cell;
${GLSL}
#define STEPS ${isSmall ? 16 : 26}
vec3 placeOf(vec2 uv, float z){ vec4 a = back * vec4(vec3(uv, z) * 2. - 1., 1.); return a.xyz / a.w; }
float phase(float a){ return .22 + 1.5 * pow(max(a, 0.), 5.) + 3.2 * pow(max(a, 0.), 28.); }

// The light that water sends to the eye between two points, with the shafts in it.
vec3 along(vec3 from, vec3 ray, float far, float j){
  vec3 sum = vec3(0.);
  far = min(far, 60.);
  float p_ = phase(dot(ray, sunUnder)) * shafts, before = 0.;
  for (int i = 0; i < STEPS; i++) {
    float k = (float(i) + j) / float(STEPS), t = far * k * (.35 + .65 * k);
    float next = (float(i) + 1.) / float(STEPS); next = far * next * (.35 + .65 * next);
    float dt = next - before; before = next;
    vec3 p = from + ray * t;
    float d = max(sea - p.y, 0.);
    float net = textureLod(light, (p.xz + sunUnder.xz / sunUnder.y * d) / ${f(TILE)}, 2.6).g;
    net = net * net * .8 + .12;
    vec3 s = sunIs * net * p_ * pastStone(p, sunUnder) * left(d / sunUnder.y * .8) * (1. - storm * .85);
    sum += left(t) * (give * left(d * 1.25) * mix(1., .35, storm) + s * vec3(.0050, .0072, .0066)) * dt;
  }
  return sum;
}
vec3 shaft(float path){
  vec4 sum = vec4(0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec4 b = texture2D(beams, uv_ + vec2(x, y) * cell * 1.2);
    float w = 1. / (.02 + abs(b.a - path) / path);
    sum += vec4(b.rgb, 1.) * w;
  }
  return sum.rgb / sum.a;
}
vec3 deepBelow(vec3 dir){ return give / take * (.30 + .3 * max(dir.y + .4, 0.)) * mix(1., .3, storm); }

// Where a ray meets the moving surface. Gives back a distance, or -1.
float meets(vec3 from, vec3 ray, float far){
  float high = .16 * chop + swell * 1.5 + .02; if (swell > .05) far = min(far, 420.);
  float a = (sea + high - from.y) / ray.y, b = (sea - high - from.y) / ray.y;
  float t0 = max(min(a, b), 0.), t1 = min(max(a, b), far);
  if (abs(ray.y) < 1e-4) { t0 = 0.; t1 = far; }
  if (t1 <= t0) return -1.;
  if (swell < .05 && abs(ray.y) > .22) {
    if ((from.y - sea - waveAt(from.xz, 0.).x) * ray.y >= 0.) return -1.;
    float t = clamp((sea - from.y) / ray.y, t0, t1);
    for (int i = 0; i < 3; i++) t = clamp(t + (sea + waveAt((from + ray * t).xz, 0.).x - from.y - ray.y * t) / ray.y * .85, 0., t1);
    return t < t1 - 1e-3 || far > 700. ? t : -1.;
  }
  float lod = 0.;
  vec3 p = from + ray * t0; float h0 = p.y - sea - waveAt(p.xz, lod).x, t = t0;
  int n = swell > .05 ? 34 : 10;
  for (int i = 1; i <= n; i++) {
    float k = float(i) / float(n), t2 = mix(t0, t1, swell > .05 ? k * k * .6 + k * .4 : k);
    p = from + ray * t2; float h = p.y - sea - waveAt(p.xz, lod).x;
    if (h * h0 <= 0. && i > 0) {
      float ta = t, tb = t2, ha = h0;
      for (int m = 0; m < 4; m++) { float tm = mix(ta, tb, .5); p = from + ray * tm; float hm = p.y - sea - waveAt(p.xz, lod).x; if (hm * ha <= 0.) tb = tm; else { ta = tm; ha = hm; } }
      return mix(ta, tb, .5);
    }
    h0 = h; t = t2;
  }
  return -1.;
}
vec3 solid(vec2 uv, out vec3 where){
  float z = texture2D(depth, uv).r; where = placeOf(uv, z);
  if (z >= 1.) return vec3(-1.);
  return texture2D(picture, uv).rgb;
}
vec2 onScreen(vec3 p){ vec4 q = toEye * vec4(p, 1.); return q.w > 0. ? q.xy / q.w * .5 + .5 : vec2(-1.); }
`;
export const wet = full(wetUniforms, `${WET}
void main(){
  float z = texture2D(depth, uv_).r;
  vec3 there = placeOf(uv_, z), first = placeOf(uv_, 0.);
  vec3 ray = normalize(first - eye), thing = texture2D(picture, uv_).rgb;
  bool isOpen = z >= 1.;
  float far = isOpen ? 800. : length(there - eye);
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + fract(time * 13.) * .618);
  // The window of the camera is itself a little sheet that the sea washes over.
  float over = first.y - sea - waveAt(first.xz, 1.).x - still * (.0046 * sin(waves * .9 + uv_.x * 2.6) + .0016 * sin(waves * 2.3 - uv_.x * 9.));
  bool isUnder = over < 0.;
  vec3 c;
  float start = length(first - eye), hit = meets(first, ray, far - start); if (hit >= 0.) hit += start;
  if (isUnder) {
    bool isOut = hit > 0. && ray.y > 0.;
    float path = isOut ? hit : min(far, 90.);
    if (!isOut) c = thing;
    else {
      vec3 p = eye + ray * hit;
      vec3 w = waveAt(p.xz, min(log2(1. + hit * .06), 4.)); vec3 n = -normalize(vec3(-w.y, 1., -w.z));
      float face = max(-dot(ray, n), 0.);
      vec3 out_ = refract(ray, n, 1.333);
      float bounce = 1.;
      if (dot(out_, out_) > .5) { bounce = .02 + .98 * pow(1. - max(dot(out_, -n), 0.), 5.); }
      vec3 down = reflect(ray, n); down.y = -abs(down.y);
      float floor_ = min((p.y - sea + 6.) / max(-down.y, .06), 40.);
      vec3 mirror = deepBelow(down) + vec3(.35, .42, .36) * sunIs * left(floor_ + 6.) * .8;
      c = mirror;
      if (bounce < 1.) {
        vec3 up = skyAt(normalize(out_));
        vec2 uv = onScreen(p + normalize(out_) * 14.); vec3 w2;
        if (swell < .05 && uv.x > .0 && uv.x < 1. && uv.y > 0. && uv.y < 1.) { vec3 s = solid(uv, w2); if (s.x >= 0. && w2.y > sea + .1) up = s; }
        c = mix(min(up, vec3(24.)), mirror, bounce);
      }
    }
    if (isOut && isOpen) c += thing;
    c = c * left(path) + shaft(path);
  } else {
    if (hit < 0. || ray.y > 0. && !isOpen && hit < 0.) {
      c = isOpen ? skyAt(ray) + thing : thing;
      if (!isOpen) c = mix(c, mix(vec3(.55, .76, .88), vec3(.11, .14, .155), storm), 1. - exp(-pow(far / mix(420., 110., storm), 1.6)));
      else if (ray.y < 0.) c = skyAt(vec3(ray.x, .0, ray.z));
    } else {
      vec3 p = eye + ray * hit;
      float lod = min(log2(1. + hit * .05), 6.);
      vec3 w = waveAt(p.xz, lod);
      vec3 n = normalize(vec3(-w.y, 1., -w.z));
      vec3 fine = textureLod(surface, p.xz / 3.1 + time * .02, lod).rgb; n = normalize(n + vec3(-fine.y, 0., -fine.z) * .35 * chop);
      float face = max(-dot(ray, n), 0.02);
      float bounce = .02 + .98 * pow(1. - face, 5.);
      // What stands on the shore stands in the water too.
      vec3 up = reflect(ray, n); up.y = abs(up.y);
      vec3 mirror = skyAt(up); mirror = min(mirror, vec3(9.));
      float step_ = .5 + hit * .05;
      for (int i = 0; i < ${isSmall ? 7 : 12}; i++) {
        vec3 q = p + up * step_ * (1. + float(i) * .35) * (float(i) + j);
        vec2 uv = onScreen(q); if (uv.x < 0. || uv.x > 1. || uv.y > 1. || uv.y < 0.) break;
        vec3 w2; vec3 s = solid(uv, w2);
        if (s.x >= 0. && length(w2 - eye) < length(q - eye) && length(w2 - q) < 9. && w2.y > sea + .05) { mirror = swell > .05 ? mix(mirror, s, .45) : s; break; }
      }
      // And through it: the floor, moved by the waves.
      vec2 uv = uv_ + n.xz * vec2(.05, .08) * clamp(4. / hit, 0., 1.);
      vec3 w2; vec3 s = solid(uv, w2);
      if (s.x < 0. || w2.y > p.y || length(w2 - eye) < hit) { s = solid(uv_, w2); if (s.x < 0.) { w2 = p + refract(ray, n, .75) * 60.; s = vec3(0.); } }
      float path = min(length(w2 - p), 60.);
      vec3 gives = mix(give / take * .85, vec3(.010, .034, .040), storm) * (1. - left(path));
      vec3 through = s * left(path) + gives;
      c = mix(through, mirror, bounce);
      // Foam where the wave breaks, and where the sea runs out on the sand.
      float shallow = p.y - w2.y;
      float lace = n2(p.xz * .21 + time * .01) * .6 + n2(p.xz * .63 - time * .017) * .4;
      float edge = foamOn * smoothstep(.55, .02, shallow + .22 * sin(time * .9 + p.x * .35 + lace * 5.)) * step(0., shallow);
      float crest = smoothstep(.95, 1.5, w.x / max(swell, .5)) * storm * .75 + smoothstep(.62, 1.3, length(w.yz)) * storm * .8;
      float foam = clamp(max(edge * 1.1, crest) * smoothstep(.36, .62, lace + edge * .12 + crest * .1), 0., 1.);
      c = mix(c, (sunIs * 1.05 * max(dot(n, sun) + .25, 0.) * (1. - storm * .8) + vec3(.30, .38, .42) * mix(1., .6, storm)), foam * .9);
      vec3 h = normalize(sun - ray);
      c += sunIs * pow(max(dot(n, h), 0.), 700.) * 26. * (1. - storm) * step(0., dot(n, sun));
      c = mix(c, mix(vec3(.55, .76, .88), vec3(.11, .14, .155), storm), 1. - exp(-pow(hit / mix(420., 110., storm), 1.6)));
    }
  }
  // The line where the glass goes under.
  float brim = over / max(fwidth(over), 1e-5);
  if (abs(sea - eye.y) < 1.) {
    float band = exp(-(brim + 2.5) * (brim + 2.5) / 12.25);
    c = mix(c, mix(give / take * .25, vec3(.75, .92, .95), smoothstep(-4., 1., brim)), band * .7);
  }
  gl_FragColor = vec4(max(c, 0.), 1.);
}`);
// The shafts are worked out in half the size and then laid back softly, but never over the edge of a thing.
const beamsOf = full(wetUniforms, `${WET}
void main(){
  float z = texture2D(depth, uv_).r;
  vec3 there = placeOf(uv_, z), first = placeOf(uv_, 0.), ray = normalize(first - eye);
  float far = z >= 1. ? 800. : length(there - eye);
  if (first.y - sea - waveAt(first.xz, 1.).x > .03) { gl_FragColor = vec4(0.); return; }
  float start = length(first - eye), hit = ray.y > -.02 ? meets(first, ray, far - start) : -1.; if (hit >= 0.) hit += start;
  float path = hit > 0. && ray.y > 0. ? hit : min(far, 90.);
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + fract(time * 13.) * .618);
  gl_FragColor = vec4(along(eye, ray, path, j), path);
}`);

export const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.34, 0.7, 1.0);
export const lens = { picture: { value: hazy.texture }, time: world.time, dark: { value: 0 }, white: { value: 0 }, light: { value: 1 }, shape: { value: 1 }, warm: { value: 0 }, deep: { value: 0 } };
const print = full(lens, `varying vec2 uv_; uniform sampler2D picture; uniform float time, dark, white, shape, light, warm, deep;
vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec2 d = uv_ - .5; float r = dot(d * vec2(min(shape, 1.3), 1.), d * vec2(min(shape, 1.3), 1.));
  vec3 c = vec3(texture2D(picture, uv_ - d * r * .003).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + d * r * .003).b);
  c *= light * (1. - smoothstep(.12, .9, r) * .5);
  { // the depth behind a spoken line: red goes first, and the bright nets of light calm down
    float w = deep * smoothstep(.48, .20, uv_.y) * smoothstep(-.14, .06, uv_.y) * (1. - .35 * smoothstep(.25, .8, abs(d.x) * 1.3));
    c *= exp(-vec3(2., 1.05, .75) * w); c /= 1. + 1.1 * w * dot(c, vec3(.3, .5, .2));
  }
  c = mix(c, c * vec3(1.1, 1., .86), warm);
  c = film(c * .62); c = mix(c, c * c * (3. - 2. * c), .0);
  c = pow(c, vec3(1. / 2.2));
  float grey = dot(c, vec3(.3, .59, .11));
  c = mix(vec3(grey), c, 1.12); c = mix(c, c * c * (3. - 2. * c), .35);
  c = mix(c, vec3(.94, .97, .96), white) * (1. - dark);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .02, 1.);
}`);

/** Where the sun stands: height over the horizon and direction in degrees. */
export function setSun(high, turn) {
  const [a, b] = [high, turn].map((v) => (v * Math.PI) / 180);
  world.sun.value.set(Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b));
  const under = Math.acos(Math.cos(a) / 1.333);
  world.sunUnder.value.set(Math.cos(under) * Math.sin(b), Math.sin(under), Math.cos(under) * Math.cos(b));
  water.rays.sun.value.copy(world.sun.value);
}

const sunEye = new THREE.OrthographicCamera(-30, 30, 30, -30, 1, 160);
/** The shadow covers this many metres around a point. */
export function shadeAround(x, y, z, wide) {
  sunEye.left = sunEye.bottom = -wide;
  sunEye.right = sunEye.top = wide;
  sunEye.far = wide * 5;
  sunEye.position.set(x, y, z).addScaledVector(world.sun.value, wide * 2.4);
  sunEye.lookAt(x, y, z);
  sunEye.updateMatrixWorld();
  sunEye.updateProjectionMatrix();
  world.shadeTo.value.multiplyMatrices(sunEye.projectionMatrix, sunEye.matrixWorldInverse);
}

export function resize({ W, H, ratio }) {
  renderer.setPixelRatio(ratio);
  renderer.setSize(W, H, false);
  const [w, h] = [Math.round(W * ratio), Math.round(H * ratio)];
  raw.setSize(w, h);
  hazy.setSize(w, h);
  bloom.setSize(w >> 2, h >> 2);
  beamed.setSize(w >> 1, h >> 1);
  wetUniforms.cell.value.set(2 / w, 2 / h);
  camera.aspect = W / H;
  lens.shape.value = W / H;
}
const pass = (material, to) => {
  quad.material = material;
  renderer.setRenderTarget(to);
  renderer.render(quad, flat);
};
const projected = new THREE.Vector3();
/** How high the sea stands at a place, by the same waves that the picture uses. */
export function seaAt(x, z) {
  const time = world.time.value * (isCalm ? 0.6 : 1);
  let h = (water.at(x, z, time) + 0.55 * water.at((x * 0.8 - z * 0.6) * 0.37 + 0.31 * TILE, (x * 0.6 + z * 0.8) * 0.37 + 0.31 * TILE, time)) * world.chop.value;
  if (world.swell.value > 0.001) for (const w of LONG) h += world.swell.value * w.high * (2.6 * (0.5 + 0.5 * Math.sin(w.k * (x * w.x + z * w.z) - w.speed * time + w.phase)) ** 1.7 - 1.1);
  return world.sea.value + h;
}
/** Where a place of the scene is on the page, in pixels, and how many pixels a metre has there. */
export function onPage(x, y, z) {
  projected.set(x, y, z);
  const far = projected.distanceTo(camera.position);
  projected.project(camera);
  return { x: (projected.x * 0.5 + 0.5) * innerWidth, y: (0.5 - projected.y * 0.5) * innerHeight, metre: innerHeight / (2 * Math.tan((camera.fov * Math.PI) / 360) * far), isBehind: projected.z > 1 };
}

/** The sea from very high above brings a picture of its own: { material, over, before }. */
let sky;
/** Things whose shadow nobody would miss. */
export const unshaded = [];
export const useSky = (other) => (sky = other);
let count = 0;
const cast = new THREE.Matrix4();

export function draw(dt) {
  world.waves.value = world.time.value * (isCalm ? 0.6 : 1);
  count++;
  // What hardly moves gets a new shadow in every third picture, and new light on the sand in every second.
  if (count % 2 || dt > 0.03) water.update(world.waves.value);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  if (world.shadeOn.value > 0.5 && (count % 3 === 0 || !cast.equals(world.shadeTo.value))) {
    cast.copy(world.shadeTo.value);
    world.shadeMap.value = null;
    world.isShade.value = 1;
    renderer.setRenderTarget(shade);
    renderer.clear();
    const hidden = unshaded.filter((thing) => thing.visible);
    for (const thing of hidden) thing.visible = false;
    renderer.render(scene, sunEye);
    for (const thing of hidden) thing.visible = true;
    world.isShade.value = 0;
    world.shadeMap.value = shade.depthTexture;
  }
  const u = wet.uniforms;
  u.toEye.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  u.back.value.copy(u.toEye.value).invert();
  if (sky) {
    sky.before();
    pass(sky.material, hazy);
    renderer.render(sky.over, camera);
  } else {
    renderer.setRenderTarget(raw);
    renderer.clear();
    renderer.render(scene, camera);
    pass(beamsOf, beamed);
    pass(wet, hazy);
  }
  bloom.render(renderer, null, hazy, dt, false);
  pass(print, null);
}
export const pictureOf = { raw: raw.texture, depth: raw.depthTexture };
