// Hold This. There is one gesture in this film: to hold. First it is in vain, then it is the strongest thing one can do.
import { clamp, createFilm, follow, isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { sound } from "../../shared/together/sound.js";
import { opening, skip } from "../../shared/together/star.js";
import { createWords } from "../../shared/together/words.js";
import { LINES } from "./words.js";
import { body, castLight, coin, ice, putCoin, upload } from "./year/coin.js";
import { buildHand, hand, palmAt } from "./year/hand.js";
import { ages, buildLife, drawLife, HOLE, life, stepLife } from "./year/life.js";
import { SIZE, HALF } from "./year/melt.js";
import { camera, draw, fit, lens, screen, shadowed, THREE, world } from "./year/stage.js";
import { snowAt } from "./year/hand.js";
import { drops, works } from "./year/things.js";
import * as voice from "./year/voice.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
await buildHand();
buildLife();

const button = document.querySelector("#hold");
const labels = document.querySelector("#ages");
const PALM = V(0.08, palmAt(0.08, -0.38) - 0.005, -0.38);
const LEAN = V(-0.015, 1, 0.075).normalize();

// ---------------------------------------------------------------- the hand of the person
let isPressed = false;
let isAlone = false;
/** Whoever does nothing sees the film hold by itself. */
const AFTER = 9;
let grip = 0;
let isAsked = false;
/** How long the frame around the picture still shows where a key goes. */
let framed = 0;
const holding = () => isPressed || isAlone;
const press = () => ((isPressed = true), (isAlone = false));
const release = () => (isPressed = false);
button.addEventListener("pointerdown", (event) => {
  if (event.button > 0) return;
  button.setPointerCapture(event.pointerId);
  press();
});
for (const kind of ["pointerup", "pointercancel", "lostpointercapture", "blur"]) button.addEventListener(kind, release);
addEventListener("keydown", (event) => {
  if (!event.repeat) framed = 2.2;
  if (event.target !== button && event.target !== document.body) return;
  if (event.key !== " " && event.key !== "Enter") return;
  event.preventDefault();
  if (!event.repeat) press();
});
addEventListener("keyup", (event) => (event.key === " " || event.key === "Enter") && release());
addEventListener("blur", release);
addEventListener("contextmenu", (event) => event.preventDefault());

// ---------------------------------------------------------------- the camera
/** From, to, how much must fit in height and in width (degrees), what is sharp, how strong the lens is, where shadows are needed. */
const SHOTS = {
  macro: { from: V(0.35, 2.75, 2.55), to: V(0.08, -0.12, -0.36), high: 31, wide: 34, sharp: 0, lens: 1.0, near: 7 },
  meet: { from: V(-0.7, 3.5, 6.9), to: V(0.75, 0.05, -1.3), high: 37, wide: 33, sharp: 0.3, lens: 0.8, near: 11, thin: 0.52 },
  visit: { from: V(-1.5, 1.55, 3.3), to: V(0.62, 0.06, -0.45), high: 33, wide: 34, sharp: 0.1, lens: 1.0, near: 9, thin: -0.28 },
  work: { from: V(-4.9, 2.1, -0.1), to: V(-3.0, -0.25, -5.0), high: 38, wide: 30, sharp: 0, lens: 0.7, near: 12, thin: -0.6 },
  market: { from: V(-4.6, 4.7, 5.0), to: V(-1.75, -0.1, -3.7), high: 45, wide: 48, sharp: 4.5, lens: 0.45, near: 16, thin: 0.95 },
  hose: { from: V(-4.0, 1.9, -0.9), to: V(-5.5, -0.05, -6.2), high: 36, wide: 32, sharp: 0, lens: 0.6, near: 12 },
  rush: { from: V(-6.2, 3.1, 2.7), to: V(-1.7, -0.15, -3.0), high: 46, wide: 50, sharp: 1.5, lens: 0.6, near: 14, thin: 1.15 },
  fall: { from: V(-0.3, 1.35, 5.2), to: V(0.1, 1.0, -0.4), high: 44, wide: 34, sharp: 0, lens: 0.9, near: 14 },
  plant: { from: V(0.5, 2.2, 5.4), to: V(1.75, 0.15, -2.8), high: 37, wide: 39, sharp: 2.2, lens: 0.7, near: 12, thin: -0.3 },
  grow: { from: V(1.75, 2.0, 7.2), to: V(1.5, 1.2, -4.0), high: 46, wide: 38, sharp: 3, lens: 0.42, near: 17, thin: 0.35 },
  bench: { from: V(3.15, 0.62, 0.55), to: V(2.72, 0.42, -3.4), high: 33, wide: 24, sharp: 0, lens: 0.75, near: 12 },
  spring: { from: V(1.75, 2.05, 8.2), to: V(1.4, 1.85, -4.6), high: 50, wide: 41, sharp: 3, lens: 0.38, near: 19, thin: 0.6 },
  gift: { from: V(-1.5, 1.72, 3.15), to: V(0.78, 0.14, -0.6), high: 35, wide: 35, sharp: 0.1, lens: 1.0, near: 12, thin: -0.14 },
};
// How far the camera steps aside on a narrow screen.
for (const one of Object.values(SHOTS)) one.thin ??= 0;
const eye = { from: SHOTS.macro.from.clone(), to: SHOTS.macro.to.clone(), high: 31, wide: 34, sharp: 0, lens: 1, near: 7, thin: 0 };
let shot = SHOTS.macro;
let pace = 1;
let shake = 0;
/** Goes to another place, slower for a small pace. */
function look(name, speed = 1) {
  shot = SHOTS[name];
  pace = speed;
  if (speed === Infinity || (isCalm && speed > 2)) for (const [key, value] of Object.entries(shot)) value.isVector3 ? eye[key].copy(value) : (eye[key] = value);
}
const speedOf = { now: 0 };
function moveEye(dt) {
  speedOf.now = follow(speedOf.now, Math.min(pace, 9), dt, 1.6);
  const k = 1 - Math.exp(-dt * speedOf.now);
  eye.from.lerp(shot.from, k);
  eye.to.lerp(shot.to, k);
  for (const key of ["high", "wide", "sharp", "lens", "near", "thin"]) eye[key] = mix(eye[key], shot[key], k);
  shake = follow(shake, 0, dt, 3.4);
}
function setCamera(time) {
  const breath = isCalm ? 0 : 1;
  camera.position.copy(eye.from);
  camera.position.x += (Math.sin(time * 0.31) * 0.03 + Math.sin(time * 41) * shake * 0.05) * breath;
  camera.position.y += (Math.sin(time * 0.23 + 1) * 0.025 + Math.sin(time * 37 + 2) * shake * 0.05) * breath;
  const [w, h] = [screen.size.value.x, screen.size.value.y];
  const aside = eye.thin * smooth((1.1 - w / h) / 0.5);
  camera.position.x += aside;
  camera.lookAt(eye.to.x + aside, eye.to.y, eye.to.z);
  const high = (Math.tan((eye.wide * Math.PI) / 360) * h) / w;
  camera.fov = (Math.max(Math.atan(high), (eye.high * Math.PI) / 360) * 360) / Math.PI;
  lens.focus.value = eye.from.distanceTo(eye.to) + eye.sharp;
  lens.wide.value = eye.lens;
  shadowed.wide = eye.near;
  shadowed.at.set(0.6, 0, 1.5 - eye.near * 0.68);
}

// ---------------------------------------------------------------- the coin
const it = { at: PALM.clone(), lean: LEAN.clone(), turn: 0, size: 1, isThere: true };
const share = (years) => 1 / 1.02 ** years;
/** What is being held at the moment, and for how long. */
let task;
const keep = (points, h) => {
  // Straight between the points, round at them.
  let i = 0;
  while (i < points.length - 2 && h > points[i + 1][0]) i++;
  const [[a, x], [b, y]] = [points[i], points[i + 1]];
  return mix(x, y, clamp((h - a) / (b - a)));
};

const HEARD = { drop: 0, heart: 0, saw: 0, stone: 0, tree: 0, chord: "" };
const DROPS = Array.from({ length: 5 }, (_, i) => ({ angle: 1.57 + [0, -0.75, 0.7, 1.5, -1.45][i], size: 0, fall: -1, wait: i * 0.9, pace: 0.7 + ((i * 7) % 5) * 0.12 }));
const beads = Array.from({ length: 58 }, (_, i) => {
  const a = i * 2.39996;
  const r = 1.30 + ((i * 29) % 31) / 31 * 0.95;
  return { x: PALM.x + Math.cos(a) * r, z: PALM.z + Math.sin(a) * r * 1.15, size: 0.016 + (((i * 47) % 23) / 23) ** 2.6 * 0.062, from: ((i * 13) % 58) / 58 };
});
let wetness = 0;
/** How far the ice reaches in a direction, looked up in the field. */
function edgeAt(angle) {
  for (let r = 1.2; r > 0.05; r -= 0.02) {
    const [u, v] = [Math.cos(angle) * r, Math.sin(angle) * r];
    const i = Math.floor(((v + HALF) / (2 * HALF)) * SIZE) * SIZE + Math.floor(((u + HALF) / (2 * HALF)) * SIZE);
    if (ice.top[i] + ice.bot[i] > 0.03) return r;
  }
  return 0;
}
const isMelting = () => it.isThere && coin.kept.value < 0.5;
function stepWater(dt) {
  const left = isMelting() ? ice.left : 0;
  hand.ring.value.z += dt * 0.75;
  hand.ring.value.w = follow(hand.ring.value.w, 0, dt, 1.7);
  if (!isMelting() || left < 0.02) return;
  for (const one of DROPS) {
    if (one.fall < 0) {
      one.wait -= dt * (life.ice > 0 || task ? 0.35 + grip * 1.1 : 0.12);
      if (one.wait > 0) continue;
      one.size += dt * one.pace * (0.25 + grip * 0.75);
      if (one.size > 1) one.fall = 0;
    } else {
      one.fall += dt * 3.2;
      if (one.fall < 1) continue;
      const r = edgeAt(one.angle);
      hand.ring.value.set(it.at.x + Math.cos(one.angle) * (r + 0.1), it.at.z + Math.sin(one.angle) * (r + 0.1), 0, 1);
      voice.drip(0.10 + grip * 0.10);
      Object.assign(one, { size: 0, fall: -1, wait: 0.5 + one.pace * 1.6 });
    }
  }
}
function drawWater() {
  const isWet = coin.kept.value < 0.5 ? 1 : 0;
  if (it.isThere && isWet && it.size > 0.99) for (const one of DROPS) {
    if (one.size < 0.05) continue;
    const r = edgeAt(one.angle);
    const s = 0.064 * smooth(one.size) ** 0.6;
    const fall = Math.max(0, one.fall);
    const x = it.at.x + Math.cos(one.angle) * (r - 0.01 + s * 0.45);
    const z = it.at.z + Math.sin(one.angle) * (r - 0.01 + s * 0.45);
    drops.add(x, Math.max(palmAt(x, z), it.at.y + 0.15) + 0.02 - fall * fall * 0.12, z, s * (1 - fall * 0.4), [1, 1.15 + fall * 0.5, 1]);
  }
  for (const one of beads) {
    const k = smooth((wetness - one.from * 0.7) / 0.3) * isWet;
    if (k > 0.02) drops.add(one.x, palmAt(one.x, one.z) + one.size * 0.16, one.z, one.size * k, [1, 0.62, 1]);
  }
}
function setWater(amount) {
  wetness = amount;
  hand.water.value = amount > 0.005 ? palmAt(PALM.x, PALM.z) + 0.02 + 0.125 * amount ** 0.6 : -9;
  hand.wetAt.value.set(PALM.x + 0.02, PALM.z + 0.22, 0, 0);
  hand.wetWide.value = 0.55 + 1.02 * amount ** 0.55;
}

// ---------------------------------------------------------------- the clock
let sunWay = 0;
/** Where the sun stands over the market, so that it does not blind who looks at the ice. */
const SIDE = -0.78;
let late = 0;
let blink = 0;
let flow = 1;
let music = 0;
let speed = 0;
const film = createFilm({
  highest: 2,
  lowest: 0.5,
  resize: fit,
  step(dt, time) {
    framed = Math.max(0, framed - dt);
    button.style.setProperty("--seen", Math.min(1, framed * 2.5).toFixed(2));
    if (isPressed) film.touched();
    if (film.idle > AFTER && isAsked && !isPressed) isAlone = true;
    const on = holding() && isAsked;
    // The fingers want to close when nobody helps them.
    const want = isAsked && !on && !isCalm ? smooth(film.idle / 5) * (0.5 + 0.5 * Math.sin(film.idle * 1.6)) * 0.22 : 0;
    grip = follow(grip, on ? 1 : want, dt, on ? 7 : 4.5);
    hand.curl.value = grip * 0.62 + Math.sin(time * 0.7) * 0.012 + (life.isKept ? Math.sin(time * 1.25) * 0.022 : 0);
    if (on && task) task.h += dt;
    task?.go(task.h, dt, on);
    speed = task && on ? 1 : 0;
    flow = follow(flow, life.isKept && task && !on ? 0 : 1, dt, 5);
    life.flow = flow;
    // The light in it breathes with the hand.
    coin.glint.value = life.isKept && !isCalm ? (time * 0.2) % 1.5 : -1;
    world.time.value += dt * mix(0.25, 1, flow);
    stepLife(dt);
    stepWater(dt);
    moveEye(dt);
    sing(dt, on);
    const way = life.isKept ? Math.sin(life.kept * 0.55) * 0.34 * (1 - late) : life.runners > 0 ? SIDE : Math.sin(life.ice * 0.32) * 0.42;
    sunWay = follow(sunWay, way, dt, 1.4);
    const up = mix(0.66, 0.40, late);
    const a = -0.88 + sunWay + late * 0.10;
    world.sun.value.set(Math.cos(a) * Math.sqrt(1 - up * up), up, Math.sin(a) * Math.sqrt(1 - up * up)).normalize();
    world.sunIs.value.setRGB(mix(0.98, 1.16, late), mix(0.93, 0.86, late), mix(0.84, 0.56, late));
    world.skyLow.value.setRGB(mix(1.02, 1.28, late), mix(1.07, 1.13, late), mix(1.1, 0.98, late));
    world.skyHigh.value.setRGB(mix(0.13, 0.30, late), mix(0.33, 0.55, late), mix(0.54, 0.84, late));
    const blue = life.isKept ? smooth(life.kept / 2) : 0;
    world.steep.value.set(mix(1.55, 3.0, blue), mix(0.1, 0.34, late));
    lens.warm.value = late * 0.8;
    lens.rich.value = blue;
    lens.white.value = blink;
  },
  draw() {
    setCamera(film.time);
    drops.begin();
    drawLife();
    drawWater();
    drops.end();
    body.visible = it.isThere && (coin.kept.value > 0.5 || ice.left > 0.002);
    putCoin(it.at, it.lean, it.turn, it.size);
    world.coinIs.value = body.visible ? 1 : 0;
    upload();
    draw(body.visible ? castLight : undefined);
    writeAges();
  },
});

// ---------------------------------------------------------------- what is heard
const YEARS = [[0, "alone", 0.0], [0.9, "alone", 0.32], [3, "night", 0.4], [6, "open", 0.48], [9.5, "warm", 0.52], [13, "lift", 0.56], [16.5, "hope", 0.58], [19.6, "warm", 0.45], [20.5, "alone", 0.13], [22.4, "night", 0.3], [24.5, "open", 0.5], [27, "warm", 0.62], [29.5, "lift", 0.72], [32, "hope", 0.85], [34.35, "home", 0.9]];
function sing(dt, on) {
  voice.rush(dt, life.isKept ? 0 : music, life.hurry);
  voice.hosing.set({ loud: life.isKept ? 0 : life.hose * 0.05 });
  voice.wind.set({ loud: life.isKept ? 0.05 : 0.035, frequency: 260 + 200 * flow }, 0.8);
  if (on && task) {
    HEARD.heart -= dt;
    if (HEARD.heart < 0) {
      HEARD.heart = life.isKept ? 1.5 : 1.05;
      voice.heart(life.isKept ? 0.16 : 0.24);
    }
  }
  if (life.sawing > 0.5 && on && Math.floor(life.time * 3.5) !== HEARD.saw) voice.pull((HEARD.saw = Math.floor(life.time * 3.5)) % 2);
  if (!life.isKept || !task) return;
  const [, chord, loud] = YEARS.findLast(([from]) => life.kept >= from);
  const name = `${chord}${on}`;
  if (name !== HEARD.chord) {
    HEARD.chord = name;
    if (on) sound.mood(chord, { loud, open: 420 + life.kept * 42, seconds: 1.1 });
    else sound.mood(chord, { loud: loud * 0.35, open: 240, seconds: 0.5 });
  }
  const stones = Math.floor((works.bridge.value - 1.42) * 17);
  if (stones > HEARD.stone) voice.stone((HEARD.stone = stones));
  const trees = life.kept > 2.5 ? Math.floor((life.kept - 2.5) * 3.2) : 0;
  if (trees > HEARD.tree && life.kept < 20.2) voice.sprout((HEARD.tree = trees));
}

// ---------------------------------------------------------------- how old they are
const tags = new Map();
const v = new THREE.Vector3();
let isNumbered = false;
function writeAges() {
  const seen = new Set();
  const places = [];
  for (const { key, at, age, show } of ages) {
    let tag = tags.get(key);
    if (!tag) tags.set(key, (tag = labels.appendChild(document.createElement("span"))));
    seen.add(key);
    v.copy(at).applyMatrix4(screen.view.value);
    const far = camera.position.distanceTo(at);
    if (tag.textContent !== String(age)) tag.textContent = age;
    tag.style.opacity = isNumbered && v.z < 1 && Math.abs(v.x) < 0.97 ? show * clamp((14.5 - far) / 2.5) : 0;
    places.push({ tag, show, x: ((v.x + 1) / 2) * film.W, y: ((1 - v.y) / 2) * film.H });
  }
  // Two who stand close to each other get their numbers side by side.
  const size = clamp(film.W * 0.017, 17, 24);
  places.sort((a, b) => a.x - b.x);
  for (let i = 1; i < places.length; i++) {
    const [a, b] = [places[i - 1], places[i]];
    if (Math.abs(a.y - b.y) > size * 1.5) continue;
    const push = Math.max(0, size * 1.75 - (b.x - a.x)) * smooth(Math.min(a.show, b.show)) * 0.5;
    a.x -= push;
    b.x += push;
  }
  for (const { tag, x, y } of places) tag.style.transform = `translate(${x}px, ${y}px)`;
  for (const [key, tag] of tags) if (!seen.has(key)) tag.style.opacity = 0;
}

// ---------------------------------------------------------------- the film
const speaking = createWords(film, sound, LINES, (_, lines) => {
  button.setAttribute("aria-label", lines.hold);
});
let turn = 0;
/** Whoever jumps in the film leaves the old way for good. */
const path = () => {
  const mine = turn;
  return (promise) => promise.then((value) => (mine === turn ? value : new Promise(() => {})));
};
const say = (key, options) => speaking.say(key, options);
/** Waits until something has been held for so many seconds. go(h) moves the picture. */
async function held(on, seconds, go) {
  isAsked = true;
  task = { h: 0, go: (h, dt, is) => go(Math.min(h, seconds), dt, is) };
  const mine = task;
  await on(film.until(() => mine.h >= seconds));
  isAsked = false;
  task = undefined;
}
function calmDown() {
  Object.assign(life, { ice: 0, kept: 0, isKept: false, hurry: 0, runners: 0, hose: 0, pair: 1, visit: 0, ida: 1, saw: 0, sawing: 0, open: 0, pond: 0, flow: 1 });
  Object.assign(it, { at: PALM.clone(), lean: LEAN.clone(), turn: 0, size: 1, isThere: true });
  coin.kept.value = coin.light.value = 0;
  late = blink = music = shake = 0;
  isAsked = false;
  isNumbered = false;
  task = undefined;
  setWater(0);
  speaking.hush();
}
const onScreen = (at = it.at, size = 60) => {
  v.copy(at).applyMatrix4(screen.view.value);
  return { x: ((v.x + 1) / 2) * film.W, y: ((1 - v.y) / 2) * film.H, size };
};

const acts = {
  /** The light freezes into a coin, and somebody asks you to hold it. */
  async coin(on, isFirst) {
    calmDown();
    look("macro", Infinity);
    ice.fresh();
    ice.freeze(0.02);
    coin.light.value = 1;
    const first = V(PALM.x, PALM.y + 0.26, PALM.z);
    if (isFirst) await on(opening(film, { to: () => onScreen(first, Math.min(film.W, film.H) * 0.34) }));
    else skip();
    voice.freeze();
    void on(film.wait(0.9)).then(() => say("ask", { seconds: Infinity }));
    sound.mood("night", { loud: 0.28, open: 900, seconds: 2 });
    await on(film.during(1.9, (k) => {
      ice.freeze(mix(0.02, 1, smooth(k) ** 0.8));
      coin.light.value = 1 - smooth((k - 0.35) / 0.65);
    }));
    ice.fresh();
    isAsked = true;
    let said = 0;
    await held(on, 15.5, (h, dt, is) => {
      life.ice = keep([[0, 0], [1.2, 0.4], [6, 7], [15.5, 35.05]], h);
      ice.melt(share(life.ice));
      setWater(1 - ice.left);
      if (said === 0 && is && h > 0.6) (said = 1), speaking.hush();
      if (said === 1 && h > 4.6) (said = 2), look("meet", 0.75), (isNumbered = true), sound.mood("open", { loud: 0.36, open: 800, seconds: 2 });
      if (said === 2 && h > 6.6) (said = 3), void say("her");
      if (said === 3 && h > 12) (said = 4), sound.mood("tense", { loud: 0.3, open: 600, seconds: 2.5 });
    });
    acts.after = undefined;
    // She has grown. She comes to get it.
    sound.mood("alone", { loud: 0.2, open: 500, seconds: 1.5 });
    look("visit", 0.6);
    await on(film.during(4.6, (k) => (life.visit = smooth(k))));
    await on(film.wait(0.5));
    await on(say("half"));
    voice.drip(0.24, 66);
    await on(film.wait(0.7));
    await on(say("wrong"));
    await on(film.wait(0.4));
    await on(film.during(0.7, (k) => (blink = smoother(k))));
  },
  /** Work, hold, gone. And again, faster. */
  async hurry(on) {
    calmDown();
    skip();
    blink = 1;
    life.pair = 0;
    life.runners = 1;
    life.hurry = 0.12;
    life.sawing = 1;
    sunWay = SIDE;
    life.pond = 0.8;
    it.isThere = false;
    setWater(0.5);
    look("work", Infinity);
    sound.mood("open", { loud: 0.2, open: 700, seconds: 1 });
    void film.during(0.9, (k) => ((blink = 1 - smoother(k)), (music = k * 0.6)));
    await on(film.wait(0.6));
    void say("work", { seconds: 4.4 });
    const rounds = [[3.6, 4.4, 1], [2.4, 2.9, 0.92], [1.5, 1.8, 0.83], [1.0, 1.15, 0.74]];
    for (const [i, [work, melt, size]] of rounds.entries()) {
      life.saw = life.open = 0;
      life.sawing = 1;
      if (i) look(i === 1 ? "hose" : "rush", 1.7);
      if (i === 1) void film.during(work, (k) => (life.hose = Math.max(0.01, smooth(k * 1.6)))), void say("hose", { seconds: 4 });
      await held(on, work, (h) => (life.saw = h / work));
      ice.fresh();
      life.open = 1;
      Object.assign(it, { isThere: true, size: 1 });
      voice.swish();
      look(i > 1 ? "rush" : "market", 2.1);
      const from = V(HOLE[0], snowAt(...HOLE) + 0.1, HOLE[1]);
      await on(film.during(i ? 0.6 : 0.95, (k) => {
        const e = smooth(k);
        it.at.lerpVectors(from, PALM, e);
        it.at.y += Math.sin(k * Math.PI) * 2.1;
        it.size = mix(0.62, size, e);
        const a = (1 - e) * (isCalm ? 0 : Math.PI * 2);
        it.lean.set(Math.sin(a) * 0.9 + LEAN.x, Math.cos(a) + 0.0001, Math.sin(a) * 0.4 + LEAN.z).normalize();
      }));
      it.at.copy(PALM);
      it.lean.copy(LEAN);
      voice.clink(0.26);
      grip = Math.max(grip, 0.3);
      if (i === 0) void say("quick", { seconds: 3.2 });
      const hurry = life.hurry;
      await held(on, melt, (h) => {
        const k = h / melt;
        ice.melt((1 - smooth(k * 0.9 + 0.02)) ** 1.1 * 0.98);
        if (k >= 1) ice.melt(0);
        setWater(0.35 + 0.65 * k);
        life.hurry = mix(hurry, [0.38, 0.62, 0.85, 1][i], smooth(k));
        if (i) (life.pond = Math.max(life.pond, mix(0.8, 1.25, (i - 1 + k) / 3)));
        music = 0.7 + life.hurry * 0.5;
      });
      voice.drip(0.3, [81, 78, 74, 66][i]);
      it.isThere = false;
    }
  },
  /** Everything stops. Something falls into the open hand, and it does not melt. */
  async kept(on) {
    const wasRunning = life.hurry > 0.5;
    calmDown();
    skip();
    Object.assign(life, { runners: 1, isKept: true, pair: 0, hurry: 0 });
    it.isThere = false;
    setWater(0.55);
    look(wasRunning ? "rush" : "fall", Infinity);
    HEARD.stone = HEARD.tree = 0;
    HEARD.chord = "";
    sound.hush(0.08);
    await on(film.wait(1.3));
    look("fall", 1.5);
    await on(film.wait(1.7));
    ice.fresh();
    coin.kept.value = 1;
    coin.light.value = 1;
    it.isThere = true;
    it.size = 1;
    await on(film.during(1.25, (k) => {
      it.at.copy(PALM).setY(PALM.y + 8.5 * (1 - k * k));
      const a = (1 - k) * (isCalm ? 0 : 1.6);
      it.lean.set(Math.sin(a) + LEAN.x, Math.cos(a), LEAN.z).normalize();
      it.turn = (1 - k) * (isCalm ? 0 : 2.4);
    }));
    it.at.copy(PALM);
    it.lean.copy(LEAN);
    it.turn = 0;
    voice.land();
    shake = 1;
    void film.during(3, (k) => (coin.light.value = mix(1.15, 0.4, smooth(k))));
    grip = 0.55;
    void film.during(1.4, (k) => setWater(0.55 * (1 - smooth(k))));
    look("macro", 0.9);
    life.pair = 0;
    await on(film.wait(2.2));
    void film.during(1, (k) => (life.pair = k));
    void say("ask", { seconds: Infinity });
    await acts.years(on);
  },
  /** The years. From `from` seconds of holding on, for whoever jumps in. */
  async years(on, from = 0) {
    const points = [[0, 0], [6.2, 0], [9.5, 1.2], [17, 6.2], [25, 13], [31, 19.4], [34, 20.75], [38.2, 21.25], [42, 21.75], [46, 24.6], [52, 31.8], [57, 34.3], [60, 35]];
    let said = from ? 2 : 0;
    let away = 0;
    let cut = "";
    const see = (name, pace_) => name !== cut && ((cut = name), look(name, from ? Infinity : pace_));
    isAsked = true;
    task = {
      h: from,
      go(h, dt, is) {
        life.kept = keep(points, h);
        life.pair = Math.max(life.pair, from ? 1 : 0);
        isNumbered = h > 7;
        late = smooth((h - 50) / 8);
        if (said === 0 && is && h > 0.5) (said = 1), speaking.hush();
        if (said === 1 && h > 2.6 && !from) (said = 2), void say("nothing", { seconds: 3.2 });
        if (h > 57.0 && said < 9) (said = 9), voice.bloom();
        if (h < 6.4) see("macro", 1);
        else if (h < 15.5) see("plant", 0.55);
        else if (h < 28.5) see("grow", 0.42);
        else if (h < 42.6) see("bench", 0.5);
        else if (h < 47.5) see("grow", 0.34);
        else see("spring", 0.4);
        from = 0;
        away = is ? 0 : away + dt;
        if (away > 2.2 && away - dt <= 2.2 && h > 7) void say("waits", { seconds: 4 });
      },
    };
    const mine = task;
    await on(film.until(() => mine.h >= 60));
    isAsked = false;
    task = undefined;
  },
  /** It is still there. */
  async gift(on, isJump) {
    if (isJump) {
      calmDown();
      skip();
      ice.fresh();
      Object.assign(life, { runners: 1, isKept: true, kept: 35 });
      coin.kept.value = late = 1;
      coin.light.value = 0.4;
      isNumbered = true;
      look("spring", Infinity);
      await on(film.wait(0.5));
    }
    sound.mood("home", { loud: 0.7, open: 1500, seconds: 1 });
    await on(film.wait(3.2));
    look("gift", 0.42);
    await on(film.during(6.2, (k) => (life.visit = smooth(k))));
    sound.mood("warm", { loud: 0.45, open: 900, seconds: 2 });
    await on(film.wait(2.6));
    await on(say("build"));
    await on(film.wait(0.6));
    look("spring", 0.3);
    sound.mood("home", { loud: 0.5, open: 1100, seconds: 3 });
    await on(film.wait(3.4));
    await on(say("question", { seconds: 5 }));
    button.hidden = true;
    isNumbered = false;
    await on(film.during(1.2, (k) => (coin.light.value = 0.4 + k * 1.6)));
    void film.during(1.2, (k) => (coin.light.value = 2 * (1 - k)));
    await on(speaking.end({ from: () => onScreen(V(PALM.x, PALM.y + 0.25, PALM.z), Math.min(film.W, film.H) * 0.12) }));
  },
};
const ORDER = ["coin", "hurry", "kept", "gift"];
async function play(name = "coin", isFirst = false) {
  turn++;
  const on = path();
  button.hidden = false;
  for (let i = ORDER.indexOf(name); i < ORDER.length; i++) {
    globalThis.ascent?.bookmark(ORDER[i]).catch(() => {});
    await acts[ORDER[i]](on, i === ORDER.indexOf(name) && (name === "gift" || isFirst));
  }
}

film.start();
let begins = "coin";
globalThis.ascent?.onSpot((spot) => ORDER.includes(spot) && spot !== "coin" && (film.time > 0.2 ? play(spot) : (begins = spot)));
void film.wait(0.05).then(() => play(begins, begins === "coin"));

globalThis.film = Object.assign(film, {
  /** For the tour. */
  hold: (is) => (is ? press() : release()),
  go: (name) => void play(name),
  /** Jumps into the years, after so many seconds of holding. */
  years(h) {
    turn++;
    const on = path();
    calmDown();
    skip();
    ice.fresh();
    Object.assign(life, { runners: 1, isKept: true });
    coin.kept.value = 1;
    coin.light.value = 0.4;
    HEARD.stone = HEARD.tree = 1e9;
    void acts.years(on, h).then(() => acts.gift(on)).catch(console.error);
  },
  state: () => ({ ice: life.ice, left: ice.left, kept: life.kept, isKept: life.isKept, h: task?.h, isAsked, grip, visit: life.visit, bridge: works.bridge.value, isAlone, line: document.querySelector("#together-line.shown")?.textContent, isOver: Boolean(speaking.isOver) }),
  SHOTS, look, life, coin, world, lens, hand, eye,
});
