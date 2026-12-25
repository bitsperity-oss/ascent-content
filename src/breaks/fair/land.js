// The place: a snowed-in village fair in a valley, a hill beside it, mountains round it, and the sky from dusk to first light.
import * as THREE from "three";
import { clamp, mix, smooth } from "../../../shared/together/film.js";
import { Clay, dice, paint, V } from "./clay.js";
import { scene } from "./stage.js";

const { sin, cos, PI, hypot, floor, abs, atan2 } = Math;
export const SEATS = 12;
/** Where the hill with the stone is, how high and how wide; the rise with the central bank; the meadow of the small stone. */
export const HILL = { x: 21, z: -13, high: 5.4 };
export const RISE = { x: -19, z: -21, high: 3 };
export const MEADOW = { x: 46, z: 10 };

const luck = dice(77);
const table = Float32Array.from({ length: 65536 }, () => luck());
const hashed = (x, y) => table[((x & 255) + (y & 255) * 256) & 65535];
export function noise(x, y) {
  const [i, j] = [floor(x), floor(y)];
  const [a, b] = [smooth(x - i), smooth(y - j)];
  return mix(mix(hashed(i, j), hashed(i + 1, j), a), mix(hashed(i, j + 1), hashed(i + 1, j + 1), a), b);
}
const hump = (x, z, { x: cx, z: cz, high }, flat, wide) => high * smooth(1 - clamp((hypot(x - cx, z - cz) - flat) / wide));
export function heightAt(x, z) {
  const d = hypot(x, z);
  const free = smooth((d - 11) / 14);
  let y = (noise(x * 0.09 + 40, z * 0.09 + 9) - 0.5) * 1.6 * free + (noise(x * 0.45, z * 0.45) - 0.5) * 0.16 * free;
  y += hump(x, z, HILL, 1.6, 12.5) + hump(x, z, RISE, 5, 13);
  y += smooth((d - 55) / 100) * 7 * noise(x * 0.02, z * 0.02) - smooth((d - 40) / 60) * 1.5;
  const calm = smooth((hypot(x - MEADOW.x, z - MEADOW.z) - 6) / 14);
  return mix(0.4, y, calm);
}

/** Shared by everything that paints itself. */
const picture = new THREE.DataTexture(Uint8Array.from({ length: 256 * 256 * 4 }, () => 255 * luck()), 256, 256);
Object.assign(picture, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, needsUpdate: true });
const c3 = () => ({ value: new THREE.Color() });
export const world = {
  time: { value: 0 }, noise_: { value: picture },
  top: c3(), mid: c3(), low: c3(), veil: c3(), sky: c3(), moonIs: c3(),
  glowTo: { value: V() }, moonTo: { value: V() }, stars: { value: 1 }, haze: { value: 0.004 },
  /** The lamp in the middle of the carousel, and the seats that stand in its light. */
  rideAt: { value: V(0, 4.3, 0) }, ride: { value: 0 }, seats: { value: Array.from({ length: SEATS }, () => V(0, 1, 0)) },
  /** Lamps on the ground: x, y, z, how strong. */
  lamps: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 2, 0, 0)) },
};
const HEAD = /* glsl */ `
uniform sampler2D noise_; uniform float time, stars, haze, ride; uniform vec3 top, mid, low, veil, sky, moonIs, glowTo, moonTo, rideAt; uniform vec3 seats[${SEATS}]; uniform vec4 lamps[6];
float n2(vec2 p){ return texture2D(noise_, p / 256.).r; }
float soft(vec2 p){ return n2(p) * .5 + n2(p * 2.03 + 7.) * .25 + n2(p * 4.1 + 3.) * .125 + n2(p * 8.3) * .0625; }
vec3 distant(vec3 d){ float g = pow(max(dot(normalize(d.xz + 1e-4), glowTo.xz), 0.), 6.); return mix(mid, low, .03 + .42 * g); }
vec3 heaven(vec3 d){ float h = max(d.y, 0.); float g = pow(max(dot(normalize(d.xz + 1e-4), glowTo.xz), 0.), 4.);
  vec3 c = mix(mid, top, smoothstep(.0, .5, h)); return mix(c, low, exp(-h * mix(12., 6.5, g)) * (.08 + .86 * g)); }
const vec3 WARM = vec3(1., .56, .2);
`;
const own = (options) => new THREE.ShaderMaterial({ ...options, uniforms: { ...world, ...options.uniforms }, vertexShader: HEAD + options.vertexShader, fragmentShader: HEAD + options.fragmentShader });
export { own };

// ---------------------------------------------------------------- the hour
const L = (r, g, b) => new THREE.Color(r, g, b);
const HOURS = {
  // A cold evening in 1929, a fair at dusk, the night of the stone, first light
  old: { top: L(0.03, 0.035, 0.04), mid: L(0.12, 0.13, 0.14), low: L(0.34, 0.31, 0.27), veil: L(0.12, 0.125, 0.13), sky: L(0.07, 0.08, 0.088), moonIs: L(0.06, 0.065, 0.075), stars: 0, haze: 0.0058 },
  fair: { top: L(0.003, 0.016, 0.026), mid: L(0.012, 0.07, 0.08), low: L(0.62, 0.17, 0.07), veil: L(0.03, 0.066, 0.07), sky: L(0.022, 0.052, 0.07), moonIs: L(0.05, 0.085, 0.11), stars: 0.9, haze: 0.0022 },
  night: { top: L(0.003, 0.014, 0.026), mid: L(0.012, 0.062, 0.075), low: L(0.05, 0.09, 0.09), veil: L(0.01, 0.036, 0.045), sky: L(0.012, 0.032, 0.046), moonIs: L(0.17, 0.255, 0.29), stars: 1.4, haze: 0.002 },
  dawn: { top: L(0.018, 0.075, 0.12), mid: L(0.1, 0.19, 0.2), low: L(1.7, 0.56, 0.23), veil: L(0.15, 0.15, 0.14), sky: L(0.075, 0.105, 0.13), moonIs: L(0.2, 0.12, 0.075), stars: 0.2, haze: 0.0026 },
};
const sun = new THREE.DirectionalLight(0xffffff, 1);
const around = new THREE.HemisphereLight(0xffffff, 0xffffff, 1);
export const rideLamp = new THREE.PointLight(0xff9a45, 0, 60, 1.4);
export const crownLamp = new THREE.PointLight(0xffb46a, 0, 17, 1);
export const nearLamp = new THREE.PointLight(0xffa552, 0, 26, 1.5);
rideLamp.position.set(0, 4.3, 0);
crownLamp.position.set(1.5, 12.5, 7.5);
scene.add(sun, sun.target, around, rideLamp, crownLamp, nearLamp);
scene.fog = new THREE.FogExp2(0x000000, 0.005);
/** Mixes two hours. */
export function setHour(from, to = from, k = 0) {
  const [a, b] = [HOURS[from], HOURS[to]];
  for (const name of ["top", "mid", "low", "veil", "sky", "moonIs"]) world[name].value.copy(a[name]).lerp(b[name], k);
  for (const name of ["stars", "haze"]) world[name].value = mix(a[name], b[name], k);
  scene.fog.color.copy(world.veil.value);
  scene.fog.density = world.haze.value * 1.9;
  around.color.copy(world.sky.value);
  around.groundColor.copy(world.sky.value).multiplyScalar(0.6);
  around.intensity = PI * 1.15;
  sun.color.copy(world.moonIs.value);
  sun.intensity = PI * 1.2;
}
/** Where the sky glows, and where the light of the night or the first light comes from. */
export function setGlow(x = -0.42, z = -1, sunX = 0.66, sunZ = -0.8) {
  world.glowTo.value.set(x, 0, z).normalize();
  world.moonTo.value.set(sunX, 0.34, sunZ).normalize();
  sun.position.copy(world.moonTo.value).setY(0.55).multiplyScalar(80);
}
setGlow();

// ---------------------------------------------------------------- the sky
const dome = new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 20), own({
  side: THREE.BackSide, depthWrite: false,
  vertexShader: "varying vec3 way; void main(){ way = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
  fragmentShader: `varying vec3 way; void main(){ vec3 d = normalize(way); vec3 c = heaven(d);
    float g = pow(max(dot(normalize(d.xz), glowTo.xz), 0.), 2.);
    vec2 p = d.xz / (max(d.y, 0.) + .16); float w = soft(p * vec2(2.2, 7.) + vec2(time * .02, 0.) + soft(p * 3.) * 3.);
    float cloud = smoothstep(.47, .66, w) * smoothstep(.0, .06, d.y) * smoothstep(.62, .2, d.y);
    c = mix(c, mix(mid * .75, low * 1.1, g * smoothstep(.42, .0, d.y)), cloud * .55);
    vec2 s = vec2(atan(d.z, d.x) * 90., d.y * 105.); vec2 cell = floor(s); vec4 r = texture2D(noise_, (cell + .5) / 256.); vec2 o = fract(s) - .5 - (r.xy - .5) * .7;
    float star = smoothstep(.11, .0, length(o)) * step(.86, r.z) * (.35 + r.w) * (.75 + .25 * sin(time * (1.5 + r.x * 3.) + r.y * 40.));
    c += vec3(.75, .9, 1.) * star * stars * smoothstep(.06, .4, d.y) * (1. - cloud);
    float m = dot(d, moonTo); vec3 lit = moonIs / (.2 + max(moonIs.r, .1));
    c += lit * (smoothstep(.99935, .9995, m) * (1.7 - .7 * n2(d.xy * 900.)) + pow(max(m, 0.), 700.) * .35 + pow(max(m, 0.), 40.) * .035) * step(.4, stars + .2);
    gl_FragColor = vec4(c, 1.); }`,
}));
dome.frustumCulled = false;
// Whatever is near is painted first, so that nobody paints what is hidden anyway: the ground, the mountains and the sky come last.
dome.renderOrder = 5;

// ---------------------------------------------------------------- the ground
/** A net that is fine in the middle, over [-far, far] both ways. */
function net(count, far, bend, height) {
  const [points, index] = [[], []];
  const bent = (i) => { const t = (i / count) * 2 - 1; return Math.sign(t) * abs(t) ** bend * far; };
  for (let j = 0; j <= count; j++) for (let i = 0; i <= count; i++) { const [x, z] = [bent(i) + 12, bent(j) - 4]; points.push(x, height(x, z), z); }
  for (let j = 0; j < count; j++) for (let i = 0; i < count; i++) { const a = j * (count + 1) + i; index.push(a, a + count + 1, a + 1, a + 1, a + count + 1, a + count + 2); }
  const body = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(points, 3)).setIndex(index);
  body.computeVertexNormals();
  return body;
}
const GROUND = "varying vec3 at_; varying vec3 up_; void main(){ at_ = (modelMatrix * vec4(position, 1.)).xyz; up_ = normal; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }";
const ground = new THREE.Mesh(net(190, 175, 1.9, heightAt), own({
  vertexShader: GROUND,
  fragmentShader: `varying vec3 at_; varying vec3 up_;
  void main(){
    vec3 ray = at_ - cameraPosition; float far = length(ray); ray /= far; vec2 p = at_.xz; float r = length(p);
    // Footprints and packed snow where people walk
    float trod = 0.; if (r < 36.) trod = smoothstep(12.5, 8., r + (soft(p * 1.3) - .47) * 9.) * smoothstep(1.8, 3.4, r) + .55 * smoothstep(3.6, 1., abs(p.y - 7.5 - (soft(p * .3) - .5) * 7.)) * smoothstep(34., 16., abs(p.x));
    trod = min(trod, 1.); float fine = smoothstep(46., 8., far);
    vec2 slope = vec2(0.); if (fine > .01) { vec2 e = vec2(.09, 0.); float h0 = soft(p * 3.1) * .6 + n2(p * 11.) * mix(.05, .2, trod);
    slope = vec2(soft((p + e) * 3.1) * .6 + n2((p + e) * 11.) * mix(.05, .2, trod) - h0, soft((p + e.yx) * 3.1) * .6 + n2((p + e.yx) * 11.) * mix(.05, .2, trod) - h0) / e.x; }
    vec3 n = normalize(normalize(up_) - vec3(slope.x, 0., slope.y) * mix(.1, .22, trod) * fine);
    vec3 snow = mix(vec3(.86, .92, .98), vec3(.62, .60, .60), trod * (.35 + .5 * soft(p * 2.2)));
    vec3 light = sky * (.75 + .5 * n.y) + moonIs * max(dot(n, normalize(vec3(moonTo.x, .55, moonTo.z))), 0.) * 1.2;
    // The carousel throws its light down, and whoever flies in it a shadow that runs over the snow.
    if (ride > .004) { vec3 to = rideAt + vec3(0., 1.2, 0.) - at_; float d2 = dot(to, to); vec3 l = to / sqrt(d2); float shade = 1.;
      if (r < 22.) for (int i = 0; i < ${SEATS}; i++) { vec3 s = seats[i] - at_; float a = dot(s, l); if (a > 0. && a * a < d2) { float d = length(s - l * a); shade *= mix(1., smoothstep(.12, .62, d), .72); } }
      light += WARM * ride * (max(dot(n, l), 0.) * .8 + .2) * shade * 27. / (18. + d2 * 1.05); }
    for (int i = 0; i < 6; i++) { if (lamps[i].w < .004) continue; vec3 to = lamps[i].xyz - at_; float d2 = dot(to, to); light += WARM * lamps[i].w * (max(dot(n, to / sqrt(d2)), 0.) * .8 + .2) / (1.2 + d2 * .55); }
    vec3 c = snow * light;
    // Snow glitters where a grain turns to you.
    vec2 g = p * 26.; vec4 q = texture2D(noise_, (floor(g) + .5) / 256.); float turned = fract(q.x * 7. + dot(ray, vec3(9., 5., 7.)) * 1.6);
    c += light * smoothstep(.975, 1., turned) * step(.8, q.y) * smoothstep(.42, .1, length(fract(g) - .5)) * 3.2 * smoothstep(26., 7., far) * (1. - trod * .7);
    c = mix(c, distant(ray), 1. - exp(-far * haze * 1.5));
    gl_FragColor = vec4(c, 1.); }`,
}));
ground.frustumCulled = false;
ground.renderOrder = 3;

// ---------------------------------------------------------------- the mountains
function ridges() {
  const [around_, deep] = [260, 30];
  const [points, index] = [[], []];
  for (let j = 0; j <= deep; j++) for (let i = 0; i <= around_; i++) {
    const a = (i / around_) * PI * 2;
    const r = 130 + (j / deep) ** 1.4 * 620;
    const [x, z] = [cos(a) * r + 12, sin(a) * r - 4];
    let [y, size, wide] = [0, 1, 0.0075];
    for (let o = 0; o < 5; o++) { const v = 1 - abs(noise(x * wide + o * 31 + 90, z * wide + o * 17 + 90) * 2 - 1); y += v * v * size; size *= 0.48; wide *= 2.1; }
    points.push(x, -4 + smooth((r - 130) / 330) * (5 + y * 52), z);
  }
  for (let j = 0; j < deep; j++) for (let i = 0; i < around_; i++) { const a = j * (around_ + 1) + i; index.push(a, a + 1, a + around_ + 1, a + 1, a + around_ + 2, a + around_ + 1); }
  const body = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(points, 3)).setIndex(index);
  body.computeVertexNormals();
  return body;
}
const mountains = new THREE.Mesh(ridges(), own({
  side: THREE.DoubleSide,
  vertexShader: GROUND,
  fragmentShader: `varying vec3 at_; varying vec3 up_;
  void main(){ vec3 ray = at_ - cameraPosition; float far = length(ray); ray /= far; vec3 n = normalize(cross(dFdx(at_), dFdy(at_))); n = normalize(mix(normalize(up_) * sign(up_.y + 1e-3), n * sign(n.y + 1e-3), .45));
    float rock = smoothstep(.80, .52, n.y + (soft(at_.xz * .09 + at_.y * .05) - .47) * .8); vec3 white = mix(vec3(.72, .82, .9), vec3(.10, .13, .15), rock); white = mix(vec3(.05, .085, .085), white, smoothstep(20., 60., at_.y + soft(at_.xz * .13) * 34.));
    vec3 light = sky * 1.1 + moonIs * max(dot(n, normalize(vec3(moonTo.x, .5, moonTo.z))), 0.) * 1.1 + low * max(dot(n, normalize(glowTo + vec3(0., .25, 0.))), 0.) * .1;
    gl_FragColor = vec4(mix(white * light, distant(ray), 1. - exp(-far * haze * .5)), 1.); }`,
}));
mountains.frustumCulled = false;
mountains.renderOrder = 4;

// ---------------------------------------------------------------- trees and houses
function spruces(count) {
  const clay = new Clay();
  const r = dice(5);
  clay.pole(0.12, 0.08, 1, "#2a211c", {}, 5);
  for (let i = 0; i < 6; i++) {
    const [y, wide, high] = [0.5 + i * 0.72, 1.5 - i * 0.22, 1.25];
    const cone = new THREE.ConeGeometry(wide, high, 11, 2);
    const { position } = cone.attributes;
    for (let k = 0; k < position.count; k++) if (position.getY(k) < -0.4) { const by = 0.82 + 0.3 * ((k * 7 + i * 3) % 5) / 4; position.setXYZ(k, position.getX(k) * by, position.getY(k) - (by - 0.9) * 0.6, position.getZ(k) * by); }
    cone.computeVertexNormals();
    clay.add(cone, (p, n) => (p.y > -0.28 && r() > 0.12 ? "#dfeaf0" : n.y < 0 ? "#0c1a18" : r() > 0.45 ? "#c3d4db" : "#1b3a34"), { y: y + high / 2, ry: i * 1.3 });
  }
  const mesh = new THREE.InstancedMesh(clay.geometry(), paint({ rim: 0.7 }), count);
  const m = new THREE.Object3D();
  for (let i = 0, tries = 0; i < count && tries < 6000; tries++) {
    const [a, d] = [r() * PI * 2, 24 + r() ** 0.75 * 84];
    const [x, z] = [cos(a) * d + 8, sin(a) * d - 4];
    // Nothing between the eye and the fair, and the hill and the meadow stay free.
    if ((z > 6 && abs(x - z * 0.25) < 26 + z * 0.55) || hypot(x - HILL.x, z - HILL.z) < 13 || (z < HILL.z && abs(x - HILL.x + (z - HILL.z) * 0.1) < 9 + (HILL.z - z) * 0.18) || hypot(x - MEADOW.x, z - MEADOW.z) < 17 || hypot(x - RISE.x, z - RISE.z) < 11 || noise(x * 0.06, z * 0.06) < 0.42) continue;
    if (homes.some((home) => hypot(home[0] - x, home[1] - z) < 5.5)) continue;
    m.position.set(x, heightAt(x, z) - 0.15, z);
    m.rotation.set(0, r() * 6, 0);
    m.scale.setScalar(0.75 + r() * 1.1).setY(m.scale.x * (0.9 + r() * 0.35));
    m.updateMatrix();
    mesh.setMatrixAt(i++, m.matrix);
    mesh.count = i;
  }
  mesh.frustumCulled = false;
  return mesh;
}
const homes = [[-31, -13, 0.5], [-27, -27, 0.35], [-9, -31, 0.1], [-2, -36, -0.1], [0, -27, -0.15], [-15, -39, 0.2], [52, -22, -0.9], [-37, -23, 0.7], [-22, -36, 0.3], [-40, -4, 1], [-34, 22, 2.2], [-24, 36, 2.6], [-44, 12, 1.8], [-6, -47, 0]];
const WALLS = ["#8c5a3c", "#a8803f", "#6d4a4a", "#54706a", "#9a6d55", "#7c8a86"];
function village() {
  const clay = new Clay();
  const glass = new Clay();
  const r = dice(21);
  for (const [i, [x, z, turn]] of homes.entries()) {
    const [w, h, d, up] = [4.6 + r() * 1.6, 2.8 + r() * 1.5, 5.4 + r() * 1.6, 2.2 + r() * 0.8];
    const wall = WALLS[i % WALLS.length];
    const place = (one) => one.at(x, heightAt(x, z) - 0.3, z, turn, (c) => {
      if (one === clay) {
        c.box(w, h, d, wall).gable(w, up, d, wall, { y: h });
        for (const s of [-1, 1]) {
          const [long, a] = [hypot(w / 2 + 0.5, up * (1 + 1 / w)), atan2(up, w / 2)];
          c.add(new THREE.BoxGeometry(long, 0.34, d + 1, 4, 1, 4), (p) => (p.y > 0 ? "#e6eef4" : "#4a342a"), { x: (s * (w / 2 + 0.45)) / 2, y: h + up / 2 + 0.04, rz: -s * a });
        }
        c.box(0.6, 1.5, 0.6, "#5b4a45", { x: w * 0.22, y: h + up * 0.5, z: -d * 0.2 }).box(0.7, 0.16, 0.7, "#e6eef4", { x: w * 0.22, y: h + up * 0.5 + 1.5, z: -d * 0.2 });
        for (const k of [-1, 0, 1]) c.box(0.09, h, 0.06, "#3c2a22", { x: k * (w / 2 - 0.04), z: d / 2 + 0.02 });
        c.box(w, 0.1, 0.07, "#3c2a22", { y: h - 0.05, z: d / 2 + 0.02 });
      } else {
        for (const [a, b, s] of [[-w / 4, 1.1, 1], [w / 4, 1.1, 1], [0, h + 0.5, 0.75]]) if (r() > 0.18) c.add(new THREE.PlaneGeometry(0.8 * s, 1 * s), (p) => (abs(p.x) < 0.001 ? "#000" : "#ffb35c"), { x: a, y: b + 0.4, z: d / 2 + 0.05 });
        for (const s of [-1, 1]) if (r() > 0.4) c.add(new THREE.PlaneGeometry(0.8, 1), "#ff9f45", { x: s * (w / 2 + 0.03), y: 1.5, z: d * 0.15, ry: (s * PI) / 2 });
      }
    });
    place(clay);
    place(glass);
  }
  const windows = new THREE.Mesh(glass.geometry(), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  return [clay.mesh(paint({ rim: 0.8 })), windows];
}
const [houses, windows] = village();
const trees = spruces(150);

// ---------------------------------------------------------------- snow in the air
const flakes = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(Array.from({ length: 1100 * 3 }, () => luck()), 3)), own({
  transparent: true, depthWrite: false,
  uniforms: { size: { value: 800 }, thick: { value: 1 } },
  vertexShader: `uniform float size, thick; varying float on; void main(){ vec3 box = vec3(30., 15., 30.); vec3 p = position * box; float s = fract(position.x * 91. + position.z * 37.);
    p.y -= time * (.55 + s * .5); p.x += sin(time * .5 + s * 30.) * .5 + time * .25; p.z += cos(time * .4 + s * 50.) * .5;
    vec3 c = cameraPosition; vec3 f = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]); c += f * 15.; p = c + mod(p - c + box * .5, box) - box * .5;
    vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; gl_PointSize = clamp(size * .034 * (.5 + s) / -v.z, 1., size * .012); on = smoothstep(1., 4., -v.z) * smoothstep(30., 16., -v.z) * thick * (.3 + .7 * s);
    }`,
  fragmentShader: "varying float on; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(sky * 3.2 + moonIs * .5 + WARM * ride * .16, smoothstep(.5, .1, d) * on * .62); }",
}));
flakes.frustumCulled = false;
flakes.renderOrder = 8;

// ---------------------------------------------------------------- lights with a halo
/** Soft round lights: everything that glows and is small. set(i, x, y, z, size, r, g, b). */
export class Halos {
  constructor(many) {
    this.many = many;
    this.place = new Float32Array(many * 4);
    this.color = new Float32Array(many * 3);
    const body = new THREE.BufferGeometry();
    body.setAttribute("position", new THREE.BufferAttribute(new Float32Array(many * 3), 3));
    this.a = new THREE.BufferAttribute(this.place, 4).setUsage(THREE.DynamicDrawUsage);
    this.b = new THREE.BufferAttribute(this.color, 3).setUsage(THREE.DynamicDrawUsage);
    body.setAttribute("place", this.a).setAttribute("tone", this.b);
    this.mesh = new THREE.Points(body, own({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { size: flakes.material.uniforms.size, dim: { value: 1 } },
      vertexShader: "attribute vec4 place; attribute vec3 tone; uniform float size, dim; varying vec3 c; void main(){ c = tone * dim; vec4 v = viewMatrix * vec4(place.xyz, 1.); v.z += .12; gl_Position = projectionMatrix * v; gl_PointSize = c.r + c.g + c.b < .002 ? 0. : clamp(size * projectionMatrix[1][1] * .5 * place.w / -v.z, 1.5, size * .8); c *= exp(-length(v.xyz) * haze * .6); }",
      fragmentShader: "varying vec3 c; void main(){ float d = max(0., 1. - length(gl_PointCoord - .5) * 2.); gl_FragColor = vec4(c * (pow(d, 3.) * .42 + pow(d, 14.) * 1.3), 1.); }",
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 6;
  }
  set(i, x, y, z, size, r, g, b) {
    this.place.set([x, y, z, size], i * 4);
    this.color.set([r, g, b], i * 3);
  }
  off(i) {
    this.color[i * 3] = this.color[i * 3 + 1] = this.color[i * 3 + 2] = 0;
  }
  send() {
    this.a.needsUpdate = this.b.needsUpdate = true;
  }
}
/** Dark soft spots under whatever stands on the snow, so that it stands there. */
export class Shades {
  constructor(many) {
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, blending: THREE.MultiplyBlending, premultipliedAlpha: true,
      vertexShader: "varying vec2 at; void main(){ at = uv - .5; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }",
      fragmentShader: "varying vec2 at; void main(){ float d = smoothstep(.5, .05, length(at)); gl_FragColor = vec4(vec3(1. - d * .62), 1.); }",
    }), many);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.m = new THREE.Matrix4();
    for (let i = 0; i < many; i++) this.set(i, 0, 0, 0);
  }
  set(i, x, z, wide, deep = wide, y) {
    const e = this.m.identity().elements;
    e[0] = wide; e[10] = deep;
    e[12] = x; e[13] = (y ?? (wide ? heightAt(x, z) : -50)) + 0.03; e[14] = z;
    this.mesh.setMatrixAt(i, this.m);
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

scene.add(dome, mountains, ground, houses, windows, trees, flakes);
export const parts = { dome, mountains, ground, houses, windows, trees, flakes };
export function resize({ H, ratio }) {
  flakes.material.uniforms.size.value = H * ratio;
}
setHour("fair");
