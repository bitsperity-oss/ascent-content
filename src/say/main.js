// Say Something. A lantern, a sentence, a thread: what is said and tied with a key can be read by all and bent by nobody.
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { place as placeStar, opening } from "../../shared/together/star.js";
import { sound } from "../../shared/together/sound.js";
import { createWords } from "../../shared/together/words.js";
import * as bay from "./bay.js";
import { KNOT, Lantern, PAGE, paper, WIDE } from "./lantern.js";
import { FONTS, spoken, voicesOf } from "./lines.js";
import { bytesToHex, createKey, forge, hexToBytes, holds, npub, sign } from "./nostr.js";
import * as shore from "./shore.js";
import { hear } from "./sounds.js";
import * as stage from "./stage.js";

const { camera, canvas, focus, shift, touchWater, world } = stage;
const $ = (id) => document.getElementById(id);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
await Promise.all(FONTS.map((name) => document.fonts.load(`40px "${name}"`, "Aäőßé").catch(() => [])));

const film = createFilm({ step, draw, resize });
let spokenBy;
const words = createWords(film, sound, spoken, (language) => film.act && relabel(language));

// ------------------------------------------------------------------------------------------------ two lanterns and their words

const mine = new Lantern();
const guest = new Lantern();
guest.show(false);
mine.light = 0;
mine.uniforms.open.value = 0;

const cellsOf = (text) => [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text)].map((one) => one.segment);
const quiet = (text) => text.replace(/\p{Cc}+/gu, " ").replace(/\s+/g, " ").trim();
const key = createKey();
/** What a lantern carries: { event, first, now }. The film never keeps a "right" or "wrong" of its own; it asks the signature. */
const said = new Map();
const isWhole = (lantern) => {
  const { event, now } = said.get(lantern);
  return holds(event, now.join(""));
};

const lantern = { active: undefined };
const tell = (name, fill) => ($("told").textContent = words.of(name)(fill));

/** Winds the thread into the knot, strand by strand, or lets it go. */
function thread(one, isClosed) {
  one.strands.forEach((strand, i) => void film.wait(isCalm ? 0 : i * (isClosed ? 0.045 : 0.085)).then(() => {
    if (one.isClosed !== isClosed) return;
    strand.to = isClosed ? 1 : 0;
    if (!isClosed) strand.speed -= 5;
    hear.strand(i, isClosed);
  }));
}
function check(one) {
  const isRight = isWhole(one);
  const { event, now } = said.get(one);
  if (isRight === one.isClosed) return;
  one.isClosed = isRight;
  one.lead(hexToBytes(event.sig));
  thread(one, isRight);
  if (isRight) {
    void film.wait(0.3).then(() => {
      if (!one.isClosed) return;
      hear.closed();
      one.knot.material.uniforms.pulse.value = 0;
      one.glow = 1.55;
    });
    tell("holds", { text: now.join(""), by: one === mine ? npub(event.pubkey).slice(0, 14) : one.by });
  } else {
    void film.wait(0.42).then(() => !one.isClosed && hear.out());
    tell("broken", { text: now.join("") });
  }
}

const NEAR = { a: "eou", e: "aio", i: "aou", o: "aeu", u: "aoi", ä: "aü", ö: "oü", ü: "uö", n: "mr", m: "nw", r: "tn", t: "lrd", l: "tk", s: "zr", d: "bt", b: "dh", h: "bk", g: "qj", w: "vm", v: "wr", k: "hl", f: "tl", c: "eo", p: "bg", y: "vj", j: "yi", z: "sr", x: "kz", q: "gp" };
function another(letter) {
  const low = letter.toLowerCase();
  const from = NEAR[low] ?? (/\d/.test(letter) ? "0123456789".replace(letter, "") : /\p{L}/u.test(letter) ? "aeinorst".replace(low, "") : "!?.,".replace(letter, ""));
  const next = from[Math.floor(Math.random() * from.length)];
  return letter === low ? next : next.toUpperCase();
}
/** One letter is wiped away and another one written. Without `to` a changed letter goes back, and a right one becomes something else. */
function change(one, i, to) {
  const { first, now, twist } = said.get(one);
  if (first[i] === undefined || first[i] === " ") return;
  now[i] = to ?? (now[i] !== first[i] ? first[i] : twist?.[0] === i ? twist[1] : another(first[i]));
  one.write([...now], { soak: i });
  one.uniforms.written.value = 9;
  hear.wipe();
  changes++;
  check(one);
}
let changes = 0;
const changed = (one) => {
  const { first, now } = said.get(one);
  return first.map((letter, i) => (letter === now[i] ? -1 : i)).filter((i) => i >= 0);
};

// ------------------------------------------------------------------------------------------------ the voices of the bay

let voices = [];
const signing = [];
function startVoices(language) {
  spokenBy = language;
  signing.length = 0;
  voicesOf(language).forEach((voice, i) => signing.push([i, voice]));
}
/** One signature after the other, a few in every second, so that nobody waits for forty-eight. */
function signNext() {
  const next = signing.shift();
  if (!next) return;
  const [i, { text, by, hand }] = next;
  const own = createKey();
  const event = sign(own, text);
  const name = by ?? `${npub(own.pubkey).slice(0, 12)}…`;
  voices[i] = { event, by: name, hand, cells: cellsOf(text) };
  bay.drawVoice(i, { cells: voices[i].cells, hand, by: name, sig: hexToBytes(event.sig) });
}

// ------------------------------------------------------------------------------------------------ the eye

const HALF = 0.46;
/**
 * A picture of something `tall` metres high that fills `fill` of the height of the window and stands at x, y (-1 to 1) in it.
 * The lens is shifted for that, so that the horizon stays straight.
 */
const frame = ({ at, fill, x = 0, y = 0, up = 0.3, turn = 0, fov = 30, tall = HALF * 2, open = 1, look = 0, near = 0 }) => () => {
  const target = (typeof at === "function" ? at() : at).clone();
  const far = tall / 2 / (Math.tan((fov * Math.PI) / 360) * fill);
  const pos = target.clone().add(V(Math.sin(turn) * far, up * far * 0.3, Math.cos(turn) * far));
  target.y += look;
  return { pos, target, fov, x, y, focus: far - WIDE + near, open };
};
const middle = (one) => () => one.group.position.clone().add(V(0, HALF, 0));

let eye = { from: undefined, to: undefined, k: 1 };
let isTall = film.isTall;
const isLow = () => innerHeight < 460;
const pick = (tall, wide, low = wide) => (film.isTall ? tall : isLow() ? low : wide);
const TURN = V(12.5, 7.4, -9.5);
const shots = {
  first: () => frame({ at: V(0, 0.76, 0), fill: pick(0.36, 0.44, 0.52), x: pick(0, -0.16, -0.3), y: pick(0.36, 0.2, 0.12), up: 0.32, fov: pick(38, 32) })(),
  read: () => frame({ at: middle(mine), fill: pick(0.40, 0.58, 0.58), x: 0, y: pick(0.14, 0.26, 0.26), up: 0.26, fov: pick(36, 30) })(),
  knot: () => frame({ at: () => mine.group.position.clone().add(V(0, KNOT + 0.02, 0.1)), fill: pick(0.44, 0.60), tall: 0.36, y: 0.12, up: 0.42, turn: 0.32, fov: 28, near: 0.08, open: 0.6 })(),
  away: () => frame({ at: () => middle(mine)().add(V(0, -0.1, 0)), fill: pick(0.13, 0.19), x: pick(0.1, 0.16), y: 0.06, up: 0.42, turn: 0.16, fov: 34, open: 0.7 })(),
  other: () => frame({ at: middle(mine), fill: pick(0.40, 0.58, 0.58), x: pick(0, 0.05), y: pick(0.14, 0.26, 0.26), up: 0.2, turn: -0.22, fov: pick(36, 30) })(),
  bay: () => ({ pos: V(TURN.x, TURN.y, TURN.z), target: V(TURN.x + 1.5, TURN.y - 0.55, TURN.z - 40), fov: pick(58, 44, 40), x: 0, y: pick(-0.02, -0.06), focus: 8, open: 0.6 }),
};
eye.to = shots.first;
const go = (name, seconds) => {
  // A picture that follows the lantern goes on following it while the next one comes.
  const still = eye.k < 1 ? now() : undefined;
  const last = eye.to;
  eye = { from: still ? () => still : last, to: shots[name], name, k: seconds ? 0 : 1, seconds };
};
function now() {
  const { k } = eye;
  const goal = eye.to();
  if (k >= 1 || !eye.from) return goal;
  const from = eye.from();
  const e = smoother(k);
  const part = (a, b) => mix(a, b, e);
  return { pos: from.pos.clone().lerp(goal.pos, e), target: from.target.clone().lerp(goal.target, e), fov: part(from.fov, goal.fov), x: part(from.x, goal.x), y: part(from.y, goal.y), focus: part(from.focus, goal.focus), open: part(from.open, goal.open) };
}
/** While a guest is near, the lens is sharp on it. */
let near = 0;
function look(time) {
  const { pos, target, fov, x, y, focus: at, open } = now();
  const calm = isCalm ? 0 : 1;
  const breath = pos.distanceTo(target) * 0.0035 * calm;
  camera.position.copy(pos).add(V(Math.sin(time * 0.31) * breath, Math.sin(time * 0.23 + 1) * breath * 0.7, 0));
  camera.fov = fov;
  camera.lookAt(target);
  shift.x = -x;
  shift.y = -y;
  focus.at.value = mix(at, GUEST() - WIDE, smooth(near));
  focus.open.value = mix(open, 1.1, smooth(near));
  stage.aim();
}
const project = (v) => {
  const p = v.clone().project(camera);
  return { x: ((p.x + 1) / 2) * film.W, y: ((1 - p.y) / 2) * film.H };
};
/** The star that the lantern takes in and gives back, in pixels. */
const starOf = (one) => () => ({ ...project(one.group.position.clone().add(V(0, 0.24, 0))), size: Math.max(26, film.H * 0.05) });

// ------------------------------------------------------------------------------------------------ the hand

const ray = new THREE.Raycaster();
const plane = new THREE.Plane(V(0, 1, 0), 0);
const pointAt = (x, y) => ray.setFromCamera(new THREE.Vector2((x / film.W) * 2 - 1, 1 - (y / film.H) * 2), camera);
/** Which letter of a lantern is under the finger, or none. A changed letter is easier to hit. */
function letterAt(one, x, y) {
  if (!one || !one.isShown) return -1;
  pointAt(x, y);
  const back = one.group.matrixWorld.clone().invert();
  const [from, to] = [ray.ray.origin.clone().applyMatrix4(back), ray.ray.direction.clone().transformDirection(back)];
  const k = (WIDE * 0.985 - from.z) / to.z;
  if (!(k > 0)) return -1;
  const [px, py] = [(from.x + to.x * k) / (PAGE.half * 2) + 0.5, (from.y + to.y * k - PAGE.low) / (PAGE.half * 2)];
  if (px < -0.08 || px > 1.08 || py < -0.1 || py > 1.15) return -1;
  const { now, first } = said.get(one) ?? {};
  if (!now) return -1;
  let best = { cost: 0.2, i: -1 };
  now.forEach((_, i) => {
    if (first[i] === " ") return;
    const box = one.boxOf(i);
    const off = Math.hypot(Math.max(0, box.x - px, px - box.z), Math.max(0, box.y - py, py - box.w)) - (now[i] === first[i] ? 0 : 0.05);
    const cost = off + Math.hypot((box.x + box.z) / 2 - px, (box.y + box.w) / 2 - py) * 0.1;
    if (cost < best.cost) best = { cost, i };
  });
  return best.i;
}
const hand = { grab: undefined, canPull: false, canChange: false, canCatch: false, pulled: 0, x: 0, y: 0 };
const beadAt = () => project(mine.bead.position);
const REACH = () => Math.min(150, film.H * 0.17);

canvas.addEventListener("pointerdown", (event) => {
  Object.assign(hand, { x: event.clientX, y: event.clientY });
  canvas.setPointerCapture(event.pointerId);
  const bead = beadAt();
  if (hand.canPull && Math.hypot(bead.x - event.clientX, bead.y - event.clientY) < 90) {
    hand.grab = { x: event.clientX, y: event.clientY, bead };
    hear.touch();
    return;
  }
  const one = lantern.active;
  const i = hand.canChange || one === guest ? letterAt(one, event.clientX, event.clientY) : -1;
  if (i >= 0) return void change(one, i);
  if (hand.canPull && Math.hypot(bead.x - event.clientX, bead.y - event.clientY) < 190) {
    hand.grab = { x: event.clientX, y: event.clientY, bead };
    return;
  }
  if (hand.canCatch) {
    if (guest.isShown && lantern.active === guest) return void letGo();
    const found = bay.find(event.clientX, event.clientY, film.time, film.W, film.H);
    if (found) return void take(found.i);
  }
  pointAt(event.clientX, event.clientY);
  const at = ray.ray.intersectPlane(plane, V(0, 0, 0));
  if (at && at.distanceTo(camera.position) < 60) {
    touchWater(at.x, at.z, 1);
    hear.drop(1, (event.clientX / film.W) * 2 - 1);
  }
});
canvas.addEventListener("pointermove", (event) => {
  Object.assign(hand, { x: event.clientX, y: event.clientY });
  pointAt(event.clientX, event.clientY);
  const at = ray.ray.intersectPlane(plane, V(0, 0, 0));
  if (at) shore.brush.value.set(at.x, at.z, 0.22, 0);
  if (event.pointerType !== "mouse" || hand.grab) return;
  const bead = beadAt();
  const isOver = (hand.canPull && Math.hypot(bead.x - event.clientX, bead.y - event.clientY) < 60) || ((hand.canChange || lantern.active === guest) && letterAt(lantern.active, event.clientX, event.clientY) >= 0) || (hand.canCatch && !lantern.active && bay.find(event.clientX, event.clientY, film.time, film.W, film.H));
  canvas.style.cursor = isOver ? "pointer" : "";
});
for (const kind of ["pointerup", "pointercancel"]) canvas.addEventListener(kind, () => (hand.grab = undefined));

/** How far the thread is pulled, by a hand or by the film itself, 0 to 1. */
let ghost = 0;
function pulling(dt) {
  const by = hand.grab ? clamp((hand.y - hand.grab.y + Math.abs(hand.x - hand.grab.x) * 0.35) / REACH()) : 0;
  const next = Math.max(by, ghost);
  const before = hand.pulled;
  hand.pulled = next > before ? follow(before, next, dt, 22) : follow(before, next, dt, 7);
  hear.pull(hand.pulled, Math.abs(hand.pulled - before) / Math.max(dt, 0.001));
  if ((hand.grab || ghost > 0) && hand.canPull) {
    const from = mine.anchor(V(0, 0, 0));
    const down = 0.31 + hand.pulled * 0.13;
    let aside = 0;
    if (hand.grab) {
      pointAt(hand.x, hand.y);
      const at = ray.ray.at(from.distanceTo(camera.position), V(0, 0, 0));
      aside = clamp(at.x - from.x, -0.16, 0.16);
    }
    mine.hold = (mine.hold ?? mine.bead.position.clone()).lerp(V(from.x + aside, from.y - down, from.z + 0.03), 1 - Math.exp(-dt * 24));
  } else mine.hold = undefined;
  mine.bead.material.uniforms.held.value = follow(mine.bead.material.uniforms.held.value, hand.canPull ? (hand.grab ? 1 : 0.45 + 0.4 * Math.sin(film.time * 3.2)) : 0, dt, 9);
}
/** Waits for a hand, and after some seconds without one the film does it by itself. */
async function handOr(test, alone, seconds = 10) {
  let since = film.time;
  while (!test()) {
    // Somebody who only watches does not wait as long as somebody who is about to do it.
    await film.until(() => test() || (film.idle > seconds && film.time - since > (film.idle > 25 ? Math.min(seconds, 5.5) : seconds)));
    if (!test()) await alone();
    since = film.time;
  }
}

// ------------------------------------------------------------------------------------------------ strips of paper and the field

const slips = [];
{
  const { data, width } = paper.image;
  const sheet = Object.assign(document.createElement("canvas"), { width: 512, height: 512 });
  const context = sheet.getContext("2d");
  const picture = context.createImageData(512, 512);
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 512; x++) {
      const [i, k] = [(y * 512 + x) * 4, (y * 2 * width + x * 2) * 4];
      const tone = 0.80 + 0.32 * (data[k] / 255 - 0.4) - 0.20 * (data[k + 1] / 255);
      picture.data.set([246 * tone, 234 * tone, 212 * tone, 255], i);
    }
  }
  context.putImageData(picture, 0, 0);
  document.documentElement.style.setProperty("--paper", `url(${sheet.toDataURL("image/webp", 0.8)})`);
}
/** An edge that was torn, not cut. */
function torn(seed) {
  let s = seed;
  const random = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const points = [];
  for (let i = 0; i <= 26; i++) points.push(`${(i / 26) * 100}% ${random() * 5}%`);
  for (let i = 1; i < 6; i++) points.push(`${100 - random() * 1.6}% ${(i / 6) * 100}%`);
  for (let i = 26; i >= 0; i--) points.push(`${(i / 26) * 100}% ${100 - random() * 6}%`);
  for (let i = 5; i > 0; i--) points.push(`${random() * 1.6}% ${(i / 6) * 100}%`);
  return `polygon(${points.join(",")})`;
}
$("done").style.setProperty("--torn", torn(77));

function layoutSlips() {
  const rows = slips.length;
  const high = pick(clamp(film.H * 0.054, 44, 54), 58, 44);
  const step = pick(Math.min(high + 13, (film.H * 0.40) / rows), 76, 51);
  slips.forEach((slip, i) => {
    slip.box.style.setProperty("--high", `${high}px`);
    slip.box.style.setProperty("--letter", `${Math.round(high * 0.52)}px`);
    slip.wide = slip.box.offsetWidth;
    if (slip.wide > film.W - 44) {
      slip.box.style.setProperty("--letter", `${Math.floor((high * 0.52 * (film.W - 96)) / (slip.wide - 52))}px`);
      slip.wide = slip.box.offsetWidth;
    }
    const wave = Math.sin(i * 2.1) * pick(20, 34, 16);
    slip.x = pick(film.W / 2, Math.min(film.W * 0.755, film.W - slip.wide / 2 - 34), Math.min(film.W * 0.7, film.W - slip.wide / 2 - 14)) + wave;
    slip.x = clamp(slip.x, slip.wide / 2 + 16, film.W - slip.wide / 2 - 16);
    slip.y = pick(film.H * 0.575, film.H * 0.5 - ((rows - 1) / 2) * step + 26, 76) + i * step;
    slip.lean = [-0.022, 0.017, -0.012, 0.026, -0.018, 0.012][i];
    slip.box.style.setProperty("--to", pick("to bottom", "to right"));
  });
}
function makeSlips() {
  $("slips").replaceChildren();
  slips.length = 0;
  [...words.of("sentences").map(([text]) => text), words.of("own")].forEach((text, i) => {
    const box = Object.assign(document.createElement("button"), { type: "button", className: `slip${i === 5 ? " own" : ""}`, textContent: text });
    box.style.setProperty("--torn", torn(i * 991 + 17));
    box.style.setProperty("--x", `${i * -83}px`);
    box.style.setProperty("--y", `${i * -61}px`);
    box.onclick = () => choose(i);
    $("slips").append(box);
    slips.push({ box, there: 0, to: 0, k: 0, beat: i * 1.3 });
  });
  layoutSlips();
}
function stepSlips(dt, time) {
  for (const slip of slips) {
    slip.there = follow(slip.there, slip.to, dt, slip.to ? 3.2 : 6);
    if (slip.fly !== undefined) slip.fly = Math.min(1, slip.fly + dt / 0.75);
    const calm = isCalm ? 0 : 1;
    let [x, y, size, light, lean] = [slip.x + Math.sin(time * 0.7 + slip.beat) * 3 * calm, slip.y + Math.sin(time * 0.9 + slip.beat * 2) * 3 * calm + (1 - slip.there) * 46, 1, slip.there, slip.lean + Math.sin(time * 0.6 + slip.beat) * 0.008 * calm];
    if (slip.fly !== undefined) {
      // The chosen strip flies to the lantern and is gone into its light.
      const e = smoother(slip.fly);
      const at = project(mine.group.position.clone().add(V(0, 0.55, WIDE)));
      [x, y, size, lean] = [mix(slip.x, at.x, e), mix(slip.y, at.y, e) - Math.sin(e * Math.PI) * 30, mix(1, 0.62, e), slip.lean * (1 - e)];
      light = 1 - smooth((slip.fly - 0.6) / 0.4);
    }
    slip.box.style.opacity = light;
    slip.box.style.visibility = light < 0.01 ? "hidden" : "visible";
    slip.box.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${lean}rad) scale(${size})`;
  }
}

let chosen;
let isTyping = false;
let typed = "";
function choose(i) {
  if (chosen || film.act !== "choose") return;
  if (i === 5) return typeOwn();
  const [text, at, to] = words.of("sentences")[i];
  chosen = { cells: cellsOf(text), twist: [at, to] };
  isTyping = false;
  closeField();
  slips.forEach((slip, k) => ((slip.to = 0), slip.box.classList.remove("ready"), k === i && (slip.fly = 0)));
  hear.slip();
  hear.touch();
}
const own = $("own");
function typeOwn() {
  isTyping = true;
  own.hidden = $("done").hidden = false;
  placeField();
  own.value = "";
  own.focus({ preventScroll: true });
  words.hush();
  for (const slip of slips) (slip.to = 0), slip.box.classList.remove("ready");
  hear.slip();
  showTyped();
}
function closeField() {
  own.blur();
  own.hidden = $("done").hidden = true;
}
function placeField() {
  if (own.hidden) return;
  const [a, b] = [V(-PAGE.half, PAGE.low + PAGE.half * 2, WIDE), V(PAGE.half, PAGE.low, WIDE)].map((v) => project(mine.group.localToWorld(v)));
  Object.assign(own.style, { left: `${a.x}px`, top: `${a.y}px`, width: `${b.x - a.x}px`, height: `${b.y - a.y}px` });
  const foot = project(mine.group.localToWorld(V(0, 0, WIDE)));
  Object.assign($("done").style, { left: `${foot.x}px`, top: `${foot.y + 14}px` });
}
function showTyped() {
  const caret = cellsOf(own.value.slice(0, own.selectionStart ?? own.value.length)).length;
  const isOn = isCalm || Math.floor(film.time * 1.8) % 2 === 0;
  const state = `${own.value}|${caret}|${isOn}`;
  if (state === typed) return;
  typed = state;
  mine.write(cellsOf(own.value.replace(/\s/g, " ")), { caret: isOn ? caret : undefined });
  mine.uniforms.written.value = 9;
}
own.addEventListener("input", (event) => {
  film.touched();
  hear.pen();
  if (event.data) hear.letter(event.data.at(-1), { loud: 0.2 });
  $("done").disabled = !quiet(own.value);
  typed = "";
  showTyped();
});
function finish() {
  const text = quiet(own.value);
  if (!text || chosen) return;
  chosen = { cells: cellsOf(text), isOwn: true };
  closeField();
  hear.touch();
}
own.addEventListener("keydown", (event) => {
  event.stopPropagation();
  film.touched();
  if (event.key === "Enter") event.preventDefault(), finish();
  if (event.key === "Escape") {
    event.preventDefault();
    isTyping = false;
    closeField();
    mine.write([]);
    for (const slip of slips) (slip.to = 1), slip.box.classList.add("ready");
  }
});
$("done").onclick = finish;

/** The person changed the language in the middle of the film. What is already said stays as it was said. */
function relabel(language) {
  own.setAttribute("aria-label", words.of("field"));
  $("done").textContent = words.of("done");
  if (language !== spokenBy) startVoices(language);
  if (film.act === "open" || (film.act === "choose" && !isTyping && !chosen)) {
    const isThere = slips.some((slip) => slip.to);
    makeSlips();
    if (isThere) for (const slip of slips) (slip.to = 1), slip.box.classList.add("ready");
  }
}

// ------------------------------------------------------------------------------------------------ keys

let cursor = 0;
function nameLetters() {
  const one = lantern.active;
  const { first, now } = said.get(one) ?? { first: [], now: [] };
  if (!first.length) return;
  cursor = clamp(cursor, 0, first.length - 1);
  $("letters").setAttribute("aria-label", words.of("letters")({ letter: now[cursor] || "–", place: cursor + 1, all: first.length, isChanged: now[cursor] !== first[cursor] }));
}
$("letters").onkeydown = (event) => {
  const one = lantern.active;
  if (!one || !said.has(one)) return;
  const { first } = said.get(one);
  const step_ = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
  if (step_) {
    do cursor = (cursor + step_ + first.length) % first.length;
    while (first[cursor] === " ");
    event.preventDefault();
  } else if (event.key === "Backspace") change(one, cursor, first[cursor]);
  else if (event.key.length === 1 && event.key !== " " && !event.ctrlKey && !event.metaKey) change(one, cursor, event.key);
  nameLetters();
};
$("letters").onclick = () => (change(lantern.active, cursor), nameLetters());
$("bead").onclick = () => void pullAlone();
$("fish").onclick = () => (guest.isShown ? letGo() : take(nextFish()));
let hasKeyboard = false;
addEventListener("keydown", () => (hasKeyboard = true), { capture: true });
addEventListener("pointerdown", () => (hasKeyboard = false), { capture: true });
function placeButtons() {
  const [bead, letters, fish] = [$("bead"), $("letters"), $("fish")];
  for (const [button, isThere] of [[letters, lantern.active && (hand.canChange || lantern.active === guest)], [bead, hand.canPull], [fish, hand.canCatch]]) {
    if (button.hidden !== Boolean(isThere)) continue;
    button.hidden = !isThere;
    // Whoever plays with keys finds the next thing under them.
    if (isThere && hasKeyboard && document.activeElement === document.body) button.focus();
  }
  if (!bead.hidden) {
    const at = beadAt();
    Object.assign(bead.style, { left: `${at.x}px`, top: `${at.y}px` });
    bead.setAttribute("aria-label", words.of("thread"));
  }
  if (!letters.hidden) {
    const [a, b] = [V(-WIDE, 0.86, WIDE), V(WIDE, PAGE.low, WIDE)].map((v) => project(lantern.active.group.localToWorld(v)));
    Object.assign(letters.style, { left: `${a.x}px`, top: `${a.y}px`, width: `${b.x - a.x}px`, height: `${b.y - a.y}px` });
    if (!letters.hasAttribute("aria-label")) nameLetters();
  }
  if (!fish.hidden) {
    Object.assign(fish.style, { left: "50%", top: `${film.H - 90}px` });
    fish.setAttribute("aria-label", words.of(guest.isShown ? "letGo" : "catching"));
  }
  const hasKeys = document.activeElement === letters && letters.matches(":focus-visible");
  const one = lantern.active;
  if (one) {
    // The letter under the cursor, and one that waits to be put right, shines wet.
    const wrong = said.has(one) ? changed(one) : [];
    const spot = hasKeys ? cursor : wrong.length ? wrong[Math.floor(film.time / 1.4) % wrong.length] : -1;
    if (spot >= 0) one.uniforms.wet.value.copy(one.boxOf(spot));
    one.uniforms.wetness.value = follow(one.uniforms.wetness.value, spot < 0 ? 0 : hasKeys ? 1 : 0.6 + 0.5 * Math.sin(film.time * 4), 0.05, 6);
  }
}

// ------------------------------------------------------------------------------------------------ catching

const GUEST = () => pick(2.9, 2.1, 2.0);
const flight = { k: 0, to: 0, from: V(0, 0, 0), i: -1 };
let caught = 0;
function take(i) {
  if (i === undefined || flight.to || flight.k > 0.02) return;
  const voice = voices[bay.swarm.spots[i].voice];
  if (!voice) return;
  Object.assign(flight, { i, to: 1, k: 0, turn: bay.swarm.spots[i].turn });
  bay.spotOf(i, film.time, flight.from);
  bay.swarm.uniforms.gone.value.w = i;
  guest.write([...voice.cells], { hand: voice.hand, by: voice.by });
  guest.uniforms.written.value = 9;
  guest.lead(hexToBytes(voice.event.sig));
  said.set(guest, { event: voice.event, first: voice.cells, now: [...voice.cells] });
  guest.isClosed = isWhole(guest);
  guest.tieAll(guest.isClosed ? 1 : 0);
  guest.light = 1;
  guest.at.copy(flight.from);
  guest.show(true);
  guest.settle();
  lantern.active = guest;
  cursor = 0;
  caught++;
  film.caught = caught;
  words.hush();
  hear.touch(0.08);
  sound.air({ from: 400, to: 1200, seconds: 0.7, loud: 0.05 });
  voice.cells.slice(0, 22).forEach((letter, k) => hear.letter(letter, { late: 0.5 + k * 0.075, loud: 0.15, pan: k * 0.03 - 0.3 }));
  tell("holds", { text: voice.cells.join(""), by: voice.by });
}
function letGo() {
  if (!flight.to) return;
  flight.to = 0;
  lantern.active = undefined;
  // It goes on its way as it was signed.
  const { first, now } = said.get(guest);
  if (changed(guest).length) {
    now.splice(0, now.length, ...first);
    guest.write([...first], { soak: 0 });
    check(guest);
  }
  hear.slip();
}
const nextFish = () => {
  const spots = bay.swarm.spots;
  const seen = spots.map((spot, i) => [i, project(bay.spotOf(i, film.time)), spot]).filter(([, p, spot]) => spot.far < 26 && spot.far > 7 && p.x > film.W * 0.12 && p.x < film.W * 0.88 && p.y > film.H * 0.18 && p.y < film.H * 0.75);
  return (seen[(caught * 5 + 2) % Math.max(1, seen.length)] ?? [0])[0];
};
function stepGuest(dt) {
  if (!guest.isShown) return;
  flight.k = clamp(flight.k + ((flight.to ? 1 : -1) * dt) / (isCalm ? 0.6 : 1.5));
  const e = smoother(flight.k);
  const ahead = camera.getWorldDirection(V(0, 0, 0));
  const right = V(0, 0, 0).crossVectors(ahead, camera.up).normalize();
  const stand = camera.position.clone().addScaledVector(ahead, GUEST()).addScaledVector(right, 0).add(V(0, -0.5 + pick(0.05, 0.06), 0));
  bay.spotOf(flight.i, film.time, flight.from);
  guest.at.lerpVectors(flight.from, stand, e);
  guest.at.y += Math.sin(e * Math.PI) * 0.8;
  guest.turn = mix(flight.turn, Math.atan2(camera.position.x - stand.x, camera.position.z - stand.z), e);
  if (flight.k === 0 && !flight.to) {
    guest.show(false);
    bay.swarm.uniforms.gone.value.w = -1;
  }
}

// ------------------------------------------------------------------------------------------------ every step

const night = { dusk: 1, many: 0, wave: 0 };
let tries = 0;
let lastShown = 0;
function step(dt, time) {
  world.time.value = time;
  world.dusk.value = night.dusk;
  world.many.value = night.many;
  const isSaying = Boolean(document.querySelector("#together-line.shown")) && near < 0.3;
  stage.print.quiet.value += ((isSaying ? Math.max(night.many, film.act === "choose" ? 1.15 : 0.7) : 0) - stage.print.quiet.value) * Math.min(1, dt * 3);
  bay.swarm.uniforms.wave.value = night.wave;
  if (film.act && Math.floor(time * 7) !== Math.floor((time - dt) * 7)) signNext();
  if (Math.floor(time) !== Math.floor(time - dt)) hear.shore();
  if (eye.k < 1) eye.k = Math.min(1, eye.k + dt / eye.seconds);
  pulling(dt);
  for (const one of [mine, guest]) {
    const shine = one.knot.material.uniforms.shine;
    one.glow = follow(one.glow ?? 1, 1, dt, 1.6);
    if (one.isClosed !== undefined) {
      one.lit = follow(one.lit ?? 1, one.isClosed ? 1 : 0.0, dt, one.isClosed ? 6 : 4.5);
      one.light = one.lit * one.glow;
      shine.value = follow(shine.value, one.isClosed ? 1 : 0, dt, 5);
    }
    one.step(dt, time);
  }
  near = follow(near, flight.to, dt, 4);
  stepGuest(dt);
  // The lights that fall on wood, reeds and people.
  [mine, guest].forEach((one, i) => {
    world.lightAt.value[i].copy(one.group.position).add(V(0, 0.32, 0));
    world.lightIs.value[i].set(1, 0.43, 0.13).multiplyScalar(one.isShown ? one.uniforms.power.value * 0.5 : 0);
  });
  world.lightIs.value[2].set(1, 0.42, 0.12).multiplyScalar(0.34 + 0.012 * Math.sin(time * 8));
  shore.warm.position.copy(world.lightAt.value[0]);
  shore.warm.intensity = 1.5 * mine.uniforms.power.value;
  shore.step(dt, time);
  stepSlips(dt, time);
  look(time);
  if (!own.hidden) placeField(), showTyped();
  placeButtons();
}
function draw(dt) {
  stage.draw(dt);
}
function resize(size) {
  stage.resize(size);
  if (slips.length) layoutSlips();
  hangBay();
}
function hangBay() {
  const { pos, target, fov } = shots.bay();
  if (film.act !== undefined && isTall === film.isTall && bay.swarm.spots.length) return;
  isTall = film.isTall;
  bay.hang({ position: pos, target, fov, aspect: film.W / film.H }, { many: film.isTall ? 1100 : 1700 });
  bay.show(night.wave > 0);
}

// ------------------------------------------------------------------------------------------------ the film

const act = (name) => (film.act = name);

async function pullAlone() {
  if (!hand.canPull || ghost > 0) return;
  const wanted = pullFor;
  await film.during(wanted, (k) => (ghost = smooth(k * (wanted > 2 ? 3 : 1)) * (hand.canPull ? 1 : 0)));
  ghost = 0;
}
let pullFor = 1.5;

async function begin() {
  shore.growReeds([
    [1.62, 1.25, 30, 0.3, 1.5, { seed: 3, heads: 0.3 }],
    [-1.9, 1.5, 12, 0.25, 0.9, { seed: 4 }],
    [4.4, -5.5, 90, 1.2, 1.8, { seed: 8 }],
    [-8, -9, 130, 2.6, 1.9, { seed: 9 }],
    [14.6, -15.2, 34, 0.42, 1.7, { seed: 13, heads: 0.3 }],
    [10.2, -19.5, 60, 0.9, 1.7, { seed: 14 }],
    [18.5, -25, 110, 1.8, 2, { seed: 15 }],
  ]);
  mine.at.set(0, 0.06, 0);
  mine.settle();
  mine.isClosed = undefined;
  go("first");
  sound.mood("alone", { loud: 0.25, open: 420 });
  hear.shore(1);
  act("open");
  makeSlips();
  relabel(words.language);
  await opening(film, { to: starOf(mine), hold: 0.8, stays: true });
  // The star is the flame. The folded paper takes a breath and stands up.
  touchWater(0, 0.3, 1);
  hear.drop(0.8);
  sound.air({ from: 300, to: 900, seconds: 1.1, loud: 0.06 });
  sound.note("paper", 62, { loud: 0.2, late: 0.2 });
  sound.note("paper", 69, { loud: 0.16, late: 0.5 });
  void film.during(1.5, (k) => {
    mine.light = smooth(k * 1.4);
    placeStar({ ...starOf(mine)(), light: 1 - smooth(k * 2.2) });
  });
  await film.during(isCalm ? 0.8 : 1.9, (k) => {
    const e = outCubic(k);
    mine.uniforms.open.value = clamp(e + Math.sin(k * Math.PI) * 0.05);
    mine.at.y = 0.06 + 0.26 * smoother(k);
  });
  mine.light = 1;
  await chooseWords();
}

async function chooseWords() {
  act("choose");
  sound.mood("night", { loud: 0.42, open: 620 });
  // The line has the water to itself, then the strips come.
  await words.say("say", { seconds: 2.2 });
  for (const [i, slip] of slips.entries()) {
    slip.to = 1;
    slip.box.classList.add("ready");
    hear.slip(i * 0.09);
    await film.wait(0.09);
  }
  const since = film.time;
  await film.until(() => chosen || (film.idle > 9 && film.time - since > 9 && !isTyping));
  if (!chosen) choose(0);
  await write();
}

async function write() {
  act("write");
  const { cells, twist, isOwn } = chosen;
  go("read", 2.4);
  if (isOwn) mine.write(cells), (mine.uniforms.written.value = 9);
  else {
    await film.wait(0.55);
    mine.uniforms.written.value = -0.1;
    mine.write(cells);
    const seconds = clamp(cells.length * 0.085, 1.3, 2.9);
    cells.forEach((letter, i) => (hear.pen((i / cells.length) * seconds), hear.letter(letter, { late: (i / cells.length) * seconds, loud: 0.2, pan: ((i % 9) - 4) * 0.06 })));
    await film.during(seconds, (k) => (mine.uniforms.written.value = k * 1.02));
    await film.during(0.6, (k) => (mine.uniforms.written.value = 1.02 + k * 0.2));
  }
  void film.during(2.4, (k) => (mine.at.y = mix(0.32, HERE.y, smoother(k))));
  mine.uniforms.written.value = 9;
  for (const slip of slips) slip.fly = undefined;
  said.set(mine, { event: undefined, first: cells, now: [...cells], twist });
  await tie();
}

async function tie() {
  act("tie");
  hand.canPull = true;
  void words.say("tie", { seconds: Infinity });
  const { first } = said.get(mine);
  let isLed = false;
  let isDone = false;
  // The first pull asks for the signature, and the thread already runs the way the signature leads it.
  const lead = async () => {
    await film.until(() => {
      if (hand.pulled > 0.02 && !isLed) {
        said.get(mine).event = film.event = sign(key, first.join(""));
        mine.lead(hexToBytes(film.event.sig));
        isLed = true;
        words.hush();
      }
      mine.strands.forEach((strand, i) => (strand.to = clamp(hand.pulled * 1.05 - i * 0.03) * 0.86));
      return (isDone = hand.pulled > 0.93);
    });
  };
  void lead();
  await handOr(() => isDone, pullAlone, 8);
  hand.canPull = false;
  hand.grab = undefined;
  lantern.active = mine;
  mine.isClosed = false;
  mine.lit = 1;
  check(mine);
  if (!mine.isClosed) throw new Error("The signature of the film does not hold");
  go("knot", 1.7);
  await film.wait(0.32);
  touchWater(0, 0.2, 1.3);
  sound.mood("warm", { loud: 0.62, open: 1100, seconds: 0.6 });
  await film.wait(1.2);
  await words.say("yours", { seconds: 3.2 });
  await travel();
}

const [HERE, THERE] = [V(0, 0.5, 0), V(12.5, 0.55, -17.5)];
async function travel() {
  act("travel");
  sound.mood("open", { loud: 0.5, open: 900, seconds: 2 });
  sound.theme("paper", { beat: 0.7, loud: 0.12, answer: false, wet: 0.9 });
  shore.jonas.lookAt(mine.group);
  go("away", 2.8);
  void film.wait(1.6).then(() => shore.jonas.over("wave", 1));
  void film.wait(5.2).then(() => (shore.jonas.over(null), shore.jonas.lookAt(null)));
  const way = new THREE.CatmullRomCurve3([HERE, V(-0.15, 1.05, -1.1), V(1.6, 1.4, -5), V(8.2, 1.0, -12), THERE]);
  let ring = 0;
  void film.wait(5).then(() => go("other", 4.6));
  await film.during(isCalm ? 6 : 9, (k, t) => {
    const e = smoother(clamp((k - 0.12) / 0.88));
    mine.at.copy(way.getPoint(e));
    mine.tilt.set(-0.10 * Math.sin(k * Math.PI), -0.05 * Math.sin(k * Math.PI));
    mine.turn = -0.22 * smooth(k);
    night.dusk = mix(1, 0.72, smooth(k));
    if (t > ring) (ring += 1.5), touchWater(mine.at.x, mine.at.z, 0.35);
  });
  shore.others[0].people.forEach((person) => person.lookAt(mine.group));
  await pretend();
}

async function pretend() {
  act("pretend");
  hear.shore(0.8, 1);
  sound.mood("night", { loud: 0.36, open: 560 });
  void words.say("other", { seconds: Infinity });
  hand.canChange = true;
  const { first, twist } = said.get(mine);
  const place = twist?.[0] ?? Math.max(0, first.findIndex((letter) => /\p{L}/u.test(letter)));
  cursor = place;
  await handOr(() => changed(mine).length > 0, () => change(mine, place), 9);
  words.hush();
  sound.mood("alone", { loud: 0.12, open: 300, seconds: 0.4 });
  await film.wait(1.7);
  await words.say("open", { seconds: 2.6 });

  // Whoever wants to, may try by force: every flicker of the knot is another key that signs the changed words and is refused.
  act("force");
  if (changed(mine).length) {
    hand.canPull = true;
    pullFor = 4.2;
    sound.mood("tense", { loud: 0.3, open: 420, seconds: 1.5 });
    void words.say("harder", { seconds: Infinity });
    let strained = 0;
    const strain = () => {
      const { event, now: text } = said.get(mine);
      if (mine.isClosed) return true;
      const k = hand.pulled;
      if (k > 0.12) {
        const { sig, isTrue } = forge(event, text.join(""));
        film.tries = ++tries;
        if (isTrue) throw new Error("A forged signature held");
        strained += 1 / 60;
        if (film.time - lastShown > (isCalm ? 0.6 : 0.085)) {
          lastShown = film.time;
          mine.lead(sig);
          hear.wrong(0.03 + k * 0.05);
        }
      }
      mine.strands.forEach((strand, i) => (strand.to = k * (0.60 + 0.16 * Math.sin(film.time * 11 + i * 2.2))));
      return strained > 2.6 && (strained > 5 || !hand.grab) && tries > 40;
    };
    let isTired = false;
    void film.until(() => (isTired = strain()));
    await handOr(() => isTired, pullAlone, 7);
    hand.canPull = false;
    hand.grab = undefined;
    ghost = 0;
    if (!mine.isClosed) {
      mine.strands.forEach((strand, i) => ((strand.to = 0), (strand.speed -= 6), hear.strand(i, false)));
      mine.lead(hexToBytes(said.get(mine).event.sig));
      hear.out();
      sound.mood("alone", { loud: 0.1, open: 300, seconds: 0.4 });
      await words.say("tries", { seconds: 3.8, fill: { count: tries } });
    }
  }

  act("back");
  if (changed(mine).length) void words.say("restore", { seconds: Infinity });
  await handOr(() => changed(mine).length === 0, async () => {
    change(mine, changed(mine)[0]);
    await film.wait(0.9);
  }, 8);
  words.hush();
  sound.mood("warm", { loud: 0.6, open: 1200, seconds: 0.5 });
  // Now it is a toy: open, closed, open, closed. It may last as long as it is fun.
  await film.wait(3);
  const played = changes;
  await film.until(() => film.idle > (changes > played ? 3.5 : 1.2), 45);
  while (changed(mine).length) change(mine, changed(mine)[0]), await film.wait(0.8);
  hand.canChange = false;
  await film.wait(0.6);
  await words.say("self", { seconds: 3.4 });
  await rise();
}

async function rise() {
  act("rise");
  lantern.active = undefined;
  sound.hush(0.5);
  hear.shore(0.15, 0.1);
  await film.wait(0.8);
  bay.show(true);
  go("bay", isCalm ? 3 : 7.5);
  const from = mine.at.clone();
  const to = V(TURN.x + 0.3, TURN.y - 0.62, TURN.z - pick(8.5, 7.2));
  bay.swarm.uniforms.from.value.copy(from);
  // It goes ahead, and the eye comes after.
  void film.during(isCalm ? 2.6 : 6.4, (k) => {
    mine.at.lerpVectors(from, to, smoother(k));
    mine.at.y += Math.sin(k * Math.PI) * 0.35;
    mine.turn = mix(-0.22, 0, k);
  });
  // Two seconds of nothing. Then the first answers, then all.
  await film.wait(2.4);
  sound.thump({ note: 26, loud: 0.95, seconds: 2.6 });
  sound.mood("lift", { loud: 0.85, open: 1500, seconds: 1.2 });
  hear.many(7);
  void film.wait(0.5).then(() => sound.theme("paper", { beat: 0.78, loud: 0.5, wet: 0.95 }));
  void film.wait(0.5).then(() => sound.theme("glass", { beat: 0.78, loud: 0.07, up: 12, wet: 1 }));
  void film.wait(4.2).then(() => sound.mood("home", { loud: 1, open: 2100, seconds: 1.4 }));
  await film.during(isCalm ? 5 : 8.5, (k) => {
    night.wave = 760 * k ** 2.5 + 8 * k;
    night.many = smooth(k * 1.1);
    night.dusk = mix(0.72, 0.42, smooth(k));
    stage.print.flash.value = 0.05 * Math.sin(clamp(k * 3) * Math.PI);
  });
  hear.shore(0.4, 0.3);
  await film.wait(1.8);
  await fishing();
}

async function fishing() {
  act("catch");
  hand.canCatch = true;
  sound.mood("home", { loud: 0.6, open: 1200, seconds: 3 });
  void words.say("catch", { seconds: Infinity });
  await handOr(() => caught > 0, () => take(nextFish()), 6);
  // Stays as long as somebody goes on catching. Left alone, it shows two.
  let isEnough = false;
  while (!isEnough) {
    const before = [caught, changes].join();
    await film.wait(4.6);
    // Whoever caught it by hand may read in peace.
    await film.until(() => film.idle > 10 || [caught, changes].join() !== before, 40);
    if ([caught, changes].join() !== before) continue;
    if (flight.to) letGo(), await film.wait(1.7);
    if (caught < 2) take(nextFish());
    else isEnough = true;
  }
  hand.canCatch = false;
  if (flight.to) letGo();
  await film.until(() => !guest.isShown, 3);
  await farewell();
}

async function farewell() {
  act("name");
  sound.mood("open", { loud: 0.6, open: 1000, seconds: 2 });
  await words.say("anew", { seconds: 5 });
  await film.wait(0.8);
  await words.say("name", { seconds: 3.4 });
  bay.swarm.uniforms.breath.value.set(mine.at.x, mine.at.y, mine.at.z, film.time);
  hear.many(3);
  await words.say("account", { seconds: 4.4 });
  // The own lantern rises out of the others and is a star again.
  act("star");
  const from = mine.at.clone();
  const { sig, id } = film.event;
  const last = words.of("truth_");
  last[1] = `${last[1]} ${sig.slice(0, 16)}…${sig.slice(-8)}`;
  film.id = id;
  void film.during(6, (k) => {
    mine.at.set(from.x, from.y + smoother(k) * 3.1, from.z);
    mine.glow = 1 + k * 0.6;
  });
  await film.wait(2.6);
  await words.end({ from: starOf(mine) });
}

// For the tour: what is so, and where things are on the screen.
Object.assign(film, {
  tries: 0,
  caught: 0,
  slips: () => slips.map(({ box }) => { const r = box.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, wide: r.width, text: box.textContent }; }),
  bead: beadAt,
  letter: (i, one = lantern.active) => project(one.spotOf(i)),
  text: (one = lantern.active) => said.get(one)?.now.join(""),
  whole: (one = lantern.active) => ({ holds: isWhole(one), tied: one.tie, light: one.light }),
  fish: () => { const i = nextFish(); return { ...project(bay.spotOf(i, film.time).add(V(0, 0.45, 0))), i }; },
  voices: () => voices.filter(Boolean).length,
  isOver: () => Boolean(words.isOver),
  bytesToHex,
  stage,
  mine,
  guest,
  night,
  go,
});
globalThis.film = film;
film.start();
await film.wait(0);
await begin();
