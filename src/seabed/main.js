// The Stone at the Bottom of the Sea: the bank's book, a stone that nobody can reach, a village in which everybody has a book, and a village as large as the world.
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { sound } from "../../shared/together/sound.js";
import { opening, skip } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import { performanceOf } from "../../shared/together/typeset.js";
import { currents } from "./currents.js";
import { createBank } from "./film/bank.js";
import { HOME, NODES, createHigh } from "./film/high.js";
import { ME } from "./film/ledger.js";
import { music } from "./film/music.js";
import { LARGE, ROW } from "./film/pages.js";
import { STONE, age, createDust, createReef, ground } from "./film/reef.js";
import { CAST, createShore } from "./film/shore.js";
import { createRain, createSpray } from "./film/spray.js";
import * as stage from "./film/stage.js";
import { createVoyage } from "./film/voyage.js";
import { lines } from "./lines.js";
import times from "./voice.json";

const { camera, world, lens, onPage, seaAt, setSun, shadeAround } = stage;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const between = (a, b) => a + (b - a) * Math.random();

// ---------------------------------------------------------------- the stage

const film = createFilm({
  step,
  draw: stage.draw,
  highest: stage.isSmall ? 1.5 : 2,
  lowest: 0.5,
  resize(size) {
    stage.resize(size);
    const pixel = (size.H * size.ratio) / 2;
    for (const one of [bubbles, sand, drops]) one.pixel.value = pixel * 1.7;
    dust.material.uniforms.pixel.value = shore.smoke.pixel.value = pixel * 1.7;
    high.houses.pixel.value = pixel * (size.W < size.H ? 0.95 : 1.9);
  },
});
const isTall = film.isTall;
const tall = (wide, narrow) => (film.isTall ? narrow : wide);
/** A phone on its side: as wide as a desktop, and very low. */
const isLow = () => !film.isTall && film.H < 500;
let words;
const of = (key) => words?.of(key) ?? lines.en[key];
const reef = createReef();
const dust = createDust();
const shore = createShore(film, of);
const bank = createBank(of);
const voyage = createVoyage();
const high = createHigh();
const bubbles = createSpray("bubble", stage.isSmall ? 260 : 460);
const sand = createSpray("sand", 60);
const drops = createSpray("drop", 260);
const rain = createRain();
stage.unshaded.push(reef.under, dust, rain.mesh, shore.smoke.mesh);
const tellStone = reef.stone.material.uniforms.tell;
const wet = stage.wet.uniforms;

/** What there is to see: one of the places, everything else is put away. */
function show(name) {
  const isVillage = name === "village" || name === "evening";
  reef.land.visible = isVillage;
  reef.under.visible = name === "village";
  shore.group.visible = isVillage;
  shore.folk.mesh.visible = shore.books.mesh.visible = name === "village";
  bank.group.visible = name === "bank" || name === "evening";
  voyage.group.visible = name === "voyage" || name === "village";
  voyage.isAtHome = isVillage;
  for (const one of [voyage.raft, voyage.line]) one.visible = name === "voyage";
  reef.stone.visible = name === "voyage" || name === "village";
  if (!reef.stone.visible) world.stoneAt.value.set(0, -99, 0);
  rain.mesh.visible = name === "voyage";
  high.show(name === "high");
  dust.visible = name === "village" || name === "voyage";
  world.shadeOn.value = name === "high" ? 0 : 1;
  for (const one of [bubbles, sand, drops]) one.clear();
  world.sea.value = world.swell.value = world.storm.value = world.still.value = 0;
  rain.much.value = 0;
  world.chop.value = 1;
  world.shafts.value = 0.9;
  wet.foamOn.value = isVillage ? 1 : 0.14;
  world.take.value.set(0.11, 0.03, 0.021);
  world.give.value.set(0.0004, 0.0052, 0.0082);
  lens.warm.value = 0;
  world.ring.value.y = 0;
  camera.far = name === "high" ? 4000 : 900;
}

// Where the stone rests on the sea floor
const REST = { x: 0, y: ground(0, 0) + STONE.R * 0.70, z: 0, turn: 0, tilt: -0.35, roll: 0.4 };
const rest = () => reef.lay(REST.x, REST.y, REST.z, REST.turn, REST.tilt, REST.roll);

// ---------------------------------------------------------------- the eye

const eye = { at: V(0, 0, 5), to: V(0, 0, 0), fov: 50, shot: undefined, since: 0, k: 1, seconds: 1, from: { at: V(), to: V(), fov: 50 }, shake: 0 };
const now = { at: V(), to: V(), fov: 50 };
/** Cuts to a shot, or goes over to it in so many seconds. A shot is a function (seconds, out). */
function look(shot, seconds = 0, ease = smoother) {
  eye.from.at.copy(eye.at);
  eye.from.to.copy(eye.to);
  eye.from.fov = eye.fov;
  Object.assign(eye, { shot, since: 0, seconds, k: seconds ? 0 : 1, ease });
  if (!seconds) aim(0);
}
function aim(dt) {
  if (!eye.shot) return;
  eye.since += dt;
  if (eye.k < 1) eye.k = Math.min(1, eye.k + dt / eye.seconds);
  eye.shot(eye.since, now);
  const e = eye.ease(eye.k);
  eye.at.lerpVectors(eye.from.at, now.at, e);
  eye.to.lerpVectors(eye.from.to, now.to, e);
  eye.fov = mix(eye.from.fov, now.fov, e);
  camera.position.copy(eye.at);
  camera.fov = eye.fov;
  camera.lookAt(eye.to);
  if (!isCalm) {
    const t = film.time;
    const calm = eye.quiet ?? 1;
    camera.rotation.x += 0.0035 * calm * Math.sin(t * 0.63) + eye.shake * 0.022 * Math.sin(t * 17);
    camera.rotation.y += 0.0035 * calm * Math.sin(t * 0.47 + 2) + eye.shake * 0.018 * Math.sin(t * 13.3 + 1);
    camera.rotation.z += eye.shake * 0.02 * Math.sin(t * 9.1);
  }
  eye.shake *= Math.exp(-dt * 3.4);
  camera.updateMatrixWorld();
}
const upward = V();
const toward = V();
/**
 * Looks at `middle` from `far` metres in a direction, so that `wide` metres fit into the page and `high` metres into the part of it that the
 * narrator leaves free. `y` is where on the page the middle stands.
 */
function frame(out, middle, direction, far, { wide, high, y = tall(0.38, 0.36), part = tall(0.6, 0.55) }) {
  toward.set(...direction).normalize();
  out.at.copy(middle).addScaledVector(toward, far);
  const seen = Math.max(wide / (film.W / film.H), high / part);
  upward.set(0, 1, 0).addScaledVector(toward, -toward.y).normalize();
  out.to.copy(middle).addScaledVector(upward, -(0.5 - y) * seen);
  out.fov = (2 * Math.atan(seen / 2 / far) * 180) / Math.PI;
}

const DESK = { x: 0, y: 6, z: 0, tilt: -0.74, isBank: true };
const ROCK = { x: tall(0.4, 0), y: 0, z: -15.2, tilt: -1.0, turn: 0.12, isBank: false };
ROCK.y = ground(ROCK.x, ROCK.z) + 0.78;
const middleOfDesk = V(0, 6, 0);
const middleOfRock = V(ROCK.x, ROCK.y, ROCK.z);
const front = V();
const shots = {
  /** The counter with the book and the empty dish; `state.near` goes from the counter to the page. */
  desk(t, out) {
    const k = smoother(state.near);
    frame(out, middleOfDesk, [0.03 * Math.sin(t * 0.2), 0.52, 0.9], 3.7, { wide: tall(mix(5.4, 3.9, k), mix(2.75, 2.5, k)), high: mix(1.75, 1.5, k), y: tall(isLow() ? 0.39 : 0.4, 0.36) });
  },
  rock(t, out) {
    frame(out, middleOfRock, [0.16 + 0.02 * t, 0.86, 0.9], 3.6, { wide: tall(4.2, 2.5), high: 1.62, y: tall(0.4, 0.37) });
  },
  sail(t, out) {
    if (film.isTall) {
      // A narrow page looks along the rope, over the stone to the boat
      out.at.set(3.4 - 0.12 * t, 3.5 + 0.1 * t, voyage.way - 21.5 + 0.2 * t);
      out.to.set(0.7, 0.4, voyage.way - 6);
      out.fov = 62;
      return;
    }
    out.at.set(6.4 - 0.12 * t, 3.0 + 0.08 * t, voyage.way - 18.6 + 0.15 * t);
    out.to.set(-0.6, isLow() ? -0.9 : 0.35, voyage.way - 9.5);
    out.fov = 50;
  },
  /** The village above, the stone below, and the line of the sea between them. */
  split(t, out) {
    out.at.set(tall(0.35, 0) + 0.12 * Math.sin(t * 0.2), world.sea.value + 0.0035, tall(7.4, 8.6));
    out.to.set(0, isLow() ? -2.4 : tall(-1.55, -1.75), 0);
    out.fov = isLow() ? 75 : tall(62, 66);
  },
  /** So near that one can read the books. */
  cast(t, out) {
    const sway = 0.02 * Math.sin(t * 0.16);
    if (film.isTall) frame(out, front.set(0, 3.25, -15.2), [sway, 0.42, 1], 14, { wide: 4.55, high: 6.4, y: 0.37 });
    else frame(out, front.set(0, 2.55, -13.8), [sway, 0.24, 1], 13, { wide: 11.2, high: isLow() ? 3.2 : 4.1, y: isLow() ? 0.42 : 0.41 });
  },
  /** Far enough away for everybody. */
  all(t, out) {
    if (film.isTall) frame(out, front.set(0, 4.1, -18), [0.02 * Math.sin(t * 0.16), 0.5, 1], 17, { wide: 7.6, high: 9, y: 0.37 });
    else frame(out, front.set(0, 3.7, -17), [0.03 * Math.sin(t * 0.16), 0.36, 1], 17, { wide: 16.5, high: isLow() ? 5.6 : 6.6, y: 0.4 });
  },
  rise(t, out) {
    shots.cast(0, out);
    const e = (t / 2.6) ** 3;
    out.at.y += 60 * e;
    out.at.z += 26 * e;
    out.to.y += 3 * e;
  },
  world(t, out) {
    const k = smoother(state.climb);
    // Drift with the first book, then let the whole archipelago come into view.
    const slide = isCalm ? 0 : 1 - smoother(t / 3.8);
    const near = [HOME.x + tall(0.5, 0.1) - 0.66 * slide, 2.0 - 0.14 * slide,
      HOME.z + tall(5.6, 7.4) - 0.28 * slide];
    out.at.set(mix(near[0], 0, k), mix(near[1], tall(84, 98), k ** 1.5), mix(near[2], tall(98, 100), k ** 1.3));
    out.to.set(mix(HOME.x, 0, k), mix(tall(-0.15, -0.5), 0, k), mix(HOME.z, tall(-2, 8), k));
    out.fov = tall(50, 66);
  },
};

// ---------------------------------------------------------------- what stands in the picture

/** Words that belong to a thing in the picture: `put` says where the thing is, `key` which words. */
const labels = [];
// Under a narrow lens the two pairs of feet are closer than their names.
// Reserve the sand under the front row for two short lines of dialogue.
const beside = { idaIs: -1, ownBook: 1, idaPays: -1, check: 1, ownSays: 1 };
function label(key, put, className = "") {
  const box = Object.assign(document.createElement("p"), { className: `label ${className}`, textContent: of(key) });
  if (beside[key]) box.classList.add("dialogue");
  document.body.append(box);
  const one = { key, box, put };
  labels.push(one);
  requestAnimationFrame(() => requestAnimationFrame(() => one.isGone || box.classList.add("shown")));
  return one;
}
function quiet(...some) {
  for (const one of some) {
    if (!one || one.isGone) continue;
    one.isGone = true;
    one.box.classList.remove("shown");
    setTimeout(() => (one.box.remove(), labels.splice(labels.indexOf(one), 1)), 600);
  }
}
function layLabels() {
  for (const { key, box, put } of labels) {
    let { x, y } = put();
    if (film.isTall && beside[key]) {
      const room = film.W * .5 - 8 - box.offsetWidth * .5;
      x = beside[key] < 0 ? Math.min(x, room) : Math.max(x, film.W - room);
      y = Math.min(film.H * .72, y + box.offsetHeight * .5 + 2);
    }
    if (film.isTall && (key === "liar" || key === "refused" || key === "amaraIs")) {
      // The speakers at the back stand behind another row of books.
      // Set their words to either side, leaving the entries in view.
      const left = key !== "amaraIs";
      const shelf = overBook(left ? CAST.ida : CAST.first)();
      const room = film.W / 3 - box.offsetWidth / 2;
      x = left ? Math.min(x, room) : Math.max(x, film.W - room);
      y = Math.min(y, shelf.y - box.offsetHeight / 2);
    }
    const half = box.offsetWidth / 2 + 12;
    box.style.transform = `translate(${clamp(x, half, Math.max(half, film.W - half))}px, ${Math.max(y, box.offsetHeight / 2 + 8)}px) translate(-50%, -50%)`;
  }
}
const pageOf = (x, y, z) => () => onPage(x, y, z);
/** At the feet of somebody in the front row. In a very low page the narrator's line stands there, so it goes up to the hips. */
const byPerson = (i) => () => {
  const p = shore.places[i];
  return onPage(p.x, p.y + (isLow() ? 0.55 : -0.12), p.z);
};
const overBook = (i) => () => {
  const { x, y, z, big } = shore.book(i);
  const at = onPage(x, y + big * 0.72, z);
  return { x: at.x, y: at.y - tall(26, 16) };
};

const speak = () => {
  labels.forEach(({ key, box }) => (box.textContent = of(key)));
  shore.pages.draw();
  bank.pages.draw();
};
words = createWords(film, sound, lines, () => queueMicrotask(speak));
document.fonts?.load?.("600 40px Fraunces").then(speak).catch(() => {});
const teller = createTeller(film, sound, words, times);
const read = performanceOf(film, teller, words);
const STEPS = ["s1", "s2", "s3"];
const began = {};
function tell(key, options) {
  began[key] = film.time;
  return teller.tell(key, options);
}
/** Use recorded word times for each language. */
function sentence(key, n, early = 0) {
  const text = words.of(key);
  const before = text.split(/(?<=[.?!]) /).slice(0, n).join(" ").length;
  return film.wait(Math.max(0, began[key] + teller.at(key, before + 1) - early - film.time));
}

// ---------------------------------------------------------------- the clock

let light = 1;
let storm = 0;
const state = { act: "start", near: 0, climb: 0, isTold: false, isRefused: false, isOver: false, reached: 0, steps: 0 };

function step(dt, time) {
  world.time.value = time;
  world.waves.value = time * (isCalm ? 0.6 : 1);
  if (voyage.isAtHome && voyage.group.visible) {
    voyage.canoe.position.set(isTall ? 5.2 : 10.8, 0.42, -11.6);
    voyage.canoe.rotation.set(-0.1, -0.5, 0.05, "YXZ");
  } else voyage.update(dt, time);
  state.step?.(dt, time);
  aim(dt);
  reef.update(time, dt);
  shore.update(dt, time);
  bank.update(time);
  for (const one of [bubbles, sand, drops]) one.update(dt, time);
  high.houses.now.value += dt;
  world.ring.value.x += dt * 7;
  world.ring.value.y *= Math.exp(-dt * 0.9);
  tellStone.value *= Math.exp(-dt * 1.1);
  lens.light.value = follow(lens.light.value, light, dt, 1.6);
  layLabels();
}
/** A blow on the stone that runs through everything. */
function ring(at, loud = 1) {
  world.ringAt.value.copy(at);
  world.ring.value.set(0, isCalm ? loud * 0.5 : loud);
}
const veil = (from, to, seconds) => film.during(seconds, (k) => (lens.white.value = mix(from, to, smooth(k))));
const fade = (from, to, seconds) => film.during(seconds, (k) => (lens.dark.value = mix(from, to, smooth(k))));

// ---------------------------------------------------------------- the film

/** The thing everybody has: an account. */
async function account() {
  state.act = "bank";
  show("bank");
  bank.lay(DESK);
  if (film.isTall) bank.dish.position.set(0, -0.69, 1.02);
  Object.assign(bank.state, { open: 0, leaf: 0, written: 0, hand: 0, left: LARGE.accounts, before: LARGE.before, after: LARGE.after });
  state.near = 0;
  setSun(52, -40);
  shadeAround(0, 6, -0.6, 7);
  stage.bloom.strength = 0.1;
  light = lens.light.value = 0.8;
  look(shots.desk);
  music.shore(0.8);
  sound.mood("open", { loud: 0.36, open: 620 });
  teller.ready("line", "trust", "idea");
  await opening(film, { to: () => ({ ...bank.at(0, 0.5, 0.24), size: tall(film.H * 0.2, film.W * 0.24) }), hold: 0.7, seconds: 1.4 });
  const book = label("bank", () => bank.at(0, -0.13));
  const said = tell("line", { rest: 0.5 });
  await sentence("line", 1, 0.5);
  const none = label("empty", () => { const p = bank.dish.getWorldPosition(front); const at = onPage(p.x, p.y + 0.1, p.z); return { x: at.x, y: at.y - at.metre * tall(0.34, -0.48) }; });
  sound.note("bowl", 74, { loud: 0.12, wet: 0.7, pan: -0.4 });
  await film.wait(1.35);
  // Your money: one line in it
  void film.during(2.6, (k) => (state.near = k));
  await film.wait(0.45);
  music.leaf(0.3);
  await film.during(1.3, (k) => (bank.state.open = smoother(k)));
  quiet(none);
  sound.note("glass", 74, { loud: 0.14, wet: 0.9 });
  await said;

  state.act = "trust";
  const said2 = tell("trust", { rest: 0.5 });
  Object.assign(bank.state, { tip: [0.13, ROW.after], lift: 1 });
  quiet(book);
  const pen = label("pen", () => bank.at(0, -0.13));
  await film.during(1.1, (k) => (bank.state.hand = smoother(k)));
  await film.during(0.35, (k) => (bank.state.lift = 1 - smooth(k)));
  // It writes, and only then does it stand there
  music.pen(1.9);
  await film.during(2.1, (k) => (bank.state.written = mix(0.11, 0.95, k), bank.state.tip = [bank.state.written, ROW.after]));
  bank.state.written = 1;
  await film.during(0.25, (k) => (bank.state.lift = smooth(k)));
  await film.wait(0.25);
  void film.during(1.0, (k) => (bank.state.hand = 1 - smoother(k)));
  await film.wait(0.55);
  // And it is closed again
  quiet(pen);
  await film.during(1.15, (k) => (bank.state.open = 1 - smoother(k)));
  music.shut();
  await said2;
  await veil(0, 1, 0.45);
}

/** A stone that is worth a lot, until it lies where nobody can reach it. And even then. */
async function stone() {
  state.act = "sail";
  state.slip = 0;
  show("voyage");
  age.value = 0;
  world.shafts.value = 0.8;
  world.take.value.set(0.13, 0.04, 0.022);
  world.give.value.set(0.0003, 0.0044, 0.0074);
  setSun(36, 62);
  stage.bloom.strength = 0.26;
  storm = 0;
  light = lens.light.value = 1.05;
  Object.assign(voyage, { way: 0, isCut: false, pull: 0, fear: 0, knife: 0, speed: 2.6 });
  voyage.rope.cut.value = voyage.rope.snap.value = voyage.rope.hum.value = 0;
  voyage.rope.sag.value = 0.45;
  let isSinking = false;
  state.step = () => {
    world.storm.value = storm;
    world.swell.value = mix(0.34, 1.3, storm);
    world.chop.value = mix(1.1, 1.7, storm);
    rain.much.value = smooth(storm * 1.6 - 0.5);
    voyage.fear = smooth(storm * 1.4 - 0.3);
    if (isSinking) return;
    const { slip } = state;
    const v = voyage.raft.localToWorld(V(slip * slip * 3.4, 0.62 - Math.max(0, slip - 0.55) * 2.4, 0));
    reef.lay(slip ? v.x : voyage.stone.x, slip ? v.y : voyage.stone.y, slip ? v.z : voyage.stone.z, voyage.raft.rotation.y, Math.PI / 2 + voyage.raft.rotation.x, voyage.raft.rotation.z);
    shadeAround(0, 0, voyage.way - 6, 13);
    music.sea(storm);
  };
  world.swell.value = 0.34;
  voyage.update(0, film.time);
  look(shots.sail);
  sound.mood("lift", { loud: 0.42, open: 900 });
  void veil(1, 0, 0.6);
  await film.wait(0.9);
  const said = tell("idea", { rest: 2.4 });
  await film.wait(0.5);
  const worth = label("worth", () => { const { x, y, z } = reef.stone.position; const at = onPage(x, y + 0.5, z); return { x: at.x, y: at.y - tall(isLow() ? 30 : 52, 46) }; });
  await sentence("idea", 1, 0.8);
  quiet(worth);

  // The storm takes it
  state.act = "storm";
  await fade(0, 1, 0.16);
  storm = 0.86;
  light = lens.light.value = 1.9;
  voyage.isCut = true;
  voyage.rope.snap.value = 0.6;
  const raft = voyage.raft;
  const from = raft.position.clone();
  music.snap();
  music.sea(0.9);
  sound.mood("dark", { loud: 0.4, open: 320, seconds: 0.4 });
  eye.shake = isCalm ? 0.3 : 1.2;
  look((t, out) => {
    out.at.set(from.x + tall(-4.6, -3.4), Math.max(from.y + 2.5, seaAt(from.x - 4, from.z + 6) + 1.2), from.z + tall(6.6, 8.4) - 0.3 * t);
    out.to.set(from.x + tall(0.7, 0.5), from.y - tall(isLow() ? 1.7 : 0.5, 1.1), from.z);
    out.fov = tall(46, 58);
  });
  void fade(1, 0, 0.16);
  let hasSplashed = false;
  await film.during(1.9, (k) => {
    raft.position.set(from.x, seaAt(from.x, from.z) - 0.1 - 0.8 * k * k, from.z);
    raft.rotation.z = -1.15 * smooth(k * 1.3) ** 1.3;
    raft.updateMatrixWorld();
    state.slip = smooth(k * 1.45 - 0.35);
    if (k > 0.5 && !hasSplashed) {
      hasSplashed = true;
      music.splash(0.9);
      for (let i = 0; i < 130; i++) {
        const a = Math.random() * 6.283;
        drops.add(raft.position.x + 1.7 + Math.cos(a) * 1.1, seaAt(1.6, raft.position.z), raft.position.z + Math.sin(a) * 1.3, Math.cos(a) * between(0.4, 2.8), between(2, 6.5), Math.sin(a) * between(0.4, 2.6), between(0.02, 0.09), 1.6, 0.8);
      }
    }
  });
  isSinking = true;
  await sink();
  await village();
  await said;
}
/** From below: it falls out of the light. */
async function sink() {
  state.act = "sink";
  const { raft } = voyage;
  const start = V(raft.position.x + 1.4, -0.6, raft.position.z);
  const at = start.clone();
  voyage.line.visible = false;
  drops.clear();
  music.silence(0.12);
  music.under(1);
  void sound.cue("deep-sea");
  sound.air({ from: 900, to: 140, seconds: 1.4, loud: 0.5, type: "lowpass", attack: 0.01, wet: 0.8 });
  sound.mood("alone", { loud: 0.4, open: 260, seconds: 1 });
  world.shafts.value = 2.0;
  world.take.value.set(0.12, 0.034, 0.021);
  world.give.value.set(0.0004, 0.0042, 0.0092);
  setSun(48, 40);
  stage.bloom.strength = 0.34;
  light = lens.light.value = 1.55;
  storm = 0.1;
  const before = state.step;
  let [fall, trail, a, b, c] = [1.6, 0, 0.35, 1.0, 0];
  state.step = (dt, time) => {
    before(dt, time);
    fall = follow(fall, 2.1, dt, 0.8);
    at.y -= fall * dt;
    at.x += 0.22 * Math.sin(time * 0.7) * dt;
    a += 0.2 * dt;
    b += 0.55 * dt;
    c += 0.24 * dt;
    reef.lay(at.x, at.y, at.z, a, b, c);
    for (trail += dt * 80; trail > 1; trail--) {
      const [w, r] = [Math.random() * 6.283, between(0.4, 1.4)];
      const v = V(Math.cos(w) * r, Math.sin(w) * r, 0).applyEuler(reef.stone.rotation);
      bubbles.add(at.x + v.x, at.y + v.y, at.z + v.z, 0, 0.2, 0, 0.014 + 0.075 * Math.random() ** 3, between(2.5, 5.5), 1);
      if (Math.random() < 0.05) music.bubble();
    }
    shadeAround(at.x, at.y, at.z, 6);
  };
  look((t, out) => {
    out.at.set(start.x + tall(2.3, 1.4), start.y - tall(9.4, 11) - 0.25 * t, start.z + tall(3.4, 3.8));
    out.to.copy(at);
    out.to.y -= tall(0.9, 1.5);
    out.fov = tall(56, 70);
  });
  await film.wait(3.0);
  await fade(0, 1, 0.3);
}
/** There it lies, and there they live. */
async function village(isQuick) {
  state.act = "split";
  state.step = undefined;
  show("village");
  age.value = 1;
  rest();
  world.still.value = 1;
  world.chop.value = 0.9;
  world.shafts.value = 1.1;
  setSun(30, 50);
  shadeAround(0, 4, -20, tall(27, 25));
  stage.bloom.strength = 0.16;
  light = lens.light.value = 0.95;
  shore.clear();
  shore.ledger.write(CAST.ida);
  look(shots.split);
  music.shore(1);
  sound.mood("warm", { loud: 0.36, open: 760 });
  if (isQuick) return;
  void fade(1, 0, 0.45);
  state.marks = [label("sunk", pageOf(REST.x, REST.y + 1.95, 0)), label("village", tall(pageOf(0, 3.1, -14), pageOf(0, 4.3, -14)))];
  await film.wait(0.6);
  music.stone(0.4);
  // It shines a little, so that one finds it between the rocks
  void film.during(6, (k) => (tellStone.value = 0.9 * smooth(k * 6) * (1 - smooth(k * 4 - 3))));
  ring(world.stoneAt.value, 0.9);
}

/** Everybody writes it down. */
async function books() {
  state.act = "books";
  if (!shore.folk.mesh.visible) await village(true);
  teller.ready("stepOne", "stepTwo", "stepThree");
  teller.steps(STEPS, 1);
  const said = tell("stepOne", { rest: 0.7 });
  await sentence("stepOne", 1, 0.5);
  quiet(...(state.marks ?? []));
  look(shots.cast, 2.4);
  await film.wait(1.7);
  const ida = shore.places[CAST.ida];
  ida.glow = 1.4;
  ida.arms = 1;
  sound.note("bowl", 62, { loud: 0.2, wet: 0.8, pan: -0.5 });
  state.idaIs = label("idaIs", byPerson(CAST.ida));
  await sentence("stepOne", 2);
  music.start();
  shore.open(CAST.ida, 2.4);
  for (let i = 0; i < 9; i++) void film.wait(i * 0.2).then(() => (music.leaf(0.08, i / 5 - 0.8), music.book(i / 5 - 0.8)));
  await film.wait(0.9);
  const own = label("ownBook", byPerson(tall(CAST.middle, CAST.first)));
  await said;
  quiet(own);
}

/** The payment goes from book to book, starting with Ida’s neighbour. */
async function news() {
  state.act = "news";
  const { ledger, places } = shore;
  teller.steps(STEPS, 2);
  shore.onNews = (p, one) => {
    const pan = clamp(p.x / 9, -0.8, 0.8);
    if (one.isLooking) return p.isCast && music.look(pan);
    if (one.isRight) music.book(pan), p.isCast && music.leaf(0.12, pan);
    else music.no(pan);
  };
  // Ida pays with the stone and gets food for it
  const note = ledger.give(CAST.ida, CAST.amara);
  quiet(state.idaIs);
  const pays = label("idaPays", film.isTall || isLow() ? byPerson(CAST.ida) : overBook(CAST.ida));
  const gets = label("amaraIs", byPerson(CAST.amara));
  places[CAST.ida].arms = places[CAST.amara].arms = 1;
  shore.pay(places[CAST.amara], places[CAST.ida]);
  for (let i = 0; i < 12; i++) void film.wait(0.6 + i * 0.16).then(() => music.basket(-0.5));
  await film.wait(0.52);
  const said = tell("stepTwo", { rest: 0.6 });
  const long = times[words.language].stepTwo;
  await sentence("stepTwo", 1, 0.13);
  state.isTold = true;
  music.start();
  Object.assign(ledger.pace, { look: 0.5, tell: 0.3 });
  places[CAST.ida].arms = 1;
  ledger.tell(CAST.first, note);
  await film.wait(0.5);
  quiet(pays);
  // Somebody looks and finds: yes, it was hers
  const checker = tall(CAST.middle, CAST.first);
  await film.until(() => ledger.books[checker].hears?.look !== undefined, 4);
  const check = label("check", byPerson(checker), "good");
  await film.until(() => ledger.books[CAST.amara].hears?.look !== undefined, 4);
  look(shots.all, Math.min(2.6, long * 0.3));
  await film.wait(0.5);
  quiet(check, gets);
  await film.until(() => ledger.share(CAST.amara) >= 1, 7);
  state.agreed = ledger.share(CAST.amara);
  await said;
  music.agreed(0.24);
  shore.agree();
  const every = label("allHave", () => ({ x: film.W / 2, y: film.H * tall(isLow() ? 0.23 : 0.125, 0.2) }), "good");
  await film.wait(2.4);
  quiet(every);
}

/** And a lie does not. */
async function lie() {
  state.act = "lie";
  const { ledger, places } = shore;
  teller.steps(STEPS, 3);
  look(shots.cast, 1.7);
  sound.mood("tense", { loud: 0.36, open: 480, seconds: 0.8 });
  await film.wait(0.7);
  const said = tell("stepThree", { rest: 0.6 });
  await film.wait(0.5);
  music.lie();
  const note = ledger.lie(CAST.liar);
  const mine = label("liar", byPerson(CAST.liar), "bad");
  await sentence("stepThree", 1, 0.9);
  // He tells it to everybody, and everybody looks for themselves
  const liar = places[CAST.liar];
  Object.assign(ledger.pace, { look: 0.8 });
  places.forEach((p, i) => i !== CAST.liar && ledger.tell(i, note, 0.12 * Math.hypot(p.x - liar.x, p.z - liar.z)));
  await film.wait(1.0);
  const says = label("ownSays", byPerson(CAST.first), "good");
  await film.until(() => !ledger.isBusy(), 6);
  state.lied = ledger.share(ME);
  state.isRefused = ledger.share(CAST.amara) === (places.length - 1) / places.length;
  shore.strike();
  music.shut();
  mine.key = "refused";
  mine.box.textContent = of("refused");
  sound.mood("warm", { loud: 0.4, open: 800, seconds: 1.2 });
  await said;
  await film.wait(1.5);
  quiet(mine, says);
  teller.noSteps();
}

function setHour(k) {
  high.look.hour.value = k;
  setSun(mix(2.5, 13, k), 196);
}
/** From the island to the world: the same book on thousands of computers. */
async function everywhere() {
  state.act = "rise";
  teller.ready("name", "small", "piece", "whole");
  const said = tell("name", { rest: 0.8 });
  sound.mood("open", { loud: 0.36, open: 700, seconds: 1 });
  look(shots.rise);
  sound.air({ from: 200, to: 2400, seconds: 2.6, loud: 0.2, attack: 2, wet: 0.8 });
  await sentence("name", 1, 0.75);
  await veil(0, 1, 0.5);
  state.act = "world";
  show("high");
  stage.bloom.strength = tall(0.42, 0.3);
  light = lens.light.value = 1;
  setHour(0.42);
  state.climb = 0;
  look(shots.world);
  music.high();
  const [x, y, z] = high.alone();
  void veil(1, 0, 0.6);
  const one = label("oneBook", () => { const at = onPage(x, y + 0.32, z); return { x: at.x, y: at.y - tall(isLow() ? 40 : 66, 60) }; });
  await sentence("name", 2, 0.2);
  quiet(one);
  high.tell(true);
  music.theme();
  sound.mood("home", { loud: 0.6, open: 1500, seconds: 1.5 });
  void film.during(isCalm ? 7 : 11, (k) => {
    state.climb = k;
    setHour(mix(0.42, 0, smooth(k * 1.2)));
  });
  await film.wait(1.2);
  const each = label("copies", () => ({ x: film.W / 2, y: film.H * tall(isLow() ? 0.1 : 0.07, 0.1) }), "wide");
  const round = () => {
    const { steps, reached } = high.tell(false);
    Object.assign(state, { steps, reached });
    music.round((state.rounds = (state.rounds ?? 0) + 1));
  };
  await said;
  // One change, and it stands in all of them
  round();
  await film.wait(2.6);
  round();
  await film.wait(2.2);
  quiet(each);
  await wallet();
  await fade(0, 1, 0.6);
}

/** One payment received, one consumed output, two new outputs.
 * Names are a guide to this story only. They are not transaction fields. */
async function wallet() {
  const shot = currents(film, words);
  const { motion, ledger } = shot;
  const move = (which, seconds) => film.during(seconds, (k) => (motion[which] = k));
  const glint = (note, pan = 0) => sound.note("glass", note, { loud: 0.085, pan, wet: 0.86 });
  film.ledgerExample = ledger;
  state.act = "small";
  sound.mood("open", { loud: 0.24, open: 710, seconds: 2 });
  await shot.fade(1, 1.24);
  const small = read("small", [["zehntausend", "ten thousand"]]);
  await small.until(0, 2.2);
  glint(66);
  await move("amount", 1.65);
  await small.done;
  state.act = "piece";
  const piece = read("piece", [["Dreitausend", "three thousand"]]);
  teller.ready("change", "fee", "take", "next");
  await piece.until(0, 0.34);
  glint(69, -0.27);
  await move("shop", 0.96);
  await piece.done;
  state.act = "whole";
  const whole = read("whole", [["ganze", "whole"], ["zwei neue", "Two new"]]);
  ledger.spend();
  await whole.until(0, 1.3);
  void sound.cue("page", { level: 0.7 });
  await move("used", 1.2);
  await whole.until(1, 1.4);
  void sound.cue("inlet", { level: 0.75 });
  await move("divide", 2.18);
  await whole.done;
  state.act = "change";
  const change = read("change", [["Sechstausend", "Six thousand"], ["fehlenden", "missing"]]);
  glint(74, -0.45);
  void move("first", 0.57);
  await change.until(0, 0.1);
  glint(78, 0.37);
  void move("second", 0.57);
  await change.until(1, 0.38);
  await move("missing", 0.85);
  await change.done;
  state.act = "fee";
  const fee = tell("fee", { rest: 0.83 });
  glint(81);
  await move("fee", 1.05);
  await fee;
  state.act = "take";
  const take = read("take", [["zusammen", "adds up"], ["alte Eintrag", "old entry"]], 1.26);
  await take.until(0, 0.66);
  glint(74, 0.34);
  await move("balance", 0.9);
  await take.until(1, 0.44);
  await move("history", 0.86);
  await take.done;
  await shot.fade(0);
  shot.remove();
}

/** The next film follows two versions of the same recent history. */
async function differentTips() {
  state.act = "old";
  show("evening");
  bank.lay(ROCK);
  Object.assign(bank.state, { open: 1, leaf: 0.75, written: 0, hand: 0, lift: 1, tip: [0.16, ROW.other], left: LARGE.first, before: LARGE.fresh, after: LARGE.other, glow: 0 });
  setSun(19, -52);
  shadeAround(ROCK.x, ROCK.y, ROCK.z, 9);
  stage.bloom.strength = 0.2;
  light = lens.light.value = 0.62;
  lens.warm.value = 1;
  look(shots.rock);
  music.shore(0.5);
  sound.mood("tense", { loud: 0.3, open: 420, seconds: 1 });
  void fade(1, 0, 0.8);
  music.leaf(0.2);
  void film.during(1.0, (k) => (bank.state.leaf = 0.75 * (1 - smoother(k))));
  await film.wait(0.5);
  const said = tell("next", { rest: 1.0 });
  await film.wait(0.5);
  await film.during(1.0, (k) => (bank.state.hand = smoother(k)));
  await film.during(0.3, (k) => (bank.state.lift = 1 - smooth(k)));
  music.pen(1.4);
  await film.during(1.5, (k) => (bank.state.written = mix(0.1, 0.97, k), bank.state.tip = [bank.state.written, ROW.other]));
  bank.state.written = 1;
  state.hasTwo = true;
  void film.during(0.3, (k) => (bank.state.lift = smooth(k)));
  await film.wait(0.3);
  void film.during(0.9, (k) => (bank.state.hand = 1 - smoother(k)));
  await said;
  await words.end({ from: () => ({ ...bank.at(0.53, ROW.other), size: tall(90, 60) }) });
  state.isOver = true;
}

const acts = { bank: account, stone, books, news, lie, world: everywhere, old: differentTips };
const order = Object.keys(acts);
async function play(from = "bank") {
  for (const name of order.slice(order.indexOf(from))) {
    if (name !== "bank") globalThis.ascent?.bookmark(name).catch(() => {});
    await acts[name]();
  }
}
/** What has to be true before an act when the film does not come to it by itself. */
async function prepare(name) {
  skip();
  if (["books", "news", "lie", "world"].includes(name)) await village(true);
  if (["news", "lie", "world"].includes(name)) {
    look(shots.cast);
    shore.open(name === "news" ? CAST.ida : CAST.amara);
  }
}
let isStarted = false;
globalThis.ascent?.onSpot?.((spot) => {
  if (!order.includes(spot) || isStarted) return;
  isStarted = true;
  void prepare(spot).then(() => play(spot));
});

globalThis.film = Object.assign(film, {
  state, stage, world, shore, reef, bank, voyage, high, eye, shots, words, NODES, look, labels,
  /** For the tour: runs until test() is true, at most so many seconds of the film. */
  async to(test, most = 60) {
    film.isBlind = true;
    try {
      for (let t = 0; t < most; t += 0.1) {
        if (test()) return true;
        await film.run(0.1);
      }
      return Boolean(test());
    } finally {
      film.isBlind = false;
    }
  },
});
film.start(stage.renderer);
if (!isStarted) {
  isStarted = true;
  await play();
}
