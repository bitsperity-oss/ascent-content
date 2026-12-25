// The picture: one low sun with soft shadows, a sky that fills them, painted wood, and a lens so close that everything looks small.
import * as THREE from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

export const canvas = document.querySelector("#table");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.autoClear = false;
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(24, 1, 1, 1400);
const isSmall = Math.min(innerWidth, innerHeight) < 600;

const noise = (() => {
  const size = 256, data = new Uint8Array(size * size * 4);
  let seed = 11;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < 4; k++) {
    const sum = new Float32Array(size * size);
    for (let cells = 8, weight = 1; cells <= 128; cells *= 2, weight *= 0.55) {
      const grid = Float32Array.from({ length: cells * cells }, random);
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        const u = (x / size) * cells, v = (y / size) * cells, i = Math.floor(u), j = Math.floor(v);
        const a = (u - i) ** 2 * (3 - 2 * (u - i)), b = (v - j) ** 2 * (3 - 2 * (v - j));
        const at = (p, q) => grid[(q % cells) * cells + (p % cells)];
        sum[y * size + x] += weight * ((at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b);
      }
    }
    const [low, high] = sum.reduce(([l, h], v) => [Math.min(l, v), Math.max(h, v)], [9, -9]);
    sum.forEach((v, i) => (data[i * 4 + k] = (255 * (v - low)) / (high - low)));
  }
  const texture = new THREE.DataTexture(data, size, size);
  Object.assign(texture, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true });
  return texture;
})();

export const PEOPLE = 10, HEAVY = 14;
const SHADOW = isSmall ? 1536 : 2048;
const sunMap = new THREE.WebGLRenderTarget(SHADOW, SHADOW, { depthTexture: new THREE.DepthTexture(SHADOW, SHADOW, THREE.FloatType), minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
sunMap.depthTexture.minFilter = sunMap.depthTexture.magFilter = THREE.NearestFilter;

/** What everything on the stage knows. */
export const world = {
  time: { value: 0 },
  noise: { value: noise },
  eye: { value: camera.position },
  sunTo: { value: new THREE.Vector3(-0.62, 0.5, 0.52).normalize() },
  sunIs: { value: new THREE.Color(3.5, 2.42, 1.36) },
  skyIs: { value: new THREE.Color(0.27, 0.37, 0.56) },
  evening: { value: 0 },
  /** Where everybody of the square stands, and how glad each one is: every light belongs to one person. */
  folk: { value: Array.from({ length: PEOPLE }, () => new THREE.Vector4(0, -50, 0, 0)) },
  /** Things that stand on the ground and darken it: x, z, how wide, how much. */
  heavy: { value: Array.from({ length: HEAVY }, () => new THREE.Vector4(0, 0, 0.01, 0)) },
  sunMap: { value: sunMap.depthTexture },
  sunFrom: { value: new THREE.Matrix4() },
  sunSize: { value: 1 },
  cloud: { value: 0 },
};

export const LIGHT = `
uniform float time, evening, sunSize, cloud;
uniform sampler2D noise, sunMap;
uniform vec3 eye, sunTo, sunIs, skyIs;
uniform vec4 folk[${PEOPLE}], heavy[${HEAVY}];
uniform mat4 sunFrom;
const vec3 GLOW = vec3(1., .56, .16);
float n2(vec2 p){ return texture2D(noise, p).r; }
float n3(vec3 p){ vec3 w = vec3(.4, .3, .3); return texture2D(noise, p.xy).r * w.z + texture2D(noise, p.zy + .37).g * w.y + texture2D(noise, p.xz + .71).b * w.x; }
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 linear(vec3 c){ return c * c * (c * .305306 + .682171) + c * .012523; }
vec3 skyAt(vec3 d){
  float y = d.y;
  vec3 high = mix(vec3(.20,.44,.92), vec3(.10,.14,.34), evening);
  vec3 low = mix(vec3(1.05,.92,.74), vec3(1.10,.44,.17), evening);
  vec3 mid = mix(mix(low, high, .5), vec3(.66,.25,.27), evening);
  vec3 c = mix(mix(low, mid, smoothstep(-.02, mix(.16, .13, evening), y)), high, smoothstep(.04, mix(.55, .42, evening), y));
  float a = max(dot(d, sunTo), 0.);
  c += sunIs * (pow(a, 6.) * .07 + pow(a, 40.) * .16) * mix(1., .27, evening);
  return mix(vec3(.30,.18,.10), c, smoothstep(-.12, .03, y));
}
float sunOn(vec3 p, vec3 n){
  vec4 q = sunFrom * vec4(p + n * .035 * (1. + sunSize * .02), 1.);
  vec3 s = q.xyz * .5 + .5;
  if (s.x < .002 || s.y < .002 || s.x > .998 || s.y > .998 || s.z > 1.) return 1.;
  float spin = hash(gl_FragCoord.xy) * 6.283;
  float near = 0., many = 0.;
  for (int i = 0; i < 6; i++) {
    float r = sqrt(float(i) / 6.), a = float(i) * 2.4 + spin; // the first one looks straight ahead, or thin shadows get bright speckles
    float z = texture2D(sunMap, s.xy + vec2(cos(a), sin(a)) * r * .55 / sunSize).r;
    if (z < s.z - .0004) { near += z; many++; }
  }
  if (many < .5) return 1.;
  float wide = clamp((s.z - near / many) * SUNDEEP * .075, .022, .42) / sunSize;
  float open = 0.;
  for (int i = 0; i < TAPS; i++) {
    float r = sqrt((float(i) + .5) / float(TAPS)), a = float(i) * 2.4 + spin;
    open += step(s.z - .0005, texture2D(sunMap, s.xy + vec2(cos(a), sin(a)) * r * wide).r);
  }
  return open / float(TAPS);
}`.replace("SUNDEEP", "120.").replaceAll("TAPS", isSmall ? "9" : "12");

const VERTEX = `
attribute vec4 paint; attribute vec4 more;
varying vec3 at, local, bent, colour, own; varying vec4 deep;
uniform float seed;
#ifdef CROWD
${"" /* filled in by crowd.js */}
CROWD_HEAD
#endif
void main(){
  vec3 p = position, n = normal;
  colour = paint.rgb; deep = vec4(paint.a, more.x, more.y / 255., 0.);
  local = p; own = vec3(0.);
#ifdef CROWD
  CROWD_BODY
#endif
#ifdef WAVE
  p.y += sin(time * 1.7 + p.x * 2.1) * .03; p.z += sin(time * 2.1 + p.x * 3.) * .05 * paint.a;
#endif
#ifdef USE_INSTANCING
  mat4 m = modelMatrix * instanceMatrix;
#else
  mat4 m = modelMatrix;
#endif
  vec4 w = m * vec4(p, 1.);
  at = w.xyz; bent = normalize(mat3(m) * n);
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FRAGMENT = `
varying vec3 at, local, bent, colour, own; varying vec4 deep;
uniform float seed, glad, isGhost, face, blink, smile, chest, chestSize, lift, asleep;
uniform vec2 gaze;
${LIGHT}
#ifdef GROUND
GROUND_HEAD
#endif
void main(){
  vec3 n = normalize(bent), v = normalize(eye - at), p = local;
  vec3 c = linear(colour) * .88; float shade = deep.x, kind = floor(deep.y + .5), worn = deep.z;
  float rough = .52, coat = .55, metal = 0., thin = 0.; vec3 glow = vec3(0.);
  float life = glad;
  vec3 q = p + seed * 3.17;
#ifdef GROUND
  { GROUND_BODY }
#else
  float grain = n3(q * vec3(.9, .10, .9)), fine = n3(q * vec3(5.2, .7, 5.2) + .3), blot = n3(q * .55 + .6);
  if (kind < .5) { // paint on wood: thin where the brush was dry, gone where hands and corners meet
    c *= .80 + .30 * grain + .16 * (fine - .5);
    float off = smoothstep(.42, .78, worn + (blot - .5) * .9);
    vec3 bare = vec3(.62, .37, .17) * (.7 + .6 * fine);
    c = mix(c, bare, off * .72); rough = mix(.42 + .2 * fine, .8, off); coat = mix(.8, .2, off);
  } else if (kind < 1.5) { // wood without paint
    float years = sin((q.x * .8 + q.z * .55 + grain * .35) * 58. + fine * 3.);
    c *= .78 + .16 * years * .5 + .42 * (fine - .25); rough = .62; coat = .35;
  } else if (kind < 2.5) { rough = .16; coat = 1.6; c *= .92 + .16 * blot; }
  else if (kind < 3.5) { rough = .26; metal = 1.; c *= .82 + .3 * blot; }
  else if (kind < 4.5) { rough = .18; coat = 1.2; thin = 1.; }
  else if (kind < 5.5) { c *= .84 + .32 * n3(q * 7.); rough = .95; coat = .08; }
  else if (kind < 6.5) { rough = .2; coat = 1.5; thin = .35; }
  else { c *= .95 + .1 * blot; rough = .5; coat = .5; thin = .16; }
#endif
#ifdef CROWD
  life = own.x; glow += own.y * GLOW;
#endif
#ifndef GROUND
  // The face is painted on: eyes that look and blink, a mouth that knows how things are.
  if (face > .5 && kind > 6.5 && p.z > .05) {
    vec2 f = vec2(abs(p.x), p.y);
    float cheek = smoothstep(.11, .02, length((f - vec2(.2, .235)) * vec2(1., 1.2)));
    c = mix(c, c * vec3(1.15, .52, .42), cheek * (.30 + .4 * life));
    vec2 e = vec2(p.x - gaze.x * .03, p.y - gaze.y * .02 - .365); e.x = abs(e.x) - .128;
    float shut = max(blink, asleep);
    float eyeR = length(e / vec2(.040, mix(.056, .008, shut)));
    vec2 brow = vec2(abs(p.x) - .128, p.y - .468 - .022 * smile + abs(p.x) * .12 * (.6 - smile));
    c = mix(c, c * .28, smoothstep(1.25, .8, length(brow / vec2(.062, .014))) * .8);
    c = mix(c, vec3(.018,.012,.012), smoothstep(1.12, .92, eyeR));
    glow += vec3(.9,.86,.8) * smoothstep(1.2, .7, length((e - vec2(-.012, .018)) / .0125)) * (1. - shut);
    float mx = p.x / .115, curve = (mx * mx - .45) * .05 * (smile * 1.7 - .55);
    float mouth = abs(p.y - .165 - curve) / mix(.0105, .0145, life);
    c = mix(c, vec3(.16,.028,.024), smoothstep(1.3, .8, mouth) * smoothstep(1.1, .94, abs(mx)));
  }
  // The light everybody carries, let into the chest like a piece of amber.
  float lamp = 0.;
  if (chest > 0. && p.z > 0.) {
    float r = length(vec2(p.x, p.y - chest)) / chestSize;
    if (r < 1.22) {
      float rim = smoothstep(1.22, 1.16, r) * smoothstep(.98, 1.06, r);
      c = mix(c, vec3(.72,.42,.12), rim); metal = mix(metal, 1., rim); rough = mix(rough, .3, rim);
      lamp = smoothstep(1.02, .94, r);
      float open = mix(.55, 1.05, glad);
      float disc = smoothstep(open, open * .35, r);
      c = mix(c, mix(vec3(.42,.13,.025), vec3(.80,.33,.05), glad), lamp); rough = mix(rough, .14, lamp); coat = mix(coat, 1.6, lamp);
      glow += lamp * GLOW * (disc * mix(2.0, 7.5, glad) + glad * glad * 1.6) * (1. + .10 * sin(time * 2.3 + seed * 9.));
    }
  }
#endif
  // Where nobody is glad the colours lie under dust. They come back around each person who is.
#ifndef CROWD
  float near = life, warm = 0.;
  if (dot(at.xz, at.xz) < 900.) for (int i = 0; i < ${PEOPLE}; i++) {
    vec3 d = folk[i].xyz - at; float far = dot(d, d);
    near = max(near, folk[i].w * smoothstep(7.5, .6, far));
    warm += folk[i].w * folk[i].w * (.35 + .65 * max(dot(n, d) / sqrt(far + .01), 0.)) / (1. + far * 2.6);
  }
#ifndef LIVELY
  life = near;
#endif
#else
  float warm = own.z;
#endif
  float grey = dot(c, vec3(.3,.59,.11));
  c = max(mix(mix(vec3(grey), c, .46) * vec3(.97,.95,.93) * .84, mix(vec3(grey), c, 1.16) * 1.06, smoothstep(0., .8, life)), 0.);

  float dark = 1.;
  float middle = dot(at.xz, at.xz);
  if (n.y > .5 && at.y < .3 && at.y > -.2 && middle < 80.) {
    for (int i = 0; i < ${HEAVY}; i++) { vec4 h = heavy[i]; vec2 d = at.xz - h.xy; dark *= 1. - h.w * exp(-dot(d, d) / (h.z * h.z)); }
  }
  shade *= dark;
  float ndl = dot(n, sunTo), soft = .10 + thin * .3;
  float sun = max((ndl + soft) / (1. + soft), 0.);
  float open = sun > 0. ? sunOn(at, n) : 0.;
  float veil = cloud > .001 ? 1. - cloud * smoothstep(.30, .62, n2(at.xz * .012 + time * .004)) : 1.;
  open *= veil;
  vec3 up = mix(vec3(.40,.23,.12) * (.45 + .4 * veil), skyIs * 1.02, n.y * .5 + .5);
  up += vec3(.28,.17,.09) * max(dot(n, normalize(vec3(-sunTo.x, .1, -sunTo.z))), 0.) * .55; // light that comes back from the houses
  float crease = mix(shade, 1., .12);
  vec3 lit = sunIs * sun * open * mix(vec3(1.), vec3(1.,.86,.74), thin * (1. - open)) + up * crease * crease;
  lit += GLOW * warm * 2.3 * (.4 + .6 * shade);
  if (thin > 0.) lit += sunIs * thin * .32 * pow(max(dot(-v, sunTo) * .5 + .5, 0.), 2.) * (.4 + .6 * open);
  vec3 base = c * (1. - metal);
  vec3 col = base * lit;
  // Shine: the sun in the varnish, and the sky in everything smooth.
  vec3 h = normalize(sunTo + v); float ndh = max(dot(n, h), 0.), ndv = max(dot(n, v), .001);
  float a2 = pow(rough, 4.), dd = ndh * ndh * (a2 - 1.) + 1.;
  float spark = min(a2 / (3.1416 * dd * dd) * .25, 60.);
  float fres = .04 + .96 * pow(1. - ndv, 5.);
  vec3 f0 = mix(vec3(fres) * coat, c, metal);
  col += sunIs * f0 * spark * max(ndl, 0.) * open / (.25 + .75 * ndv);
  vec3 r = reflect(-v, n);
  vec3 mirror = mix(skyAt(r), up * 1.1, smoothstep(.15, .75, rough));
  if (rough < .3) mirror += vec3(1.5,1.4,1.25) * smoothstep(.02, .0, max(abs(r.x + .35) - .16, abs(r.z + .15) - .22)) * step(0., r.y) * 1.3; // a window somewhere
  mirror = mix(mirror, vec3(dot(mirror, vec3(.3,.59,.11))) * vec3(1.08, 1., .92), metal * .75);
  col += mirror * f0 * mix(1., .25, rough) * shade;
#ifdef TABLE
  col += sunIs * vec3(1.,.8,.6) * fres * pow(max(dot(r, sunTo), 0.), 26.) * (.25 + .75 * open) * .8;
#endif
#ifndef GROUND
  if (kind > 3.5 && kind < 4.5) col += c * (.35 + .9 * life) + GLOW * .12;
  if (kind > 5.5 && kind < 6.5) col += vec3(1.,.72,.62) * pow(1. - ndv, 2.) * .22 + vec3(.5,.75,.9) * pow(1. - ndv, 4.) * .2;
#endif
  col += glow;
  float rim = pow(1. - ndv, 3.) * max(dot(n, vec3(0., .7, -.7)), 0.);
  col += skyIs * rim * .35 * shade;
  col += c * lift;
  if (isGhost > 0.) col = mix(col, vec3(1.35,1.2,.98), isGhost * .35);
#ifdef CROWD
  vec3 spark_ = own.y * GLOW * 1.6;
#else
  vec3 spark_ = vec3(0.);
#endif
  // Far away everything stands in golden dust.
  float far = length(at - eye), haze = 1. - exp(-pow(max(far - 46., 0.) / mix(260., 210., evening), 1.35));
  vec3 air = skyAt(normalize(vec3(-v.x, max(-v.y, .012), -v.z)));
  air *= mix(.92, 1., smoothstep(330., 620., far));
  col = mix(col, air, mix(haze * (.55 + .30 * evening), 1., smoothstep(330., 620., far))) + spark_ * haze * .6;
  if (far > 600.) col = air; // so grazing a thing there that nothing in it can be trusted
  gl_FragColor = vec4(clamp(col, 0., 60.), 1.);
}`;

const SHADOW_FRAGMENT = "void main(){ gl_FragColor = vec4(1.); }";
export const casters = [];
/** Paint for a thing. `own` are uniforms of this thing alone; `ground` and `crowd` are pieces of shader for the special ones. */
export function paint(own = {}, { defines = {}, ground, crowd, side = THREE.FrontSide } = {}) {
  const uniforms = { ...world, seed: { value: 0 }, glad: { value: 0 }, isGhost: { value: 0 }, face: { value: 0 }, blink: { value: 0 }, smile: { value: 0.3 }, chest: { value: 0 }, chestSize: { value: 0.1 }, lift: { value: 0 }, asleep: { value: 0 }, gaze: { value: new THREE.Vector2() } };
  for (const [name, value] of Object.entries(own)) uniforms[name] = { value };
  const vertexShader = `${LIGHT.slice(0, LIGHT.indexOf("const vec3 GLOW"))}\n${VERTEX.replace("CROWD_HEAD", crowd?.head ?? "").replace("CROWD_BODY", crowd?.body ?? "")}`;
  if (ground) defines = { ...defines, GROUND: "" };
  if (crowd) {
    defines = { ...defines, CROWD: "" };
    for (const [name, uniform] of Object.entries(crowd.uniforms)) uniforms[name] = uniform;
  }
  const material = new THREE.ShaderMaterial({ defines, uniforms, side, vertexShader, fragmentShader: FRAGMENT.replace("GROUND_HEAD", ground?.head ?? "").replace("GROUND_BODY", ground?.body ?? "") });
  material.userData.shadow = new THREE.ShaderMaterial({ defines, uniforms, side: THREE.DoubleSide, vertexShader: `#define SHADOW\n${vertexShader}`, fragmentShader: SHADOW_FRAGMENT, colorWrite: false });
  return material;
}
/** Lets a mesh throw a shadow, and gives it fewer corners while it is small in the picture. */
export function cast(mesh) {
  casters.push(mesh);
  mesh.userData.near = mesh.geometry;
  mesh.userData.far = mesh.geometry.userData.far ?? mesh.geometry;
  return mesh;
}
const here = new THREE.Vector3();
/** How many pixels one step of the world has where a thing stands decides how many corners it gets. */
function setCorners() {
  const high = raw.height / (2 * Math.tan((camera.fov * Math.PI) / 360));
  for (const { userData, matrixWorld } of casters) userData.isFar = (high / here.setFromMatrixPosition(matrixWorld).distanceTo(camera.position)) * matrixWorld.getMaxScaleOnAxis() < FINE;
}
// Fewer pixels than this for one step of the world, and nobody sees the difference.
const FINE = 120;

const sunEye = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 121);
/** Told before every picture what the camera and the sun can see: (frustums, where the camera is). */
export const audience = { gather: undefined };
const views = [new THREE.Frustum(), new THREE.Frustum()], seen = new THREE.Matrix4();
/** The sun looks at a round piece of the world: its middle and how far it reaches. */
export const sunSpot = { at: new THREE.Vector3(), reach: 11 };
function drawShadows(isWarming) {
  const { reach } = sunSpot;
  Object.assign(sunEye, { left: -reach, right: reach, top: reach, bottom: -reach });
  const deep = Math.max(1, reach / 26);
  sunEye.far = 1 + 120 * deep;
  sunEye.position.copy(sunSpot.at).addScaledVector(world.sunTo.value, 60 * deep);
  sunEye.lookAt(sunSpot.at);
  // Whole pixels only, or the edges crawl when the camera moves.
  sunEye.updateMatrixWorld();
  const grain = (2 * reach) / SHADOW;
  const inside = sunSpot.at.clone().applyMatrix4(sunEye.matrixWorldInverse.copy(sunEye.matrixWorld).invert());
  sunEye.translateX((Math.round(inside.x / grain) * grain - inside.x));
  sunEye.updateMatrixWorld();
  sunEye.updateProjectionMatrix();
  world.sunFrom.value.multiplyMatrices(sunEye.projectionMatrix, sunEye.matrixWorldInverse.copy(sunEye.matrixWorld).invert());
  world.sunSize.value = 2 * reach;
  if (!isWarming) audience.gather?.([views[0].setFromProjectionMatrix(seen.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)), views[1].setFromProjectionMatrix(world.sunFrom.value)], camera.position);
  const hidden = [];
  scene.traverseVisible((one) => one.isMesh && !casters.includes(one) && hidden.push(one));
  for (const one of hidden) one.visible = false;
  for (const one of casters) {
    one.material = (one.userData.skin ??= one.material).userData.shadow;
    one.geometry = one.userData.far;
  }
  renderer.setRenderTarget(sunMap);
  renderer.clear();
  renderer.render(scene, sunEye);
  if (!isWarming) setCorners();
  for (const one of casters) {
    one.material = one.userData.skin;
    one.geometry = one.userData.isFar ? one.userData.far : one.userData.near;
  }
  for (const one of hidden) one.visible = true;
}

// ---------------------------------------------------------------- the lens

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const FULL = "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const target = (options) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, ...options });
const raw = target({ samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.FloatType) });
const sky = target({ depthBuffer: false }), half = target({ depthBuffer: false }), soft = target({ depthBuffer: false }), sharp = target({ depthBuffer: false });
const pass = (fragmentShader, uniforms) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: FULL, fragmentShader: `varying vec2 uv_;\n${fragmentShader}` });

export const lens = {
  focus: { value: 30 }, // how far away it is sharp
  open: { value: 1 }, // how much gets soft in front and behind
  tilt: { value: 0.5 }, // how soft the upper and the lower edge get
  band: { value: 0.46 }, // the height of the sharp band in the picture
};
const near = { value: 1 }, far = { value: 1400 }, high = { value: 800 }, shape = { value: 1 };
const COC = `
uniform sampler2D depth; uniform float focus, open, tilt, band, near, far, high;
float deepAt(vec2 u){ float z = texture2D(depth, u).r * 2. - 1.; return 2. * near * far / (far + near - z * (far - near)); }
float cocAt(vec2 u){
  float z = deepAt(u);
  float c = (z - focus) / z * open;
  float t = abs(u.y - band) - .20;
  c += (c < 0. ? -1. : 1.) * max(t, 0.) * tilt;
  return clamp(c, -1., 1.);
}`;
const back = { value: new THREE.Matrix4() };
const skyPass = pass(`uniform sampler2D picture, depth; uniform mat4 back;\n${LIGHT}
void main(){
  vec4 there = texture2D(picture, uv_); vec3 c = there.rgb;
  // At the edges of things a part of the pixel is still sky.
  bool isOpen = texture2D(depth, uv_).r >= 1.;
  if (isOpen || there.a < .99) {
    vec4 p = back * vec4(uv_ * 2. - 1., 1., 1.); vec3 d = normalize(p.xyz / p.w - eye);
    c = skyAt(vec3(d.x, max(d.y, .0), d.z));
    vec2 s = d.xz / (d.y + .16); float f = smoothstep(.45, .85, n2(s * .035 + time * .0006) * .65 + n2(s * .11) * .35);
    c = mix(c, c * .8 + sunIs * mix(.22, .07, evening) * (.5 + pow(max(dot(d, sunTo), 0.), 3.) * 2.), f * .6 * smoothstep(.0, .16, d.y));
    c += sunIs * (smoothstep(.99955, .9997, dot(d, sunTo)) * 9. + pow(max(dot(d, sunTo), 0.), 900.) * .6);
    if (!isOpen) c = there.rgb + min(c, 3.) * clamp(1. - there.a, 0., 1.);
  }
  gl_FragColor = vec4(c, 1.);
}`, { ...world, picture: { value: raw.texture }, depth: { value: raw.depthTexture }, back });
const cocPass = pass(`uniform sampler2D picture;\n${COC}\nvoid main(){ gl_FragColor = vec4(min(texture2D(picture, uv_).rgb, vec3(24.)), cocAt(uv_)); }`, { ...lens, near, far, high, depth: { value: raw.depthTexture }, picture: { value: sky.texture } });
const softPass = pass(`uniform sampler2D picture; uniform vec2 dot_;
void main(){
  vec4 here = texture2D(picture, uv_); vec3 sum = here.rgb; float all = 1., size = abs(here.a) * MOST, edge = abs(here.a);
  float a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.283;
  float r = 1.;
  for (int i = 0; i < 64; i++) {
    r += 1.15 / r; if (r * r > MOST * MOST) break;
    a += 2.39996;
    vec4 s = texture2D(picture, uv_ + vec2(cos(a), sin(a)) * r * dot_);
    float w = abs(s.a) * MOST; if (s.a > here.a) w = min(w, size * 1.6);
    float m = smoothstep(r - .7, r + .7, w);
    sum += mix(sum / all, s.rgb, m); all += 1.; edge += abs(s.a) * m;
  }
  gl_FragColor = vec4(sum / all, edge / all);
}`.replaceAll("MOST", isSmall ? "8." : "9.4"), { picture: { value: half.texture }, dot_: { value: new THREE.Vector2() } });
const joinPass = pass(`uniform sampler2D picture, softer;\n${COC}
uniform vec2 dot_;
void main(){ vec4 s = texture2D(softer, uv_) * .28; for (int i = 0; i < 8; i++) { float a = float(i) * .7854, r = i % 2 == 0 ? 1.15 : 1.5; s += texture2D(softer, uv_ + vec2(cos(a), sin(a)) * r * dot_) * .09; } float c = max(abs(cocAt(uv_)), s.a * .9); gl_FragColor = vec4(mix(texture2D(picture, uv_).rgb, s.rgb, smoothstep(.045, .20, c)), 1.); }`, { ...lens, near, far, high, depth: { value: raw.depthTexture }, picture: { value: sky.texture }, softer: { value: soft.texture }, dot_: softPass.uniforms.dot_ });
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.26, 0.7, 2.0);
export const print = { picture: { value: sharp.texture }, time: world.time, light: { value: 1 }, shape, warmth: { value: 0 } };
const printPass = pass(`uniform sampler2D picture; uniform float time, light, shape, warmth;
vec3 film(vec3 x){ x *= .58; return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
void main(){
  vec2 d = (uv_ - .5) * vec2(min(shape, 1.25), 1.); float r = dot(d, d);
  vec3 c = texture2D(picture, uv_).rgb * light;
  c *= 1. - smoothstep(.12, .85, r) * .5;
  c = pow(film(c), vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .38);
  c = mix(c, c * vec3(1.04, 1.0, .93), .5 + warmth * .5);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .016, 1.);
}`, print);

export function fit({ W, H, ratio }) {
  renderer.setPixelRatio(ratio);
  renderer.setSize(W, H, false);
  const w = Math.round(W * ratio), h = Math.round(H * ratio);
  for (const one of [raw, sky, sharp]) one.setSize(w, h);
  // The soft picture has always about the same height, so the softness does not depend on the pixels.
  const k = Math.min(0.5, 390 / h);
  const [a, b] = [Math.round(w * k), Math.round(h * k)];
  half.setSize(a, b);
  soft.setSize(a, b);
  softPass.uniforms.dot_.value.set(1 / a, 1 / b);
  bloom.setSize(w >> 1, h >> 1);
  high.value = h;
  shape.value = W / H;
  camera.aspect = W / H;
}
const run = (material, to) => {
  quad.material = material;
  renderer.setRenderTarget(to);
  renderer.render(quad, flat);
};
/**
 * Gets everything ready for the card before it is seen, in small bites: first every kind of paint, then every thing is drawn once, a few in each picture. In one go this holds the page up for seconds.
 */
export async function warm(rest) {
  const things = [], all = [], known = new Set();
  scene.traverse((one) => (all.push([one, one.visible, one.frustumCulled]), (one.isMesh || one.isPoints) && things.push(one)));
  const kind = (material) => JSON.stringify([material.defines, material.side, material.vertexShader, material.fragmentShader]);
  // Only when the card is done with one bite does it get the next, so the page gets its turn in between.
  const gl = renderer.getContext();
  const settled = async () => {
    const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    do await rest(true); while (fence && !gl.isContextLost() && gl.getSyncParameter(fence, gl.SYNC_STATUS) !== gl.SIGNALED);
    gl.deleteSync(fence);
  };
  // The card mixes all paints side by side.
  const mixing = [];
  const mix = (one, material, eye) => {
    const paint = one.material;
    one.material = material;
    mixing.push(renderer.compileAsync(one, eye, scene));
    one.material = paint;
  };
  const fresh = things.map((one) => [one.material, casters.includes(one) && one.material.userData.shadow].map((material) => {
    const name = material && kind(material) + Boolean(one.isInstancedMesh);
    return material && !known.has(name) && known.add(name) ? material : undefined;
  }));
  for (const [i, one] of things.entries()) for (const material of fresh[i]) if (material) mix(one, material, camera);
  for (const material of [skyPass, cocPass, softPass, joinPass, printPass, bloom.materialHighPassFilter, ...bloom.separableBlurMaterials, bloom.compositeMaterial, bloom.blendMaterial]) mix(quad, material, flat);
  await Promise.all(mixing);
  // The first ones of every kind go in small handfuls, the others in big ones.
  const firsts = things.filter((_, i) => fresh[i].some(Boolean)), others = things.filter((one) => !firsts.includes(one));
  const bites = [];
  for (let i = 0; i < firsts.length; i += 5) bites.push(firsts.slice(i, i + 5));
  for (let i = 0; i < others.length; i += 30) bites.push(others.slice(i, i + 30));
  for (const [one] of all) (one.visible = !things.includes(one)), (one.frustumCulled = false);
  // It is about having been drawn, so a few pixels will do.
  for (const one of [sunMap, raw]) one.viewport.set(0, 0, 16, 16);
  
  for (const bite of bites) {
    for (const one of bite) one.visible = true;
    drawShadows(true);
    renderer.setRenderTarget(raw);
    renderer.render(scene, camera);
    for (const one of bite) one.visible = false;
    await settled();
  }
  raw.viewport.set(0, 0, raw.width, raw.height);
  sunMap.viewport.set(0, 0, SHADOW, SHADOW);
  for (const [one, isSeen, isCulled] of all) (one.visible = isSeen), (one.frustumCulled = isCulled);
}
export function draw(dt) {
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  back.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
  near.value = camera.near;
  far.value = camera.far;
  drawShadows();
  renderer.setRenderTarget(raw);
  renderer.setClearColor(0x000000, 0);
  renderer.clear();
  renderer.render(scene, camera);
  run(skyPass, sky);
  run(cocPass, half);
  run(softPass, soft);
  run(joinPass, sharp);
  renderer.autoClear = true;
  bloom.render(renderer, null, sharp, dt, false);
  renderer.autoClear = false;
  run(printPass, null);
}
