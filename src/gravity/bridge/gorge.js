// The gorge in the morning: rock, grass, firs, the bridge of Nora's drawing in real wood, the sun low behind it, and mist that the light cuts through.
import * as THREE from "three";
import { full, light, noise, pass, renderer, target } from "../print.js";
import { BEAMS, deckAt, HALF } from "./model.js";
import { createBridge, createSkin } from "./wood.js";

let seed = 9;
const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => ((v = clamp((v - a) / (b - a))), v * v * (3 - 2 * v));
const hash = (x, y, z) => {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
};
function cloud(x, y, z) {
  const [i, j, k] = [Math.floor(x), Math.floor(y), Math.floor(z)];
  const [a, b, c] = [x - i, y - j, z - k].map((t) => t * t * (3 - 2 * t));
  const row = (n, m) => mix(hash(i, j + n, k + m), hash(i + 1, j + n, k + m), a);
  return mix(mix(row(0, 0), row(1, 0), b), mix(row(0, 1), row(1, 1), b), c) - 0.5;
}
const rough = (x, y, z) => cloud(x, y, z) + cloud(x * 2.1, y * 2.1, z * 2.1) * 0.5 + cloud(x * 4.3, y * 4.3, z * 4.3) * 0.25;

export const SUN = new THREE.Vector3(0.36, 0.17, -1).normalize();
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(34, 1, 0.3, 900);
const sun = new THREE.DirectionalLight(new THREE.Color(1, 0.60, 0.34), 5.6);
sun.position.copy(SUN).multiplyScalar(80);
sun.target.position.set(0, 0, 0);
sun.castShadow = true;
sun.shadow.mapSize.set(...(matchMedia("(pointer: coarse)").matches ? [2048, 768] : [4096, 1536]));
Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 17, bottom: -19, near: 1, far: 160 });
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.03;
sun.shadow.radius = 2;
const sky = new THREE.HemisphereLight(new THREE.Color(0.50, 0.56, 0.78), new THREE.Color(0.24, 0.17, 0.15), 0.85);
scene.add(sun, sun.target, sky);

const uniforms = { time: { value: 0 }, noise: { value: noise } };
const skin = createSkin(uniforms);

// ------------------------------------------------------------------------------------------------------------ rock

export const middleAt = (z) => (z > 0 ? 0 : 0.0042 * z * z * smooth(0, 40, -z) * (1 / (1 + -z / 110)));
/** Behind the bridge the rocks come closer, further up they open again. */
const wideAt = (z) => HALF - smooth(9, 80, -z) * 21 + smooth(90, 260, -z) * 26 + smooth(8, 60, z) * 6;
/** Where the ground meets the deck. */
const GROUND = deckAt(HALF) - 0.02;
const PROFILE = [[90, 30], [52, 15], [30, 7], [19, 3], [13, 0.7], [10.6, 0.12], [9.3, 0.02], [9.0, -0.35], [8.95, -2], [8.8, -4.6], [8.3, -9], [7.4, -16], [5.8, -26], [3.6, -34], [0, -36]];
function wall(side, s, z) {
  const f = s * (PROFILE.length - 1);
  const i = Math.min(PROFILE.length - 2, Math.floor(f));
  const [a, b] = [PROFILE[i], PROFILE[i + 1]];
  let [x, y] = [mix(a[0], b[0], f - i), mix(a[1], b[1], f - i)];
  const steep = smooth(0.2, -1.2, y);
  const calm = 1 - Math.exp(-((z / 5) ** 2)) * 0.92;
  const w = wideAt(z);
  x = x > 3.6 ? w + (x - 9) * (x > 9 ? 1 : 2.2) : (x / 3.6) * (w - 11.9);
  // Layers of rock that stand out and step back
  const layer = y * 0.55 + rough(z * 0.05, y * 0.05, side) * 3;
  const shelf = smooth(0.0, 0.35, layer - Math.floor(layer)) - 0.5;
  const big = rough(z * 0.075 + side * 9, y * 0.06, side * 3) * (4.2 * calm + 0.7);
  const fine = rough(z * 0.42, y * 0.3, side * 5) * 1.1 + cloud(z * 1.3, y * 1.5, side) * 0.35;
  x += steep * (big + fine * (0.4 + 0.6 * calm) + shelf * 0.55);
  y += (1 - steep) * (rough(z * 0.09, x * 0.09, side * 7) * 3.2 * smooth(12, 24, x - w + 9) + cloud(z * 0.7, x * 0.7, side) * 0.22 * smooth(1.2, 3, Math.abs(z)));
  return [middleAt(z) + side * x, y + GROUND, z];
}
function rock(side) {
  const zs = Array.from({ length: 190 }, (_, i) => 34 - 300 * (0.30 * (i / 189) + 0.70 * (i / 189) ** 2.6) * 1.15);
  const n = 150;
  const P = [];
  for (const z of zs) for (let j = 0; j <= n; j++) {
    const t = j / n;
    P.push(...wall(side, clamp(0.5 + (t - 0.5) * (0.72 + 1.12 * (t - 0.5) ** 2)), z));
  }
  const index = [];
  for (let i = 0; i + 1 < zs.length; i++) for (let j = 0; j < n; j++) {
    const a = i * (n + 1) + j;
    const b = a + n + 1;
    index.push(...(side > 0 ? [a, b, a + 1, a + 1, b, b + 1] : [a, a + 1, b, a + 1, b + 1, b]));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}
export const stone = skin(
  { roughness: 0.95 },
  {
    paint: `
  vec3 flat_ = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
  vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);
  vec3 n = inverseTransformDirection(normal, viewMatrix);
  vec4 a = three(at_ * .16, n), b = three(at_ * .62 + .3, n), c = three(at_ * 2.3, n);
  float grass = smoothstep(.55, .85, n.y + (a.r - .5) * .5) * smoothstep(-3.7, -1.7, at_.y + a.g * 2.);
  float bump = (b.r - .5) * .9 + (c.g - .5) * .6;
  vec3 slope = vec3(dFdx(bump), dFdy(bump), 0.);
  normal = normalize(mix(normal, flat_, .55 * (1. - grass)) - (slope.x * normalize(dFdx(-vViewPosition)) + slope.y * normalize(dFdy(-vViewPosition))) * 2.2 * (1. - grass * .7));
  float seam = smoothstep(.42, .58, texture2D(noise, vec2(at_.y * .22 + a.b * .5, at_.z * .012)).r);
  vec3 stone = mix(vec3(.115, .098, .092), vec3(.25, .215, .19), b.g * .7 + c.r * .4) * mix(.55, 1.15, seam) * (.6 + a.g * .8);
  float moss = smoothstep(.52, .75, a.b + n.y * .55 + b.a * .2 - .12) * smoothstep(-16., -1., at_.y);
  stone = mix(stone, vec3(.075, .095, .030) * (.6 + c.g), moss * .8);
  vec3 turf = mix(vec3(.050, .075, .022), vec3(.13, .125, .045), b.g * .6 + c.b * .5) * (.6 + c.r * .8);
  diffuseColor.rgb = mix(stone * smoothstep(-34., -6., at_.y), turf, grass);
  // Trodden earth where the bridge begins
  float path = smoothstep(1.5, .5, abs(at_.z + (a.r - .5) * 1.6)) * smoothstep(-1.9, -1.5, at_.y) * smoothstep(62., 47., abs(at_.x));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.21, .145, .095) * (.6 + c.g * .8), path * .85);
  roughnessFactor = mix(.62 + b.r * .4, .95, grass);`,
  },
);
for (const side of [-1, 1]) {
  const mesh = new THREE.Mesh(rock(side), stone);
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  scene.add(mesh);
}
const isSmall = matchMedia("(pointer: coarse)").matches;
const heights = new Map();
/** The height of the ground, looked up on a net of a third of a metre. */
const groundAt = (x, z) => {
  const [a, b] = [x * 3, z * 3];
  const [i, j] = [Math.floor(a), Math.floor(b)];
  const at = (n, m) => {
    const key = n * 100003 + m;
    if (!heights.has(key)) heights.set(key, groundBelow(n / 3, m / 3));
    return heights.get(key);
  };
  return mix(mix(at(i, j), at(i + 1, j), a - i), mix(at(i, j + 1), at(i + 1, j + 1), a - i), b - j);
};
const groundBelow = (x, z) => {
  const side = Math.sign(x - middleAt(z)) || 1;
  let [low, high] = [0, 0.42];
  const want = Math.abs(x - middleAt(z));
  for (let i = 0; i < 16; i++) {
    const s = (low + high) / 2;
    if (Math.abs(wall(side, s, z)[0] - middleAt(z)) > want) low = s;
    else high = s;
  }
  return wall(side, low, z)[1];
};

// ------------------------------------------------------------------------------------------------------------ wood

export const bridge = createBridge(uniforms);
scene.add(bridge);

// ------------------------------------------------------------------------------------------------------------ what grows

function fir(rows, arms, thin = 0.2) {
  const [P, N, L, I] = [[], [], [], []];
  for (let r = 0; r < rows; r++) {
    const t = r / rows;
    const y = 0.09 + t * 0.89;
    const reach = (1 - t) ** 0.8 * 0.2 * (0.84 + random() * 0.32) + 0.008;
    const many = Math.max(5, Math.round(arms * (1 - t * 0.55)));
    const turn = random() * 6.28;
    for (let a = 0; a < many; a++) {
      const an = turn + ((a + random() * 0.6) / many) * Math.PI * 2;
      const l = reach * (0.6 + random() * 0.55);
      const droop = l * (0.26 + (1 - t) * 0.3) + random() * 0.01;
      const w = l * thin * (0.85 + random() * 0.3) + 0.003;
      const [c, s] = [Math.cos(an), Math.sin(an)];
      const first = P.length / 3;
      for (let i = 0; i <= 3; i++) {
        const u = i / 3;
        const lift = 0.022 * (1 - t) * (1 - u) - droop * (u * 0.55 + u * u * 0.45) + (u > 0.9 ? l * 0.05 : 0);
        for (const v of [-1, 0, 1]) {
          P.push(c * l * u - s * v * w, y + lift - Math.abs(v) * w * 0.42, s * l * u + c * v * w);
          N.push(c * 0.55 - s * v * 0.5, 0.75 - u * 0.25, s * 0.55 + c * v * 0.5);
          L.push(u, v, random());
        }
      }
      for (let i = 0; i < 3; i++) for (const k of [0, 1]) {
        const q = first + i * 3 + k;
        I.push(q, q + 1, q + 3, q + 1, q + 4, q + 3);
      }
    }
  }
  const first = P.length / 3;
  for (let i = 0; i < 6; i++) for (const h of [-0.06, 0.96]) {
    const a = (i / 6) * 6.283;
    P.push(Math.cos(a) * 0.011 * (1.05 - h), h, Math.sin(a) * 0.011 * (1.05 - h));
    N.push(Math.cos(a), 0, Math.sin(a));
    L.push(0, 0, 2);
  }
  for (let i = 0; i < 6; i++) {
    const [a, b] = [first + i * 2, first + ((i + 1) % 6) * 2];
    I.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute("twig", new THREE.Float32BufferAttribute(L, 3));
  g.setIndex(I);
  return g;
}
const needles = skin(
  { side: THREE.DoubleSide, roughness: 1 },
  {
    vertex: "attribute vec3 twig; varying vec3 twig_;",
    move: "at_ = position; twig_ = twig; { vec4 w = instanceMatrix * vec4(0., 0., 0., 1.); float sway = sin(time * .7 + w.x * .3) * .006 + sin(time * 1.7 + w.z) * .003; transformed.x += sway * position.y * position.y; }",
    pars: "varying vec3 twig_;",
    paint: `
  bool isTrunk = twig_.z > 1.5;
  if (!isTrunk) {
    // Needles: a comb that runs out towards the tip
    float v = abs(twig_.y), u = twig_.x, px = fwidth(u * 26.);
    float comb = mix(abs(fract((u + v * .13) * 26. + twig_.z) - .5) * 2., .5, clamp(px * 3.2 - .5, 0., 1.));
    float side = (1. - u * u * .86) * mix(.55 + .45 * fract(twig_.z * 7. + floor(u * 5.) * .37), .8, clamp(px * 2., 0., 1.));
    if (v > .10 && (v > side || comb < .28 + v * .42)) discard;
  }
  diffuseColor.rgb = isTrunk ? vec3(.075, .05, .038) : mix(vec3(.013, .024, .018), vec3(.036, .056, .030), twig_.x) * (.6 + .8 * texture2D(noise, at_.xz * 6. + at_.y).r);`,
    through: `{ float t = pow(max(dot(normalize(-vViewPosition), directionalLights[0].direction), 0.), 6.); reflectedLight.directDiffuse += directionalLights[0].color * vec3(.15, .10, .03) * t * twig_.x * .4; }`,
  },
);
function plant(geometry, places) {
  const mesh = new THREE.InstancedMesh(geometry, needles, places.length);
  const one = new THREE.Object3D();
  for (const [i, [x, z, high]] of places.entries()) {
    one.position.set(x, groundAt(x, z) - 0.25, z);
    one.rotation.set((random() - 0.5) * 0.06, random() * 6.28, (random() - 0.5) * 0.06);
    one.scale.set(high * (0.85 + random() * 0.35), high, high * (0.85 + random() * 0.35));
    one.updateMatrix();
    mesh.setMatrixAt(i, one.matrix);
  }
  mesh.frustumCulled = false;
  mesh.castShadow = places.length < 40;
  scene.add(mesh);
}
{
  const far = [];
  for (let i = 0; i < (isSmall ? 330 : 520); i++) {
    const z = 4 - 250 * random() ** 1.5;
    const side = random() < 0.5 ? -1 : 1;
    const x = middleAt(z) + side * (wideAt(z) + 1.6 + random() ** 1.5 * 46);
    if (Math.abs(z) < 5 && Math.abs(x) < HALF + 14) continue;
    far.push([x, z, 7 + random() * 12]);
  }
  plant(isSmall ? fir(26, 9, 0.17) : fir(38, 12, 0.14), far);
  plant(isSmall ? fir(60, 20, 0.14) : fir(96, 27, 0.115), [[-15.2, -6.2, 13], [-19, -3.4, 16], [-13.4, -11, 11], [19.5, -4.4, 17], [15.2, -11.5, 8.5], [22, 3.5, 15], [-23, 2.5, 17], [21, -17, 13], [-18.5, -15, 16], [-12.8, -5.0, 3.2], [13.2, -4.6, 2.4], [25, -9, 16]].map(([x, z, high]) => [x + Math.sign(x) * (HALF - 9), z, high]));
}
{
  // Grass at the edge, with the sun behind it
  const count = isSmall ? 7000 : 15000;
  const blade = new THREE.BufferGeometry();
  blade.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, -0.42, 0.45, 0, 0.42, 0.45, 0, -0.22, 0.8, 0, 0.22, 0.8, 0, 0, 1, 0], 3));
  blade.setAttribute("normal", new THREE.Float32BufferAttribute(Array.from({ length: 7 }, () => [0, 0.9, 0.4]).flat(), 3));
  blade.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4, 4, 3, 5, 4, 5, 6]);
  const material = skin(
    { side: THREE.DoubleSide, roughness: 0.7 },
    {
      vertex: "varying float tone;",
      move: `at_ = position; { vec4 w = instanceMatrix * vec4(0., 0., 0., 1.); tone = fract(sin(dot(w.xz, vec2(12.98, 78.2))) * 4375.5);
      transformed.z += position.y * position.y * (.38 + tone * .5 + .10 * sin(time * 1.3 + w.x * .8 + w.z * .5) + .05 * sin(time * 3.1 + w.x * 4.)); transformed.y -= position.y * position.y * .16; }`,
      pars: "varying float tone;",
      paint: "diffuseColor.rgb = mix(vec3(.030, .050, .014), mix(vec3(.13, .15, .035), vec3(.26, .19, .07), step(.72, tone)), at_.y) * (.7 + tone * .6);",
      through: `{ float t = pow(max(dot(normalize(-vViewPosition), directionalLights[0].direction), 0.), 3.); reflectedLight.directDiffuse += directionalLights[0].color * vec3(.30, .26, .06) * at_.y * (t * .5 + .06); }`,
    },
  );
  const mesh = new THREE.InstancedMesh(blade, material, count);
  const one = new THREE.Object3D();
  let n = 0;
  for (let i = 0; n < count && i < count * 4; i++) {
    const z = 9 - 24 * random() ** 1.2;
    const side = random() < 0.62 ? -1 : 1;
    const x = side * (wideAt(z) + 0.1 + random() ** 2 * 9);
    if (Math.abs(z) < 1.15 + cloud(x, z, 3) * 0.6) continue;
    if (cloud(x * 0.7, z * 0.7, 5) + random() * 0.5 < 0.05) continue;
    one.position.set(x, groundAt(x, z) - 0.03, z);
    one.rotation.set(0, random() * 6.28, 0);
    const high = 0.16 + random() ** 2 * 0.42;
    one.scale.set(0.014 + random() * 0.012, high, high);
    one.updateMatrix();
    mesh.setMatrixAt(n++, one.matrix);
  }
  mesh.count = n;
  mesh.frustumCulled = false;
  mesh.receiveShadow = true;
  scene.add(mesh);
}

// ------------------------------------------------------------------------------------------------------------ air

const raw = target({ depthBuffer: true, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
export const air = {
  picture: { value: raw.texture },
  depth: { value: raw.depthTexture },
  noise: { value: noise },
  back: { value: new THREE.Matrix4() },
  eye: { value: new THREE.Vector3() },
  toSun: { value: SUN },
  shade: { value: null },
  shadeAt: { value: null },
  time: uniforms.time,
  /** How thick the mist is. */
  thick: { value: 1 },
  steps: { value: isSmall ? 15 : 22 },
  lampAt: { value: new THREE.Vector3(0, -99, 0) },
  lamp: { value: 0 },
};
const veil = target();
const SKY = `vec3 skyAt(vec3 d){
  float up = max(d.y, 0.), a = max(dot(d, toSun), 0.);
  vec3 c = mix(vec3(.40, .24, .19), vec3(.19, .21, .32), smoothstep(-.02, .22, up)); c = mix(c, vec3(.07, .105, .22), smoothstep(.12, .7, up));
  c += vec3(1., .50, .20) * (pow(a, 5.) * .22 + pow(a, 26.) * .5) + vec3(1., .74, .42) * (pow(a, 260.) * 1.2 + smoothstep(.99955, .9997, a) * 9.);
  float cloud = texture2D(noise, d.xz / (up + .22) * .10 + time * .0006).r * .6 + texture2D(noise, d.xz / (up + .22) * .27).g * .4;
  c += vec3(1., .55, .32) * smoothstep(.52, .86, cloud) * .32 * smoothstep(.02, .2, up) * (.35 + a);
  return c;
}
// Three far ranges, one behind the other
vec4 ranges(vec3 d){
  float w = atan(d.x, -d.z); vec4 sum = vec4(0.);
  for (int i = 0; i < 3; i++) {
    float f = float(i); float h = .035 + f * .034 + (texture2D(noise, vec2(w * (.42 - f * .07) + f * .31 + .13, .3 + f * .2)).r - .42) * (.24 + f * .05) + (texture2D(noise, vec2(w * 1.9 + f, .7)).g - .5) * .035;
    float s = smoothstep(.0016, -.0016, d.y - h) * (1. - sum.a);
    float a = max(dot(d, toSun), 0.);
    vec3 c = mix(vec3(.105, .10, .15), vec3(.20, .175, .23), f * .42) + vec3(1., .46, .18) * pow(a, 9.) * (.20 + f * .12);
    c = mix(vec3(.34, .24, .22) + vec3(.9, .42, .16) * pow(a, 6.) * .35, c, smoothstep(-.03, h, d.y) * .8 + .1);
    sum += vec4(c, 1.) * s;
  }
  return sum;
}
`;
const haze = full(
  `uniform sampler2D picture, depth, noise; uniform highp sampler2DShadow shade; uniform mat4 back, shadeAt; uniform vec3 eye, toSun, lampAt; uniform float time, thick, steps, lamp;
float dither(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main(){
  float z = texture2D(depth, at).r; vec4 p4 = back * vec4(vec3(at, z) * 2. - 1., 1.);
  vec3 ray = p4.xyz / p4.w - eye; float far = length(ray); ray /= far;
  if (z >= 1.) far = 400.;
  float a = dot(ray, toSun);
  float phase = .022 + .40 * pow(max(a * .5 + .5, 0.), 9.) + .9 * pow(max(a, 0.), 40.);
  vec3 cool = mix(vec3(.085, .125, .20), vec3(.20, .19, .25), clamp(ray.y * .5 + .5, 0., 1.)) * .62;
  float j = dither(gl_FragCoord.xy + mod(floor(time * 24.), 8.) * 5.588238);
  float clear = 1.; vec3 sum = vec3(0.);
  float end = min(far, 260.), before = 0.;
  for (int i = 0; i < 40; i++) {
    if (float(i) >= steps) break;
    float k = (float(i) + j) / steps; float t = 1. + (end - 1.) * k * k * (.35 + .65 * k); float dt = t - before; before = t;
    vec3 p = eye + ray * t;
    float bank = texture2D(noise, p.xz * .011 + vec2(time * .0022, p.y * .016)).r * .6 + texture2D(noise, p.xz * .034 - vec2(time * .0034, p.y * .03)).g * .4;
    float low = exp(-max(p.y + 9.5 + (bank - .5) * 9., 0.) * .30);
    float d = low * .085 + .0013 * smoothstep(12., -14., p.z) + .010 * smoothstep(.50, .78, bank) * smoothstep(5., -9., p.y) * smoothstep(9., -6., p.z);
    d *= thick * smoothstep(.6, 5., t);
    float lit = 1.;
    vec3 s = (shadeAt * vec4(p, 1.)).xyz;
    if (all(greaterThan(s.xy, vec2(.01))) && all(lessThan(s.xy, vec2(.99)))) lit = texture(shade, vec3(s.xy, s.z - .001));
    // The rock of the gorge keeps the sun out below.
    lit *= smoothstep(-26., -6., p.y + p.z * .02);
    vec3 v = lampAt - p;
    vec3 glow = vec3(1., .57, .33) * (phase * 2.2) * lit + cool + vec3(1., .55, .2) * lamp * .5 / (.25 + dot(v, v));
    float q = 1. - exp(-d * dt); sum += clear * q * glow; clear *= 1. - q;
  }
  gl_FragColor = vec4(sum, clear);
}`,
  air,
);
// The mist is worked out on fewer pixels and laid over the picture so that it keeps to the edges of things.
const join = full(
  `uniform sampler2D picture, depth, noise, mist; uniform mat4 back; uniform vec3 eye, toSun; uniform float time; uniform vec2 cell;
${SKY}
float farOf(vec2 p){ return 1. / (1.0009 - texture2D(depth, p).r); }
void main(){
  float z = texture2D(depth, at).r; vec3 c = texture2D(picture, at).rgb;
  if (z >= 1.) { vec4 p4 = back * vec4(at * 2. - 1., 1., 1.); vec3 ray = normalize(p4.xyz / p4.w - eye); c = skyAt(ray); vec4 r = ranges(ray); c = c * (1. - r.a) + r.rgb; }
  float mine = farOf(at), whole = 0.; vec4 sum = vec4(0.);
  for (int y = -2; y <= 1; y++) for (int x = -2; x <= 1; x++) {
    vec2 p = (floor(at / cell) + vec2(float(x), float(y)) + .5 + fract(at / cell) * 0.) * cell;
    float w = 1. / (.02 + abs(farOf(p) - mine) / mine); w *= w;
    sum += texture2D(mist, p) * w; whole += w;
  }
  sum /= whole;
  gl_FragColor = vec4(c * sum.a + sum.rgb, 1.);
}`,
  { ...air, mist: { value: veil.texture }, cell: { value: new THREE.Vector2() } },
);
export function fitGorge(w, h, aspect) {
  raw.setSize(w, h);
  const less = Math.min(0.5, 720 / Math.max(w, h));
  veil.setSize(Math.round(w * less), Math.round(h * less));
  join.uniforms.cell.value.set(1 / veil.width, 1 / veil.height);
  camera.aspect = aspect;
  camera.updateProjectionMatrix();
}
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
export function drawGorge(time) {
  uniforms.time.value = time;
  camera.updateMatrixWorld();
  renderer.setRenderTarget(raw);
  renderer.clear();
  renderer.render(scene, camera);
  air.shade.value = sun.shadow.map.depthTexture;
  air.shadeAt.value = sun.shadow.matrix;
  air.eye.value.copy(camera.position);
  air.back.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
  pass(haze, veil);
  pass(join, light);
}

// ------------------------------------------------------------------------------------------------------------ pencil

/** The edges of all beams as pencil lines that lie exactly on the wood. */
export const pencil = { reveal: { value: 0 }, strong: { value: 0 }, screen: { value: new THREE.Vector2(1, 1) }, time: uniforms.time };
{
  const [A, B, C, I] = [[], [], [], []];
  const line = (a, b, wide) => {
    for (let twice = 0; twice < (wide < 0.65 ? 1 : 2); twice++) {
      const key = random();
      const first = A.length / 3;
      const n = 6;
      for (let i = 0; i <= n; i++) for (const side of [-1, 1]) {
        A.push(...a);
        B.push(...b);
        C.push(i / n, side, key, wide * (twice ? 0.55 : 1));
      }
      for (let i = 0; i < n; i++) I.push(...[0, 1, 2, 2, 1, 3].map((k) => first + i * 2 + k));
    }
  };
  const PENCIL = { lath: 0.4, cross: 0.4, post: 0.6, strut: 0.7, arch: 1.15 };
  for (const { a, b, high, wide, kind } of BEAMS) {
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (long < 0.01) continue;
    const [nx, ny] = [(-(b[1] - a[1]) / long) * high * 0.5, ((b[0] - a[0]) / long) * high * 0.5];
    for (const s of [-1, 1]) line([a[0] + nx * s, a[1] + ny * s, a[2] + wide / 2], [b[0] + nx * s, b[1] + ny * s, b[2] + wide / 2], PENCIL[kind] ?? 0.8);
  }
  for (const s of [-1, 1]) {
    let last;
    for (let i = 0; i < 60; i++) {
      const p = wall(s, 0.30 + (i / 59) * 0.42, 0.9);
      if (last) line(last, p, 1.3);
      last = p;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(A, 3));
  g.setAttribute("other", new THREE.Float32BufferAttribute(B, 3));
  g.setAttribute("how", new THREE.Float32BufferAttribute(C, 4));
  g.setIndex(I);
  const mesh = new THREE.Mesh(
    g,
    new THREE.ShaderMaterial({
      uniforms: pencil,
      transparent: true,
      side: THREE.DoubleSide,
      depthTest: false,
      depthWrite: false,
      vertexShader: `attribute vec3 other; attribute vec4 how; uniform vec2 screen; uniform float reveal; varying vec3 v;
void main(){
  float fine = min(screen.y / 800., screen.x / 1150.);
  vec4 a = projectionMatrix * modelViewMatrix * vec4(position, 1.), b = projectionMatrix * modelViewMatrix * vec4(other, 1.);
  vec2 d = normalize((b.xy / b.w - a.xy / a.w) * screen + 1e-4); vec2 n = vec2(-d.y, d.x);
  float mine = clamp((reveal * 1.5 - (position.x + 52.) / 104. * .8 - how.z * .3) / .3, 0., 1.);
  vec4 p = mix(a, b, how.x * mine);
  float bend = sin(how.x * 3.14159) * (how.z - .5) * 3.2 + (how.z - .5) * 1.6;
  p.xy += (n * (how.y * how.w * fine * .8 + bend * fine) + d * (how.x - .5) * how.z * 6.) / screen * 2. * p.w;
  v = vec3(how.x * length((b.xy / b.w - a.xy / a.w) * screen), how.z, step(.001, mine));
  gl_Position = p;
}`,
      fragmentShader: `uniform float strong; varying vec3 v; void main(){ float g = fract(sin(floor(v.x * .5) * 12.9 + v.y * 78.) * 4375.5); gl_FragColor = vec4(.19, .175, .18, (.42 + .4 * g) * strong * v.z); }`,
    }),
  );
  mesh.frustumCulled = false;
  const page = new THREE.Scene();
  page.add(mesh);
  pencil.draw = () => {
    if (pencil.strong.value < 0.004) return;
    renderer.setRenderTarget(null);
    renderer.render(page, camera);
  };
}
