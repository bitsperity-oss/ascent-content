// Which One Was Hers? The film: a walk that everybody can read, a seal pressed blindly, a search without an answer, new snow.
import { clamp, createFilm, isCalm, mix, outBack, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { opening, skip } from "../../shared/together/star.js";
import { createWords } from "../../shared/together/words.js";
import { makePeep, makeProof } from "./close.js";
import { makeDesk } from "./desk.js";
import { CAST } from "./folk.js";
import { canvas, fit, onGround, onScreen, print, show, still, THREE, time, effort, isPlain } from "./lens.js";
import SPOKEN from "./lines.js";
import { digits, envelope, newBag, stamper } from "./mint.js";
import { ground, makeField } from "./snow.js";
import { sound, stove, tone, wind } from "./tone.js";

const fonts = Promise.all(["500 40px Plex Mono", "500 40px Fraunces"].map((font) => document.fonts.load(font)));
const COUNT = 12;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------------------------------------------------ the two sets
const field = makeField();
const outside = still(field, new THREE.PerspectiveCamera(44, 2, 0.5, 900), 1024, 512);
const desk = makeDesk({ backdrop: outside.texture });
const proof = makeProof(field);
const peep = makePeep(field);

const film = createFilm({ ...(isPlain ? { highest: effort > 6 ? 0.6 : 0.8, lowest: 0.45 } : {}), step, draw, resize });
const words = createWords(film, sound, SPOKEN, () => writeAll());

let [stage, next, blend] = [field, null, 0];
print.dark.value = 0;

/** A camera on rails: it always breathes a little, and it can be shaken. */
function rig(set) {
  const now = { at: V(0, 20, 30), to: V(0, 0, 0), fov: 38, focus: 30, open: 0.3 };
  let shake = 0;
  let flight = 0;
  return {
    now,
    shake: (much) => (shake = isCalm ? 0 : much),
    set(shot) {
      flight++;
      now.at.copy(shot.at); now.to.copy(shot.to);
      Object.assign(now, { fov: shot.fov ?? now.fov, open: shot.open ?? now.open, focus: shot.focus ?? shot.at.distanceTo(shot.to) });
    },
    /** Goes to a shot, or follows one that moves (a function). */
    async fly(shot, seconds, ease = smoother) {
      const mine = ++flight;
      const from = { at: now.at.clone(), to: now.to.clone(), fov: now.fov, focus: now.focus, open: now.open };
      await film.during(seconds, (k) => {
        if (mine !== flight) return;
        const goal = typeof shot === "function" ? shot() : shot;
        const e = ease(k);
        now.at.lerpVectors(from.at, goal.at, e);
        if (goal.lift) now.at.y += Math.sin(e * Math.PI) * goal.lift;
        now.to.lerpVectors(from.to, goal.to, e);
        now.fov = mix(from.fov, goal.fov ?? from.fov, e);
        now.open = mix(from.open, goal.open ?? from.open, e);
        now.focus = mix(from.focus, goal.focus ?? goal.at.distanceTo(goal.to), e);
      });
    },
    step(dt) {
      shake *= Math.exp(-dt * 9);
      const t = film.time;
      const far = now.at.distanceTo(now.to);
      const sway = isCalm ? 0 : far * 0.0045;
      const { camera, lens } = set;
      camera.position.copy(now.at).add(V(Math.sin(t * 0.31) * sway + Math.sin(t * 71) * shake, Math.sin(t * 0.43 + 1) * sway * 0.7 + Math.sin(t * 83) * shake, Math.cos(t * 0.27) * sway * 0.5));
      camera.lookAt(now.to);
      camera.fov = now.fov;
      lens.focus = now.focus;
      lens.open = now.open;
    },
  };
}
const over = rig(field);
const near = rig(desk);

// ---------------------------------------------------------------------------------------------------------- the acts
const STOP = Symbol("stop");
let run = 0;
/** The people whom nobody sees during the walk. Each takes a moment to make, so they are made one by one while Ida walks. */
const later = [];
const LIST = ["walk", "seen", "first", "proof", "queue", "snowfall", "back", "search", "turn", "end"];
/** Everything an act waits for goes through here, so that a jump can end it. */
function guard() {
  const mine = run;
  const on = async (promise) => {
    const value = await promise;
    if (mine !== run) throw STOP;
    return value;
  };
  return { wait: (s) => on(film.wait(s)), during: (s, fn) => on(film.during(s, (k, t) => mine === run && fn(k, t))), until: (test, most) => on(film.until(() => mine !== run || test(), most)), say: (key, options) => on(words.say(key, options)), on };
}
async function play(from) {
  run++;
  words.hush();
  const go = guard();
  try {
    for (const name of LIST.slice(LIST.indexOf(from))) {
      state.act = name;
      if (name !== "walk") while (later.length) later.shift()();
      await go.on(ACTS[name](go));
    }
  } catch (error) {
    if (error !== STOP) throw error;
  }
}
async function fade(go, to, seconds) {
  const from = print.dark.value;
  await go.during(seconds, (k) => (print.dark.value = mix(from, to, smooth(k))));
}

const state = { act: "opening", visits: 0, pressed: 0, isReady: false, picks: 0, checked: 0 };
const T = () => film.isTall;

// ------------------------------------------------------------------------------------------------- I. Ida in the snow
const ERRANDS = ["doctor", "law", "night", "shoes"];
const ida = field.person(CAST[0], { size: 1.55, props: true });
ida.group.visible = false;
ida.lantern.visible = true;
const walk = { goal: null, door: null, done: new Set(), way: 0, foot: 1, isFree: false, path: [], pause: 0, speed: 0, turn: 0 };
const WATCHERS = { doctor: ["left", "law"], law: ["doctor", "bread"], night: ["law", "right", "shoes"], shoes: ["bread", "office", "night", "left"] };

const wide = () => (T() ? { at: V(0, 39, 43), to: V(0, 0, -1.5), fov: 40, open: 0.22 } : { at: V(0, 23.5, 33), to: V(0.4, 0, -1.6), fov: 38, open: 0.3 });
function place(one, x, z, turn) {
  one.group.position.set(x, ground(x, z), z);
  if (turn !== undefined) one.group.rotation.y = turn;
}
/** Leaves prints along a way: left, right, and the small hole of a stick for whoever has one. */
function track(from, to, { stride = 0.66, stick = false, size = 1, start = 0 } = {}) {
  const [dx, dz] = [to.x - from.x, to.z - from.z];
  const long = Math.hypot(dx, dz);
  const [ux, uz] = [dx / long, dz / long];
  for (let s = start, i = 0; s < long; s += stride, i++) step_(from.x + ux * s, from.z + uz * s, ux, uz, i % 2 ? 1 : -1, stick, size);
}
function step_(x, z, ux, uz, side, stick, size = 1) {
  const wobble = Math.sin(x * 13 + z * 7) * 0.04;
  field.press(x - uz * side * (0.17 + wobble) * size, z + ux * side * (0.17 + wobble) * size, Math.atan2(-ux, -uz) - side * 0.12, { size });
  if (stick && side > 0) field.press(x - uz * 0.52 + ux * 0.4, z + ux * 0.52 + uz * 0.4, 0, { kind: 1, size: 0.8 });
}

function moveIda(dt) {
  if (!walk.isFree) return;
  walk.pause = Math.max(0, walk.pause - dt);
  const at = ida.group.position;
  // Nobody leads her: she goes on by herself, and finds the next door.
  if (film.idle > 8 && !walk.door && walk.pause === 0) walk.door = nearest(at, ERRANDS.filter((name) => !walk.done.has(name)));
  const goal = walk.door ? field.houses[walk.door].step : walk.goal;
  const [dx, dz] = goal ? [goal.x - at.x, goal.z - at.z] : [0, 0];
  const far = Math.hypot(dx, dz);
  const wanted = walk.pause > 0 || far < 0.12 ? 0 : Math.min(3.1, 0.6 + far * 2.2);
  walk.speed += (wanted - walk.speed) * (1 - Math.exp(-dt * 7));
  if (far > 0.02 && walk.speed > 0.05) {
    const aim = Math.atan2(dx, dz);
    let off = aim - ida.group.rotation.y;
    off = Math.atan2(Math.sin(off), Math.cos(off));
    ida.group.rotation.y += off * (1 - Math.exp(-dt * 8));
    const s = Math.min(far, walk.speed * dt);
    let [x, z] = [at.x + (dx / far) * s, at.z + (dz / far) * s];
    // She walks around houses, not through them.
    for (const one of Object.values(field.houses)) {
      const [ex, ez] = [x - one.position.x, z - one.position.z];
      const d = Math.hypot(ex, ez);
      if (d < 3.7) [x, z] = [one.position.x + (ex / d) * 3.7 - (ez / d) * s * 0.8, one.position.z + (ez / d) * 3.7 + (ex / d) * s * 0.8];
    }
    const [mx, mz] = [x - at.x, z - at.z];
    const moved = Math.hypot(mx, mz) || 1e-6;
    at.set(x, ground(x, z), z);
    walk.way += moved;
    if (walk.way > 0.66) {
      walk.way = 0;
      walk.foot *= -1;
      step_(x, z, mx / moved, mz / moved, walk.foot, true);
      walk.path.push([x, z]);
      const { x: sx } = onScreen(field, x, 0, z);
      tone.step(clamp((sx / film.W) * 2 - 1, -1, 1) * 0.7);
      if (walk.foot > 0) tone.stick(0.1);
    }
  }
  for (const name of ERRANDS) if (!walk.done.has(name)) {
    const { step: door } = field.houses[name];
    const d = Math.hypot(door.x - at.x, door.z - at.z);
    if (d < 0.45 && (walk.door === name || walk.pause === 0)) arrive(name);
  }
}
const nearest = (at, names) => names.map((name) => [name, field.houses[name].step.distanceTo(at)]).sort((a, b) => a[1] - b[1])[0]?.[0] ?? null;
function arrive(name) {
  walk.done.add(name);
  walk.pause = 1.5;
  walk.door = walk.goal = null;
  walk.last = name;
  state.visits = walk.done.size;
  const { x } = onScreen(field, field.houses[name].position.x, 0, 0);
  tone.door(clamp((x / film.W) * 2 - 1, -1, 1));
  void film.during(1.2, (k) => field.houses[name].signLit && (field.houses[name].signLit.value = 0.4 + 0.45 * smooth(k)));
  // At other windows somebody has noticed.
  for (const [i, who] of WATCHERS[name].entries()) void look(who, 0.35 + i * 0.4);
  sound.mood(["night", "night", "tense", "tense", "dark"][state.visits], { loud: 0.34 + state.visits * 0.05, open: 520 });
}
async function look(who, late) {
  await film.wait(late);
  const { own, pane } = field.houses[who];
  const { x } = onScreen(field, pane.x, pane.y, pane.z);
  own.who.value = who === "bread" || who === "law" || who === "right" || who === "night" ? 1 : 0;
  own.curtain.value = 0.6;
  tone.watch(clamp((x / film.W) * 2 - 1, -1, 1));
  await film.during(1.1, (k) => ((own.here.value = smoother(k)), (own.curtain.value = mix(0.6, 0.16, smoother(k)))));
}

// ---------------------------------------------------------------------------------------------------- II. at the desk
const mint = stamper();
/** What the one with the stamp writes down: who came, and the number on the outside. More there is not to know. */
const book = [];
let bag = newBag();
const visitors = [];
const envelopes = Array.from({ length: 3 }, () => Object.assign(desk.newEnvelope(), { visible: false }));
const press = { phase: "rest", t: 0, isHeld: false, wanted: false, target: null, squeeze: 0, late: 0 };
const { seal, ladle, thread, threadOwn } = desk;
const HOVER = () => (T() ? V(1.05, 1.25, 0.35) : V(1.62, 1.12, 0.05));
const PAD = V(0, 0.075, 0.14);
const pointer = { x: 0, y: 0, isDown: false };

const shots = {
  wide: () => (T() ? { at: V(0, 7.3, 6.9), to: V(0, 0.3, -1.1), fov: 48, focus: 9.4, open: 0.5 } : { at: V(-0.15, 4.0, 5.9), to: V(0, 0.35, -1.0), fov: 40, focus: 6.9, open: 0.7 }),
  work: () => (T() ? { at: V(0, 6.5, 5.2), to: V(0, 0.2, -0.45), fov: 44, focus: 7.6, open: 0.6 } : { at: V(0, 4.0, 4.7), to: V(0.05, 0.2, -0.45), fov: 40, focus: 5.6, open: 0.85 }),
  queue: () => (T() ? { at: V(0, 6.7, 6.5), to: V(0, 0.45, -1.15), fov: 46, focus: 8.4, open: 0.5 } : { at: V(0, 3.75, 5.55), to: V(0.1, 0.62, -1.1), fov: 42, focus: 7.0, open: 0.42 }),
  close: () => (T() ? { at: V(0.1, 3.1, 2.3), to: V(0, 0.12, 0.16), fov: 42, focus: 3.55, open: 0.55 } : { at: V(0.25, 1.95, 1.95), to: V(0.02, 0.1, 0.22), fov: 38, focus: 2.55, open: 0.5 }),
  light: () => (T() ? { at: V(0, 3.6, 4.6), to: V(-0.3, 1.9, -0.2), fov: 44, open: 0.6 } : { at: V(-0.1, 2.7, 4.4), to: V(-0.35, 1.75, -0.2), fov: 38, open: 0.7 }),
  search: () => (T() ? { at: V(0, 10.4, 2.9), to: V(0, 0, 0.2), fov: 47, open: 0.12 } : { at: V(-0.72, 6.5, 2.9), to: V(-0.72, 0, 0.14), fov: 40, open: 0.18 }),
};

function touchSeal() {
  if (press.phase !== "rest") return;
  press.wanted = true;
  if (press.target) beginPress();
}
function beginPress() {
  Object.assign(press, { phase: "down", t: 0, wanted: false, from: seal.position.clone(), turn: seal.rotation.clone(), squeeze: 0 });
  tone.reach();
}
const CONTACT = 0.225;
function movePress(dt) {
  press.t += dt;
  const { phase, t, target } = press;
  const rest = HOVER();
  if (phase === "rest") {
    const follow = 1 - Math.exp(-dt * 7);
    const lean = press.target ? 1 : 0;
    // It waits over the wax, and wants to go down.
    const goal = press.isAway ? V(7, 1.5, 0.6) : lean ? V(0.10 + pointer.x * 0.16, 1.0 + Math.sin(film.time * 2.1) * 0.035, 0.30 + pointer.y * 0.10) : rest;
    seal.position.lerp(goal, follow);
    for (const [axis, to] of [["x", lean ? -0.30 : -0.42], ["y", film.time * 0], ["z", lean ? 0.28 : 0.5]]) seal.rotation[axis] += (to - seal.rotation[axis]) * follow;
  }
  if (phase === "down") {
    const k = clamp(t / 0.085);
    const e = k * k * k;
    seal.position.lerpVectors(press.from, V(0, CONTACT + 0.13, 0.24), e);
    seal.rotation.set(press.turn.x * (1 - e), 0, press.turn.z * (1 - e));
    if (k >= 1) {
      Object.assign(press, { phase: "hold", t: 0 });
      tone.stamp(1);
      desk.jump(isCalm ? 0.4 : 1);
      near.shake(0.028);
      target.wax.own.heat.value = 1;
      press.hit = 1;
      navigator.vibrate?.(28);
      globalThis.film.hits++;
    }
  }
  if (phase === "hold") {
    // Wax is slow: at first it gives way at once, then it fights.
    const given = 0.80 * outCubic(t / 0.07) + 0.20 * (1 - Math.exp(-Math.max(0, t - 0.07) * 7));
    if (press.squeeze < 0.82 && given >= 0.82) tone.squeeze();
    press.squeeze = given;
    seal.position.set(0, mix(CONTACT + 0.13, CONTACT - 0.045, given), 0.24);
    target.wax.own.press.value = given;
    target.own.dent.value = given;
    target.own.waxed.value = given;
    if (t > (press.quick ? 0.17 : 0.30) && !press.isHeld) {
      Object.assign(press, { phase: "lift", t: 0 });
      tone.peel();
    }
  }
  if (phase === "lift") {
    target.wax.own.press.value = 1;
    const stuck = 0.085;
    const k = clamp((t - stuck) / (press.quick ? 0.26 : 0.42));
    const e = outBack(k, 1.1);
    const top = press.quick ? V(0.35, 1.05, 0.25) : rest;
    seal.position.lerpVectors(V(0, CONTACT - 0.045 + 0.05 * smooth(t / stuck), 0.24), top, e);
    seal.rotation.set(-0.42 * e, 0, 0.5 * e);
    if (k >= 1) {
      Object.assign(press, { phase: "rest", t: 0 });
      const done = press.target;
      press.target = null;
      press.done?.(done);
    }
  }
  for (const one of envelopes) one.wax.own.heat.value = Math.max(0.12, one.wax.own.heat.value - dt * 0.24);
}

/** Lays wax onto an envelope. */
async function pour(go, one, seconds) {
  const { amount, press: pressed, seed } = one.wax.own;
  pressed.value = 0;
  one.wax.own.heat.value = 1;
  seed.value = (seed.value * 7.31 + 1.7) % 6.28;
  one.wax.visible = true;
  const [away, there] = [V(2.0, 1.4, -1.0), V(0.02, 1.28, 0.24)];
  tone.pour(seconds);
  await go.during(seconds * 1.7, (k, t) => {
    const come = smoother(clamp(t / (seconds * 0.45)));
    const leave = smoother(clamp((t - seconds * 1.25) / (seconds * 0.45)));
    ladle.position.lerpVectors(away, there, come - leave);
    ladle.position.x += 0.26;
    ladle.rotation.set(0, 0, 0.62 * smooth(come) * (1 - leave));
    const run_ = clamp((t - seconds * 0.35) / (seconds * 0.9));
    const isOn = run_ > 0 && run_ < 1;
    thread.visible = isOn;
    threadOwn.flow.value = smooth(clamp(run_ * 6)) * smooth(clamp((1 - run_) * 3));
    const [top, bottom] = [ladle.position.y + 0.12, 0.2];
    thread.position.set(0, (top + bottom) / 2, 0.24);
    thread.scale.y = top - bottom;
    amount.value = Math.max(amount.value * (run_ > 0 ? 1 : 0), smooth(run_));
  });
  thread.visible = false;
}
/** Whoever stands outside holds an envelope over the sill and gives it a push; it slides onto the pad by itself. */
async function slideIn(go, one, who, seconds) {
  one.visible = true;
  one.wax.visible = false;
  one.own.dent.value = one.own.waxed.value = one.own.glowing.value = 0;
  one.wax.own.amount.value = one.wax.own.press.value = 0;
  who.pose("carry", 1, { seconds: 0.12 });
  tone.paper(0.8);
  const bend = (book.length % 3) - 1;
  const { x } = who.group.position;
  let isGone = false;
  await go.during(seconds, (k) => {
    const e = outCubic(clamp((k - 0.12) / 0.88));
    const low = smooth(clamp(k * 1.7));
    one.position.set(mix(x, 0, smooth(e)), PAD.y + 0.66 * (1 - low), mix(-4.35, PAD.z, e));
    one.rotation.set(0.22 * (1 - low), bend * 0.12 * (1 - e) + bend * 0.012, 0);
    if (k > 0.45 && !isGone) (isGone = true), who.pose("reach", 0.3, { seconds: 0.4 });
  });
}
async function slideOut(go, one, seconds) {
  tone.paper(0.55, -0.2);
  await go.during(seconds, (k) => {
    const e = k * k * (3 - 2 * k) * k;
    one.position.set(-0.7 * smooth(k), PAD.y + 0.42 * smooth(clamp((k - 0.45) * 2)), mix(PAD.z, -5.4, e));
    one.rotation.set(-0.06 * e, 0.16 * e, 0);
  });
  one.visible = false;
}
/** The coin rolls, falls over the edge of the bowl and rings. */
async function coinIn(i, seconds = 0.8) {
  const coin = desk.newCoin();
  const home = desk.coinHome(i);
  const from = V(1.2, 0.6, -4.2);
  await film.during(seconds, (k) => {
    const e = smooth(k);
    coin.position.set(mix(from.x, home.x, e), mix(from.y, home.y, k) + Math.sin(k * Math.PI) * 0.75, mix(from.z, home.z, e));
    coin.rotation.set(k * 9 * (1 - k) + home.tilt, 0, k * 7 * (1 - k) + home.roll);
  });
  tone.coin(i);
}

/** One envelope is stamped: the sum behind it is done now, by the one who presses, and nobody looks inside. */
function sign(i, theirs) {
  const sealed = mint.press(theirs.outside);
  book.push({ who: i, number: digits(theirs.outside) });
  state.pressed = book.length;
  writeBook();
  theirs.open(sealed); // out there, in the snow
}

// ------------------------------------------------------------------------------------------------------------- the ink
const group = (hex, from, count) => Array.from({ length: count }, (_, i) => hex.slice(from + i * 4, from + i * 4 + 4)).join(" ");
function writeBook() {
  const { pen, canvas: page, done } = desk.page;
  pen.clearRect(0, 0, page.width, page.height);
  pen.textBaseline = "alphabetic";
  pen.fillStyle = "rgb(70 52 44)";
  pen.font = "500 50px Fraunces";
  pen.fillText(words.of("book"), 134, 92);
  pen.font = "italic 400 30px Fraunces";
  pen.textAlign = "right";
  pen.fillText(words.of("bookNumber"), 968, 92);
  pen.textAlign = "left";
  for (let i = 0; i < COUNT; i++) {
    const y = 172 + i * 68;
    pen.fillStyle = "rgb(120 100 90 / .5)";
    pen.fillRect(124, y + 17, 850, 2);
    const row = book[i];
    if (!row) continue;
    const isHers = row.who === 0;
    pen.fillStyle = isHers ? "rgb(120 24 22)" : "rgb(38 36 58)";
    pen.font = `${isHers ? 640 : 440} 42px Fraunces`;
    pen.fillText(words.of("someone")[row.who], 134, y, 420);
    pen.font = "500 45px Plex Mono";
    pen.textAlign = "right";
    pen.fillText(group(row.number, 2, 3), 968, y);
    pen.textAlign = "left";
    if (isHers) {
      // Somebody has run a red pencil around it.
      pen.strokeStyle = "rgb(150 30 26 / .8)";
      pen.lineWidth = 4;
      pen.beginPath();
      for (let a = 0; a < 7; a += 0.1) pen.lineTo(552 + Math.cos(a) * (438 + a * 1.4), y - 13 + Math.sin(a + 0.08) * (39 + Math.sin(a * 2) * 3));
      pen.stroke();
    }
  }
  done();
}
function writeEnvelope(one, number) {
  const { pen, canvas: page, done } = one.ink;
  pen.clearRect(0, 0, page.width, page.height);
  pen.fillStyle = "rgb(52 44 62)";
  pen.font = "500 34px Plex Mono";
  pen.textAlign = "right";
  pen.fillText(group(number, 2, 3), page.width - 34, page.height - 32);
  done();
}
function writeSlips() {
  const { pen, canvas: page, done } = desk.slipInk;
  pen.clearRect(0, 0, page.width, page.height);
  pen.textAlign = "left";
  bag.slips.forEach(({ secret, seal: mark }, i) => {
    const [x, y] = [(i % 4) * 512, Math.floor(i / 4) * 384];
    pen.fillStyle = "rgb(40 34 40)";
    pen.font = "500 66px Plex Mono";
    pen.fillText(secret.slice(0, 4), x + 36, y + 104);
    pen.fillText(secret.slice(4, 8), x + 36, y + 178);
    pen.fillText(secret.slice(8, 12), x + 36, y + 252);
    pen.font = "400 15px Plex Mono";
    pen.fillStyle = "rgb(70 60 66)";
    const rest = secret.slice(12) + digits(mark).slice(2);
    for (let k = 0; k < 4; k++) pen.fillText(rest.slice(k * 21, k * 21 + 21), x + 36, y + 290 + k * 19);
    pen.strokeStyle = "rgb(60 50 60 / .55)";
    pen.lineWidth = 2;
    pen.strokeRect(x + 14, y + 14, 484, 356);
  });
  done();
}
function writeAll() {
  if (!words?.of) return;
  writeBook();
  for (const { button, name } of doors) button.setAttribute("aria-label", name());
}

// ---------------------------------------------------------------------------------------------------------- the search
const { loupe } = desk;
const glass = { goal: V(2.4, 0.5, 1.6), at: V(4, 1.2, 3), isFree: false, over: -1, auto: 0 };
const picked = new Set();
let lifted = -1;
function slipPlace(i) {
  const [w, h] = [1.0, 0.75];
  // Laid down by chance, like the slips themselves.
  const [jx, jz, turn] = [Math.sin(i * 12.9) * 0.045, Math.sin(i * 78.2) * 0.04, Math.sin(i * 37.7) * 0.075];
  return T() ? { x: ((i % 3) - 1) * (w + 0.13) + jx, z: -0.15 + Math.floor(i / 3) * (h + 0.12) + jz, turn } : { x: -0.88 + (i % 4) * (w + 0.13) + jx, z: -0.88 + Math.floor(i / 4) * (h + 0.16) + jz, turn };
}
function clearTable() {
  layBook(true);
  desk.clear(true);
  desk.pad.visible = false;
  press.isAway = true;
  seal.position.set(9, 0, 0);
  ladle.position.set(9, 0, 0);
}
function layBook(isSearch) {
  const { book: it } = desk;
  if (isSearch && T()) (it.position.set(0.25, 0, -2.0), (it.rotation.y = 0), it.scale.setScalar(1.12));
  else if (isSearch) (it.position.set(-3.05, 0, 0.12), (it.rotation.y = 0.05), it.scale.setScalar(1.08));
  else (it.position.set(T() ? -2.7 : -3.0, 0, 0.35), (it.rotation.y = 0.16), it.scale.setScalar(1));
}
function moveGlass(dt) {
  if (!loupe.visible) return;
  const k = 1 - Math.exp(-dt * 11);
  const before = loupe.position.clone();
  loupe.position.lerp(glass.goal, k);
  const speed = loupe.position.clone().sub(before).divideScalar(Math.max(dt, 0.001));
  loupe.rotation.z += (clamp(-speed.x * 0.035, -0.2, 0.2) - loupe.rotation.z) * k;
  loupe.rotation.x += (clamp(speed.z * 0.035, -0.2, 0.2) - loupe.rotation.x) * k;
  if (!glass.isFree) return;
  // Which slip lies under it?
  const under = V(loupe.position.x, 0, loupe.position.z).add(V(loupe.position.x - desk.camera.position.x, 0, loupe.position.z - desk.camera.position.z).multiplyScalar(loupe.position.y / (desk.camera.position.y - loupe.position.y)));
  let best = -1;
  for (let i = 0; i < COUNT; i++) {
    const p = slipPlace(i);
    if (Math.abs(p.x - under.x) < 0.5 && Math.abs(p.z - under.z) < 0.38) best = i;
  }
  if (best !== glass.over && best >= 0) tone.over(best);
  glass.over = best;
}
function aimGlass(x, y, isFinger) {
  const p = onGround(desk, x, y - (isFinger ? film.H * 0.11 : 0), 0.45);
  if (p) glass.goal.set(clamp(p.x, -5, 4), 0.45, clamp(p.z, -4, 4));
}
/** Lifts a slip up to the lamp. The light comes through, and shows paper. */
async function pick(i) {
  if (!glass.isFree || lifted >= 0 || i < 0) return;
  lifted = i;
  picked.add(i);
  state.picks++;
  if (film.idle < 1) state.byHand++;
  tone.lift();
  const slip = desk.slips[i];
  const home = slipPlace(i);
  const { camera } = desk;
  const up = camera.position.clone().lerp(near.now.to, T() ? 0.52 : 0.50).add(V(T() ? 0 : -0.1, 0, 0));
  loupe.visible = false;
  await film.during(0.9, (k) => {
    const e = smoother(k);
    slip.position.set(mix(home.x, up.x, e), mix(0.05, up.y, e), mix(home.z, up.z, e));
    slip.rotation.set(mix(0, T() ? 0.25 : 0.42, e), mix(home.turn, 0, e), 0);
    slip.own.back.value = smooth((k - 0.35) / 0.65);
    near.now.focus = mix(camera.position.distanceTo(near.now.to), camera.position.distanceTo(up), e);
    near.now.open = mix(near.now.open, 0.5, e * 0.2);
  });
  void words.say("perhaps", { seconds: 2.0 });
  await film.during(2.6, (k, t) => (slip.rotation.z = Math.sin(t * 1.3) * 0.05));
  tone.paper(0.6);
  await film.during(0.8, (k) => {
    const e = smoother(k);
    slip.position.set(mix(up.x, home.x, e), mix(up.y, 0.05, e), mix(up.z, home.z, e));
    slip.rotation.set(mix(T() ? 0.25 : 0.42, 0, e), mix(0, home.turn, e), 0);
    slip.own.back.value = 1 - smooth(k * 1.6);
    near.now.focus = mix(camera.position.distanceTo(up), camera.position.distanceTo(near.now.to), e);
    near.now.open = mix(near.now.open, shots.search().open, e * 0.3);
  });
  lifted = -1;
  loupe.visible = glass.isFree;
}

// ------------------------------------------------------------------------------------------------- what each act does
function cutTo(set, shot) {
  [stage, next, blend] = [set, null, 0];
  (set === field ? over : near).set(shot);
}
/** Who waits looks around: at the one next to them, at the seal, at whoever sits behind it. And their breath stands in the cold. */
const minds = CAST.map((_, i) => ({ look: i * 0.4, breath: i * 0.7 }));
function meet(dt) {
  const here = visitors.filter((one) => one.group.visible);
  here.forEach((one, n) => {
    const mind = minds[visitors.indexOf(one)];
    if ((mind.look -= dt) < 0) {
      mind.look = 1.1 + Math.random() * 1.8;
      const near_ = here[n + (n && Math.random() < 0.5 ? -1 : 1)];
      one.lookAt(near_ && Math.random() < (n ? 0.65 : 0.25) ? near_ : Math.random() < 0.65 ? near.now.at.clone() : V(0.2, 0.3, 0));
    }
    if ((mind.breath -= dt) < 0) {
      mind.breath = 2.2 + Math.random() * 1.6;
      const at = one.head(V(0, 0, 0));
      desk.breathe(at.x + 0.05, at.y - 0.12, at.z + 0.45);
    }
  });
}
function sill(one, x = 0, z = -5.35) {
  one.group.position.set(x, -2.05 + (one.height < 1.3 ? 0.75 : one.height < 1.56 ? 0.42 : 0), z);
}
/** Everybody who came has left a track to the office. */
function allTracks() {
  const { office } = field.houses;
  for (const name of ["home", "doctor", "law", "night", "shoes", "bread", "left", "right"]) {
    const from = field.houses[name].step;
    track(from, office.step, { start: 0.4, stick: name === "home" });
    track(V(office.step.x + 0.5, 0, office.step.z - 0.4), V(from.x + 0.8, 0, from.z + 0.5), { start: 0.6, stick: name === "home" });
  }
}
/** Real envelopes for whatever has not been stamped yet, when a tour jumps ahead. */
function fillUp() {
  if (bag.size >= COUNT) return;
  book.length = 0;
  bag = newBag();
  for (let i = 0; i < COUNT; i++) sign(i, envelope(mint.K, bag));
}
let proofShade = 0;

const ACTS = {
  async walk(go) {
    const { home } = field.houses;
    cutTo(field, wide());
    field.smooth();
    field.uniforms.fill.value = 0;
    field.fall.value = 0.012;
    Object.assign(walk, { goal: null, door: null, way: 0, path: [], pause: 0, isFree: false });
    walk.done.clear();
    state.visits = 0;
    for (const one of Object.values(field.houses)) one.own.here.value = 0;
    ida.group.visible = true;
    place(ida, home.step.x, home.step.z, home.rotation.y);
    ida.lantern.light = 1;
    ida.pose("walk");
    walk.isFree = true;
    film.idle = Math.min(film.idle, 2);
    for (const { button } of doors) button.hidden = false;
    void go.say("errands", { seconds: 4.6 }).catch(() => {});
    void (async () => { while (later.length) { await go.wait(0.5); later.shift()?.(); } })().catch(() => {});
    await go.until(() => state.visits >= 1);
    await go.until(() => state.visits >= 4);
    walk.isFree = false;
    for (const { button } of doors) button.hidden = true;
    await go.wait(1.9);
  },
  async seen(go) {
    // Along her prints, close to the ground: they tell the way, the hurry, even the stick.
    if (walk.path.length < 8) {
      place(ida, field.houses.shoes.step.x, field.houses.shoes.step.z);
      const stops = ["home", ...ERRANDS].map((name) => field.houses[name].step);
      for (let i = 1; i < stops.length; i++) track(stops[i - 1], stops[i], { stick: true });
      for (let s = 0; s < 1; s += 0.06) walk.path.push([mix(stops.at(-2).x, stops.at(-1).x, s), mix(stops.at(-2).z, stops.at(-1).z, s)]);
      walk.last = "shoes";
      for (const who of ["left", "law", "doctor", "bread", "office"]) void look(who, 0);
    }
    const tail = walk.path.slice(-15);
    const [a, b] = [tail[0], tail.at(-1)];
    const u = V(b[0] - a[0], 0, b[1] - a[1]).normalize();
    const goal = field.houses[walk.last ?? "shoes"];
    await go.on(over.fly({ at: V(a[0] - u.x * 3.4, 3.3, a[1] - u.z * 3.4 + 1.2), to: V(mix(a[0], b[0], 0.45), 0, mix(a[1], b[1], 0.45)), fov: T() ? 50 : 42, open: 0.55, focus: 6 }, 3.2));
    void go.say("read").catch(() => {});
    await go.on(over.fly({ at: V(mix(a[0], b[0], 0.40) - u.x * 1.2, 2.7, mix(a[1], b[1], 0.40) - u.z * 1.2 + 1.1), to: V(goal.pane.x, 1.2, goal.pane.z), fov: T() ? 50 : 42, open: 0.55, focus: 9 }, 4.4, smooth));
    // And one who looks.
    await fade(go, 1, 0.5);
    const her = V(ida.group.position.x, 0, ida.group.position.z);
    const middle = V(mix(a[0], b[0], 0.45), 0, mix(a[1], b[1], 0.45));
    const to = her.clone().lerp(middle, 0.36).setY(0.6);
    const eye = middle.clone().addScaledVector(goal.face, 9.5).addScaledVector(u, -3.5).setY(6.6);
    peep.visible = true;
    field.fall.value = 0;
    peep.position.copy(eye);
    peep.lookAt(eye.clone().multiplyScalar(2).sub(to));
    const back = peep.localToWorld(V(0, 0, 0.35));
    peep.neighbour.pose("look", 0.2);
    cutTo(field, { at: back, to: to.clone(), fov: T() ? 58 : 46, open: 0.34, focus: 13 });
    for (const one of Object.values(field.houses)) one.visible = one.position.distanceTo(eye) > 9 || one === goal;
    void go.during(5.5, (k) => (peep.curtain.position.x = 0.62 + 0.42 * smoother(clamp(k * 2.2)))).catch(() => {});
    tone.watch(-0.3);
    await fade(go, 0, 0.7);
    void go.on(over.fly({ at: peep.localToWorld(V(0.12, 0.02, -0.25)), to: to.clone(), fov: T() ? 58 : 46, open: 0.34, focus: 12.4 }, 6, smooth)).catch(() => {});
    await go.wait(0.7);
    await go.say("baby", { seconds: 3.6 });
    sound.mood("alone", { loud: 0.2, open: 300, seconds: 2 });
    await fade(go, 1, 0.9);
    peep.visible = false;
    for (const one of Object.values(field.houses)) one.visible = true;
    takeOutside();
  },
  async first(go) {
    ida.group.visible = false;
    stageDesk();
    book.length = 0;
    bag = newBag();
    writeBook();
    const [one] = envelopes;
    const [guest_] = visitors;
    near.set(shots.queue());
    press.isAway = true;
    seal.position.set(7, 1.5, 0.6);
    stove.set({ loud: 0.05 }, 1);
    wind.set({ loud: 0.02 }, 1);
    sound.mood("warm", { loud: 0.24, open: 460, seconds: 2.5 });
    guest_.group.visible = true;
    guest_.pose("walk");
    void go.during(2.4, (k) => sill(guest_, mix(2.6, 0, outCubic(k)), mix(-10.5, -5.35, smooth(k)))).then(() => guest_.pose("reach", 0.35)).catch(() => {});
    guest_.group.rotation.y = -0.15;
    void go.on(near.fly({ ...shots.queue(), at: shots.queue().at.clone().add(V(0, -0.35, -0.7)) }, 7)).catch(() => {});
    await fade(go, 0, 1.2);
    await go.say("comes", { seconds: 2.4 });
    // She pushes it in: closed.
    const theirs = envelope(mint.K, bag);
    writeEnvelope(one, digits(theirs.outside));
    void coinIn(0, 1.0);
    await go.on(slideIn(go, one, guest_, 1.25));
    await go.wait(0.35);
    // Against the lamp: a dark slip and a blue sheet, and nothing to read.
    tone.lift();
    void go.on(near.fly(shots.light(), 1.5)).catch(() => {});
    press.isAway = true;
    const held = V(-0.45, 1.72, -0.35);
    await go.during(1.4, (k) => {
      const e = smoother(k);
      one.position.lerpVectors(PAD, held, e);
      one.rotation.set(0.85 * e, 0.16 * e, 0.02);
      one.own.glowing.value = smooth((k - 0.4) / 0.6);
    });
    void go.say("inside", { seconds: 3.6 }).catch(() => {});
    await go.during(4.0, (k, t) => (one.rotation.set(0.85 + Math.sin(t * 0.9) * 0.05, 0.16 + Math.sin(t * 1.2) * 0.10, 0.02)));
    void go.on(near.fly(shots.work(), 1.6)).catch(() => {});
    await go.during(1.1, (k) => {
      const e = smoother(k);
      one.position.lerpVectors(held, PAD, e);
      one.rotation.set(0.85 * (1 - e), 0.16 * (1 - e), 0.02 * (1 - e));
      one.own.glowing.value = 1 - smooth(k * 1.4);
    });
    tone.paper(0.7);
    press.isAway = false;
    sound.mood("open", { loud: 0.16, open: 420, seconds: 1.5 });
    void go.on(near.fly(T() ? shots.work() : { ...shots.work(), at: V(0.1, 2.9, 3.4), to: V(0.05, 0.18, -0.05), focus: 4.4 }, 2.2)).catch(() => {});
    await go.on(pour(go, one, 1.15));
    press.target = one;
    press.quick = false;
    state.isReady = true;
    sealButton.hidden = false;
    film.idle = 0;
    void go.say("press", { seconds: 5 }).catch(() => {});
    if (press.wanted) beginPress();
    await go.until(() => press.phase !== "rest", 8.5);
    if (press.phase === "rest") beginPress();
    words.hush();
    await go.until(() => press.phase === "lift");
    sealButton.hidden = true;
    state.isReady = false;
    sign(0, theirs);
    void go.on(near.fly(shots.close(), 1.5, outCubic)).catch(() => {});
    sound.note("bell", 62, { loud: 0.34, wet: 0.9, late: 0.16 });
    sound.note("bell", 69, { loud: 0.16, wet: 0.9, late: 0.5 });
    sound.mood("home", { loud: 0.22, open: 620, seconds: 2 });
    await go.wait(3.9);
    void go.on(near.fly(shots.work(), 1.5)).catch(() => {});
    await go.wait(0.7);
    await go.on(slideOut(go, one, 0.9));
    guest_.pose("carry", 0.6);
    await go.wait(0.4);
    await fade(go, 1, 0.55);
  },
  async proof(go) {
    // Outside. She takes the envelope off, and there is the seal.
    fillPrintsOnce();
    const { office } = field.houses;
    const at = T() ? V(0.4, 0, 13.5) : office.localToWorld(V(-4.6, 0, office.front + 1.0));
    const dir = V(T() ? 0 : -7, 0, T() ? -8 : -11).sub(V(at.x, 0, at.z)).normalize();
    ida.group.visible = false;
    proof.visible = true;
    proof.position.set(at.x, 2.35, at.z);
    proof.rotation.set(0, Math.atan2(-dir.x, -dir.z), 0);
    // From behind her shoulder, down onto her hands, with the field beyond.
    const far = T() ? 2.9 : 1.75;
    const from = V(at.x - dir.x * far, 3.12 + (far - 1.75) * 0.55, at.z - dir.z * far);
    cutTo(field, { at: from, to: V(at.x + dir.x * 0.22, 2.27, at.z + dir.z * 0.22), fov: T() ? 50 : 37, open: 0.42, focus: far + 0.15 });
    field.light(1, [at.x - dir.x * 1.1 + dir.z * -1.0, 3.3, at.z - dir.z * 1.1 + dir.x * 1.0], [1.7, 0.95, 0.40]);
    const { slip, cover } = proof;
    proof.visible = true;
    cover.visible = true;
    slip.rotation.set(0.72, 0, 0);
    slip.position.set(0, 0, 0);
    await Promise.all([fade(go, 0, 0.7), go.during(1.6, (k) => {
      const e = smoother(clamp((k - 0.25) / 0.75));
      cover.position.set(0.02 + e * 0.5, 0.06 + e * 0.75, -0.02 - e * 0.9);
      cover.rotation.set(0.72 - e * 0.5, e * 0.4, -e * 0.25);
      if (k > 0.25 && !proofShade) (proofShade = 1), tone.paper(1.1);
    })]);
    proofShade = 0;
    cover.visible = false;
    sound.note("bell", 71, { loud: 0.2, wet: 0.9 });
    void go.during(1.6, (k) => (proof.own.lit.value = Math.sin(k * Math.PI) * 0.8)).catch(() => {});
    void go.on(over.fly({ at: from.clone().add(V(dir.x * 0.30, -0.22, dir.z * 0.30)), to: V(at.x + dir.x * 0.05, 2.25, at.z + dir.z * 0.05), open: 0.42, focus: far - 0.15 }, 5, smooth)).catch(() => {});
    await go.wait(0.8);
    await go.say("through", { seconds: 4 });
    await fade(go, 1, 0.5);
    proof.visible = false;
    field.light(1, [0, -500, 0], [0, 0, 0]);
  },
  async queue(go) {
    stageDesk();
    if (book.length !== 1) {
      book.length = 0;
      bag = newBag();
      sign(0, envelope(mint.K, bag));
    }
    near.set(shots.queue());
    press.quick = true;
    sealButton.hidden = false;
    for (const [i, one] of visitors.entries()) one.group.visible = i >= 1 && i <= 3;
    const CH = ["night", "night", "open", "open", "warm", "warm", "lift", "lift", "hope", "hope", "home", "home"];
    visitors.forEach((one, i) => i && (sill(one, -0.45 + (i - 1) * 1.35, -5.35 - (i - 1) * 1.7), one.pose("stand"), (one.group.rotation.y = 0)));
    await fade(go, 0, 0.6);
    let outgoing = Promise.resolve();
    state.isReady = true;
    for (let i = 1; i < COUNT; i++) {
      const hurry = clamp((i - 1) / 6);
      const one = envelopes[i % 3];
      const who = visitors[i];
      visitors.forEach((other, k) => (other.group.visible = k >= i && k <= i + 3));
      // Everybody moves up by one.
      const starts = visitors.map((other) => other.group.position.clone());
      void go.during(0.5, (k) => visitors.forEach((other, n) => {
        if (n < i || n > i + 3) return;
        sill(other, (n - i) * 1.35 - 0.45, -5.35 - (n - i) * 1.6);
        other.group.position.lerpVectors(starts[n], other.group.position.clone(), smooth(k));
      })).catch(() => {});
      const theirs = envelope(mint.K, bag);
      writeEnvelope(one, digits(theirs.outside));
      void coinIn(i, 0.7);
      await go.on(slideIn(go, one, who, mix(0.72, 0.42, hurry)));
      if (i === 5) void go.say("alike", { seconds: 3, at: "high" }).catch(() => {});
      await go.on(pour(go, one, mix(0.42, 0.22, hurry)));
      press.target = one;
      if (press.wanted || press.isHeld) beginPress();
      // Whoever only watches sees it go on in time, faster and faster.
      await go.until(() => press.phase !== "rest", film.idle > 5 ? mix(0.5, 0.12, hurry) : 3.2);
      if (press.phase === "rest") beginPress();
      await go.until(() => press.phase === "lift");
      sign(i, theirs);
      tone.sealed(i, 0.22);
      sound.mood(CH[i], { loud: 0.2 + 0.03 * i, open: 420 + i * 85, seconds: 0.5 });
      void near.fly({ ...shots.queue(), at: shots.queue().at.clone().add(V(0, -0.05 * i, -0.06 * i)) }, 0.6);
      await go.on(outgoing);
      await go.wait(mix(0.22, 0.06, hurry));
      outgoing = slideOut(go, one, mix(0.55, 0.36, hurry));
      outgoing.catch(() => {});
      await go.wait(mix(0.3, 0.12, hurry));
    }
    state.isReady = false;
    sealButton.hidden = true;
    await go.on(outgoing);
    visitors.forEach((one) => (one.group.visible = false));
    sound.theme("bell", { answer: false, loud: 0.2, beat: 0.4 });
    void go.on(near.fly(shots.wide(), 3)).catch(() => {});
    await go.wait(2.4);
    await fade(go, 1, 0.8);
  },
  async snowfall(go) {
    // All their tracks lie there. Then it snows.
    fillPrintsOnce();
    ida.group.visible = false;
    for (const one of Object.values(field.houses)) one.own.here.value = 0;
    const shot = T() ? { at: V(2, 26, 34), to: V(0.5, 0, 0), fov: 40, open: 0.25 } : { at: V(-3, 14, 24), to: V(1.5, 0, -1), fov: 38, open: 0.35 };
    cutTo(field, shot);
    field.fall.value = 0.1;
    stove.set({ loud: 0 }, 1);
    wind.set({ loud: 0.06, frequency: 360 }, 1.5);
    sound.mood("night", { loud: 0.3, open: 420, seconds: 2 });
    void go.on(over.fly({ ...shot, at: shot.at.clone().add(V(2.5, 2, 0)) }, 8, smooth)).catch(() => {});
    void fade(go, 0, 1).catch(() => {});
    await go.during(6.4, (k) => {
      field.fall.value = mix(0.1, 1, smooth(clamp(k * 2.4)));
      field.uniforms.fill.value = smoother(clamp((k - 0.14) / 0.8));
    });
    await fade(go, 1, 0.9);
    takeOutside();
  },
  async back(go) {
    fillUp();
    stageDesk();
    writeBook();
    writeSlips();
    desk.fall.value = 1;
    clearTable();
    near.set(shots.queue());
    press.isAway = true;
    seal.position.set(7, 1.5, 0.6);
    stove.set({ loud: 0.05 }, 1);
    state.checked = 0;
    const [baker] = [visitors[1]];
    baker.group.visible = true;
    baker.pose("carry", 0.7);
    baker.group.rotation.y = 0;
    sill(baker, 0.2);
    for (const slip of desk.slips) slip.visible = false;
    await fade(go, 0, 1);
    void go.say("later", { seconds: 3.4 }).catch(() => {});
    await go.wait(1.2);
    baker.pose("reach", 0.6);
    void go.on(near.fly(shots.search(), 4.5)).catch(() => {});
    // Every slip is really checked, with the only key that can.
    for (let i = 0; i < COUNT; i++) {
      const slip = desk.slips[i];
      const home = slipPlace(i);
      if (!mint.isMine(bag.slips[i])) throw new Error("A slip is not real");
      slip.visible = true;
      tone.paper(0.5, home.x * 0.25);
      void go.during(0.75, (k) => {
        const e = outCubic(k);
        slip.position.set(mix(0.2, home.x, e), mix(0.7, 0.05, smooth(clamp(k * 1.25))) + Math.sin(k * Math.PI) * 0.35, mix(-4.2, home.z, e));
        slip.rotation.set(Math.sin(k * 9) * 0.3 * (1 - k), home.turn + (1 - e) * 1.3 * (i % 2 ? 1 : -1), Math.cos(k * 7) * 0.25 * (1 - k));
      }).then(() => {
        state.checked++;
        tone.check(i, home.x * 0.25);
        return go.during(1.3, (k) => (slip.own.lit.value = Math.sin(Math.min(1, k * 1.15) ** 0.45 * Math.PI)));
      }).catch(() => {});
      await go.wait(mix(0.42, 0.2, i / COUNT));
    }
    await go.wait(1);
    baker.pose("bow", 0.4);
    await go.say("real", { seconds: 3 });
    baker.group.visible = false;
  },
  async search(go) {
    if (stage !== desk || !desk.slips[0].visible) {
      fillUp();
      stageDesk();
      writeBook();
      writeSlips();
      clearTable();
      desk.slips.forEach((slip, i) => { const p = slipPlace(i); slip.visible = true; slip.position.set(p.x, 0.05, p.z); slip.rotation.set(0, p.turn, 0); });
      near.set(shots.search());
      print.dark.value = 0;
    }
    sound.mood("alone", { loud: 0.16, open: 340, seconds: 2 });
    void go.on(near.fly(shots.search(), 1)).catch(() => {});
    void go.say("which", { seconds: 5 }).catch(() => {});
    loupe.visible = true;
    loupe.position.set(3.2, 1.6, 3.2);
    glass.goal.set(T() ? 0.6 : 0.5, 0.45, T() ? 0.9 : 0.2);
    glass.isFree = true;
    glass.auto = 0;
    picked.clear();
    state.picks = state.byHand = 0;
    for (const button of slipButtons) button.hidden = false;
    film.idle = 0;
    // As long as somebody looks, it lasts. Nobody is told anything, because nobody here knows.
    const began = film.time;
    let still_ = 0;
    await go.until(() => {
      still_ = film.idle;
      const long = film.time - began;
      if (lifted >= 0) return false;
      if (state.byHand) return long > 16 && still_ > (state.picks >= 3 ? 6.5 : 11);
      return state.picks >= 2 || (long > 45 && still_ > 12);
    });
    glass.isFree = false;
    for (const button of slipButtons) button.hidden = true;
    glass.goal.set(4.6, 1.2, 4.2);
    await go.wait(0.9);
    loupe.visible = false;
  },
  async turn(go) {
    if (stage !== desk) { fillUp(); writeBook(); writeSlips(); stageDesk(); desk.slips.forEach((slip, i) => { const p = slipPlace(i); slip.visible = true; slip.position.set(p.x, 0.05, p.z); slip.rotation.set(0, p.turn, 0); }); clearTable(); near.set(shots.search()); print.dark.value = 0; }
    sound.hush(0.8);
    stove.set({ loud: 0 }, 0.6);
    wind.set({ loud: 0 }, 0.6);
    void go.during(3, (k) => { desk.uniforms.warm.value = mix(1, 0.32, smooth(k)); }).catch(() => {});
    await go.say("yourself", { seconds: 3.4 });
    await go.wait(1.2);
    // The roof lifts. From the table up into the night, and the snow has forgotten everybody.
    const { office } = field.houses;
    field.smooth();
    field.uniforms.fill.value = 0;
    field.fall.value = 0.25;
    ida.group.visible = false;
    dressWindows();
    office.hinge.rotation.z = 1.9;
    office.smoke.visible = false;
    const c = office.position;
    const top = V(c.x, 0, c.z);
    const start = { at: V(c.x + office.face.x * 1.3, 8.6, c.z + office.face.z * 1.3), to: V(c.x + office.face.x * 0.5, 1, c.z + office.face.z * 0.5), fov: T() ? 46 : 40, open: 0.3 };
    over.set(start);
    tone.roof();
    next = field;
    const s = shots.search();
    void near.fly({ at: V(s.at.x, s.at.y + 4.5, s.at.z - 1.0), to: s.to, fov: s.fov, open: 0.3 }, 2.4, (k) => k * k);
    void go.during(2.4, (k) => (desk.uniforms.warm.value = mix(0.32, 1, smooth(k)))).catch(() => {});
    void over.fly({ at: V(top.x * 0.8, 15, top.z * 0.8 + 6), to: V(top.x * 0.75, 0, top.z * 0.72), fov: T() ? 46 : 40, open: 0.3 }, 5.2, (k) => smooth(k) * k);
    await go.during(2.2, (k) => (blend = smooth((k - 0.3) / 0.7)));
    [stage, next, blend] = [field, null, 0];
    layBook(false);
    desk.pad.visible = true;
    for (const slip of desk.slips) slip.visible = false;
    void go.during(3.4, (k) => (office.hinge.rotation.z = 1.9 * (1 - smoother(k)))).then(() => sound.note("wood", 33, { loud: 0.2, wet: 0.7 })).catch(() => {});
    await go.wait(2.0);
    sound.mood("home", { loud: 0.4, open: 900, seconds: 3 });
    sound.thump({ note: 26, loud: 0.5, seconds: 2.4 });
    void go.during(5, (k) => (field.fall.value = mix(0.25, 0.015, k))).catch(() => {});
    void go.wait(0.6).then(() => sound.theme("bell", { beat: 1.0, loud: 0.4, wet: 1 })).catch(() => {});
    await go.on(over.fly(wide(), 5, smoother));
    office.smoke.visible = true;
    await go.wait(1.8);
    const low = T() ? { at: V(3, 6.5, 38), to: V(-15, 14.5, 0), fov: 58, focus: 40, open: 0.15 } : { at: V(5, 5.6, 27), to: V(-9.5, 12.9, 0), fov: 53, focus: 32, open: 0.2 };
    await go.on(over.fly(low, 5.5, smoother));
    await go.wait(2.2);
    // Down to the window it all began with.
    await go.on(over.fly(window_(5.2), 5.6, smoother));
  },
  async end(go) {
    if (!room.one.group.visible) { dressWindows(); field.smooth(); cutTo(field, window_(5.2)); print.dark.value = 0; }
    void go.on(over.fly(window_(T() ? 2.75 : 2.95), 16, smooth)).catch(() => {});
    sound.mood("home", { loud: 0.3, open: 700, seconds: 3 });
    await go.wait(2.6);
    await go.say("called", { seconds: 3.4 });
    await go.wait(0.8);
    await go.say("trust", { seconds: 7.5 });
    await go.wait(1);
    const { x, y, z } = room.lamp();
    const spot = onScreen(field, x, y, z);
    await go.on(words.end({ from: { x: spot.x, y: spot.y, size: 46 } }));
    state.act = "over";
  },
};

/** In front of Ida's window, so many metres away. */
function window_(far) {
  const { home } = field.houses;
  const { pane, face } = home;
  const side = V(face.z, 0, -face.x);
  const k = T() ? 1.5 : 1;
  return { at: V(pane.x + face.x * far * k + side.x * 0.25, 1.72 + (far - 3) * 0.10, pane.z + face.z * far * k + side.z * 0.25), to: V(pane.x, 1.56 - (T() ? 0.30 : mix(0.44, 0.26, clamp((far - 2.9) / 2))), pane.z), fov: 36, open: 0.22, focus: far * k + 0.75 };
}
// Ida at home, with what she has bought.
const room = (() => {
  const { home } = field.houses;
  const shoes = field.newShoes(0.92);
  home.add(shoes);
  shoes.visible = false;
  const [lamp] = [field.lamps[2]];
  later.push(() => peep.fill(), ...CAST.map((cast) => () => {
    const one = desk.visitor(cast);
    one.group.visible = false;
    visitors.push(one);
  }), () => {
    const one = (room.one = field.person(CAST[0], { size: 1.08, props: false }));
    home.add(one.group);
    one.group.position.set(home.win.x, 0.2, home.front - 0.98);
    one.group.visible = false;
  });
  return { shoes, lamp: () => home.localToWorld(V(0.55, 2.12, -1.0)), light: lamp };
})();
function dressWindows() {
  const { houses } = field;
  for (const [name, who] of Object.entries({ doctor: 4, law: 5, night: 6, shoes: 3, bread: 2, office: 4, left: 0, right: 4 })) {
    houses[name].own.who.value = who;
    houses[name].own.here.value = 1;
    houses[name].own.curtain.value = 0.2;
  }
  const { home } = houses;
  room.one.group.visible = room.shoes.visible = true;
  room.one.pose("carry");
  room.light.position.copy(home.localToWorld(V(home.win.x + 0.45, 1.62, home.front - 0.12)));
  room.light.intensity = 2.4;
  const p = home.localToWorld(V(home.win.x + 0.3, 2.0, home.front - 0.55));
  field.light(2, [p.x, p.y, p.z], [0.55, 0.32, 0.13]);
}
function moveRoom() {
  if (!room.one?.group.visible) return;
  const { home } = field.houses;
  // She holds them up in both hands, turns them a little, and looks at nothing else.
  const y = 1.06 + Math.sin(film.time * 0.8) * 0.012;
  room.shoes.position.set(home.win.x + 0.02, y, home.front - 0.60);
  // From the side, so that one sees at once what they are: heel, bow and toe.
  room.shoes.rotation.set(0.12, 0.95 + Math.sin(film.time * 0.45) * 0.28, 0.05);
  const at = home.localToWorld(V(home.win.x + 0.05, y + 0.22 + Math.sin(film.time * 0.31) * 0.06, home.front + 0.35));
  room.one.lookAt(at);
}
let isTracked = false;
function fillPrintsOnce() {
  if (isTracked) return;
  isTracked = true;
  field.uniforms.fill.value = 0;
  allTracks();
}
let isTaken = false;
/** What one sees through the hatch is a picture of the real field as it is now. */
function takeOutside() {
  isTaken = true;
  const { office } = field.houses;
  const eye = outside.camera;
  const [x, z] = T() ? [3, 12] : [6, 9];
  eye.position.set(x, 3.0, z);
  eye.lookAt(T() ? -2 : -3, 2.6, T() ? -8 : -10);
  office.visible = false;
  outside.take();
  office.visible = true;
}
function stageDesk() {
  [stage, next, blend] = [desk, null, 0];
  desk.translate();
  if (!isTaken) takeOutside();
  layBook(false);
  desk.clear(false);
  desk.pad.visible = true;
  desk.fall.value = 0.12;
  desk.uniforms.warm.value = 1;
  loupe.visible = false;
  thread.visible = false;
  for (const one of [...envelopes, ...desk.slips]) one.visible = false;
  for (const { group: g } of visitors) g.visible = false;
  Object.assign(press, { phase: "rest", target: null, wanted: false, isHeld: false, isAway: false });
  seal.position.copy(HOVER());
  seal.rotation.set(-0.42, 0, 0.5);
  ladle.position.set(2.3, 1.4, -1.0);
}

// --------------------------------------------------------------------------------------------------------- the hand
const box = document.querySelector("#hands");
function buttonFor(name, act) {
  const button = Object.assign(document.createElement("button"), { type: "button", hidden: true });
  button.onclick = act;
  box.append(button);
  return { button, name };
}
const doors = [
  ...ERRANDS.map((key) => ({ key, ...buttonFor(() => words.of("doors")[key], () => ((walk.door = key), (walk.pause = 0))) })),
  { key: "seal", ...buttonFor(() => words.of("seal"), () => touchSeal()) },
  ...Array.from({ length: COUNT }, (_, i) => ({ key: i, ...buttonFor(() => words.of("slip")(i + 1), () => pick(i)) })),
];
const sealButton = doors[4].button;
const slipButtons = doors.slice(5).map((one) => one.button);
writeAll();
slipButtons.forEach((button, i) => button.addEventListener("focus", () => { const p = slipPlace(i); glass.goal.set(p.x * 0.93, 0.45, p.z * 0.95 + 0.1); film.touched(); }));

let tap;
canvas.addEventListener("pointerdown", (event) => {
  canvas.setPointerCapture(event.pointerId);
  pointer.isDown = true;
  movePointer(event);
  tap = { x: event.clientX, y: event.clientY, t: performance.now() };
  if (state.isReady) {
    press.isHeld = true;
    touchSeal();
  }
});
canvas.addEventListener("pointermove", movePointer);
for (const kind of ["pointerup", "pointercancel"]) canvas.addEventListener(kind, (event) => {
  pointer.isDown = false;
  press.isHeld = false;
  if (kind === "pointerup" && glass.isFree && tap && Math.hypot(event.clientX - tap.x, event.clientY - tap.y) < 9 && performance.now() - tap.t < 420) {
    const p = onGround(desk, event.clientX, event.clientY, 0.03);
    let best = -1;
    for (let i = 0; i < COUNT; i++) { const q = slipPlace(i); if (p && Math.abs(q.x - p.x) < 0.52 && Math.abs(q.z - p.z) < 0.40) best = i; }
    void pick(best);
  }
});
function movePointer(event) {
  pointer.x = (event.clientX / film.W) * 2 - 1;
  pointer.y = (event.clientY / film.H) * 2 - 1;
  if (walk.isFree && pointer.isDown) {
    const p = onGround(field, event.clientX, event.clientY, 0);
    if (!p) return;
    // Near a door she knows where you want to go.
    const open = ERRANDS.filter((name) => !walk.done.has(name));
    const door = open.find((name) => { const h = field.houses[name]; return Math.hypot(h.position.x + h.face.x * 1.4 - p.x, h.position.z + h.face.z * 1.4 - p.z) < 4.0; });
    walk.door = door ?? null;
    const [a, b] = T() ? [9, 22] : [19, 14];
    const far = Math.hypot(p.x / a, p.z / b);
    walk.goal = far > 1 ? V(p.x / far, 0, p.z / far) : p;
  }
  if (glass.isFree && (event.pointerType === "mouse" || pointer.isDown)) aimGlass(event.clientX, event.clientY, event.pointerType === "touch");
}
const keys = new Set();
addEventListener("keydown", (event) => {
  if (document.querySelector("dialog[open]")) return;
  if (event.key.startsWith("Arrow")) {
    keys.add(event.key);
    event.preventDefault();
  }
  if (state.isReady && (event.key === " " || event.key === "Enter") && !event.repeat && document.activeElement?.id !== "together-sound") {
    event.preventDefault();
    press.isHeld = true;
    touchSeal();
  }
  if (glass.isFree && event.key === "Enter" && document.activeElement === canvas) void pick(glass.over);
});
addEventListener("keyup", (event) => {
  keys.delete(event.key);
  if (event.key === " " || event.key === "Enter") press.isHeld = false;
});
function moveByKeys(dt) {
  if (!keys.size) return;
  const x = (keys.has("ArrowRight") ? 1 : 0) - (keys.has("ArrowLeft") ? 1 : 0);
  const z = (keys.has("ArrowDown") ? 1 : 0) - (keys.has("ArrowUp") ? 1 : 0);
  film.touched();
  if (walk.isFree && walk.pause === 0) {
    const at = ida.group.position;
    walk.door = nearest(at, ERRANDS.filter((name) => !walk.done.has(name) && field.houses[name].step.distanceTo(at) < 3));
    if (!walk.door) walk.goal = V(at.x + x * 2.4, 0, at.z + z * 2.4);
  }
  if (glass.isFree) glass.goal.add(V(x * dt * 3, 0, z * dt * 3));
}
/** The buttons for hands without eyes lie where the things are. */
function placeButtons() {
  for (const { button, key } of doors) {
    if (button.hidden) continue;
    const p = key === "seal" ? onScreen(desk, 0, 0.1, 0.24) : typeof key === "number" ? onScreen(desk, slipPlace(key).x, 0, slipPlace(key).z) : onScreen(field, field.houses[key].step.x, 1, field.houses[key].step.z);
    button.style.left = `${p.x}px`;
    button.style.top = `${p.y}px`;
  }
}

// --------------------------------------------------------------------------------------------------------- the clock
let clock = 0;
function step(dt) {
  time.value += dt;
  moveByKeys(dt);
  if (stage === field || next === field) {
    moveIda(dt);
    moveRoom();
    field.live(dt);
    if (ida.group.visible && walk.isFree) {
      const p = ida.lantern.position(V(0, 0, 0));
      field.light(0, [p.x, p.y, p.z], [0.75, 0.40, 0.14]);
      // The camera goes with her, a little.
      const w = wide();
      const [px, pz] = T() ? [0.12, 0.10] : [0.16, 0.12];
      const e = 1 - Math.exp(-dt * 0.8);
      over.now.at.lerp(V(w.at.x + ida.group.position.x * px, w.at.y, w.at.z + ida.group.position.z * pz), e);
      over.now.to.lerp(V(w.to.x + ida.group.position.x * px, 0, w.to.z + ida.group.position.z * pz), e);
      over.now.focus = over.now.at.distanceTo(ida.group.position);
    } else field.light(0, [0, -500, 0], [0, 0, 0]);
    field.houses.office.openLight = field.houses.office.hinge.rotation.z;
  }
  if (stage === desk) {
    meet(dt);
    movePress(dt);
    moveGlass(dt);
    // Whoever only watches sees the glass go from slip to slip, and one being held against the light.
    if (glass.isFree && lifted < 0 && film.idle > 6) {
      glass.auto += dt;
      const i = [5, 2, 7, 9, 0, 10][Math.floor(glass.auto / 1.9) % 6];
      const p = slipPlace(i);
      if (Math.floor(glass.auto / 1.9) % 7 === 6) glass.goal.set(desk.book.position.x + 0.7, 0.45, desk.book.position.z);
      else glass.goal.set(p.x * 0.93, 0.45, p.z * 0.93 + 0.1);
      if (glass.auto > [8.6, 16][state.picks]) void pick(glass.over >= 0 && !picked.has(glass.over) ? glass.over : [5, 10][state.picks]);
    }
    if (glass.isFree || state.act === "back") {
      clock += dt;
      if (clock > 1) (clock -= 1), tone.tick((state.ticks = (state.ticks ?? 0) + 1));
    }
    desk.live(dt);
  }
  over.step(dt);
  near.step(dt);
  placeButtons();
}
function draw(dt) {
  show(stage, next, blend, dt);
}
function resize(size) {
  const wasTall = field.isTall;
  fit(size);
  const isTall = size.W < size.H * 0.95;
  if (wasTall !== isTall) {
    field.settle(isTall);
    desk.lampIsSeen(!isTall);
    if (typeof state === "object" && state.act === "walk" && over) over.set(wide());
  }
}

globalThis.film = Object.assign(film, {
  state, hits: 0, book, desk, field, walk, press, slipPlace, over, near,
  effort, isPlain,
  touch: () => touchSeal(),
  blank: () => writeEnvelope(envelopes[0], ""),
  bag: () => bag, isReal: () => bag.size === COUNT && bag.slips.every(mint.isMine),
  jump(act) { state.act = act; walk.isFree = false; skip(); print.dark.value = 0; void play(act); },
  door: (name) => { const { step: s } = field.houses[name]; return onScreen(field, s.x, 0.5, s.z); },
  slip: (i) => { const p = slipPlace(i); return onScreen(desk, p.x, 0, p.z); },
  wax: () => onScreen(desk, 0, 0.1, 0.24),
  now: () => ({ ...state, hits: globalThis.film.hits, phase: press.phase, wax: press.target !== null, lifted, isFree: glass.isFree, visits: walk.done.size, slips: bag.size, isOver: Boolean(words.isOver) }),
});

// ------------------------------------------------------------------------------------------------------- the beginning
await fonts;
writeAll();
{
  // Everything is shown to the card once, behind the dark, so that nothing stutters later.
  fit({ W: innerWidth, H: innerHeight, ratio: Math.min(devicePixelRatio || 1, 2) });
  field.settle(innerWidth < innerHeight * 0.95);
  desk.lampIsSeen(!field.isTall);
  over.set(wide());
  over.step(0);
  const { home } = field.houses;
  place(ida, home.step.x, home.step.z, home.rotation.y);
  await field.translate("compileAsync");
}
film.start();
ida.group.visible = true;
wind.set({ loud: 0.05 }, 2);
sound.mood("night", { loud: 0.3, open: 480 });
await opening(film, { to: () => { const { pane } = field.houses.home; const p = onScreen(field, pane.x, pane.y, pane.z); return { x: p.x, y: p.y, size: 40 }; } });
if (state.act === "opening") void play("walk");
