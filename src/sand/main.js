// The story: what stands in the picture at which sentence.
import * as THREE from "three";
import { clamp, follow, isCalm, mix, outBack, outCubic, smooth } from "../../shared/together/film.js";
import { sound } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { camera, canvas, renderer, sky, world } from "./stage.js";
import { archive, printPhoto } from "./photograph.js";
import { bedAt, mark, outer, sea } from "./beach.js";
import { act, crab, film, flyTo, ghost, ghostWrite, grains, gulls, HIGH, isLow, jonas, laid, jumpTo, long, others, paper, pointAt, POST, posted, rays, stick, teller, tide, TOWER, tower, ufo, WIDE, words, written } from "./play.js";
import { card, change, label, make, nameAgain, press, putAway, quiet } from "./labels.js";
import { DRAWN, lettering, widthOf } from "./letters.js";
import { noises } from "./noises.js";
import { spray } from "./crew.js";
import { room, SOCKET } from "./room.js";

const { wait } = film;
const { tell } = teller;
const STEPS = ["s1", "s2", "s3"];
const says = (key) => () => words.of(key);
function later(seconds, fn) {
  void wait(seconds).then(fn);
}

/** What Tomás left there, in the language of the person. */
function neighbours() {
  const { x, z, size, how } = act.other;
  const line = words.of("bread_");
  for (const one of lettering(line, x, z + size * 0.4, Math.min(size, 2.6 / widthOf(line)), { deep: 1.35, tilt: -0.05 })) for (let i = 1; i < one.length; i++) mark(...one[i - 1], ...one[i], how);
}

// ------------------------------------------------------------------------------------------------------------------ the tower and its light
const foot = new THREE.Vector3();
/** How far the lighthouse has come out of the sand, from 0 to 1. It is whole from the start, and only becomes bigger. */
let grown;
function shine(dt) {
  if (grown !== undefined) {
    ufo.size = Math.max(0.001, grown);
    ufo.at.set(foot.x, foot.y + HIGH * grown, foot.z);
    tower.head.value.copy(ufo.at);
    tower.foot.value.copy(foot);
    tower.wide.value.set(WIDE[0] * grown, WIDE[1] * grown);
    sea.tower.value.set(foot.x, foot.z, WIDE[0] * grown, grown);
    world.pool.value.set(foot.x, foot.z, tower.wide.value.x, grown * 0.55);
  }
  world.lampAt.value.copy(ufo.lampAt);
  if (crab.isUp) Object.assign(crab, brim());
  if (rays.all.visible) {
    rays.all.position.copy(ufo.lampAt);
    rays.all.rotation.y = rays.turn.value;
    world.beams.value.set(rays.turn.value + Math.PI / 2, rays.power.value);
  }
  tower.scroll.value -= dt * (act.climb ?? 0);
}
const seatOnBrim = new THREE.Vector3();
function brim() {
  const { x, y, z } = seatOnBrim.set(Math.sin(0.62) * 1.42, 0.66, Math.cos(0.62) * 1.42).applyEuler(new THREE.Euler(ufo.all.rotation.x, 0, ufo.all.rotation.z)).multiplyScalar(ufo.size).add(ufo.at);
  return { x, y, z };
}
/** The crab runs to the place where something stirs. What comes up there lifts it. */
async function ride(seconds) {
  const { x, z } = crab;
  crab.isHeld = true;
  crab.go = undefined;
  noises.scuttle(0);
  await film.during(seconds, (k) => {
    const e = smooth(k);
    crab.x = mix(x, foot.x, e);
    crab.z = mix(z, foot.z + 0.25, e);
    crab.y = bedAt(crab.x, crab.z);
    crab.speed = 1;
    crab.walked += 0.03;
  });
  crab.speed = 0;
  crab.isUp = crab.waves = true;
  later(4.4, () => (crab.waves = false));
}
/** Where words stand beside the tower, on the side where there is room. */
const besideTower = (high = 3.4) => () => {
  const edge = pointAt(foot.x + 2.1, foot.y + high, foot.z);
  return { x: edge.x + Math.min(isLow() ? 90 : 130, film.W * 0.2), y: edge.y };
};

// ------------------------------------------------------------------------------------------------------------------ to the shelf and back
/** The sky goes out, the room comes on: all of it lies in a small box on a shelf. */
async function intoRoom(view, seconds) {
  tide.wish = 0.02;
  noises.quiet = 0.12;
  flyTo(view, seconds);
  const hour = act.hour;
  await film.during(1.3, (k) => {
    world.boxed.value = smooth(k);
    act.hour = mix(hour, 1, smooth(k));
  });
  others.show(false);
  for (const gull of gulls) gull.all.visible = false;
  outer.visible = sky.visible = false;
  room.show(true, film.isTall ? "tall" : "wide");
  void film.during(2, (k) => (room.own.on.value = smooth(k)));
}
async function outOfRoom(view, seconds, hour) {
  flyTo(view, seconds);
  await film.during(seconds * 0.5, (k) => (room.own.on.value = 1 - smooth(k)));
  room.show(false);
  outer.visible = sky.visible = true;
  for (const gull of gulls) gull.all.visible = true;
  noises.quiet = 0.8;
  await film.during(seconds * 0.5, (k) => {
    world.boxed.value = 1 - smooth(k);
    act.hour = mix(1, hour, smooth(k));
  });
}

// ------------------------------------------------------------------------------------------------------------------ the film
const saved = archive();
film.archive = saved.proof;

/** You know this: something you wrote, a long time ago. */
async function photos() {
  act.name = "open";
  jumpTo("low");
  act.hour = 0.12;
  teller.ready("photos", "tide", "yours");
  await opening(film, { to: () => { const g = pointAt(-3.6, 0, -5.4); return { x: clamp(g.x, 30, film.W - 30), y: g.y, size: 60 }; }, bend: 0.3, hold: 0.8, seconds: 1.4 });
  sound.mood("open", { loud: 0.28, open: 620 });
  void film.during(6, (k) => (act.hour = mix(0.12, 0, smooth(k))));
  flyTo("play", 3.4);
  const said = tell("photos", { rest: 0.3 });
  await wait(2);
  act.name = "write";
  ghostWrite(laid(words.of("first_")), 3.2);
  await film.until(() => !ghost.isOn && written.idle > 0.3, 8);
  await said;
}
/** The post on Nora’s phone survives the loss of the first relay’s copy. */
let post;
async function flood() {
  act.name = "tide";
  post = posted(laid(words.of("first_")));
  // Above what is written, however high somebody writes.
  const above = Math.min(act.middle.z - (film.isTall ? 1.5 : 1.9), Math.min(...written.lines.flat().map(([, z]) => z)) - (film.isTall ? 0.9 : isLow() ? 1.15 : 0.75));
  const old = label(() => pointAt(act.middle.x, 0, above), says("old"));
  sound.mood("warm", { loud: 0.3, open: 700 });
  const said = tell("tide", { rest: 0.2 });
  await wait(Math.max(0, teller.at("tide", words.language === "de" ? "Heute" : "Today") - 1.65));
  // Nobody pulls it. It comes.
  tide.pace = 0.95;
  tide.wish = 0.54;
  noises.wave(0.4);
  await film.until(() => written.isGone, 6);
  change(old, says("gone"), "gone");
  await wait(0.9);
  tide.pace = 1.6;
  tide.wish = 0;
  noises.wave(0.25);
  await said;
  quiet(old);
}
async function yours() {
  act.name = "yours";
  sound.mood("alone", { loud: 0.2, open: 420, seconds: 0.8 });
  await wait(0.4);
  const whose = label(() => pointAt(act.middle.x, 0, act.middle.z - 0.2), says("somebody"));
  await tell("yours", { rest: 1.6 });
  quiet(whose);
}
/** The sand that something throws up as it comes through: a ring around its foot. */
function furrow(radius) {
  const around = (i) => [foot.x + Math.sin((i / 36) * Math.PI * 2) * radius, foot.z + Math.cos((i / 36) * Math.PI * 2) * radius];
  for (let i = 0; i < 36; i++) mark(...around(i), ...around(i + 1), { radius: 0.13, depth: 0.05, rim: 0.05 });
}
/** A place of one's own: a lighthouse grows out of the sand, and then somebody lights its lamp. */
async function place() {
  act.name = "tower";
  void sound.cue("inlet", { level: 0.76 });
  teller.ready("idea", "stepOne", "stepTwo");
  const [x, z] = TOWER();
  foot.set(x, bedAt(x, z) - 0.02, z);
  noises.quiet = 0.5;
  flyTo("tower", 3.2);
  void film.during(7.4, (k) => (act.hour = mix(0, 0.62, smooth(k))));
  gulls.forEach((gull) => gull.scare());
  act.keepsGulls = true;
  void ride(1);
  await wait(0.6);
  const said = tell("idea", { rest: 0.2 });
  void film.during(0.8, (k) => (jonas.up = smooth(k)));
  await wait(0.4);
  grown = 0;
  ufo.own.warm.value = 0;
  ufo.own.belly.value = 1;
  tower.solid.value = tower.light.value = 1;
  ufo.all.visible = true;
  tower.show(true);
  noises.rise(2.4);
  sound.thump({ note: 33, loud: 0.5, seconds: 1.6 });
  sound.mood("hope", { loud: 0.35, open: 900 });
  let rings = 0;
  await film.during(2.5, (k) => {
    grown = smooth(k);
    act.shake = Math.sin(k * Math.PI) * 0.014;
    if (grown * 5 > rings + 1) furrow((WIDE[0] * ++rings) / 5 + 0.16);
  });
  act.shake = 0;
  await wait(0.3);
  // The lamp.
  sound.thump({ note: 38, loud: 0.8, seconds: 2.4 });
  sound.mood("home", { loud: 0.6, open: 1500, seconds: 0.25 });
  [62, 69, 74, 78, 81, 86].forEach((note, i) => sound.note("bell", note, { loud: 0.15, late: i * 0.045, pan: (i % 2 ? 1 : -1) * 0.3 }));
  rays.all.visible = true;
  void film.during(isCalm ? 1.6 : 0.6, (k) => {
    ufo.own.warm.value = outCubic(k);
    world.lamp.value = outCubic(k);
    rays.power.value = outBack(k, 1.2);
    tower.flare.value = Math.sin(k * Math.PI);
  });
  void film.during(Infinity, (_, t) => (rays.turn.value = isCalm ? 0 : Math.sin(t * 0.32) * 0.3));
  void film.during(1, (k) => (jonas.up = 1 - smooth(k)));
  const own = label(besideTower(), says("own"), "own");
  await said;
  await wait(2.4);
  quiet(own);
}
/** 1. Where it really stands: at home, on a shelf. */
async function atHome() {
  act.name = "home";
  await intoRoom("room", 4.4);
  sound.mood("warm", { loud: 0.5, open: 800, seconds: 2 });
  room.own.eyes.value = 0.74;
  let held = 0;
  const hold = () => {
    room.post(words.language);
    room.hold(smooth(held), camera, film.isTall ? { u: 0.5, v: 0.4, part: 0.92 } : isLow() ? { u: 0.76, v: 0.5, part: 0.38 } : { u: 0.755, v: 0.4, part: 0.38 });
  };
  act.draw = hold;
  await wait(0.4);
  teller.steps(STEPS, 1);
  void film.during(0.9, (k) => ((held = k), (room.own.screen.value = smooth((k - 0.35) / 0.64))));
  sound.note("glass", 93, { loud: 0.07, pan: 0.5, wet: 0.8 });
  const said = tell("stepOne", { rest: 0.6 });
  void film.during(5, (k) => (room.own.eyes.value = 0.74 * (1 - smooth(k * 1.6 - 0.6))));
  noises.purr(0.13, 6);
  await wait(0.7);
  // On a phone one thing after the other, there is not room for both.
  const named = film.isTall ? label(() => ({ x: film.W / 2, y: film.H * 0.69 }), says("beacon")) : undefined;
  await wait(long("stepOne") * 0.24);
  if (film.isTall) {
    quiet(named);
    void film.during(0.9, (k) => ((held = 1 - k), (room.own.screen.value = 1 - smooth(k / 0.5))));
    await wait(0.5);
  }
  const own = label(() => { const { x, y } = pointAt(foot.x - 2, 5, foot.z); return { x: x - Math.min(110, film.W * 0.2), y }; }, says(film.isTall ? "own" : "beacon"), "own");
  await wait(long("stepOne") * 0.17);
  const box = label(() => { return pointAt(0, -4.3, 8); }, () => words.of("computer").slice(0, isLow() ? 1 : 2));
  await said;
  quiet(own, box);
  const last = held;
  await film.during(0.5, (k) => ((held = last * (1 - k)), (room.own.screen.value = (1 - smooth(k / 0.5)) * last)));
  hold();
  act.draw = undefined;
}

/** The app in which the relay is added: where the posts go so far, and an empty line for one more address. */
function appCard() {
  const row = (key) => make("li", "", words.of(key));
  const line = make("li", "press", make("span", "address"), make("small", "", words.of("mine")));
  return card("app", make("h2", "", words.of("app")), make("p", "", words.of("keeps")), make("ul", "", row("club"), row("company"), line));
}
const ADDRESS = "wss://beacon.home.example";
async function typeAddress(app) {
  const line = app.querySelector(".address");
  line.classList.add("typing");
  await film.during(1.5, (k) => {
    const so = ADDRESS.slice(0, Math.round(k * ADDRESS.length));
    if (so.length % 3 === 1 && so !== line.textContent) sound.note("wood", 86 + (so.length % 4), { loud: 0.05, wet: 0.1 });
    line.textContent = so;
  });
  line.classList.remove("typing");
}
/** What lies in the relay: the writing itself. */
function keptCard(lines) {
  const paint = Object.assign(make("canvas", ""), { width: 580, height: 184 });
  const g = paint.getContext("2d");
  const all = lines.flat();
  const [x0, x1, z0, z1] = [Math.min(...all.map(([x]) => x)), Math.max(...all.map(([x]) => x)), Math.min(...all.map(([, z]) => z)), Math.max(...all.map(([, z]) => z))];
  const flat = POST().deep;
  const size = Math.min(490 / Math.max(0.5, x1 - x0), (120 * flat) / Math.max(0.5, z1 - z0));
  g.fillStyle = "#0b2f33";
  g.fillRect(0, 0, 580, 184);
  Object.assign(g, { strokeStyle: "#ffe2a3", lineWidth: 9, lineCap: "round", lineJoin: "round" });
  g.beginPath();
  for (const line of lines) line.forEach(([x, z], i) => {
    const [u, v] = [290 + (x - (x0 + x1) / 2) * size, 92 + ((z - (z0 + z1) / 2) * size) / flat];
    if (i) g.lineTo(u, v);
    else g.moveTo(u, v), g.lineTo(u + 0.1, v);
  });
  g.stroke();
  return card("kept", make("h2", "", words.of("kept")), paint, make("div", "do press", words.of("send")));
}
const byPost = (up, down = 0) => () => { const { x, z, high } = POST(); const at = pointAt(x, 0, z + up * high); return { x: at.x, y: at.y + down }; };

/** 2. The app gets one more address. From then on every post lies out there and here. */
async function copy() {
  act.name = "add";
  const isOut = outOfRoom("post", 2.2, 0.34);
  teller.ready("stepThree", "honest");
  teller.steps(STEPS, 2);
  sound.mood("open", { loud: 0.4, open: 800 });
  await wait(1.2);
  const app = appCard();
  await wait(0.5);
  const isTyped = typeAddress(app);
  await isOut;
  await isTyped;
  await press(film, app);
  app.querySelector(".press").classList.add("added");
  sound.note("bell", 74, { loud: 0.2 });
  void film.during(1, (k) => (tower.flare.value = Math.sin(k * Math.PI)));
  await wait(1);
  putAway(app);
  const said = tell("stepTwo", { rest: 0.5 });
  const own = label(besideTower(film.isTall ? 4 : 5.2), says("own"), "own");
  act.name = "post";
  written.isGone = false;
  written.lines = [];
  ghostWrite(post, 2.6);
  await wait(0.7);
  const outside = label(film.isTall ? byPost(0.78) : isLow() ? byPost(-0.5, -24) : byPost(0.95), () => words.of("post").slice(0, isLow() ? 1 : 2));
  await film.until(() => !ghost.isOn, 5);
  // The post stays where it is. A copy of it goes into the tower.
  act.name = "copy";
  paper.copy(post);
  grains.fill(post);
  tower.wound.value = tower.scroll.value = 0;
  grains.points.visible = true;
  void film.during(3.9, (k, t) => (grains.own.t.value = t * 1.6)).then(() => (grains.points.visible = false));
  void film.during(3.2, (k) => (tower.wound.value = k * 1.05)).then(() => (act.climb = 0.12));
  [62, 66, 69, 74, 78].forEach((note, i) => sound.note("glass", note + 12, { loud: 0.06, late: 0.3 + i * 0.4, wet: 0.9 }));
  // Out there something stands up.
  sea.crest.value = 0.03;
  void film.during(6.2, (k) => sea.bore.value.set(mix(-80, -3, k), 2.1 * smooth(k * 2.4) * (1 - smooth((k - 0.96) / 0.04)), 0.55));
  await wait(1.1);
  saved.save();
  if (saved.proof.saved) change(own, says("copy"));
  await said;
  await wait(1.9);
  return { own, outside };
}
/** 3. Out there it is gone. Here it is not, and it goes out again. */
async function again({ own, outside }) {
  act.name = "storm";
  teller.steps(STEPS, 3);
  sound.hush(0.5);
  await wait(0.9);
  noises.quiet = 1;
  noises.crash();
  tide.pace = 5;
  tide.wish = 0.95;
  sea.crest.value = 0.16;
  sea.wild.value = 1;
  flyTo("flood", 3);
  void film.during(3, (k) => (act.hour = mix(0.34, 0.86, smooth(k))));
  await wait(0.5);
  sound.thump({ note: 33, loud: 0.8 });
  sound.mood("dark", { loud: 0.4, open: 500, seconds: 0.3 });
  spray.points.visible = true;
  void film.during(3.6, (k, t) => (spray.own.t.value = t)).then(() => (spray.points.visible = false));
  void film.during(1.1, (k) => (act.shake = (1 - k) * 0.06));
  outside.put = byPost(0);
  change(outside, says("gone"), "gone");
  await wait(1.2);
  quiet(outside);
  tide.wish = 0.5;
  void film.during(3, (k) => (sea.wild.value = 1 - k));
  sound.mood("home", { loud: 0.4, open: 1000, seconds: 1 });
  void film.during(1.6, (k) => (tower.flare.value = Math.sin(k * Math.PI) * 0.8));
  await wait(Math.max(0.4, long("stepThree") * 0.62 - 2.6));
  act.name = "send";
  tide.pace = 0.8;
  tide.wish = 0.3;
  quiet(own);
  const kept = keptCard(post);
  await wait(0.9);
  await press(film, kept);
  sound.note("bell", 81, { loud: 0.2 });
  putAway(kept);
  await coast();
  teller.noSteps();
}
/** The words run from lamp to lamp. */
async function coast() {
  act.name = "coast";
  others.lay(ufo.lampAt.clone());
  others.show(true);
  others.strip.t.value = others.strip.bright.value = 0;
  flyTo("coast", 4.2);
  sound.mood("lift", { loud: 0.5, open: 1200 });
  sound.theme("whistle", { beat: 0.5, loud: 0.26, late: 1 });
  void film.during(3, (k) => {
    others.own.called.value = 16 * k;
    act.hour = mix(0.86, 1, k);
  });
  let heard = -1;
  void film.during(12, (_, t) => {
    if (act.name !== "coast") return;
    // Slowly, then all at once.
    const far = Math.max(0, t - 1.1);
    const at = Math.min(16, far * 1.2 + Math.max(0, far - 2.4) ** 1.6 * 0.9);
    others.strip.t.value = at;
    others.strip.bright.value = smooth(far);
    others.own.sent.value = at - 1;
    while (heard < Math.min(12, Math.floor(at - 1))) {
      heard++;
      const note = [62, 69, 71, 66, 67, 69, 64, 62][heard % 8] + (heard < 8 ? 12 : 24);
      for (const side of [-1, 1]) sound.note(heard < 8 ? "bell" : "glass", note, { loud: 0.13 / (1 + heard * 0.13), pan: side * Math.min(0.9, 0.3 + heard * 0.05), late: side > 0 ? 0.06 : 0, wet: 0.9 });
    }
  });
  await wait(3.4);
  const mine = label(() => { const { x, y } = pointAt(foot.x + 2.3, foot.y + 1.6, foot.z); return { x: x + 96, y }; }, says("own"), "own");
  const theirs = label(() => ({ x: film.W / 2, y: Math.max(76, pointAt(0, 24, -90).y) }), says("others"));
  await wait(2.15);
  const notice = tell("stepThree", { rest: 0.32 });
  await wait(2.4);
  quiet(mine, theirs);
  await notice;
  await wait(0.3);
}
/** What it needs. */
async function photo() {
  act.name = "photo";
  const picture = printPhoto(film, words, saved);
  void sound.cue("page");
  await picture.fade(1);
  await tell("missing", { rest: 0.61 });
  const link = tell("link");
  await wait(teller.at("link", words.language === "de" ? "Adresse" : "address") - 0.27);
  await picture.move("broken", 0.55);
  await link;
  picture.state.image = await saved.recover();
  void sound.cue("stream");
  const file = tell("neighbour", { rest: 0.5 });
  await wait(teller.at("neighbour", "Jonas"));
  void sound.cue("page", { level: 0.7 });
  await picture.move("file", 0.92);
  await picture.move("show", 3.19);
  await file;
  Object.assign(picture.state, saved.compare());
  const verify = tell("match", { rest: 1.15 });
  const checkAt = teller.at("match", words.language === "de" ? "dieselbe" : "same file");
  await picture.move("hash", 1.1);
  await wait(Math.max(0.23, checkAt - 1.57));
  sound.note("glass", 78, { loud: 0.13, wet: 0.68 });
  await picture.move("matched", 0.73);
  await verify;
  await picture.fade(0);
  picture.remove();
  picture.state.image.close();
}

async function honest() {
  act.name = "care";
  await intoRoom("care", 3.2);
  sound.mood("warm", { loud: 0.5, open: 800, seconds: 2 });
  room.own.eyes.value = 0;
  await wait(0.5);
  const said = tell("honest", { rest: 1.3 });
  await wait(long("honest") * 0.52);
  const power = label(() => { const { x, y } = pointAt(SOCKET[film.isTall ? "tall" : "wide"][0], 1.6, SOCKET[film.isTall ? "tall" : "wide"][1]); return { x: x + Math.min(80, film.W * 0.06), y: y - 12 }; }, says("power"));
  sound.note("wood", 57, { loud: 0.2 });
  await wait(long("honest") * 0.12);
  void film.during(1.1, (k) => room.backup(outCubic(k), film.isTall));
  sound.air({ from: 900, to: 400, seconds: 0.6, loud: 0.05 });
  await wait(1);
  sound.note("wood", 50, { loud: 0.25 });
  const spare = label(() => {
    if (isLow()) return pointAt(23, 0.4, 0);
    const { x, y } = film.isTall ? pointAt(10.5, -7, 22) : pointAt(21.5, -7, 9);
    return { x, y: y + 24 };
  }, says("backup"));
  await said;
  quiet(power, spare);
}
async function takeHome() {
  act.name = "take";
  teller.ready("next");
  sound.mood("home", { loud: 0.6, open: 1000, seconds: 2 });
  flyTo("calm", 5);
  noises.purr(0.12, 6);
  await wait(0.5);
  await tell("take", { rest: 2.4 });
}
/** The stick draws what comes next. */
async function bread() {
  act.name = "next";
  sound.mood("open", { loud: 0.4, open: 700, seconds: 2 });
  const said = (async () => {
    await wait(0.5);
    await tell("next", { rest: 1.8 });
  })();
  sea.crest.value = 0.06;
  tide.wish = 0;
  await outOfRoom("post", 2.4, 0.3);
  await wait(Math.max(0, long("next") * 0.5 - 2));
  const { x, z, deep } = POST();
  written.lines = [];
  ghostWrite(DRAWN.loaf(x, z, film.isTall ? 1.5 : 1.7, deep), 3.2);
  await said;
  await words.end({ from: () => ({ ...pointAt(...ufo.lampAt.toArray()), size: 34 }) });
  act.name = "over";
}

let named;
act.step = (dt) => {
  shine(dt);
  if (named === words.language) return;
  named = words.language;
  canvas.setAttribute("aria-label", words.of("title"));
  nameAgain();
};
film.start(renderer);
globalThis.film = Object.assign(film, {
  act, tide, written, words, room, pointAt, laid,
  /** For the tour: runs until something is so. */
  async to(test, most = 60) {
    const gl = renderer.getContext();
    film.isBlind = true;
    let isFound = false;
    for (let i = 0; i < most * 20 && !(isFound = Boolean(test())); i++) {
      await film.run(0.05, 0.05);
      if (i % 10) continue;
      // The graphics card finishes one piece before the next, and the page gets its turn.
      renderer.setRenderTarget(null);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
      await new Promise((done) => setTimeout(done));
    }
    film.isBlind = false;
    return isFound;
  },
});
neighbours();
sea.crest.value = 0.09;
await photos();
await flood();
await yours();
await place();
await atHome();
const labels = await copy();
await again(labels);
await photo();
await honest();
await takeHome();
await bread();
