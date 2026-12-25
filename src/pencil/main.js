// Who Planned This? A pencil comes apart into all who had a hand in it, and a chair in the middle stays empty.
import * as THREE from "three";
import { clamp, createFilm, isCalm, mix, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { opening } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import { cast, come, dark, hireCast, leave, light, stepCast, wanted, ways } from "./cast.js";
import { ask, coarse, expect, hire, isMade, muster } from "./crew.js";
import { makeCrowd } from "./crowd.js";
import { rub, settle, sketch } from "./graphite.js";
import { market } from "./market.js";
import { music, sound } from "./music.js";
import { bring, language, nodes, parts, state, stepNodes } from "./nodes.js";
import { page } from "./paper.js";
import { printOn } from "./pencil.js";
import { LIES, along, glint, pencil, stepPencil } from "./rig.js";
import { sign, stepSign, write } from "./sign.js";
import { GLOBE, aim, draw, fine, fit, isSmall, lens, onScreen, renderer, view, world } from "./stage.js";
import { layTags, quiet, quietAll, refill, retag, tag } from "./tags.js";
import times from "./voice.json";
import { spoken } from "./words.js";

// ---- the camera: it goes where the goal is, with some weight ----
const goal = { x: 0.2, y: 0, z: 0.4, far: 36, down: 0.86, round: 0, open: 0.05 };
const cam = { speed: 2, cut: 0 };
const slow = { ...goal };
const high = Math.tan((view.wide * Math.PI) / 360);
/** How far away the camera has to stand to see so much to the sides and in depth. */
const farFor = (halfWide, halfDeep, down = goal.down) => Math.max(halfWide / (high * Math.min(2, film.W / film.H)), (halfDeep * Math.sin(down) + 1.2) / (high * 0.80)) * 1.08;
/** On a phone it lies across the paper. */
const lies = () => (film.isTall ? 0.98 : 0.17);
const nearPen = () => (film.isTall ? farFor(6.1, 8.4) : farFor(9.4, 4));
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
/** Sends the camera somewhere. For somebody who asked for less motion it is a cut through bright paper instead of a flight. */
async function look(next, speed = cam.speed) {
  if (!isCalm) return void (Object.assign(goal, next), (cam.speed = speed));
  const mine = ++cam.cut;
  const from = lens.pale.value;
  await film.during(0.35, (k) => mine === cam.cut && (lens.pale.value = mix(from, 1, smooth(k))));
  if (mine !== cam.cut) return;
  place(next);
  await film.during(0.5, (k) => mine === cam.cut && (lens.pale.value = 1 - smooth(k)));
}
/** The part of the window that is free: the steps stand above it, the words of the narrator below. In parts of the height and the half width. */
const free = () => (film.isTall ? { side: 0.86, top: 0.165, foot: 0.6 } : film.H < 500 ? { side: 0.84, top: 0.17, foot: 0.62 } : { side: 0.86, top: 0.12, foot: 0.64 });
/** From where all these points [x, y, z] can be seen in the free part of the window. */
function seeing(points, { down = 0.62, round = 0, open = 0.016, least = 24 } = {}) {
  const [cr, sr, cd, sd] = [Math.cos(round), Math.sin(round), Math.cos(down), Math.sin(down)];
  const { side, top, foot } = free();
  const [wide, up] = [high * (film.W / film.H), high];
  const [head, feet] = [1 - top * 2, 1 - foot * 2];
  let [x, z, far] = [points.reduce((sum, p) => sum + p[0], 0) / points.length, points.reduce((sum, p) => sum + p[2], 0) / points.length, 50];
  for (let i = 0; i < 40; i++) {
    let [l, r, b, t] = [Infinity, -Infinity, Infinity, -Infinity];
    for (const [px, py, pz] of points) {
      const [dx, dz] = [px - x, pz - z];
      const deep = far - (dx * sr * cd + py * sd + dz * cr * cd);
      const [u, v] = [(dx * cr - dz * sr) / (deep * wide), (py * cd - (dx * sr + dz * cr) * sd) / (deep * up) - view.shiftY];
      [l, r, b, t] = [Math.min(l, u), Math.max(r, u), Math.min(b, v), Math.max(t, v)];
    }
    far = Math.max(least, far * clamp(Math.max((r - l) / (side * 2), (t - b) / (head - feet)), 0.6, 1.6));
    const [mx, my] = [((l + r) / 2) * far * wide, (((b + t) / 2 - (head + feet) / 2) * far * up) / sd];
    x += (mx * cr - my * sr) * 0.8;
    z += (-mx * sr - my * cr) * 0.8;
  }
  return { x, y: 0, z, far, down, round, open };
}
/** The points of somebody who stands on the paper, for `seeing`. */
const whole = (one, tall = 3.4, wide = 1.6) => [[one.x - wide, 0, one.z + 1], [one.x + wide, 0, one.z + 1], [one.x, tall, one.z]];

// ---- the state of the film ----
let act = "start";
let shop;
const chair = { model: "chair", hue: "#ffffff" };
const boss = { turn: 0.5, spin: 0, size: 0, goal: 0 };
const evening = { to: 0 };
expect([...nodes.filter(({ depth }) => depth > 1), chair, ...wanted]);
nodes.forEach((one) => one.depth > 1 && (one.set = hire(one, one.seed)));
const setChair = hire(chair, 0.31);
hireCast();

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
let tick = 0;
const film = createFilm({
  step(dt, time) {
    world.time.value = time;
    stepCamera(dt);
    stepNodes(dt);
    stepCast(dt, time);
    stepSign(dt);
    stepShop(dt);
    boss.turn += boss.spin * dt;
    boss.spin *= Math.exp(-dt * 0.6);
    boss.size += (boss.goal - boss.size) * (1 - Math.exp(-dt * 7));
    setChair(0, 0, 0, boss.turn, boss.size < 0.01 ? 0 : boss.size * 0.95);
    world.dusk.value += (evening.to - world.dusk.value) * (1 - Math.exp(-dt * 2.6));
    stepPencil(time);
    stepLead(dt);
    aim();
    coarse(view.far > (tier > 1 ? 70 : 110) || (world.gather.value > 0.05 && (tier > 0 || view.far > 60)));
    if (!film.isBlind || ++tick % 8 === 0) muster(sees);
  },
  draw(dt) {
    if (film.isBlind) return;
    settle();
    measure();
    draw(dt);
    layTags(film.W);
    layMine();
  },
  resize(next) {
    shape = next;
    // What it looks at stands a little above the middle, because the narrator's words stand below.
    view.shiftY = film.isTall ? -0.23 : -0.2;
    size();
  },
});
const button = document.querySelector("#mine");
const words = createWords(film, sound, spoken, (name, lines) => {
  language(name);
  refill();
  const [what, how] = lines.mine;
  button.querySelector(".tag span").replaceChildren(Object.assign(document.createElement("b"), { textContent: what }), Object.assign(document.createElement("small"), { textContent: how }));
});
const teller = createTeller(film, sound, words, times);
const { tell } = teller;
const STEPS = ["s1", "s2", "s3"];
/** Waits until the narrator comes to a word of the line that begins now. */
const cue = (line, name) => {
  const text = words.of(line);
  const from = text.indexOf(words.of("cues")[name]);
  if (from < 0) throw new Error(`${line} does not say ${name}`);
  return film.wait(0.3 + (from / text.length) * times[words.language][line]);
};
/** Several words of one line, each with what happens at it. */
const cues = (line, what) => Promise.all(Object.entries(what).map(([name, then]) => cue(line, name).then(then)));

// ---- labels ----
/** Under the feet of somebody on the paper, or over the head. */
const under = (one, dz = 1.1) => () => { const { x, y } = onScreen(one.px ?? one.x, 0, (one.pz ?? one.z) + dz); return { x, y }; };
const text = (key) => () => [words.of(key)].flat();
const partTag = (one) => tag(() => { const { x, y } = onScreen(one.px + (one.id === "core" ? 2.6 : 0), 0, one.pz + 1.5); return { x, y }; }, () => [words.of("parts")[one.id]]);
const penTag = (key) => tag(() => { const { x, y } = film.isTall ? along(1.6) : along(3.4); const off = film.isTall ? 84 : film.H < 500 ? 34 : 62; return { x: x + (film.isTall ? 44 : 0), y: y + off }; }, text(key), { kind: "file" });

// ---- the mine that can be closed ----
let isAsked = false;
function layMine() {
  if (!isAsked) return;
  const { mine } = cast;
  const { x, y, unit } = onScreen(mine.x, 2, mine.z);
  const [wide, tall] = [Math.max(120, unit * 6.4), Math.max(110, unit * 6)];
  Object.assign(button.style, { width: `${wide}px`, height: `${tall}px`, transform: `translate(${(x - wide / 2).toFixed(1)}px, ${(y - tall / 2).toFixed(1)}px)` });
}

// ---- the price of graphite ----
let shownPrice;
let shownAt = 0;
function stepShop(dt) {
  if (!shop) return;
  shop.step(dt);
  cast.heap.share = clamp(0.62 + shop.plenty * 1.2 + (shop.isClosed && !shop.isFarOpen ? -0.12 : 0), 0.26, 1);
  if (sign.p < 0.02 || film.time - shownAt < 0.08) return;
  const price = words.of("price")(shop.price);
  if (price !== shownPrice && shownPrice && shop.pace > 0) music.price(shop.way);
  shownPrice = price;
  shownAt = film.time;
  write({ thing: words.of("graphite"), much: words.of("kilo"), price, way: shop.pace > 0 ? shop.way : 0 });
}

// ---- the acts ----
const crowdStands = makeCrowd(nodes, ask);
let areThere = false;
crowdStands.then(() => (areThere = true));
const named = (id, from) => nodes.find((one) => one.id === id && one.parent?.id === from);
const byId = Object.fromEntries(parts.map((one) => [one.id, one]));

/** Something that costs nothing, and a question about it. */
async function pencilAct() {
  act = "pencil";
  look({ x: 0.2, z: film.isTall ? 0.2 : 1.1, far: nearPen() * 1.04, down: 0.86 }, 0.5);
  sound.mood("open", { loud: 0.28, open: 520, seconds: 3 });
  music.quietRoom();
  teller.ready("pencil", "apart", "who");
  let file;
  const said = tell("pencil", { rest: 0.3 });
  void cue("pencil", "costs").then(() => {
    file = penTag("file");
    sound.note("wood", 69, { loud: 0.14, wet: 0.3 });
  });
  await cue("pencil", "inside");
  quiet(file);
  // It slides apart by itself, notch by notch.
  look({ far: nearPen() * 1.3 }, 0.6);
  await film.during(isCalm ? 1 : 2.4, (k) => {
    const before = Math.floor(pencil.pull * 5);
    pencil.pull = smoother(k);
    if (Math.floor(pencil.pull * 5) !== before) music.notch(before + 1, along(0).x);
  });
  await said;
}

/** Each part, and behind each part somebody. */
async function apartAct() {
  act = "apart";
  await film.until(() => parts.every(({ children }) => children.every(isMade)), 9);
  parts.forEach((one, i) => Object.assign(one, { goal: 1, v: 1.5, wait: i * 0.1, nameless: true }));
  music.apart(5, film.W / 2, true);
  sound.mood("warm", { loud: 0.34, open: 700, seconds: 2 });
  look(seeing(parts.flatMap((one) => [[one.x - one.long / 2, 0, one.z + 2], [one.x + one.long / 2, 0, one.z - 1.5]]), { down: 0.8, open: 0.02 }), 1.6);
  await film.wait(0.7);
  const partTags = parts.map(partTag);
  await film.wait(1.7);
  const [feller, gluemaker, cedar, miner, pit, saw, ship] = [named("feller", "wood"), named("gluemaker", "wood"), named("cedar", "wood"), named("miner", "core"), named("graphite", "core"), named("saw", "wood"), named("ship", "core")];
  const coffee = named("coffee", "ship");
  pit.nameless = true;
  /** Somebody springs out of a part and gets a label. */
  const meet = (one, key, others = [], up = false) => {
    one.nameless = true;
    bring(one);
    others.forEach((other, i) => bring(other, 0.18 + i * 0.1));
    music.apart(1 + others.length, onScreen(one.x, 0, one.z).x, one.isPerson);
    void film.wait(0.3).then(() => (met[key] = tag(up ? () => onScreen(one.px, 2.6, one.pz) : under(one, one.isPerson ? 0.7 : 1.5), text(key), { up })));
  };
  const met = {};
  const said = tell("apart", { rest: 0.4 });
  quiet(partTags[2], partTags[3], partTags[4]);
  meet(feller, "feller", [cedar]);
  const [wood, core] = [byId.wood, byId.core];
  look(seeing([...whole(feller, 4), ...whole(cedar, 5, 2.4), [wood.x + 3, 0, wood.z + 2]], { down: 0.66 }), 1.5);
  await cues("apart", {
    graphite() {
      quiet(partTags[0]);
      meet(miner, "miner", [pit]);
      look(seeing([...whole(miner, 4), ...whole(pit, 5, 2.4), ...whole(feller), [core.x + 3, 0, core.z + 1]], { down: 0.68 }), 1.4);
    },
    glue() {
      quiet(partTags[1], met.miner);
      meet(gluemaker, "gluemaker");
      look(seeing([...whole(miner), ...whole(gluemaker), ...whole(feller), [wood.x, 0, wood.z + 1]], { down: 0.68 }), 1.1);
    },
    saw() {
      meet(saw, "saw", [named("sawsmith", "saw")]);
      // The others have somebody behind them, too.
      for (const [id, from] of [["painter", "lacquer"], ["pressman", "ferrule"], ["mixer", "rubber"]]) bring(named(id, from), 0.3);
      look(seeing([...whole(saw), ...whole(cedar, 4), ...whole(ship, 4, 4), ...whole(coffee, 5)], { down: 0.7, open: 0.016 }), 1.2);
    },
    ship() {
      quiet(met.feller, met.gluemaker);
      meet(ship, "ship", [named("captain", "ship")]);
    },
    coffee: () => meet(coffee, "coffee", [named("farmer", "coffee")], true),
  });
  await said;
  quietAll();
}

/** One, two, four, eight, until nobody can count them any more. Then the place in the middle, and it is empty. */
async function whoAct() {
  act = "grow";
  teller.ready("nobody", "stepOne");
  sound.mood("lift", { loud: 0.4, open: 900, seconds: 2 });
  await film.until(() => nodes.every((one) => one.depth === 1 || isMade(one)) && areThere, 14);
  const rest = nodes.filter((one) => one.goal === 0);
  const { x: cx, z: cz } = byId.core;
  rest.sort((a, b) => a.depth - b.depth || Math.hypot(a.x - cx, a.z - cz) - Math.hypot(b.x - cx, b.z - cz));
  const far = farFor(film.isTall ? 78 : 150, 128, 0.82);
  look({ x: 0, y: 0, z: 4, far, down: 0.82, round: 0, open: 0.012 }, isCalm ? 1 : 0.5);
  let done = 0;
  const growing = film.during(5.2, (k) => {
    const wanted = Math.floor(rest.length * ((2 ** (k * 6) - 1) / 63));
    for (; done < wanted; done++) {
      bring(rest[done]);
      if (done < 40 || done % 4 === 0) music.many(done, rest.length);
    }
    world.front.value = mix(60, 330, smooth((k - 0.45) / 0.55) ** 1.5);
  });
  await film.wait(2.6);
  boss.goal = 1;
  const said = tell("who", { rest: 0.4 });
  void growing;
  await cue("who", "so");
  act = "chair";
  sound.mood("alone", { loud: 0.3, open: 380, seconds: 2 });
  state.names = 0;
  for (const one of parts) one.nameless = false;
  look({ ...seeing([[-2.4, 0, 1.6], [2.4, 0, 1.6], [0, 4.6, 0]], { down: film.isTall ? 0.56 : 0.44, round: -0.16, open: 0.035, least: 13 }) }, isCalm ? 1 : 1.0);
  boss.spin = 3.4;
  await film.wait(1.7);
  music.chair();
  const sheet = tag(() => { const { x, y } = onScreen(0, 3.3, 0); return { x, y }; }, text("boss"), { kind: "ask", up: true });
  await said;
  sound.hush(1);
  // Nobody comes.
  await film.wait(1.5);
  void cue("nobody", "boss").then(() => {
    boss.goal = 0;
    boss.spin += 7;
    music.chair();
    retag(sheet, text("noBoss"), "ask no");
  });
  await tell("nobody", { rest: 0.7 });
  quiet(sheet);
}

/** Where everybody stands in the case. The graphite lies in the middle, where the chair was. */
function setTheCase() {
  const at = film.isTall
    ? { heap: [0, -3.4], mine: [-5, 2.6], miner: [-2.2, 4.4], pencilmaker: [3.9, 7.6], hers: [6.4, 6.4], feller: [-3.7, -11.4], gluemaker: [3.7, -6.2], farmer: [0, 0], farMine: [4.4, -23], finder: [-0.2, -21] }
    : { heap: [0, -1], mine: [-14.2, -2.2], miner: [-9.6, 1.2], pencilmaker: [10.2, 1.2], hers: [13.4, 0.4], feller: [-5, -6], gluemaker: [5.2, -6], farmer: [0, 1.6], farMine: [22.5, -15], finder: [17, -12.4] };
  for (const [name, [x, z]] of Object.entries(at)) Object.assign(cast[name], { x, z });
  Object.assign(sign, { x: cast.heap.x, z: cast.heap.z - 1.5, full: film.isTall ? 1.12 : 1 });
  Object.assign(ways.near, { from: cast.heap, to: cast.mine });
  Object.assign(ways.hers, { from: cast.heap, to: cast.hers });
  Object.assign(ways.far, { from: cast.heap, to: cast.farMine });
}

/** Everybody stands in a small light of their own and sees no farther. */
async function pieceAct() {
  act = "piece";
  setTheCase();
  teller.ready("stepTwo", "stepThree");
  evening.to = 1;
  document.body.classList.add("evening");
  sound.mood("night", { loud: 0.36, open: 480, seconds: 2 });
  // The whole world goes back to where it came from, and only a few stay.
  world.front.value = 0;
  nodes.forEach((one) => Object.assign(one, { goal: 0, wait: one.depth * 0.03 }));
  void film.during(0.7, (k) => (pencil.away = smooth(k)));
  const some = [cast.miner, cast.feller, ...(film.isTall ? [] : [cast.farmer]), cast.gluemaker, cast.pencilmaker]; // a phone is too narrow for five
  look(seeing(some.flatMap((one) => whole(one, 3.6)), { down: film.isTall ? 0.7 : 0.6 }), 1.3);
  await film.wait(0.8);
  teller.steps(STEPS, 1);
  const said = tell("stepOne", { rest: 1 });
  const tags = some.map((one, i) => {
    come(one, i * 0.22);
    void film.wait(i * 0.22).then(() => (light(one, { wide: film.isTall ? 4.4 : 5 }), sound.note("pluck", [62, 66, 69, 74, 78][i], { loud: 0.2, wet: 0.8, pan: (i - 2) * 0.25 })));
    return film.wait(i * 0.22 + 0.35).then(() => tag(under(one, 0.6), () => words.of("knows")[one.id]));
  });
  await said;
  quiet(...(await Promise.all(tags)));
  for (const one of [cast.feller, cast.farmer, cast.gluemaker]) leave(one, 0.15), dark(one);
  await film.wait(0.4);
}

/** One mine less. */
async function scarceAct() {
  act = "case";
  const { mine, miner, heap, pencilmaker, hers } = cast;
  shop = market();
  evening.to = 0.98;
  teller.steps(STEPS, 2);
  const stage = () => seeing([...whole(mine, 6, 3), ...whole(miner), ...whole(pencilmaker), ...whole(hers, 1, 1), [heap.x, 7.2 * sign.full, sign.z]], { down: film.isTall ? 0.66 : 0.52 });
  look(stage(), 1.2);
  come(mine);
  come(heap, 0.25);
  come(hers, 0.5);
  light(mine, { wide: 7 });
  light(heap, { wide: 7.5 });
  sign.goal = 1;
  sign.swing = 1;
  ways.near.goal = ways.hers.goal = 1;
  ways.near.flow = ways.hers.flow = 1;
  music.apart(2, film.W * 0.3, false);
  await film.wait(0.9);
  const maker = tag(under(pencilmaker, 0.6), text("maker"));
  await film.wait(0.5);
  // The one thing to touch.
  let isClosed = false;
  button.hidden = false;
  isAsked = true;
  button.onclick = () => (isClosed = true);
  void button.offsetWidth;
  button.classList.add("shown");
  film.idle = 0;
  film.asks = "mine";
  await film.until(() => isClosed || film.idle > 5.5, 12);
  film.asks = undefined;
  isAsked = false;
  button.classList.remove("shown");
  void film.wait(0.5).then(() => (button.hidden = true));
  act = "scarce";
  shop.isClosed = true;
  ways.near.flow = 0;
  dark(mine, 0.1);
  dark(miner, 0.35);
  mine.share = 0.9;
  mine.v -= 5;
  music.closed();
  sound.mood("tense", { loud: 0.36, open: 520, seconds: 1.2 });
  const closed = tag(under(mine, 3), text("closed"), { kind: "no" });
  await film.wait(0.7);
  ways.near.goal = 0;
  const said = tell("stepTwo", { rest: 1 });
  await cues("stepTwo", {
    scarce() {
      quiet(maker);
      shop.pace = 0.25;
      look(seeing([[heap.x - 4.6, 0, heap.z + 2.6], [heap.x + 4.6, 0, heap.z + 2.6], [heap.x, 6.8 * sign.full, sign.z]], { down: film.isTall ? 0.6 : 0.5, open: 0.026 }), 1.1);
    },
    up() {
      shop.pace = 0.7;
      sign.speed += 7;
    },
  });
  await film.until(() => shop.price > 1.8, 4);
  shop.pace = 0.02;
  await said;
  quiet(closed);
}

/** Everybody sees the same number, and each does something small. */
async function adaptAct() {
  act = "adapt";
  const { mine, heap, pencilmaker, hers, finder, farMine } = cast;
  teller.steps(STEPS, 3);
  teller.ready("prices", "take");
  const said = tell("stepThree", { rest: 0.6 });
  look(seeing([...whole(pencilmaker), ...whole(hers, 1, 1.6), [heap.x - 3.2, 0, heap.z + 2], [heap.x, 7.2 * sign.full, sign.z]], { down: film.isTall ? 0.64 : 0.52 }), 1.2);
  ways.hers.hot = 1.6;
  music.news(1);
  let maker;
  let other;
  await cues("stepThree", {
    less() {
      hers.share = 0.6;
      ways.hers.flow = 0.4;
      pencilmaker.hot = 0.9;
      maker = tag(under(pencilmaker, 0.6), text("less"), { kind: "news" });
      sound.note("pluck", 69, { loud: 0.2, wet: 0.7 });
    },
    more() {
      // Far away the same number is worth getting up for.
      ways.far.goal = 1;
      ways.far.hot = 1.8;
      shop.pace = 0.6;
      come(finder);
      come(farMine, 0.35);
      light(finder, { wide: 5 });
      light(farMine, { wide: 8 });
      ways.far.flow = 1;
      look(seeing([...whole(finder), ...whole(farMine, 6, 3), ...whole(pencilmaker), [heap.x, 7 * sign.full, sign.z], [heap.x, 0, heap.z + 2]], { down: film.isTall ? 0.66 : 0.52 }), 1.25);
      music.apart(3, film.W * 0.7, true);
      sound.mood("lift", { loud: 0.36, open: 800, seconds: 1.5 });
      void film.wait(0.5).then(() => (other = tag(under(finder, 0.6), text("other"), { kind: "news" })));
    },
    why() {
      act = "falls";
      shop.pace = 1.5;
      dark(cast.miner, 0.8);
      look(seeing([...whole(mine, 5, 2), ...whole(cast.miner), ...whole(pencilmaker), ...whole(hers, 1, 1), ...whole(finder), ...whole(farMine, 6, 3), [heap.x, 7 * sign.full, sign.z]], { down: film.isTall ? 0.68 : 0.56, open: 0.016 }), 1);
    },
  });
  await said;
  sound.mood("warm", { loud: 0.4, open: 800, seconds: 2 });
  await film.until(() => shop.price < 1.42 && shop.isFarOpen, 6);
  await film.wait(0.5);
  teller.noSteps();
  quiet(maker, other);
}

/** The number goes out to everybody, all around the world. */
async function pricesAct() {
  act = "message";
  shop.pace = 0.3;
  const said = tell("prices", { rest: 0.2 });
  void film.during(1.6, (k) => (sign.glow.value = Math.sin(k * Math.PI) * 0.9));
  sign.speed += 5;
  for (const [i, route] of [ways.near, ways.hers, ways.far].entries()) (route.goal = 1), (route.hot = 1.5 + i * 0.1);
  [62, 69, 74].forEach((note, i) => sound.note("pluck", note, { loud: 0.2, wet: 0.8, late: i * 0.12 }));
  for (const one of [cast.miner, cast.pencilmaker, cast.finder]) void film.wait(0.9).then(() => (one.hot = 1));
  await cue("prices", "reaches");
  act = "rise";
  evening.to = 0;
  document.body.classList.remove("evening");
  sound.mood("hope", { loud: 0.5, open: 1100, seconds: 3 });
  nodes.forEach((one) => Object.assign(one, { goal: 1, wait: one.depth * 0.09 }));
  void film.during(0.8, (k) => (pencil.away = 1 - smooth(k)));
  shop.pace = 0;
  for (const one of Object.values(cast)) leave(one), dark(one);
  dark(sign);
  for (const route of Object.values(ways)) Object.assign(route, { goal: 0, flow: 0 });
  void film.wait(1.4).then(() => (sign.goal = 0));
  const start = film.time;
  const ringing = film.until(() => {
    // News runs through the threads all the time: that is how it breathes.
    world.ripple.value = isCalm ? 0 : 10 + (24 + 330 * Math.min(1, (film.time - start) / 6) ** 2) * ((film.time - start) % 3.2);
    const ring = world.ripple.value;
    if (ring < 200) for (const one of nodes) if (Math.abs(Math.hypot(one.x, one.z) - ring) < 7) one.hot = Math.max(one.hot, 0.8);
    return act === "fall";
  }).then(() => (world.ripple.value = 0));
  const there = overGlobe();
  if (isCalm) {
    await film.wait(1);
    await film.during(0.5, (k) => (lens.pale.value = smooth(k)));
    world.front.value = 1500;
    world.curl.value = 1;
    place(there);
    await film.during(0.8, (k) => (lens.pale.value = 1 - smooth(k)));
    await film.wait(3);
  } else {
    const from = { ...view };
    await film.during(9.5, (k) => {
      const e = smoother(k);
      world.curl.value = smoother((k - 0.3) / 0.62);
      world.front.value = k < 0.2 ? mix(40, 330, smooth(k * 5)) : mix(330, 1500, smooth(k * 1.15) ** 2.2);
      place({ x: mix(from.x, 0, e), z: mix(from.z, 0, e), y: mix(0, there.y, smoother((k - 0.35) / 0.6)), far: Math.exp(mix(Math.log(from.far), Math.log(there.far), e)), down: mix(from.down, there.down, e), round: mix(from.round, there.round, e), open: mix(from.open, 0, smooth(k * 3)) });
    });
  }
  act = "globe";
  await said;
  sound.theme("pluck", { beat: 0.5, loud: 0.4 });
  if (!isCalm) void film.until(() => ((goal.round += 0.0004), act !== "globe"));
  await film.wait(2.6);
  void ringing;
}

/** And all of it falls back into one pencil. */
async function fallAct() {
  act = "fall";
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
  nodes.forEach((one) => one.set?.(0, 0, 0, 0, 0));
  world.front.value = 0;
}


// ---- the pencil at work ----
const lead = { x: -3, z: 2, press: 0, up: 1, grip: 0 };
const STANCE = { yaw: -0.62, pitch: 0.86 };
const tip = new THREE.Vector3();
/** Holds the pencil so that its tip is at the point where it draws. */
function stepLead(dt) {
  if (act !== "draw") return;
  const turned = clamp((lead.x - view.x) * 0.012, -0.14, 0.14);
  const k = 1 - Math.exp(-dt * 12);
  pencil.yaw += (STANCE.yaw + turned - pencil.yaw) * k * lead.grip;
  pencil.pitch += (STANCE.pitch - pencil.pitch) * k * lead.grip;
  const [c, s] = [Math.cos(pencil.pitch), Math.sin(pencil.pitch)];
  tip.set(lead.x + Math.cos(pencil.yaw) * c * 7.98, lead.up + s * 7.98, lead.z - Math.sin(pencil.yaw) * c * 7.98);
  pencil.at.lerp(tip, lead.grip >= 1 ? 1 : lead.grip * 0.25);
}
/** The film draws: strokes one after the other, at the speed of a hand that has drawn this a hundred times. */
async function drawStrokes(strokes, speed) {
  for (const { points, press, wide } of strokes) {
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

/** The one pencil again, and what one takes home. */
async function takeAct() {
  act = "take";
  sound.mood("home", { loud: 0.34, open: 700, seconds: 3 });
  teller.ready("take", "next");
  await film.wait(0.5);
  const file = penTag("solved");
  if (!isCalm) look({ far: nearPen() * 0.93, round: 0.05 }, 0.16);
  await tell("take", { rest: 1.2 });
  quiet(file);
}
/** An idea of one's own: the footbridge that the next film begins with. */
async function ideaAct() {
  act = "draw";
  page.at.value.set(0, 1.4);
  page.shown.value = 1;
  look(seeing([[-12.6, 0, -2.6], [12.6, 0, -2.6], [-8, 0, 7.6], [8, 0, 7.6]], { down: 1.12 }), 1);
  Object.assign(lead, { x: -2.2, z: 1.4, up: 2.2 });
  sound.mood("warm", { loud: 0.42, open: 900, seconds: 2 });
  await film.during(1.3, (k) => {
    lead.grip = smooth(k) ** 2;
    lead.up = mix(2.2, 0.55, smooth(k));
  });
  lead.grip = 1;
  const strokes = sketch();
  let bars = 0;
  void film.during(7, (k) => { while (bars < k * 16) sound.note("pluck", [50, 57, 62, 66, 64, 57, 59, 66][bars++ % 8] + (bars > 12 ? 12 : 0), { loud: 0.1, wet: 0.6, pan: Math.sin(bars) * 0.4 }); });
  const drawing = drawStrokes(strokes.slice(0, 8), 40).then(() => drawStrokes(strokes.slice(8), 110));
  let mine;
  void film.wait(2.4).then(() => (mine = tag(() => { const { x, y } = onScreen(0, 0, 2.2); return { x, y }; }, text("idea"))));
  await tell("next", { rest: 0.6 });
  await drawing;
  // It is put down next to the drawing.
  const [at, yaw, pitch, roll] = [pencil.at.clone(), pencil.yaw, pencil.pitch, pencil.roll];
  act = "end";
  const flat = Math.round(roll / (Math.PI / 3)) * (Math.PI / 3);
  await film.during(1.3, (k) => {
    const e = smoother(k);
    pencil.at.set(mix(at.x, 1.2, e), mix(at.y, LIES, e) + Math.sin(e * Math.PI) * 1.4, mix(at.z, film.isTall ? 11.4 : 9.6, e));
    pencil.yaw = mix(yaw, 0.1, e);
    pencil.pitch = mix(pitch, 0, e);
    pencil.roll = mix(roll, flat, e);
  });
  music.roll(0);
  await film.wait(1.4);
  quiet(mine);
  sound.mood("home", { loud: 0.46, open: 900, seconds: 2 });
}

const overGlobe = () => ({ x: 0, y: -GLOBE + (film.H < 500 ? -20 : 8), z: 0, far: (840 * 0.5) / (high * (film.W > film.H ? (film.H < 500 ? 0.66 : 0.77) : Math.min(0.86, (film.W / film.H) * 0.92))), down: 0.86, round: 0.12, open: 0 });

await Promise.race([document.fonts.load("500 20px Fraunces"), new Promise((done) => setTimeout(done, 2500))]);
printOn();
language(words.language);
film.start(renderer);
place({ x: 0.2, y: 0, z: 0.4, far: nearPen(), down: 0.62, round: -0.05, open: 0.055 });
goal.down = 0.86;
pencil.yaw = lies();

globalThis.film = Object.defineProperties(film, Object.getOwnPropertyDescriptors({
  /** For the tour: always the same, whatever the machine. */
  tier: (to) => ((isFixed = true), setTier(to)),
  /** For the tour: runs until something is so, without drawing on the way. */
  async to(test, most = 60) {
    film.isBlind = true;
    let isFound = false;
    for (let t = 0; t < most && !(isFound = Boolean(test())); t += 0.05) await film.run(0.05, 0.05);
    film.isBlind = false;
    return isFound;
  },
  graphics, view, world, lens, nodes, pencil, cast, ways, sign, words,
  isReady: () => areThere && nodes.every((one) => one.depth === 1 || isMade(one)) && wanted.every(isMade),
  get act() { return act; },
  get shop() { return shop; },
  get isOver() { return words.isOver; },
  get line() { return document.getElementById("together-line").textContent; },
}));

await opening(film, { to: glint });
await pencilAct();
await apartAct();
await whoAct();
await pieceAct();
await scarceAct();
await adaptAct();
await pricesAct();
await fallAct();
await takeAct();
await ideaAct();
quietAll();
await words.end({ from: glint });
act = "over";
