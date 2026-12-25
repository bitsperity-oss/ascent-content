// The table in the snow: a drawer with a hundred euros, the loaves they buy, and the one who brings new money.
import { clamp, mix, smooth, smoother } from "../../../shared/together/film.js";
import { palmAt, snowAt } from "./hand.js";
import { crowd } from "./people.js";
import { scene, solid, THREE } from "./stage.js";
import { air, blocks, drops } from "./things.js";

const [X, Z] = [-26, 14];
/** The middle of the front edge, on top. Everything here is counted from this place. */
export const T = new THREE.Vector3(X, snowAt(X, Z) + 2.9, Z);
export const onTable = (x, y, z) => new THREE.Vector3(x, y, z).add(T);

const WOOD = `attribute vec3 facing; attribute vec4 i_at, i_size; uniform vec3 slide; varying vec3 p, n, own; varying vec4 what;
void main(){ own = position; what = i_size; p = position * i_size.xyz + i_at.xyz + slide; n = normalize(facing / i_size.xyz); what.w += i_at.w * 2.; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`;
const wood = (list, uniforms = {}, geometry = new THREE.BoxGeometry(1, 1, 1)) => {
  const many = new THREE.InstancedBufferGeometry();
  many.setIndex(geometry.index);
  many.setAttribute("position", geometry.attributes.position);
  many.setAttribute("facing", geometry.attributes.normal);
  many.setAttribute("i_at", new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(([x, y, z, , , , kind = 0]) => [x + T.x, y + T.y, z + T.z, kind])), 4));
  many.setAttribute("i_size", new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(([, , , w, h, d], i) => [w, h, d, (i * 0.381966) % 1])), 4));
  const mesh = new THREE.Mesh(many, solid(WOOD, `
varying vec3 p, n, own; varying vec4 what; uniform float left, isGrid;
void main(){
  float isRound = step(1.5, what.w), id = mod(what.w, 2.);
  vec3 m = normalize(n), a = abs(own), q = (.5 - a) * what.xyz, s = what.xyz;
  // Worn, round edges.
  if (isRound < .5) {
    vec3 e = smoothstep(vec3(.075), vec3(0.), q) * sign(own);
    m = normalize(m + e * (1. - abs(n)) * .85);
  }
  vec3 l = own * s;
  vec2 u = s.x > max(s.y, s.z) ? vec2(l.x, l.z + l.y * .8) : s.z > s.y ? vec2(l.z, l.x + l.y * .8) : vec2(l.y, l.x + l.z * .8);
  float warp = texture2D(noise, u * vec2(.035, .10) + id * 7.).r;
  float ring = texture2D(noise, vec2(u.x * .022 + id * 3., u.y * .55 + warp * .32)).a;
  float fine = texture2D(noise, vec2(u.x * .16 + id, u.y * 2.6)).b;
  vec3 col = mix(vec3(.155, .080, .040), vec3(.43, .265, .145), clamp(ring * .85 + fine * .35 - .1 + (id - .5) * .22, 0., 1.));
  col *= mix(.72, 1., smoothstep(.0, .05, min(max(min(q.x, q.y), min(max(q.x, q.y), q.z)), 1.)));
  float flour = 0.;
  if (isGrid > .5 && n.y > .5) {
    vec2 g = (p.xz - vec2(${T.x.toFixed(2)}, ${T.z.toFixed(2)}) - vec2(-3.7, -6.2)) / vec2(.74, .5);
    vec2 c = floor(g);
    if (c.x >= 0. && c.x < 10. && c.y >= 0. && c.y < 10.) {
      float which = c.x * 10. + c.y;
      vec2 o = (fract(g) - .5) * vec2(.74, .5) / vec2(.29, .19);
      float r = length(o) + (texture2D(noise, p.xz * .45).b - .5) * .35;
      flour = (smoothstep(1.12, .92, r) * .32 + exp(-pow((r - 1.) / .10, 2.)) * .42) * smoothstep(left - .6, left + .9, which + .5) * (.6 + .8 * fine);
    }
    flour += smoothstep(.62, .85, texture2D(noise, p.xz * .10).r) * .18 * fine;
  }
  col = mix(col, vec3(.95, .93, .89), clamp(flour, 0., .85));
  float sh = sunAt(p, normalize(n)), c = max(dot(m, sun), 0.);
  vec3 v = normalize(eye - p), h = normalize(sun + v);
  vec3 lit = col * (sunIs * sh * c * 1.15 + skyOn(m) * .95) + col * vec3(.10, .06, .03) * (1. - sh);
  lit += (sunIs * sh * pow(max(dot(m, h), 0.), 40.) * .16 + skyLow * edgeOn(dot(m, v)) * .16) * (1. - flour);
  gl_FragColor = vec4(mist(lit, p), 1.);
}`, { slide: { value: new THREE.Vector3() }, left: table.left, isGrid: { value: 0 }, ...uniforms }));
  mesh.frustumCulled = false;
  scene.add(mesh);
  return mesh;
};

export const table = { left: { value: 100 }, slide: { value: new THREE.Vector3() }, open: 0, isThere: false, isGrid: { value: 1 } };

// ---------------------------------------------------------------- the loaves
const MOST = 100;
const loafShape = (() => {
  const g = new THREE.SphereGeometry(1, 34, 18);
  const [at, facing] = [g.attributes.position, g.attributes.normal];
  for (let i = 0; i < at.count; i++) {
    let [x, y, z] = [at.getX(i), at.getY(i), at.getZ(i)];
    // Flat below, a little square, and swollen where it was cut.
    const box = 1 / Math.max(0.78, (Math.abs(x) ** 2.7 + Math.abs(z) ** 2.7) ** (1 / 2.7));
    y = y < 0 ? y * 0.28 : y;
    at.setXYZ(i, x * mix(1, box, 0.7), y, z * mix(1, box, 0.7));
    facing.setXYZ(i, x, y < 0 ? y * 3.2 : y, z);
  }
  return g;
})();
const loaves = new THREE.InstancedBufferGeometry();
loaves.setIndex(loafShape.index);
loaves.setAttribute("position", loafShape.attributes.position);
loaves.setAttribute("facing", loafShape.attributes.normal);
const [loafAt, loafIs] = [0, 1].map(() => new THREE.InstancedBufferAttribute(new Float32Array(MOST * 4), 4).setUsage(THREE.DynamicDrawUsage));
loaves.setAttribute("i_at", loafAt);
loaves.setAttribute("i_is", loafIs);
const LOAF = `attribute vec3 facing; attribute vec4 i_at, i_is; varying vec3 p, n, own; varying vec4 is;
float cutAt(vec3 q){ float s = q.x * 2.15 + q.z * .5; float k = abs(fract(s) - .5); return smoothstep(.17, .02, .5 - k) * smoothstep(.98, .62, abs(q.z)) * smoothstep(1., .72, abs(q.x)); }
void main(){
  own = position; is = i_is; vec3 v = position;
  v.y *= 1. - .10 * cutAt(position) + .05 * sin(i_is.x * 40.);
  v.x = min(v.x, i_is.z);
  float c = cos(i_is.x), s = sin(i_is.x);
  v *= vec3(.31, .27, .20) * i_at.w; vec3 m = normalize(facing / vec3(.31, .27, .20));
  p = vec3(v.x * c + v.z * s, v.y, -v.x * s + v.z * c) + i_at.xyz; n = vec3(m.x * c + m.z * s, m.y, -m.x * s + m.z * c);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`;
const GONE = `if (is.y > 0.) { vec3 c_ = floor(own * 15.); float g = hash(c_.xy + c_.z * 7.3 + is.x) * .55 + (1. - own.y) * .3 + .08 - is.y * 1.15; if (g < 0.) discard; }`;
const bread = new THREE.Mesh(loaves, solid(LOAF, `
varying vec3 p, n, own; varying vec4 is;
void main(){
  ${GONE}
  bool isCut = own.x > is.z;
  vec3 m = normalize(n), v = normalize(eye - p);
  float id = is.x * 9.;
  float s_ = own.x * 2.15 + own.z * .5, k = .5 - abs(fract(s_) - .5);
  float in_ = smoothstep(.98, .62, abs(own.z)) * smoothstep(1., .72, abs(own.x)) * step(0., own.y);
  float g = texture2D(noise, own.xz * .33 + id).b, f = texture2D(noise, own.xz * 1.1 + id).a;
  float open = smoothstep(.20 + (g - .5) * .10, .09, k) * in_;
  float lip = smoothstep(.05, .0, abs(k - .20)) * in_;
  vec3 crust = mix(vec3(.33, .115, .028), vec3(.66, .32, .085), smoothstep(.2, .8, g * .7 + f * .4 + (1. - own.y) * .22));
  crust = mix(crust, vec3(.17, .055, .015), lip * .75);
  vec3 col = mix(crust, vec3(.84, .61, .34) * (.78 + .3 * f), open);
  float flour = smoothstep(.50, .78, texture2D(noise, own.xz * .6 + id * 2.).b * .6 + f * .45) * smoothstep(.1, .8, own.y) * (1. - open * .7);
  col = mix(col, vec3(.95, .90, .82), flour * .5);
  m = normalize(m + vec3(f - .5, 0., g - .5) * .30);
  if (isCut) {
    float a = is.x; m = normalize(vec3(cos(a), .08, -sin(a)));
    float holes = texture2D(noise, own.zy * .55 + id).a;
    float edge = max(abs(own.z) * 1.02, abs(own.y) * 1.02); edge = length(vec2(own.z, max(own.y, 0.)));
    col = mix(vec3(.96, .87, .70) * (.72 + .36 * smoothstep(.25, .6, holes)), vec3(.55, .28, .10), smoothstep(.80, .92, edge / sqrt(max(1. - is.z * is.z, .1))));
  }
  float s = sunAt(p, normalize(n)), c = max((dot(m, sun) + .16) / 1.16, 0.);
  float ao = smoothstep(-.30, .30, own.y) * .55 + .45;
  vec3 lit = col * (sunIs * c * s * 1.28 + skyOn(m) * ao * .95) + col * vec3(.13, .055, .02) * (1. - s);
  vec3 h = normalize(sun + v); lit += sunIs * s * pow(max(dot(m, h), 0.), 24.) * .10 * (1. - flour);
  lit = mix(lit, vec3(1.5, 1.35, 1.1), smoothstep(0., .5, is.y) * .55);
  gl_FragColor = vec4(mist(lit, p), 1.);
}`, {}, { cut: `float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); } varying vec3 own; varying vec4 is; void main(){ ${GONE} gl_FragColor = vec4(1.); }` }));
bread.frustumCulled = false;
scene.add(bread);
let baked = 0;
/** One loaf. `whole`: how much of it is there, `gone`: from 0 to 1 it falls apart into light. */
function loaf(x, y, z, size = 1, turn = 0, gone = 0, whole = 1) {
  if (gone >= 1 || size < 0.01 || baked >= MOST) return;
  loafAt.array.set([x + T.x, y + T.y + 0.27 * 0.28 * size - 0.01, z + T.z, size], baked * 4);
  loafIs.array.set([turn, gone, whole >= 1 ? 2 : whole * 2 - 1, 0], baked++ * 4);
}

// ---------------------------------------------------------------- the notes
/** What is on them, drawn: 50, 20, 20 and 10. */
const paper = (() => {
  const c = Object.assign(document.createElement("canvas"), { width: 1024, height: 1024 });
  const g = c.getContext("2d");
  const print = (value, row, [pale, tone, deep], arch) => {
    g.save();
    g.translate(0, row * 256);
    g.beginPath();
    g.rect(0, 0, 512, 256);
    g.clip();
    const wash = g.createLinearGradient(0, 0, 512, 0);
    wash.addColorStop(0, pale);
    wash.addColorStop(0.55, tone);
    wash.addColorStop(1, pale);
    g.fillStyle = wash;
    g.fillRect(0, 0, 512, 256);
    // Fine waves, as on every note.
    g.lineWidth = 1.1;
    g.strokeStyle = deep;
    g.globalAlpha = 0.28;
    for (let i = 0; i < 30; i++) {
      g.beginPath();
      for (let x = 0; x <= 512; x += 8) g.lineTo(x, i * 9 + Math.sin(x * 0.018 + i * 0.32) * 13 + Math.sin(x * 0.05 - i * 0.2) * 4);
      g.stroke();
    }
    g.globalAlpha = 0.75;
    g.fillStyle = deep;
    // A gate, for all who come through.
    g.beginPath();
    g.rect(262, 60, 150, 160);
    g.moveTo(292, 220);
    g.lineTo(292, 140);
    if (arch) g.arc(337, 140, 45, Math.PI, 0);
    else g.lineTo(337, 84), g.lineTo(382, 140);
    g.lineTo(382, 220);
    g.fill("evenodd");
    g.fillRect(246, 220, 182, 12);
    g.fillRect(250, 46, 174, 10);
    g.globalAlpha = 1;
    g.font = "600 104px Fraunces, Georgia, serif";
    g.textBaseline = "middle";
    g.fillText(value, 30, 92);
    g.font = "600 46px Fraunces, Georgia, serif";
    g.textAlign = "right";
    g.fillText(value, 492, 218);
    g.textAlign = "left";
    g.font = "600 40px Fraunces, Georgia, serif";
    g.fillText("EURO", 32, 204);
    g.globalAlpha = 0.8;
    g.fillStyle = "#e8e3d2";
    g.fillRect(446, 0, 26, 190);
    g.restore();
  };
  print("50", 0, ["#f3d2a2", "#e59a4c", "#8a4310"], true);
  print("20", 1, ["#c3d9ea", "#6e9fc9", "#1f4470"], false);
  print("10", 2, ["#f0c4bb", "#d5796c", "#7c241d"], true);
  const texture = new THREE.CanvasTexture(c);
  texture.anisotropy = 8;
  return texture;
})();
const [COLS, ROWS] = [22, 12];
const sheets = [[-0.62, 0.10, 0.20, 0], [-0.12, -0.06, -0.10, 1], [0.34, 0.12, 0.12, 1], [0.70, -0.08, -0.24, 2]];
const noteShape = new THREE.BufferGeometry();
{
  const many = sheets.length * (COLS + 1) * (ROWS + 1);
  noteShape.setAttribute("position", new THREE.BufferAttribute(new Float32Array(many * 3), 3).setUsage(THREE.DynamicDrawUsage));
  const on = [];
  const index = [];
  sheets.forEach(([, , , kind], s) => {
    const from = s * (COLS + 1) * (ROWS + 1);
    for (let j = 0; j <= ROWS; j++) for (let i = 0; i <= COLS; i++) {
      on.push((i / COLS) * 0.5, 1 - (kind + 0.004 + (j / ROWS) * 0.992) * 0.25);
      const a = from + j * (COLS + 1) + i;
      if (i < COLS && j < ROWS) index.push(a, a + COLS + 1, a + 1, a + 1, a + COLS + 1, a + COLS + 2);
    }
  });
  noteShape.setAttribute("on", new THREE.Float32BufferAttribute(on, 2));
  noteShape.setIndex(index);
}
const money = new THREE.Mesh(noteShape, solid(
  "attribute vec2 on; varying vec2 at; varying vec3 p; void main(){ at = on; p = position; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",
  `uniform sampler2D paper; varying vec2 at; varying vec3 p;
void main(){
  vec3 m = normalize(cross(dFdx(p), dFdy(p))); if (m.y < 0.) m = -m;
  vec3 col = texture2D(paper, at).rgb; col = col * col * .98;
  float s = sunAt(p, m), c = max((dot(m, sun) + .2) / 1.2, 0.);
  gl_FragColor = vec4(mist(col * (sunIs * s * c * 1.2 + skyOn(m) * 1.0) + col * vec3(.08, .05, .03) * (1. - s), p), 1.);
}`, { paper: { value: paper } }, { side: THREE.DoubleSide }));
money.frustumCulled = false;
scene.add(money);
/** The notes: where they are, how high they still float, and how large they are. */
export const notes = { at: new THREE.Vector3(), up: 0, size: 0, isInHand: false };
function layNotes(time) {
  money.visible = notes.size > 0.01;
  if (!money.visible) return;
  const at = noteShape.attributes.position.array;
  let k = 0;
  sheets.forEach(([dx, dz, yaw], s) => {
    const late = clamp(notes.up * 1.6 - (3 - s) * 0.2);
    const flutter = late * 0.10;
    const turn = yaw + late * Math.sin(time * 0.9 + s * 2) * 0.35;
    const [c, n] = [Math.cos(turn), Math.sin(turn)];
    const [cx, cz] = [notes.at.x + dx * notes.size + Math.sin(time * 1.2 + s) * late * 0.25, notes.at.z + dz * notes.size];
    for (let j = 0; j <= ROWS; j++) for (let i = 0; i <= COLS; i++) {
      const [u, w] = [((i / COLS) * 2 - 1) * 0.80 * notes.size, ((j / ROWS) * 2 - 1) * 0.43 * notes.size];
      const x = cx + u * c + w * n;
      const z = cz - u * n + w * c;
      const low = notes.isInHand ? palmAt(x, z) + 0.012 : notes.at.y;
      const curl = 0.05 * notes.size * (u * u * (0.8 + s * 0.2) + 0.25 * Math.sin(u * 2.4 + s * 2));
      at[k++] = x;
      at[k++] = low + (s + 1) * 0.045 + Math.max(0, curl) + late * 2.6 + Math.sin(u * 3 + time * 3 + s) * flutter;
      at[k++] = z;
    }
  });
  noteShape.attributes.position.needsUpdate = true;
}

// ---------------------------------------------------------------- how fast prices rise, on a post
/** Where a percent stands on the post. */
export const markAt = (percent) => 1.02 + percent * 0.56;
const POST = [0, -2.4];
export const gauge = { is: { value: 0 }, level: { value: 0 }, margin: { value: 0 } };
let post;
let stream;
function buildGauge() {
  const board = new THREE.BoxGeometry(1.5, 3.15, 0.16);
  board.setAttribute("facing", board.attributes.normal);
  board.translate(POST[0] + T.x, 1.575 + T.y, POST[1] + T.z);
  post = new THREE.Mesh(board, solid(
    "attribute vec3 facing; varying vec3 p, n; void main(){ p = position; n = facing; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",
    `varying vec3 p, n; uniform float margin;
void main(){
  vec2 u = p.xy - vec2(${(POST[0] + T.x).toFixed(3)}, ${T.y.toFixed(3)});
  float g = texture2D(noise, vec2(u.x * .5, u.y * .025)).a, f = texture2D(noise, vec2(u.x * 2.6, u.y * .15)).b;
  vec3 col = mix(vec3(.70, .60, .47), vec3(.90, .83, .71), g * .6 + f * .4);
  float at = (u.y - 1.02) / .56;
  if (n.z > .5) {
    float isIn = step(at, 0.);
    col = mix(col, vec3(.36, .52, .62) * (.8 + .3 * f), isIn * .75 * step(-1.7, at));
    col = mix(col, vec3(.98, .72, .28) * (.85 + .3 * f), margin * step(0., at) * step(at, 2.) * .85);
    float nearest = floor(at + .5), line = smoothstep(.040, .022, abs(at - nearest)) * step(-1.5, at) * step(at, 3.4);
    float isBig = step(abs(nearest), .1) + step(abs(nearest - 2.), .1);
    float small = smoothstep(.030, .012, abs(fract(at * 2.) - .5) * .5) * step(-1.5, at) * step(at, 5.);
    float reach = mix(.42, .75, isBig);
    col = mix(col, vec3(.06, .08, .09), line * step(.24, abs(u.x)) * step(abs(u.x), reach));
  }
  vec3 m = normalize(n + (vec3(f, g, 0.) - .5) * .12);
  float s = sunAt(p, n), c = max(dot(m, sun), 0.);
  gl_FragColor = vec4(mist(col * (sunIs * s * c * 1.15 + skyOn(m) * 1.05), p), 1.);
}`, gauge));
  const tube = new THREE.CylinderGeometry(0.17, 0.17, 1, 28, 1).translate(0, 0.5, 0);
  tube.setAttribute("facing", tube.attributes.normal);
  stream = new THREE.Mesh(tube, solid(
    `attribute vec3 facing; varying vec3 p, n; varying float high; uniform float level; void main(){ p = position * vec3(1., level, 1.) + vec3(${(POST[0] + T.x).toFixed(3)}, ${T.y.toFixed(3)}, ${(POST[1] + T.z + 0.2).toFixed(3)}); high = position.y; n = facing; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    `varying vec3 p, n; varying float high; uniform float level;
void main(){
  vec3 m = normalize(n), v = normalize(eye - p); float c = max(dot(m, v), 0.);
  float cloud = texture2D(noise, p.xy * vec2(.3, .12) + vec2(0., -time * .05)).b;
  vec3 col = mix(vec3(.02, .17, .27), vec3(.16, .58, .74), c * .75 + cloud * .35);
  col += vec3(.55, .75, .8) * smoothstep(.86, .97, dot(m, normalize(vec3(-.45, .15, .9)))) * .9;
  col = mix(col, skyAt(reflect(-v, m)), .05 + .8 * edgeOn(c));
  float top = smoothstep(.5, 1., n.y);
  col = mix(col, vec3(.75, .93, .98), max(top, smoothstep(.05, .0, (1. - high) * level) * .8));
  gl_FragColor = vec4(mist(col, p), 1.);
}`, gauge));
  for (const one of [post, stream]) (one.frustumCulled = false), scene.add(one);
}

// ---------------------------------------------------------------- the house of the people at the hand
export const HOUSE = [5.0, -2.7, -0.42];
export const house = { value: 0 };
function buildHouse() {
  const [x, z, yaw] = HOUSE;
  const spin = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  const y = snowAt(x, z) - 0.05;
  const list = [];
  const put = (dx, dy, dz, size, kind, from, tilt) => {
    const at = new THREE.Vector3(dx, dy, dz).applyQuaternion(spin);
    const turn = tilt ? spin.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), tilt)) : spin;
    list.push({ at: [x + at.x, y + at.y, z + at.z], size, turn, kind, from });
  };
  const [W, D, H] = [1.9, 1.5, 1.05];
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) put(-W / 2 + (i + 0.5) * (W / 5), 0.08, (s * D) / 2, [W / 5 - 0.015, 0.24, 0.17], 0, i * 0.01);
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) put((s * W) / 2, 0.08, -D / 2 + (i + 0.5) * (D / 4), [0.17, 0.24, D / 4 - 0.015], 0, 0.04 + i * 0.01);
  for (const sx of [-1, 1]) for (const sz of [-1, 0, 1]) put((sx * W) / 2, 0.2 + H / 2, (sz * D) / 2, [0.10, H, 0.10], 1, 0.12 + (sz + 1) * 0.02);
  for (const sx of [-0.2, 0.2]) put(sx, 0.2 + 0.39, D / 2, [0.07, 0.78, 0.09], 1, 0.2);
  put(0, 0.98, D / 2, [0.47, 0.07, 0.09], 1, 0.22);
  // The walls, board by board. With half of the money they stop here.
  for (let k = 0; k < 7; k++) {
    const h = 0.27 + k * 0.145;
    const from = 0.27 + k * 0.045;
    put(0, h, -D / 2, [W, 0.135, 0.05], 1, from);
    for (const s of [-1, 1]) put((s * W) / 2, h, 0, [0.05, 0.135, D], 1, from + 0.01);
    for (const s of [-1, 1]) if (h < 0.95) put(s * (W / 4 + 0.1), h, D / 2, [W / 2 - 0.2, 0.135, 0.05], 1, from + 0.02);
    else put(s * (W / 4 + 0.1), h, D / 2, [W / 2 - 0.2, 0.135, 0.05], 1, from + 0.02);
  }
  const slope = 0.72;
  const long = W / 2 / Math.cos(slope) + 0.22;
  const rise = Math.tan(slope) * (W / 2);
  for (const dz of [-1, -0.5, 0, 0.5, 1]) for (const s of [-1, 1]) put((s * W) / 4 + s * 0.06, 1.24 + rise / 2 - 0.05, (dz * D) / 2, [long, 0.07, 0.06], 1, 0.62 + (dz + 1) * 0.02, -s * slope);
  for (let k = 0; k < 5; k++) for (const s of [-1, 1]) {
    const e = (k + 0.5) / 5;
    put(s * (W / 2 + 0.17) * (1 - e), 1.24 - 0.13 + (rise + 0.16) * e + 0.04, 0, [long / 5 + 0.03, 0.045, D + 0.34], 1, 0.74 + k * 0.03, -s * slope);
  }
  for (let k = 0; k < 5; k++) for (const dz of [-1, 1]) {
    const w = W * (1 - (k + 0.5) / 5.2);
    put(0, 1.3 + k * 0.155, (dz * D) / 2, [w, 0.145, 0.05], 1, 0.70 + k * 0.02);
  }
  for (let k = 0; k < 4; k++) put(0.52, 1.6 + k * 0.17, -0.3, [0.28, 0.165, 0.28], 0, 0.9 + k * 0.015);
  blocks(list, house);
}

// ---------------------------------------------------------------- the book that comes next
export const BOOK = [1.12, 1.02, 0.1];
export const book = { value: 0 };
let volume;
function buildBook() {
  const [wide, deep] = [0.5, 0.68];
  const swell = (u) => 0.035 + 0.125 * Math.sin(Math.PI * Math.min(1, u) ** 0.55) ** 0.8 * (1 - u * 0.35) + 0.03 * (1 - u);
  const outline = new THREE.Shape();
  outline.moveTo(-wide, 0);
  for (let i = 0; i <= 44; i++) {
    const x = (i / 44) * 2 - 1;
    outline.lineTo(x * wide, swell(Math.abs(x)));
  }
  outline.lineTo(wide, 0);
  const pages = new THREE.ExtrudeGeometry(outline, { depth: deep, bevelEnabled: false, steps: 1 }).translate(0, 0.02, -deep / 2);
  const cover = new THREE.BoxGeometry(wide * 2 + 0.07, 0.03, deep + 0.07).translate(0, 0.008, 0).toNonIndexed();
  const at = [...pages.attributes.position.array, ...cover.attributes.position.array];
  const facing = [...pages.attributes.normal.array, ...cover.attributes.normal.array];
  const shape = new THREE.BufferGeometry();
  shape.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  shape.setAttribute("facing", new THREE.Float32BufferAttribute(facing, 3));
  shape.setAttribute("isCover", new THREE.Float32BufferAttribute(Array.from({ length: at.length / 3 }, (_, i) => (i < pages.attributes.position.count ? 0 : 1)), 1));
  const [x, z, yaw] = BOOK;
  volume = new THREE.Mesh(shape, solid(
    `attribute vec3 facing; attribute float isCover; uniform float come; varying vec3 p, n, own; varying float cover;
void main(){ own = position; cover = isCover; float c = cos(${yaw.toFixed(2)}), s = sin(${yaw.toFixed(2)}); vec3 v = position * mix(.5, 1., come);
  p = vec3(v.x * c + v.z * s, v.y + (1. - come) * 1.1, -v.x * s + v.z * c) + vec3(${x.toFixed(3)}, ${(palmAt(x, z) + 0.045).toFixed(3)}, ${z.toFixed(3)});
  n = vec3(facing.x * c + facing.z * s, facing.y, -facing.x * s + facing.z * c); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    `varying vec3 p, n, own; varying float cover;
void main(){
  vec3 m = normalize(n), col = vec3(.95, .91, .82);
  float x = abs(own.x), row = own.z / .058;
  if (cover > .5) col = vec3(.09, .15, .26);
  else if (n.y > .25) {
    // Who gave what to whom, line by line.
    float r = floor(row), inside = step(abs(own.z), .27), side = own.x < 0. ? 0. : 40.;
    float name = step(.07, x) * step(x, .16 + .10 * hash(vec2(r + side, 3.))), sum = step(.37 - .05 * hash(vec2(r + side, 8.)), x) * step(x, .44);
    float ink = smoothstep(.34, .22, abs(fract(row) - .5)) * inside * max(name, sum) * step(.35, texture2D(noise, own.xz * 2.4).b + .12);
    col = mix(col, vec3(.13, .16, .26), ink * .82);
    col *= mix(.62, 1., smoothstep(.0, .07, x));
  } else col *= .78 + .22 * sin(own.y * 420.);
  float s = sunAt(p, m), c = max(dot(m, sun), 0.);
  gl_FragColor = vec4(mist(col * (sunIs * s * c * 1.2 + skyOn(m)) + col * vec3(.10, .06, .03) * (1. - s), p), 1.);
}`, { come: book }));
  volume.frustumCulled = false;
  scene.add(volume);
}

// ---------------------------------------------------------------- everything together
const parts = [];
export function buildTable() {
  const planks = [];
  for (let i = 0; i < 6; i++) planks.push([0, -0.13, 0.1 - 1.18 * (i + 0.5), 9.6, 0.26, 1.165]);
  parts.push(wood(planks, { isGrid: table.isGrid }));
  const rest = [];
  for (const x of [-4.45, 4.45]) for (const z of [-0.35, -6.6]) rest.push([x, -1.65, z, 0.5, 2.8, 0.5]);
  for (const s of [-1, 1]) rest.push([s * 3.06, -0.78, -0.16, 2.3, 1.02, 0.2]);
  rest.push([0, -1.33, -0.16, 8.4, 0.14, 0.2], [0, -0.78, -6.6, 8.4, 1.02, 0.2], [-4.45, -0.78, -3.4, 0.2, 1.02, 5.8], [4.45, -0.78, -3.4, 0.2, 1.02, 5.8]);
  parts.push(wood(rest));
  const slide = { slide: table.slide };
  parts.push(wood([[0, -0.76, 0, 3.74, 0.9, 0.18], [0, -1.12, -1.75, 3.5, 0.08, 3.4], [-1.74, -0.82, -1.75, 0.09, 0.62, 3.4], [1.74, -0.82, -1.75, 0.09, 0.62, 3.4], [0, -0.82, -3.42, 3.5, 0.62, 0.09]], slide));
  parts.push(wood([[0, -0.74, 0.22, 0.26, 0.26, 0.26, 1], [0, -0.74, 0.12, 0.13, 0.13, 0.2, 1]], slide, new THREE.SphereGeometry(0.62, 24, 16)));
  buildGauge();
  buildHouse();
  buildBook();
}

/** What stands on the table, by a few numbers. */
export const show = {
  /** How many of the hundred are left. */
  hundred: 0,
  /** Coins and loaves side by side: how many there are of each. */
  coins: 0,
  bread: 0,
  /** One coin and what it buys. */
  pair: 0,
  whole: 1,
  /** The one from the bank. */
  bank: 0,
  spray: 0,
  /** Ida and the child who watch. */
  two: 0,
  years: 0,
  /** A loaf that is gone from the count falls apart. */
  step(dt) {
    for (let i = 0; i < 100; i++) going[i] = i < show.hundred ? 0 : Math.min(1, going[i] + dt * 1.1);
  },
};
const going = new Float32Array(100);
export const COINS = (i) => [-3.35 + (i % 4) * 0.80, -2.05 - Math.floor(i / 4) * 0.80];
export const LOAVES = (i) => [0.95 + (i % 4) * 0.88, -2.1 - Math.floor(i / 4) * 0.72];
export const PAIR = [[-0.72, -0.62], [0.62, -0.62]];
export const BANK = {};
/** By the coins, or by the post. */
export const AT_COINS = { x: -4.35, z: -1.35, yaw: 2.55, reach: 1.9, high: 1.9 };
export const AT_POST = { x: -2.55, z: -1.45, yaw: 1.92, reach: 2.25, high: 2.3 };

function drawBank(t) {
  if (show.bank < 0.01) return;
  const { x, z, yaw: way, reach, high } = BANK;
  const yaw = way + Math.sin(t * 0.8) * (gauge.is.value > 0.5 ? 0.02 : 0.24);
  const p = onTable(x, 0, z);
  crowd.add(p.x, p.y, p.z, yaw, { height: 0.86 * smooth(show.bank), tone: 0.55, skin: 0.15, hair: -1, left: 1.35, right: 1.25, stoop: -0.05 });
  const many = Math.round(330 * show.spray);
  for (let i = 0; i < many; i++) {
    const k = (i * 0.61803 + t * (0.85 + ((i * 0.37) % 0.13))) % 1;
    const wide = ((i * 0.7548) % 1) - 0.5;
    const a = yaw + wide * (gauge.is.value > 0.5 ? 0.12 : 0.36) * (0.25 + k);
    const d = 0.3 + k * reach * (1 + (((i * 0.5698) % 1) - 0.5) * 0.35 * k);
    const h = 0.68 + k * high - k * k * (high + 0.66);
    if (h < 0) continue;
    air.add(2, p.x + Math.sin(a) * d, p.y + h, p.z + Math.cos(a) * d, 0.040 + 0.045 * ((i * 0.31) % 1), 0, i);
  }
}
export function drawTable(time) {
  for (const one of parts) one.visible = table.isThere;
  bread.visible = table.isThere;
  volume.visible = book.value > 0.01;
  post.visible = stream.visible = table.isThere && gauge.is.value > 0.5;
  table.slide.value.set(0, 0, 0.02 + 2.55 * smoother(table.open));
  if (!notes.isInHand) notes.at.copy(onTable(0.02, -1.06, table.slide.value.z - 1.22));
  layNotes(time);
  baked = 0;
  if (table.isThere) {
    table.left.value = show.hundred;
    table.isGrid.value = show.hundred > 0 ? 1 : 0;
    // From the last column to the first, so that one can count what is left.
    for (let i = 0; i < 100 && show.hundred > 0; i++) {
      const seed = (i * 0.61803) % 1;
      loaf(-3.7 + 0.74 * (Math.floor(i / 10) + 0.5), 0, -6.2 + 0.5 * ((i % 10) + 0.5), 0.98 + seed * 0.1, (seed - 0.5) * 0.34, going[i]);
    }
    for (let i = 0; i < Math.ceil(show.bread); i++) {
      const [x, z] = LOAVES(i);
      loaf(x, 0, z, 1.3 * smooth(show.bread - i), ((i * 0.618) % 1 - 0.5) * 0.3);
    }
    for (let i = 0; i < Math.ceil(show.coins); i++) {
      const [x, z] = COINS(i);
      const k = clamp(show.coins - i);
      const p = onTable(x, 0.06 + (1 - smooth(k * 1.5)) * 0.5, z);
      drops.add(p.x, p.y, p.z, 0.33 * smooth(k * 1.4), [1, 0.27, 1], 1);
    }
    if (show.pair > 0.01) {
      const p = onTable(PAIR[0][0], 0.09, PAIR[0][1]);
      drops.add(p.x, p.y, p.z, 0.42 * smooth(show.pair), [1, 0.27, 1], 1);
      loaf(PAIR[1][0], 0, PAIR[1][1], 1.65 * smooth(show.pair), -0.8, 0, show.whole);
    }
    if (show.two > 0.01) {
      const years = show.years;
      const age = 7 + years;
      const a = onTable(3.25, 0, -0.55);
      const b = onTable(2.65, 0, -0.4);
      crowd.add(a.x, a.y, a.z, Math.PI + 0.5, { height: 0.86 * show.two, stoop: 0.1 + years * 0.012, grey: 1, skin: 0.1, tone: 0.72, skirt: 1.15, hair: 2, nod: 0.1, dyed: 0.8 });
      crowd.add(b.x, b.y, b.z, Math.PI + 0.25, { height: show.two * mix(0.42, 0.9, clamp((age - 7) / 10) ** 0.8), child: clamp((15 - age) / 11), tone: 0.42, skin: 0.12, scarf: 1, skirt: 0.75, hair: 1, nod: 0.05, dyed: 0.9 });
    }
    drawBank(time);
  }
  loaves.instanceCount = baked;
  loafAt.needsUpdate = loafIs.needsUpdate = true;
}
