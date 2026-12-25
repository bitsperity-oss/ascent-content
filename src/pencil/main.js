// Nobody Can Make This. A pencil on paper, and the whole world that is in it.
import * as THREE from "three";
import { clamp, createFilm, isCalm, mix, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { opening } from "../../shared/together/star.js";
import { createWords } from "../../shared/together/words.js";
import { ask, coarse, expect, hire, isMade, muster } from "./crew.js";
import { makeCrowd } from "./crowd.js";
import { market } from "./economy.js";
import { TRAIL } from "./graph.js";
import { clean, rub, settle, sketch } from "./graphite.js";
import { music, sound } from "./music.js";
import { isRipe, language, nodes, open, parts, rename, state, stepNodes, tug, under } from "./nodes.js";
import { page } from "./paper.js";
import { printOn } from "./pencil.js";
import { LIES, along, glint, pencil, stepPencil } from "./rig.js";
import { GLOBE, aim, canvas, draw, fine, fit, isSmall, lens, onPaper, onScreen, renderer, view, world } from "./stage.js";
import { SPOKEN } from "./words.js";

// ---- the camera: it goes where the goal is, with some weight ----
const goal = { x: 0.2, y: 0, z: 0.4, far: 36, down: 0.86, round: 0, open: 0.05 };
const cam = { speed: 2 };
const slow = { ...goal };
const high = Math.tan((view.wide * Math.PI) / 360);
/** How far away the camera has to stand to see so much to the sides and in depth. */
const farFor = (halfWide, halfDeep, down = goal.down) => Math.max(halfWide / (high * Math.min(2, film.W / film.H)), (halfDeep * Math.sin(down) + 1.2) / (high * 0.80)) * 1.08;
/** On a phone it lies across the paper. */
const lies = () => (film.isTall ? 0.98 : 0.17);
const nearPen = () => (film.isTall ? farFor(6.1, 8.4) : farFor(9.4, 4));
const look = (next, speed = cam.speed) => (Object.assign(goal, next), (cam.speed = speed));
function stepCamera(dt) {
  // Two followers in a row, so that it starts as softly as it stops.
  const k = 1 - Math.exp(-dt * cam.speed * 2);
  for (const name of ["x", "y", "z", "down", "round", "open"]) {
    slow[name] += (goal[name] - slow[name]) * k;
    view[name] += (slow[name] - view[name]) * k;
  }
  slow.far = Math.exp(Math.log(slow.far) + (Math.log(goal.far) - Math.log(slow.far)) * k);
  view.far = Math.exp(Math.log(view.far) + (Math.log(slow.far) - Math.log(view.far)) * k);
}
const place = (next) => (Object.assign(goal, next), Object.assign(slow, goal), Object.assign(view, goal));
/** For somebody who asked for less motion: a cut through bright paper instead of a flight. */
async function cut(next) {
  await film.during(0.5, (k) => (lens.pale.value = smooth(k)));
  place(next);
  await film.during(0.6, (k) => (lens.pale.value = 1 - smooth(k)));
}

// ---- the state of the film ----
let act = "start";
let last; // the one that came apart last
let pulls = 0;
let chairTurn = 0.5;
let chairSpin = 0;
let chairSize = 0;
let held;
let wantsPencil = false;
let trade;
let squeeze = 0;
let peek = 0;
let isByHand = false;
const chair = { model: "chair", hue: "#ffffff" };
expect([...nodes.filter(({ depth }) => depth > 1), chair]);
nodes.forEach((one) => one.depth > 1 && (one.set = hire(one, one.seed)));
const setChair = hire(chair, 0.31);

// How much this machine can draw. On a screen with single pixels a fast one draws finer than the screen, which looks like a photograph.
const TIERS = [{ boost: 1.4, k: 1 }, { boost: 1, k: 0.7 }, { boost: 1, k: 0.36 }, { boost: 0.75, k: 0.3 }, { boost: 0.55, k: 0.3 }];
const graphics = (() => {
  const gl = renderer.getContext();
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  return info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
})();
let shape;
let tier = /swiftshader|llvmpipe/i.test(graphics) ? 3 : /intel|mali|adreno|powervr/i.test(graphics) || isSmall ? 2 : 0;
let isFixed = false;
let [drawn, took, before] = [0, 0, 0];
const size = () => fit(shape, devicePixelRatio >= 1.5 && TIERS[tier].boost > 1 ? 1 : TIERS[tier].boost);
function setTier(to) {
  tier = to;
  fine(TIERS[tier].k);
  if (shape) size();
}
function measure() {
  const now = performance.now();
  if (now - before < 1500 && document.visibilityState === "visible") (took += now - before), drawn++;
  before = now;
  if (isFixed || (drawn < 45 && took < 2500) || drawn < 5) return;
  if (took / drawn > 20 && tier < TIERS.length - 1) setTier(tier + 1);
  drawn = took = 0;
}
setTier(tier);

/** Who is outside the picture is not drawn. While all of them fly nobody can say. */
function sees(x, z) {
  if (world.gather.value > 0 || world.curl.value > 0) return true;
  const at = onScreen(x, 1.5, z);
  const more = at.unit * 5;
  return at.deep > 0 && at.x > -more && at.x < film.W + more && at.y > -more && at.y < film.H + more;
}
const film = createFilm({
  step(dt, time) {
    world.time.value = time;
    stepCamera(dt);
    stepNodes(dt);
    stepPencil(time);
    chairTurn += chairSpin * dt;
    chairSpin *= Math.exp(-dt * 0.75);
    setChair(0, 0, 0, chairTurn, chairSize * 0.95);
    trade?.step(dt, news);
    stepHand(dt);
    stepLead(dt);
    aim();
coarse(view.far > (tier > 1 ? 70 : 110) || (world.gather.value > 0.05 && (tier > 0 || view.far > 60)));
    muster(sees);
    if ((tick = (tick + 1) % 12) === 0) names();
  },
  draw(dt) {
    settle();
    measure();
    draw(dt);
  },
  resize: (next) => ((shape = next), size()),
});
let tick = 0;
const words = createWords(film, sound, SPOKEN, (name) => {
  language(name);
  if (act !== "start") names();
});
const label = (one) => one[words.language];

// ---- the hand ----
const hand = { x: 0, y: 0, isDown: false, from: { x: 0, y: 0 }, moved: 0, kind: undefined };
const fingers = new Map();
let pinch;
const REACH = 96;
const isPlay = () => act === "pencil" || act === "world";

canvas.addEventListener("pointerdown", (event) => {
  fingers.set(event.pointerId, event);
  canvas.setPointerCapture(event.pointerId);
  if (fingers.size === 2) {
    letGo();
    const [a, b] = [...fingers.values()];
    pinch = { long: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), far: goal.far };
    return;
  }
  Object.assign(hand, { x: event.clientX, y: event.clientY, isDown: true, moved: 0, from: { x: event.clientX, y: event.clientY }, at: film.time, press: event.pressure || 0.5 });
  if (act === "pencil") {
    if (nearPencil(hand.x, hand.y)) grabPencil();
  } else if (act === "world") {
    const one = under(hand.x, hand.y);
    if (one) grab(one);
    else hand.kind = "paper";
  } else if (act === "chair") {
    const at = onScreen(0, 1.6, 0);
    if (Math.hypot(at.x - hand.x, at.y - hand.y) < 40 + at.unit * 1.6) turnChair();
  } else if (act === "mine") {
    const one = under(hand.x, hand.y, ({ id }) => id === "graphite", 60);
    if (one) closeMine();
  } else if (act === "globe") {
    hand.kind = "globe";
    music.touch(hand.x);
  } else if (act === "draw") startLine();
});
canvas.addEventListener("pointermove", (event) => {
  if (fingers.has(event.pointerId)) fingers.set(event.pointerId, event);
  if (pinch && fingers.size === 2) {
    const [a, b] = [...fingers.values()];
    goal.far = clamp((pinch.far * pinch.long) / Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), 22, 90);
    return;
  }
  const [dx, dy] = [event.clientX - hand.x, event.clientY - hand.y];
  hand.x = event.clientX;
  hand.y = event.clientY;
  hand.isMouse = event.pointerType === "mouse";
  if (event.pointerType === "pen") hand.press = event.pressure;
  if (!hand.isDown) return;
  hand.moved += Math.hypot(dx, dy);
  if (hand.kind === "paper" && act === "world") {
    const [a, b] = [onPaper(hand.x - dx, hand.y - dy), onPaper(hand.x, hand.y)];
    goal.x = slow.x = view.x = clamp(view.x + a.x - b.x, -170, 170);
    goal.z = slow.z = view.z = clamp(view.z + a.z - b.z, -170, 170);
  }
});
const up = (event) => {
  fingers.delete(event.pointerId);
  if (fingers.size < 2) pinch = undefined;
  if (!hand.isDown || fingers.size > 0) return;
  const isTap = hand.moved < 9;
  if (held === pencil) {
    if (isTap) wantsPencil = true;
    else if (pencil.pull < 1) music.notch(0, hand.x);
  } else if (held) {
    if (isTap) isRipe(held) ? void pullApart(held) : greet(held);
  }
  letGo();
};
canvas.addEventListener("pointerup", up);
canvas.addEventListener("pointercancel", up);
canvas.addEventListener("wheel", (event) => {
  event.preventDefault();
  if (act === "world") goal.far = clamp(goal.far * Math.exp(event.deltaY * 0.0012), 22, 90);
}, { passive: false });

function letGo() {
  if (held && held !== pencil) {
    held.isHeld = false;
    held.pulled = 0;
  }
  held = undefined;
  hand.isDown = false;
  hand.kind = undefined;
  hand.line = undefined;
  music.strain(0, hand.x);
  canvas.classList.remove("holds");
}
function nearPencil(x, y) {
  const [a, b] = [along(-8), along(8)];
  const [dx, dy] = [b.x - a.x, b.y - a.y];
  const t = clamp(((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy));
  return Math.hypot(a.x + dx * t - x, a.y + dy * t - y) < Math.max(38, a.unit * 0.9);
}
function grabPencil() {
  held = pencil;
  hand.kind = "pull";
  hand.start = pencil.pull;
  music.touch(hand.x);
  canvas.classList.add("holds");
}
function grab(one) {
  held = one;
  one.isHeld = true;
  hand.kind = "pull";
  hand.from = { x: hand.x, y: hand.y };
  hand.at = film.time;
  music.touch(hand.x);
  canvas.classList.add("holds");
}
function greet(one) {
  one.hot = 0.8;
  one.v += one.isPerson ? 1.2 : 0.7;
  music.hello(hand.x);
}
/** What the hand does with what it holds, in every step. */
function stepHand(dt) {
  for (const one of nodes) one.isOver = false;
  if (act === "world" && !hand.isDown && hand.isMouse && film.idle < 4) {
    const one = under(hand.x, hand.y);
    if (one) one.isOver = true;
    canvas.style.cursor = one ? "grab" : "";
  }
  if (held === pencil && act === "pencil") {
    const far = Math.hypot(hand.x - hand.from.x, hand.y - hand.from.y);
    const k = Math.min(1.02, hand.start + (far / (REACH * 1.9)) ** 0.85);
    const before = Math.floor(pencil.pull * 5);
    pencil.pull += (k - pencil.pull) * (1 - Math.exp(-dt * 22));
    const now = Math.floor(pencil.pull * 5);
    if (now !== before) music.notch(now, hand.x);
    if (now > 1) words.hush();
    music.strain(clamp(pencil.pull) * 0.8, hand.x);
    if (pencil.pull > 0.985) wantsPencil = true;
  } else if (act === "pencil" && !wantsPencil) {
    peek = Math.max(0, peek - dt * 1.7);
    if (peek > 0) return void (pencil.pull = Math.max(pencil.pull, 0) + (0.17 * Math.sin((1 - peek) * Math.PI) - pencil.pull) * Math.min(1, dt * 20));
    // Let go too early: it slides together again, click, click, click.
    const before = Math.floor(pencil.pull * 5);
    pencil.pull = Math.max(0, pencil.pull - dt * (0.6 + pencil.pull * 3.4));
    if (Math.floor(pencil.pull * 5) !== before) music.notch(before - 1, along(0).x);
  } else if (held && act === "world") {
    const [a, b] = [onPaper(hand.from.x, hand.from.y), onPaper(hand.x, hand.y)];
    const [dx, dz] = [b.x - a.x, b.z - a.z];
    const far = Math.hypot(hand.x - hand.from.x, hand.y - hand.from.y);
    const k = clamp(far / REACH);
    const give = 0.42 / (1 + k * 0.8);
    tug(held, isRipe(held) ? k : k * 0.3, dx * give, dz * give);
    if (isRipe(held)) music.strain(k, hand.x);
    if (k >= 1 && isRipe(held)) {
      const one = held;
      one.pulled = 0;
      one.isHeld = false;
      held = undefined;
      music.strain(0, hand.x);
      comeApart(one, hand.x);
      hand.kind = "next";
      hand.at = film.time;
    }
  } else if (hand.kind === "next" && hand.isDown && film.time - hand.at > 0.45) {
    // The finger is still down: it takes the next one along the way, and can go on pulling.
    const one = under(hand.x, hand.y, isRipe, 110);
    if (one) grab(one);
  }
}

// ---- coming apart ----
/** So that one and all its children can be seen, with the one before it at the edge. */
function frame(one) {
  const all = [one, ...one.children];
  const down = film.isTall ? 0.86 : 0.74;
  let best;
  // The camera walks around to where all of them fit best. On a phone it may walk far.
  const most = film.isTall ? 1.5 : 0.36;
  for (let round = -most; round <= most + 0.001; round += most / 9) {
    const [c, s] = [Math.cos(round), Math.sin(round)];
    const across = all.map(({ x, z }) => x * c - z * s);
    const deep = all.map(({ x, z }) => x * s + z * c);
    const [l, r, t, b] = [Math.min(...across), Math.max(...across), Math.min(...deep), Math.max(...deep)];
    const far = farFor((r - l) / 2 + 3.2, (b - t) / 2 + 2.8, down);
    const cost = far * (1 + 0.16 * Math.abs(round - view.round) + 0.05 * Math.abs(round));
    if (best && cost >= best.cost) continue;
    const [u, v] = [(l + r) / 2, (t + b) / 2 + 1.2];
    best = { cost, look: { x: u * c + v * s, y: 0, z: v * c - u * s, down, round, far: clamp(far, 25, film.isTall ? 120 : 84), open: far > 60 ? 0.035 : 0.05 } };
  }
  return best.look;
}
function comeApart(one, x) {
  if (!open(one)) return;
  pulls++;
  last = one;
  music.apart(one.children.length, x, one.children.some(({ isPerson }) => isPerson));
  look(frame(one), 1.7);
}
/** The film, or a tap, does the pulling. */
async function pullApart(one) {
  if (one.isOpen || one.isBusy) return;
  one.isBusy = true;
  const from = one.parent ?? { x: 0, z: 0 };
  const long = Math.hypot(one.x - from.x, one.z - from.z) || 1;
  one.isHeld = true;
  const at = () => onScreen(one.px, one.up, one.pz).x;
  await film.during(isCalm ? 0.25 : 0.62, (k) => {
    const e = k * k * (3 - 2 * k);
    tug(one, e, ((one.x - from.x) / long) * e * 1.5, ((one.z - from.z) / long) * e * 1.5);
    music.strain(e, at());
  });
  one.pulled = 0;
  one.isHeld = false;
  music.strain(0, 0);
  comeApart(one, at());
}
/** Where the film goes by itself: on the way that leads to the soup, or on from where the hand was last. */
function next() {
  const isTrail = (one) => { for (let up = one; up; up = up.parent) if (TRAIL[up.depth - 1] !== up.id) return false; return true; };
  if (!last) return parts.find(({ id }) => id === "wood");
  const open = last.children.filter(isRipe);
  return open.find(isTrail) ?? open.find(({ isPerson }) => isPerson) ?? open[0] ?? nodes.filter(isRipe).sort((a, b) => Math.hypot(a.x - view.x, a.z - view.z) - Math.hypot(b.x - view.x, b.z - view.z))[0];
}

// ---- names for the keyboard and for ears ----
const hands = document.querySelector("#hands");
const buttons = new Map();
function names() {
  const wanted = new Map();
  const mid = (x, y) => ({ x, y });
  if (act === "pencil") wanted.set("pencil", [`${words.of("apart")}: ${words.of("pencil")}`, along(0), () => (wantsPencil = true)]);
  if (act === "world") for (const one of nodes) {
    if (one.p < 0.7 || !isRipe(one)) continue;
    const at = onScreen(one.px, one.up + 1, one.pz);
    if (at.x > 20 && at.x < film.W - 20 && at.y > 20 && at.y < film.H - 20) wanted.set(one.i, [`${words.of("apart")}: ${label(one)}`, at, () => pullApart(one)]);
  }
  if (act === "chair") wanted.set("chair", [words.of("chair"), onScreen(0, 1.5, 0), turnChair]);
  if (act === "mine" && !trade) wanted.set("mine", [words.of("mine"), onScreen(mine.px, 1.2, mine.pz), closeMine]);
  if (act === "globe") wanted.set("globe", [words.of("gather"), mid(film.W / 2, film.H / 2), () => (squeeze = 1)]);
  if (act === "draw") wanted.set("line", [words.of("line"), mid(film.W / 2, film.H / 2), () => (lead.wants = true)]);
  for (const [key, button] of buttons) if (!wanted.has(key)) (button.remove(), buttons.delete(key));
  for (const [key, [text, at, click]] of wanted) {
    let button = buttons.get(key);
    if (!button) {
      button = Object.assign(document.createElement("button"), { type: "button" });
      buttons.set(key, button);
      hands.append(button);
    }
    if (button.textContent !== text) button.textContent = text;
    button.onclick = click;
    button.style.transform = `translate(${at.x}px, ${at.y}px)`;
  }
}

// ---- the acts ----
const mine = nodes.find(({ id }) => id === "graphite");
const crowdStands = makeCrowd(nodes, ask);
let areThere = false;
crowdStands.then(() => (areThere = true));

async function pencilAct() {
  act = "pencil";
  names();
  look({ x: 0.2, z: film.isTall ? 0.2 : 1.1, far: nearPen() }, 0.7);
  sound.mood("open", { loud: 0.28, open: 520, seconds: 3 });
  music.quietRoom();
  void film.wait(0.7).then(() => act === "pencil" && words.say("make"));
  // It opens a crack by itself and closes again, as if it had something to show.
  let peeks = 0;
  void film.during(60, () => {
    if (act !== "pencil" || wantsPencil || held) return;
    if (film.idle > 2.6 + peeks * 2.4 && peeks < 2) (peeks++, (peek = 1), music.notch(0, along(0).x));
  });
  await film.until(() => wantsPencil || (film.idle > 7.5 && film.time > 9));
  isByHand = wantsPencil;
  wantsPencil = true;
  words.hush();
  // The rest of the way it goes by itself.
  while (pencil.pull < 0.98) await film.during(0.016, () => {
    const before = Math.floor(pencil.pull * 5);
    pencil.pull = Math.min(1, pencil.pull + (isCalm ? 0.04 : 0.02) * (0.6 + pencil.pull));
    if (Math.floor(pencil.pull * 5) !== before) music.notch(before + 1, along(0).x);
    music.strain(pencil.pull * 0.8, 0);
  });
  words.hush();
  letGo();
  await film.until(() => parts.every(({ children }) => children.every(isMade)), 9);
  act = "world";
  pencil.isApart = true;
  parts.forEach((one, i) => Object.assign(one, { goal: 1, v: 1.5, wait: i * 0.06 }));
  music.apart(5, film.W / 2, true);
  sound.note("bell", 50, { loud: 0.12, wet: 0.9 });
  sound.mood("warm", { loud: 0.34, open: 700, seconds: 2 });
  look({ x: 0, y: 0, z: 2.2, far: farFor(film.isTall ? 21 : 24, 16.5, 0.95), down: 0.95, open: 0.035 }, 1.6);
}

async function worldAct() {
  const started = film.time;
  let own = 0;
  let wait = isByHand ? 5.5 : 3.6;
  let isSaid = false;
  film.idle = Math.min(film.idle, 0.5);
  while (act === "world") {
    await film.until(() => film.idle > wait && !hand.isDown, 0.6);
    if (film.idle > 1.2 && film.idle < 1.9 && wait > 1 && !hand.isDown) {
      const one = next();
      if (one && one.hot === 0) (one.hot = 0.6), (one.v += 0.8);
    }
    if (!isSaid && pulls > 0 && last.children.some(({ isPerson, p }) => isPerson && p > 0.9)) {
      isSaid = true;
      if (pulls > 1) void words.say("somebody", { seconds: 3 });
      else isSaid = false;
    }
    if (film.idle > wait && !hand.isDown) {
      const one = next();
      if (own >= 8 || !one) break;
      const idle = film.idle;
      await pullApart(one);
      own++;
      await film.wait(Math.max(0.9, 2.9 - own * 0.28));
      // Nobody touched it: the film stays in the lead and gets faster.
      wait = film.idle > idle ? 0.1 : 4.5;
    } else if (film.idle < 1) wait = 4.5;
    if (pulls >= 24 && !hand.isDown && film.idle > 1.2) break;
    if (film.time - started > 100 && film.idle > 1.5) break;
  }
}

async function growAct() {
  act = "grow";
  letGo();
  names();
  void words.say("on", { seconds: 3.4 });
  sound.mood("lift", { loud: 0.4, open: 900, seconds: 2 });
  await film.until(() => nodes.every((one) => one.depth === 1 || isMade(one)) && areThere, 14);
  const [cx, cz] = [last?.x ?? 0, last?.z ?? 0];
  const rest = nodes.filter((one) => !one.isOpen && one.children.length);
  const all = rest.length;
  const far = farFor(film.isTall ? 78 : 150, 128, 0.82);
  if (isCalm) void cut({ x: 0, y: 0, z: 4, far, down: 0.82, round: 0, open: 0.012 });
  else look({ x: cx * 0.6, y: 0, z: cz * 0.6, far: 74, down: 0.72, round: goal.round, open: 0.035 }, 0.55);
  let done = 0;
  await film.during(10, (k, t) => {
    // One, two, four, eight.
    const wanted = Math.floor(all * ((2 ** (k * 7) - 1) / 127));
    while (done < wanted) {
      const one = rest.filter(({ isOpen, p }) => !isOpen && p > 0.3).sort((a, b) => Math.hypot(a.x - cx, a.z - cz) - Math.hypot(b.x - cx, b.z - cz))[0];
      if (!one) break;
      open(one);
      done++;
      if (done < 40 || done % 3 === 0) music.many(done, all);
    }
    // The camera falls back just as fast as the world grows.
    if (!isCalm && t > 1.2) {
      const [l, r, u, d] = nodes.reduce((b, { p, x, z }) => (p > 0.4 ? [Math.min(b[0], x), Math.max(b[1], x), Math.min(b[2], z), Math.max(b[3], z)] : b), [0, 0, 0, 0]);
      const fits = clamp(farFor(((r - l) / 2) * (film.isTall ? 0.6 : 0.78), ((d - u) / 2) * 0.78, 0.82), 70, far);
      const near_ = smooth((t - 1.2) / 6);
      look({ x: mix(cx, (l + r) / 2, near_), y: 0, z: mix(cz, (u + d) / 2 + 3, near_), far: fits, down: 0.82, round: 0, open: mix(0.035, 0.012, near_) }, 0.9);
    }
  });
  for (let i = 0; i < 12; i++) rest.forEach((one) => one.p > 0.2 && open(one));
  chairSize = 1;
  look({ x: 0, y: 0, z: 4, far, down: 0.82, round: 0, open: 0.012 }, 0.6);
  await film.during(3.4, (k) => (world.front.value = mix(60, 330, k * k)));
  for (const one of rest) open(one);
}

function turnChair() {
  chairSpin += 5.5 * (chairSpin < 0 ? -1 : 1);
  music.chair();
}
async function chairAct() {
  await words.say("boss", { seconds: 3.2 });
  act = "chair";
  sound.mood("alone", { loud: 0.3, open: 380, seconds: 2.5 });
  const close = { x: 0, y: 1.25, z: 0, far: farFor(film.isTall ? 3.1 : 5.2, 4.6, 0.42), down: film.isTall ? 0.56 : 0.42, round: -0.16, open: 0.05 };
  if (isCalm) await cut(close);
  else look(close, 0.62);
  state.names = 0;
  film.idle = 0;
  await film.wait(isCalm ? 1 : 4.4);
  names();
  sound.hush(1.2);
  const before = chairSpin;
  if (before === 0) turnChair();
  await film.wait(4.6);
  await film.until(() => film.idle > 1.5, 8);
}

function closeMine() {
  if (trade || act !== "mine") return;
  trade = market(nodes);
  trade.close(mine.i, 0.15);
  rename(mine, words.of("closed"));
  Object.assign(mine, { isRenamed: true, isCut: true, size: mine.size * 0.86 });
  music.closed();
  mine.hot = 0;
  mine.v -= 5;
  words.hush();
}
let newsCount = 0;
const done = new Set();
const small = () => words.of("small");
function news(one) {
  if (one === mine) return;
  Object.assign(one, { hot: 1.15, cools: 0.32 });
  one.v += 0.9;
  if (one !== mine && small()[one.id] && !done.has(one.id)) done.add(one.id), rename(one, small()[one.id]), (one.isRenamed = true);
  if (newsCount++ < 40 || newsCount % 5 === 0) music.news(newsCount);
}
async function mineAct() {
  const view_ = { x: mine.x, y: 0, z: mine.z + 1.2, far: farFor(11, 9, 0.7), down: 0.7, round: 0.05, open: 0.045 };
  if (isCalm) await cut(view_);
  else look(view_, 0.8);
  state.names = 1;
  sound.mood("open", { loud: 0.34, open: 620, seconds: 2 });
  await film.wait(isCalm ? 0.6 : 2.6);
  act = "mine";
  names();
  film.idle = 0;
  void words.say("close", { seconds: 5.5 });
  const beat = film.time;
  while (!trade) {
    await film.until(() => trade || film.idle > 6.5, 1.2);
    if (!trade) mine.hot = Math.max(mine.hot, 0.45);
    if (film.idle > 6.5 || film.time - beat > 25) closeMine();
  }
  names();
  sound.mood("tense", { loud: 0.36, open: 520, seconds: 1.2 });
  await film.wait(1.2);
  const wide = { x: mine.x, y: 0, z: mine.z + 2, far: film.isTall ? 74 : 60, down: 0.7, round: 0, open: 0.04 };
  if (isCalm) await cut(wide);
  else look(wide, 0.55);
  await film.wait(5.6);
  trade.pace = 50;
  if (!isCalm) look({ x: 0, y: 0, z: 4, far: farFor(film.isTall ? 60 : 110, 90, 0.8), down: 0.8, round: 0, open: 0.015 }, 0.4);
  world.front.value = Math.max(world.front.value, 330);
  await film.until(() => trade.told > 260, 3.5);
  void film.during(5, (k) => (world.ripple.value = k < 1 ? 90 + 400 * k : 0));
  await film.until(() => trade.healed > 0.84, 6);
  sound.mood("home", { loud: 0.42, open: 900, seconds: 2 });
  sound.note("piano", 62, { loud: 0.16, wet: 0.8 });
  sound.note("piano", 69, { loud: 0.12, late: 0.3, wet: 0.8 });
  await words.say("nobody", { seconds: 3.4 });
}

async function globeAct() {
  act = "rise";
  sound.mood("hope", { loud: 0.5, open: 1100, seconds: 4 });
  const there = overGlobe();
  const { far } = there;
  let note = 0;
  if (isCalm) {
    await film.during(0.5, (k) => (lens.pale.value = smooth(k)));
    world.front.value = 1500;
    world.curl.value = 1;
    place(there);
    await film.during(0.8, (k) => (lens.pale.value = 1 - smooth(k)));
    await film.wait(2);
  } else {
    const from = { ...view };
    await film.during(13, (k) => {
      const e = smoother(k);
      const far_ = Math.exp(mix(Math.log(from.far), Math.log(far), e));
      const curl = smoother((k - 0.3) / 0.62);
      world.curl.value = curl;
      world.front.value = Math.max(330, mix(330, 1500, smooth(k * 1.15) ** 2.2));
      place({ x: mix(from.x, 0, e), z: mix(from.z, 0, e), y: mix(0, there.y, smoother((k - 0.35) / 0.6)), far: far_, down: mix(from.down, there.down, e), round: mix(from.round, there.round, e), open: mix(from.open, 0, smooth(k * 3)) });
      while (note < k * 54) music.many(note++ * 5, 270);
    });
  }
  act = "globe";
  names();
  film.idle = 0;
  sound.mood("home", { loud: 0.55, open: 1500, seconds: 2 });
  await words.say("met", { seconds: 3.6 });
  void words.say("back", { seconds: 9 });
  const turned = film.time;
  const turning = film.during(60, () => {
    // News runs through the threads all the time: that is how it breathes.
    world.ripple.value = act === "globe" && !isCalm ? 30 + ((film.time - turned) * 430) % 1400 : 0;
    if (act !== "globe") return;
    if (!isCalm) goal.round += 0.0004;
    const isPulling = hand.isDown && hand.kind === "globe";
    const aimed = isPulling ? Math.min(1, 0.35 + (film.time - hand.at) * 0.9 + hand.moved / 260) : 0;
    squeeze += (Math.max(aimed, squeeze >= 1 ? 1 : 0) - squeeze) * 0.12;
    if (isPulling) music.strain(squeeze, hand.x);
    world.gather.value = squeeze * 0.055;
  });
  await film.until(() => squeeze > 0.93 || film.idle > 8.5);
  act = "fall";
  world.ripple.value = 0;
  void turning;
}

async function fallAct() {
  names();
  words.hush();
  music.strain(0, 0);
  letGo();
  sound.hush(0.4);
  const start = world.gather.value;
  // It holds its breath.
  await film.during(isCalm ? 0.8 : 1.9, (k) => (world.gather.value = mix(start, 0.04, outCubic(k)) + (isCalm ? 0 : 0.004 * Math.sin(k * 40) * k)));
  const from = { ...view };
  world.whirl.value = isCalm ? 0 : 1.5;
  pencil.at.set(0, 6.2, 0);
  pencil.pull = 0;
  Object.assign(pencil, { yaw: 0.5, pitch: 0.16, roll: 0 });
  const heart = world.heart.value;
  const axis = world.axis.value;
  const close = farFor(film.isTall ? 11 : 15.5, 8, 0.5);
  if (isCalm) {
    await film.during(0.5, (k) => (lens.pale.value = smooth(k)));
    world.curl.value = 0;
    world.gather.value = 1.2;
    pencil.home = 1;
    pencil.at.y = LIES;
    Object.assign(pencil, { yaw: lies(), pitch: 0 });
    place({ x: 0.2, y: 0, z: 0.6, far: nearPen(), down: 0.72, round: 0, open: 0.05 });
    nodes.forEach((one) => Object.assign(one, { goal: 0, p: 0, v: 0 }));
    await film.during(0.8, (k) => (lens.pale.value = 1 - smooth(k)));
    music.land();
  } else {
    let note = 0;
    let ticks = 0;
    await film.during(7.4, (k, t) => {
      const g = 0.04 + 0.96 * (k < 0.56 ? (k / 0.56) ** 1.3 * 0.68 : mix(0.68, 1, ((k - 0.56) / 0.44) ** 0.92));
      world.gather.value = g * 1.08;
      world.curl.value = 1 - smoother(k / 0.34);
      const e = smoother(clamp(k / 0.56));
      const wild = Math.sin(clamp(k / 0.9) * Math.PI);
      place({ x: 0, z: 0, y: mix(from.y, 5, smoother(k / 0.34)), far: Math.exp(mix(Math.log(from.far), Math.log(close), e)) * (1 - 0.24 * smoother((k - 0.5) / 0.5)), down: mix(from.down, 0.46, smooth(k * 1.3)), round: from.round + 1.15 * smoother(k) - from.round * smoother(k), open: 0.017 * smooth((k - 0.4) * 3) });
      lens.streak.value = 0.05 * wild ** 2 * smooth((0.56 - k) * 5);
      pencil.home = clamp((k - 0.24) / 0.28);
      if (Math.floor(pencil.home * 5) > ticks) music.notch(5 - ticks++, film.W / 2);
      pencil.roll = t * 1.3;
      pencil.at.y = 5.6 + Math.sin(t * 1.4) * 0.25;
      heart.copy(pencil.at);
      axis.set(Math.cos(pencil.yaw) * Math.cos(pencil.pitch), Math.sin(pencil.pitch), -Math.sin(pencil.yaw) * Math.cos(pencil.pitch));
      music.fall(k);
      while (note < k ** 1.7 * 130) music.fallNote(note++);
    });
    music.fall(1);
    lens.streak.value = 0;
    world.gather.value = 1.2;
    nodes.forEach((one) => Object.assign(one, { goal: 0, p: 0, v: 0 }));
    // One pencil hangs there. Then it is only a pencil, and it falls.
    lens.glow.value = 0.5;
    void film.during(1.4, (k) => (lens.glow.value = mix(0.5, 0.1, k)));
    await film.wait(0.9);
    const [high_, yaw, pitch, roll] = [pencil.at.y, pencil.yaw, pencil.pitch, pencil.roll];
    const flat = Math.round((roll + Math.PI) / (Math.PI * 2)) * Math.PI * 2 - Math.PI; // so that its name lies on top in the end
    look({ x: 0.2, y: 0, z: 0.6, far: nearPen(), down: 0.72, round: 0, open: 0.05 }, 1.3);
    await film.during(0.52, (k) => {
      pencil.at.y = mix(high_, LIES, k * k);
      pencil.yaw = mix(yaw, lies() + 0.07, k);
      pencil.pitch = mix(pitch, 0, k ** 3);
      pencil.roll = mix(roll, flat, k);
    });
    music.land();
    await film.during(0.24, (k) => (pencil.at.y = LIES + 0.42 * 4 * k * (1 - k)));
    music.roll(0);
    // Half a turn, edge over edge, and it lies still.
    for (let i = 0; i < 3; i++) {
      const [x, z] = [pencil.at.x, pencil.at.z];
      await film.during(0.24 + i * 0.12, (k) => {
        const e = i === 2 ? smooth(k) : k;
        pencil.roll = flat + (i + e) * (Math.PI / 3);
        pencil.at.x = x + 0.45 * Math.sin(lies()) * e;
        pencil.at.z = z + 0.45 * Math.cos(lies()) * e;
        pencil.at.y = LIES + 0.05 * Math.sin(e * Math.PI);
        pencil.yaw = lies() + 0.07 - 0.023 * (i + e);
      });
      music.roll(i + 1);
    }
  }
  chairSize = 0;
  nodes.forEach((one) => one.set?.(0, 0, 0, 0, 0));
  world.front.value = 0;
}

// ---- the pencil in the hand ----
const lead = { x: -3, z: 2, press: 0, wants: false, isMine: false, speed: 0, up: 1, drawn: 0, last: undefined };
const STANCE = { yaw: -0.62, pitch: 0.86 };
function startLine() {
  hand.kind = "draw";
  lead.isMine = true;
  const at = onPaper(hand.x, hand.y);
  lead.last = undefined;
  lead.x = at.x;
  lead.z = at.z;
  lead.up = 0;
}
/** Holds the pencil so that its tip is at the point where it draws. */
function stepLead(dt) {
  if (act !== "draw" && act !== "sketch") return;
  if (act === "draw") {
    const isDown = hand.isDown && hand.kind === "draw";
    if (isDown || (hand.isMouse && film.idle < 3)) {
      const at = onPaper(hand.x, hand.y);
      if (isDown) {
        const long = Math.hypot(at.x - lead.x, at.z - lead.z);
        lead.speed = mix(lead.speed, long / Math.max(dt, 0.004), 0.4);
        if (long > 0.015) {
          const quick = clamp(lead.speed / 60);
          const press = hand.press !== 0.5 ? 0.25 + hand.press : mix(1, 0.5, quick);
          rub(lead.x, lead.z, at.x, at.z, press, mix(0.12, 0.085, quick));
          lead.drawn += long;
        }
        music.scratch(lead.speed, 1);
        lead.up = 0;
      } else {
        lead.up += (0.55 - lead.up) * (1 - Math.exp(-dt * 10));
        music.scratch(0, 0);
      }
      lead.x = at.x;
      lead.z = at.z;
    } else {
      lead.up += (0.55 - lead.up) * (1 - Math.exp(-dt * 6));
      music.scratch(0, 0);
    }
  }
  const turned = clamp((lead.x - view.x) * 0.012, -0.14, 0.14);
  const k = 1 - Math.exp(-dt * 12);
  pencil.yaw += (STANCE.yaw + turned - pencil.yaw) * k * lead.grip;
  pencil.pitch += (STANCE.pitch - pencil.pitch) * k * lead.grip;
  const [c, s] = [Math.cos(pencil.pitch), Math.sin(pencil.pitch)];
  tip.set(lead.x + Math.cos(pencil.yaw) * c * 7.98, lead.up + s * 7.98, lead.z - Math.sin(pencil.yaw) * c * 7.98);
  pencil.at.lerp(tip, lead.grip >= 1 ? 1 : lead.grip * 0.25);
}
const tip = new THREE.Vector3();
lead.grip = 0;

/** Goes on only while nobody has jumped to another act, so that two hands never hold the same pencil. */
const onlyIn = (mine_) => (mine_ === run ? undefined : new Promise(() => {}));
/** The film draws: strokes one after the other, at the speed of a hand that has drawn this a hundred times. */
async function drawStrokes(strokes, speed) {
  const mine_ = run;
  for (const { points, press, wide } of strokes) {
    await onlyIn(mine_);
    const [x, z] = [lead.x, lead.z];
    const [nx, nz] = points[0];
    const hop = Math.hypot(nx - x, nz - z);
    await film.during(Math.min(0.32, 0.03 + hop / (speed * 5)), (k) => {
      const e = smooth(k);
      lead.x = mix(x, nx, e);
      lead.z = mix(z, nz, e);
      lead.up = Math.sin(e * Math.PI) * Math.min(0.5, hop * 0.14);
    });
    const lengths = points.slice(1).map(([a, b], i) => Math.hypot(a - points[i][0], b - points[i][1]));
    const long = lengths.reduce((sum, v) => sum + v, 0);
    let i = 0;
    let gone = 0;
    await film.during(long / speed, (k) => {
      if (mine_ !== run) return;
      const at = k * long;
      while (i < lengths.length) {
        const part = clamp((at - gone) / (lengths[i] || 1));
        const [px, pz] = [mix(points[i][0], points[i + 1][0], part), mix(points[i][1], points[i + 1][1], part)];
        rub(lead.x, lead.z, px, pz, press * (0.75 + 0.25 * Math.sin(clamp(k * 1.1) * Math.PI)), wide);
        [lead.x, lead.z] = [px, pz];
        if (part < 1) break;
        gone += lengths[i++];
      }
      lead.up = 0;
      music.scratch(speed * 0.6, press);
    });
  }
  music.scratch(0, 0);
}
async function drawAct() {
  const mine_ = run;
  act = "sketch";
  page.at.value.set(0, 1.4);
  page.shown.value = 1;
  const over = { x: 0, y: 0, z: film.isTall ? 2.6 : 1.9, far: farFor(film.isTall ? 9.4 : 13.2, 7.2, 1.16), down: 1.16, round: 0, open: 0.022 };
  look(over, 0.9);
  lead.x = -2.2;
  lead.z = 1.4;
  lead.up = 2.2;
  sound.mood("open", { loud: 0.36, open: 800, seconds: 2 });
  await film.during(1.7, (k) => {
    lead.grip = smooth(k) ** 2;
    lead.up = mix(2.2, 0.55, smooth(k));
  });
  await onlyIn(mine_);
  lead.grip = 1;
  act = "draw";
  names();
  canvas.classList.add("draws");
  film.idle = 0;
  void words.say("draw", { seconds: 4.2, at: "high" });
  const started = film.time;
  await film.until(() => (lead.drawn > 0 ? film.idle > 3.4 && !hand.isDown : film.idle > 6) || lead.wants || film.time - started > 90);
  await onlyIn(mine_);
  act = "sketch";
  names();
  canvas.classList.remove("draws");
  sound.mood("warm", { loud: 0.42, open: 900, seconds: 2 });
  const strokes = sketch();
  // The first line of the bridge goes on from where the hand stopped.
  if (lead.isMine) strokes.unshift({ points: [[lead.x, lead.z], [mix(lead.x, -9, 0.5), mix(lead.z, 0, 0.5) + 0.3], [-12.2, -0.3]], press: 0.3, wide: 0.07 });
  let bars = 0;
  const playing = film.during(9, (k) => { while (bars < k * 20) sound.note("pluck", [50, 57, 62, 66, 64, 57, 59, 66][bars++ % 8] + (bars > 12 ? 12 : 0), { loud: 0.12, wet: 0.6, pan: Math.sin(bars) * 0.4 }); });
  const quick = strokes.length > 60 ? 34 : 26;
  await drawStrokes(strokes.slice(0, 8), quick);
  await drawStrokes(strokes.slice(8), quick * 1.7);
  void playing;
  await onlyIn(mine_);
  // It is put down next to the drawing.
  const [at, yaw, pitch, roll] = [pencil.at.clone(), pencil.yaw, pencil.pitch, pencil.roll];
  act = "end";
  const flat = Math.round(roll / (Math.PI / 3)) * (Math.PI / 3);
  await film.during(1.5, (k) => {
    const e = smoother(k);
    pencil.at.set(mix(at.x, 1.2, e), mix(at.y, LIES, e) + Math.sin(e * Math.PI) * 1.4, mix(at.z, film.isTall ? 11.4 : 9.1, e));
    pencil.yaw = mix(yaw, 0.1, e);
    pencil.pitch = mix(pitch, 0, e);
    pencil.roll = mix(roll, flat, e);
  });
  music.roll(0);
  look({ x: 0, y: 0, z: film.isTall ? 4 : 3.4, far: farFor(film.isTall ? 9.4 : 13.2, 8.4, 1.2), down: 1.2, open: 0.02 }, 0.8);
  sound.mood("home", { loud: 0.46, open: 900, seconds: 2 });
  await film.wait(4.2);
}

/** Everything as it stands at the beginning of an act, for the tour and for the preview. */
const ACTS = { pencil: pencilAct, world: worldAct, grow: growAct, chair: chairAct, mine: mineAct, globe: globeAct, fall: fallAct, whole: wholeAct, draw: drawAct };
let run = 0;
async function play(from = "pencil") {
  const mine_ = ++run;
  const names_ = Object.keys(ACTS);
  for (const name of names_.slice(names_.indexOf(from))) {
    if (mine_ !== run) return;
    await ACTS[name]();
  }
  if (mine_ !== run) return;
  await words.end({ from: glint });
  act = "over";
}
function jump(to) {
  words.hush();
  const late = Object.keys(ACTS).indexOf(to);
  const isWide = late >= 3 && late <= 6;
  if (late >= 2 && late <= 6) {
    pencil.isApart = true;
    pencil.pull = 1;
    act = "world";
    const wanted = (one) => one.depth === 1 || isWide || TRAIL.includes(one.parent.id);
    for (const one of nodes) {
      Object.assign(one, { goal: wanted(one) ? 1 : 0, p: wanted(one) ? 0.98 : 0, v: 0 });
      if (one.depth > 1 && wanted(one)) one.parent.isOpen = true;
    }
    last = nodes.findLast(({ isOpen, id }) => isOpen && TRAIL.includes(id));
  }
  if (isWide) world.front.value = 330;
  if (isWide) chairSize = 1;
  if (isWide) place({ x: 0, y: 0, z: 4, far: farFor(film.isTall ? 78 : 150, 128, 0.82), down: 0.82, round: 0, open: 0.012 });
  if (to === "fall") {
    world.front.value = 1500;
    world.curl.value = 1;
    place(overGlobe());
  }
  if (late >= 7) place({ x: 0.2, y: 0, z: 0.6, far: nearPen(), down: 0.72, round: 0, open: 0.05 });
  if (to === "draw") {
    settle();
    clean();
    Object.assign(lead, { drawn: 0, isMine: false, wants: false });
  }
  void play(to);
}
const overGlobe = () => ({ x: 0, y: -GLOBE - (film.H < 500 ? 118 : 64), z: 0, far: (840 * 0.5) / (high * (film.W > film.H ? (film.H < 500 ? 0.66 : 0.77) : Math.min(0.86, (film.W / film.H) * 0.92))), down: 0.86, round: 0.12, open: 0 });
async function wholeAct() {
  act = "whole";
  await film.wait(0.7);
  sound.theme("pluck", { beat: 0.66, loud: 0.42 });
  sound.mood("home", { loud: 0.3, open: 600, seconds: 4 });
  await film.wait(1.6);
  await words.say("coffee", { seconds: 3 });
  await words.say("you", { seconds: 4.2 });
}

await Promise.race([document.fonts.load("500 20px Fraunces"), new Promise((done) => setTimeout(done, 2500))]);
printOn();
language(words.language);
film.start();
place({ x: 0.2, y: 0, z: 0.4, far: nearPen(), down: 0.62, round: -0.05, open: 0.055 });
goal.down = 0.86;
pencil.yaw = lies();
void opening(film, { to: glint }).then(() => run === 0 && play());

globalThis.film = Object.defineProperties(film, Object.getOwnPropertyDescriptors({
  jump,
  /** For the tour: always the same, whatever the machine. */
  tier: (to) => ((isFixed = true), setTier(to)),
  graphics,
  view, world, lens, nodes, lead, pencil, place, look, goal,
  isReady: () => areThere && nodes.every((one) => one.depth === 1 || isMade(one)),
  get act() { return act; },
  get pulls() { return pulls; },
  get trade() { return trade; },
  get state() { return { act, pulls, held: held?.id ?? held?.home, kind: hand.kind, isDown: hand.isDown, last: last?.id, idle: film.idle, x: hand.x, y: hand.y, from: hand.from }; },
  get isOver() { return words.isOver; },
  /** Where one of them is on the screen, by its name. */
  find: (id) => { const one = nodes.find((node) => node.id === id && node.p > 0.5); return one && { ...onScreen(one.px, one.up + 0.9, one.pz), isOpen: one.isOpen, isRipe: isRipe(one) }; },
  along,
}));
