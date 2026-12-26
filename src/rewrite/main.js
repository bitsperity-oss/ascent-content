// Take It Back: a payment in an old page, and everything that stands on top of it.
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, outBack, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { sound } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import { performanceOf } from "../../shared/together/typeset.js";
import { branches, intervals, stakes } from "./canopy.js";
import { consequences, foundFor, hashOf, isValid, last, PIZZA, TRUE } from "./chain/blocks.js";
import { createLocks, WHEELS } from "./chain/locks.js";
import { air, bar, crumbs, dome, HIGH, letters, otherTowers, ownTower, SHOWN, WIDE } from "./chain/tower.js";
import { towerShutter } from "./chain/shutter.js";
import { voice } from "./chain/voice.js";
import { createYard } from "./chain/yard.js";
import { spoken } from "./lines.js";
import times from "./voice.json";

const TOP = 560; // levels of the tower one flies past, for the 900,000 there are
const HEX = "0123456789abcdef";
const chance = (n) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

// ---------------------------------------------------------------- the stage

const canvas = document.querySelector("canvas");
const mist = document.querySelector("#mist");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setClearColor(0xdcd8d1);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdcd8d1, 0, 60);
const camera = new THREE.PerspectiveCamera(34, 1, 0.3, 2000);
const streak = towerShutter(renderer, camera, HIGH);
const glyphs = await letters();
const own = ownTower(glyphs);
const isSmall = Math.min(innerWidth, innerHeight) < 600;
const others = otherTowers(isSmall ? 700 : 1700, isSmall ? 9.5 : 8.6);
const gold = bar(glyphs);
const strangers = Array.from({ length: 40 }, () => Object.assign(bar(), { visible: false }));
const dust = crumbs();
const locks = createLocks(SHOWN);
const yard = createYard();
yard.group.scale.setScalar(0.62);
yard.show();
gold.add(yard.glow);
scene.add(dome(camera), own.mesh, others.group, gold, ...strangers, locks.group, dust.points, yard.group, ...yard.lights);

const view = { far: 10 };
/** Where one looks and from where. open: from 0, among the blocks, to 1, over all towers. */
const eye = { x: 0, y: 0, yaw: 0.4, pitch: 0.2, far: 0.5, open: 0 };

const S = {
  isFree: true, // the payment is not in its block yet
  pull: 0, // 0 it lies in the block, 1 it is out
  digit: 0, // 1: the first digit has become a zero
  hover: 0, // how high the page hangs over the tower
  isBlank: true, // the page has no seal yet
  spin: 0, // the digits of its seal are still turning
  heat: 0, // of the page with the payment
  forging: 0,
  broken: -1, // up to this level nothing fits any more
  whole: Infinity, // from this level on everything fits again
  ownTop: -1,
  othersTop: -1,
  fell: 9, // seconds since the others got their newest page
  answer: 0,
  shake: 0,
  jolt: 0,
  wind: 0,
  speed: 0,
  distance: 0,
  glow: new Map(), // light of single joints
  safer: 0,
  lock: { shut: 0, spin: 0, isThere: false }, // of the page with the payment. Before step two nobody knows of locks, and there are none
  latest: new Map(), // locks of the newest pages, as long as they turn
  isTrying: false, // a mechanical illustration of many attempts
  crossed: 0, // how far the one person has struck the payment out
};
let changed; // the seals that follow from the change
let act = "opening";
// ---------------------------------------------------------------- what moves

/** The real number of a level. In between they rush by. */
function heightOf(level) {
  if (level < 60) return PIZZA + level;
  if (level > TOP - 60) return last - (TOP - level);
  return Math.round(mix(PIZZA + 60, last - 60, (level - 60) / (TOP - 120)));
}
function hashAt(level) {
  const height = heightOf(level);
  const isWrong = level >= 0 && level <= S.broken && level < S.whole;
  if (isWrong && changed?.has(height)) return changed.get(height);
  if (!isWrong && TRUE.has(height)) return TRUE.get(height);
  // Nobody can read these: they pass at a thousand blocks a second.
  const zeros = isWrong ? 0 : Math.round(8 + 11 * clamp(level / TOP));
  let hash = "0".repeat(zeros);
  for (let i = zeros; i < 64; i++) hash += HEX[Math.floor(chance(level * 71.7 + i * 3.1 + (isWrong ? 9 : 0)) * 16)];
  return hash;
}
const number = (n) => Math.round(n).toLocaleString(words.language);

/** How far the wheels of a lock are turned to show the end of a number. */
const wheels = Array(WHEELS).fill(0);
function wheelsFor(nonce, spin) {
  for (let i = 0; i < WHEELS; i++) {
    const digit = Math.floor(nonce / 10 ** (WHEELS - 1 - i)) % 10;
    wheels[i] = (digit / 10) * Math.PI * 2 + spin * spin * (5 + i * 2.6) * (i % 2 ? -1 : 1);
  }
  return wheels;
}
const block = { x: 0, y: 0, z: 0, yaw: 0, roll: 0 };
/** The padlock of a page. An open one hangs in its page, and turns with it. */
function moveLock(row, level, age, isWrong, isHidden) {
  const own_ = level === 0 ? S.lock : S.latest.get(level);
  if (isHidden || !S.lock.isThere) return locks.hide(row);
  let shut = own_ ? own_.shut : isWrong ? 1 - outBack(age * 1.6, 2.4) : 1;
  if (level === 0 && S.isTrying) shut += 0.34 * Math.max(0, Math.sin(film.time * 7.5)) ** 6;
  const nonce = foundFor(heightOf(level)) ?? Math.floor(chance(level * 3.3) * 99999);
  locks.set(row, block, shut, wheelsFor(nonce, level === 0 && S.isTrying ? (isCalm ? 0.1 : Math.sqrt(film.time % 73)) : own_?.spin ?? 0));
}
/** A lock turns its wheels until the number is there, and snaps shut. */
async function shutLock(lock, seconds, loud = 0.3) {
  lock.shut = 0;
  let ticks = 0;
  await film.during(seconds, (k) => {
    lock.spin = 1.6 * (1 - k);
    if (loud && k * seconds * 14 > ticks) ticks++, sound.note("wood", 76 + (ticks % 3), { loud: 0.05 * (loud / 0.3) });
  });
  lock.spin = 0;
  await film.during(0.13, (k) => (lock.shut = k));
  lock.shut = 1;
  if (!loud) return;
  voice.snap(0);
  sound.note("ice", 74, { loud: loud * 0.6, wet: 0.7 });
}

const carried = Array(SHOWN).fill();
let lastCrack = 0;
function moveTower(time) {
  const first = Math.floor(eye.y / HIGH) - Math.floor(SHOWN * 0.42);
  for (let k = 0; k < SHOWN; k++) {
    const level = first + k;
    const row = ((level % SHOWN) + SHOWN) % SHOWN;
    const isZero = level === 0;
    const isWrong = level >= 0 && level <= S.broken && level < S.whole;
    let hash;
    if (isZero) hash = S.isBlank ? "" : S.digit > 0.5 && !(S.whole <= 0) ? changed.get(PIZZA) : TRUE.get(PIZZA);
    const signature = isZero ? `0${hash}${words.language}` : `${level}${isWrong}${words.language}`;
    if (carried[row] !== signature) {
      if (level > 0 && Math.abs(level * HIGH - eye.y) < 26 && carried[row] === `${level}${!isWrong}${words.language}` && time - lastCrack > 0.03) {
        (isWrong ? voice.crack : voice.snap)(clamp(level / 30));
        lastCrack = time;
      }
      carried[row] = signature;
      own.write(row, hash ?? hashAt(level), number(heightOf(level)).padStart(7).replace(/[^\d.,]/g, " "));
    }
    // Out of place by as much as it is out of order.
    const age = isWrong ? clamp((S.broken - level) / 3.2) : S.whole < Infinity ? 1 - clamp((level - S.whole) / 2.4) : 0;
    const loose = level > 0 ? (isWrong ? Math.sin(Math.min(1, age * 1.15) * 1.9) * 1.06 : smoother(age) * (level <= S.broken ? 1 : 0)) : 0;
    const n = level * 3.7;
    let y = level * HIGH;
    if (level >= S.ownTop + 1) y = isZero && S.hover > 0 ? y + S.hover : -900;
    else if (level > S.ownTop) {
      const t = S.ownTop - level + 1;
      const descent = S.latest.get(level)?.descent;
      y += descent ? (1 - t) * (1 + 0.46 * t) * descent : (1 - t * t) * 13;
    }
    const jolt = isZero ? S.forging * 0.012 * Math.sin(time * 61) * (isCalm ? 0 : 1) : 0;
    Object.assign(block, { x: (chance(n) - 0.5) * 0.62 * loose + jolt, y, z: (chance(n + 1) - 0.5) * 0.62 * loose, yaw: (chance(n + 2) - 0.5) * 0.36 * loose, roll: (chance(n + 3) - 0.5) * 0.022 * loose });
    moveLock(row, level, age, isWrong, y < -800);
    own.place.setXYZW(row, block.x, y, block.z, row);
    const light = (S.glow.get(level) ?? 0) + S.safer * clamp((S.ownTop - level) / 6) * 0.35;
    const held = S.latest.get(level)?.shut ?? 1;
    own.pose.setXYZW(row, block.yaw, block.roll, isZero ? S.heat + light : isWrong ? Math.max(0, 1 - age * 3) * 1.6 : 0.2 + 0.8 * held + light, isZero ? S.spin : isWrong && age < 1 ? 1 - age * 0.8 : held < 1 ? 1 : 0);
  }
  locks.done();
  own.place.needsUpdate = own.pose.needsUpdate = true;
  const { hole, open, hot } = own.material.uniforms;
  hole.value = first <= 0 ? 0 : -9;
  open.value = clamp(S.pull * 3);
  hot.value = Math.max(S.forging, S.pull > 0 && S.pull < 1.1 ? 0.35 : 0);
}
const slot = (pull) => ({ x: 0.55 + pull * 3.5, y: S.hover, z: 0 });
function moveBar(time) {
  gold.set.roll.value = smoother(S.digit);
  if (S.isFree) return;
  const { x, y, z } = slot(S.pull);
  const shiver = S.jolt * (Math.sin(time * 47) * 0.012 + Math.sin(time * 71) * 0.01) * (isCalm ? 0 : 1);
  gold.position.set(x + S.jolt * 0.07 * Math.max(0, Math.sin(time * 5)) ** 3, y + shiver, z);
  gold.rotation.set(0, 0, 0);
  gold.scale.setScalar(1);
  gold.set.slide.value = 0.52;
}

const film = createFilm({
  highest: isSmall ? 1.6 : 2,
  resize({ W, H, ratio }) {
    renderer.setPixelRatio(ratio);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    // The narrator's line stands below, so the middle of what happens lies above the middle of the window.
    camera.setViewOffset(W, H, 0, H * (W < H * 0.95 ? 0.1 : 0.085), W, H);
    const half = Math.tan((34 * Math.PI) / 360);
    view.far = Math.max(3.05 / half, 3.55 / (half * camera.aspect));
    dust.size.value = (H * ratio) / half;
  },
  step(dt, time) {
    S.fell += dt;
    S.shake = follow(S.shake, 0, dt, 4);
    S.answer = Math.max(0, S.answer - dt * 0.5);
    for (const [level, light] of S.glow) light < 0.01 ? S.glow.delete(level) : S.glow.set(level, light * Math.exp(-dt * 1.5));
    if (S.forging > 0.3 && Math.random() < dt * 7) {
      voice.strike();
      for (let i = 0; i < 3; i++) dust.throw([-0.92 + (Math.random() - 0.5) * 1.2, -0.2, 2.35], [(Math.random() - 0.5) * 5, 1 + Math.random() * 4, 1 + Math.random() * 3], 1, 0.7);
    }
    yard.update(dt);
    moveBar(time);
    moveTower(time);
    dust.move(dt);
    voice.turn(S.wind, S.forging);
    look(time);
    layTags();
  },
  draw() {
    if (film.isBlind) return;
    renderer.render(scene, camera);
    if (S.speed > 0) streak(S.speed, S.distance);
  },
});
const words = createWords(film, sound, spoken, () => queueMicrotask(name));
const teller = createTeller(film, sound, words, times);
const read = performanceOf(film, teller, words);
const { tell } = teller;
canvas.addEventListener("pointerdown", () => film.touched());

function look(time) {
  const lens = 34 + 16 * eye.open;
  if (Math.abs(camera.fov - lens) > 0.01) {
    camera.fov = lens;
    camera.updateProjectionMatrix();
  }
  air.sea.value = mix(Math.max(-12, eye.y - 27), eye.y - 27, eye.open);
  air.thick.value = mix(0.017 * Math.min(1, 10.5 / view.far), 0.0034, eye.open);
  air.time.value = time;
  scene.fog.far = mix(60, 320, eye.open);
  const breath = isCalm ? 0.2 : 1;
  const yaw = eye.yaw + Math.sin(time * 0.21) * 0.022 * breath;
  const pitch = eye.pitch + Math.sin(time * 0.17) * 0.012 * breath;
  const far = view.far * (film.isTall && eye.far > 1 ? 1 + (eye.far - 1) * 0.55 : eye.far);
  S.distance = Math.max(1, far - WIDE * 0.6);
  const tremble = S.shake * 0.06 * (isCalm ? 0 : 1);
  camera.position.set(eye.x + Math.sin(yaw) * Math.cos(pitch) * far + Math.sin(time * 71) * tremble, eye.y + Math.sin(pitch) * far + Math.sin(time * 83) * tremble, Math.cos(yaw) * Math.cos(pitch) * far);
  camera.lookAt(eye.x, eye.y, 0);
  camera.updateMatrixWorld();
  Object.assign(others.shared.top, { value: S.othersTop * HIGH + HIGH / 2 });
  others.shared.fall.value = S.fell;
  others.shared.answer.value = S.answer;
}

// ---------------------------------------------------------------- the ways of the camera

let way = 0;
function go(to, seconds, ease = smoother) {
  const mine = ++way;
  const from = { ...eye };
  return film.during(seconds, (k) => {
    if (mine !== way) return;
    for (const key of Object.keys(to)) eye[key] = mix(from[key], to[key], ease(k));
  });
}
/** The white air closes, `then` changes the place, and it opens again. */
async function through(then, to) {
  await film.during(0.5, (k) => (mist.style.opacity = smooth(k)));
  way++;
  hushTags();
  then();
  Object.assign(eye, to);
  await film.wait(0.12);
  void film.during(0.8, (k) => (mist.style.opacity = 1 - smooth(k)));
}
/** Up or down the whole tower. Whoever asked for less motion goes through the mist instead. */
async function fly(to, seconds) {
  if (isCalm) return through(() => {}, { open: 0, ...to });
  const mine = ++way;
  const from = { ...eye };
  const isUp = to.y > from.y;
  await film.during(seconds, (k) => {
    if (mine !== way) return;
    const e = smoother(k);
    for (const key of Object.keys(to)) eye[key] = mix(from[key], to[key], e);
    eye.open = clamp(eye.y / (TOP * HIGH)) ** 8;
    if (isUp) eye.pitch = mix(from.pitch, to.pitch, e) - 0.18 * Math.sin(e * Math.PI);
    // Analytic speed of the quintic ease, independent of display refresh.
    S.speed = Math.abs(to.y - from.y) * 30 * k * k * (1 - k) ** 2 / seconds;
    S.wind = Math.sin(k * Math.PI);
  });
  S.speed = 0;
  S.wind = 0;
}
const tall = (a, b) => (film.isTall ? a : b);
const FIELD = (level, more = {}) => ({ x: 0, y: level * HIGH, yaw: 1.06, pitch: 0.3, far: 3.1, open: 1, ...more });

// ---------------------------------------------------------------- what stands in the picture

const spot = new THREE.Vector3();
const seen = (x, y, z) => {
  spot.set(x, y, z).project(camera);
  return { x: ((spot.x + 1) * film.W) / 2, y: ((1 - spot.y) * film.H) / 2 };
};
/** The right edge of the own tower, from wherever one looks. */
const beside = (y) => seen(Math.cos(eye.yaw) * 2.7, y, -Math.sin(eye.yaw) * 2.7);
const inYard = (x, y, z) => () => {
  const { position, scale } = yard.group;
  return seen(position.x + x * scale.x, position.y + y * scale.x, position.z + z * scale.x);
};
/** Where the words for a padlock stand. */
const atLock = (level) => () => seen(tall(locks.at.x, -1.62), level * HIGH + tall(-0.98, -0.56), 2.3);
const atBar = (x = 0, y = 0, z = 0) => () => {
  const v = spot.set(x, y, z).applyMatrix4(gold.matrixWorld);
  return seen(v.x, v.y, v.z);
};

/** Words that belong to a thing: `at` says where it is, `side` on which side of it they stand. They are read again when the language changes. */
const tags = [];
function tag(at, lines, side = "right", className = "") {
  const box = Object.assign(document.createElement("p"), { className: `tag ${className}` });
  box.append(document.createElement("span"));
  document.body.append(box);
  const one = { box, at, side, lines, off: film.H < 480 ? 16 : 24 };
  tags.push(one);
  fill(one);
  layTags();
  requestAnimationFrame(() => requestAnimationFrame(() => one.isGone || box.classList.add("shown")));
  return one;
}
function fill({ box, lines }) {
  const text = typeof lines === "function" ? lines() : words.of(lines);
  const [head, small] = Array.isArray(text) ? text : [text];
  box.firstChild.replaceChildren(head, ...(small ? [Object.assign(document.createElement("small"), { textContent: small })] : []));
}
function retag(one, lines, className) {
  one.lines = lines;
  if (className !== undefined) one.box.className = `tag shown ${className}`;
  fill(one);
}
function quiet(...all) {
  for (const one of all) {
    if (!one || one.isGone) continue;
    one.isGone = true;
    one.box.classList.remove("shown");
    setTimeout(() => (one.box.remove(), tags.splice(tags.indexOf(one), 1)), 400);
  }
}
const hushTags = () => quiet(...tags);
function layTags() {
  for (const { box, at, side, off } of tags) {
    const { x, y } = at();
    const [w, h] = [box.offsetWidth, box.offsetHeight];
    const left = side === "right" ? x + off : side === "left" ? x - off - w : x - w / 2;
    const top = side === "up" ? y - off * 0.7 - h : side === "down" ? y + off * 0.7 : y - h / 2;
    box.dataset.side = side;
    box.style.transform = `translate(${Math.round(clamp(left, 10, Math.max(10, film.W - w - 10)))}px, ${Math.round(Math.max(8, top))}px)`;
  }
}
function name() {
  if (!words.of) return;
  const mark = words.language === "de" ? "." : ",";
  gold.set.mark.value = mark === "." ? 16 : 17;
  yard.desk.draw.mark = mark;
  yard.desk.draw(0);
  tags.forEach(fill);
}
/** Waits until the narrator comes to a word of the line that begins now. */
function cue(line, what, begun = film.time) {
  const text = words.of(line);
  const from = text.indexOf(words.of("cues")[what]);
  if (from < 0) throw new Error(`${line} does not say ${what}`);
  return film.wait(Math.max(0, begun + teller.at(line, from) - film.time));
}

// ---------------------------------------------------------------- the pages

// Enter the picture just above the top edge of this shot. Starting
// thirteen units up gave a close-up only two visible frames of flight.
// Solve clip.y = 1.025 * clip.w at the four corners, allowing room for
// the padlock below the stone. The block enters under gravity, already
// moving. Its arrival and the click of the lock stay on the same beat.
function approach(level) {
  const view = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).elements;
  const plane = i => view[i + 1] - 1.025 * view[i + 3];
  const width = 0.5 * WIDE + 0.25;
  const edge = (width * (Math.abs(plane(0)) + Math.abs(plane(8))) - plane(12)) / plane(4);
  return Math.max(HIGH, edge + 1.2 - level * HIGH);
}

/** The next page falls on the tower and is sealed there. */
async function land(seconds = 0.4, { loud = 0.6, tries = 0.4 } = {}) {
  const from = S.ownTop;
  const level = from + 1;
  const lock = { shut: 0, spin: 1.6, descent: approach(level) };
  S.latest.set(level, lock);
  await film.during(seconds, (k) => (S.ownTop = from + k));
  S.ownTop = from + 1;
  S.shake = 0.3;
  voice.thud(loud);
  await shutLock(lock, tries, loud * 0.5);
  S.glow.set(level, 2.2);
  S.latest.delete(level);
}
/** Everybody gets the next page. */
async function news(loud = 1) {
  S.othersTop++;
  S.fell = 0;
  await film.wait(0.62);
  voice.thud(loud);
  S.shake = Math.max(S.shake, 0.3);
}
/** A payment as a loose thing, `size` of its real one, that looks at whoever watches. */
function loose(at, size, { heat = 1, ghost = 0, turn = eye.yaw } = {}) {
  S.isFree = true;
  gold.position.set(at.x, at.y, at.z);
  gold.scale.setScalar(size);
  gold.rotation.set(0, turn, 0);
  gold.set.slide.value = 0;
  gold.set.heat.value = heat;
  gold.set.ghost.value = ghost;
}
const fromYard = (x, y, z) => new THREE.Vector3(x, y, z).multiplyScalar(yard.group.scale.x).add(yard.group.position);
const standOn = (level) => yard.group.position.set(0, level * HIGH + (HIGH - 0.09) / 2, 0);

// ---------------------------------------------------------------- the film

/** What everybody can imagine: something is sold, and a week later the payment is said to have never happened. */
async function deal() {
  act = "deal";
  const { you, buyer, car } = yard;
  standOn(-1);
  yard.show("you", "buyer", "car");
  car.group.position.set(-0.7, 0, -1.25);
  car.group.rotation.y = -0.12;
  you.group.position.set(2.25, 0, 0.7);
  you.group.rotation.y = -Math.PI / 2 + 0.35;
  buyer.group.position.set(0.15, 0, 0.95);
  buyer.group.rotation.y = Math.PI / 2 - 0.35;
  you.lookAt(buyer);
  buyer.lookAt(you);
  buyer.pose("reach", 0.7);
  Object.assign(eye, { x: tall(0.12, 0.35), y: tall(0.02, -0.12), yaw: tall(0.2, 0.3), pitch: 0.2, far: tall(0.52, 0.52), open: 0 });
  const his = fromYard(0.85, 1.5, 1.1);
  const mine = fromYard(1.72, 1.35, 1.05);
  const size = 0.17;
  loose(his, size);
  yard.glow.intensity = 1.6;
  sound.mood("open", { loud: 0.45, open: 700, seconds: 2 });
  teller.ready("paid", "book", "stepOne");
  await opening(film, { to: () => ({ ...atBar()(), size: 70 }), hold: 0.8, seconds: 1.4 });
  const names = [
    tag(inYard(2.25, 1.75, 0.7), "you", "up"),
    tag(() => { const v = buyer.head(new THREE.Vector3()); return seen(v.x, v.y + 0.16, v.z); }, "buyer", "up"),
  ];
  void go({ far: tall(0.47, 0.47), yaw: tall(0.12, 0.2) }, 6);
  const said = tell("paid", { rest: 0.7 });
  await cue("paid", "pays");
  quiet(...names);
  sound.note("ice", 74, { loud: 0.16, wet: 0.8 });
  sound.air({ from: 700, to: 1500, seconds: 0.9, loud: 0.05, attack: 0.2 });
  you.pose("carry", 0.8);
  await film.during(1.1, (k) => loose({ x: mix(his.x, mine.x, smoother(k)), y: mix(his.y, mine.y, smoother(k)) + Math.sin(k * Math.PI) * 0.22, z: mix(his.z, mine.z, k) }, size));
  sound.note("wood", 62, { loud: 0.3 });
  sound.note("glass", 69, { loud: 0.12 });
  const paid = tag(inYard(tall(1.1, 1.2), 1.1, 1.05), "payment", "down", "fire");
  buyer.pose("stand");
  await film.wait(0.9);
  // Seven days: the light goes round, and every day clicks.
  let day = 1;
  const days = tag(() => ({ x: film.W / 2, y: film.H * 0.16 }), () => words.of("later")(day), "none", "dead");
  void buyer.go(-0.75, 0.35, 1.5);
  const home = air.sun.value.clone();
  const turn = new THREE.Vector3(0, 1, 0);
  for (; day <= 7; day++) {
    fill(days);
    sound.note("wood", 54 + day, { loud: 0.16 });
    const from = day - 1;
    await film.during(0.24, (k) => {
      if (!isCalm) air.sun.value.copy(home).applyAxisAngle(turn, ((from + k) / 7) * Math.PI * 2);
      yard.lights[1].position.copy(air.sun.value).multiplyScalar(10);
    });
  }
  day = 7;
  air.sun.value.copy(home);
  buyer.lookAt(you);
  buyer.pose("lift", 0.55);
  sound.mood("tense", { loud: 0.45, open: 420, seconds: 0.8 });
  retag(paid, "never", "dead");
  sound.air({ from: 900, to: 240, seconds: 1, loud: 0.1 });
  you.lookAt(gold);
  await film.during(0.9, (k) => loose(mine, size, { heat: 1 - smooth(k), ghost: 0.62 * smooth(k) }));
  yard.glow.intensity = 0;
  you.lookAt(buyer);
  await film.wait(0.3);
  quiet(days);
  const theirs = tag(inYard(-1.6, 1.5, -1.2), "theirs", "up", "dead");
  car.lamp.emissiveIntensity = 3;
  sound.note("horn", 62, { loud: 0.1, long: 0.18 });
  sound.note("horn", 62, { loud: 0.1, long: 0.18, late: 0.3 });
  buyer.pose("wave");
  await said;
  await film.wait(0.9);
  quiet(paid, theirs);
}

/** One person with a pen could be talked into it. Then it turns out that this was only one tower of thousands. */
async function book() {
  act = "book";
  const { buyer, clerk, desk, car } = yard;
  await through(() => {
    car.lamp.emissiveIntensity = 0;
    gold.visible = false;
    yard.show("buyer", "clerk", "desk");
    desk.group.position.set(0.1, 0, 0.3);
    desk.group.rotation.y = 0.1;
    clerk.group.position.set(1.15, 0, 0.05);
    clerk.group.rotation.y = -Math.PI / 2 + 0.25;
    clerk.pose("write");
    buyer.group.position.set(-1.0, 0, 0.2);
    buyer.group.rotation.y = Math.PI / 2 - 0.2;
    buyer.pose("stand");
    buyer.lookAt(clerk);
    yard.desk.draw(0);
  }, { x: 0.05, y: tall(-0.02, -0.08), yaw: 0.02, pitch: 0.3, far: tall(0.34, 0.36), open: 0 });
  sound.mood("night", { loud: 0.4, open: 520, seconds: 1.5 });
  const one = tag(() => { const v = clerk.head(new THREE.Vector3()); return seen(v.x + 0.02, v.y + 0.17, v.z); }, "pen", "up");
  const said = tell("book", { rest: 0.6 });
  void go({ far: tall(0.31, 0.33) }, 4);
  await cue("book", "talk");
  buyer.pose("reach", 0.8);
  sound.air({ from: 2400, to: 3600, seconds: 0.6, loud: 0.07 });
  void film.during(0.7, (k) => yard.desk.draw((S.crossed = k)));
  clerk.lookAt(buyer);
  await film.wait(times[words.language].book * 0.1);
  // And this was one of very many.
  quiet(one);
  sound.mood("lift", { loud: 0.6, open: 1200, seconds: 1.6 });
  sound.thump({ note: 38, loud: 0.6, seconds: 2 });
  S.wind = 0.7;
  void film.during(2.6, (k) => (S.wind = 0.7 * (1 - k)));
  await go(FIELD(-1, { yaw: 0.75, y: -1.2 }), isCalm ? 1.6 : 3.2);
  const copy = tag(() => beside(-4.2), "copy", "right");
  await said;
  await film.wait(1.7);
  quiet(copy);
}

/** Step one: payments become a page, and the page is a block. */
async function pages() {
  act = "pages";
  teller.ready("stepOne", "stepTwo");
  await through(() => {
    yard.show();
    gold.visible = true;
    gold.set.heat.value = 1;
    gold.set.ghost.value = 0;
    Object.assign(S, { isFree: false, pull: 1.75, hover: 1.05, isBlank: true, heat: 0.25 });
  }, { x: tall(0.3, 0.75), y: 1.35, yaw: 0.56, pitch: 0.13, far: tall(1.1, 1.24), open: 0 });
  teller.steps(["s1", "s2", "s3"], 1);
  sound.mood("open", { loud: 0.5, open: 760, seconds: 1.5 });
  // They come from everywhere and go into the stone.
  strangers.forEach((one, i) => {
    const a = chance(i + 3) * Math.PI * 2;
    const from = new THREE.Vector3(Math.sin(a) * 9 + 1, 2 + chance(i + 40) * 6, Math.abs(Math.cos(a)) * 6 + 2);
    const size = 0.17 + chance(i + 9) * 0.17;
    void (async () => {
      await film.wait(i * 0.115);
      one.visible = true;
      await film.during(1.5, (k) => {
        const e = smoother(k);
        one.position.set(mix(from.x, (chance(i) - 0.5) * 2, e), mix(from.y, S.hover, e) + Math.sin(k * Math.PI) * 0.8, mix(from.z, 0.6, e));
        one.rotation.set((1 - e) * 2 * chance(i + 5), eye.yaw + (1 - e) * 3 * (chance(i + 6) - 0.5), 0);
        one.scale.setScalar(size * smooth(k * 5));
      });
      one.visible = false;
      S.heat = Math.min(0.75, S.heat + 0.02);
      sound.note("wood", [62, 66, 69, 74, 78, 81][i % 6], { loud: 0.12, wet: 0.7, pan: Math.sin(a) * 0.5 });
    })();
  });
  const many = tag(() => ({ x: film.W * tall(0.72, 0.2), y: film.H * tall(0.2, 0.17) }), "others", "none", "fire");
  const page = tag(() => seen(tall(-1, -2), S.hover - tall(0.6, 0), 2), "page", tall("down", "left"));
  const said = tell("stepOne", { rest: 0.5 });
  await cue("stepOne", "called");
  retag(page, "block");
  quiet(many);
  const mine = tag(atBar(tall(0.4, 0.6), tall(0.34, -0.34), 0.78), "yours", tall("up", "down"), "fire");
  voice.slide(1.4);
  await film.during(1.9, (k) => (S.pull = 1.75 * (1 - smoother(k))));
  sound.note("wood", 57, { loud: 0.4 });
  await said;
  quiet(page, mine);
}

/** Step two: every page is sealed onto the one below, and one digit is enough to break it all. */
async function seals() {
  act = "seals";
  teller.steps(["s1", "s2", "s3"], 2);
  teller.ready("stepTwo", "stepThree");
  // The page comes down on the tower, and its number appears.
  void go({ x: tall(0.2, -0.35), y: 1.0, far: tall(1.05, 1.24) }, 1.4);
  await film.during(0.4, (k) => (S.hover = 1.05 * (1 - k * k)));
  Object.assign(S, { hover: 0, ownTop: 0, isBlank: false, heat: 0.25, shake: 0.4 });
  S.lock.isThere = true;
  voice.thud(0.7);
  void film.during(1, (k) => (S.spin = 1 - k));
  const begun = film.time;
  const said = tell("stepTwo", { rest: 0.2 });
  const seal = tag(atLock(0), "seal", tall("down", "left"));
  await shutLock(S.lock, 1);
  S.heat = 1;
  S.glow.set(0, 2.4);
  for (let i = 0; i < 3; i++) await land(0.36, { tries: 0.2 });
  await cue("stepTwo", "change", begun);
  // The page opens like a drawer. Nobody has to pull.
  quiet(seal);
  void go({ x: tall(0.95, 1.25), y: 0.1, far: tall(1.06, 1) }, 1.3);
  void (async () => {
    while (S.ownTop < 40) await film.during(0.05, () => (S.ownTop += 0.5));
    S.ownTop = S.othersTop = TOP;
  })();
  voice.slide(0.9);
  await film.during(1, (k) => (S.pull = 0.66 * smoother(k)));
  const old = tag(atBar(0.45, -0.34, 0.78), "old", "down", "fire");
  await film.wait(0.82);
  await change(old);
  await said;
}
/** The digit rolls over, and the seals break, each one because of the one below it. */
async function change(old) {
  act = "change";
  changed ??= consequences(0);
  sound.mood("tense", { loud: 0.5, open: 380, seconds: 0.4 });
  sound.note("wood", 50, { loud: 0.5 });
  await film.during(isCalm ? 0.2 : 0.45, (k) => (S.digit = k));
  S.digit = 1;
  retag(old, "changed", "fire");
  voice.crack(0);
  S.shake = 0.5;
  void film.during(0.9, (k) => ((S.spin = 1 - k), (S.heat = 1 - smooth(k * 1.4))));
  void film.during(0.32, (k) => (S.lock.shut = 1 - outBack(k, 3)));
  const lock = tag(tall(() => seen(locks.at.x, 0.62, 2.3), atLock(0)), "broken", tall("up", "left"), "dead");
  await film.wait(2.1);
  S.broken = 0;
  void film.during(5, (k, t) => (S.broken = 0.6 + t ** 1.7 * 9)).then(() => (S.broken = TOP + 99));
  void film.during(2.6, (k) => {
    if (Math.random() < 0.6) dust.throw([(Math.random() - 0.5) * 4, Math.min(S.broken * HIGH, 24), 2.1], [(Math.random() - 0.5) * 2, Math.random(), Math.random() * 2], 0, 1.8);
  });
  await film.wait(0.7);
  quiet(lock, old);
  await go({ x: 0.4, y: 17, pitch: isCalm ? -0.2 : -0.45, far: tall(1.35, 1.5) }, 2);
  const after = tag(() => seen(tall(-0.9, -2.1), 17.6, 2), "after", tall("down", "left"), "dead");
  await film.wait(2);
  quiet(after);
}

/** The lock is a visual metaphor. Its wheels turn with the film clock. */
async function work() {
  act = "work";
  teller.steps(["s1", "s2", "s3"], 3);
  teller.ready("stepThree", "pace", "race");
  S.isTrying = true;
  sound.mood("dark", { loud: 0.45, open: 480, seconds: 1.2 });
  void film.during(1.2, (k) => ((S.forging = smooth(k)), (S.heat = 0.35 * smooth(k))));
  await go({ x: tall(-1.5, -1.15), y: tall(-0.2, -0.3), yaw: 0.34, pitch: 0.1, far: tall(0.72, 0.8) }, 1.6);
  const count = tag(() => seen(tall(locks.at.x, -0.25), tall(0.78, 0.48), 2.3), "tries", tall("up", "right"), "fire");
  await film.wait(0.6);
  const begun = film.time;
  const said = tell("stepThree", { rest: 0.7 });
  // Somewhere in the world a machine finds the number for the newest page.
  await cue("stepThree", "machines", begun - 0.45);
  const lock = { shut: 0, spin: 3 };
  await through(() => {
    S.latest.set(TOP, lock);
    Object.assign(S, { isTrying: false, forging: 0, broken: -1, fell: 9 });
  }, { x: tall(-0.3, 0), y: TOP * HIGH + tall(-0.2, 0), yaw: 0.5, pitch: 0.2, far: tall(0.72, 0.86), open: 0.3 });
  quiet(count);
  sound.mood("warm", { loud: 0.5, open: 800, seconds: 0.8 });
  const clock = tag(() => seen(locks.at.x, TOP * HIGH + 0.95, 2.3), "looking", "up");
  const most = Math.max(1.42, begun + teller.at("stepThree", words.of("cues").again) - film.time - 0.64);
  await shutLock(lock, most);
  retag(clock, "fits", "fire");
  S.latest.delete(TOP);
  S.glow.set(TOP, 2.4);
  voice.thud(0.5);
  // And whoever has changed an old page stands in front of all these open locks.
  await cue("stepThree", "again", begun + 0.36);
  quiet(clock);
  await through(() => Object.assign(S, { broken: TOP + 99, heat: 0 }), { x: tall(0, 0.3), y: 5, yaw: 0.5, pitch: 0.05, far: tall(1.05, 1.1), open: 0 });
  sound.mood("tense", { loud: 0.5, open: 420, seconds: 0.6 });
  const above = tag(() => ({ x: film.W * 0.5, y: Math.max(88, film.H * tall(0.24, 0.17)) }), () => words.of("above")(number(last - PIZZA)), "none", "dead");
  await fly(FIELD(TOP), 3.05);
  await said;
  quiet(above);
}

/** Five illustrative intervals. Their arithmetic mean is ten minutes. */
async function pace() {
  act = "pace";
  teller.noSteps();
  const shot = intervals(film, words);
  film.exampleMinutes = shot.minutes;
  film.clock = shot.state;
  await shot.fade(1);
  const saying = read("pace", [["Ziel", "target"]], 1.18);
  const pace = Math.max(0.44, saying.times[0] / shot.minutes.length);
  for (const [i, minute] of shot.minutes.entries()) {
    await film.during(pace, (k) => (shot.state.blocks = i + k));
    sound.note("wood", 46 + minute, { loud: 0.17, pan: i * 0.2 - 0.4, wet: 0.43 });
  }
  await film.during(0.86, (k) => (shot.state.mean = smooth(k)));
  await saying.done;
  await shot.fade(0);
  shot.remove();
}

/** The others do not wait. Three pictures: they build, they are far ahead, and what counts is what they have. */
async function race() {
  act = "race";
  teller.noSteps();
  teller.ready("race", "fork", "choice");
  sound.mood("lift", { loud: 0.55, open: 900, seconds: 1.5 });
  void go({ yaw: 1.35 }, 3, (k) => k);
  const begun = film.time;
  const said = tell("race", { rest: 0.6 });
  void news();
  await film.wait(0.5);
  const cheat = tag(tall(() => seen(0, (TOP + 0.6) * HIGH, 0), () => beside((TOP - 1) * HIGH)), "cheat", tall("up", "right"), "dead");
  await cue("race", "faster", begun);
  // Down beside the changed book: around it everything grows out of sight.
  const them = tag(() => ({ x: film.W * tall(0.5, 0.72), y: film.H * tall(0.13, 0.12) }), () => words.of("ahead")(S.othersTop - TOP), "none", "fire");
  void go({ x: 0, y: TOP * HIGH + tall(1.6, 2.2), yaw: 0.72, pitch: -0.2, far: tall(1.5, 1.5), open: 0.62 }, isCalm ? 0.8 : 2);
  for (let i = 0; i < 8; i++) {
    void news(0.5 + i * 0.06);
    fill(them);
    await film.wait(0.55);
  }
  await said;
  quiet(them, cheat);
  // The changed copy has neither the original links nor a replacement history of comparable work.
  await through(() => {}, { x: tall(0, -0.1), y: (TOP - 1.1) * HIGH, yaw: 0.5, pitch: 0.12, far: tall(1.05, 1.18), open: 0.25 });
  const refused = tag(() => seen(tall(-0.9, -2.1), (TOP - tall(-0.7, 0.4)) * HIGH, 2.2), "refused", tall("up", "left"), "dead");
  await film.wait(1.7);
  sound.mood("hope", { loud: 0.6, open: 1100, seconds: 1.2 });
  S.answer = 1;
  quiet(refused);
  await film.during(2, (k) => (S.whole = TOP + 2.5 - 9 * k));
  sound.thump({ note: 38, loud: 0.6 });
  await film.wait(0.7);
}

/** Two equally valid tips. No theft, error or vote is needed. */
async function competing() {
  act = "fork";
  teller.ready("work", "again", "deeper", "honest");
  const shot = branches(film, words);
  film.branch = shot.branch;
  const move = (which, seconds) => film.during(seconds, (k) => (shot.state[which] = smooth(k)));
  sound.mood("open", { loud: 0.19, seconds: 1.5 });
  await shot.fade(1);
  void sound.cue("branches");
  const fork = read("fork", [["fast gleichzeitig", "almost simultaneously"], ["Zahlung", "payment"]]);
  await fork.until(0, 0.93);
  await move("fork", 1.36);
  await fork.until(1, 0.52);
  await move("seal", 0.81);
  void sound.cue("wood", { level: 0.47 });
  await fork.done;
  act = "choice";
  const choice = read("choice", [["eine Bestätigung", "one confirmation"], ["noch keine", "none"]]);
  await choice.until(0, 0.46);
  void move("a", 0.72);
  await choice.until(1, 0.34);
  await move("b", 0.73);
  await choice.done;
  act = "more";
  const work = read("work", [["gültigen", "valid chains"], ["Bestätigung", "confirmation"]], 1.11);
  await move("more", 1.31);
  void sound.cue("page", { level: 0.75 });
  await work.until(0, 0.26);
  await move("valid", 0.68);
  await work.until(1, 0.75);
  await move("select", 1.09);
  await work.done;
  act = "again";
  const again = read("again", [["in einen Block", "later block"]], 1.16);
  await again.until(0, 0.4);
  await move("again", 1.33);
  void sound.cue("wood", { level: 0.6 });
  await again.done;
  await shot.fade(0);
  shot.remove();
}

/** Every new page lies on top of the old one, and holds it. */
async function deeper() {
  act = "deeper";
  await through(() => Object.assign(S, { broken: -1, whole: Infinity, digit: 0, pull: 0, heat: 1, ownTop: 0, othersTop: 0, forging: 0, safer: 1, isBlank: false, lock: { shut: 1, spin: 0, isThere: true } }), { x: tall(0.2, 0), y: tall(3.6, 3.3), yaw: 0.62, pitch: 0.1, far: tall(1.5, 1.62), open: 0 });
  sound.mood("warm", { loud: 0.55, open: 900, seconds: 1.4 });
  const mine = tag(() => seen(2, tall(-0.4, 0), tall(0, -0.9)), "yours", tall("down", "right"), "fire");
  const said = tell("deeper", { rest: 1.2 });
  await film.wait(0.4);
  await land(0.4, { tries: 0.18 });
  const depth = tag(() => seen(-2, (S.ownTop * HIGH) / 2 + 0.6, 2), () => words.of("depth")(Math.max(1, Math.floor(S.ownTop + 0.01))), tall("up", "left"));
  if (film.isTall) depth.at = () => seen(-0.6, S.ownTop * HIGH + 0.7, 2);
  for (let i = 0; i < 4; i++) {
    await film.wait(0.15);
    await land(0.4, { loud: 0.5, tries: 0.18 });
    fill(depth);
  }
  await said;
  quiet(mine, depth);
}

/** The cost of losing a sale varies. No prescribed number fits every sale. */
async function honest() {
  act = "honest";
  sound.mood("alone", { loud: 0.31, open: 460, seconds: 1.4 });
  const canvas = stakes(film, words);
  await canvas.fade(1, 0.8);
  const said = read("honest", [["Auto", "car"]], 0.98);
  await said.until(0, 0.43);
  await film.during(0.9, (k) => (canvas.state.car = smooth(k)));
  await said.done;
  await canvas.fade(0);
  canvas.remove();
}

/** Down all the pages, to the one from the beginning. It is still there. */
async function take() {
  act = "take";
  teller.ready("take", "next");
  await through(() => {
    yard.show();
    Object.assign(S, { ownTop: TOP, othersTop: TOP, fell: 9, heat: 1, safer: 0 });
  }, FIELD(TOP + 1, { yaw: 1.4, far: 3.3 }));
  sound.mood("home", { loud: 0.7, open: 1000, seconds: 2 });
  void go({ yaw: 1.3 }, 1.6, (k) => k);
  await film.wait(0.7);
  void news(0.6);
  await film.wait(0.7);
  const said = tell("take", { rest: 1.8 });
  await fly({ x: tall(0.6, 0.75), y: 0.05, yaw: 0.56, pitch: 0.13, far: tall(1.05, 1.02) }, times[words.language].take * 0.72);
  S.shake = 0.5;
  S.glow.set(0, 2.6);
  for (let i = 0; i < 40; i++) dust.throw([2.1, (Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 1.6], [2 + Math.random() * 4, Math.random() * 3.4, (Math.random() - 0.5) * 5], 1, 1.1);
  voice.thud(0.8);
  voice.theme();
  const still = tag(() => seen(2, tall(-0.4, 0), tall(0, -0.9)), "yours", tall("down", "right"), "fire");
  await said;
  await film.wait(1.8);
  quiet(still);
}

/** The newest page brings something that was not there before. */
async function next() {
  act = "next";
  const bright = strangers[0];
  await through(() => {
    gold.visible = false;
    Object.assign(S, { ownTop: TOP, othersTop: TOP, fell: 9 });
  }, FIELD(TOP + 1, { y: (TOP + 1.4) * HIGH, far: tall(1.5, 1.3), pitch: 0.24, yaw: 0.6 }));
  sound.mood("open", { loud: 0.4, open: 800, seconds: 2 });
  const said = tell("next", { rest: 2 });
  await film.wait(0.3);
  void news(0.5);
  await land(0.62, { tries: 0.2 });
  bright.visible = true;
  S.glow.set(TOP + 1, 2.4);
  const at = () => ({ x: 0, y: (TOP + 1) * HIGH + 1.5, z: 0 });
  void film.until(() => {
    bright.rotation.y = eye.yaw + (isCalm ? 0 : Math.sin(film.time * 0.8) * 0.5);
    return act === "over";
  });
  await film.during(1, (k) => (bright.position.set(0, mix((TOP + 1) * HIGH, at().y, outCubic(k)), 0), bright.scale.setScalar(0.42 * smooth(k * 2))));
  sound.note("glass", 74, { loud: 0.14, wet: 0.9 });
  const fresh = tag(() => seen(0.7, at().y, 0), "fresh", "right", "fire");
  await said;
  quiet(fresh);
  void film.during(1.2, (k) => bright.scale.setScalar(0.42 * (1 - smooth(k))));
  await words.end({ from: () => ({ ...seen(at().x, at().y, at().z), size: 70 }) });
  act = "over";
}

film.start(renderer);
globalThis.film = Object.assign(film, {
  S, eye, words, yard, isValid, PIZZA,
  /** Whether the page gives its own seal, and another payment does not. */
  isReal: () => hashOf(10000) === TRUE.get(PIZZA) && isValid(TRUE.get(PIZZA)) && !isValid(hashOf(0)) && consequences(0).size > 60 && consequences(0).get(PIZZA) === hashOf(0),
  /** For the tour: runs until something is so. */
  async to(test, most = 240) {
    film.isBlind = true;
    let isFound = false;
    for (let t = 0; t < most && !(isFound = Boolean(test())); t += 0.05) await film.run(0.05, 0.05);
    film.isBlind = false;
    return isFound;
  },
});
Object.defineProperties(film, { act: { get: () => act }, line: { get: () => document.getElementById("together-line").textContent }, tags: { get: () => tags.filter((one) => !one.isGone).map((one) => one.box.textContent) } });
await deal();
await book();
await pages();
await seals();
await work();
await pace();
await race();
await competing();
await deeper();
await honest();
await take();
await next();
