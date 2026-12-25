// Don't Read This. A page is torn open word by word, asks a question, stands up and is a mountain.
import { clamp, createFilm, follow, isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { opening, place as placeStar, skip } from "../../shared/together/star.js";
import { createWords } from "../../shared/together/words.js";
import { createClimb, PLACES } from "./film/climb.js";
import { createLoose } from "./film/loose.js";
import { ASK, createMountain, mountain, writeLine, writeMountain } from "./film/mountain.js";
import { createPage, layout, paper } from "./film/page.js";
import { along, bake, EM, heightAt, WAYS } from "./film/shape.js";
import { camera, fit, print, samples, show, THREE, world } from "./film/stage.js";
import { known, page as pages, spoken } from "./film/text.js";
import { cut, widthOf } from "./film/type.js";
import { sound, voice } from "./film/voice.js";
import { createHeart } from "./film/worlds/heart.js";
import { createPlanet } from "./film/worlds/planet.js";
import { createSea } from "./film/worlds/sea.js";
import { createSeed } from "./film/worlds/seed.js";
import { createStar } from "./film/worlds/star.js";
import { createStarlings } from "./film/worlds/starlings.js";

const TYPED = "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜabcdefghijklmnopqrstuvwxyzäöüß0123456789.,:;!?'’\"„“”-–()&/+%éèêàçñ";
const [, buffer] = await Promise.all([cut(JSON.stringify([known, pages]) + TYPED), fetch("heart.bin").then((answer) => answer.arrayBuffer())]);
const canvas = document.querySelector("#picture");
const hands = document.querySelector("#hands");
const answer = document.querySelector("#answer");
const mine = document.querySelector("#mine");
const caret = document.querySelector("#caret");

let isTall;
let HALF;
const DWELL = [13, 9.5, 13, 12.5, 10, 9.5];

const film = createFilm({
  step,
  draw,
  resize({ W, H, ratio }) {
    // Whoever turns the phone gets another page. A keyboard that comes up turns nothing.
    if (isTall !== W < H * 0.95 && document.activeElement !== answer) compose();
    fit(W, H, ratio);
    mountain.pixels.value = (H * ratio) / 2;
    mountain.shape.value = W / H;
    if (climb) climb.sky.pixel.value = ratio * clamp(H / 800, 0.7, 1.4);
    if (climb) climb.sky.shape.value = W / H;
    if (state.act === "page" && state.isTurned) toTheBlank();
    else if (state.act === "page" && state.focus < 0) overview(next());
    else if (state.act === "page") closeTo(state.focus);
  },
});
let climb;
// The page is printed in one language. Whoever changes it gets a new page.
let language;
const words = await new Promise((done) => {
  const made = createWords(film, sound, spoken, (now) => {
    if (language && now !== language) return location.reload();
    language = now;
    queueMicrotask(() => done(made));
  });
});
const { ask } = pages[language];

// ----------------------------------------------------------------------------------------------- the page
const scene = new THREE.Scene();
let [sheet, page, loose, keys, worlds, stopAt, blank] = [];
/** Prints the page for a wide or a narrow picture. What has been torn open stays open, and what flew away stays away. */
function setPage() {
  const old = worlds;
  scene.traverse(({ geometry, material }) => {
    geometry?.dispose();
    for (const { value } of Object.values(material?.uniforms ?? {})) if (value?.isRenderTargetTexture) value.renderTarget?.dispose();
    material?.dispose();
  });
  scene.clear();
  sheet = layout(pages[language], isTall ? 23.5 : 34);
  page = createPage(sheet);
  loose = createLoose();
  keys = sheet.words;
  worlds = [createSea(0, keys[0], page), createHeart(1, keys[1], buffer), createStarlings(2, keys[2], page, loose), createPlanet(3, keys[3], page, loose), createStar(4, keys[4], page, loose), createSeed(5, keys[5], sheet)];
  scene.add(page.group, loose.mesh, ...worlds.flatMap(({ parts }) => parts));
  page.printPieces();
  stopAt = sheet.letters.findIndex(({ size }, i) => size > 1 && sheet.letters[i + 1]?.size === 1);
  page.more.setY(stopAt, state.isReady ? 0 : 1);
  blank = sheet.low - 40;
  mountain.shift.value.set(0, blank - ASK.y * EM);
  if (old) {
    // Each world runs through what it had already done.
    const run = (i, most, tick) => {
      if (tears[i].open > 0.3) for (let t = 0; t < Math.min(most, tears[i].since); t += 1 / 15) tick(t);
    };
    run(0, 5, () => worlds[0].tick(1 / 15, 1));
    run(2, 24, (t) => worlds[2].tick(1 / 15, 1, t > 11 ? 1 : 0));
    run(3, 12, () => worlds[3].tick(1 / 15, 1, 0));
    run(4, 10, () => worlds[4].tick(1 / 15, 1, 0.4, 0.5));
    for (let k = 0; k < 900 && worlds[5].grown.value < old[5].grown.value; k++) worlds[5].tick(1 / 15, 1, true);
  }
  worlds[1].onBeat = () => state.act === "page" && voice.beat(tears[1].open > 0.4 ? (state.focus === 1 ? 1 : 0.35) : 0.16);
  worlds[2].onTake = (many, x) => voice.letter("pluck", many, panOf(x));
  worlds[3].onFall = (many, x) => voice.letter("bowl", many, panOf(x));
  worlds[4].onSpark = (many, x) => voice.letter("grain", many, panOf(x));
}

// ------------------------------------------------------------------------------------------- the mountain
const hill = createMountain();
const night = new THREE.Scene();
const written = new THREE.Group();
night.add(hill.group, written);
climb = createClimb();
night.add(climb.group);
let [SMALL, question, answerAt, askView, askFar, RISE, CLIMB, gold] = [];
function setMountain() {
  written.traverse(({ geometry, material }) => (geometry?.dispose(), material?.dispose()));
  written.clear();
  SMALL = isTall ? 1.5 : 1.6;
  const most = isTall ? 19 : 60;
  const rows = [];
  let line = "";
  for (const word of ask.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (widthOf(next) * SMALL > most && line) {
      rows.push(line);
      line = word;
    } else line = next;
  }
  rows.push(line);
  const askWide = Math.max(...rows.map(widthOf)) * SMALL;
  const askTop = ASK.y * EM + (rows.length - 1) * SMALL * 0.6;
  question = rows.map((row, i) => writeLine(hill.uniforms, row, askTop - i * SMALL * 1.25, SMALL));
  answerAt = askTop - rows.length * SMALL * 1.25 - 1.0;
  written.add(writeMountain(hill.uniforms, known[language].split("\n"), { side: askWide / 2 + 2, up: askTop - ASK.y * EM + 2.4, down: ASK.y * EM - answerAt + 1.6 }), ...question.map(({ mesh }) => mesh));
  const aspect = innerWidth / innerHeight;
  askView = isTall ? 25 / aspect : Math.max(30, (askWide + 14) / aspect);
  askFar = askView / 2 / HALF / EM;
  setFlights();
  type(state.typed);
  if (state.answer) setAnswer();
}
/** Shows the first `many` letters of the question. */
function type(many) {
  state.typed = many;
  for (const row of question) {
    row.typed.value = many;
    many -= row.many;
  }
}
function setAnswer() {
  const size = Math.min(SMALL * 0.86, (askView * (innerWidth / innerHeight) * 0.9) / widthOf(state.answer));
  const line = writeLine(hill.uniforms, state.answer, answerAt, size, true);
  line.typed.value = 999;
  written.add(line.mesh);
  gold = line.gold;
}
/** Sets everything for a tall or a wide picture, at the start and whenever that changes. */
function compose() {
  isTall = innerWidth < innerHeight * 0.95;
  camera.fov = isTall ? 40 : 30;
  HALF = Math.tan((camera.fov * Math.PI) / 360);
  if (state.act === "page") setPage();
  setMountain();
  if (state.act === "page") now.far = goal.far;
}

// --------------------------------------------------------------------------------------------- the state
const state = { act: "page", at: -1, focus: -1, since: 0, torn: 0, isTurned: false, goal: 0, typed: 0, answer: "", isLit: false, isReady: false };
const tears = [0, 1, 2, 3, 4, 5].map(() => ({ open: 0, goal: 0, since: 0, crack: 0 }));
const eye = { at: new THREE.Vector3(0, 0, 100), to: new THREE.Vector3(), calm: 0 };
const goal = { to: new THREE.Vector3(), far: 100, lean: 0, speed: 1.6 };
const now = { far: 100, lean: 0 };
const hand = { x: 0, y: 0, sx: 0, sy: 0, isDown: false, start: null, key: -1, moved: 9, page: new THREE.Vector3() };
const [v1, v2] = [new THREE.Vector3(), new THREE.Vector3()];
const panOf = (x) => clamp(x / 26, -0.8, 0.8);

/** The whole page, or as much of it as can still be read. */
function overview(i) {
  const tall = -sheet.low + 7;
  const aspect = film.W / film.H;
  const whole = Math.max(tall, (sheet.column + 3.2) / aspect);
  const view = Math.min(whole, film.H / 10.5);
  let y = (sheet.low + 1) / 2;
  if (view < tall) y = clamp((i >= 0 ? keys[i].y : 0) - 2, sheet.low - 3 + view / 2, 4 - view / 2);
  goal.to.set(0, y, 0);
  goal.far = view / 2 / HALF;
}
function closeTo(i) {
  const { x, y, radius } = keys[i];
  const aspect = film.W / film.H;
  const view = Math.max(radius * (i === 2 || i === 3 ? 3.7 : 3.0), (radius * (i === 3 ? 3.5 : 3.0)) / aspect);
  goal.to.set(x * (aspect > 1 ? 0.86 : 1), y - (i === 0 ? radius * 0.35 : i === 3 ? -radius * 0.2 : 0), 0);
  goal.far = view / 2 / HALF;
}
/** The empty paper under the page, where something is asked. */
function toTheBlank() {
  goal.to.set(0, blank, 0);
  goal.far = askFar * EM;
}
const next = () => tears.findIndex(({ goal }) => goal < 1);

/** Begins to tear a word, or tears it all the way. */
function tear(i, isAll = true) {
  const one = tears[i];
  if (state.act !== "page" || !state.isReady || one.goal >= 1) return;
  if (one.goal === 0) {
    words.hush();
    voice.tear(0.5, panOf(keys[i].x));
    one.goal = 0.2;
    const n = state.torn++;
    const [chord, loud] = [["night", 0.3], ["open", 0.34], ["warm", 0.38], ["night", 0.42], ["lift", 0.46], ["hope", 0.5]][Math.min(n, 5)];
    sound.mood(chord, { loud, open: 500 + n * 130, seconds: 1.4 });
  }
  if (!isAll) return;
  one.goal = 1;
  state.focus = i;
  state.since = 0;
  closeTo(i);
  goal.lean = isCalm ? 0.05 : 0.2;
  goal.speed = 2.1;
}
const NOTES = [["glass", "open"], ["deep", "dark"], ["pluck", "warm"], ["gong", "alone"], ["voice", "lift"], ["wood", "home"]];
function onTorn(i) {
  const [kind, chord] = NOTES[i];
  voice.chord(kind, chord, { loud: kind === "voice" ? 0.05 : 0.12, up: kind === "deep" || kind === "gong" ? 0 : 12, gap: kind === "wood" ? 0.14 : 0.08 });
  if (i === 0) voice.splash(panOf(keys[0].x));
}

// --------------------------------------------------------------------------------------------- every step
let surge = 0;
function step(dt, time) {
  world.time.value = time;
  if (!climb) return;
  hand.moved += dt;
  hand.sx = follow(hand.sx, isCalm ? 0 : hand.x, dt, 2.2);
  hand.sy = follow(hand.sy, isCalm ? 0 : hand.y, dt, 2.2);
  if (state.act === "page") stepPage(dt, time);
  else stepNight(dt);
}

function stepPage(dt, time) {
  state.since += dt;
  tears.forEach((one, i) => {
    if (one.open < one.goal) {
      // Paper holds, gives way, holds.
      const jerk = isCalm ? 1 : 0.25 + 2.1 * Math.max(0, Math.sin(one.open * 38 + i)) ** 2;
      const before = one.open;
      one.open = Math.min(one.goal, one.open + dt * (one.open < 0.45 ? 0.52 : 0.62) * jerk);
      one.crack += one.open - before;
      if (one.crack > 0.022 && one.open < 0.8) {
        one.crack = 0;
        voice.tear(clamp(jerk / 2.4), panOf(keys[i].x));
      }
      if (before < 0.42 && one.open >= 0.42) onTorn(i);
    }
    if (one.open > 0.3) one.since += dt;
    paper.open.value[i] = one.open;
    paper.glow.value[i].set(...worlds[i].light, 0);
  });
  const isNear = (i) => state.focus === i;
  const upNext = next();
  // The sea
  if (tears[0].open > 0) {
    const s = tears[0].since;
    worlds[0].tick(dt, s < 9 ? 1 : isNear(0) ? 0.7 : 0.34);
    if (worlds[0].surge > 1.9 && surge <= 1.9 && isNear(0)) voice.splash(panOf(keys[0].x));
    surge = worlds[0].surge;
    voice.sea.set({ loud: isNear(0) ? 0.10 + surge * 0.05 : 0.018, frequency: 380 + surge * 420, pan: panOf(keys[0].x) });
  }
  // The heart knocks before anybody has seen it.
  worlds[1].rate.now = follow(worlds[1].rate.now, hand.isDown && isNear(1) ? 118 : 62, dt, 1.5);
  worlds[1].tick(dt, (tears[1].open > 0.3 ? (isNear(1) ? 1 : 0.35) : state.torn > 0 ? 0.42 : 0.10) * (isCalm ? 0.4 : 1), tears[1].open);
  // The starlings follow a hand, if there is one.
  const lure = worlds[2].lure;
  lure.strong = follow(lure.strong, isNear(2) && hand.moved < 1.2 ? 0.75 : 0, dt, 3);
  lure.x = clamp(hand.page.x, -24, 24);
  lure.y = hand.page.y;
  const isHome = tears[2].since > 11.5 || (tears[2].since > 7.5 && !isNear(2));
  worlds[2].tick(dt, tears[2].open, isHome ? 1 : 0);
  voice.wings.set({ loud: tears[2].open > 0.3 && !worlds[2].isOver ? (isNear(2) ? 0.07 : 0.02) * (isHome ? 0.6 : 1) : 0, frequency: 2200 + 900 * Math.sin(time * 1.3), pan: panOf(keys[2].x) }, 0.4);
  // The planet
  worlds[3].push.value = follow(worlds[3].push.value, isNear(3) && hand.isDown ? 3 : 0, dt, 1.2);
  worlds[3].tick(dt, tears[3].open, 0);
  // The star shines through before it comes.
  before = follow(before, tears[4].open > 0 ? 0.4 : upNext === 4 && state.since > 5 ? 1 : 0, dt, 0.8);
  hot = follow(hot, tears[4].open > 0.3 ? (isNear(4) ? 1 : 0.34) : 0, dt, 1.4);
  worlds[4].tick(dt, tears[4].open, before, hot);
  voice.glow.set({ loud: 0.10 * hot, frequency: 160 + 240 * hot, pan: panOf(keys[4].x) }, 0.5);
  // The seed
  worlds[5].tick(dt, tears[5].open, tears[5].since > 1.6);
  if (tears[5].open > 0.3 && worlds[5].grown.value > grownAt + 3.4 && worlds[5].grown.value < worlds[5].long) {
    grownAt = worlds[5].grown.value;
    sound.note("wood", [62, 66, 69, 71, 74, 78, 81, 83][Math.floor(grownAt / 3.4) % 8], { loud: 0.14, pan: Math.sin(grownAt) * 0.5, wet: 0.7 });
  }
  loose.done();

  // The one that is next breathes under the page, and a finger pushes.
  const hint = upNext >= 0 && state.isReady ? keys[upNext] : undefined;
  if (hand.isDown && hand.key < 0) paper.press.value.set(hand.page.x, hand.page.y, follow(paper.press.value.z, -0.7, dt, 14), 2.6);
  else if (hint) paper.press.value.set(hint.x, hint.y, (isCalm ? 0.12 : 0.30) * Math.max(0, Math.sin(time * 1.9)) ** 3 * smooth((film.idle - 2) / 3), 2.4);
  else paper.press.value.z *= 0.9;

  // Who does nothing is shown.
  const isFree = state.focus < 0 || state.since > DWELL[state.focus];
  if (state.isReady && !hand.isDown) {
    if (state.focus >= 0 && state.since > DWELL[state.focus] - 1.6 && upNext >= 0 && film.idle > 1.2) {
      overview(upNext);
      goal.lean = isCalm ? 0 : 0.09;
      goal.speed = 1.5;
      if (state.since > DWELL[state.focus]) state.focus = -1;
    }
    if (isFree && upNext >= 0 && film.idle > (state.torn === 0 ? 10 : 2.2) && state.since > (state.torn === 0 ? 0 : DWELL[lastFocus()] + 1.5)) tear(upNext);
  }
  now.far = follow(now.far, goal.far, dt, goal.speed);
  now.lean = follow(now.lean, goal.lean, dt, goal.speed);
  eye.to.x = follow(eye.to.x, goal.to.x, dt, goal.speed);
  eye.to.y = follow(eye.to.y, goal.to.y, dt, goal.speed);
  paper.dim.value = follow(paper.dim.value, state.focus >= 0 && tears[state.focus].open > 0.2 ? 0.62 : state.torn ? 0.20 : 0, dt, 1.4);
  const sway = isCalm || !state.torn ? 0 : 1;
  eye.at.set(eye.to.x + now.far * (hand.sx * 0.10 * Math.min(1, now.lean * 8) + 0.02 * sway * Math.sin(time * 0.31)), eye.to.y - now.far * (now.lean + hand.sy * 0.06 * Math.min(1, now.lean * 8) + 0.012 * sway * Math.sin(time * 0.43)), now.far);
}
let before = 0;
let hot = 0;
let grownAt = 0;
let lastOne = 0;
const lastFocus = () => (state.focus >= 0 ? (lastOne = state.focus) : lastOne);

// ------------------------------------------------------------------------------------------- the camera of the night
/** Keys of a flight: [seconds, at, to] in units. The way between them is round. */
function flight(list) {
  const slope = (i, k, j) => (i <= 0 || i >= list.length - 1 ? 0 : (list[i + 1][k][j] - list[i - 1][k][j]) / (list[i + 1][0] - list[i - 1][0]));
  return (t, at, to) => {
    let i = 0;
    while (i < list.length - 2 && t > list[i + 1][0]) i++;
    const [a, b] = [list[i], list[i + 1]];
    const long = b[0] - a[0];
    const s = clamp((t - a[0]) / long);
    [at, to].forEach((out, n) => {
      const k = n + 1;
      const p = [0, 1, 2].map((j) => {
        const [m0, m1] = [slope(i, k, j) * long, slope(i + 1, k, j) * long];
        return (2 * s ** 3 - 3 * s ** 2 + 1) * a[k][j] + (s ** 3 - 2 * s ** 2 + s) * m0 + (-2 * s ** 3 + 3 * s ** 2) * b[k][j] + (s ** 3 - s ** 2) * m1;
      });
      out.set(...p).multiplyScalar(EM);
    });
  };
}
const STEPS = PLACES.slice(0, 6);
function setFlights() {
  const wideBy = isTall ? 1.12 : 1;
  RISE = flight([
  [0, [ASK.x, ASK.y, askFar], [ASK.x, ASK.y, 0]],
  [5.5, [0, ASK.y - 0.3, askFar * 1.9], [0, ASK.y + 0.5, 0]],
  [9.5, [0.6, -16.5, 6.2], [0, -5.4, 0.8]],
  [13.5, [-1.6, -17.2 * wideBy, 3.0], [0, -2.5, 3.0]],
  [18, [-0.6, -21 * wideBy, 3.7], [0, 0, 4.0]],
  [25, [0.5, -23 * wideBy, 5.0], [0, 0, 4.1]],
]);
  CLIMB = flight([
  [0, [0.5, -23 * wideBy, 5.0], [0, 0, 4.1]],
  ...STEPS.map(([x, y, z, size], i) => {
    const far = (isTall ? 4.9 : 3.3) * (0.35 + 0.65 * size);
    const side = [0.9, -0.7, 0.7, 0.9, -0.8, 0.5][i];
    return [i + 1, [x + side, y - far, Math.max(z + 0.5, heightAt(x + side, y - far) + 0.5)], [x + side * 0.12, y, z + 0.52 * size]];
  }),
  [7.1, [0.9, -4.6, 8.9], [0.2, 3, 13.0]],
  [8.1, [0.3, -9.5, 8.8], [0, 0, isTall ? 13.4 : 13.9]],
  [9.6, [0, -24.5 * wideBy, 5.2], [0, 0, isTall ? 6.75 : 7.05]],
]);
}
const trip = { t: 0, climb: 0, speed: 1 };
// Where along the way each window stands, so that somebody can be there with us
const WAY = WAYS[0];
const stands = [0.1, ...STEPS.map(([x, y]) => {
  let [best, least] = [0, 9];
  for (let u = 0; u <= 1; u += 0.0025) {
    const p = along(WAY, u);
    const far = Math.hypot(p.x - x, p.y - y);
    if (far < least) [best, least] = [u, far];
  }
  return best;
})];
const ahead = { u: 0.1, lift: 0 };

function stepNight(dt) {
  if (state.act === "ask" || state.act === "rise") RISE(trip.t, eye.at, eye.to);
  else {
    // It goes gently from light to light and never through the ground.
    const target = state.act === "climb" ? state.goal : trip.climb;
    const pull = (target - trip.climb) * 1.15;
    trip.speed = follow(trip.speed, clamp(pull, -0.62, isCalm ? 0.4 : 0.52), dt, 2.6);
    if (state.act === "climb") trip.climb = clamp(trip.climb + trip.speed * dt, 0, 6);
    CLIMB(trip.climb, eye.at, eye.to);
    // From far away they are lights again.
    if (gold) gold.value = 1 - smooth(trip.climb - 6.6);
    const folded = 1 - smooth((trip.climb - 6.3) / 0.6);
    eye.at.x += hand.sx * EM * 0.35 * Math.min(1, trip.climb);
    eye.at.z += hand.sy * EM * 0.18 * Math.min(1, trip.climb);
    eye.at.z = Math.max(eye.at.z, (heightAt(eye.at.x / EM, eye.at.y / EM) + 0.32) * EM);
    STEPS.forEach((_, i) => {
      const near = smooth(1 - Math.abs(trip.climb - (i + 1)) / 0.85);
      panes[i] = Math.max(panes[i] * (1 - dt * 0.0), smooth(near * 1.6));
      if (panes[i] > 0.4 && !rung[i]) {
        rung[i] = true;
        voice.chord("piano", ["night", "open", "warm", "lift", "hope", "home"][i], { loud: 0.12, up: 12, gap: 0.13 });
        sound.mood(["night", "open", "warm", "lift", "hope", "home"][i], { loud: 0.45, open: 700 + i * 160, seconds: 2 });
      }
      climb.open(i, Math.max(panes[i] * folded, lamps * 0.16));
    });
    for (let i = 6; i < PLACES.length; i++) climb.open(i, lamps * mix(0.16, 1, folded * smooth((trip.climb - (i - 5.4) * 0.55) / 0.5)));
  }
  const k = clamp(trip.climb + 0.12, 0, 6);
  ahead.u = trip.climb > 6.4 ? 0.985 : mix(stands[Math.floor(k)], stands[Math.min(6, Math.floor(k) + 1)], k % 1) - 0.022;
  ahead.lift = state.isLit ? 1 : 0;
  climb.tick(dt, mountain.night.value > 0.35, lamps, eye.at, ahead);
}
const panes = STEPS.map(() => 0);
const rung = STEPS.map(() => false);
let lamps = 0;

// ------------------------------------------------------------------------------------------------- the picture
function draw() {
  if (!climb) return;
  const isPage = state.act === "page";
  camera.position.copy(eye.at);
  v1.copy(eye.to).sub(eye.at).normalize();
  const down = smooth((-v1.z - 0.55) / 0.42);
  camera.up.set(0, isPage ? 1 : down, isPage ? 0 : 1 - down).normalize();
  camera.lookAt(eye.to);
  camera.updateMatrixWorld();
  if (isPage) {
    paper.eye.value.copy(camera.position);
    const high = Math.min(now.far * HALF * 1.35, 60);
    paper.region.value.set(eye.to.x, eye.to.y + 1, high * Math.max(1, Math.min(film.W / film.H, 1.7)), high);
    page.castShadows(scene);
    print.shade.value = 0.34 * paper.dim.value;
    print.grain.value = 0.010 + 0.006 * paper.dim.value;
    print.mend.value = 0;
    show(scene, 0.26);
    placeButtons();
  } else {
    mountain.eye.value.copy(camera.position);
    const dark = mountain.night.value;
    v1.set(0, 0, 8.1 * EM).project(camera);
    climb.sky.hole.value.x = v1.x * (film.W / film.H);
    climb.sky.hole.value.y = v1.y;
    climb.veil.visible = climb.sky.shown.value > 0;
    if (climb.veil.visible) climb.paintClouds(camera, Math.ceil(mountain.pixels.value * mountain.shape.value), Math.ceil(mountain.pixels.value));
    print.shade.value = 0.45 * dark;
    print.mend.value = Math.max(dark, Math.min(1, mountain.rise.value * 20));
    print.grain.value = 0.010 + 0.008 * dark;
    show(night, mix(0.22, 0.50, dark), 0.75);
    if (state.act === "ask") placeAnswer();
    if (state.act === "dark") {
      const at = onScreen(0, 0, 8.1 * EM);
      lightIt.style.cssText = `left:${at.x - 44}px;top:${at.y - 44}px;width:88px;height:88px`;
      mine.style.bottom = `${film.H - at.y + Math.max(64, film.H * 0.11)}px`;
    }
  }
}
/** Where a point of the scene stands on the screen. */
function onScreen(x, y, z) {
  v2.set(x, y, z).project(camera);
  return { x: ((v2.x + 1) / 2) * film.W, y: ((1 - v2.y) / 2) * film.H };
}

// ------------------------------------------------------------------------------------------------- hands and keys
const button = (label, act) => {
  const one = Object.assign(document.createElement("button"), { type: "button" });
  one.setAttribute("aria-label", label);
  one.onclick = act;
  hands.append(one);
  return one;
};
const buttons = tears.map((_, i) => button(words.of("open")(/\*(.+?)\*/.exec(pages[language].text[i])[1]), () => tear(i)));
const step1 = button(words.of("climb"), () => up());
step1.hidden = true;
const lightIt = button(words.of("light"), () => (state.isLit = true));
lightIt.hidden = true;
let count = 0;
function placeButtons() {
  if (count++ % 6) return;
  keys.forEach(({ x, y, wide }, i) => {
    const p = onScreen(x, y, 0);
    const em = film.H / (2 * HALF * now.far);
    const w = Math.max(44, wide * em * 1.3);
    buttons[i].style.cssText = `left:${p.x - w / 2}px;top:${p.y - 22}px;width:${w}px;height:44px`;
    buttons[i].disabled = tears[i].goal >= 1 || !state.isReady;
  });
}
const ray = new THREE.Raycaster();
const ground = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
function onPage(event) {
  ray.setFromCamera(v2.set((event.clientX / film.W) * 2 - 1, 1 - (event.clientY / film.H) * 2, 0), camera);
  ray.ray.intersectPlane(ground, hand.page);
}
const wordAt = ({ x, y }, reach) => {
  let best = -1;
  let least = reach;
  keys.forEach((key, i) => {
    if (tears[i].goal >= 1) return;
    const d = Math.hypot(Math.max(0, Math.abs(x - key.x) - key.wide / 2), (y - key.y) * 1.2);
    if (d < least) [best, least] = [i, d];
  });
  return best;
};
canvas.addEventListener("pointerdown", (event) => {
  canvas.setPointerCapture(event.pointerId);
  hand.isDown = true;
  hand.start = { x: event.clientX, y: event.clientY, climb: state.goal, look: goal.to.y };
  hand.key = -1;
  if (state.act === "page" && state.isReady) {
    onPage(event);
    hand.moved = 0;
    // On a phone the words are small: whoever hits the paragraph means its word.
    hand.key = wordAt(hand.page, event.pointerType === "mouse" ? 3.2 : 4.6);
    if (hand.key >= 0) tear(hand.key, false);
    else if (!tears.some(({ open }, i) => open > 0.3 && Math.hypot(hand.page.x - keys[i].x, hand.page.y - keys[i].y) < keys[i].radius)) voice.crumple(panOf(hand.page.x));
  }
  if (state.act === "ask") answer.focus();
  if (state.act === "dark") state.isLit = true;
});
canvas.addEventListener("pointermove", (event) => {
  hand.x = (event.clientX / film.W) * 2 - 1;
  hand.y = 1 - (event.clientY / film.H) * 2;
  climb.sky.touch.value.set(hand.x * (film.W / film.H), hand.y, 1);
  if (state.act === "page") {
    onPage(event);
    if (event.pointerType === "mouse" || hand.isDown) hand.moved = 0;
    canvas.style.cursor = wordAt(hand.page, 1.2) >= 0 ? "grab" : "";
  }
  if (!hand.isDown || !hand.start) return;
  const [dx, dy] = [event.clientX - hand.start.x, event.clientY - hand.start.y];
  if (hand.key >= 0) {
    // The hand pulls the tear open; the farther, the wider.
    const far = Math.hypot(dx, dy) / (Math.min(film.W, film.H) * 0.22);
    const one = tears[hand.key];
    if (one.goal < 1) one.goal = Math.max(one.goal, Math.min(0.72, 0.2 + far * 0.55));
    if (far > 0.9) tear(hand.key);
  } else if (state.act === "page" && state.focus < 0 && Math.abs(dy) > 12) goal.to.y = clamp(hand.start.look + (dy / film.H) * goal.far * HALF * 2, sheet.low, 0);
  if (state.act === "climb") state.goal = clamp(hand.start.climb + (dy / film.H) * 2.4, 1, 6);
});
const letGo = () => {
  if (hand.key >= 0) tear(hand.key);
  if (state.act === "climb" && hand.start && Math.abs(state.goal - hand.start.climb) < 0.06) up();
  else if (state.act === "climb") state.goal = Math.round(state.goal + (state.goal > (hand.start?.climb ?? 0) ? 0.3 : -0.3));
  hand.isDown = false;
  hand.key = -1;
};
canvas.addEventListener("pointerup", letGo);
canvas.addEventListener("pointercancel", letGo);
addEventListener("wheel", (event) => {
  if (state.act !== "climb" || Math.abs(event.deltaY) < 4 || film.time < wheelAt) return;
  wheelAt = film.time + 0.7;
  state.goal = clamp(Math.round(state.goal) + (event.deltaY < 0 ? 1 : -1), 1, 6);
}, { passive: true });
let wheelAt = 0;
addEventListener("keydown", (event) => {
  if (document.activeElement === answer) return;
  if (state.act === "climb" && ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft"].includes(event.key)) state.goal = clamp(Math.round(state.goal) + (["ArrowUp", "ArrowRight"].includes(event.key) ? 1 : -1), 1, 6);
  if (state.act === "ask" && event.key.length === 1) answer.focus();
});
function up() {
  if (state.act === "climb") state.goal = Math.min(6, Math.floor(Math.max(state.goal, trip.climb + 0.35)) + 1);
}
answer.setAttribute("aria-label", words.of("write"));
answer.addEventListener("input", () => (film.touched(), voice.key()));
answer.addEventListener("keydown", (event) => {
  if (event.key === "Enter") state.isWritten = true;
  if (event.key === "Escape") event.preventDefault(), answer.blur();
});
function placeAnswer() {
  const p = onScreen(0, answerAt, 0);
  const em = film.H / (2 * HALF * askFar * EM);
  const size = Math.max(isTall ? 16 : 14, em * SMALL * 0.86);
  answer.style.cssText = `top:${p.y - size * 1.0}px;font-size:${size}px`;
  caret.style.cssText = `top:${p.y - size * 0.86}px;height:${size * 1.15}px`;
  const isAwake = document.activeElement === answer || answer.value;
  answer.classList.toggle("shown", state.isAsked);
  caret.classList.toggle("shown", Boolean(state.isAsked && !isAwake));
}

// ------------------------------------------------------------------------------------------------- the film
function enterNight() {
  state.act = "ask";
  samples(2);
  document.querySelectorAll("#hands button").forEach((one, i) => i < tears.length && (one.hidden = true));
  scene.clear();
}
async function askIt() {
  while (state.typed < question.reduce((sum, { many }) => sum + many, 0)) {
    type(state.typed + 1);
    if (state.typed % 2) voice.key();
    await film.wait(isCalm ? 0.01 : 0.052 + (Math.random() < 0.12 ? 0.10 : 0));
  }
  state.isAsked = true;
  film.idle = 0;
  await film.until(() => state.isWritten || film.idle > (answer.value ? 6 : document.activeElement === answer ? 16 : 7.5));
  state.answer = [...answer.value].filter((letter) => TYPED.includes(letter) || letter === " ").join("").trim().slice(0, 90);
  answer.blur();
  state.isAsked = false;
  if (state.answer) {
    setAnswer();
  }
  answer.classList.remove("shown");
  caret.classList.remove("shown");
}

async function rise() {
  state.act = "rise";
  voice.silence();
  await film.wait(2);
  // First a few answer, then everybody.
  voice.rustle.set({ loud: 0.05 }, 4);
  void film.during(9, (k) => {
    mountain.written.value = 1.2 * smooth(k * 5) + 23 * k ** 2.6;
    trip.t = 5.5 * smoother(k / 0.92) ;
    if (Math.random() < 0.25 * k + 0.03) sound.note("paper", [50, 57, 62, 64, 66, 69, 74][Math.floor(Math.random() * 7)], { loud: 0.05 + 0.08 * k, pan: Math.random() * 1.6 - 0.8, wet: 0.6 });
    voice.rustle.set({ loud: 0.03 + 0.10 * k, frequency: 2400 + 2200 * k });
  });
  await film.wait(3.4);
  void words.say("line", { seconds: 4.2 });
  sound.mood("tense", { loud: 0.35, open: 420, seconds: 3 });
  await film.wait(5.0);
  words.hush();
  voice.rustle.set({ loud: 0 }, 0.5);
  sound.hush(0.4);
  await film.wait(1.1);
  // Now it stands up.
  sound.thump({ note: 26, loud: 1, seconds: 3 });
  sound.air({ from: 140, to: 700, seconds: 5, loud: 0.34, attack: 2.4, q: 0.4, wet: 0.6 });
  for (let i = 0; i < 16; i++) sound.air({ from: 1500 + Math.random() * 3000, to: 700, seconds: 0.06, loud: 0.12, late: 0.4 + i * 0.27 + Math.random() * 0.2, attack: 0.003, pan: Math.random() * 1.6 - 0.8 });
  sound.mood("lift", { loud: 0.75, open: 900, seconds: 2.5 });
  sound.theme("piano", { beat: 1.15, loud: 0.42, answer: false, late: 1.4 });
  sound.theme("piano", { beat: 1.15, loud: 0.26, answer: false, late: 1.4, up: -12 });
  voice.wind.set({ loud: 0.05, frequency: 260 }, 3);
  const from = trip.t;
  await film.during(isCalm ? 7 : 9.5, (k, t) => {
    mountain.rise.value = smoother(clamp(k * 1.06));
    trip.t = mix(from, 16.5, smooth(k * 0.5) * 2 * 0.5 + k * 0.5 - 0.0);
    void t;
  });
  // The night runs down from the summit, and the paper is glass.
  document.body.classList.remove("paper");
  sound.mood("home", { loud: 0.6, open: 1500, seconds: 3 });
  [93, 90, 86, 83, 81, 78, 76, 74, 71, 69, 66, 64, 62, 57].forEach((note, i) => sound.note("glass", note, { loud: 0.13, late: 0.5 + i * 0.36, pan: Math.sin(i * 1.7) * 0.6, wet: 0.9 }));
  void film.during(6, (k) => (lamps = smooth((k - 0.45) / 0.55)));
  void film.during(9, (k) => (climb.sky.shown.value = smooth((k - 0.3) / 0.7)));
  const past = trip.t;
  await film.during(isCalm ? 5 : 7.5, (k) => {
    mountain.night.value = k < 1 ? smooth(k * 0.5) * 2 * 0.62 + 0.38 * k : 1;
    trip.t = mix(past, 25, smooth(k));
  });
  mountain.night.value = 1;
}

async function goUp() {
  state.act = "climb";
  step1.hidden = false;
  step1.style.cssText = "left:30%;top:20%;width:40%;height:50%";
  voice.wind.set({ loud: 0.035, frequency: 420 }, 3);
  state.goal = 1;
  void words.say("made", { seconds: 4 });
  let isSaid = false;
  for (;;) {
    film.idle = Math.min(film.idle, 100);
    const from = state.goal;
    await film.until(() => Math.abs(trip.climb - state.goal) < 0.05);
    if (trip.climb > 3.8 && !isSaid) {
      isSaid = true;
      void words.say("alone", { seconds: 3.6 });
    }
    if (state.goal >= 6 && trip.climb > 5.9) break;
    const since = film.time;
    await film.until(() => state.goal !== from || (film.idle > 2.6 && film.time - since > 2.3));
    if (state.goal === from && !hand.isDown) state.goal = Math.min(6, Math.round(from) + 1);
  }
  await film.wait(2.6);
  step1.hidden = true;
}

async function toTheSky() {
  state.act = "sky";
  const flow = (to, seconds) => {
    const from = trip.climb;
    return film.during(seconds, (k) => (trip.climb = mix(from, to, smoother(k))));
  };
  sound.mood("open", { loud: 0.6, open: 2200, seconds: 3 });
  for (let i = 0; i < 22; i++) sound.note("bell", [74, 78, 81, 83, 86, 88, 90, 93][Math.floor(Math.random() * 8)], { loud: 0.035, late: 1 + i * 0.36 + Math.random() * 0.3, pan: Math.random() * 1.8 - 0.9, wet: 1 });
  void words.say("sky", { seconds: 4 });
  await flow(8.1, 7);
  climb.sky.hole.value.z = 0.115;
  void film.during(5, (k) => (climb.sky.hole.value.w = smooth(k * 1.4 - 0.4)));
  await flow(9.6, 7.5);
  state.act = "dark";
  lightIt.hidden = false;
  void words.say("dark", { seconds: 4.4 });
  await film.until(() => state.isLit, 7.5);
  state.isLit = true;
  lightIt.hidden = true;
  mine.textContent = state.answer;
  words.hush();
  voice.silence();
  await film.wait(1.5);
  // One light more
  sound.thump({ note: 26, loud: 1, seconds: 3.4 });
  sound.mood("home", { loud: 0.85, open: 2600, seconds: 0.8 });
  voice.chord("piano", "home", { loud: 0.24, up: 12, gap: 0.05 });
  [67, 69, 64, 62].forEach((note, i) => [0, -12, 12].forEach((up_, k) => sound.note("piano", note + up_, { loud: [0.4, 0.24, 0.12][k], late: 1.1 + i * 0.95, wet: 0.8 })));
  void film.during(7, (k, t) => (mountain.pulse.value = k < 1 ? t * 4.4 : -1));
  void film.during(1.2, (k) => (climb.sky.hole.value.w = 1 - smooth(k)));
  await film.during(1.6, (k) => (mountain.star.value = isCalm ? smooth(k) : smooth(k * 1.8) * (1 + 0.55 * Math.sin(Math.min(1, k * 1.4) * Math.PI))));
  mountain.star.value = 1;
  // What was written is up there now.
  mine.classList.add("shown");
  await film.wait(state.answer ? 3 : 1.2);
  await words.say("name", { seconds: 3.4 });
  await words.say("yours", { seconds: 4 });
}

/** Goes on only as long as the page is what is shown. */
const stay = () => (state.act === "page" ? undefined : new Promise(() => {}));
async function play() {
  document.body.classList.add("paper");
  film.start();
  overview(0);
  eye.to.copy(goal.to);
  now.far = goal.far;
  await opening(film, { to: () => ({ ...onScreen(sheet.stop.x, sheet.stop.y, 0), size: 9 }), bend: 0.3 });
  await stay();
  page.more.setY(stopAt, 0);
  page.more.needsUpdate = true;
  state.isReady = true;
  state.since = 0;
  film.idle = Math.min(film.idle, 0.5);
  sound.mood("alone", { loud: 0.12, open: 300 });
  await film.until(() => state.torn > 0, 5);
  await stay();
  if (state.torn === 0) void words.say("touch", { seconds: Infinity });
  await film.until(() => state.torn > 0);
  await film.until(() => state.focus >= 0);
  await film.wait(5);
  await stay();
  if (state.focus >= 0 && state.torn < 3) await words.say("meant", { seconds: 3.4 });
  await film.until(() => tears[5].goal >= 1 && next() < 0 && state.since > DWELL[lastFocus()] - 1);
  // The whole page once more, before it is turned
  state.focus = -1;
  overview(keys.length - 1);
  goal.speed = 0.9;
  goal.lean = isCalm ? 0 : 0.16;
  sound.mood("home", { loud: 0.6, open: 1500, seconds: 2 });
  await film.until(() => worlds[5].grown.value >= worlds[5].long - 1, 9);
  await film.wait(4.2);
  voice.silence();
  state.isTurned = true;
  toTheBlank();
  goal.lean = 0;
  goal.speed = 1.05;
  await film.until(() => Math.abs(eye.to.y - blank) < 0.6, 8);
  state.torn = 0;
  const [y, far, lean, dim, x] = [eye.to.y, now.far, now.lean, paper.dim.value, eye.to.x];
  await film.during(0.9, (k) => {
    const e = smooth(k);
    eye.to.y = goal.to.y = mix(y, blank, e);
    eye.to.x = mix(x, 0, e);
    now.far = mix(far, askFar * EM, e);
    now.lean = mix(lean, 0, e);
    paper.dim.value = mix(dim, 0, e);
  });
  await fromTheQuestion();
}
async function fromTheQuestion() {
  enterNight();
  trip.t = 0;
  await askIt();
  await rise();
  await goUp();
  await toTheSky();
  await theEnd();
}
async function theEnd() {
  state.act = "end";
  mine.classList.remove("shown");
  void film.during(2.6, (k) => (mountain.star.value = 1 - 0.75 * smooth(k)));
  voice.wind.set({ loud: 0 }, 2);
  await words.end({ from: () => ({ ...onScreen(0, 0, 8.12 * EM), size: Math.min(film.W, film.H) * 0.12 }) });
  state.isOver = true;
}

globalThis.film = Object.assign(film, {
  state, tears, samples, mountain, trip, night, scene, eye, paper, hill,
  tear, onScreen, print, climb, words,
  /** For the tour: a jump into the middle. */
  jump(to) {
    skip();
    placeStar({ light: 0 });
    document.body.classList.toggle("paper", to === "ask");
    if (to === "ask") return void fromTheQuestion();
    enterNight();
    type(999);
    mountain.written.value = 30;
    mountain.rise.value = mountain.night.value = 1;
    lamps = 1;
    climb.sky.shown.value = 1;
    trip.t = 25;
    if (to === "climb") return void goUp().then(toTheSky).then(theEnd);
    trip.climb = 6;
    STEPS.forEach((_, i) => ((panes[i] = 1), (rung[i] = true)));
    return void toTheSky().then(theEnd);
  },
});
// These are made anew whenever the phone is turned.
Object.defineProperties(film, { worlds: { get: () => worlds }, keys: { get: () => keys } });
void play();
