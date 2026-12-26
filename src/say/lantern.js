// A lantern of thin paper, near enough to read: the paper with its fibres, the ink, the light behind it and the golden thread.
import * as THREE from "three";
import { clamp, isCalm, mix, smooth } from "../../shared/together/film.js";
import { ARROWS, knotOf } from "./knot.js";
import { CLIP, dice, GLSL, scene, world } from "./stage.js";

export const WIDE = 0.31;
export const KNOT = 0.205;
const SIZE = 0.112;
/** The square of paper that can be written on: its lower edge, and half its width. */
export const PAGE = { low: 0.31, half: 0.285 };
const PIXELS = 1024;
const STRANDS = 6;
const FLAME = 0.2;

/** Handmade paper: how much light goes through (r), long fibres (g) and its relief (b). */
export const paper = (() => {
  const size = 1024;
  const canvas = Object.assign(document.createElement("canvas"), { width: size, height: size });
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const random = dice(21);
  const layer = (draw) => {
    context.globalAlpha = 1;
    context.fillStyle = "#808080";
    context.fillRect(0, 0, size, size);
    draw();
    return context.getImageData(0, 0, size, size).data;
  };
  const strand = (long, wide, tone, alpha, curl) => {
    const [x, y, a] = [random() * size, random() * size, random() * Math.PI * 2];
    const [c, s] = [Math.cos(a) * long, Math.sin(a) * long];
    const [p, q] = [(random() - 0.5) * curl * long, (random() - 0.5) * curl * long];
    context.strokeStyle = tone;
    context.globalAlpha = alpha;
    context.lineWidth = wide;
    // Over the edge and in again on the other side.
    for (const dx of [-size, 0, size]) {
      for (const dy of [-size, 0, size]) {
        if (Math.max(x + dx, x + dx + c) < -60 || Math.min(x + dx, x + dx + c) > size + 60 || Math.max(y + dy, y + dy + s) < -60 || Math.min(y + dy, y + dy + s) > size + 60) continue;
        context.beginPath();
        context.moveTo(x + dx, y + dy);
        context.bezierCurveTo(x + dx + c * 0.3 + p, y + dy + s * 0.3 + q, x + dx + c * 0.7 - q, y + dy + s * 0.7 + p, x + dx + c, y + dy + s);
        context.stroke();
      }
    }
  };
  const thin = layer(() => {
    for (let i = 0; i < 260; i++) {
      const [x, y, r] = [random() * size, random() * size, 20 + random() * 90];
      const tone = random() < 0.5 ? "255,255,255" : "0,0,0";
      for (const dx of [-size, 0, size]) {
        for (const dy of [-size, 0, size]) {
          const spot = context.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
          spot.addColorStop(0, `rgba(${tone},.10)`);
          spot.addColorStop(1, `rgba(${tone},0)`);
          context.fillStyle = spot;
          context.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
        }
      }
    }
    for (let i = 0; i < 5200; i++) strand(20 + random() * 60, 0.6 + random() * 0.9, random() < 0.55 ? "#fff" : "#000", 0.05 + random() * 0.12, 0.5);
  });
  const long = layer(() => {
    context.fillStyle = "#000";
    context.fillRect(0, 0, size, size);
    for (let i = 0; i < 210; i++) strand(60 + random() * 210, 0.7 + random() * 1.5, "#fff", 0.18 + random() * 0.5, 0.75);
    for (let i = 0; i < 46; i++) strand(8 + random() * 26, 2 + random() * 3.4, "#fff", 0.25 + random() * 0.3, 0.6);
  });
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) data.set([thin[i * 4], long[i * 4], (thin[i * 4] + long[i * 4]) / 2, 255], i * 4);
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
})();

// The body: a square with round corners, a little narrower at the bottom, closed at the top like a pillow.
const corner = (a) => {
  const [c, s] = [Math.cos(a), Math.sin(a)];
  const r = (Math.abs(c) ** 4.6 + Math.abs(s) ** 4.6) ** (-1 / 4.6);
  return [c * r, s * r];
};
function profile(v) {
  if (v < 0.62) {
    const y = (v / 0.62) * 0.7;
    return [y, 0.87 + 0.13 * Math.sin((clamp(y / 0.52) * Math.PI) / 2) - 0.02 * smooth((y - 0.5) / 0.2)];
  }
  const a = (((v - 0.62) / 0.38) * Math.PI) / 2;
  return [0.7 + 0.215 * Math.sin(a), 0.98 * Math.max(0, Math.cos(a)) ** 0.72];
}
export function shapeOf(around, up) {
  const [positions, places, index] = [[], [], []];
  for (let j = 0; j <= up; j++) {
    const [y, s] = profile(j / up);
    const dome = smooth((y - 0.66) / 0.2);
    for (let i = 0; i <= around; i++) {
      const a = (i / around) * Math.PI * 2 - Math.PI * 0.75;
      const [x, z] = corner(a);
      const fold = 1 + dome * 0.02 * Math.cos(a * 12 + Math.sin(a * 3) * 1.4) + 0.006 * Math.cos(a * 7 + y * 9) + 0.004 * Math.cos(a * 17 - y * 15);
      positions.push(x * s * WIDE * fold, y + dome * 0.008 * Math.cos(a * 5) * s, z * s * WIDE * fold);
      places.push((i / around) * 2.2, y);
      if (i < around && j < up) {
        const k = j * (around + 1) + i;
        index.push(k, k + around + 1, k + 1, k + 1, k + around + 1, k + around + 2);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("place", new THREE.Float32BufferAttribute(places, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  const normal = geometry.attributes.normal;
  for (let j = 0; j <= up; j++) {
    const [a, b] = [j * (around + 1), j * (around + 1) + around];
    const n = new THREE.Vector3(normal.getX(a) + normal.getX(b), normal.getY(a) + normal.getY(b), normal.getZ(a) + normal.getZ(b)).normalize();
    normal.setXYZ(a, n.x, n.y, n.z);
    normal.setXYZ(b, n.x, n.y, n.z);
  }
  return geometry;
}
const body = shapeOf(144, 84);

// Everything on the lantern moves alike when it unfolds.
const UNFOLD = `uniform float open;
vec3 unfold(vec3 p){
  float k = 1. - open;
  p.xz *= 1. + k * .035 * sin(p.y * 105.) + k * .05;
  return vec3(p.x, p.y * mix(.09, 1., open), p.z);
}`;

/** The light behind paper: warm and white near the flame, red where the way is long. Used by the crowd in the bay too. */
export const PAPER = `
vec3 glow(vec3 p, float power){
  vec3 q = p - vec3(0., ${FLAME.toFixed(2)}, 0.); q.y *= .70; q.xz *= .94;
  float near = .100 / (.012 + dot(q, q));
  vec3 c = mix(vec3(.62,.115,.012), vec3(1.05,.43,.095), smoothstep(.20, .62, near));
  c = mix(c, vec3(1.50,.88,.34), smoothstep(.60, 1.15, near));
  return c * (.085 + near * .60) * power;
}`;

const PASSED = "varying vec3 local_, at_, n_; varying vec2 place_;";
const skin = () =>
  new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { ...world, paper: { value: paper }, open: { value: 1 }, tied: { value: 0 }, power: { value: 1 }, before: { value: null }, after: { value: null }, order: { value: null }, change: { value: 1 }, written: { value: 9 }, wiped: { value: new THREE.Vector4() }, wet: { value: new THREE.Vector4() }, wetness: { value: 0 } },
    vertexShader: `attribute vec2 place; ${PASSED} uniform float tied; ${UNFOLD}
void main(){
  vec3 p = position;
  float off = p.y - ${KNOT.toFixed(3)};
  float waist = exp(-off * off / .00122);
  p.xz *= 1. - tied * .035 * waist;
  local_ = p; place_ = place;
  vec3 n = normal; n.y -= tied * .5 * waist * sign(off) * smoothstep(0., .02, abs(off));
  n.y += (1. - open) * cos(p.y * 105.) * 2.;
  at_ = (modelMatrix * vec4(unfold(p), 1.)).xyz; n_ = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,
    fragmentShader: `${PASSED}
uniform sampler2D paper, before, after, order; uniform float power, tied, change, written, wetness; uniform vec4 wiped, wet;
${GLSL}
${PAPER}
float within(vec4 box, vec2 p){ return smoothstep(box.x - .015, box.x + .005, p.x) * smoothstep(box.z + .015, box.z - .005, p.x) * smoothstep(box.y - .02, box.y, p.y) * smoothstep(box.w + .02, box.w, p.y); }
void main(){
  ${CLIP}
  vec3 v = normalize(cameraPosition - at_); vec3 n = normalize(n_);
  bool isIn = !gl_FrontFacing; if (isIn) n = -n;
  float flatly = smoothstep(.70, .84, local_.y);
  vec2 q = mix(place_ * 1.15, local_.xz * 1.15 + .3, flatly);
  vec3 fibre = texture2D(paper, q).rgb;
  vec3 fine = texture2D(paper, q * 2.7 + .4).rgb;
  float relief = fibre.b - texture2D(paper, q + vec2(.0016)).b;
  n = normalize(n + relief * 1.1 * vec3(1., 1., .4));
  float through = clamp(.30 + 1.25 * fibre.r + .5 * (fine.r - .5) - .62 * fibre.g, .1, 1.5);

  // The ink runs a little along the fibres and leaves a stain of water around itself.
  float ink = 0., stain = 0., damp = 0.;
  vec2 page = vec2(local_.x / ${(PAGE.half * 2).toFixed(3)} + .5, (local_.y - ${PAGE.low.toFixed(3)}) / ${(PAGE.half * 2).toFixed(3)});
  float onPage = step(.0, page.x) * step(page.x, 1.) * step(0., page.y) * step(page.y, 1.) * (isIn || n_.z < 0. && local_.z < .1 ? 0. : 1.);
  vec2 run = vec2(relief, fibre.g - .2) * .006 + (vec2(fine.r, fine.b) - .5) * .0036;
  float when = texture2D(order, page).r * 1.02;
  float done = smoothstep(when - .012, when + .012, written);
  float a = texture2D(after, page + run).r, was = texture2D(before, page + run).r;
  if (change < 1.) {
    // A finger wipes over the letter, then the new one soaks in.
    float here = within(wiped, page), k = clamp(change * 2., 0., 1.), k2 = clamp(change * 2. - 1., 0., 1.);
    float across = smoothstep(k * 1.4 - .35, k * 1.4, (page.x - wiped.x) / max(wiped.z - wiped.x, .001));
    float smear = 0.;
    for (int i = 0; i < 6; i++) smear += textureLod(before, page + run - vec2(float(i) * .012 * (1. - across), (fine.g - .5) * .006), 0.).r / 6.;
    float old = mix(smear * (1. - k * .82), was, across);
    float soaked = a * smoothstep(0., .55, k2 + (fibre.r - .5) * .4);
    a = mix(mix(was, a, smoothstep(.45, .6, change)), mix(old, soaked, smoothstep(0., .3, k2)), here);
    damp = here * (1. - k2 * .6);
  }
  float onSeal = isIn || local_.z < .1 ? 0. : 1.;
  ink = a * done * onPage;
  stain = textureLod(after, page + run * 3., 4.).r * done * onPage;
  damp = max(damp, (1. - smoothstep(when + .01, when + .13, written)) * done * .8 * smoothstep(.02, .3, stain));
  damp = max(damp, within(wet, page) * wetness) * onPage;

  float edge = rim(n, v, 1.6);
  float shadow = 1. - .42 * tied * exp(-sq((local_.y - ${(KNOT - 0.012).toFixed(3)}) / .010)) * (isIn ? 0. : 1.);
  float seam = 1. - .22 * exp(-sq(fract(place_.x / .55 + .5) - .5) * 9000.) * (1. - flatly);
  vec3 shine = glow(local_, power) * through * mix(1., .55, edge) * seam * shadow * (isIn ? 1.9 : 1.) * (1. + damp * .22);
  // Ink is no black hole: where the light is strong it shows its brown.
  shine *= exp(-ink * vec3(3.4, 5.0, 6.4)) * (1. - stain * .10);
  // The seal: a round of indigo, laid on with a wide brush. The golden knot lies on it.
  vec2 o = local_.xy - vec2(0., ${KNOT.toFixed(3)}); float round_ = length(o + run * 1.3) / .128 + (n2(vec2(atan(o.y, o.x) * .32, 2.)) - .5) * .07;
  float seal = smoothstep(1.03, .93, round_) * onSeal * (.80 + .34 * n3(vec2(length(o) * 9., atan(o.y, o.x) * .5))) * (.82 + .4 * fibre.r);
  seal += .25 * exp(-sq((round_ - .985) * 22.)) * onSeal;
  shine *= exp(-seal * vec3(4.6, 3.1, 1.15)); shine.b += seal * .050 * power;
  vec3 cloth = mix(vec3(.72,.70,.66), vec3(.60,.52,.42), fibre.g * .6) * (.86 + .28 * fibre.r);
  cloth *= mix(vec3(1.), vec3(.055,.05,.06), ink) * (1. - stain * .12) * mix(vec3(1.), vec3(.07,.13,.30), clamp(seal, 0., 1.));
  vec3 sky = lit(at_ + n * .3, n);
  vec3 c = shine + cloth * sky * .62;
  // Without its flame the paper still drinks the evening: pale where it faces the sky, with every fibre to be seen.
  float cold = 1. - clamp(power * 1.4, 0., 1.);
  c += cold * 1.24 * cloth * (vec3(.098,.136,.167) + skyAt(vec3(n.x, .25 + n.y * .5, n.z)) * .26) * (.35 + .75 * smoothstep(.0, .9, local_.y)) * (.55 + .9 * fibre.r - .35 * fibre.g) * mix(1.35, .8, edge);
  vec3 h = normalize(v + normalize(vec3(-.3, .75, -.2)));
  c += damp * pow(max(dot(n, h), 0.), 30.) * vec3(.25,.33,.45) * (.4 + ink);
  c += edge * skyAt(reflect(-v, n)) * .16;
  gl_FragColor = vec4(c, 1.);
}`,
  });

/** A tube that a shader lays along a line: x goes along it from 0 to 1, y around it, z counts the strands. */
export function hose(long, round, strands = 1) {
  const [spots, index] = [[], []];
  for (let s = 0; s < strands; s++) {
    const first = spots.length / 3;
    for (let i = 0; i <= long; i++) for (let j = 0; j < round; j++) spots.push(i / long, (j / round) * Math.PI * 2, s);
    for (let i = 0; i < long; i++) {
      for (let j = 0; j < round; j++) {
        const [a, b] = [first + i * round + j, first + i * round + ((j + 1) % round)];
        index.push(a, a + round, b, b, a + round, b + round);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(spots, 3));
  geometry.setIndex(index);
  return geometry;
}
const threads = hose(560, 6, STRANDS);
export const GOLD = `
vec3 gold(vec3 n, vec3 v, float twist, float pale, float shine, vec3 at){
  float fine = 1. - smoothstep(.7, 2.6, fwidth(twist));
  float ply = mix(.72, .60 + .40 * sin(twist), fine);
  n = normalize(n + .35 * fine * cos(twist) * vec3(.3, .8, 0.));
  vec3 base = mix(vec3(.86,.40,.055), vec3(1.,.70,.30), pale);
  vec3 r = reflect(-v, n);
  vec3 c = base * lit(at + n * .25, n) * .8;
  c += base * skyAt(r) * 1.3;
  c += base * vec3(1.,.72,.40) * pow(max(dot(r, normalize(vec3(.35,.75,.55))), 0.), 14.) * (.35 + shine * 1.5);
  c += base * (.03 + shine * (.12 + .30 * sq(max(dot(n, v), 0.))));
  return c * ply;
}`;
const knotSkin = () =>
  new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { ...world, open: { value: 1 }, arrows: { value: Array.from({ length: ARROWS * 2 }, () => new THREE.Vector4()) }, tie: { value: new Float32Array(STRANDS) }, petals: { value: 5 }, sway: { value: new THREE.Vector2() }, shine: { value: 0 }, pulse: { value: 9 }, front: { value: WIDE * 0.955 }, thin: { value: 0.00235 } },
    vertexShader: `uniform vec4 arrows[${ARROWS * 2}]; uniform float tie[${STRANDS}]; uniform float petals, front, time, thin; uniform vec2 sway;
varying vec3 at_, n_; varying vec4 it_; ${UNFOLD}
vec3 slack(float t, float s){
  float k = .70 + .09 * s + .05 * sin(s * 9.);
  return vec3((.034 + .007 * s) * sin(t) * (1. - .55 * cos(t)) + .008 * sin(2. * t + s * 2.) + sway.x * (1. - cos(t)) * .5 + .004 * sin(time * 1.1 + s),
    .012 - k * .20 * (1. - cos(t)) * .5 - .012 * sin(3. * t + s), .010 + .006 * s + .012 * sin(2. * t + s * 1.7) + sway.y * (1. - cos(t)) * .5);
}
vec3 run(float t, int s, float k){
  int from = s < 3 ? 0 : ${ARROWS};
  vec2 p = vec2(0.), d = vec2(0.);
  for (int i = 0; i < ${ARROWS}; i++) {
    vec4 a = arrows[from + i]; float w = a.z * t, c = cos(w), q = sin(w);
    vec2 z = vec2(a.x * c - a.y * q, a.x * q + a.y * c);
    p += z; d += vec2(-z.y, z.x) * a.z;
  }
  vec2 side = normalize(vec2(-d.y, d.x) + 1e-4);
  float lane = float(s < 3 ? s - 1 : s - 4);
  vec3 tight = vec3(p * ${SIZE.toFixed(3)} + side * lane * thin * 2.05, .0045 + .0042 * sin(petals * t) + (s < 3 ? 0. : .0048));
  return mix(slack(t, float(s)), tight, k);
}
void main(){
  float t = position.x * 6.2831853; int s = int(position.z + .5);
  float e = tie[s];
  // The pull travels through the thread from its middle.
  float k = smoothstep(0., 1., clamp(e * 2.1 - abs(position.x - .5) * 1.1, 0., 1.)) + max(e - 1., 0.);
  vec3 a = run(t, s, k), b = run(t + .006, s, k);
  vec3 along = normalize(b - a), up = normalize(cross(along, vec3(.02, .01, 1.))), out_ = cross(up, along);
  vec3 n = up * cos(position.y) + out_ * sin(position.y);
  vec3 on = a + n * thin;
  // The paper leans out a little above the thread, and the knot lies on it.
  on.z += .003 + .11 * clamp(on.y, -.12, .12) * k;
  vec3 p = unfold(on + vec3(0., ${KNOT.toFixed(3)}, 0.)) + vec3(0., 0., front);
  at_ = (modelMatrix * vec4(p, 1.)).xyz; n_ = normalize(mat3(modelMatrix) * n);
  it_ = vec4(position.x, position.y, s < 3 ? 0. : 1., k);
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,
    fragmentShader: `varying vec3 at_, n_; varying vec4 it_; uniform float shine, pulse;
${GLSL}
${GOLD}
void main(){
  ${CLIP}
  float light = shine * smoothstep(.5, 1., it_.w) + exp(-sq((abs(it_.x - .5) * 2. - pulse) * 9.)) * 2.2;
  gl_FragColor = vec4(gold(normalize(n_), normalize(cameraPosition - at_), it_.x * 1500. + it_.y, it_.z, light, at_), 1.);
}`,
  });

const simple = (uniforms, vertexShader, fragmentShader) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...world, ...uniforms }, vertexShader, fragmentShader });
const belt = (y, wide, radius) => {
  const [, s] = profile((y / 0.7) * 0.62);
  const points = Array.from({ length: 72 }, (_, i) => {
    const [x, z] = corner((i / 72) * Math.PI * 2);
    return new THREE.Vector3(x * s * WIDE * wide, y, z * s * WIDE * wide);
  });
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, true, "centripetal"), 144, radius, 6, true);
};
const TAIL = 12;
const tailShape = hose(44, 5);
const TAIL_VERTEX = `uniform vec3 points[${TAIL}]; varying vec3 at_, n_; varying float k_;
vec3 on(float t){
  float f = clamp(t, 0., .9999) * ${(TAIL - 1).toFixed(1)}; int i = int(f); float k = f - float(i);
  vec3 a = points[max(i - 1, 0)], b = points[i], c = points[i + 1], d = points[min(i + 2, ${TAIL - 1})];
  return .5 * (2. * b + (c - a) * k + (2. * a - 5. * b + 4. * c - d) * k * k + (3. * b - a - 3. * c + d) * k * k * k);
}
void main(){
  vec3 t = normalize(on(position.x + .01) - on(position.x - .01) + vec3(0., -1e-5, 0.)), u = normalize(cross(t, vec3(.03, .02, 1.))), w = cross(u, t);
  n_ = u * cos(position.y) + w * sin(position.y); at_ = on(position.x) + n_ * .0034; k_ = position.x * 260. + position.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`;

export const HAND = "Marck";
/**
 * Breaks words into lines and sets them as large as the paper allows. Gives every letter its place in pixels.
 * With `like`, an earlier setting, size and lines stay as they were, or one other letter would look as if everything had changed.
 */
export function setLetters(context, cells, { hand = HAND, most = 190, wide = 890, high = 640, size: page = PIXELS, middle = 0.5, spread = 0.98, like } = {}) {
  const words = [];
  cells.forEach((cell, i) => {
    if (cell === " ") return void words.push(undefined);
    if (!words.at(-1)) words.push({ from: i, to: i });
    words.at(-1).to = i + 1;
  });
  const real = words.filter(Boolean);
  for (let size = like?.size ?? most; ; size *= 0.94) {
    context.font = `${size}px "${hand}", Fraunces, serif`;
    const wideOf = (from, to) => context.measureText(cells.slice(from, to).join("")).width;
    const space = context.measureText(" ").width * (hand === HAND ? 0.72 : 1.1);
    const lines = [];
    let isTooWide = false;
    for (const [n, word] of real.entries()) {
      const w = wideOf(word.from, word.to);
      if (w > wide) isTooWide = true;
      const line = lines.at(-1);
      if (line && (like ? like.rows[n] === like.rows[n - 1] : line.wide + space + w <= wide)) line.words.push(word), (line.wide += space + w);
      else lines.push({ words: [word], wide: w });
    }
    const step = size * spread;
    if (!like && (isTooWide || lines.length * step > high) && size > 24) continue;
    // Nothing looks lonelier than one short word on the last line.
    if (!like && lines.length > 1 && lines.at(-1).wide < lines[0].wide * 0.34 && size > most * 0.62) continue;
    const places = Array.from({ length: cells.length });
    lines.forEach((line, k) => {
      let x = page / 2 - line.wide / 2;
      const y = page * middle + (k - (lines.length - 1) / 2) * step + size * 0.3;
      for (const { from, to } of line.words) {
        for (let i = from; i < to; i++) {
          const before = wideOf(from, i);
          places[i] = { x: x + before, y, wide: Math.max(wideOf(from, i + 1) - before, size * 0.1) };
        }
        x += wideOf(from, to);
        if (to < cells.length) places[to] = { x, y, wide: space };
        x += space;
      }
    });
    const last = lines.at(-1);
    return { size, places, rows: lines.flatMap((line, k) => line.words.map(() => k)), end: { x: page / 2 + (last?.wide ?? 0) / 2, y: page * middle + ((Math.max(1, lines.length) - 1) / 2) * step + size * 0.3 } };
  }
}
export function writeLetters(context, cells, set, hand = HAND) {
  context.font = `${set.size}px "${hand}", Fraunces, serif`;
  // Word by word, so that the strokes of a hand stay joined.
  let from = 0;
  for (let i = 0; i <= cells.length; i++) {
    if (i < cells.length && cells[i] !== " ") continue;
    if (i > from && set.places[from]) context.fillText(cells.slice(from, i).join(""), set.places[from].x, set.places[from].y);
    from = i + 1;
  }
}

export class Lantern {
  constructor() {
    this.group = new THREE.Group();
    this.skin = skin();
    this.mesh = new THREE.Mesh(body, this.skin);
    this.knot = new THREE.Mesh(threads, knotSkin());
    this.knot.frustumCulled = this.mesh.frustumCulled = false;
    this.group.add(this.mesh, this.knot);
    const { open, power, tied } = this.skin.uniforms;
    this.knot.material.uniforms.open = open;
    const shine = this.knot.material.uniforms.shine;
    const still = (color) =>
      simple({ open, shine, tied }, `varying vec3 at_, n_; varying float k_; uniform float tied; ${UNFOLD} void main(){ k_ = uv.x * 900. + uv.y * 6.283; at_ = (modelMatrix * vec4(unfold(position * vec3(vec2(1. - .033 * tied * step(.1, position.y)), 1.).xzy), 1.)).xyz; n_ = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }`, `varying vec3 at_, n_; varying float k_; uniform float shine; ${GLSL} ${GOLD} void main(){ ${CLIP} vec3 v = normalize(cameraPosition - at_), n = normalize(n_); gl_FragColor = vec4(${color}, 1.); }`);
    const golden = still("gold(n, v, k_, .15, shine * .8, at_)");
    for (const y of [-0.0052, 0, 0.0052]) this.group.add(new THREE.Mesh(belt(KNOT + y, 1.004, 0.0025), golden));
    const reed = still("vec3(.42,.27,.13) * lit(at_ + n * .2, n) * 1.4");
    this.group.add(new THREE.Mesh(belt(0.006, 1.004, 0.0065), reed));
    for (const turn of [0, Math.PI / 2]) this.group.add(new THREE.Mesh(new THREE.CylinderGeometry(0.0028, 0.0028, WIDE * 1.72, 5).rotateZ(Math.PI / 2).rotateY(turn).translate(0, 0.006, 0), reed));
    this.group.add(new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.038, 0.05, 16).translate(0, 0.03, 0), simple({ power }, "varying vec3 at_; void main(){ at_ = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }", `varying vec3 at_; uniform float power; ${GLSL} void main(){ ${CLIP} gl_FragColor = vec4(vec3(1.,.5,.18) * (.03 + power * 1.3), 1.); }`)));

    // Two ends hang from the knot, with a wooden bead at the one that is drawn tight.
    this.tails = [0, 1].map((k) => {
      const points = Array.from({ length: TAIL }, () => new THREE.Vector3());
      const mesh = new THREE.Mesh(tailShape, simple({ shine, points: { value: points } }, TAIL_VERTEX, `varying vec3 at_, n_; varying float k_; uniform float shine; ${GLSL} ${GOLD} void main(){ ${CLIP} gl_FragColor = vec4(gold(normalize(n_), normalize(cameraPosition - at_), k_, .1, shine * .7, at_), 1.); }`));
      mesh.frustumCulled = false;
      scene.add(mesh);
      return { points, last: points.map((p) => p.clone()), mesh, long: k ? 0.2 : 0.31, side: k ? 0.03 : -0.012 };
    });
    this.bead = new THREE.Mesh(new THREE.SphereGeometry(0.0185, 24, 16), simple({ held: { value: 0 } }, "varying vec3 at_, n_, l_; void main(){ l_ = position; at_ = (modelMatrix * vec4(position, 1.)).xyz; n_ = normal; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }", `varying vec3 at_, n_, l_; uniform float held; ${GLSL} void main(){ ${CLIP}
  vec3 v = normalize(cameraPosition - at_), n = normalize(n_);
  vec3 wood = mix(vec3(.62,.20,.10), vec3(.92,.40,.20), n2(vec2(l_.x * 9. + l_.y * 3., l_.y * 34.)));
  vec3 c = wood * lit(at_ + n * .15, n) * 1.5 + wood * (.05 + held * .32);
  c += pow(max(dot(reflect(-v, n), normalize(vec3(.1,.9,.4))), 0.), 24.) * vec3(.5,.5,.45);
  gl_FragColor = vec4(c + rim(n, v, 3.) * skyAt(n) * .5, 1.); }`));
    scene.add(this.bead, this.group);

    const page = (long) => {
      const canvas = Object.assign(document.createElement("canvas"), { width: long, height: long });
      const texture = new THREE.CanvasTexture(canvas);
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.anisotropy = 8;
      return { canvas, context: canvas.getContext("2d"), texture };
    };
    this.pages = [page(PIXELS), page(PIXELS)];
    this.order = page(256);
    this.uniforms.order.value = this.order.texture;
    this.at = new THREE.Vector3(0, 1, 0);
    this.turn = 0;
    this.tilt = new THREE.Vector2();
    this.hold = undefined;
    this.light = 1;
    this.tie = 0;
    this.strands = Array.from({ length: STRANDS }, () => ({ at: 0, speed: 0, to: 0 }));
    this.beat = Math.random() * 9;
    this.isShown = true;
    this.write([]);
    this.write([]);
    this.settle();
  }

  get uniforms() {
    return this.skin.uniforms;
  }
  show(isShown) {
    this.isShown = isShown;
    for (const one of [this.group, this.bead, ...this.tails.map((tail) => tail.mesh)]) one.visible = isShown;
  }

  /** Writes the words. `soak` lets the change of one letter be seen, `by` is a name below. */
  write(cells, { hand = this.hand ?? HAND, by = this.by ?? "", soak } = {}) {
    Object.assign(this, { hand, by, cells });
    this.pages.reverse();
    const [now, old] = this.pages;
    const { context } = now;
    context.globalAlpha = 1;
    context.fillStyle = "#000";
    context.fillRect(0, 0, PIXELS, PIXELS);
    context.fillStyle = "#fff";
    const isTyped = hand === "Plex Mono";
    this.set = setLetters(context, cells, { hand, high: by ? 560 : 640, middle: by ? 0.5 : 0.53, like: soak === undefined ? undefined : this.set, most: isTyped ? 104 : 190, spread: isTyped ? 1.25 : 0.98 });
    writeLetters(context, cells, this.set, hand);
    if (by) {
      const isKey = by.startsWith("npub");
      context.font = isKey ? '46px "Plex Mono"' : `58px "${hand}", serif`;
      context.globalAlpha = 0.8;
      context.fillText(by, (PIXELS - context.measureText(by).width) / 2, 905);
    }
    now.texture.needsUpdate = true;
    this.uniforms.after.value = now.texture;
    this.uniforms.before.value = old.texture;
    // When each letter is written: from left to right through every line.
    const small = this.order.context;
    small.fillStyle = "#f8f8f8";
    small.fillRect(0, 0, 256, 256);
    const k = 256 / PIXELS;
    cells.forEach((cell, i) => {
      const spot = this.set.places[i];
      if (!spot) return;
      const shade = (part) => `rgb(${Math.round(((i + part) / cells.length) * 240)},0,0)`;
      const wash = small.createLinearGradient(spot.x * k, 0, (spot.x + spot.wide) * k, 0);
      wash.addColorStop(0, shade(0));
      wash.addColorStop(1, shade(1));
      small.fillStyle = wash;
      small.fillRect((spot.x - 14) * k, (spot.y - this.set.size * 0.85) * k, (spot.wide + 40) * k, this.set.size * 1.22 * k);
    });
    this.order.texture.needsUpdate = true;
    this.uniforms.change.value = soak === undefined ? 1 : 0;
    if (soak !== undefined) this.uniforms.wiped.value.copy(this.boxOf(soak));
  }

  /** A letter on the page, 0 to 1 from the lower left: x, y, right, top. */
  boxOf(i) {
    const { x, y, wide = 20 } = this.set.places[i] ?? this.set.end;
    return new THREE.Vector4(x / PIXELS - 0.012, 1 - (y + this.set.size * 0.3) / PIXELS, (x + wide) / PIXELS + 0.012, 1 - (y - this.set.size * 0.72) / PIXELS);
  }
  /** Where a letter stands in the world. */
  spotOf(i, to = new THREE.Vector3()) {
    const box = this.boxOf(i);
    return this.group.localToWorld(to.set(((box.x + box.z) / 2 - 0.5) * PAGE.half * 2, PAGE.low + ((box.y + box.w) / 2) * PAGE.half * 2, WIDE * 0.985));
  }
  knotSpot(to = new THREE.Vector3()) {
    return this.group.localToWorld(to.set(0, KNOT, WIDE));
  }

  /** Leads the thread by 64 bytes. */
  lead(bytes) {
    const uniforms = this.knot.material.uniforms;
    knotOf(bytes).forEach((arrows, k) => arrows.forEach((arrow, i) => uniforms.arrows.value[k * ARROWS + i].fromArray(arrow)));
    uniforms.petals.value = 5 + (bytes[0] % 4);
  }
  /** All strands at once, without a way there. */
  tieAll(to) {
    for (const strand of this.strands) Object.assign(strand, { at: to, to, speed: 0 });
  }

  settle() {
    this.group.position.copy(this.at);
    this.group.updateMatrixWorld();
    const from = this.anchor(new THREE.Vector3());
    for (const tail of this.tails) tail.points.forEach((p, i) => (p.copy(from), (p.y -= (tail.long * i) / (TAIL - 1)), tail.last[i].copy(p)));
  }
  anchor(to) {
    return this.group.localToWorld(to.set(0, (KNOT - 0.012) * mix(0.09, 1, this.uniforms.open.value), WIDE * 0.955 + 0.012));
  }

  step(dt, time) {
    if (!this.isShown || dt <= 0) return;
    const calm = isCalm ? 0.35 : 1;
    const { uniforms } = this;
    this.group.position.set(this.at.x, this.at.y + Math.sin(time * 0.9 + this.beat) * 0.008 * calm, this.at.z);
    this.group.rotation.set(this.tilt.x + Math.sin(time * 0.62 + this.beat) * 0.016 * calm, this.turn + Math.sin(time * 0.41 + this.beat * 2) * 0.05 * calm, this.tilt.y + Math.sin(time * 0.77 + this.beat) * 0.014 * calm);
    this.group.updateMatrixWorld();
    uniforms.power.value = this.light * (1 + (Math.sin(time * 9.1 + this.beat) * 0.018 + Math.sin(time * 23.7) * 0.012 + Math.sin(time * 3.3 + 2) * 0.02) * calm);
    if (uniforms.change.value < 1) uniforms.change.value = Math.min(1, uniforms.change.value + dt / 0.62);

    const knot = this.knot.material.uniforms;
    let all = 0;
    this.strands.forEach((strand, i) => {
      // A spring: a strand that is let go swings out, and one that is pulled in clicks into place.
      strand.speed += ((strand.to - strand.at) * 90 - strand.speed * 13) * dt;
      strand.at += strand.speed * dt;
      knot.tie.value[i] = clamp(strand.at, 0, 1.04);
      all += clamp(strand.at) / STRANDS;
    });
    this.tie = uniforms.tied.value = all;
    if (knot.pulse.value < 2) knot.pulse.value += dt * 1.5;

    const from = this.anchor(new THREE.Vector3());
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(this.group.quaternion);
    const h = dt / 2;
    const keep = Math.exp(-h * 2.6);
    const d = new THREE.Vector3();
    this.tails.forEach((tail, k) => {
      const isHeld = k === 0 && this.hold;
      const part = (tail.long / (TAIL - 1)) * (isHeld ? Math.max(1, this.hold.distanceTo(from) / tail.long) : 1);
      const end = tail.points.at(-1);
      for (let n = 0; n < 2; n++) {
        tail.points.forEach((p, i) => {
          if (i === 0) return void p.copy(from).addScaledVector(right, tail.side * 0.3);
          const [vx, vy, vz] = [p.x - tail.last[i].x, p.y - tail.last[i].y, p.z - tail.last[i].z];
          tail.last[i].copy(p);
          const wind = Math.sin(time * 1.3 + i * 0.4 + k) * 0.05 * calm;
          p.set(p.x + vx * keep + wind * h * h * 9, p.y + vy * keep - 6.9 * h * h, p.z + vz * keep + wind * h * h * 5);
        });
        for (let r = 0; r < 14; r++) {
          if (isHeld) end.copy(this.hold);
          for (let i = 1; i < TAIL; i++) {
            const [a, b] = [tail.points[i - 1], tail.points[i]];
            const long = d.subVectors(b, a).length() || 1e-6;
            const more = (long - part) / long;
            if (i === 1) b.addScaledVector(d, -more);
            else a.addScaledVector(d, more * 0.5), b.addScaledVector(d, -more * 0.5);
          }
        }
        if (isHeld) end.copy(this.hold);
      }
    });
    this.bead.position.copy(this.tails[0].points.at(-1));
    knot.sway.value.set(clamp((this.tails[0].points[6].x - from.x) * 0.8, -0.1, 0.1), 0);
  }
}
