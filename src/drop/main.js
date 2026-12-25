// The Last Drop. One long way from a roar to silence.
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { sound } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { createWords } from "../../shared/together/words.js";
import { dayOf, epochOf, LAST, share } from "./clock.js";
import { lines } from "./lines.js";
import { bead, overWorld } from "./night/bead.js";
import { carry, forget, letGo, moveFall, pearlsInTheAir, reached, river } from "./night/fall.js";
import { crowd, grove, HERE, moveWatcher, watcher } from "./night/folk.js";
import { great, moveLake, ring, water, write } from "./night/lake.js";
import { DEPTH, motes, showMotes } from "./night/motes.js";
import { trail, turn } from "./night/sky.js";
import { camera, draw, fit, FOOT, HIGH, isSmall, lens, mirrorSharp, WALL, world } from "./night/stage.js";
import { voice } from "./voice.js";

const button = document.querySelector("#time");
const today = epochOf(new Date());

const state = {
  act: "opening",
  epoch: 0,
  speed: 0,
  target: 0, // the film lets the hand pull this far
  isOpen: false, // may time be pulled?
  auto: 0.2,
  wait: 9,
  gain: 0.8,
  pry: 0,
  isPrying: false,
  isShut: true,
  ring: -1,
  splits: 0,
  isNear: false,
  touches: 0,
  kick: 0,
  sign: undefined,
  rest: 1.1,
  isAlone: false,
};
const swing = { at: 0, go: 0 };
const hand = { isDown: false, x: 0, y: 0, dx: 0, startX: 0, drift: 1 };

/** What is drawn: the first four times it is as narrow as the rule says, after that the thread gets thinner more slowly, or nobody could see it. */
const drawn = (n) => (n <= 4 ? n : 4 + (n - 4) * 0.6);
const isStill = () => state.epoch >= LAST;

// ---------------------------------------------------------------- the camera
const view = { eye: new THREE.Vector3(), to: new THREE.Vector3(), fov: 44 };
const poses = {
  shore: () => (film.isTall ? { eye: [-7.5, 14, 1000], to: [6, 285, -1066], fov: 53 } : { eye: [0, 14, 1000], to: [0, 266, -1066], fov: film.H < 500 ? 42 : 44 }),
  people: () => (film.isTall ? { eye: [-7, 22, 1008], to: [6, 205, -1066], fov: 60 } : { eye: [0, 22, 1008], to: [0, 196, -1066], fov: 50 }),
  quiet: () => (film.isTall ? { eye: [-8, 15, 1000], to: [8, 296, -1066], fov: 54 } : { eye: [-2.5, 11.5, 985], to: [-2, 228, -1066], fov: 44 }),
  over: () => ({ eye: [0, 240, 250], to: [0, 330, -1066], fov: film.isTall ? 58 : 48 }),
  wall: () => ({ eye: [60, 560, -640], to: [0, 700, -1080], fov: film.isTall ? 60 : 50 }),
  brink: () => ({ eye: [6, HIGH - 14, -985], to: [0, HIGH - 8, WALL + 20], fov: film.isTall ? 50 : 40 }),
  lip: () => ({ eye: [0, HIGH + 30, -962], to: [0, 0, film.isTall ? -850 : -770], fov: film.isTall ? 74 : 62 }),
  world: () => (film.isTall ? { eye: [0, 2650, -330], to: [0, 0, 130], fov: 74 } : { eye: [0, HIGH + 150, -1090], to: [0, 0, 190], fov: 66 }),
};
const at = (name) => {
  const { eye, to, fov } = poses[name]();
  return { eye: new THREE.Vector3(...eye), to: new THREE.Vector3(...to), fov };
};
let pose = "shore";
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
    await film.during(0.8, (k) => mine === flight && (lens.light.value = 1 - smooth(k)));
    if (mine === flight) cut(names.at(-1));
    await film.during(0.9, (k) => (lens.light.value = smooth(k)));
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
const spare = new THREE.Vector3();
function look(time) {
  if (!flight) {
    const { eye, to, fov } = at(pose);
    view.eye.copy(eye);
    view.to.copy(to);
    view.fov = fov;
  }
  camera.position.copy(view.eye);
  const loud = isCalm ? 0 : world.roar.value ** 1.5 * 0.9 + state.kick * 4 + voice.grind * 3;
  // The ground trembles with the river, and somebody stands there and breathes.
  camera.position.x += Math.sin(time * 0.23) * 0.35 + Math.sin(time * 47) * 0.035 * loud;
  camera.position.y += Math.sin(time * 0.31) * 0.2 + Math.sin(time * 53 + 1) * 0.045 * loud;
  camera.fov = view.fov;
  spare.copy(view.to);
  spare.y += Math.sin(time * 41) * 1.6 * loud + state.kick * 26;
  camera.up.set(0, 1, 0);
  camera.lookAt(spare);
}
function pointOf(x, y, z, size = 20) {
  camera.updateMatrixWorld();
  camera.updateProjectionMatrix();
  spare.set(x, y, z).project(camera);
  return { x: (spare.x * 0.5 + 0.5) * film.W, y: (0.5 - spare.y * 0.5) * film.H, size };
}
/** Where a finger meets the lake, or nothing. */
function lakeAt(x, y) {
  camera.updateMatrixWorld();
  spare.set((x / film.W) * 2 - 1, 1 - (y / film.H) * 2, 0.5).unproject(camera).sub(camera.position);
  if (spare.y > -0.0005) return;
  const t = (world.level.value - camera.position.y) / spare.y;
  const [px, pz] = [camera.position.x + spare.x * t, camera.position.z + spare.z * t];
  if (Math.hypot(px, pz) < 1080) return { x: px, z: pz, far: Math.hypot(px - camera.position.x, pz - camera.position.z) };
}

// ---------------------------------------------------------------- the world in every step
let owed = 0;
let count = 0;
let halvings = 0;
function step(dt, time) {
  const { act } = state;
  // The hand, or the film itself after a while, pulls time through.
  if (state.isOpen) {
    const isAlone = film.idle > state.wait && !hand.isDown;
    if (isAlone) state.speed = follow(state.speed, state.auto, dt, 1.6);
    else state.speed *= Math.exp(-dt * (hand.isDown ? 5 : 2.4));
    const next = Math.floor(state.epoch + 1e-9) + 1;
    const heavy = state.epoch < 4 ? mix(0.42, 1, smooth((next - state.epoch) / 0.22)) : 1;
    state.epoch = Math.min(state.target, state.epoch + state.speed * heavy * dt);
    while (state.epoch >= halvings + 1 && halvings < LAST) halve(++halvings);
  }
  const pulled = state.isOpen ? Math.min(1, Math.abs(state.speed) * (state.epoch < 5 ? 1.6 : 0.4)) : 0;
  voice.rush = follow(voice.rush, pulled, dt, 8);
  world.drift.value += dt * (0.1 + (isCalm ? 2 : 9) * voice.rush);
  turn.value += dt * (0.0016 + (isCalm ? 0.05 : 0.5) * voice.rush);
  trail.value = follow(trail.value, isCalm ? 0 : 0.2 * voice.rush, dt, 3);
  hand.drift *= Math.exp(-dt * 2);
  state.kick *= Math.exp(-dt * 5);

  // What the hand pulls out of the rock beyond the rule.
  if (act === "pry") {
    if (state.isAlone) state.pry = clamp(state.pry + dt / 1.6);
    const wanted = state.isShut ? 0 : state.pry;
    river.forced = follow(river.forced, wanted, dt, state.isShut ? 7 : 5);
    voice.grind = follow(voice.grind, state.isShut ? 0 : Math.min(1, Math.abs(wanted - river.forced) * 6 + (state.pry > 0 ? 0.25 : 0)), dt, 6);
  } else {
    river.forced = follow(river.forced, 0, dt, 5);
    voice.grind = follow(voice.grind, 0, dt, 5);
  }
  const n = Math.min(halvings, LAST);
  river.halved = drawn(n);
  voice.river = isStill() ? 0 : Math.max(2 ** -n, river.forced * 0.8);

  const now = Math.max(reached(), river.forced * 0.4);
  world.roar.value = follow(world.roar.value, isStill() ? 0 : now, dt, 3);
  world.spray.value = follow(world.spray.value, isStill() ? 0 : Math.min(1, now ** 0.55), dt, 0.9);
  const calm = 1 - Math.min(1, now ** 0.5);
  // A number may arrive with the waves, and then it rests.
  water.rest.value = water.signIs.value < 0.1 ? 0 : follow(water.rest.value, 1 - smooth(voice.rush * 4), dt, 2.2);
  water.rough.value = follow(water.rough.value, act === "above" ? 0 : 0.028 + 0.972 * (1 - calm) ** 1.15, dt, 1.2);
  world.level.value = follow(world.level.value, -56 * (1 - share(state.epoch)), dt, 3);
  world.cover.value = follow(world.cover.value, state.epoch < 5 ? 0.72 : mix(0.6, 0.12, smooth((state.epoch - 5) / 12)), dt, 0.9);
  world.haze.value = mix(0.55, 1, 1 - calm);
  const wood = smooth((state.epoch - 5.2) / 4);
  voice.forest = follow(voice.forest, wood, dt, 0.8);

  // Single pearls, fewer and fewer, and from about 2136 on one like the other.
  if (n >= 8 && !isStill()) {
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
  if (state.sign === undefined) write(String(dayOf(Math.min(state.epoch, LAST - 0.0005)).getUTCFullYear()));

  if (state.ring >= 0) {
    state.ring += dt;
    const far = 2350 * (1 - (1 - clamp(state.ring / 15)) ** 1.55);
    great.at.set(0, FOOT, Math.max(1, far), 0.95 * smooth(state.ring / 0.3) * (1 - 0.72 * smooth((state.ring - 5) / 9)));
    great.broad = mix(5, 19, smooth(state.ring / 7));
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
  if (act === "split") {
    motes.step.value = follow(motes.step.value, Math.min(state.splits, DEPTH), dt, 3.4);
    if (film.idle > 3.4 && (state.rest -= dt) < 0) {
      split();
      state.rest = Math.max(0.16, 0.62 * 0.9 ** state.splits);
    }
  }
  moveFall(dt);
  moveLake(dt);
  moveWatcher(time);
  voice.step(dt);
  look(time);
}

function halve(n) {
  voice.blow(n);
  if (n < 6 && !isCalm) state.kick = 0.72 ** (n - 1);
  if (n < 6) void film.wait(5.4).then(() => voice.lands(n));
  const chords = ["alone", "alone", "night", "dark", "open", "tense", "warm", "lift", "hope", "open", "warm", "night"];
  sound.mood(chords[Math.min(n, chords.length - 1)], { loud: n < 2 ? 0.18 : Math.max(0.12, 0.5 - Math.abs(n - 6) * 0.05), open: 420 + 45 * Math.min(n, 10), seconds: 1.2 });
}

const film = createFilm({ step, draw: (dt) => draw(dt, state.isNear && overWorld), highest: isSmall ? 1.75 : 1.5, resize: (one) => {
  fit(one);
  // The year lies where nothing else is, as large as the window allows.
  water.signAt.value.set(film.isTall ? 0.012 : 0, film.isTall ? 0.09 : 0.077, film.isTall ? 0.17 : 0.16);
} });
const words = createWords(film, sound, lines, () => name());
function name() {
  const key = { pull: "doPull", pry: "doPry", drop: "doTouch", split: "doSplit" }[state.act] ?? "doRing";
  button.setAttribute("aria-label", words?.of(key) ?? "");
}
const play = (act) => {
  state.act = act;
  name();
};

// ---------------------------------------------------------------- the hand
function touch(x, y) {
  state.touches++;
  const spot = !state.isNear && lakeAt(x, y);
  if (spot) ring(spot.x, spot.z, { strong: 0.5, pace: 9 + spot.far * 0.075, reach: 26 + spot.far * 0.32, broad: 0.7 + spot.far * 0.006 });
  voice.touch((x / film.W) * 2 - 1);
  if (state.act === "drop") swing.go += 0.9;
  if (state.act === "split") split();
}
function pull(amount) {
  if (state.isOpen) state.speed = Math.min(state.gain * 5, Math.max(state.speed, 0) + amount * state.gain * 5.2);
}
button.addEventListener("pointerdown", (event) => {
  if (hand.isDown) return;
  button.setPointerCapture(event.pointerId);
  Object.assign(hand, { isDown: true, id: event.pointerId, x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY });
  touch(event.clientX, event.clientY);
});
button.addEventListener("pointermove", (event) => {
  if (!hand.isDown || event.pointerId !== hand.id) return;
  const [dx, dy] = [event.clientX - hand.x, event.clientY - hand.y];
  hand.x = event.clientX;
  hand.y = event.clientY;
  pull(Math.hypot(dx, dy) / Math.min(film.W, 900));
  if (state.act === "pry" && !state.isShut) state.pry = Math.max(state.pry, clamp(Math.hypot(event.clientX - hand.startX, event.clientY - hand.startY) / (Math.min(film.W, 900) * 0.42)));
});
const release = (event) => event.pointerId === hand.id && (hand.isDown = false);
button.addEventListener("pointerup", release);
button.addEventListener("pointercancel", release);
addEventListener("wheel", (event) => pull(Math.min(120, Math.abs(event.deltaY)) / 900), { passive: true });
button.addEventListener("keydown", (event) => {
  if (!["ArrowRight", "ArrowDown", "ArrowUp", "ArrowLeft", " ", "Enter"].includes(event.key)) return;
  event.preventDefault();
  sound.wake();
  pull(0.16);
  if (state.act === "pry" && !state.isShut) state.pry = clamp(state.pry + 0.16);
  if (event.repeat) return;
  if (state.act === "split") split();
  if (state.act === "drop") swing.go += 0.9;
  voice.touch(0);
});

// ---------------------------------------------------------------- the acts
/** Lets the person pull time until then. After `wait` seconds without a hand the film pulls. */
async function pullTo(target, { auto = 0.24, wait = 4, gain = 0.8 } = {}) {
  Object.assign(state, { target, auto, wait, gain, isOpen: true, speed: Math.min(state.speed, gain) });
  await film.until(() => state.epoch >= target - 1e-6);
  if (gain < 2 || target >= LAST) {
    state.isOpen = false;
    state.speed = 0;
  }
}
/** How far down the number on the water reaches, in pixels. */
const signUnder = () => {
  const { y, z } = water.signAt.value;
  const down = y + z * 0.375 * 0.55;
  const tilt = Math.atan2(view.eye.y - view.to.y, view.eye.z - view.to.z);
  return film.H * (0.5 + Math.tan(Math.atan(down) - tilt) / Math.tan((view.fov * Math.PI) / 360) / 2);
};
const sign = (light, seconds = 1.2) => {
  const from = water.signIs.value;
  return film.during(seconds, (k) => (water.signIs.value = mix(from, light, smooth(k))));
};

async function first() {
  play("pull");
  Object.assign(world.star.value, { w: 1 });
  forget();
  water.signIs.value = 1;
  sound.mood("alone", { loud: 0.12, open: 300 });
}
async function halvingsAct() {
  void film.wait(3.4).then(() => state.epoch < 0.6 && words.say("pull", { seconds: 5.5 }));
  state.wait = 9;
  await pullTo(1, { wait: 9, auto: 0.34 });
  words.hush();
  await film.wait(1.4);
  void words.say("first");
  await film.wait(3.0);
  await pullTo(2, { wait: 2.4, auto: 0.42 });
  await film.wait(2.4);
  await pullTo(3, { wait: 1.6, auto: 0.46 });
  await film.wait(1.2);
  void words.say("settled");
  await film.wait(3.4);
  await pullTo(4, { wait: 1.6, auto: 0.46 });
  await film.wait(2.4);
  await pullTo(today, { wait: 1.4, auto: 0.3 });
}
async function hereAct() {
  watcher.raise.value = 0;
  void film.during(1.4, (k) => (watcher.raise.value = smoother(k)));
  void words.say("here", { seconds: 6 });
  await film.wait(2.2);
  await sign(0, 0.7);
  // How much of all there will ever be lies in the lake on this day.
  state.sign = `${(share(today) * 100).toFixed(2).replace(".", words.language === "de" ? "," : ".")} %`;
  write(state.sign);
  await sign(1, 0.9);
  await film.wait(3.6);
  void film.during(1.4, (k) => (watcher.raise.value = 1 - smoother(k)));
}
async function pryOnce(seconds) {
  Object.assign(state, { pry: 0, isShut: false });
  const begin = film.time;
  await film.until(() => {
    // The film shows how, if nobody else does.
    state.isAlone = film.idle > 5 && film.time - begin > 3;
    return state.pry > 0.62;
  });
  state.isAlone = false;
  const from = state.pry;
  await film.during(seconds * 0.4, (k) => (state.pry = Math.max(state.pry, mix(from, 1, smooth(k)))));
  void film.during(2.6, (k) => (crowd.raise.value = Math.max(crowd.raise.value, k)));
  voice.many(1);
  await film.wait(seconds);
  state.isShut = true;
  state.pry = 0;
  voice.shut();
  if (!isCalm) state.kick = 0.55;
}
async function pryAct() {
  play("pry");
  void sign(0, 1);
  sound.mood("tense", { loud: 0.3, open: 480 });
  void fly(["people"], 4);
  void words.say("more", { seconds: 5 });
  await film.wait(1.2);
  await pryOnce(2.4);
  await film.wait(0.6);
  void words.say("nobody");
  await film.wait(3.0);
  await pryOnce(1.3);
  sound.mood("warm", { loud: 0.4, open: 600 });
  await film.wait(0.8);
  void words.say("knows");
  await film.wait(4.6);
  void film.during(5, (k) => (crowd.raise.value = 1 - smooth(k)));
}
async function thinAct() {
  play("pull");
  state.sign = undefined;
  void sign(1, 1.5);
  void fly(["quiet"], 16, smooth);
  await pullTo(9, { wait: 1.2, auto: 0.62, gain: 2.4 });
  void words.say("forest", { seconds: 5.4 });
  await pullTo(17, { wait: 1.2, auto: 0.95, gain: 3 });
  const born = 20.2;
  await pullTo(born, { wait: 1.2, auto: 1, gain: 3 });
  void words.say("born", { fill: { age: Math.floor((dayOf(born + 3) - dayOf(today)) / 31_556_952_000) }, seconds: 4.4 });
  await pullTo(LAST - 0.06, { wait: 1.2, auto: 1.5, gain: 3.4 });
}
async function upAct() {
  // About the year 2140. One drop, and one more, and one more.
  play("up");
  state.isOpen = false;
  sound.mood("alone", { loud: 0.1, open: 260, seconds: 3 });
  await film.wait(2.2);
  void sign(0, 1.6);
  // The star goes ahead, up the wet wall, to the place where the last one will hang.
  const { value: star } = world.star;
  const from = star.clone();
  void film.during(7.4, (k) => star.set(from.x, mix(from.y, HIGH - 12, smooth(k * 1.15)), mix(from.z, WALL + 66, smooth(k * 3)), mix(1, 5, smooth(k * 2)) * (1 - smooth((k - 0.86) / 0.14))));
  await fly(["over", "wall", "brink"], 7.4);
  star.set(from.x, from.y, from.z, 0);
}
const SKY = 0.35;
async function dropAct() {
  play("drop");
  await film.during(0.5, (k) => (lens.light.value = 1 - smooth(k)));
  state.epoch = LAST;
  halvings = LAST;
  owed = 0;
  // However much was pulled: the Milky Way will lie across the lake.
  turn.value = SKY;
  bead.gold.value = 0;
  bead.middle.value = 0.95;
  bead.round.value = 0.3;
  bead.small.value.set(9, 0.1);
  state.isNear = true;
  void film.during(0.6, (k) => (lens.light.value = smooth(k)));
  /** Water gathers, hangs, and lets go. */
  const one = async (seconds, isLast) => {
    await film.during(seconds, (k) => {
      const e = isLast ? smooth(k) : k ** 0.8;
      bead.round.value = mix(0.26, 0.8, e);
      bead.middle.value = mix(1.05, 0.27, e ** 1.5);
      bead.small.value.set(9, 0.1);
      bead.near.value = isLast ? mix(1.12, 0.74, smooth(k)) : 1.12;
      if (isLast) bead.gold.value = smooth((k - 0.3) / 0.6);
      if (isLast) voice.silence = smooth((k - 0.35) / 0.4);
    });
    if (isLast) {
      sound.hush(0.8);
      voice.breath();
      // It is ripe. A touch makes it tremble, and nothing makes it hurry.
      await film.wait(4.6);
    }
    if (!isLast) sound.note("glass", 57, { loud: 0.03, wet: 1 });
    const from = bead.middle.value;
    swing.go += 1.6;
    await film.during(isLast ? 1.5 : 0.8, (k, t) => {
      const speed = isLast ? 0.42 : 1.6;
      const y = from - 0.16 * smooth(t * 3) - speed * 9.8 * 0.5 * Math.max(0, t - 0.22) ** 2;
      bead.middle.value = y;
      // The thread between them tears and leaves a tiny one behind.
      const late = Math.max(0, t - 0.42);
      bead.small.value.set(t > 0.42 ? 0.72 - speed * 9.8 * 0.5 * late ** 2 : 9, 0.075);
    });
  };
  await one(1.7, false);
  await one(2.1, false);
  await one(6.4, true);
}
async function ringAct() {
  play("above");
  // It falls away below, small as a star.
  state.isNear = false;
  world.level.value = 0;
  world.roar.value = world.spray.value = 0;
  world.cover.value = 0.1;
  water.rough.value = 0;
  water.still.value = 1;
  water.signIs.value = 0;
  water.glow.value = 0.75;
  grove.visible = false;
  mirrorSharp(true);
  river.halved = 40;
  forget();
  river.halved = 40;
  carry.value = 1;
  cut("lip");
  let isDown = false;
  letGo({ x: 0, light: 1.6, from: 146, onLand: () => (isDown = true) });
  voice.falls(5.5);
  await film.until(() => isDown, 12);
  await film.wait(0.25);
  voice.plink();
  state.ring = 0;
  void film.wait(1.4).then(() => {
    sound.mood("home", { loud: 0.3, open: 700, seconds: 3.5 });
    sound.theme("deep", { beat: 1.15, loud: 0.5, wet: 1.2 });
  });
  for (let i = 0; i < 16; i++) void film.wait(3.4 + i * 0.52 + Math.random() * 0.3).then(() => sound.note("bell", [62, 66, 69, 74, 78, 81][i % 6], { loud: 0.035, pan: Math.sin(i * 2.2) * 0.8, wet: 1.4 }));
  await film.wait(0.9);
  void fly(["world"], 10, smooth);
  await film.wait(8.4);
  voice.silence = 0;
  await words.say("heard", { seconds: 6 });
}
async function nameAct() {
  play("name");
  await film.during(0.9, (k) => (lens.light.value = 1 - smooth(k)));
  grove.visible = true;
  mirrorSharp(false);
  water.still.value = 0;
  state.ring = -1;
  great.at.set(0, FOOT, 9999, 0);
  crowd.wake.value = 0;
  crowd.raise.value = 1.2;
  cut("quiet");
  await film.during(1.6, (k) => (lens.light.value = smooth(k)));
  await film.wait(0.8);
  await words.say("name", { seconds: 6.4 });
}
function split() {
  if (state.splits >= 27 || state.act !== "split") return;
  state.splits++;
  voice.split(state.splits);
  const many = Math.min(2 ** state.splits, 100_000_000);
  state.sign = many.toLocaleString(words.language);
  write(state.sign, 250);
  ring(0, motes.from.value.z, { strong: 0.12, pace: 70, reach: 260, broad: 4 });
}
async function splitAct() {
  const { from, light, away, scale } = motes;
  from.value.set(0, film.isTall ? 86 : 74, film.isTall ? 480 : 520);
  scale.value = film.isTall ? 0.82 : 1.25;
  showMotes(true);
  state.sign = "1";
  write("1", 250);
  void sign(1, 1.6);
  // One comes up out of the lake.
  const high = from.value.y;
  sound.note("bowl", 57, { loud: 0.16 });
  await film.during(2.2, (k) => {
    light.value = smooth(k * 2);
    from.value.y = mix(0, high, outCubic(k));
  });
  play("split");
  void words.say("split", { seconds: 6 });
  await film.until(() => state.splits >= 27);
  await film.wait(1.6);
  play("end");
  sound.mood("home", { loud: 0.34, open: 900, seconds: 2 });
  sound.theme("glass", { beat: 0.62, loud: 0.1, answer: false, up: 12, wet: 1.2 });
  void film.during(9, (k) => (away.value = smooth(k)));
  await film.wait(2.4);
  void sign(0, 2);
  await words.say("enough", { seconds: 5 });
  await film.wait(2.2);
}
async function endAct() {
  // The light lies in the lake.
  const z = film.isTall ? 420 : 520;
  void film.during(2, (k) => {
    motes.light.value = mix(1, 0.6, k);
    lens.light.value = 1;
  });
  ring(0, z, { strong: 0.6, pace: 60, reach: 520, broad: 6 });
  sound.note("glass", 62, { loud: 0.16, wet: 1.2 });
  voice.forest = 1;
  await words.end({ from: () => pointOf(0, 0, z, 26) });
  play("over");
}

const acts = [first, halvingsAct, hereAct, pryAct, thinAct, upAct, dropAct, ringAct, nameAct, splitAct, endAct];
async function start() {
  world.star.value.w = 1;
  water.signIs.value = 1;
  forget();
  look(0);
  await opening(film, { to: () => pointOf(0, world.star.value.y, world.star.value.z, Math.max(20, film.H * 0.05)) });
  for (const act of [first, halvingsAct, hereAct, pryAct, thinAct, upAct, dropAct, ringAct, nameAct, splitAct, endAct]) await act();
}

Object.assign(film, { signUnder, sound, state, world, water, river, crowd, motes, bead, camera, HERE, pointOf, today, words, voice, pearlsInTheAir });
globalThis.film = film;
film.start();
// The year is drawn with the font, so the film waits for it.
void document.fonts.load("380 100px Fraunces", "0123456789").finally(() => void start());
