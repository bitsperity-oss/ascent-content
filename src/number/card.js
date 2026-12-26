// A profile on somebody's platform. It is locked, and part after part it turns into sand, falls, and becomes the heap.
import * as THREE from "three";
import { clamp, mix, smooth } from "../../shared/together/film.js";
import { dyeOf } from "./crystals.js";
import { front } from "./front.js";
import { randomFrom } from "./heap.js";
import { COUNT, heap, sand, stirred } from "./worlds.js";

const [WIDE, HIGH] = [1000, 1120];
const face = Object.assign(document.createElement("canvas"), { width: WIDE, height: HIGH });
const pen = face.getContext("2d", { willReadFrequently: true });
const texture = new THREE.CanvasTexture(face);
texture.colorSpace = THREE.NoColorSpace;
texture.anisotropy = 8;
export const pictures = new Image();
pictures.crossOrigin = "anonymous"; // the window is locked, so its own files count as foreign
pictures.src = "profile.webp";
await Promise.all([pictures.decode(), document.fonts.load("600 40px Fraunces"), document.fonts.load("400 40px Fraunces")]);

/** What the parts are, from top to bottom. The frame stays the longest: it is the company's. */
const partAt = (y) => (y < 100 ? 4 : y < 285 ? 2 : y < 540 ? 0 : y < 672 ? 1 : y < 912 ? 2 : 3);

function round(x, y, w, h, r) {
  pen.beginPath();
  pen.roundRect(x, y, w, h, r);
}
function picture(x, y, w, h, from, r) {
  pen.save();
  round(x, y, w, h, r);
  pen.clip();
  pen.drawImage(pictures, ...from, x, y, w, h);
  pen.restore();
}
/** state: "" as it is every day, "owned", "locked" */
export function paint(text, state = card.state) {
  card.state = state;
  pen.textAlign = "left";
  pen.textBaseline = "alphabetic";
  const paper = pen.createLinearGradient(0, 0, WIDE * 0.3, HIGH);
  paper.addColorStop(0, "#fbf7ee");
  paper.addColorStop(1, "#e6e1d8");
  pen.fillStyle = paper;
  pen.fillRect(0, 0, WIDE, HIGH);
  pen.drawImage(pictures, 0, 0, 1000, 274, 0, 96, 1000, 274);
  // The bar of the company.
  pen.fillStyle = state === "locked" ? "#a32b1c" : state === "owned" ? "#e6b45a" : "#2a3350";
  pen.fillRect(0, 0, WIDE, 100);
  pen.fillStyle = pen.strokeStyle = state === "owned" ? "#231a08" : "#f4efe4";
  pen.lineWidth = 7;
  for (const [i, x] of [58, 84].entries()) {
    pen.beginPath();
    pen.arc(x, 50, 19, 0, 7);
    if (i) pen.stroke();
    else pen.fill();
  }
  pen.font = "600 44px Fraunces";
  pen.fillText(text[state === "locked" ? "barLocked" : state === "owned" ? "barOwned" : "bar"], 130, 65);
  // Portrait and name.
  pen.fillStyle = "#f6f1e7";
  pen.beginPath();
  pen.arc(165, 400, 128, 0, 7);
  pen.fill();
  picture(50, 285, 230, 230, [0, 280, 240, 240], 115);
  pen.fillStyle = "#1b2233";
  pen.font = "600 80px Fraunces";
  pen.fillText("Nora Lind", 318, 460);
  pen.font = "400 40px Fraunces";
  pen.fillStyle = "#5b6478";
  pen.fillText(text.trade, 320, 516);
  for (let i = 6; i >= 0; i--) {
    pen.fillStyle = "#f6f1e7";
    pen.beginPath();
    pen.arc(100 + i * 74, 606, 53, 0, 7);
    pen.fill();
    picture(53 + i * 74, 559, 94, 94, [250 + i * 100, 290, 96, 96], 47);
  }
  pen.fillStyle = "#1b2233";
  pen.font = "600 42px Fraunces";
  pen.fillText(text.contacts, 632, 620);
  for (let i = 0; i < 3; i++) picture(45 + i * 306, 688, 298, 212, [i * 300, 530, 290, 210], 14);
  pen.font = "400 43px Fraunces";
  text.post.forEach((line, i) => pen.fillText(line, 48, 974 + i * 56));
  pen.fillStyle = "#8a8f9c";
  pen.font = "400 34px Fraunces";
  pen.fillText(text.ago, 48, 1088);
  texture.needsUpdate = true;
}

// ---- when every place of it turns into sand
const [ACROSS, DOWN, LONG] = [50, 56, 12];
const when = new Uint8Array(ACROSS * DOWN).fill(255);
const whenMap = new THREE.DataTexture(when, ACROSS, DOWN, THREE.RedFormat);
whenMap.minFilter = whenMap.magFilter = THREE.LinearFilter;
whenMap.unpackAlignment = 1;
whenMap.needsUpdate = true;
const material = new THREE.ShaderMaterial({
  uniforms: { face: { value: texture }, when: { value: whenMap }, now: { value: -1 }, grey: { value: 0 }, light: { value: 0 } },
  vertexShader: "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
  fragmentShader: `varying vec2 uv_; uniform sampler2D face, when; uniform float now, grey, light;
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main(){
  // Corners like a card.
  vec2 p = abs(uv_ - .5) * vec2(${WIDE}., ${HIGH}.) - vec2(${WIDE / 2 - 34}., ${HIGH / 2 - 34}.);
  if (length(max(p, 0.)) > 34.) discard;
  vec2 cell = floor(uv_ * vec2(240., 269.));
  float left_ = texture(when, vec2(uv_.x, 1. - uv_.y)).r * ${LONG}. + (hash(cell) - .5) * .34 - now;
  if (left_ < 0.) discard;
  vec3 c = pow(texture(face, uv_).rgb, vec3(2.2)) * .68;
  // The light comes from the left, as it does on the sand.
  c *= 1.08 - .30 * uv_.x - .14 * (1. - uv_.y);
  c = mix(c, vec3(dot(c, vec3(.3, .55, .15))) * vec3(.80, .84, .95), grey * (1. - smoothstep(.90, .912, uv_.y)) * .8);
  c += vec3(1., .55, .2) * smoothstep(.22, 0., left_) * .8;
  gl_FragColor = vec4(c * light, 1.);
}`,
});
const plane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
plane.visible = false;
plane.frustumCulled = false;
front.scene.add(plane);

export const card = {
  state: "",
  plane, light: material.uniforms.light, grey: material.uniforms.grey,
  /** Seconds since it is locked. Below zero nothing falls. */
  time: -1,
  /** How much landed in the last step, for the sound. */
  landed: 0,
  isFalling: false,
};
const size = { w: 1, h: 1 };
const [right, up, back, middle] = [0, 0, 0, 0].map(() => new THREE.Vector3());
/** Puts it upright into the picture: `at` its middle in the world, `turn` the turn of the eye, `high` how high it is in grains. */
export function put(at, turn, high) {
  size.h = high;
  size.w = (high * WIDE) / HIGH;
  middle.copy(at);
  plane.position.copy(at);
  plane.quaternion.copy(turn);
  plane.scale.set(size.w, size.h, 1);
  new THREE.Matrix4().makeRotationFromQuaternion(turn).extractBasis(right, up, back);
}

const PULL = 46;
const own = new Float32Array(COUNT * 9); // where on the card, when it is sand, when it falls, how long, how far in front, how it turns
const target = new Float32Array(COUNT * 3);
/** `starts`: at which second each part goes: name, contacts, pictures, words, frame. Gives the second when the last one lies. */
export function crumble(starts) {
  const random = randomFrom(17);
  for (let y = 0; y < DOWN; y++) for (let x = 0; x < ACROSS; x++) {
    const part = partAt(((y + 0.5) / DOWN) * HIGH);
    // Each part goes like a wall of sand: from one side, in lumps.
    const lump = 0.5 + 0.5 * Math.sin(x * 0.5 + y * 0.9) * Math.cos(y * 0.6 - x * 0.23);
    when[y * ACROSS + x] = Math.round((255 * (starts[part] + 0.85 * (x / ACROSS) + 0.4 * lump)) / LONG);
  }
  whenMap.needsUpdate = true;
  const { data } = pen.getImageData(0, 0, WIDE, HIGH);
  const order = [];
  for (let i = 0; i < COUNT; i++) {
    const [u, v] = [(0.5 + i * 0.7548777) % 1, (0.5 + i * 0.5698403) % 1];
    const turns = (when[Math.floor(v * DOWN) * ACROSS + Math.floor(u * ACROSS)] / 255) * LONG;
    own.set([u, v, turns, turns + 0.28 + 0.5 * random() ** 2, 0, random() * 1.6, random() - 0.5, random() - 0.5, random() - 0.5], i * 9);
    const p = (Math.floor(v * HIGH) * WIDE + Math.floor(u * WIDE)) * 4;
    const grey = (data[p] * 0.3 + data[p + 1] * 0.55 + data[p + 2] * 0.15) / 255;
    const hue = [0, 1, 2].map((k) => mix(data[p + k] / 255, grey, v < 0.09 ? 0 : 0.35) ** 2.2);
    sand.dye[i] = dyeOf(...hue.map((c) => c ** (1 / 1.4)), 1);
    order.push(i);
  }
  // What falls first lies lowest.
  order.sort((a, b) => own[a * 9 + 3] - own[b * 9 + 3]);
  const places = [...order.keys()].sort((a, b) => heap.at[a * 3 + 1] - heap.at[b * 3 + 1] + (heap.open[a] - heap.open[b]) * 0.01);
  let end = 0;
  order.forEach((i, n) => {
    const to = places[n];
    for (let k = 0; k < 3; k++) target[i * 3 + k] = heap.at[to * 3 + k];
    sand.about[i * 4] = 0;
    sand.about[i * 4 + 2] = heap.open[to];
    const y = middle.y + up.y * (0.5 - own[i * 9 + 1]) * size.h;
    own[i * 9 + 4] = Math.sqrt((2 * Math.max(1, y - target[i * 3 + 1])) / PULL);
    end = Math.max(end, own[i * 9 + 3] + own[i * 9 + 4]);
  });
  colours = Float32Array.from(sand.dye);
  card.isFalling = true;
  return end;
}
let colours;
/** From now on the heap is what has fallen: every grain has its own place in it. */
function rest() {
  for (let i = 0; i < COUNT; i++) {
    heap.lay(i, ...target.subarray(i * 3, i * 3 + 3));
    heap.open[i] = sand.about[i * 4 + 2];
  }
}
/** The places of all grains of the card, `card.time` seconds after it was locked. */
export function fall(dt) {
  card.time += dt;
  material.uniforms.now.value = card.time;
  const t = card.time;
  card.landed = 0;
  let flying = 0;
  for (let i = 0; i < COUNT; i++) {
    const o = i * 9, u = own[o], v = own[o + 1], turns = own[o + 2], falls = own[o + 3], long = own[o + 4], a = own[o + 6], b = own[o + 7], c = own[o + 8];
    const s = clamp((t - turns) * 7);
    const k = clamp((t - falls) / long);
    if (k < 1) flying++;
    else if (k === 1 && t - dt < falls + long) card.landed++;
    const x = (u - 0.5) * size.w, y = (0.5 - v) * size.h, z = 0.5 + own[o + 5] + Math.sin(k * Math.PI) * 5 * (b + 0.7), e = smooth(k);
    sand.at[i * 3] = mix(middle.x + right.x * x + up.x * y + back.x * z, target[i * 3], e);
    sand.at[i * 3 + 1] = mix(middle.y + right.y * x + up.y * y + back.y * z, target[i * 3 + 1], k * k);
    sand.at[i * 3 + 2] = mix(middle.z + right.z * x + up.z * y + back.z * z, target[i * 3 + 2], e);
    sand.about[i * 4] = heap.size[i] * s;
    // It loses its colour on the way: on the heap it is any grain.
    const much = Math.round(15 * (1 - smooth((t - falls) / (long * 1.15))));
    sand.dye[i] = (colours[i] % 4096) + much * 4096;
    const q = i * 4, spin = (1 - k) * 5, cx = a * spin, cy = b * spin, cz = c * spin;
    const l = Math.hypot(heap.turn[q] + cx, heap.turn[q + 1] + cy, heap.turn[q + 2] + cz, heap.turn[q + 3]) || 1;
    sand.turn[q] = (heap.turn[q] + cx) / l; sand.turn[q + 1] = (heap.turn[q + 1] + cy) / l; sand.turn[q + 2] = (heap.turn[q + 2] + cz) / l; sand.turn[q + 3] = heap.turn[q + 3] / l;
  }
  stirred();
  card.flying = flying;
  if (flying || t < 1) return;
  card.isFalling = false;
  plane.visible = false;
  rest();
}
