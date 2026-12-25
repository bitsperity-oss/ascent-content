// The Last Drop. How many there are: a tower without a top, and a river that gets thinner by a plan until one drop is left.
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { sound } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import { ALL, dayOf, epochOf, issued, LAST, PERIOD, share, subsidy } from "./clock.js";
import { blink, label, layLabels, quiet, relabel } from "./labels.js";
import { lines } from "./lines.js";
import { BANK, bank, DOOR, GROUND, heightOf, lend, moveBank, showBank, TOWER } from "./night/bank.js";
import { bead, overWorld } from "./night/bead.js";
import { LOAF, showBread } from "./night/bread.js";
import { carry, forget, letGo, moveFall, pearlsInTheAir, reached, river } from "./night/fall.js";
import { crowd, HERE, moveWatcher, nearest, watcher } from "./night/folk.js";
import { great, moveLake, ring, water, write } from "./night/lake.js";
import { layMills, mills, moveMills, pay, showMills } from "./night/mills.js";
import { DEPTH, motes, showMotes } from "./night/motes.js";
import { movePillar, pillar, pointOn } from "./night/pillar.js";
import { trail, turn } from "./night/sky.js";
import { camera, draw, fit, FOOT, HIGH, isSmall, lens, renderer, WALL, world } from "./night/stage.js";
import times from "./voice.json";
import { voice } from "./voice.js";

const button = document.querySelector("#time");
const drawn = document.querySelector("#drawn");
const sum = document.querySelector("#sum");
const today = epochOf(new Date());

const state = {
  act: "opening",
  epoch: 0,
  isDry: true, // before the first one there is no river
  isShut: true,
  forced: 0, // what somebody would like to have beyond the rule
  rush: 0, // how fast time runs
  isYear: false,
  ring: -1,
  splits: 0,
  isNear: false,
  kick: 0,
  lent: 0,
  isAsked: false,
};
const swing = { at: 0, go: 0 };

/** What is drawn: the first four times it is as narrow as the rule says, after that the thread gets thinner more slowly, or nobody could see it. */
const drawnAs = (n) => (n <= 4 ? n : 4 + (n - 4) * 0.6);
const isStill = () => state.epoch >= LAST;

// ---------------------------------------------------------------- the camera
const view = { eye: new THREE.Vector3(), to: new THREE.Vector3(), fov: 44 };
const isLow = () => film.H < 500 && !film.isTall;
const poses = {
  bank: () => (film.isTall ? { eye: [-0.8, GROUND + 2.6, 669], to: [-0.8, GROUND + 6.4, 612], fov: 52 } : { eye: [4, GROUND + 2.4, 651], to: [3.4, GROUND + (isLow() ? 2.6 : 4.6), 612], fov: isLow() ? 50 : 44 }),
  tower: () => (film.isTall ? { eye: [5, GROUND + 2.4, 652], to: [8, GROUND + 38, 612], fov: 62 } : { eye: [2, GROUND + 2.2, 648], to: [6.2, GROUND + 32, 612], fov: 56 }),
  shore: () => (film.isTall ? { eye: [-7.5, 14, 1000], to: [6, 285, -1066], fov: 53 } : { eye: [0, 14, 1000], to: [0, isLow() ? 235 : 266, -1066], fov: isLow() ? 52 : 44 }),
  mills: () => (film.isTall ? { eye: [0, -36, 262], to: [0, 104, -1066], fov: 62 } : { eye: [0, -38, 238], to: [0, isLow() ? -8 : 128, -1066], fov: isLow() ? 60 : 55 }),
  people: () => (film.isTall ? { eye: [-7, 22, 1008], to: [6, 205, -1066], fov: 60 } : { eye: [0, 22, 1008], to: [0, isLow() ? 170 : 196, -1066], fov: isLow() ? 56 : 50 }),
  quiet: () => (film.isTall ? { eye: [-8, 15, 1000], to: [8, 296, -1066], fov: 54 } : { eye: [-2.5, 11.5, 985], to: [-2, isLow() ? 206 : 228, -1066], fov: isLow() ? 50 : 44 }),
  bread: () => (film.isTall ? { eye: [HERE.x + 0.8, HERE.y + 1.75, HERE.z + 7.9], to: [HERE.x + 0.8, HERE.y + 0.7, HERE.z], fov: 46 } : { eye: [HERE.x + 0.95, HERE.y + 1.62, HERE.z + 4.1], to: [HERE.x + 0.95, HERE.y + 1.12, HERE.z], fov: isLow() ? 41 : 43 }),
  over: () => ({ eye: [0, 240, 250], to: [0, 330, -1066], fov: film.isTall ? 58 : 48 }),
  wall: () => ({ eye: [60, 560, -640], to: [0, 700, -1080], fov: film.isTall ? 60 : 50 }),
  brink: () => ({ eye: [6, HIGH - 14, -985], to: [0, HIGH - 8, WALL + 20], fov: film.isTall ? 50 : 40 }),
  after: () => (film.isTall ? { eye: [0, 205, 900], to: [0, 235, -1066], fov: 62 } : { eye: [0, 225, 860], to: [0, isLow() ? 170 : 215, -1066], fov: isLow() ? 52 : 50 }),
};
const at = (name) => {
  const { eye, to, fov } = poses[name]();
  return { eye: new THREE.Vector3(...eye), to: new THREE.Vector3(...to), fov };
};
let pose = "bank";
let flight;
function cut(name) {
  pose = name;
  flight = undefined;
}
/** From pose to pose in one breath. */
async function fly(names, seconds, ease = smoother) {
  const from = { eye: view.eye.clone(), to: view.to.clone(), fov: view.fov };
  const stops = names.map(at);
  const eyes = new THREE.CatmullRomCurve3([from.eye, ...stops.map(({ eye }) => eye)], false, "centripetal");
  const tos = new THREE.CatmullRomCurve3([from.to, ...stops.map(({ to }) => to)], false, "centripetal");
  const fovs = [from.fov, ...stops.map(({ fov }) => fov)];
  const mine = (flight = {});
  if (isCalm) {
    await film.during(0.7, (k) => mine === flight && (lens.light.value = 1 - smooth(k)));
    if (mine === flight) cut(names.at(-1));
    await film.during(0.7, (k) => (lens.light.value = smooth(k)));
    return;
  }
  await film.during(seconds, (k) => {
    if (mine !== flight) return;
    const e = ease(k);
    eyes.getPoint(e, view.eye);
    tos.getPoint(e, view.to);
    const i = Math.min(fovs.length - 2, Math.floor(e * (fovs.length - 1)));
    view.fov = mix(fovs[i], fovs[i + 1], smooth(e * (fovs.length - 1) - i));
  });
  if (mine === flight) cut(names.at(-1));
}
/** It gets dark for a moment, and the world is another one. */
async function change(fn, { out = 0.6, back = 0.8 } = {}) {
  await film.during(out, (k) => (lens.light.value = 1 - smooth(k)));
  fn();
  void film.during(back, (k) => (lens.light.value = smooth(k)));
}
const spare = new THREE.Vector3();
function look(time) {
  if (!flight) {
    const { eye, to, fov } = at(pose);
    view.eye.copy(eye);
    view.to.copy(to);
    view.fov = fov;
  }
  camera.position.copy(view.eye);
  // Near things show every tremble.
  const far = clamp(view.eye.distanceTo(view.to) / 2000);
  const loud = (isCalm ? 0 : world.roar.value ** 1.5 * 0.9 + state.kick * 4 + voice.grind * 3) * far;
  camera.position.x += (Math.sin(time * 0.23) * 0.35 + Math.sin(time * 47) * 0.035 * loud) * far;
  camera.position.y += (Math.sin(time * 0.31) * 0.2 + Math.sin(time * 53 + 1) * 0.045 * loud) * far;
  camera.fov = view.fov;
  spare.copy(view.to);
  spare.y += Math.sin(time * 41) * 1.6 * loud + state.kick * 26 * far;
  camera.up.set(0, 1, 0);
  camera.lookAt(spare);
}
function pointOf(x, y, z, size = 20) {
  camera.updateMatrixWorld();
  camera.updateProjectionMatrix();
  spare.set(x, y, z).project(camera);
  return { x: (spare.x * 0.5 + 0.5) * film.W, y: (0.5 - spare.y * 0.5) * film.H, size, isBehind: spare.z > 1 };
}

// ---------------------------------------------------------------- the world in every step
let owed = 0;
let count = 0;
let halvings = 0;
function step(dt, time) {
  const { act } = state;
  while (state.epoch >= halvings + 1 && halvings < LAST) halve(++halvings);
  voice.rush = follow(voice.rush, state.rush, dt, 5);
  world.drift.value += dt * (0.1 + (isCalm ? 2 : 9) * voice.rush);
  turn.value += dt * (0.0016 + (isCalm ? 0.05 : 0.5) * voice.rush);
  trail.value = follow(trail.value, isCalm ? 0 : 0.2 * voice.rush, dt, 3);
  state.kick *= Math.exp(-dt * 5);

  // Somebody wants more than the rule gives.
  const wanted = act === "check" && !state.isShut ? state.forced : 0;
  voice.grind = follow(voice.grind, state.isShut ? 0 : Math.min(1, Math.abs(wanted - river.forced) * 6 + (wanted > 0 ? 0.25 : 0)), dt, 6);
  river.forced = follow(river.forced, wanted, dt, state.isShut ? 7 : 3);
  const n = Math.min(halvings, LAST);
  const isGone = state.isDry || isStill();
  river.halved = isGone ? 40 : drawnAs(n);
  voice.river = follow(voice.river, isGone ? river.forced * 0.35 : 2 ** -n, dt, 9);

  const now = Math.max(state.isDry ? reached() : isStill() ? 0 : reached(), river.forced * 0.4);
  world.roar.value = follow(world.roar.value, isStill() ? 0 : now, dt, 3);
  world.spray.value = follow(world.spray.value, isStill() ? 0 : Math.min(1, now ** 0.55), dt, 0.9);
  const calm = 1 - Math.min(1, now ** 0.5);
  // A number may arrive with the waves, and then it rests.
  water.rest.value = water.signIs.value < 0.1 ? 0 : follow(water.rest.value, 1 - 0.75 * smooth(voice.rush), dt, 2.2);
  water.rough.value = follow(water.rough.value, act === "above" ? 0 : 0.028 + 0.972 * (1 - calm) ** 1.15, dt, 1.2);
  if (act !== "above") world.level.value = follow(world.level.value, -56 * (1 - share(state.epoch)), dt, 3);
  world.cover.value = follow(world.cover.value, state.epoch < 5 ? 0.72 : mix(0.6, 0.12, smooth((state.epoch - 5) / 12)), dt, 0.9);
  world.haze.value = mix(0.55, 1, 1 - calm);
  voice.forest = follow(voice.forest, state.isDry ? 0.5 : smooth((state.epoch - 5.2) / 4), dt, 0.8);
  pillar.fill.value = share(Math.min(state.epoch, LAST));

  // Single pearls, fewer and fewer, and from about 2136 on one like the other.
  if (n >= 8 && !isGone) {
    // No clock lets them go; they come when they come.
    owed += dt * 15 * (0.055 ** clamp((n - 8) / 23)) * (Math.random() < 0.5 ? 0.3 : 1.7);
    while (owed > 1) {
      owed--;
      const mine = ++count;
      letGo({ x: (Math.random() - 0.5) * mix(5, 0.4, clamp((n - 8) / 8)), light: 0.8, onLand: ({ x }) => {
        const seldom = clamp((n - 8) / 14);
        ring(x, FOOT, { strong: mix(0.03, 0.2, seldom), pace: 52, reach: mix(160, 620, seldom), broad: mix(4, 9, seldom) });
        if (seldom > 0.1 || mine % 3 === 0) voice.pearl(mine, 0.3 + 0.7 * seldom);
      } });
    }
  }
  if (state.isYear && fresh) fresh.box.classList.toggle("long", state.epoch >= 6);
  if (state.isYear) write(String(dayOf(Math.min(state.epoch, LAST - 0.0005)).getUTCFullYear()));

  if (state.ring >= 0) {
    state.ring += dt * 1.6;
    const far = 2350 * (1 - (1 - clamp(state.ring / 15)) ** 1.55);
    great.at.set(0, FOOT, Math.max(1, far), 0.95 * smooth(state.ring / 0.3) * (1 - 0.72 * smooth((state.ring - 5) / 9)));
    great.broad = mix(12, 28, smooth(state.ring / 7));
    crowd.wake.value = 1;
  }
  if (act === "drop") {
    // Water holds together like a spring that is very soft.
    for (let i = 0; i < 4; i++) {
      swing.go += (-swing.at * 230 - swing.go * 2) * (dt / 4);
      swing.at += swing.go * (dt / 4);
    }
    bead.shake.value = clamp(swing.at, -0.16, 0.16);
  }
  if (act === "parts") motes.step.value = follow(motes.step.value, Math.min(state.splits, DEPTH), dt, 5);
  moveBank(dt);
  moveMills(dt);
  movePillar();
  moveFall(dt);
  moveLake(dt);
  moveWatcher(time);
  voice.step(dt);
  look(time);
  sketch?.();
  layLabels();
}
/** What is drawn into the picture with lines, moved with it in every step. */
let sketch;

function halve(n) {
  if (state.isNear) return;
  voice.blow(n);
  if (n < 6 && !isCalm) state.kick = 0.72 ** (n - 1);
  if (n < 6) void film.wait(5.4).then(() => voice.lands(n));
  if (fresh && n < 12) blink(fresh);
  const chords = ["alone", "alone", "night", "dark", "open", "tense", "warm", "lift", "hope", "open", "warm", "night"];
  sound.mood(chords[Math.min(n, chords.length - 1)], { loud: n < 2 ? 0.18 : Math.max(0.12, 0.5 - Math.abs(n - 6) * 0.05), open: 420 + 45 * Math.min(n, 10), seconds: 1.2 });
}

const film = createFilm({ step, draw: (dt) => film.isBlind || draw(dt, state.isNear && overWorld), highest: isSmall ? 1.75 : 1.5, resize: (one) => {
  fit(one);
  // The year lies where nothing else is, as large as the window allows.
  water.signAt.value.set(film.isTall ? 0.012 : 0, film.isTall ? 0.09 : isLow() ? 0.072 : 0.077, film.isTall ? 0.17 : 0.16);
  pillar.spot.value.set(...(film.isTall ? [212, -150] : [500, -150]));
} });
const words = createWords(film, sound, lines, () => queueMicrotask(named));
const teller = createTeller(film, sound, words, times);
const { tell } = teller;
function named() {
  button.querySelector("span").textContent = words.of("run");
  relabel();
}
/** Waits until the narrator comes to a word of the line that begins now. */
const cue = (line, name) => {
  const text = words.of(line);
  const from = text.indexOf(words.of("cues")[name]);
  if (from < 0) throw new Error(`${line} does not say ${name}`);
  return film.wait(0.3 + (from / text.length) * times[words.language][line]);
};
const say = (key) => () => [words.of(key)];
const mark = (put, lines, className) => label(film, put, lines, className);
const number = (value, digits = 0) => value.toLocaleString(words.language, { maximumFractionDigits: 8, minimumFractionDigits: digits });
const coins = (satoshi) => number(Number(satoshi) / 1e8);
const STEPS = ["s1", "s2", "s3"];
const act = (name) => (state.act = name);
let fresh;
let level;
let lastOne;
let falling; // the last drop

// ---------------------------------------------------------------- a tower without a top
async function euros() {
  act("bank");
  const tall = film.isTall;
  const chapel = BANK.y + 12.4;
  const sign = mark(() => pointOf(BANK.x, chapel, BANK.z + 4), say("bank"));
  const year = new Date().getFullYear() + 10;
  let isCounting = false;
  const aside = () => (film.isTall ? { x: film.W / 2, y: film.H * 0.13 } : { x: film.W * 0.815, y: film.H * 0.3 });
  const counter = mark(aside, () => (isCounting ? [number(state.lent), words.of("newEuros")] : ["?", words.of("inYear")({ year })]), "big");
  counter.isLive = true;
  const said = tell("who", { rest: 1.2 });
  const count = (by, seconds) => {
    let done = 0;
    return film.during(seconds, (k) => {
      const now = Math.round(by * smooth(k));
      state.lent += now - done;
      done = now;
    });
  };
  const atDoor = () => ({ ...pointOf(BANK.x - (tall ? 1.4 : 5.2), GROUND + 4.1, BANK.z + 8.2) });
  /** Somebody gets a loan, and the money for it is new. */
  const loan = (i, seconds) => {
    const much = [300_000, 20_000, 12_000, 4_000_000, 90_000][i % 5];
    lend(isSmall ? 26 : 34);
    bank.glow.value = 1.5;
    void film.during(0.9, (k) => (bank.glow.value = 1 + 0.5 * (1 - k)));
    sound.note("wood", 62 + [0, 4, 7, 2, 9][i % 5], { loud: 0.2 });
    sound.air({ from: 2600, to: 1300, seconds: 0.6, loud: 0.05, attack: 0.05, pan: 0.2 });
    void film.wait(0.25).then(() => count(much, 0.7));
    if (!seconds) return;
    const one = mark(atDoor, () => [`${words.of("loan")}: ${number(much)} €`, words.of("loans")[i % 5]], "gold");
    void film.wait(seconds).then(() => quiet(one));
  };
  const back = cue("who", "back");
  const limit = cue("who", "limit");
  const grow = (to, seconds, ease = smooth) => {
    const from = bank.grown.value;
    return film.during(seconds, (k) => (bank.grown.value = mix(from, to, ease(k))));
  };
  await cue("who", "made");
  isCounting = true;
  blink(counter);
  sound.mood("open", { loud: 0.3, open: 600 });
  void grow(26, 2.6);
  loan(0, 1.3);
  await film.wait(1.6);
  loan(1, 1.05);
  await back;
  // A loan comes back, and the euros that were made for it are gone.
  const atTower = () => (tall ? { x: film.W / 2, y: film.H * 0.27 } : isLow() ? atDoor() : { ...pointOf(TOWER.x + 2.4, GROUND + 5, TOWER.z), side: 1 });
  const returned = mark(atTower, () => [`${words.of("paidBack")}: ${number(300_000)} €`, words.of("gone")], "mid gone");
  lend(isSmall ? 40 : 60, true);
  sound.mood("alone", { loud: 0.2, open: 420 });
  sound.air({ from: 1300, to: 2600, seconds: 1.4, loud: 0.05, attack: 0.9, pan: -0.2 });
  for (const [i, note] of [69, 66, 62, 57].entries()) void film.wait(0.2 + i * 0.3).then(() => sound.note("wood", note, { loud: 0.13 }));
  void count(-300_000, 1.7);
  void grow(8, 1.9);
  await limit;
  quiet(returned, sign);
  // Others borrow more than that, and the tower gets higher than it ever was.
  sound.mood("open", { loud: 0.3, open: 700 });
  void grow(520, 5.2, (k) => k ** 1.9);
  void fly(["tower"], 2.8, smooth);
  let i = 2;
  let isOn = true;
  void (async () => {
    while (isOn) {
      loan(i++);
      await film.wait(Math.max(0.16, 0.6 * 0.86 ** i));
    }
  })();
  await film.wait(1.5);
  const noTop = mark(() => {
    const p = pointOf(TOWER.x, GROUND + Math.min(heightOf(), film.isTall ? 46 : 31), TOWER.z);
    return film.isTall ? { x: film.W * 0.5, y: film.H * 0.245 } : { x: Math.min(p.x - 70, film.W * 0.6), y: Math.max(film.H * 0.16, p.y), side: -1 };
  }, say("noLimit"), "gold mid");
  await said;
  isOn = false;
  quiet(counter, noTop);
}

// ---------------------------------------------------------------- the plan, and the river that keeps to it
const NS = "http://www.w3.org/2000/svg";
const shape = (kind, set, className = "") => {
  const one = document.createElementNS(NS, kind);
  if (className) one.setAttribute("class", className);
  for (const [key, value] of Object.entries(set)) one.setAttribute(key, value);
  drawn.append(one);
  return one;
};
/** The plan stands before the dry rock, large enough for a phone. */
function plan() {
  const ground = shape("rect", { rx: 18 }, "ground");
  const head = shape("text", { "text-anchor": "middle" }, "head");
  const under = shape("text", { "text-anchor": "middle" }, "under");
  const rows = [0, 1, 2, undefined].map((i) => ({
    wide: i === undefined ? 0 : 1 / 2 ** i,
    year: i === undefined ? 2140 : dayOf(i).getUTCFullYear(),
    much: i === undefined ? 0n : subsidy(i),
    k: 0,
    bar: shape("rect", { rx: 5 }, "bar"),
    left: shape("text", { "text-anchor": "end", "dominant-baseline": "middle" }),
    right: shape("text", { "dominant-baseline": "middle" }, "much"),
  }));
  const dots = shape("text", { "text-anchor": "middle", "dominant-baseline": "middle" });
  dots.textContent = "· · ·";
  const all = { rows, light: 1, head: 0 };
  sketch = () => {
    const [x, tall] = [film.W / 2, film.isTall];
    const full = tall ? film.W * 0.4 : film.W * 0.26;
    const [top, line] = [film.H * (tall ? 0.17 : isLow() ? 0.09 : 0.12), film.H * (tall ? 0.066 : isLow() ? 0.1 : 0.088)];
    const put = (one, set) => { for (const [key, value] of Object.entries(set)) one.setAttribute(key, value); };
    const out = full / 2 + (tall ? 76 : 120);
    put(ground, { x: x - out, y: top - line * 0.62, width: out * 2, height: line * 6.3, opacity: all.head * all.light });
    head.textContent = words.of("plan");
    under.textContent = words.of("planHead");
    put(head, { x, y: top, opacity: all.head * all.light });
    put(under, { x, y: top + (tall ? 25 : isLow() ? 20 : 30), opacity: all.head * all.light });
    for (const [i, { wide, year, much, k, bar, left, right }] of rows.entries()) {
      const y = top + line * (1.25 + i + (i === 3 ? 0.75 : 0));
      const half = Math.max(1.5, (full / 2) * wide * k);
      const light = smooth(k * 2 - 0.4) * all.light;
      put(bar, { x: x - half, y: y - line * 0.33, width: half * 2, height: line * 0.66, opacity: smooth(k * 3) * all.light });
      put(left, { x: x - full / 2 - 14, y: y + 1, opacity: light });
      put(right, { x: x + full / 2 + 14, y: y + 1, opacity: light });
      left.textContent = year;
      right.textContent = coins(much);
    }
    put(dots, { x, y: top + line * 4.1, opacity: smooth(rows[3].k * 2) * all.light });
  };
  return all;
}
const erase = () => {
  sketch = undefined;
  drawn.replaceChildren();
};
async function idea() {
  await change(() => {
    act("plan");
    showBank(false);
    nearest.at = undefined;
    cut("shore");
  });
  sound.mood("night", { loud: 0.35, open: 520 });
  const all = plan();
  const said = tell("idea", { rest: 0.4 });
  const picture = cue("idea", "picture");
  void film.during(0.5, (k) => (all.head = k));
  for (const [i, row] of all.rows.entries()) {
    void film.during(0.7, (k) => (row.k = outCubic(k)));
    sound.note("glass", [74, 69, 66, 50][i], { loud: 0.12, wet: 0.8 });
    await film.wait(0.5);
  }
  await picture;
  // The first one, on the third of January 2009.
  state.isDry = false;
  sound.thump({ note: 26, loud: 0.8, seconds: 2.4 });
  sound.air({ from: 300, to: 900, seconds: 3, loud: 0.3, attack: 1.4, wet: 0.7 });
  if (!isCalm) state.kick = 0.4;
  const { value: star } = world.star;
  void film.during(4, (k) => (star.w = smooth(k)));
  // The water comes down over the plan and takes its place.
  void film.wait(0.9).then(() => film.during(1, (k) => (all.light = 1 - smooth(k))));
  await film.wait(1.9);
  fresh = mark(() => {
    const { x, y } = pointOf(film.isTall ? 0 : 205, 690, WALL + 30);
    return film.isTall ? { x: film.W * 0.5, y: film.H * 0.245 } : { x: x + 22, y, side: 1 };
  }, say("fresh"), "mid");
  await said;
  erase();
}

// ---------------------------------------------------------------- step one: who gets them
async function wages() {
  act("wages");
  layMills(film.isTall);
  showMills(true);
  teller.steps(STEPS, 1);
  quiet(fresh);
  void fly(["mills"], 2.6);
  void film.during(9, (k) => (state.epoch = 0.12 * k));
  const said = tell("stepOne", { rest: 0.7 });
  const machines = cue("stepOne", "machines");
  const wage = cue("stepOne", "wage");
  await cue("stepOne", "appear");
  fresh = mark(() => {
    const { x, y } = pointOf(film.isTall ? 0 : 215, 560, WALL + 30);
    return film.isTall ? { x: film.W * 0.5, y: film.H * 0.27 } : { x: x + 26, y: isLow() ? film.H * 0.31 : y, side: 1 };
  }, () => [`+ ${coins(subsidy(0))}`, words.of("fresh"), words.of("everyTen")], "big");
  const high = ({ x, z }, more = 0) => pointOf(x, world.level.value + 19 + more, z);
  await Promise.race([machines, wage]);
  let isSaid = false;
  const tags = [];
  /** A page is sealed at one of them, and what is new goes there. */
  const seal = async (i) => {
    const mill = mills[i];
    mill.lit = 0.8;
    sound.note("wood", 57, { loud: 0.25 });
    sound.thump({ note: 40, loud: 0.3, seconds: 0.4 });
    const page = mark(() => { const p = high(mill, 5); return { x: p.x, y: p.y - 14 }; }, () => ["", words.of("page")], "page");
    tags.push(page);
    await film.wait(0.55);
    blink(fresh);
    await new Promise((landed) => pay(i, 0.95, landed));
    mill.lit = 1.3;
    [62, 69, 74].forEach((note, k) => sound.note("glass", note, { loud: 0.12, late: k * 0.07, wet: 0.8 }));
    quiet(page);
    const got = mark(() => { const p = high(mill, 5); return { x: p.x, y: p.y - 8 }; }, say("wage"), "gold");
    tags.push(got);
    if (isSaid) quiet(got);
    void film.wait(1.7).then(() => quiet(got));
  };
  const names = mark(() => { if (isLow()) return { x: film.W * 0.13, y: film.H * 0.5 }; const p = high(mills[2]); return { x: film.isTall ? film.W * 0.5 : p.x, y: film.isTall ? film.H * 0.7 : film.H * 0.735 }; }, say("machine"));
  void said.then(() => (isSaid = true));
  for (const i of [2, 1, 3, 2, 4, 0]) {
    if (isSaid) break;
    void seal(film.isTall ? [2, 1, 3][i % 3] : i);
    await film.until(() => isSaid, 1.75);
  }
  await said;
  quiet(names, fresh, ...tags);
}

// ---------------------------------------------------------------- step two: time runs
/** Goes to another time, at an even pace. */
const go = (to, seconds, ease = (k) => k) => {
  const from = state.epoch;
  return film.during(seconds, (k) => (state.epoch = mix(from, to, ease(k))));
};
const sign = (light, seconds = 1.2) => {
  const from = water.signIs.value;
  return film.during(seconds, (k) => (water.signIs.value = mix(from, light, smooth(k))));
};
async function halving() {
  act("run");
  teller.steps(STEPS, 2);
  // Out of sight before the year lies where they were.
  void fly(["shore"], 2.2).then(() => showMills(false));
  state.isYear = true;
  void film.wait(1.8).then(() => sign(1, 1));
  void film.during(1.8, (k) => (pillar.shown.value = smoother(k)));
  fresh = mark(() => {
    if (film.isTall) return { x: film.W * 0.29, y: film.H * 0.345 };
    const { x, y } = pointOf(-40 - 175 * 2 ** -Math.min(8, state.epoch), 640, WALL + 30);
    return { x: x - 26, y, side: -1 };
  }, () => [coins(subsidy(Math.min(halvings, LAST - 1))), words.of("fresh"), words.of("everyTen")], "big");
  fresh.isLive = true;
  const said = tell("stepTwo", { rest: 0.2 });
  // The one touch. Who does nothing sees it all the same.
  let isTouched = false;
  await film.wait(1.4);
  button.hidden = false;
  state.isAsked = true;
  requestAnimationFrame(() => button.classList.add("shown"));
  button.onclick = () => (isTouched = true);
  await film.until(() => isTouched, 5);
  state.isAsked = false;
  button.classList.add("pressed");
  sound.note("bowl", 57, { loud: 0.3 });
  void film.wait(0.35).then(() => button.classList.remove("shown"));
  void film.wait(0.9).then(() => (button.hidden = true));
  const end = mark(() => {
    const { x, y } = pointOf(...pointOn(1));
    return film.isTall ? { x: x + 4, y: y - 22, side: -1 } : isLow() ? { x: x + 18, y: y + 6, side: 1 } : { x, y: y - 24 };
  }, say("all"), "gold");
  level = mark(() => {
    const { x, y } = pointOf(...pointOn(pillar.fill.value));
    return { x: x - (film.isTall ? 10 : 16), y: Math.max(y, pointOf(...pointOn(1)).y + 18), side: -1 };
  }, () => [number(Math.floor(Number(issued(state.epoch * PERIOD)) / 1e8)), words.of("already")], "mid");
  level.isLive = true;
  state.rush = 0.6;
  await go(1, 2);
  const beside = () => ({ x: film.W * 0.5, y: film.H * 0.555 });
  const halved = mark(beside, say("halved"), "gold mid");
  await said;
  for (const [n, seconds] of [[2, 1.5], [3, 1.3], [4, 1.2]]) {
    await go(n, seconds);
    blink(halved);
  }
  await go(today, 0.7, outCubic);
  quiet(halved);
  state.rush = 0;
  // Here we are.
  const here = mark(() => ({ x: film.W / 2, y: pointOf(0, world.level.value, 380).y - 18 }), say("today"), "gold mid");
  sound.note("glass", 74, { loud: 0.14 });
  void film.during(0.8, (k) => (watcher.raise.value = smoother(k)));
  await film.wait(1.3);
  quiet(here);
  void film.during(1.4, (k) => (watcher.raise.value = 1 - smoother(k)));
  state.rush = 1;
  const thread = mark(beside, say("thread"), "gold mid");
  await go(20, 2.4, (k) => k ** 1.5);
  quiet(level, end, thread);
  quiet(fresh);
  teller.steps(STEPS, 3);
}

// ---------------------------------------------------------------- step three: the last one
async function last() {
  act("up");
  teller.ready("stepThree", "check");
  sound.mood("alone", { loud: 0.1, open: 260, seconds: 3 });
  const years = go(LAST - 0.06, 2.6);
  const drops = mark(() => ({ x: film.W / 2, y: film.H * (film.isTall ? 0.24 : 0.2) }), say("drops"), "mid");
  void sign(0, 2.2);
  void film.during(1.4, (k) => (pillar.shown.value = 1 - smoother(k)));
  // The star goes ahead, up the wet wall, to the place where the last one will hang.
  const { value: star } = world.star;
  const from = star.clone();
  const long = 3;
  void film.during(long, (k) => star.set(from.x, mix(from.y, HIGH - 12, smooth(k * 1.15)), mix(from.z, WALL + 66, smooth(k * 3)), mix(1, 5, smooth(k * 2)) * (1 - smooth((k - 0.86) / 0.14))));
  // The snow up there is bright from near.
  const dim = isCalm ? 1 : 0.55;
  if (!isCalm) void film.during(long, (k) => (lens.light.value = mix(1, dim, smooth(k * 1.7))));
  await Promise.all([fly(["over", "wall", "brink"], long), years]);
  state.rush = 0;
  quiet(drops);
  star.set(from.x, from.y, from.z, 0);
  await film.during(0.35, (k) => (lens.light.value = dim * (1 - smooth(k))));
  act("drop");
  state.isNear = true;
  state.isYear = false;
  state.epoch = LAST;
  halvings = LAST;
  owed = 0;
  Object.assign(bead.small.value, { x: 9, y: 0.1 });
  Object.assign(bead.gold, { value: 0 });
  void film.during(0.6, (k) => (lens.light.value = smooth(k)));
  const said = tell("stepThree", { rest: 0 });
  const under = cue("stepThree", "under");
  const over = cue("stepThree", "over");
  /** Water gathers and hangs. */
  void film.during(2.9, (k) => {
    const e = smooth(k);
    bead.round.value = mix(0.26, 0.8, e);
    bead.middle.value = mix(1.05, 0.27, e ** 1.5);
    bead.near.value = mix(1.12, 0.74, e);
    bead.gold.value = smooth((k - 0.2) / 0.6);
  });
  const beside = (high, tallHigh) => () => (film.isTall ? { x: film.W / 2, y: film.H * tallHigh } : { x: film.W * 0.68, y: film.H * high, side: 1 });
  await film.wait(0.5);
  const when = mark(() => (film.isTall ? { x: film.W / 2, y: film.H * 0.2 } : { x: film.W * 0.32, y: film.H * 0.45, side: -1 }), say("around"));
  await film.wait(0.9);
  const piece = mark(beside(0.45, 0.26), () => [`${number(Number(subsidy(LAST - 1)) / 1e8)} ${words.of("pieceIs")}`, words.of("piece")], "gold mid");
  sound.note("glass", 74, { loud: 0.12, wet: 1 });
  await under;
  quiet(piece, when);
  await film.wait(0.4);
  const all = mark(beside(0.45, 0.26), () => [number(Number(ALL) / 1e8, 4), words.of("under")], "gold mid");
  sound.note("bowl", 62, { loud: 0.2, wet: 1 });
  void film.during(2.5, (k) => (voice.silence = smooth(k)));
  await over;
  sound.hush(0.8);
  await said;
  teller.noSteps();
  quiet(all);
  voice.breath();
  // The label stays with it, all the way down and over the lake.
  lastOne = mark(() => {
    if (state.act === "drop") return film.isTall ? { x: film.W / 2, y: film.H * 0.26 } : { x: film.W * 0.68, y: film.H * 0.45, side: 1 };
    const { x, y } = pointOf(falling.x, Math.max(60, falling.y), FOOT - 32);
    return film.isTall ? { x, y: y - 44 } : { x: x + 34, y, side: 1 };
  }, say("lastOne"), "gold mid");
  await film.wait(0.35);
  // It lets go.
  const middle = bead.middle.value;
  swing.go += 1.6;
  await film.during(1.05, (k, t) => {
    bead.middle.value = middle - 0.16 * smooth(t * 3) - 0.42 * 9.8 * 0.5 * Math.max(0, t - 0.22) ** 2;
    // The thread between them tears and leaves a tiny one behind.
    const late = Math.max(0, t - 0.42);
    bead.small.value.set(t > 0.42 ? 0.72 - 0.42 * 9.8 * 0.5 * late ** 2 : 9, 0.075);
  });
}
/** The one moment without a word: it falls down the wall into the lake, and its ring runs out to everybody on the shore. */
async function silence() {
  act("above");
  state.isNear = false;
  world.level.value = 0;
  world.roar.value = world.spray.value = 0;
  world.cover.value = 0.1;
  water.rough.value = 0;
  water.signIs.value = 0;
  water.glow.value = 1;
  showMills(false);
  forget();
  river.halved = 40;
  carry.value = 1;
  cut("after");
  let isDown = false;
  falling = letGo({ x: 0, light: 1.6, age: 4, onLand: () => (isDown = true) });
  voice.falls(2.2);
  await film.until(() => isDown, 6);
  voice.plink();
  state.ring = 0;
  void film.wait(0.5).then(() => {
    sound.mood("home", { loud: 0.3, open: 700, seconds: 3 });
    sound.theme("deep", { beat: 0.95, loud: 0.4, wet: 1.2 });
  });
  for (let i = 0; i < 9; i++) void film.wait(1 + i * 0.4 + Math.random() * 0.3).then(() => sound.note("bell", [62, 66, 69, 74, 78, 81][i % 6], { loud: 0.035, pan: Math.sin(i * 2.2) * 0.8, wet: 1.4 }));
  await film.wait(2.3);
  voice.silence = 0;
}

// ---------------------------------------------------------------- why it stays like that
/** Lights on the far shore, one for each of these places in the width of the picture. */
function lightsAt(spots) {
  const found = [];
  for (let i = 0; i < crowd.places.length; i += 3) {
    const [x, y, z] = crowd.places.slice(i, i + 3);
    if (y < world.level.value || z > 200) continue;
    const p = pointOf(x, y + 2, z);
    if (!p.isBehind && p.x > 0 && p.x < film.W) found.push({ x, y: y + 2, z, at: p.x / film.W });
  }
  return spots.map((spot) => found.reduce((best, one) => (Math.abs(one.at - spot) < Math.abs(best.at - spot) ? one : best)));
}
async function check() {
  // The ring runs on, and where it comes to the shore, somebody watches.
  act("check");
  carry.value = 0;
  crowd.raise.value = 0.12;
  void fly(["people"], 2.4, smooth);
  void film.wait(5).then(() => film.during(3, (k) => (water.glow.value = 1 - k)));
  teller.ready("parts", "honest", "take", "next");
  const said = tell("check", { rest: 0.9 });
  const every = cue("check", "every");
  const refuse = cue("check", "refuse");
  // Somebody wants more, and the rock gives way.
  await film.wait(1.1);
  quiet(lastOne);
  sound.mood("tense", { loud: 0.3, open: 480 });
  Object.assign(state, { forced: 0.72, isShut: false });
  const extra = mark(() => {
    if (film.isTall) return { x: film.W / 2, y: film.H * 0.17 };
    const { x, y } = pointOf(0.5 * 420 * river.forced, 690, WALL + 30);
    return { x: x + 24, y, side: 1 };
  }, say("extra"), "bad mid");
  await every;
  const tall = film.isTall;
  const low = isLow();
  void film.during(2.4, (k) => (crowd.raise.value = mix(0.12, 1.2, k)));
  voice.many(0.8);
  const keepers = lightsAt(tall ? [0.32] : [0.17, 0.83]).map((one) => mark(() => {
    const p = pointOf(one.x, one.y, one.z);
    return { x: p.x, y: p.y + (low ? 26 : tall ? 44 : 44) };
  }, say("keeper")));
  await refuse;
  sound.mood("warm", { loud: 0.4, open: 600 });
  const nos = lightsAt(tall ? [0.06, 0.94, 0.16, 0.84, 0.09, 0.91] : [0.17, 0.83, 0.3, 0.7, 0.07, 0.93, 0.38, 0.61, 0.23, 0.76]).map((one, i) => async () => {
    await film.wait(i * 0.09);
    sound.note("wood", 50 + (i % 3) * 2, { loud: 0.22, pan: one.at * 2 - 1 });
    return mark(() => {
      const p = pointOf(one.x, one.y, one.z);
      return { x: p.x, y: p.y - (low ? 18 : 30) - (tall ? [0, 0, 38, 38, 76, 76] : [0, 0, 26, 26, 40, 40, 58, 58, 74, 74])[i] * (low ? 0.5 : 1) };
    }, say("no"), "no");
  });
  const all = nos.map((one) => one());
  await film.wait(0.9);
  Object.assign(state, { forced: 0, isShut: true });
  voice.shut();
  if (!isCalm) state.kick = 0.55;
  quiet(extra);
  await said;
  quiet(...keepers, ...(await Promise.all(all)));
}

// ---------------------------------------------------------------- one is enough for many
function split() {
  if (state.splits >= 27) return;
  state.splits++;
  voice.split(state.splits);
  write(number(Math.min(2 ** state.splits, 100_000_000)), 250);
  ring(0, motes.from.value.z, { strong: 0.12, pace: 70, reach: 260, broad: 4 });
}
async function parts() {
  act("parts");
  void fly(["quiet"], 2.6);
  const { from, light, away, scale } = motes;
  from.value.set(0, film.isTall ? 86 : 74, film.isTall ? 480 : 520);
  scale.value = film.isTall ? 0.82 : 1.25;
  showMotes(true);
  write("1", 250);
  void sign(1, 1.4);
  // One comes up out of the lake.
  const high = from.value.y;
  sound.mood("open", { loud: 0.34, open: 700 });
  sound.note("bowl", 57, { loud: 0.16 });
  void film.during(1.5, (k) => {
    light.value = smooth(k * 2);
    from.value.y = mix(0, high, outCubic(k));
  });
  const said = tell("parts", { rest: 0.9 });
  const one = mark(() => {
    const p = pointOf(0, from.value.y, from.value.z);
    return { x: p.x, y: p.y - film.H * mix(0.07, film.isTall ? 0.16 : 0.21, clamp(state.splits / 5)) };
  }, () => [words.of(state.splits ? "inParts" : "whole")], "gold mid");
  one.isLive = true;
  await film.wait(2.2);
  while (state.splits < 27) {
    split();
    await film.wait(Math.max(0.09, 0.42 * 0.86 ** state.splits));
  }
  await said;
  quiet(one);
  void film.during(5, (k) => (away.value = smooth(k)));
  void sign(0, 1.2);
}

// ---------------------------------------------------------------- what nobody knows, and what anybody can work out
async function honest() {
  act("honest");
  sound.mood("night", { loud: 0.32, open: 560 });
  const said = tell("honest", { rest: 1 });
  const jumps = cue("honest", "jumps");
  const many = cue("honest", "many");
  // A price that jumps. It is made up, and it means no real one.
  const line = shape("path", { d: "" }, "price");
  const tip = shape("circle", { r: 6 }, "head-of-price");
  let seed = 23;
  const random = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
  const points = [0];
  for (let i = 1; i < 60; i++) points.push(points[i - 1] * 0.86 + (random() - 0.5) * (i % 7 === 0 ? 1.5 : 0.75));
  const most = Math.max(...points.map(Math.abs));
  const price = { k: 0.02, light: 1 };
  const place = (i) => [film.W * mix(film.isTall ? 0.08 : 0.2, film.isTall ? 0.92 : 0.8, i / 59), film.H * (film.isTall ? 0.42 : 0.43) - (points[i] / most) * film.H * (film.isTall ? 0.1 : 0.13)];
  sketch = () => {
    const to = price.k * 59;
    const whole = Math.floor(to);
    const [a, b] = [place(whole), place(Math.min(59, whole + 1))];
    const last = [mix(a[0], b[0], to - whole), mix(a[1], b[1], to - whole)];
    line.setAttribute("d", `M${[...points.slice(0, whole + 1).map((_, i) => place(i)), last].map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L")}`);
    tip.setAttribute("cx", last[0]);
    tip.setAttribute("cy", last[1]);
    drawn.style.opacity = price.light;
  };
  const name = mark(() => ({ x: film.W / 2, y: film.H * (film.isTall ? 0.25 : 0.225) }), () => [`${words.of("price")}: ?`], "mid");
  let heard = 0;
  void film.during(0.3 + times[words.language].honest * 0.55, (k) => {
    price.k = Math.max(0.02, k);
    const now = Math.floor(k * 20);
    if (now > heard) sound.note("glass", 66 + Math.round((points[now * 2 + 1] / most) * 9), { loud: 0.05, pan: k * 1.6 - 0.8 }), (heard = now);
  });
  await jumps;
  blink(name);
  await many;
  void film.during(0.5, (k) => (price.light = 1 - k)).then(() => {
    erase();
    drawn.style.opacity = "";
  });
  quiet(name);
  await film.wait(0.45);
  // What anybody can add up: so many pages, times so much for each.
  const row = (cells, className = "", kind = "td") => {
    const one = Object.assign(document.createElement("tr"), { className });
    one.append(...cells.map((text) => Object.assign(document.createElement(kind), { textContent: text })));
    return one;
  };
  const rows = [0, 1, 2, 3].map((n) => row([number(PERIOD), "×", coins(subsidy(n)), "=", coins(subsidy(n) * BigInt(PERIOD))]));
  const total = row(["+ …", "", "", "=", number(Number(ALL) / 1e8, 4)], "all");
  sum.replaceChildren(Object.assign(document.createElement("caption"), { textContent: words.of("fourYears")({ many: number(PERIOD) }) }), row([words.of("pages"), "×", words.of("onEach"), "=", words.of("together")], "shown", "th"), ...rows, total);
  sum.hidden = false;
  for (const [i, one] of [...rows, total].entries()) {
    await film.wait(i === 4 ? 0.55 : 0.36);
    one.classList.add("shown");
    sound.note("glass", [62, 66, 69, 71, 74][i], { loud: 0.14, wet: 0.9 });
  }
  sound.mood("home", { loud: 0.4, open: 900, seconds: 2 });
  await said;
  await film.wait(0.3);
  for (const one of [...rows, total]) one.classList.remove("shown");
  void film.wait(0.5).then(() => (sum.hidden = true));
}

async function home() {
  act("take");
  void film.during(1.4, (k) => (pillar.shown.value = smoother(k)));
  void fly(["shore"], 3, smooth);
  const end = mark(() => {
    const { x, y } = pointOf(...pointOn(1));
    return film.isTall ? { x: x + 4, y: y - 22, side: -1 } : isLow() ? { x: x + 18, y: y + 6, side: 1 } : { x, y: y - 24 };
  }, say("all"), "gold mid");
  sound.theme("glass", { beat: 0.5, loud: 0.1, answer: false, up: 12, wet: 1.2 });
  void film.during(2, (k) => (pillar.flash.value = Math.sin(k * Math.PI)));
  await tell("take", { rest: 1.5 });
  quiet(end);
  act("next");
  sound.mood("open", { loud: 0.34, open: 700, seconds: 2 });
  showBread(true);
  void film.during(1.2, (k) => (pillar.shown.value = 1 - smoother(k)));
  void film.during(1.6, (k) => (motes.light.value = 1 - k)).then(() => showMotes(false));
  void fly(["bread"], 3);
  const said = tell("next", { rest: 1.3 });
  await film.wait(2.3);
  const loaf = mark(() => { const p = pointOf(LOAF.x, LOAF.y + 0.42, LOAF.z); return { x: p.x, y: p.y }; }, say("loaf"));
  let left = 600;
  const clock = mark(() => { const p = pointOf(HERE.x + 0.1, HERE.y + 2.3, HERE.z); return { x: p.x, y: p.y }; }, () => [words.of("waits")({ time: `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, "0")}` })], "gold mid");
  clock.isLive = true;
  void film.during(5, (k) => {
    const now = 600 - Math.floor(k * 5 + 1e-6);
    if (now !== left) sound.note("wood", 62, { loud: 0.12 });
    left = now;
  });
  await said;
  quiet(loaf, clock);
  await film.wait(0.3);
  // The light goes home out of the lantern.
  sound.note("glass", 62, { loud: 0.16, wet: 1.2 });
  await words.end({ from: () => pointOf(world.lamp.value.x, world.lamp.value.y, world.lamp.value.z, 30) });
  act("over");
}

async function start() {
  film.isReady = true;
  showBank(true);
  Object.assign(nearest, { at: DOOR, strong: 5.5 });
  bank.grown.value = 3;
  river.halved = 40;
  forget();
  look(0);
  teller.ready("who", "idea", "stepOne", "stepTwo");
  await opening(film, { to: () => pointOf(DOOR.x, DOOR.y, DOOR.z, Math.max(20, film.H * 0.05)), hold: 0.7, seconds: 1.3 });
  sound.mood("alone", { loud: 0.3, open: 420 });
  for (const act of [euros, idea, wages, halving, last, silence, check, parts, honest, home]) await act();
}

Object.assign(film, {
  sound, state, world, water, river, crowd, motes, bead, pillar, bank, camera, pointOf, today, words, voice, pearlsInTheAir,
  /** For the tour: runs until something is so. */
  async to(test, most = 240) {
    film.isBlind = true;
    let isFound = false;
    for (let t = 0; t < most && !(isFound = Boolean(test())); t += 0.05) await film.run(0.05, 0.05);
    film.isBlind = false;
    return isFound;
  },
});
Object.defineProperties(film, { act: { get: () => state.act }, line: { get: () => document.querySelector("#together-line.shown")?.textContent ?? "" }, halvings: { get: () => halvings } });
globalThis.film = film;
film.start(renderer);
// The year is drawn with the font, so the film waits for it.
void document.fonts.load("380 100px Fraunces", "0123456789").finally(() => void start());
