// One pencil, as it lies in a shop, and its five parts. Lengths in units: it is 16 long, from the tip at x = -8 to the rubber at x = 8.
import * as THREE from "three";
import { material, put } from "./stage.js";

const CORE = 0.135;
const SHAPE = `
const float CORE = ${CORE};
float hexR(float a){ float s = mod(a + .5236, 1.0472) - .5236; float h = .392 / cos(s); float k = 52.; return -log(exp(-k * h) + exp(-k * .436)) / k; }
float coneR(float x){ return (x + 8.) * .206; }
vec3 hexN(float a){ float e = .012, r = hexR(a), d = (hexR(a + e) - hexR(a - e)) / (2. * e); vec2 n = normalize(vec2(cos(a), sin(a)) * r + vec2(sin(a), -cos(a)) * d); return vec3(0., n.x, n.y); }
vec3 coneN(float a){ return normalize(vec3(-.206, cos(a), sin(a))); }
// Incense cedar: long fibres, darker rings, and the fine marks of the blade on the cone.
vec3 cedar(vec3 p){ float a = p.y * 7. + fbm(vec2(p.x * .22, p.z * 5.)) * 2.4 + p.z * 2.; float ring = .5 + .5 * sin(a * 4.2 + vary(vec2(p.x * .5, p.y * 9.)) * 1.6);
  float fibre = vary(vec2(p.x * 1.6, p.y * 46. + p.z * 31.)) * .6 + vary(vec2(p.x * 5.5, p.z * 120. + p.y * 77.)) * .4;
  vec3 c = mix(vec3(.70,.385,.205), vec3(.46,.205,.098), ring * .55); return c * (.72 + .50 * fibre); }`;
const hexR = (a) => {
  const s = ((((a + 0.5236) % 1.0472) + 1.0472) % 1.0472) - 0.5236;
  return -Math.log(Math.exp((-52 * 0.392) / Math.cos(s)) + Math.exp(-52 * 0.436)) / 52;
};
const coneR = (x) => (x + 8) * 0.206;

/** A surface from rows of points. */
function weave(rows, tags) {
  const wide = rows[0].length;
  const [at, tag, index] = [[], [], []];
  rows.forEach((row, j) => row.forEach((point, i) => (at.push(...point), tag.push(tags ? tags[i] : 0), j && i && index.push((j - 1) * wide + i - 1, (j - 1) * wide + i, j * wide + i - 1, j * wide + i - 1, (j - 1) * wide + i, j * wide + i))));
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  geometry.setAttribute("tag", new THREE.Float32BufferAttribute(tag, 1));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}
const steps = (from, to, count) => Array.from({ length: count + 1 }, (_, i) => from + ((to - from) * i) / count);
function lathe(points, around = 96) {
  return weave(points.map(([x, r]) => steps(0, Math.PI * 2, around).map((a) => [x, Math.cos(a) * r, Math.sin(a) * r])));
}

// The writing on the lacquer, pressed into it with foil.
export const print = Object.assign(document.createElement("canvas"), { width: 1536, height: 96 });
const foil = new THREE.CanvasTexture(print);
foil.anisotropy = 8;
export function printOn() {
  const c = print.getContext("2d");
  c.fillStyle = "#000";
  c.fillRect(0, 0, 1536, 96);
  c.fillStyle = "#fff";
  c.textBaseline = "middle";
  c.font = "560 62px Fraunces, serif";
  c.letterSpacing = "9px";
  c.fillText("BITSPERITY", 120, 52);
  c.font = "italic 420 52px Fraunces, serif";
  c.letterSpacing = "2px";
  c.fillText("fine cedar", 690, 50);
  c.font = "620 66px Fraunces, serif";
  c.letterSpacing = "6px";
  c.fillText("HB", 1330, 52);
  c.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 ? 7 : 34;
    c.lineTo(56 + Math.sin((i * Math.PI) / 4) * r, 48 - Math.cos((i * Math.PI) / 4) * r);
  }
  c.fill();
  foil.needsUpdate = true;
}

const part = (geometry, skin, extra = {}) => {
  const pose = { value: new THREE.Matrix4() };
  const mesh = put(geometry, material({
    side: THREE.DoubleSide,
    uniforms: { pose, foil: { value: foil }, ...extra.uniforms },
    head: `uniform mat4 pose; uniform sampler2D foil; varying float tag_; ${SHAPE}`,
    bone: "attribute float tag;",
    place: "tag_ = tag; at = (pose * vec4(position, 1.)).xyz; n = normalize(mat3(pose) * normal);",
    skin: `vec3 N = normalize(on_); float a = atan(o_.z, o_.y); ${skin} s.n = normalize(mat3(pose) * N); if (dot(s.n, eye - p_) < 0.) s.n = -s.n;`,
    ...extra.options,
  }));
  return { mesh, pose, at: new THREE.Vector3(), turn: new THREE.Quaternion(), size: 1 };
};

const around = steps(0, Math.PI * 2, 144);
const lacquerSkin = `
  if (coneR(o_.x) < hexR(a) * .9995) discard;
  N = hexN(a); float inside = gl_FrontFacing ? 0. : 1.;
  s.color = vec3(.90, .425, .012); s.rough = .30; s.coat = 1.; s.thin = vec3(.55, .22, .0);
  N = normalize(N + (vec3(vary3(o_ * vec3(2.2, 9., 9.)), vary3(o_ * vec3(2.2, 9., 9.) + 9.), vary3(o_ * vec3(2.2, 9., 9.) + 17.)) - .5) * .022);
  s.color *= .97 + .06 * vary(vec2(o_.x * 3., a * 4.));
  // Where the blade went through, the lacquer has a thin edge.
  float edge = coneR(o_.x) - hexR(a); s.color = mix(vec3(.62,.24,.01), s.color, smoothstep(0., .008, edge));
  if (o_.x > 4.75 && o_.x < 5.02) { s.color = vec3(.035,.05,.045); }
  // Two small scratches of a life in a drawer.
  s.color *= 1. - .10 * smoothstep(.006, .0, abs(o_.x - 2.1 - a * .4)) * step(.4, vary(vec2(a * 9., 1.)));
  float side = floor((a + .5236) / 1.0472);
  if (side == 0. && inside < .5) { vec2 u = vec2((o_.x + 2.6) / 6.6, 1. - (.5 + o_.z / .4125)); if (u.x > 0. && u.x < 1. && abs(u.y - .5) < .5) { float f = texture2D(foil, u).r; float f2 = texture2D(foil, u + vec2(0., .05)).r; s.color = mix(s.color, vec3(.030,.070,.055), f); s.metal = f * .55; s.rough = mix(s.rough, .22, f); N = normalize(N + vec3(0., 0., (f2 - f) * .6)); } }
  if (inside > .5) { s.color = vec3(.78,.33,.02); s.coat = .1; s.rough = .6; N = -N; }`;
const lacquer = part(weave([...steps(-6.25, -5.2, 60), ...steps(-5.15, 5.62, 30)].map((x) => around.map((a) => [x, Math.cos(a) * hexR(a), Math.sin(a) * hexR(a)]))), lacquerSkin);

const woodSkin = `
  float cut = coneR(o_.x) < hexR(a) * .975 ? 1. : 0.;
  if (tag_ < .5) { N = cut > .5 ? coneN(a) : hexN(a); }
  s.color = cedar(o_); s.rough = .74; s.thin = vec3(.10,.03,.01);
  if (tag_ < .5 && cut > .5) { float m = vary(vec2(o_.x * 26. + a * 1.2, a * 3.)); N = normalize(N + vec3((m - .5) * .16, 0., 0.)); s.color *= 1.10 + .14 * m; s.color = mix(s.color, s.color * vec3(.45,.43,.42), smoothstep(.24, .15, length(o_.yz)) * .55); }
  if (tag_ > 1.5) { s.color *= .50; s.color = mix(s.color, vec3(.05), .35 * vary(vec2(o_.x * 9., a * 5.))); s.ao = .6; }
  if (tag_ > .5 && tag_ < 1.5) { s.color *= 1.05; }`;
function halfOfWood(sign) {
  // Around the half: the outside from edge to edge, then the flat face with the groove for the core.
  const outer = steps(-Math.PI / 2, Math.PI / 2, 72);
  const groove = steps(Math.PI / 2, -Math.PI / 2, 18);
  const rows = [...steps(-7.335, -5.2, 64), ...steps(-5.1, 5.6, 24)].map((x) => {
    const r = (a) => Math.max(CORE + 0.001, Math.min(hexR(a) * 0.975, coneR(x)));
    const row = outer.map((a) => [x, Math.cos(a) * r(a) * sign, Math.sin(a) * r(a)]);
    row.push([x, 0, r(Math.PI / 2)], [x, 0, CORE + 0.0005], ...groove.map((a) => [x, Math.cos(a) * CORE * sign, Math.sin(a) * CORE]), [x, 0, -CORE - 0.0005], [x, 0, -r(-Math.PI / 2)]);
    return row;
  });
  const wide = outer.length;
  const tags = rows[0].map((_, i) => (i < wide ? 0 : i < wide + 2 || i > wide + 1 + groove.length ? 1 : 2));
  // The two ends.
  const end = rows.at(-1).map(([x, y, z], i, all) => (i < wide ? [x, 0, Math.max(-CORE, Math.min(CORE, z))] : all[i]));
  return part(weave([...rows, end], tags), woodSkin);
}
const [woodA, woodB] = [halfOfWood(1), halfOfWood(-1)];

const core = part(lathe([[-8, 0.0], [-7.985, 0.012], [-7.95, 0.017], [-7.345, CORE], [-7.3, CORE], [5.4, CORE], [5.42, CORE - 0.01], [5.42, 0]]), `
  s.color = vec3(.052,.052,.058) * (.8 + .5 * vary(vec2(o_.x * 3., a * 16.))); s.rough = .36; s.metal = .5;
  N = normalize(N + vec3(0., 1., 1.) * (vary(vec2(o_.x * 2., a * 26.)) - .5) * .12);
  if (o_.x < -7.34) { s.rough = .27; N = normalize(N + (vary3(o_ * 60.) - .5) * .16); s.color *= 1.25; }`);

const rib = (from, count) => Array.from({ length: count }, (_, i) => [[from + i * 0.13, 0.452], [from + i * 0.13 + 0.03, 0.428], [from + i * 0.13 + 0.065, 0.424], [from + i * 0.13 + 0.1, 0.43]]).flat();
const ferrule = part(lathe([[5.36, 0.425], [5.36, 0.446], [5.39, 0.456], [5.62, 0.456], ...rib(5.66, 3), [6.07, 0.456], [6.3, 0.456], ...rib(6.36, 3), [6.77, 0.456], [6.93, 0.454], [6.96, 0.447], [6.96, 0.43], [5.36, 0.42]], 128), `
  float in_ = length(o_.yz) < .4275 && (o_.x < 5.4 || o_.x > 6.94) ? 1. : 0.;
  s.color = vec3(.86,.61,.285); s.metal = 1.; s.rough = .20 + .10 * vary(vec2(o_.x * 60., a * 2.)); s.ao = mix(1., .5, in_);
  // The press leaves small notches, so that nothing turns.
  float notch = 0.; for (int i = 0; i < 2; i++) { float x = i == 0 ? 6.185 : 5.50; vec2 q = vec2((o_.x - x) * 9., (mod(a * 1.9099 + .5, 1.) - .5) * 5.5); notch += exp(-dot(q, q) * 1.3); if (i == 1) notch *= 0.; }
  N = normalize(N + vec3(0., -sin(a), cos(a)) * (mod(a * 1.9099 + .5, 1.) - .5) * notch * 3.); s.ao *= 1. - .45 * notch;
  N = normalize(N + vec3((vary(vec2(o_.x * 90., a * 3.)) - .5) * .09, 0., 0.));`);

const rubber = part(lathe([[6.2, 0], [6.2, 0.40], [7.62, 0.408], ...steps(0, Math.PI / 2, 12).map((a) => [7.70 + Math.sin(a) * 0.17, 0.238 + Math.cos(a) * 0.17]), [7.88, 0.12], [7.885, 0]]), `
  s.color = vec3(.78,.245,.215) * (.90 + .16 * vary3(o_ * 14.)); s.rough = .86; s.thin = vec3(.20,.03,.02);
  N = normalize(N + (vec3(vary3(o_ * 30.), vary3(o_ * 30. + 5.), vary3(o_ * 30. + 11.)) - .5) * .12);
  // It has been used before, a little.
  float used = smoothstep(7.62, 7.84, o_.x + o_.y * .25 + (vary3(o_ * 6.) - .5) * .25); s.color = mix(s.color, vec3(.30,.17,.16), used * .42);
  if (o_.x < 6.98) s.ao = .55;`);

export const parts = { lacquer, woodA, woodB, core, ferrule, rubber };
const size = new THREE.Vector3();
/** Puts a part where its `at`, `turn` and `size` say. */
export const pose = (one) => one.pose.value.compose(one.at, one.turn, size.setScalar(one.size));
