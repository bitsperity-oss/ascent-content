// One Switch: a valley that hangs on one lamp, one command that ends it, and lamps that belong to those who carry them.
import { clamp, createFilm, follow, isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { SCALE, sound } from "../../shared/together/sound.js";
import { reach } from "../../shared/together/reach.js";
import { opening } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import { createValley, makeMeadow, meadowAt, PLACES, seatAt, THREE, WALL } from "../../shared/together/valley.js";
import { makeBox } from "./box.js";
import { makeCast } from "./cast.js";
import { createCord } from "./cord.js";
import { makeGather } from "./gather.js";
import { makeLines } from "./lines.js";
import { makePictures } from "./pictures.js";
import times from "./voice.json";
import { laugh, sing, voices } from "./voices.js";
import { WORDS } from "./words.js";

const $ = (id) => document.getElementById(id);
const valley = await createValley({ canvas: $("valley") });
const { camera, spread } = valley;
valley.scene.add(makeMeadow());

const state = { act: "begin", clicks: 0, given: 0, isOver: false };
const film = createFilm({ step, draw: (dt) => film.isBlind || valley.draw(dt), resize, highest: 1.5 });
const cast = makeCast(valley, film.isTall);
// On a small picture the glow of one lamp would lie over all of it.
if (Math.min(innerWidth, innerHeight) < 500) valley.lens.bloom = 0.19;
const cord = createCord({ onClick: click, onCreak: (k) => voices.creak(k) });
valley.scene.add(cord.group);
const gather = makeGather(valley, isCalm);
/** Where the three pictures stand: voice, money, together. */
const SPOTS = film.isTall
  ? [{ at: [-138, 268, -100], size: 62 }, { at: [142, 268, -100], size: 62 }, { at: [2, 268, -100], size: 62 }]
  : [{ at: [-340, 262, -100], size: 122 }, { at: [352, 262, -100], size: 122 }, { at: [5, 272, -100], size: 122 }];
const pictures = makePictures(valley, SPOTS, isCalm);
const lines = makeLines(valley, SPOTS);
const box = makeBox(valley);
const words = createWords(film, sound, WORDS, () => queueMicrotask(name));
const teller = createTeller(film, sound, words, times);
const { tell } = teller;
/** So many seconds after a line began, a part of it has been said. */
const said = (key, k) => film.wait(times[words.language][key] * k);

// ------------------------------------------------------------------------------------------------ camera

const hill = PLACES.hill;
/** eye, where it looks, how wide. The second row is for a phone held upright. */
const SHOTS = {
  evening: [[21, 101.6, 685, 6, 96, 0, 40], [20.4, 102.4, 688, 6, 72, 0, 54]],
  leaning: [[20.6, 101.2, 681, 6, 98, 0, 38], [20.2, 102, 684, 6, 74, 0, 52]],
  meadow: [[21.4, 96.15, 673.6, 19.6, 96.15, 660, 42], [20.6, 96.2, 674.2, 20.3, 95.2, 660, 50]],
  close: [[20.8, 95.95, 671.4, 19.9, 95.75, 660, 40], [20.3, 96.0, 672.4, 20.1, 95.0, 660, 47]],
  row: [[17.4, 96.7, 675.6, 16.9, 96.0, 660, 47], [18.1, 96.8, 680.6, 18.1, 95.0, 660, 56]],
  whole: [[21.6, 98.5, 681, 8, 112, 0, 47], [20.8, 98.8, 682, 8, 112, 0, 62]],
  s1: [[21.6, 98.5, 681, -120, 118, 0, 40], [20.8, 98.8, 682, -122, 122, 0, 42]],
  s2: [[21.6, 98.5, 681, 136, 118, 0, 40], [20.8, 98.8, 682, 140, 122, 0, 42]],
  s3: [[21.6, 98.5, 681, 8, 116, 0, 44], [20.8, 98.8, 682, 8, 122, 0, 42]],
  box: [[17.6, 96.02, 664.95, 17.37, 95.62, 663, 29], [17.45, 96.02, 665.3, 17.36, 95.42, 663, 40]],
  last: [[21.7, 97.3, 677, 12, 140, 0, 54], [20.9, 97.5, 678, 10, 130, 0, 70]],
  you: [[19.9, 95.95, 668.2, 19.4, 95.75, 660, 42], [19.4, 96.0, 668.9, 19.1, 95.2, 660, 48]],
};
/** A phone on its side: the words take more of the height, so everything stands higher. */
const LOW = {
  whole: [21.6, 98.5, 681, 8, 98, 0, 52],
  s1: [21.6, 98.5, 681, -100, 106, 0, 48],
  s2: [21.6, 98.5, 681, 116, 106, 0, 48],
  s3: [21.6, 98.5, 681, 8, 102, 0, 50],
  box: [17.6, 96.02, 664.95, 17.37, 95.47, 663, 33],
  meadow: [21.4, 96.15, 673.6, 19.6, 95.7, 660, 42],
  close: [20.8, 95.95, 671.4, 19.9, 95.3, 660, 42],
  you: [19.9, 95.95, 668.2, 19.4, 95.5, 660, 46],
};
const isLow = () => !film.isTall && film.H < 500;
const p3 = new THREE.Vector3();
const eye = new THREE.Vector3();
const to = new THREE.Vector3();
const view = [...SHOTS.evening[0]];
let flying = 0;
const parallax = { x: 0, y: 0, wx: 0, wy: 0 };
let shake = 0;
const shotOf = (name) => (isLow() && LOW[name]) || SHOTS[name][film.isTall ? 1 : 0];
let shot = "evening";
function cutTo(name) {
  shot = name;
  flying++;
  shotOf(name).forEach((n, i) => (view[i] = n));
}
async function fly(name, seconds, ease = smoother) {
  if (isCalm) {
    await film.during(0.7, (k) => (valley.lens.dark = Math.max(valley.lens.dark, k)));
    cutTo(name);
    await film.during(0.9, (k) => (valley.lens.dark = 1 - k));
    return;
  }
  const mine = ++flying;
  const from = [...view];
  shot = name;
  await film.during(seconds, (k) => {
    if (mine !== flying) return;
    const e = ease(k);
    shotOf(name).forEach((n, i) => (view[i] = mix(from[i], n, e)));
  });
}
function look(dt, time) {
  parallax.x = follow(parallax.x, parallax.wx, dt, 2);
  parallax.y = follow(parallax.y, parallax.wy, dt, 2);
  shake *= Math.exp(-dt * 7);
  const far = Math.hypot(view[0] - view[3], view[2] - view[5]);
  const calm = isCalm ? 0 : 1;
  const breath = calm * Math.min(1, far / 300);
  eye.set(view[0] + (parallax.x * 0.9 + Math.sin(time * 0.21) * 0.5) * calm * mix(0.12, 1, breath), view[1] + (Math.sin(time * 0.17 + 1) * 0.3 - parallax.y * 0.35) * calm * mix(0.08, 1, breath), view[2]);
  to.set(view[3] + parallax.x * far * 0.022 * calm, view[4] - parallax.y * far * 0.012 * calm + Math.sin(time * 57) * shake * far * 0.004, view[5]);
  camera.position.copy(eye);
  camera.lookAt(to);
  camera.fov = view[6];
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}
addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse") return;
  parallax.wx = (event.clientX / innerWidth) * 2 - 1;
  parallax.wy = (event.clientY / innerHeight) * 2 - 1;
});

// ------------------------------------------------------------------------------------------------ what stands in the picture

/** Words that belong to a thing in the picture: `put` says where the thing is, `text` what stands there, read again when the language changes. */
const labels = [];
function label(put, text, className = "") {
  const box_ = Object.assign(document.createElement("p"), { className: `label ${className}` });
  document.body.append(box_);
  const one = { box: box_, put, text };
  labels.push(one);
  fill(one);
  lay();
  requestAnimationFrame(() => requestAnimationFrame(() => one.isGone || box_.classList.add("shown")));
  return one;
}
const fill = ({ box: box_, text }) => box_.replaceChildren(...text().map((line, i) => Object.assign(document.createElement(i ? "small" : "b"), { textContent: line })));
function quiet(...all) {
  for (const one of all) {
    if (!one || one.isGone) continue;
    one.isGone = true;
    one.box.classList.replace("shown", "gone") || one.box.classList.add("gone");
    setTimeout(() => (one.box.remove(), labels.splice(labels.indexOf(one), 1)), 700);
  }
}
/** A label that stands so many pixels over a place in the valley. `side` moves it by its own width. */
const over = (place, up = 0, side = 0) => () => {
  const p = place();
  return { ...valley.project(p.x, p.y, p.z), up, side };
};
const spot = (x, y, z) => () => p3.set(x, y, z);
const head = (one) => () => one.head(p3);
function lay() {
  for (const { box: box_, put } of labels) {
    const { x, y, up = 0, side = 0 } = put();
    const half = box_.offsetWidth / 2;
    const at = x + side * half;
    box_.style.transform = `translate(${clamp(at, half + 10, Math.max(half + 10, film.W - half - 10))}px, ${y - up}px) translate(-50%, -100%)`;
  }
}
function name() {
  if (!words.of) return;
  labels.forEach(fill);
}

// ------------------------------------------------------------------------------------------------ world

/** What is on its way to its value by itself. */
const go = { cord: 0, hour: 21.15, sky: 15.2, lamp: 1, stars: 1, exposure: 1, night: 0, breath: 0 };
let clockRuns = false;
let joyful; // the ring of joy: { x, z, far, strong, speed }
let counted = 0;
let rung = 0;

function step(dt, time) {
  valley.step(dt);
  valley.setHour(go.hour);
  valley.setSky(go.sky);
  valley.stars = go.stars;
  valley.lens.exposure = go.exposure;
  valley.lamp = go.lamp * (go.lamp > 0.05 ? 1 + Math.sin(time * 31) * 0.012 : 1);
  if (clockRuns) valley.now += dt;
  if (joyful) {
    joyful.far += joyful.speed * dt;
    joyful.strong = joyful.far > joyful.end ? joyful.strong * Math.exp(-dt * 1.1) : joyful.strong;
    valley.joy(joyful.x, joyful.z, joyful.far, joyful.strong);
    if (joyful.strong < 0.01) joyful = undefined;
  }
  look(dt, time);
  cord.light.set(0.25, 0.15, 0.072).multiplyScalar(go.cord);
  valley.world.cable.value = 1 - 0.75 * go.night;
  cast.step(dt, go.breath);
  cord.step(dt, camera);
  voices.step(dt, go.night);
  lines.step();
  pictures.step();
  // One glass note for each light, as long as one can still tell them apart
  const now = clockRuns ? spread.count() : 0;
  if (now > counted) {
    rung += dt;
    if (time - state.lastNote > (counted < 40 ? 0.05 : 0.085) || !state.lastNote) {
      state.lastNote = time;
      const high = Math.min(1, now / 2600);
      const note = SCALE[Math.min(SCALE.length - 1, Math.floor(6 + high * 11 + Math.random() * 4))];
      sound.note("glass", note, { loud: mix(0.10, 0.035, Math.min(1, now / 700)), pan: Math.random() * 1.4 - 0.7, wet: 0.9 });
    }
    counted = now;
  }
  lay();
}
function resize(size) {
  valley.resize(size);
  if (!cord) return;
  cord.fit(size.W, size.H);
  shotOf(shot).forEach((n, i) => (view[i] = n));
}
function gift(one) {
  cast.light(one);
  state.given++;
  const note = [69, 71, 66, 78, 81, 83, 86, 88][state.given - 1] ?? 90;
  voices.match();
  sound.note("glass", note, { loud: 0.3, pan: 0.2, late: 0.05 });
  sound.note("glass", note - 12, { loud: 0.14, late: 0.05 });
}

// ------------------------------------------------------------------------------------------------ the switch

function click() {
  state.clicks++;
  cord.nudge(0.004);
  shake = isCalm ? 0 : 1;
  voices.clack(state.act === "command");
  if (state.act !== "command") return;
  voices.relays();
  state.broken = voices.broken;
  voices.evening(false);
  sound.hush(0.02);
  void dark();
}
async function dark() {
  state.act = "dark";
  // The thread in the glass glows on for a moment. The dark needs one second to the last window.
  void film.during(0.09, (k) => (go.lamp = 1 - k));
  void film.during(0.5, (k) => (lines.hang.strong.value = 0.4 * (1 - k)));
  void film.during(2.6, (k) => (valley.world.lampWarmth.value = mix(1.6, 0.0, k ** 0.5)));
  await film.during(isCalm ? 1.6 : 1.15, (k) => (valley.wave = 1 + 940 * k ** 1.35));
  valley.wave = 9999;
  state.isDark = true;
}

// ------------------------------------------------------------------------------------------------ the film

/** Beside the rope, over the bead. */
const beadAt = () => {
  const { x, y, size } = cord.where(camera, film.W, film.H);
  return film.isTall ? { x: x - 12, y: y - size * 2.4, side: -1 } : { x: x + 18, y: y - size * 1.7, side: 1 };
};
/** What everybody does online, as long as the lamp burns. */
const TALK = film.isTall
  ? [["one", [-150, 92, -60], 1.6], ["two", [-95, 26, 10], 4.2]]
  : [["one", [-400, 104, -120], 1.6], ["two", [-210, 46, -10], 3.4], ["three", [500, 92, -90], 5]];
const DOING = film.isTall
  ? [["photos", [-160, 78, -70]], ["chats", [-120, 14, 20]]]
  : [["photos", [-390, 92, -120]], ["chats", [-190, 44, -10]], ["work", [120, 112, -190]], ["shopping", [450, 88, -90]]];

/** An edit on the light. The next time we stand here a bridge will span the gorge. */
async function bakery() {
  const view = reach(film, { close: 1, opacity: 1, minutes: true });
  state.act = "bread";
  teller.ready("bread", "detour", "plan");
  void sound.cue("first-light", { late: 1.4 });
  sound.mood("alone", { loud: 0.16, open: 340 });
  await opening(film, { to: view.light, hold: 0.5, seconds: 1.6 });
  void sound.cue("tray", { pan: 0.18 });
  await film.wait(1.09);
  void sound.cue("stream");
  const warm = tell("bread");
  await film.wait(teller.at("bread", words.language === "de" ? "Drüben" : "Across"));
  void view.pan("close", 0, times[words.language].bread * 0.88 + 1.8, smoother);
  await warm;
  state.act = "detour";
  const walk = tell("detour", { rest: 0.78 });
  await film.wait(1.6);
  void view.pan("way", 1, times[words.language].detour * 0.58);
  await walk;
  state.act = "plan";
  const paper = tell("plan", { rest: 0.7 });
  void sound.cue("nib", { duration: 3.6, fade: 0.32 });
  await film.wait(teller.at("plan", words.language === "de" ? "Steg" : "footbridge"));
  await view.pan("ink", 1, 2.8);
  await film.wait(0.7);
  void sound.cue("page", { level: 0.83 });
  await Promise.all([paper, view.fade(0, 1.6)]);
  view.remove();
}

/** One switch feeds the entire valley. */

async function outage() {
  cutTo("evening");
  cord.now(true);
  teller.ready("outage", "command", "hang");
  sound.mood("open", { loud: 0.22, open: 420 });
  await bakery();
  voices.sea(0.8);
  voices.evening(true);
  void film.during(24, (k) => !state.isDark && (go.hour = mix(21.0, 21.32, k)));
  state.act = "outage";
  void fly("leaning", 18, smooth);
  // What hangs on the lamp: the light runs along the cables to the houses.
  lines.hang.tint.value.set(1, 0.66, 0.32);
  lines.hang.pulses.value = 1;
  void film.during(5, (k) => ((lines.hang.grown.value = smooth(k)), (lines.hang.strong.value = 0.4 * smooth(k * 2)), (valley.world.current.value = smooth(k))));
  const all = [label(over(spot(PLACES.mast.x, PLACES.mast.lamp + 16, PLACES.mast.z), film.isTall ? 26 : 34, film.isTall ? -0.45 : 0), () => [words.of("company"), words.of("apps")], "gold")];
  const talk = TALK.slice(0, isLow() ? 2 : 3).map(async ([key, at, late]) => {
    await film.wait(late);
    if (state.isDark) return;
    sound.note("wood", 74 + late, { loud: 0.12, pan: at[0] / 600 });
    all.push(label(over(spot(...at), 6), () => (state.isDark ? [words.of("talk")[key], words.of("notSent")] : [words.of("talk")[key]]), "talk"));
  });
  await tell("outage", { rest: 0.35 });
  await Promise.all(talk);

  state.act = "command";
  const long = times[words.language].command;
  void film.wait(long * 0.18).then(() => {
    cord.nudge(0.006);
    // On a phone there is no room for both.
    if (film.isTall) quiet(all[0]);
    all.push(label(beadAt, () => [words.of("wrong")], "bad"));
  });
  void film.wait(long - 0.95).then(() => cord.pull(film));
  void tell("command", { rest: 1.3 });
  await film.until(() => state.isDark);
  for (const one of all.filter(({ box: box_ }) => box_.classList.contains("talk"))) {
    one.box.classList.add("lost");
    fill(one);
  }
  quiet(all[0]);
  await film.wait(2.4);
  quiet(...all);
}
/** Not only that one company: nearly everything hangs like this. */
async function hang() {
  state.act = "hang";
  teller.ready("own", "pass");
  const dusk = go.hour;
  void film.during(5, (k) => (go.hour = mix(dusk, 24, smooth(k))));
  void film.during(4, (k) => {
    go.night = smooth(k);
    go.cord = 0.75 * smooth(k);
    go.stars = 0.9 * smooth(k) ** 1.6;
    go.exposure = mix(1, 1.55, smooth(k));
  });
  void film.during(isCalm ? 3 : 12, (k) => (go.sky = mix(15.2, 17.7, smooth(k) ** 0.8)));
  sound.mood("night", { loud: 0.4, open: 260, seconds: 3 });
  lines.hang.tint.value.set(0.42, 0.56, 1);
  lines.hang.pulses.value = 0;
  void film.during(3.4, (k) => ((lines.hang.grown.value = smooth(k)), (lines.hang.strong.value = 0.62 * smooth(k * 3))));
  const all = [];
  const talk = DOING.map(async ([key, at], i) => {
    await film.wait(1.1 + i * 0.55);
    sound.note("wood", 57 + i * 2, { loud: 0.14, pan: at[0] / 600 });
    all.push(label(over(spot(...at), 4), () => [words.of("doing")[key]], "cold"));
  });
  const line = tell("hang", { rest: 0.5 });
  await said("hang", 0.68);
  all.push(label(beadAt, () => [words.of("somebody")], "bad"));
  cord.nudge(0.003);
  voices.creak(0.6);
  await Promise.all([line, ...talk]);
  quiet(...all);
}
/** A lamp of one's own. */
async function own() {
  state.act = "own";
  teller.ready("nobody", "three");
  cord.show(false);
  void film.during(1.4, (k) => (lines.hang.strong.value = 0.62 * (1 - k)));
  const line = tell("own", { rest: 0.2 });
  stand();
  cast.nora.pose("stand", 1, { seconds: 0.5 });
  cast.amara.pose("stand", 1, { seconds: 0.5 });
  void film.during(3, (k) => ((go.exposure = mix(1.55, 1.1, smooth(k))), (go.cord = 0.75 * (1 - k))));
  void fly("meadow", 2.8);
  await said("own", 0.38);
  cast.light(cast.nora);
  voices.match();
  sound.note("glass", 74, { loud: 0.3, late: 0.12 });
  sound.note("glass", 81, { loud: 0.12, late: 0.2 });
  sound.mood("warm", { loud: 0.4, open: 620, seconds: 2 });
  cast.nora.pose("lift", 0.35);
  const mine = label(over(head(cast.nora), film.isTall ? 26 : 30, film.isTall ? -0.35 : isLow() ? -0.5 : -0.15), () => [words.of("yours")], "gold");
  await said("own", 0.3);
  cast.amara.lookAt(cast.nora.group);
  cast.nora.lookAt(cast.amara.group);
  cast.amara.pose("reach", 0.5);
  cast.jonas.over("lift", 0.35);
  cast.row[0].over("lift", 0.35);
  state.act = "pass";
  void fly("close", 5, smooth);
  await line;

  const second = tell("pass", { rest: 0.5 });
  await film.wait(0.35);
  state.isPassed = true;
  await hand2(cast.nora, cast.amara);
  cast.nora.pose("lift", 0.35);
  const hers = label(over(head(cast.amara), film.isTall ? 34 : isLow() ? 26 : 44, film.isTall ? 0.3 : isLow() ? 0.6 : 0.15), () => [words.of("neighbour")], "gold");
  await second;
  quiet(mine, hers);
}
/** From hand to hand, and one that goes out. */
async function nobody() {
  state.act = "nobody";
  void fly("row", 2.8);
  sound.mood("lift", { loud: 0.45, open: 800, seconds: 4 });
  cast.amara.lookAt(cast.jonas.group);
  const [one, two, small, four] = cast.row;
  void hand2(cast.amara, cast.jonas, 0.7).then(() => hand2(cast.jonas, cast.ida, 0.7));
  void film.wait(0.5).then(() => gift(cast.child));
  // The path: it goes on where nobody looks.
  valley.now = 0;
  clockRuns = true;
  Object.assign(spread.pace, { from: 0.4, speed: 9, double: 99, most: 10 });
  spread.give(cast.near[0].i, 2.2);
  for (const [giver, taker] of [[cast.nora, one], [one, two], [two, small], [small, four]]) {
    giver.lookAt(taker.group);
    taker.lookAt(giver.group);
    if (taker === small) taker.over("reach", 0.8);
    else taker.pose("reach", 0.7, { seconds: 0.3 });
    await hand2(giver, taker, 0.55);
    if (taker === small) taker.over("lift", 0.5);
    else taker.pose("lift", 0.45);
    giver.lookAt(null);
  }
  await film.wait(0.25);
  // One goes out, all others burn on.
  const line = tell("nobody", { rest: 0.6 });
  await film.wait(teller.at("nobody", words.language === "de" ? "Lampe" : "light"));
  one.wanted = 0;
  state.isOut = true;
  sound.air({ from: 1400, to: 300, seconds: 0.5, loud: 0.12, attack: 0.02 });
  sound.note("wood", 45, { loud: 0.25 });
  const out = label(over(head(one), 22), () => [words.of("out")], "cold");
  await line;
  quiet(out);
  one.pose("reach", 0.7, { seconds: 0.3 });
  cast.nora.lookAt(one.group);
  void hand2(cast.nora, one, 0.6).then(() => one.pose("lift", 0.45));
  await film.wait(0.5);
  for (const each of cast.all) each.lookAt(null);
}
/** What should hang on nobody's cord, and three steps that cut them loose. */
async function steps() {
  state.act = "three";
  teller.ready("stepOne", "stepTwo", "stepThree", "name");
  sound.mood("night", { loud: 0.45, open: 420, seconds: 2 });
  void fly("whole", 3);
  void film.during(2.5, (k) => (go.stars = mix(0.9, 0.14, smooth(k))));
  void film.during(2, (k) => (go.exposure = mix(1.1, 1.15, k)));
  void film.wait(1.3).then(() => {
    void film.during(1.8, (k) => (pictures.come.value = smooth(k)));
    lines.three.strong.value = 0.9;
    void film.during(2, (k) => (lines.three.grown.value = smooth(k)));
  });
  await tell("three", { rest: 0.3 });
  const fall = ["x", "y", "z"];
  const seeds = [[[-150, -40], [-260, -150], [-380, -60], [-460, -230], [-190, -330]], [[180, 6], [260, -140], [370, -70], [450, -230], [210, -330]], []];
  const chords = ["warm", "lift", "hope"];
  const notes = [[62, 69, 74], [66, 71, 78], [69, 74, 81]];
  const all = [];
  for (const [i, key] of ["stepOne", "stepTwo", "stepThree"].entries()) {
    state.act = key;
    teller.steps(["s1", "s2", "s3"], i + 1);
    void fly(`s${i + 1}`, 2.2);
    const line = tell(key, { rest: 0.7 });
    await film.wait(0.35);
    // Its cord comes off, and then it shines by itself.
    sound.note("string", 38 + i * 2, { loud: 0.1, long: 0.3 });
    sound.air({ from: 2400, to: 500, seconds: 0.25, loud: 0.16, attack: 0.002 });
    void film.during(1.4, (k, t) => (lines.three.falls.value[fall[i]] = t));
    void film.during(isCalm ? 1 : 2.2, (k) => (pictures.lit[fall[i]] = k));
    sound.mood(chords[i], { loud: 0.55, open: 900 + i * 200, seconds: 0.8 });
    notes[i].forEach((note, k) => sound.note("glass", note, { loud: 0.22, late: 0.25 + k * 0.22, pan: [-0.4, 0.4, 0][i] }));
    // Its part of the valley: a few light their own, and then from one to the next.
    Object.assign(spread.pace, { from: valley.now, speed: 26, double: 1.1, most: 170 });
    seeds[i].forEach(([x, z], k) => spread.give(spread.nearest(x, z, i ? 1 : -1), valley.now + 0.15 + k * 0.22));
    if (i === 2) joyful = { x: 0, z: -120, far: 0, strong: 0.9, speed: isCalm ? 900 : 260, end: 700 };
    const { at: [x, y, z], size } = SPOTS[i];
    quiet(all.at(-1));
    await film.wait(0.7);
    all.push(label(over(spot(x, y - size * 1.05, z), -26), () => [words.of("things")[i]], "gold"));
    await line;
  }
  teller.noSteps();
  quiet(...all);
}
/** The name, the small computer at home, and how they all meet. */
async function called() {
  state.act = "name";
  teller.ready("take", "next");
  sound.mood("home", { loud: 0.55, open: 1000, seconds: 2 });
  void fly("whole", 2);
  const mark = label(() => ({ x: film.W / 2, y: film.H * (film.isTall ? 0.17 : isLow() ? 0.15 : 0.125) }), () => ["bitsperity"], "mark");
  sound.theme("glass", { beat: 0.5, loud: 0.16, answer: false });
  const line = tell("name", { rest: 0.9 });
  await said("name", 0.2);
  state.act = "box";
  quiet(mark);
  void film.during(1.5, (k) => (box.light.value = smooth(k)));
  void film.during(2, (k) => (go.exposure = mix(1.15, 1.05, k)));
  await fly("box", 1.9);
  const all = [
    label(over(() => p3.copy(box.at(box.computer, 0.045)), film.isTall ? 16 : 26, film.isTall ? 0.05 : 0.15), () => [words.of("computer")], "gold"),
    label(over(() => p3.copy(box.at(box.book, 0.045)), film.isTall ? 16 : 26, film.isTall ? -0.3 : -0.15), () => [words.of("book")]),
  ];
  await film.wait(Math.max(1.7, times[words.language].name * 0.27));
  quiet(...all);
  state.act = "net";
  void fly("whole", 2.4);
  void film.during(2, (k) => ((go.exposure = mix(1.05, 1.2, k)), (go.stars = mix(0.14, 0.75, smooth(k)))));
  void film.during(2.5, (k) => (pictures.strong.value = mix(1, 0.55, smooth(k))));
  lines.net.strong.value = 0.5;
  sound.mood("hope", { loud: 0.6, open: 1300, seconds: 2 });
  void film.during(isCalm ? 1 : 4.5, (k) => (lines.net.grown.value = smooth(k)));
  await line;
}
/** The cord once more. */
async function again() {
  state.act = "again";
  cord.show(true);
  void film.during(1.4, (k) => (go.cord = k));
  void film.during(1.3, (k) => ((lines.net.strong.value = mix(0.5, 0.3, k)), (pictures.strong.value = 0.55 * (1 - smooth(k)))));
  await film.wait(1.1);
  const old = label(beadAt, () => [words.of("again_")], "bad");
  await film.wait(1.2);
  await cord.pull(film);
  sound.hush(0.03);
  // Nothing goes out.
  await film.wait(1.7);
  quiet(old);
  cord.cut();
  await film.wait(0.7);
  laugh({ loud: 0.3, pan: -0.25, base: 285, many: 7 });
  laugh({ loud: 0.18, pan: 0.5, base: 170, late: 0.6, many: 5 });
  await film.wait(0.9);

  // She goes on where it broke off, and then they all sing.
  state.act = "take";
  cast.amara.pose("sing");
  sound.thump({ note: 38, loud: 0.5, seconds: 2 });
  joyful = { x: hill.x, z: hill.z, far: 0, strong: 0.8, speed: isCalm ? 900 : 430, end: 2100 };
  sound.mood("home", { loud: 0.95, open: 2200, seconds: 1.2 });
  const rest = sing({ to: undefined, from: state.broken || 5, beat: 0.62, loud: 0.17 });
  void film.wait(Math.min(2.6, rest * 0.82)).then(() => voices.choir());
  for (const one of cast.each) one.over("lift", 1);
  void film.during(1.6, (k) => ((go.breath = smooth(k)), (go.stars = mix(0.75, 0.95, k))));
  void film.during(6, (k) => (go.sky = mix(17.7, 18.1, smooth(k))));
  void fly("last", 6);
  await film.wait(1.2);
  await tell("take", { rest: 2.6 });
}
/** What the next film answers. */
async function question() {
  state.act = "next";
  sound.mood("open", { loud: 0.45, open: 700, seconds: 2 });
  void film.during(1.5, (k) => ((go.breath = 1 - smooth(k)), (lines.net.strong.value = 0.3 * (1 - k)), (go.exposure = mix(1.2, 1, k))));
  for (const one of cast.each) one.over("lift", 0.4);
  void fly("you", 2.6);
  const line = tell("next", { rest: 1.1 });
  await film.wait(1.7);
  const you = label(() => {
    const p = cast.nora.head(p3);
    return { ...valley.project(p.x, p.y + 0.16, p.z), up: 14 };
  }, () => [words.of("you"), words.of("account")], "gold");
  await line;
  quiet(you);
  state.isOver = true;
  // What was counted goes into the last page, in place, because the words already hold on to these lists.
  for (const [language, one] of Object.entries(WORDS)) one.truth_.forEach((text, i, all) => {
    if (typeof text === "function") all[i] = text({ many: (spread.count() + cast.each.length).toLocaleString(language), hands: spread.longest + 5 });
  });
  void fly("last", 3.4);
  await intoTheStar();
  await words.end({ from: () => ({ ...star(), size: star().size * 0.42 }) });
  state.act = "end";
}

/** Where the star stands at the end: 50 % and 42 %. */
const star = () => ({ x: film.W / 2, y: film.H * 0.42, size: Math.min(film.W, film.H) * 0.3 });
/** All lights leave the valley and become the star that every film of the series ends and begins with. */
async function intoTheStar() {
  const seconds = isCalm ? 2.4 : 4.6;
  const long = isCalm ? 1.2 : 2.3;
  clockRuns = false;
  const near = [...cast.each.map((one) => one.lantern.position(new THREE.Vector3())).reverse()];
  const clockAt = gather.begin(spread.at, near, seconds, long);
  const bright = go.exposure;
  sound.mood("home", { loud: 0.55, open: 900, seconds: 4 });
  let rung = 0;
  await film.during(seconds + long * 0.72, (k, t) => {
    gather.step(t, film.W, film.H, star().x, star().y);
    valley.now = Math.min(valley.now, t < seconds * 0.92 ? clockAt(t) : -1);
    const dim = smooth(clamp(t / seconds));
    gather.heart.value = (smooth(clamp((t - long * 0.6) / seconds)) * 1.5) / mix(1, 0.10, dim);
    go.exposure = bright * mix(1, 0.10, dim);
    go.stars = 0.95 * mix(1, 0.35, dim);
    gather.strong.value = (0.85 / mix(1, 0.10, dim)) * mix(1, 0.5, dim);
    if (t > seconds * 0.8) cast.each.forEach((one, i) => t > seconds * (0.86 + (cast.each.length - 1 - i) * 0.016) && (one.wanted = 0));
    // Up the scale, higher and closer together
    const step_ = Math.floor((t / (seconds + long * 0.7)) ** 1.5 * 22);
    if (step_ > rung) {
      rung = step_;
      sound.note("glass", SCALE[Math.min(SCALE.length - 1, 3 + Math.floor(rung * 0.72))], { loud: 0.07 + rung * 0.004, pan: rung % 2 ? 0.4 : -0.4, wet: 1 });
    }
  });
}

/** They get up from the wall and stand there with lanterns that are out. */
function stand() {
  const { nora, amara } = cast;
  const [a, b] = film.isTall ? [19.35, 21.15] : [18.9, 21.5];
  nora.group.position.set(a, meadowAt(a, 663.9), 663.9);
  amara.group.position.set(b, meadowAt(b, 663.3), 663.3);
  nora.group.rotation.y = 0.75;
  amara.group.rotation.y = -0.9;
  // The small one sits on the wall
  const { row } = cast;
  const seat = seatAt((12.5 - WALL.from.x) / (WALL.to.x - WALL.from.x));
  row[2].group.position.set(seat.x, meadowAt(seat.x, seat.z), seat.z);
  row[2].pose("sit", 1, { seat: WALL.high, seconds: 0.01 });
  nora.pose("stand", 1, { seconds: 0.01 });
  amara.pose("stand", 1, { seconds: 0.01 });
  // The child goes to the others, away from the little computer
  const c = film.isTall ? 24.6 : 23;
  cast.child.group.position.set(c, meadowAt(c, 661.4), 661.4);
  cast.jonas.group.position.set(film.isTall ? 22.4 : 24.4, meadowAt(24.4, 661), 661);
  cast.take();
}
/** One lights the lantern of the other. */
async function hand2(from, one, seconds = 0.95) {
  if (one.wanted) return;
  const { spark } = cast;
  const [a, b] = [new THREE.Vector3(), new THREE.Vector3()];
  from.lantern.position(a);
  spark.at.copy(a);
  spark.light = spark.wanted = 1;
  await film.during(seconds, (k) => {
    if (one.wanted) return;
    one.lantern.position(b);
    spark.at.lerpVectors(a, b, smoother(k));
    spark.at.y += Math.sin(k * Math.PI) * 0.22;
  });
  spark.wanted = 0;
  if (!one.wanted) gift(one);
}

globalThis.film = film;
globalThis.stage = { state, valley, cast, cord, go, view, SHOTS, SPOTS, lines, pictures, box, cutTo, words, sound, gather };
document.fonts?.load?.("400 24px Fraunces").catch(() => {});
film.start(valley.renderer);
await outage();
await hang();
await own();
await nobody();
await steps();
await called();
await again();
await question();
