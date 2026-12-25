// The studio: one large soft light from behind on the left, cream paper without an end, a real lens. Everything on the paper is drawn with the
// same light, the same shadow and the same bend: the paper can curl up until it is a globe.
import * as THREE from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { mix } from "../../shared/together/film.js";

export const canvas = document.querySelector("#stage");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.autoClear = false;
export const isSmall = Math.min(innerWidth, innerHeight) < 560;
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(26, 1, 1, 5000);
/** Half way round the globe is this many units of paper away. A figure is about one and a half units high. */
export const GLOBE = 420;

const SHADOW = isSmall ? 1536 : 2560;
const LIGHT = new THREE.Vector3(-0.64, 0.58, -0.5).normalize();
const sun = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 400);
const shade = new THREE.WebGLRenderTarget(SHADOW, SHADOW, { depthTexture: new THREE.DepthTexture(SHADOW, SHADOW, THREE.FloatType) });
shade.depthTexture.minFilter = shade.depthTexture.magFilter = THREE.NearestFilter;

export const world = {
  time: { value: 0 },
  curl: { value: 0 }, // 0 is a flat sheet, 1 a globe
  dot1: { value: 1 }, // how many pixels a small dot has
  gather: { value: 0 }, // 0 to 1: everything falls back into the middle
  whirl: { value: 0 },
  ripple: { value: 0 }, // a ring that runs outwards over the paper, where news has just arrived
  front: { value: 0 }, // how far the world has come apart, in units from the middle
  eye: { value: camera.position },
  far: { value: 30 }, // how far the camera stands away
  shade: { value: shade.depthTexture },
  sunSees: { value: new THREE.Matrix4() },
  sunWide: { value: 30 },
  shadow: { value: 1 },
  dusk: { value: 0 }, // 1: it is dark, and only those in a pool of light can be seen
  pools: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 1, 0)) }, // where on the paper, how wide, how bright
  bright: { value: 1 },
  // The pencil as a rod, for the light it takes from the paper and the yellow it gives back: two ends, and how much of it is there.
  rodA: { value: new THREE.Vector4(-7, 0.4, 0, 0) },
  rodB: { value: new THREE.Vector4(7, 0.4, 0, 0.4) },
  still: { value: 1 },
  heart: { value: new THREE.Vector3(0, 0.4, 0) }, // where the pencil hangs, and which way it points
  axis: { value: new THREE.Vector3(1, 0, 0) },
  frame: { value: new THREE.Vector2(1, 1) }, // the picture in pixels
};

export const GLSL = `
uniform float dot1, time, curl, gather, whirl, ripple, front, far, sunWide, shadow, dusk, bright, still;
uniform vec4 pools[8];
uniform vec3 eye, heart, axis;
uniform vec2 frame;
uniform mat4 sunSees;
uniform highp sampler2D shade;
uniform vec4 rodA, rodB;
const vec3 KEY = vec3(${LIGHT.toArray().map((v) => v.toFixed(5)).join(",")});
const float GLOBE = ${GLOBE.toFixed(1)};
float hash1(float n){ return fract(sin(n * 127.1) * 43758.5453); }
float hash2(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash3(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vary(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y); }
float vary3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec2 p){ return vary(p) * .5 + vary(p * 2.03 + 7.1) * .27 + vary(p * 4.1 + 3.7) * .15 + vary(p * 8.3) * .08; }
// What the evening leaves of the light at a point of the paper.
vec3 evening(vec2 q){ if (dusk < .002) return vec3(1.); float k = 0.; for (int i = 0; i < 8; i++) { float d = length(q - pools[i].xy) / pools[i].z; k = max(k, pools[i].w * (1. - smoothstep(.45, 1., d))); }
  return mix(vec3(1.), mix(vec3(.078,.066,.062), vec3(1.10,1.02,.90), k), dusk); }
mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

// The sheet curls up: a point at r on the paper lies at the angle r / R on the globe, whose top stays where it is.
vec3 curled(vec3 p, inout vec3 n){
  if (curl < .0004) return p;
  float R = GLOBE / curl, r = length(p.xz), a = r / R;
  vec2 d = r > 1e-4 ? p.xz / r : vec2(1., 0.);
  float s = sin(a), h = sin(a * .5);
  vec3 up = vec3(d.x * s, 1. - 2. * h * h, d.y * s);
  vec3 out_ = vec3(d.x * up.y, -s, d.y * up.y), side = vec3(-d.y, 0., d.x);
  n = out_ * dot(n.xz, d) + side * dot(n.xz, side.xz) + up * n.y;
  return vec3(d.x * s * R, -2. * h * h * R, d.y * s * R) + up * p.y;
}
// Where something that stands at p goes while the world falls back into one pencil. x: 0 to 1, how far this one is. The farthest start first and
// push the others in front of them, so that in the end all of them arrive at once.
vec4 falling(vec3 p, float seed){
  if (gather <= 0.) return vec4(p, 0.);
  float r = length(p.xz) + .001;
  float own = gather * 1.12 - .12 * seed;
  float edge = 1500. * exp(-6.6 * smoothstep(0., .9, own) * .98);
  float last = smoothstep(.80, 1.0, own);
  float near_ = r > edge ? edge * pow(r / edge, .30) : r;
  float gone = clamp((r - near_) / r, 0., 1.);
  near_ *= 1. - last * last;
  float turn_ = whirl * (log(r / max(near_, .6)) * .9 + last * 2.6) * (.8 + .4 * hash1(seed * 7.3));
  float high = hash1(seed * 3.1); float lift = smoothstep(0., .3, gone) * (near_ * (.05 + .42 * high * high * high) + (heart.y + 3. * (high - .5)) * exp(-near_ / 11.));
  vec2 q = turn(-turn_) * (p.xz / r) * near_;
  // They go into the length of the pencil, not into one point.
  vec3 to = heart + axis * (hash1(seed * 5.7) - .5) * 13.5;
  vec3 at = mix(vec3(q.x, p.y + lift, q.y), to, last * last);
  return vec4(at, gone);
}

// The studio as a thing sees it: paper below, a cream room, one large soft box, a thin light behind on the right, and black cards that give metal its edge.
float box(vec3 d, vec3 at, vec3 ax, vec2 size, float soft){
  float k = dot(d, at); if (k <= .02) return 0.;
  vec3 ay = cross(at, ax); vec2 q = abs(vec2(dot(d, ax), dot(d, ay)) / k);
  vec2 m = smoothstep(size + soft, max(size - soft, 0.), q); return m.x * m.y;
}
const vec3 PAPER = vec3(.865, .805, .70);
vec3 studio(vec3 d, float rough){
  float up = d.y;
  vec3 room = mix(vec3(.62,.545,.43), vec3(.30,.275,.24), smoothstep(-.05, .9, up));
  vec3 ground = PAPER * mix(.80, .62, smoothstep(0., -1., up));
  vec3 c = mix(ground, room, smoothstep(-.06 - rough * .6, .06 + rough * .6, up));
  float s = .035 + rough * 1.1, thin = 1. / (1. + rough * rough * 7.);
  c = mix(c, vec3(.045,.04,.036), .86 * box(d, normalize(vec3(.95, .30, .35)), normalize(vec3(-.35, 0., .95)), vec2(.42, .26), s * .8) * thin);
  c = mix(c, vec3(.05,.045,.04), .80 * box(d, normalize(vec3(-.35, .33, .95)), normalize(vec3(.95, 0., .35)), vec2(.6, .16), s * .8) * thin);
  c += vec3(6.4, 5.9, 5.15) * box(d, KEY, normalize(vec3(.57, 0., -.82)), vec2(.62, .36), s) * thin;
  c += vec3(2.1, 2.2, 2.35) * box(d, normalize(vec3(.72, .52, -.62)), normalize(vec3(.65, 0., .76)), vec2(.11, .5), s) * thin;
  return c;
}
`;
const PAINT = `
#define BLOCK 14
#define SOFT 20
float grainy(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
// The shadow of a large light: sharp where a thing stands, soft farther away.
float shadowed(vec3 p, vec3 n){
  if (shadow < .01) return 1.;
  vec4 s = sunSees * vec4(p + n * sunWide * .0032, 1.); vec3 q = s.xyz * .5 + .5;
  vec2 rim = abs(q.xy - .5); float inside = 1. - smoothstep(.44, .5, max(rim.x, rim.y));
  if (inside <= 0. || q.z > 1.) return 1.;
  float spin = grainy(gl_FragCoord.xy + 5.588238 * floor(mod(time * 60., 64.)) * still) * 6.2832, unit = 1. / sunWide * .5;
  // The surface itself is not its own shadow: how its depth changes to the sides, as the light sees it.
  vec3 m = vec3(sunSees[0][0], sunSees[1][0], sunSees[2][0]) * sunWide, w = vec3(sunSees[0][1], sunSees[1][1], sunSees[2][1]) * sunWide, l = vec3(sunSees[0][2], sunSees[1][2], sunSees[2][2]) * -199.5;
  vec2 lean = clamp(vec2(dot(m, n), dot(w, n)) / max(dot(l, n), .08), -3., 3.) * sunWide * 2. / 399.;
  float bias = .00012 + sunWide * .000004, sum = 0., hit = 0.;
  float reach = min(4.2 * unit, .05);
  for (int i = 0; i < BLOCK; i++) { float r = sqrt((float(i) + .5) / float(BLOCK)), a = float(i) * 2.39996 + spin; vec2 o = vec2(cos(a), sin(a)) * r * reach;
    float z = textureLod(shade, q.xy + o, 0.).r - dot(lean, o); if (z < q.z - bias) { sum += z; hit += 1.; } }
  // Four neighbours share what they found: four times as many samples for nothing.
  vec2 mate = mod(gl_FragCoord.xy - .5, 2.) - .5;
  sum -= dFdx(sum) * mate.x; sum -= dFdy(sum) * mate.y; hit -= dFdx(hit) * mate.x; hit -= dFdy(hit) * mate.y;
  if (hit < .05) return 1.;
  float faint = smoothstep(0., .3, hit / float(BLOCK));
  float gap = (q.z - sum / hit) * 399.;
  float wide = clamp(gap * .34 * unit, 1.1 / ${SHADOW.toFixed(1)}, .045), light = 0.;
  for (int i = 0; i < SOFT; i++) { float r = sqrt((float(i) + .5) / float(SOFT)), a = float(i) * 2.39996 + spin * 1.7; vec2 o = vec2(cos(a), sin(a)) * r * wide;
    light += step(q.z - bias, textureLod(shade, q.xy + o, 0.).r - dot(lean, o)); }
  return mix(1., light / float(SOFT), inside * shadow * faint);
}
struct Skin { vec3 color; float rough, metal, coat, ao, glow; vec3 n, thin; };
vec3 lit(vec3 p, Skin s){
  vec3 v = normalize(eye - p), n = s.n; float nv = max(dot(n, v), .02);
  float sh = shadowed(p, n);
  vec2 mate = mod(gl_FragCoord.xy - .5, 2.) - .5; sh -= dFdx(sh) * mate.x; sh -= dFdy(sh) * mate.y;
  float nl = dot(n, KEY), wrap = max((nl + .18) / 1.18, 0.);
  vec3 sky = mix(PAPER * .34, vec3(.265,.255,.245), smoothstep(-1., 1., n.y)) * s.ao;
  sky += vec3(.10,.105,.115) * max(dot(n, normalize(vec3(.8, .35, .3))), 0.) * s.ao;
  vec3 key = vec3(1.34, 1.20, .985) * wrap * mix(sh, 1., .0);
  key += s.thin * max(-nl, 0.) * mix(.35, 1., sh) * 1.1;
  vec3 c = s.color * (1. - s.metal) * (sky + key);
  vec3 r = reflect(-v, n);
  vec3 f0 = mix(vec3(.04), s.color, s.metal);
  vec4 k = s.rough * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04);
  float a = min(k.x * k.x, exp2(-9.28 * nv)) * k.x + k.y; vec2 ab = vec2(-1.04, 1.04) * a + k.zw;
  float open = clamp(pow(nv + s.ao, 1.5) - 1. + s.ao, 0., 1.) * mix(.45, 1., sh);
  c += studio(r, s.rough) * (f0 * ab.x + ab.y) * open;
  if (s.coat > 0.) c += studio(r, .03) * (.04 + .96 * pow(1. - nv, 5.)) * s.coat * open;
  c = c * bright * evening(p.xz) + s.color * s.glow; return all(lessThan(c, vec3(1e4))) ? min(c, vec3(4.5)) : s.color;
}
`;
/** The room behind the paper, and the paper far away. */
export const COVE = `
vec3 cove(vec2 uv){
  float d = length((uv - vec2(.40, .62)) * vec2(.85, 1.));
  return mix(vec3(.98,.905,.775), vec3(.70,.615,.49), smoothstep(.05, .95, d)) * bright * mix(vec3(1.), vec3(.078,.066,.062), dusk);
}`;

const materials = [];
/**
 * A material of the studio. `place` is GLSL that sets at (on the flat paper), n and seed, `skin` sets s from at_, o_ and what else it passes on.
 * It gives the picture and its shadow at once.
 */
export function material({ head = "", place, bone = "", skin, light = "c = lit(p_, s);", uniforms = {}, isWhole = false, ...options }) {
  const all = { ...world, ...uniforms };
  const vertex = `${GLSL}
varying vec3 p_, at_, n_, o_, on_; varying float seed_, gone_;
${head}
${bone}
void main(){
  vec3 at = position, n = normal; float seed = 0.; vec3 root = vec3(0.); float gone = 0.;
  o_ = position; on_ = normal;
  ${place}
  at_ = at; seed_ = seed; gone_ = gone;
  p_ = curled(at, n); n_ = n;
  gl_Position = projectionMatrix * viewMatrix * vec4(p_, 1.);
}`;
  const material = new THREE.ShaderMaterial({
    uniforms: all,
    vertexShader: vertex,
    fragmentShader: `${GLSL}${PAINT}${COVE}
varying vec3 p_, at_, n_, o_, on_; varying float seed_, gone_;
${head}
void main(){
  Skin s = Skin(vec3(.5), .6, 0., 0., 1., 0., normalize(n_), vec3(0.));
  if (!gl_FrontFacing) s.n = -s.n;
  ${skin}
  vec3 c = vec3(0.); float alpha = 1.;
  ${light}
  gl_FragColor = vec4(c, alpha);
}`,
    ...options,
  });
  const depth = new THREE.ShaderMaterial({ uniforms: all, vertexShader: vertex, fragmentShader: "void main(){ gl_FragColor = vec4(1.); }", side: THREE.DoubleSide, colorWrite: false });
  materials.push(material, depth);
  return { material, depth };
}
/** A mesh of the studio. Without `depth` it throws no shadow. */
export function put(geometry, { material, depth }, { hasShadow = true, order = 0 } = {}) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = order;
  mesh.userData = { material, depth: hasShadow ? depth : undefined };
  scene.add(mesh);
  return mesh;
}

// ---- the lens ----
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const VERTEX = "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const target = (options) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, ...options });
const raw = target({ samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.FloatType) });
const near = target({ depthBuffer: false });
const nearSoft = target({ depthBuffer: false });
const sharp = target({ depthBuffer: false });

const screen = (fragmentShader, uniforms) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VERTEX, fragmentShader });
const DEPTH = "uniform highp sampler2D depth; uniform vec2 clip; float deep(vec2 u){ float z = textureLod(depth, u, 0.).r; return clip.x * clip.y / (clip.y - z * (clip.y - clip.x)); }";
const clip = { value: new THREE.Vector2(1, 1000) };
const seen = { value: new THREE.Vector4() }; // tan of half the field of view, the size of a pixel
// How much of the room each spot can see: things stand on the paper and do not float over it.
const occlude = screen(`varying vec2 uv_; ${DEPTH} uniform vec4 seen; uniform float reach;
vec3 at(vec2 u){ u = (floor(u / seen.zw) + .5) * seen.zw; float z = deep(u); return vec3((u * 2. - 1.) * seen.xy * z, -z); }
void main(){
  vec3 p = at(uv_ + seen.zw * .25); if (-p.z > clip.y * .9) { gl_FragColor = vec4(1.); return; }
  vec2 e = seen.zw * 2.;
  vec3 r = at(uv_ + vec2(e.x, 0.)) - p, l = p - at(uv_ - vec2(e.x, 0.)), t = at(uv_ + vec2(0., e.y)) - p, b = p - at(uv_ - vec2(0., e.y));
  vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b));
  float spin = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832, sum = 0.;
  float wide = min(reach / (-p.z * seen.y) * .5, .16);
  for (int i = 0; i < 16; i++) { float k = (float(i) + .6) / 16., a = float(i) * 2.39996 + spin; k *= k;
    vec2 u = uv_ + vec2(cos(a) * seen.y / seen.x, sin(a)) * wide * (.04 + k); if (any(lessThan(u, vec2(0.))) || any(greaterThan(u, vec2(1.)))) continue; vec3 q = at(u) - p; float d2 = dot(q, q);
    sum += max(dot(q, n) - reach * .03 + p.z * .0035, 0.) / (d2 + reach * reach * .012) * smoothstep(reach * reach * 1.6, 0., d2); }
  gl_FragColor = vec4(clamp(1. - max(sum * reach * .11 - .05, 0.), 0., 1.), 0., 0., 1.);
}`, { depth: { value: raw.depthTexture }, clip, seen, reach: { value: 2 } });
const soften = screen(`varying vec2 uv_; uniform sampler2D from; ${DEPTH} uniform vec4 seen; uniform vec2 way;
void main(){ float z = deep(uv_), sum = 0., all = 0.;
  for (int i = -3; i <= 3; i++) { vec2 u = uv_ + way * float(i) * seen.zw * 2.; float w = exp(-abs(deep(u) - z) / (z * .012)) * (1. - abs(float(i)) * .2); sum += textureLod(from, u, 0.).r * w; all += w; }
  gl_FragColor = vec4(sum / all, 0., 0., 1.); }`, { from: { value: null }, depth: { value: raw.depthTexture }, clip, seen, way: { value: new THREE.Vector2() } });

export const lens = { focus: { value: 30 }, open: { value: 0 }, dark: { value: 0 }, pale: { value: 0 }, streak: { value: 0 }, glow: { value: 0.1 } };
// The depth of a real lens: what is nearer or farther than the focus becomes a disc.
const blur = screen(`varying vec2 uv_; uniform sampler2D picture, hidden; ${DEPTH} uniform vec4 seen; uniform float focus, open, streak, taps;
float disc(float z){ return clamp(abs(z - focus) / z * open, 0., .019); }
void main(){
  float z = deep(uv_), own = disc(z); float ratio = seen.x / seen.y;
  vec3 c = textureLod(picture, uv_, 0.).rgb * mix(1., textureLod(hidden, uv_, 0.).r, z < clip.y * .9 ? 1. : 0.);
  if (open > .0005) {
    float spin = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832; vec3 sum = c; float all = 1.;
    for (int i = 0; i < 44; i++) { if (float(i) >= taps) break; float r = sqrt((float(i) + .5) / taps) * .019, a = float(i) * 2.39996 + spin;
      vec2 u = uv_ + vec2(cos(a) / ratio, sin(a)) * r; float zz = deep(u), d = disc(zz); d = zz > z ? min(d, own * 2.) : d;
      float w = smoothstep(r - .0016, r + .0004, d) / (1. + d * d * 9000.); 
      vec3 q = textureLod(picture, u, 0.).rgb * textureLod(hidden, u, 0.).r; w *= 1. + 1.4 * smoothstep(1.1, 3.5, q.r); sum += q * w; all += w; }
    c = sum / all;
  }
  gl_FragColor = vec4(c, 1.); }`, { picture: { value: raw.texture }, hidden: { value: nearSoft.texture }, depth: { value: raw.depthTexture }, clip, seen, focus: lens.focus, open: lens.open, streak: lens.streak, taps: { value: 44 } });
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.1, 0.7, 1.15);
const print = screen(`varying vec2 uv_; uniform sampler2D picture; uniform float time, dark, pale, shape, streak, still;
vec3 film(vec3 x){ x *= .92; vec3 a = x * (1. + x / 9.) / (1. + x * .62); return clamp(a * 1.16, 0., 1.2); }
void main(){
  vec2 d = uv_ - .5; float r = dot(d * vec2(min(shape, 1.), 1.), d * vec2(min(shape, 1.), 1.));
  vec3 c = vec3(0.);
  if (streak > .001) { for (int i = 0; i < 14; i++) { float k = (float(i) + fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5)) / 14. * streak; c += textureLod(picture, uv_ - d * k * smoothstep(.0, .25, r + .03), 0.).rgb; } c /= 14.; }
  else c = vec3(texture2D(picture, uv_ - d * r * .0016).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + d * r * .0016).b);
  c *= 1. - smoothstep(.10, .9, r) * .30;
  c = film(c) * (1. - dark);
  c = pow(max(c, 0.), vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .34);
  c = mix(c, vec3(.945,.905,.82), pale); float l = dot(c, vec3(.3, .6, .1)); c = mix(vec3(l), c, 1.10);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91. * still, vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .020 * (1.2 - l), 1.); }`, { picture: { value: sharp.texture }, time: world.time, dark: lens.dark, pale: lens.pale, shape: { value: 1 }, streak: lens.streak, still: world.still });

/** How fine the lens draws, from 0.3 to 1. */
export const fine = (k) => (blur.uniforms.taps.value = Math.round(44 * k));
export let W = 1;
export let H = 1;
export function fit({ W: w, H: h, ratio: wanted }, boost = 1) {
  const ratio = wanted * boost;
  W = w;
  H = h;
  renderer.setPixelRatio(ratio);
  renderer.setSize(W, H, false);
  const [x, y] = [Math.max(2, Math.round(W * ratio)), Math.max(2, Math.round(H * ratio))];
  raw.setSize(x, y);
  sharp.setSize(x, y);
  near.setSize(x >> 1, y >> 1);
  nearSoft.setSize(x >> 1, y >> 1);
  bloom.setSize(x >> 1, y >> 1);
  world.frame.value.set(x, y);
  world.dot1.value = Math.max(y / 800, ratio * 0.75);
  seen.value.z = 1 / x;
  seen.value.w = 1 / y;
  camera.aspect = W / H;
  print.uniforms.shape.value = W / H;
}

/** Where the camera stands: it looks at (x, y, z) from `far` away, `down` is the angle over the paper, `round` the angle around it. */
export const view = { x: 0, y: 0, z: 0, far: 30, down: 0.8, round: 0, wide: 26, focus: 0, open: 0.05, shiftY: 0 };
const spot = new THREE.Vector3();
export function aim() {
  const { x, y, z, far, down, round } = view;
  spot.set(x, y, z);
  camera.position.set(x + Math.sin(round) * Math.cos(down) * far, y + Math.sin(down) * far, z + Math.cos(round) * Math.cos(down) * far);
  camera.lookAt(spot);
  camera.fov = view.wide;
  camera.near = Math.max(0.4, far * 0.12);
  camera.far = Math.max(400, far * 5);
  camera.updateProjectionMatrix();
  if (view.shiftY) camera.projectionMatrix.elements[9] = view.shiftY;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  camera.updateMatrixWorld();
  world.far.value = far;
  lens.focus.value = far + view.focus;
  lens.open.value = view.open;
  const high = Math.tan((camera.fov * Math.PI) / 360);
  seen.value.x = high * camera.aspect;
  seen.value.y = high;
  clip.value.set(camera.near, camera.far);
  // The light looks at what the camera looks at.
  const wide = Math.min(150, Math.max(13, far * high * Math.max(1, camera.aspect) * 1.35));
  world.sunWide.value = wide;
  sun.left = sun.bottom = -wide;
  sun.right = sun.top = wide;
  sun.position.copy(spot).addScaledVector(LIGHT, 200);
  sun.lookAt(spot);
  sun.updateProjectionMatrix();
  sun.updateMatrixWorld();
  world.sunSees.value.multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse);
  world.shadow.value = mix(1, 0, Math.min(1, Math.max(0, (far - 330) / 220)));
  occlude.uniforms.reach.value = Math.min(7, Math.max(1.6, far * 0.045));
}

const pass = (material, to) => {
  quad.material = material;
  renderer.setRenderTarget(to);
  renderer.render(quad, flat);
};
const toScreen = new THREE.Vector3();
/** A point on the paper in pixels of the window, with the size of one unit there. */
export function onScreen(x, y, z) {
  toScreen.set(x, y, z).applyMatrix4(camera.matrixWorldInverse);
  const deep = -toScreen.z;
  toScreen.applyMatrix4(camera.projectionMatrix);
  return { x: (toScreen.x * 0.5 + 0.5) * W, y: (0.5 - toScreen.y * 0.5) * H, unit: H / (2 * deep * seen.value.y), deep };
}
export function draw(dt) {
  const things = scene.children;
  if (world.shadow.value > 0.01) {
    for (const one of things) {
      one.userData.was = one.visible;
      if (one.userData.depth) one.material = one.userData.depth;
      else one.visible = false;
    }
    renderer.setRenderTarget(shade);
    renderer.clear();
    renderer.render(scene, sun);
    for (const one of things) {
      one.material = one.userData.material;
      one.visible = one.userData.was;
    }
  }
  renderer.setRenderTarget(raw);
  renderer.clear();
  renderer.render(scene, camera);
  pass(occlude, near);
  soften.uniforms.from.value = near.texture;
  soften.uniforms.way.value.set(1, 0);
  pass(soften, nearSoft);
  soften.uniforms.from.value = nearSoft.texture;
  soften.uniforms.way.value.set(0, 1);
  pass(soften, near);
  blur.uniforms.hidden.value = near.texture;
  pass(blur, sharp);
  bloom.strength = lens.glow.value;
  bloom.render(renderer, null, sharp, dt, false);
  pass(print, null);
}
