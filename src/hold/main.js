// Hold This. A hundred euros in a drawer, savings of ice in a hand, and what grows when they do not melt. Nobody has to touch anything.
import { clamp, createFilm, follow, isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { sound } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import times from "./voice.json";
import { performanceOf } from "../../shared/together/typeset.js";
import { buys, inBasket, letters, oven, postage, until } from "./figures.js";
import { mail } from "./mail.js";
import { bakery } from "./bakery.js";
import { LINES } from "./words.js";
import { body, castLight, coin, ice, putCoin, upload } from "./year/coin.js";
import { buildHand, footAt, hand, palmAt, snowAt } from "./year/hand.js";
import { buildLife, CHILD, drawLife, life, OLD, stepLife } from "./year/life.js";
import { HALF, SIZE } from "./year/melt.js";
import { camera, draw, fit, lens, renderer, screen, shadowed, THREE, world } from "./year/stage.js";
import { AT_COINS, BANK, BOOK, book, buildTable, COINS, drawTable, gauge, HOUSE, house, LOAVES, markAt, notes, onTable, PAIR, show, T, table } from "./year/table.js";
import { drops, works } from "./year/things.js";
import * as voice from "./year/voice.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
await buildHand();
buildLife();
buildTable();

const PALM = V(0.08, palmAt(0.08, -0.38) - 0.005, -0.38);
const LEAN = V(-0.015, 1, 0.075).normalize();
let act = "opening";

// ---------------------------------------------------------------- the camera
/** From, to, how much must fit in height and in width (degrees), what is sharp, how strong the lens is, where shadows are needed. `tall` is for a narrow screen. */
const SHOTS = {
  drawer: { from: onTable(0, 7.2, 9.6), to: onTable(0, -0.7, -1.5), high: 43, wide: 46, sharp: 0, lens: 0.45, near: 8, tall: { from: onTable(0, 14.2, 6.6), to: onTable(0, -0.5, -1.4), wide: 40, lift: 0.02 } },
  notes: { from: onTable(0.4, 5.9, 8.0), to: onTable(0, -0.7, -1.3), high: 43, wide: 42, sharp: 0, lens: 0.6, near: 8, tall: { from: onTable(0, 11.8, 6.4), to: onTable(0, -0.6, -0.9), wide: 40, lift: 0.03 } },
  bank: { from: onTable(-3.3, 2.7, 2.7), to: onTable(-1.75, -0.1, -2.7), high: 42, wide: 40, sharp: 0, lens: 0.6, near: 7, tall: { from: onTable(-3.4, 4.6, 4.6), to: onTable(-1.7, 0, -1.8), wide: 43, lift: 0.04 } },
  goods: { from: onTable(0, 5.2, 5.6), to: onTable(0.15, 0, -1.75), high: 40, wide: 44, sharp: 0, lens: 0.5, near: 7, tall: { from: onTable(0.15, 9.6, 3.4), to: onTable(0.15, 0, -1.7), wide: 44, lift: 0.05 } },
  post: { from: onTable(0.5, 2.5, 6.2), to: onTable(0.1, 1.35, -2.3), high: 40, wide: 40, sharp: 0, lens: 0.6, near: 7, tall: { from: onTable(0.75, 2.6, 6.2), to: onTable(0.5, 1.15, -2.3), wide: 33 } },
  macro: { from: V(0.35, 2.75, 2.55), to: V(0.08, -0.12, -0.36), high: 42, wide: 42, sharp: 0, lens: 1.0, near: 7 },
  meet: { from: V(-0.7, 3.5, 6.9), to: V(0.75, 0.05, -1.3), high: 37, wide: 33, sharp: 0.3, lens: 0.8, near: 11, thin: 0.52 },
  cost: { from: V(-0.9, 2.3, 5.6), to: V(1.95, 0.25, -1.2), high: 35, wide: 40, sharp: 0.4, lens: 0.7, near: 11, tall: { from: V(-0.4, 3.9, 6.6), to: V(1.95, 0.0, -0.9), wide: 45 } },
  fall: { from: V(-0.3, 1.35, 5.2), to: V(0.1, 1.0, -0.4), high: 44, wide: 34, sharp: 0, lens: 0.9, near: 14 },
  plant: { from: V(0.5, 2.2, 5.4), to: V(1.75, 0.15, -2.8), high: 37, wide: 39, sharp: 2.2, lens: 0.7, near: 12, thin: -0.3, tall: { wide: 47, thin: -0.45 } },
  grow: { from: V(1.75, 2.0, 7.2), to: V(1.5, 1.2, -4.0), high: 46, wide: 38, sharp: 3, lens: 0.42, near: 17, thin: 0.35, tall: { wide: 50, thin: 0 } },
  spring: { from: V(1.75, 2.05, 8.2), to: V(1.4, 1.85, -4.6), high: 50, wide: 41, sharp: 3, lens: 0.38, near: 19, thin: 0.6, tall: { wide: 51, thin: 0.1 } },
  gift: { from: V(-1.5, 1.72, 3.15), to: V(0.95, -0.12, -0.35), high: 39, wide: 40, sharp: 0.1, lens: 1.0, near: 12, thin: -0.14, tall: { wide: 47, thin: -0.35 } },
};
const NUMBERS = ["high", "wide", "sharp", "lens", "near", "thin", "lift"];
/** How far the camera steps aside on a narrow screen is `thin`, how far the picture moves up, for the words below it, is `lift`. Shadows are looked at closely around `dark`. */
for (const one of Object.values(SHOTS)) {
  one.thin ??= 0;
  one.lift ??= 0.075;
  one.tall = { lift: 0.1, ...one.tall };
  one.dark = one.from.x < -10 ? T.clone().add(V(0, -0.5, -2.4)) : V(0.6, 0, 1.5 - one.near * 0.68);
}
const eye = { from: V(0, 0, 0), to: V(0, 0, 0), dark: V(0, 0, 0) };
let shot = SHOTS.drawer;
let pace = 1;
let shake = 0;
const now = () => (film.isTall ? { ...shot, ...shot.tall } : shot);
/** Goes to another place, slower for a small pace. */
function look(name, speed = 1) {
  shot = SHOTS[name];
  pace = speed;
  if (speed === Infinity || isCalm) {
    const to = now();
    for (const key of ["from", "to", "dark"]) eye[key].copy(to[key]);
    for (const key of NUMBERS) eye[key] = to[key];
  }
}
const speedOf = { now: 0 };
function moveEye(dt) {
  speedOf.now = follow(speedOf.now, Math.min(pace, 9), dt, 1.6);
  const k = 1 - Math.exp(-dt * speedOf.now);
  const to = now();
  for (const key of ["from", "to", "dark"]) eye[key].lerp(to[key], k);
  for (const key of NUMBERS) eye[key] = mix(eye[key], to[key], k);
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
  camera.setViewOffset(w, h, 0, h * eye.lift, w, h);
  lens.focus.value = eye.from.distanceTo(eye.to) + eye.sharp;
  lens.wide.value = eye.lens;
  shadowed.wide = eye.near;
  shadowed.at.copy(eye.dark);
}

// ---------------------------------------------------------------- the coin
const it = { at: PALM.clone(), lean: LEAN.clone(), turn: 0, size: 1, isThere: false };
/** What is left after so many years at two percent. */
const share = (years) => 1 / 1.02 ** years;
/** The years go by, and it drips. */
let isWarm = false;
/** Straight between the points. */
const between = (points, h) => {
  let i = 0;
  while (i < points.length - 2 && h > points[i + 1][0]) i++;
  const [[a, x], [b, y]] = [points[i], points[i + 1]];
  return mix(x, y, clamp((h - a) / (b - a)));
};
const HEARD = { stone: 0, tree: 0, chord: "" };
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
      one.wait -= dt * (isWarm ? 1.3 : 0.12);
      if (one.wait > 0) continue;
      one.size += dt * one.pace * (isWarm ? 0.95 : 0.25);
      if (one.size > 1) one.fall = 0;
    } else {
      one.fall += dt * 3.2;
      if (one.fall < 1) continue;
      const r = edgeAt(one.angle);
      hand.ring.value.set(it.at.x + Math.cos(one.angle) * (r + 0.1), it.at.z + Math.sin(one.angle) * (r + 0.1), 0, 1);
      voice.drip(isWarm ? 0.16 : 0.08);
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
let late = 0;
let blink = 0;
let cradle = 0;
const film = createFilm({
  highest: 2,
  lowest: 0.5,
  resize: fit,
  step(dt, time) {
    hand.curl.value = follow(hand.curl.value, cradle * 0.3 + Math.sin(time * 1.1) * (isCalm ? 0 : 0.014), dt, 3);
    // A gleam wanders through what stays.
    coin.glint.value = life.isKept && !isCalm ? (time * 0.2) % 1.5 : -1;
    world.time.value += dt;
    stepLife(dt);
    if (it.isThere) stepWater(dt);
    moveEye(dt);
    sing();
    const way = life.isKept ? Math.sin(life.kept * 0.55) * 0.2 * (1 - late) : table.isThere ? 0.16 : Math.sin(life.ice * 0.32) * 0.42;
    sunWay = follow(sunWay, way, dt, 1.4);
    const up = mix(table.isThere ? 0.72 : 0.66, 0.4, late);
    const a = -0.88 + sunWay + late * 0.1;
    world.sun.value.set(Math.cos(a) * Math.sqrt(1 - up * up), up, Math.sin(a) * Math.sqrt(1 - up * up)).normalize();
    world.sunIs.value.setRGB(mix(0.98, 1.16, late), mix(0.93, 0.86, late), mix(0.84, 0.56, late));
    world.skyLow.value.setRGB(mix(1.02, 1.28, late), mix(1.07, 1.13, late), mix(1.1, 0.98, late));
    world.skyHigh.value.setRGB(mix(0.13, 0.3, late), mix(0.33, 0.55, late), mix(0.54, 0.84, late));
    const blue = life.isKept ? smooth(life.kept / 2) : 0;
    world.steep.value.set(mix(1.55, 3.0, blue), mix(0.1, 0.34, late));
    lens.warm.value = late * 0.8;
    lens.rich.value = blue;
    lens.white.value = blink;
    show.step(dt);
    layLabels();
  },
  draw() {
    if (film.isBlind) return;
    setCamera(film.time);
    drops.begin();
    drawLife(drawTable);
    drawWater();
    drops.end();
    body.visible = it.isThere && (coin.kept.value > 0.5 || ice.left > 0.002);
    putCoin(it.at, it.lean, it.turn, it.size);
    world.coinIs.value = body.visible ? 1 : 0;
    upload();
    draw(body.visible ? castLight : undefined);
    layLabels();
  },
});

// ---------------------------------------------------------------- what is heard
/** From which year on which chord. */
const YEARS = [[0, "night", 0.35], [2, "open", 0.48], [6, "warm", 0.52], [11, "lift", 0.56], [17, "hope", 0.6], [22, "warm", 0.62], [27, "lift", 0.7], [31, "hope", 0.8], [34.5, "home", 0.9]];
function sing() {
  voice.hosing.set({ loud: show.spray * 0.045 });
  voice.wind.set({ loud: 0.035, frequency: 400 }, 0.8);
  if (!life.isKept || act !== "build") return;
  const [, chord, loud] = YEARS.findLast(([from]) => life.kept >= from);
  if (chord !== HEARD.chord) {
    HEARD.chord = chord;
    sound.mood(chord, { loud, open: 420 + life.kept * 42, seconds: 1.1 });
  }
  const stones = Math.floor((works.bridge.value - 1.42) * 9);
  if (stones > HEARD.stone) voice.stone((HEARD.stone = stones));
  const trees = life.kept > 2.5 ? Math.floor((life.kept - 2.5) * 1.3) : 0;
  if (trees > HEARD.tree) voice.sprout((HEARD.tree = trees));
}

// ---------------------------------------------------------------- what stands in the picture
const words = createWords(film, sound, LINES);
const teller = createTeller(film, sound, words, times);
const { tell } = teller;
const read = performanceOf(film, teller, words);
const cue = (key, de, en) => teller.at(key, words.language === "de" ? de : en);
const v = new THREE.Vector3();
/** Where a place in the world is on the screen. */
const onScreen = (at, size = 60) => {
  v.copy(at).applyMatrix4(screen.view.value);
  return { x: ((v.x + 1) / 2) * film.W, y: ((1 - v.y) / 2) * film.H, size };
};
/** Words that belong to a thing: `put` says where it is, `lines` what stands there, both asked in every step. */
const labels = new Set();
function label(put, lines, className = "") {
  const box = Object.assign(document.createElement("p"), { className: `ask ${className}` });
  document.body.append(box);
  const one = { box, put, lines };
  labels.add(one);
  layLabels();
  requestAnimationFrame(() => requestAnimationFrame(() => one.isGone || box.classList.add("shown")));
  return one;
}
function quiet(...all) {
  for (const one of all) {
    if (!one || one.isGone) continue;
    one.isGone = true;
    one.box.classList.remove("shown");
    setTimeout(() => (one.box.remove(), labels.delete(one)), 600);
  }
}
function layLabels() {
  for (const one of labels ?? []) {
    const { box, put, lines } = one;
    const texts = lines();
    if (texts.join("\n") !== one.text) {
      one.text = texts.join("\n");
      box.replaceChildren(...texts.map((text, i) => Object.assign(document.createElement(i ? "small" : "b"), { textContent: text })));
      one.half = one.high = 0;
    }
    one.half ||= box.offsetWidth / 2 + 10;
    one.high ||= box.offsetHeight / 2 + 10;
    const { x, y, from = "middle" } = put();
    // `from` is the side of the label that stands at the place.
    const middle = x + (from === "left" ? one.half : from === "right" ? -one.half : 0);
    box.style.transform = `translate(${clamp(middle, one.half, Math.max(one.half, film.W - one.half))}px, ${Math.max(y, one.high)}px) translate(-50%, -50%)`;
  }
}
/** A label at a place in the world, moved by some pixels of a screen that is 800 high. */
const at = (place, dx = 0, dy = 0, from) => () => {
  const p = onScreen(typeof place === "function" ? place() : place);
  const unit = Math.min(film.W, film.H) / 800;
  return { x: p.x + dx * unit, y: p.y + dy * unit, from };
};
/** A phone on its side has no room above a thing, so words stand beside it. */
const isLow = () => film.H < 500 && !film.isTall;
/** Waits until the narrator has come to sentence `n`, or to a place in the line. The line has just begun. */
// ---------------------------------------------------------------- the film
/** Everything goes white like snow in the sun, and behind it is another place. */
async function cut(change) {
  await film.during(0.35, (k) => (blink = smoother(k)));
  // What was still fading has no place in the next picture.
  for (const one of labels) one.box.remove(), labels.delete(one);
  Object.assign(life, { ice: 0, kept: 0, isKept: false, runners: 0, pair: 0, visit: 0, ida: 1, family: 0 });
  Object.assign(show, { hundred: 0, coins: 0, bread: 0, pair: 0, whole: 1, bank: 0, spray: 0, two: 0 });
  Object.assign(it, { at: PALM.clone(), lean: LEAN.clone(), turn: 0, size: 1, isThere: false });
  coin.kept.value = coin.light.value = 0;
  gauge.is.value = gauge.margin.value = 0;
  table.isThere = isWarm = false;
  table.open = notes.size = late = cradle = house.value = book.value = 0;
  setWater(0);
  change();
  void film.during(0.6, (k) => (blink = 1 - smoother(k)));
}
/** Postage comes in indivisible stamps. The index describes many
 * households. The two measurements answer different questions. */
async function postageDesk() {
  act = "letters";
  teller.ready("letters", "three", "basket", "drawer");
  const desk = mail(film, words);
  const { state } = desk;
  desk.opacity(1);
  film.letters = { first: letters(postage.first), later: letters(postage.later) };
  await opening(film, { to: () => ({ x: film.W * 0.53, y: film.H * 0.43, size: 33 }), hold: 0.6, seconds: 1.45 });
  void sound.cue("letters");
  void sound.cue("page", { level: 0.58 });
  const first = read("letters", [["fünfzehn", "fifteen"], ["2021", "2021"]]);
  await film.during(Math.max(1.7, first.times[0] - 0.25), (k) => (state.open = smooth(k)));
  await first.until(0);
  void film.during(0.7, (k) => (state.amount = smooth(k)));
  await first.until(1, 0.91);
  void sound.cue("wood", { level: 0.54 });
  await film.during(1.3, (k) => (state.stamps = k));
  await first.done;
  act = "three";
  const second = read("three", [["fünfundneunzig", "ninety-five"], ["Drei Briefe", "Three letters"]], 1.1);
  await second.until(0, 0.84);
  void sound.cue("wood", { level: 0.5 });
  await film.during(0.95, (k) => (state.change = smooth(k)));
  await second.until(1, 0.2);
  void sound.cue("page");
  await film.during(1.23, (k) => (state.left = smooth(k)));
  await second.done;
  act = "basket";
  const compare = read("basket", [["Lebensmittel", "food"]], 0.95);
  await film.during(0.8, (k) => (state.graph = smooth(k)));
  await compare.until(0, 1.07);
  await film.during(1.8, (k) => (state.food = smooth(k)));
  await compare.done;
  return desk;
}

async function drawer(desk) {
  act = "drawer";
  table.isThere = true;
  table.open = 1;
  Object.assign(show, { hundred: 100, two: 1, years: 0 });
  Object.assign(notes, { size: 1, up: 1, isInHand: false });
  look("drawer", Infinity);
  teller.ready("drawer", "same", "idea");
  setCamera(0);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  sound.mood("warm", { loud: 0.35, open: 800, seconds: 2 });
  await desk.fade(0, 0.85);
  desk.remove();
  let years = 0;
  const over = at(onTable(0, 0.3, -6.3), 0, film.isTall ? -78 : -58);
  const year = label(() => (isLow() ? { x: film.W * 0.135, y: film.H * 0.3 } : over()), () => [String(2002 + Math.floor(years)), words.of("buys")(buys(years))], "year");
  const hundred = label(at(() => V(notes.at.x, notes.at.y + 0.1, notes.at.z), film.isTall ? 250 : 260, 0), () => [words.of("hundred")], "money");
  await film.wait(0.5);
  const said = tell("drawer", { rest: 1 });
  voice.paper();
  void film.during(1.9, (k) => (notes.up = 1 - smooth(k)));
  await film.wait(cue("drawer", "2002", "2002"));
  quiet(hundred);
  voice.drawer();
  await film.during(0.9, (k) => (table.open = 1 - k));
  sound.mood("alone", { loud: 0.32, open: 600, seconds: 2.5 });
  let heard = 0;
  await film.during(4.6, (k) => {
    years = until * smooth(k);
    show.years = years;
    show.hundred = Math.round(buys(years));
    if (100 - show.hundred > heard + 1) voice.crumb((heard = 100 - show.hundred) >> 1);
  });
  await said;
  act = "same";
  const still = tell("same", { rest: 0.8 });
  await film.wait(Math.max(0.1, cue("same", "hundert", "hundred") - 0.35));
  look("notes", 0.8);
  voice.drawer();
  await film.during(1.1, (k) => (table.open = k));
  const same = label(at(() => V(notes.at.x, notes.at.y + 0.1, notes.at.z), film.isTall ? 0 : 270, film.isTall ? 128 : 0), () => [words.of("still")], "money");
  await film.wait(1.45);
  look("drawer", 0.7);
  await still;
  quiet(year, same);
}

async function idea() {
  await cut(() => {
    act = "idea";
    look("macro", Infinity);
    Object.assign(notes, { at: PALM.clone(), size: 0.92, up: 0, isInHand: true });
    ice.fresh();
    ice.freeze(0.02);
  });
  teller.ready("stepOne", "stepTwo");
  sound.mood("night", { loud: 0.3, open: 900, seconds: 2 });
  await film.wait(0.7);
  const said = tell("idea", { rest: 1.2 });
  await film.wait(0.8);
  voice.freeze();
  it.isThere = true;
  coin.light.value = 0.8;
  await film.during(2.2, (k) => {
    ice.freeze(mix(0.02, 1, smooth(k) ** 0.8));
    notes.size = 0.92 * (1 - smooth((k - 0.35) / 0.6));
    coin.light.value = 0.8 * (1 - smooth((k - 0.35) / 0.65));
  });
  notes.size = 0;
  ice.fresh();
  const saved = label(savedAt, () => [words.of("saved")], "ice");
  await said;
  await film.wait(0.6);
  quiet(saved);
}
/** Above the coin, wherever the camera is. */
const savedAt = () => {
  if (isLow() && act === "stepThree") return { x: film.W * 0.15, y: film.H * 0.46 };
  const p = onScreen(V(PALM.x, PALM.y + 0.3, PALM.z - 1.05));
  return { x: p.x, y: Math.max(p.y - (act === "stepThree" ? 40 : 28), film.isTall ? 190 : act === "stepThree" ? 112 : 56) };
};

async function steps() {
  let coins = 10;
  let bread = 10;
  let bank, fresh, much, food, one, it_;
  await cut(() => {
    act = "stepOne";
    table.isThere = true;
    Object.assign(show, { coins: 10, bread: 10, bank: 1 });
    Object.assign(BANK, AT_COINS);
    look("bank", Infinity);
  });
  teller.steps(["s1", "s2", "s3"], 1);
  sound.mood("open", { loud: 0.42, open: 800, seconds: 1.5 });
  bank = label(at(onTable(BANK.x, film.isTall ? 0 : 1.0, BANK.z), film.isTall ? 30 : 0, film.isTall ? 44 : -26), () => [words.of("bank")]);
  await film.wait(0.4);
  const said = tell("stepOne", { rest: 0.8 });
  await film.wait(Math.max(0.4, cue("stepOne", "Jetzt", "A new loan") - 1.4));
  void film.during(0.8, (k) => (show.spray = k));
  await film.wait(0.6);
  fresh = label(at(onTable(-3.5, 1.35, -2.0), film.isTall ? 90 : 60, film.isTall ? -74 : -24), () => [words.of("newMoney")], "ice");
  await film.wait(0.8);
  for (let i = 0; i < 6; i++) {
    voice.clink(0.24);
    await film.during(0.49, (k) => (show.coins = 10 + i + k));
    coins = 11 + i;
  }
  await said;
  teller.steps(["s1", "s2", "s3"], 2);
  act = "stepTwo";
  quiet(bank, fresh);
  void film.during(0.8, (k) => (show.spray = 1 - k));
  look("goods", 1.3);
  void film.during(1.2, (k) => (show.bank = 1 - k));
  await film.wait(0.5);
  const beside = isLow();
  much = label(beside ? at(onTable(COINS(4)[0] - 0.5, 0.1, COINS(4)[1] - 0.4), 0, 0, "right") : at(onTable(COINS(1)[0] + 0.4, 0.2, COINS(12)[1]), 0, film.isTall ? -66 : -46), () => [words.of("coins")(coins)], "ice");
  food = label(beside ? at(onTable(LOAVES(3)[0] + 0.55, 0.1, LOAVES(4)[1]), 0, 0, "left") : at(onTable(LOAVES(1)[0] + 0.44, 0.3, COINS(12)[1]), 0, film.isTall ? -66 : -46), () => [words.of("loafCount")(bread)], "food");
  const less = read("stepTwo", [["eine Münze", "a coin"], ["drei Viertel", "three quarters"]], 1.12);
  await film.wait(0.7);
  for (let i = 0; i < 2; i++) {
    voice.stone(3 + i);
    await film.during(0.6, (k) => (show.bread = 10 + i + k));
    bread = 11 + i;
  }
  await less.until(0, 1.74);
  voice.clink(0.2);
  await film.during(0.7, (k) => (show.pair = k));
  one = label(at(onTable(PAIR[0][0] - 0.55, 0.1, PAIR[0][1]), 0, 0, "right"), () => [words.of("oneCoin")]);
  let whole = 1;
  it_ = label(at(onTable(PAIR[1][0] + 0.6, 0.15, PAIR[1][1]), 0, 0, "left"), () => [words.of(whole < 0.9 ? "lessLoaf" : "howMuch")], "food");
  await less.until(1, 0.21);
  voice.crumb(3);
  await film.during(0.9, (k) => (show.whole = whole = 1 - 0.25 * smooth(k)));
  await less.done;
  await film.wait(0.4);
  quiet(much, food, one, it_);
}

/** The ice melts for thirty-five years, by the real sum. */
async function melting() {
  let year;
  await cut(() => {
    act = "stepThree";
    ice.fresh();
    it.isThere = true;
    life.pair = 1;
    look("macro", Infinity);
  });
  teller.steps(["s1", "s2", "s3"], 3);
  teller.ready("stepThree", "goal", "cost");
  sound.mood("open", { loud: 0.36, open: 800, seconds: 2 });
  const saved = label(savedAt, () => [words.of("saved")], "ice");
  await film.wait(0.3);
  const said = tell("stepThree", { rest: 0.4 });
  isWarm = true;
  cradle = 0.6;
  const first = cue("stepThree", "Steigen Preise", "If prices");
  const go = (from, to) => (k) => {
    life.ice = mix(from, to, k);
    ice.melt(share(life.ice));
    setWater(1 - ice.left);
  };
  await film.during(first * 0.4, go(0, 1.2));
  quiet(saved);
  year = label(savedAt, () => [words.of("years")(Math.floor(life.ice + 0.01)), words.of("left")(Math.round(share(Math.floor(life.ice + 0.01)) * 100))], "year");
  await film.during(first * 0.6 + 0.4, go(1.2, 3.4));
  look("meet", 0.75);
  sound.mood("tense", { loud: 0.3, open: 600, seconds: 2.5 });
  await film.during(8, go(3.4, 35));
  isWarm = false;
  voice.drip(0.24, 66);
  look("macro", 0.7);
  await said;
  await film.wait(2.6);
  teller.noSteps();
  quiet(year);
}

async function goal() {
  const all = [];
  await cut(() => {
    act = "goal";
    table.isThere = true;
    gauge.is.value = 1;
    gauge.level.value = markAt(0);
    look("post", Infinity);
  });
  sound.mood("open", { loud: 0.36, open: 760, seconds: 2 });
  const mark = (value, name, look_) => label(at(onTable(0.85, markAt(value), -2.3), 14, 0, "left"), () => [words.of(name)], look_);
  all.push(label(at(onTable(0, 3.15, -2.3), 0, -34), () => [words.of("post")]));
  const said = read("goal", [["steigen", "rise"], ["gleich", "level"], ["fallen", "fall"]], 1.05);
  for (const [i, [to, name, style]] of [[2, "aim", "aim"], [0, "zero", ""], [-1, "fall", "ice"]].entries()) {
    await said.until(i, 0.79);
    const from = gauge.level.value;
    await film.during(0.73, (k) => (gauge.level.value = mix(from, markAt(to), smooth(k))));
    all.push(mark(to, name, style));
    sound.note("glass", [74, 69, 66][i], { loud: 0.09, wet: 0.91 });
  }
  await said.done;
  quiet(...all);
}

async function cost() {
  await cut(() => {
    act = "cost";
    life.ice = 35;
    ice.fresh();
    ice.melt(share(35));
    it.isThere = true;
    setWater(1 - ice.left);
    cradle = 0.6;
    look("macro", Infinity);
  });
  teller.ready("build", "take", "next");
  sound.mood("alone", { loud: 0.3, open: 560, seconds: 2 });
  await film.wait(0.2);
  const said = tell("cost", { rest: 1.4 });
  const saved = label(savedAt, () => [words.of("saved"), words.of("noInterest")], "ice");
  look("cost", 1.1);
  const [a, b, c] = [["Haus", "house"], ["Kinder", "children"], ["Alter", "old age"]].map((pair) => cue("cost", ...pair));
  void film.during(a, (k) => (house.value = 0.62 * k));
  await film.wait(a);
  const [x, z] = HOUSE;
  const all = [label(at(V(x - 0.2, snowAt(x, z) + 1.7, z), 0, -34), () => [words.of("house")])];
  sound.note("wood", 50, { loud: 0.2 });
  void film.during(0.6, (k) => (life.family = k));
  await film.wait(b - a);
  all.push(label(at(V(CHILD[0], footAt(...CHILD), CHILD[1]), film.isTall ? -10 : -10, 34), () => [words.of("children")]));
  await film.wait(c - b);
  all.push(label(at(V(OLD[0], footAt(...OLD), OLD[1]), film.isTall ? 40 : 70, film.isTall ? 92 : 26), () => [words.of("old")]));
  await said;
  quiet(saved, ...all);
}

/** Something falls into the open hand that does not melt, and thirty-five years grow around it. */
async function build() {
  await cut(() => {
    act = "build";
    Object.assign(life, { runners: 1, isKept: true });
    look("fall", Infinity);
    ice.fresh();
    HEARD.stone = HEARD.tree = 0;
    HEARD.chord = "";
  });
  sound.hush(0.08);
  await film.wait(1.5);
  coin.kept.value = coin.light.value = 1;
  it.isThere = true;
  await film.during(1.25, (k) => {
    it.at.copy(PALM).setY(PALM.y + 8.5 * (1 - k * k));
    const a = (1 - k) * (isCalm ? 0 : 1.6);
    it.lean.set(Math.sin(a) + LEAN.x, Math.cos(a), LEAN.z).normalize();
    it.turn = (1 - k) * (isCalm ? 0 : 2.4);
  });
  it.at.copy(PALM);
  it.lean.copy(LEAN);
  it.turn = 0;
  voice.land();
  shake = 1;
  cradle = 0.8;
  void film.during(3, (k) => (coin.light.value = mix(1.15, 0.4, smooth(k))));
  look("macro", 1.1);
  await film.wait(0.7);
  const said = tell("build", { rest: 0.5 });
  teller.ready("oven", "loaves", "price", "fifth");
  const saved = label(savedAt, () => [words.of("saved")], "money");
  let year;
  void film.during(1, (k) => (life.pair = k));
  const points = [[0, 0], [2.4, 0], [5, 1.4], [9, 7], [13, 15], [17, 24], [21, 35]];
  const see = (name, speed) => shot !== SHOTS[name] && look(name, speed);
  let isBloom = false;
  let t = 0;
  await film.during(21, (_, seconds) => {
    t = seconds;
    life.kept = between(points, t);
    house.value = 1.05 * smooth((life.kept - 3) / 13);
    late = smooth((t - 17) / 4);
    if (t > 2.6) see("plant", 0.8), quiet(saved);
    if (life.kept >= 1) year ??= label(() => ({ x: film.W * (film.isTall ? 0.5 : 0.33), y: film.isTall ? film.H * 0.13 : 74 }), () => [words.of("years")(Math.min(35, Math.floor(life.kept + 0.01))), words.of("all")], "year");
    if (t > 7) see("grow", 0.7);
    if (t > 15) see("spring", 0.6);
    if (t > 18.6 && !isBloom) (isBloom = true), voice.bloom();
  });
  life.kept = 35;
  await said;
  sound.mood("home", { loud: 0.7, open: 1500, seconds: 1 });
  await film.wait(3.2);
  quiet(year);
}

async function more() {
  act = "oven";
  const shot = bakery(film, words);
  const { state } = shot;
  film.breadExample = { before: inBasket(oven.initial), after: inBasket(oven.improved) };
  sound.mood("home", { loud: 0.22, open: 900, seconds: 1 });
  await shot.fade(1);
  const change = read("oven", [["heiße Luft", "airflow"], ["mehr Mehl", "extra flour"]]);
  await change.until(0, 0.56);
  void film.during(2.2, (k) => (state.air = smooth(k)));
  await change.until(1, 0.23);
  void sound.cue("loaves");
  await film.during(1.8, (k) => (state.flour = smooth(k)));
  await change.done;
  act = "loaves";
  const grow = read("loaves", [["hundertfünfundzwanzig", "a hundred and twenty-five"], ["tausend", "thousand"]]);
  await film.during(0.75, (k) => (state.list = smooth(k)));
  await grow.until(0, 0.55);
  void sound.cue("crust");
  await film.during(1.33, (k) => (state.extra = k));
  await grow.until(1, 0.97);
  await film.during(0.7, (k) => (state.spent = smooth(k)));
  await grow.done;
  act = "price";
  const prices = read("price", [["acht Münzen", "eight coins"]], 1.1);
  await film.during(0.92, (k) => (state.compare = smooth(k)));
  await prices.until(0, 0.45);
  await film.during(0.93, (k) => (state.lower = smooth(k)));
  await prices.done;
  act = "fifth";
  const fifth = read("fifth", [["fünftes", "fifth"]], 1.26);
  await film.during(0.86, (k) => (state.kitchen = smooth(k)));
  await fifth.until(0, 0.53);
  void sound.cue("crust", { level: 0.84 });
  await film.during(0.88, (k) => (state.fifth = smooth(k)));
  await fifth.done;
  await shot.fade(0, 1.06);
  shot.remove();
}

async function home() {
  act = "home";
  void film.during(7, (k) => (life.visit = smooth(k)));
  sound.mood("home", { loud: 0.5, open: 1100, seconds: 3 });
  await tell("take", { rest: 1.2 });
  look("gift", 0.9);
  sound.mood("warm", { loud: 0.4, open: 900, seconds: 2 });
  const said = tell("next", { rest: 1.2 });
  await film.wait(Math.max(0.1, cue("next", "Buch", "book") - 0.85));
  void film.during(1.1, (k) => (book.value = smoother(k)));
  await film.wait(0.9);
  sound.note("wood", 57, { loud: 0.22, wet: 0.5 });
  const next = label(at(V(BOOK[0], footAt(BOOK[0], BOOK[1]) + 0.3, BOOK[1]), film.isTall ? 0 : 150, film.isTall ? -90 : 0), () => [words.of("book")]);
  await said;
  quiet(next);
  await film.during(1, (k) => (coin.light.value = 0.4 + k * 1.6));
  void film.during(1.2, (k) => (coin.light.value = 2 * (1 - k)));
  await words.end({ from: () => onScreen(V(PALM.x, PALM.y + 0.25, PALM.z), Math.min(film.W, film.H) * 0.12) });
  act = "over";
}

document.fonts?.load?.("400 24px Fraunces").catch(() => {});
film.start(renderer);
globalThis.film = Object.assign(film, {
  /** For the tour: runs until something is so. */
  async to(test, most = 240) {
    film.isBlind = true;
    let isFound = false;
    for (let t = 0; t < most && !(isFound = Boolean(test())); t += 0.05) await film.run(0.05, 0.05);
    film.isBlind = false;
    return isFound;
  },
  words, life, show, notes, table, gauge, house, book, ice, coin, world, lens, hand, eye, SHOTS, look, works,
});
Object.defineProperties(film, { act: { get: () => act }, line: { get: () => document.getElementById("together-line").textContent } });
await film.wait(0.05);
await drawer(await postageDesk());
await idea();
await steps();
await melting();
await goal();
await cost();
await build();
await more();
await home();
