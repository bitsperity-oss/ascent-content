// The Flash Runs Back. Ida buys bread through the hands of two strangers: locked boxes with money down the stair, a word that comes back up and opens them.
// Behind them a flash does the same in the sky: dimly it feels its way down, and brightly it runs back up.
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { opening } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import { hear, sound } from "./hear.js";
import { cardOf, drawCode, drawEmblem, emblem, hang, layPapers, pageOf, phoneOf, picture, refill, takeDown } from "./papers.js";
import { lockOf, Network, newWord } from "./pay.js";
import { bakery } from "./loaf.js";
import { inlet } from "./inlet.js";
import { Leader, Ways } from "./scene/bolts.js";
import { dice } from "./scene/dice.js";
import { homes, pairs, step as front } from "./scene/homes.js";
import { buildLand, buildSea, buildTrees } from "./scene/land.js";
import { BOX, buildPath, FIRST, IDA, METRE, ORIGIN, SECOND, TOMAS } from "./scene/path.js";
import { rainLook } from "./scene/rain.js";
import { air, bolts, camera, bloom, draw, fit, land, lens, renderer, sea } from "./scene/stage.js";
import { buildBoats, buildFolk, buildHalos, buildHuts } from "./scene/village.js";
import { laid, LAMPS, world } from "./scene/world.js";
import { SPOKEN } from "./words.js";
import times from "./voice.json";

const isSmall = Math.min(innerWidth, innerHeight) < 600;
const { sin, max, min, hypot, random, abs, PI } = Math;

// ---------------------------------------------------------------- the payment, reckoned for real
const payment = bakery();
const { hands, deal } = payment;
/** What each of them has to lay out: 7, 6 and 5 coins. */
const amounts = deal.steps.map(({ amount }) => amount);
drawCode(deal.lock);
drawEmblem(deal.lock);

// ---------------------------------------------------------------- what is there
const huts = buildHuts(homes);
const boats = buildBoats(homes);
const halos = buildHalos(700);
const folk = buildFolk(homes);
const hops = new Float32Array(homes.length).fill(9);
const ways = new Ways(1, pairs.map(([a, b]) => [front(homes[a]), front(homes[b])]));
const flash = new Leader(0);
const path = buildPath(land, picture, emblem);
const { people, lanterns } = path;
land.add(buildLand(homes), buildTrees(homes, isSmall ? 3400 : 6500), huts.mesh, boats.mesh, folk.mesh);
air.add(halos.mesh);
bolts.add(flash.mesh, ways.mesh);
sea.add(buildSea());

const luck = dice(2009);
const net = new Network(homes.length, pairs, luck);
/** How brightly every hut is lit. It gets a little more with everything that passes through. */
const warmth = new Float32Array(homes.length).fill(1);
const wanted = new Float32Array(homes.length).fill(1);
/** Not everybody has the same lamp. */
const bright = homes.map(({ luck }) => 0.35 + luck * 0.8);

// ---------------------------------------------------------------- the camera
const LENS = 34;
const reach = Math.tan((LENS * PI) / 360) * 2;
/** Between which heights of the window the action stands: under the row of the steps, over the narrator's line. */
const zone = () => (film.isTall ? [0.2, 0.63] : film.H < 480 ? [0.15, 0.62] : [0.17, 0.7]);
/** A picture of the stair from x0 to x1 and from y0 to y1, in metres, as close as the window allows. */
function near(x0, x1, y0, y1, z = 0) {
  const [high, low] = zone();
  const tall = max((y1 - y0) / (low - high), (x1 - x0) / (film.W / film.H));
  const spare = (low - high) * tall - (y1 - y0);
  const [x, y] = [(x0 + x1) / 2, y0 - spare / 2 + (low - 0.5) * tall];
  const to = [ORIGIN.x + x * METRE, ORIGIN.y + y * METRE, ORIGIN.z + z * METRE];
  return { at: [to[0], to[1] + 0.9, to[2] + (tall * METRE) / reach], to, fov: LENS, tall };
}
const spot = (i) => path.spots[i];
const SHOTS = {
  all: () => near(spot(0).x - path.half - 0.1, spot(3).x + path.half + 0.5, spot(3).y, spot(0).y + 1.7),
  first: () => pair(0),
  second: () => pair(1),
  third: () => pair(2),
  baker: () => near(spot(3).x - 1.1, spot(3).x + 1.7, spot(3).y, spot(3).y + 2.05, spot(3).z),
  counter: () => near(spot(3).x - 0.75, spot(3).x + path.half + 2.25, spot(3).y, spot(3).y + 2.1, spot(3).z),
  calm: () => (film.isTall ? near(spot(1).x - 0.9, spot(3).x + 3.15, spot(3).y, spot(1).y + 1.8) : near(spot(0).x + 0.8, spot(3).x + 4, spot(3).y, spot(0).y + 1.6)),
  // The flash from the cloud to the sea, and the stair with the four small in front of it.
  sky: () => (film.isTall ? { at: [ORIGIN.x + 14, 24, 776], to: [ORIGIN.x + 26, 190, 80], fov: 58 } : { at: [ORIGIN.x + 52, 34, 740], to: [ORIGIN.x + 72, 176, 80], fov: 58 }),
  bay: () => (film.isTall ? { at: [-10, 330, 700], to: [16, 112, -60], fov: 60 } : { at: [-86, 236, 800], to: [-50, 104, 0], fov: 55 }),
};
const pair = (i) => near(spot(i).x - 0.95, spot(i + 1).x + 0.95, spot(i + 1).y, spot(i).y + 1.7);
/** In a small window the camera goes from hand to hand, elsewhere all four are large enough. */
const isClose = () => film.H / SHOTS.all().tall < 88;
const either = (close, wide = "all") => (isClose() ? close : wide);
const view = { at: new THREE.Vector3(), to: new THREE.Vector3(), fov: 50, shake: 0 };
let framing = { from: undefined, name: "all", k: 1 };
function frame(name, seconds = 0) {
  if (name === framing.name && framing.k >= 1) return film.wait(0);
  framing = { from: seconds ? { at: view.at.clone(), to: view.to.clone(), fov: view.fov } : undefined, name, k: seconds ? 0 : 1 };
  const mine = framing;
  return seconds ? film.during(isCalm ? seconds * 0.8 : seconds, (k) => mine === framing && (mine.k = k)) : undefined;
}
const place = new THREE.Vector3();
function moveCamera(time) {
  const shot = SHOTS[framing.name]();
  const e = smoother(framing.k);
  view.at.fromArray(shot.at);
  view.to.fromArray(shot.to);
  view.fov = shot.fov;
  if (framing.from && framing.k < 1) {
    view.at.lerpVectors(framing.from.at, place.copy(view.at), e);
    view.to.lerpVectors(framing.from.to, place.copy(view.to), e);
    view.fov = mix(framing.from.fov, shot.fov, e);
  }
  camera.position.copy(view.at);
  const far = max(0.06, view.at.distanceTo(view.to) * 0.0016);
  if (!isCalm) {
    camera.position.x += (sin(time * 0.31) + 0.5 * sin(time * 0.73 + 1)) * far * 1.6;
    camera.position.y += (sin(time * 0.27 + 2) + 0.5 * sin(time * 0.61)) * far;
    camera.position.x += sin(time * 41) * view.shake * far;
    camera.position.y += sin(time * 37 + 1) * view.shake * far;
  }
  camera.position.y = max(camera.position.y, 6);
  camera.fov = view.fov;
  camera.lookAt(view.to);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}
const onScreen = ({ x, y, z }) => {
  place.set(x, y, z).project(camera);
  return { x: (place.x * 0.5 + 0.5) * film.W, y: (0.5 - place.y * 0.5) * film.H };
};
/** How many pixels a metre of the stair has at this point. */
const metreAt = ({ x, y, z }) => (METRE * film.H) / (2 * Math.tan((camera.fov * PI) / 360) * place.set(x, y, z).distanceTo(camera.position));
/** For a paper that hangs at person i. `rises`: pixels above the point. */
const paperAt = (i, x, y, z = 0.4, rises = 0) => () => {
  const at = path.at(i, x, y, z);
  const k = clamp(metreAt(at) / 128, 0.78, 1.25);
  const { x: left, y: top } = onScreen(at);
  return { x: left, y: top - rises * k, k };
};
/** From a to b in a bow. a and b give { x, y, k }. */
const between = (a, b, k) => () => {
  const [p, q, e] = [a(), b(), smoother(k())];
  return { x: mix(p.x, q.x, e), y: mix(p.y, q.y, e) - sin(e * PI) * 34, k: mix(p.k, q.k, e) };
};

// ---------------------------------------------------------------- light
/** Where the light waits in the cloud. */
const seed = { light: 0, wanted: 0, at: { x: -126, y: 632, z: 80 } };
let lamps = [];
const lamp = (at, size, strong, tint = [1, 0.95, 1.1]) => strong > 0.003 && lamps.push({ at, size, strong, tint });
/** The same curve as in the shader of the bolts. */
const shining = (s, reached, tail) => (s > reached ? 0 : 0.3 + 0.9 * Math.exp(-(reached - s) / (tail * 0.22)) + 0.55 * Math.exp(-(reached - s) / tail));
/**
 * Large light may rise fast, but at most once in 1.1 seconds. Everything in between rises slowly. So no more than one flash a second fills the picture,
 * and with reduced motion there is none at all, only a glow.
 */
const guard = { value: 0, last: -9 };
function guarded(light, dt, now) {
  const isFast = !isCalm && light > guard.value + 0.25 && now - guard.last > 1.1;
  if (isFast) guard.last = now;
  const rise = isFast || now - guard.last < 0.09 ? 60 : isCalm ? 0.9 : 1.6;
  guard.value = light > guard.value ? min(light, guard.value + rise * dt) : max(light, guard.value - (isCalm ? 0.8 : 2.4) * dt);
  return guard.value;
}
let glow = 0;
const far = { t: 3, at: { x: 0, y: 900, z: -1400 }, light: 0, wanted: 0 };
function shine(dt, now) {
  lamps = [];
  seed.light = follow(seed.light, seed.wanted, dt, 2.2);
  lamp(seed.at, 60, seed.light * (0.85 + 0.15 * sin(now * 2.1) * sin(now * 0.9)) * 0.95);
  // Far away it lightens now and then, softly.
  far.t -= dt * (0.3 + 0.7 * min(1, abs(tempo.now)));
  if (far.t < 0) {
    far.t = 2.4 + luck() * 4;
    far.at = { x: -1500 + luck() * 2600, y: 780 + luck() * 350, z: -900 - luck() * 900 };
    far.wanted = (isCalm ? 1.6 : 3.4) * (0.5 + luck() * 0.6);
  }
  const farther = max(0, far.light);
  far.wanted = follow(far.wanted, 0, dt, isCalm ? 0.8 : 2.4);
  far.light = follow(far.light, far.wanted, dt, 6);
  lamp(far.at, 160, farther * 3 * weather.wet);
  let large = 0;
  const { back, bright, faint, out, long, tail } = flash.state;
  if (flash.isMet) {
    if (bright > 0.004 && back > 0) {
      for (const [k, strong] of [[0.9, 2.4], [0.72, 1.5], [0.45, 0.8], [0.2, 0.6], [0.02, 0.5]]) {
        const s = shining(long * k, back, tail) * bright;
        if (s > 0) lamp(flash.place(long * k), 34, s * strong * power.value);
        large += (s * strong) / 5;
      }
      if (back < long) lamp(flash.place(back), 16, bright * 0.9);
    }
    if (faint > 0.05 && out > 0) lamp(tipAt(out), 12, faint * 0.1);
  }
  for (const one of sparks) lamp(one.at, one.size, one.strong, one.tint), (large += one.strong * 0.05);
  const total = guarded(large, dt, now);
  power.value = large > 0.001 ? clamp(total / large, 0.02, 1) : 1;
  glow = total * 0.017 + farther * 0.0016;
  world.glow.value.set(glow * 0.92, glow * 0.86, glow * 1.1);
  lamps.sort((a, b) => b.strong - a.strong);
  world.lampCount.value = min(LAMPS, lamps.length);
  for (let i = 0; i < LAMPS; i++) {
    const one = lamps[i];
    if (one) world.lampAt.value[i].set(one.at.x, one.at.y, one.at.z, one.size);
    world.lampIs.value[i].set(...(one ? one.tint.map((part) => part * one.strong) : [0, 0, 0]));
  }
  // The eye gets used to it.
  eye.value = follow(eye.value, 1.5 / (1 + total * 0.42), dt, total > 0.6 ? 7 : 0.9);
  lens.light.value = eye.value;
  bloom.strength = follow(bloom.strength, crowd.length > 5 ? 0.24 : 0.4, dt, 1.5);
  lens.wideGlow.value.copy(world.glow.value).multiplyScalar(2.2);
  return clamp(total);
}
const power = { value: 1 };
const eye = { value: 1.5 };
let sparks = [];

// ---------------------------------------------------------------- time and weather
const tempo = { now: 1, wanted: 1, soon: 5 };
const weather = { wet: 0.55, wanted: 0.55 };
const pace = (wanted, soon = 5) => Object.assign(tempo, { wanted, soon });

// ---------------------------------------------------------------- the flash in the sky
/** How far the front must be so that its tip hangs at this height: { y, out }, from the cloud down to the sea. */
let marks = [];
const outAt = (y) => (marks.find((one) => one.y <= y) ?? marks.at(-1)).out;
const tipAt = (out) => marks.findLast((one) => one.out <= out) ?? marks[0];
const backAt = (y) => (flash.path.findLast((one) => one.y <= y) ?? flash.path[0]).back;
/** It grows ahead of time and in secret, a little in every picture, so that nothing stops when it is needed. */
async function growFlash() {
  const shot = SHOTS.all();
  const x = shot.at[0] + (film.isTall ? 0.27 : 0.195) * reach * (film.W / film.H) * (shot.at[2] - 80);
  for (let seedOf = 5; !flash.isMet; seedOf++) {
    seed.at = { x: x + 24, y: 632, z: 80 };
    marks = [];
    flash.begin({ from: seed.at, to: { x, y: 0, z: 80 }, cell: 13, seed: seedOf, pull: 0.5, sharp: 2.3, most: 1450 });
    flash.state.faint = 0;
    const isThere = () => flash.growth.distance(flash.tip) < 22;
    await film.until(() => {
      flash.grow(9);
      const { x, y, z } = flash.tip;
      marks.push({ x, y, z, out: flash.length });
      return isThere() || flash.growth.sites.length >= 1440;
    });
    if (isThere()) flash.meet();
  }
  flash.state.out = 0;
}
/** The dim one feels its way down to this height, in jerks, as the real one does. */
async function feelDown(y, seconds) {
  const from = flash.state.out || outAt(230);
  const to = y <= 0 ? flash.length : outAt(y);
  flash.state.tail = 420;
  let last = 0;
  await film.during(seconds, (k) => {
    const jerk = Math.floor(k * 9) / 9;
    flash.state.out = mix(from, to, isCalm ? k : jerk + (k - jerk) * 0.25);
    flash.state.faint = follow(flash.state.faint, 1, 1 / 60, 2);
    if (jerk !== last) {
      last = jerk;
      const { x, y } = onScreen(tipAt(flash.state.out));
      hear.step(x / film.W, y / film.H, now);
    }
  });
  flash.state.out = to;
}
/** The bright one climbs back up to this height. */
function climb(y, seconds) {
  const from = max(0, flash.state.back);
  const to = y >= 600 ? flash.state.long * 1.04 : backAt(y);
  return film.during(seconds, (k) => (flash.state.back = mix(from, to, smooth(k))));
}

// ---------------------------------------------------------------- payments all over the bay
/** The state of every way in this moment. Whoever is brighter counts. */
const lights = new Map();
function lightWay({ channel, from }, state) {
  const { id } = channel;
  const known = lights.get(id);
  const weight = (state.bright ?? 0) * 3 + (state.faint ?? 0);
  if (known && known.weight > weight) return;
  lights.set(id, { weight, state: { ...state, isTurned: channel.a === from ? 0 : 1 } });
}
const along = ({ channel, from }, k) => ways.place(channel.id, channel.a === from ? k : 1 - k);
/** Every flash between the huts lies on the hill and on the water below it. */
function shineOnLand(n, { out, back = 0, faint = 0, bright = 0, isTurned }) {
  const long = ways.long[n], many = max(3, Math.ceil(long / 16));
  for (let i = 0; i <= many; i++) {
    const k = i / many, s = isTurned ? k * long : (1 - k) * long;
    const strong = (s <= back ? bright * 0.34 : 0) + (long - s <= out ? faint * 0.045 : 0);
    if (strong > 0.004) laid.put(ways.place(n, k), strong * power.value);
  }
}
const metres = (step) => ways.long[step.channel.id];
function drawPayment(one) {
  one.steps.forEach((step, i) => {
    const long = metres(step);
    const out = clamp(one.at - i) * long * 1.02;
    const back = clamp(one.back - (one.steps.length - 1 - i)) * long * 1.02;
    if (out > 0) lightWay(step, { out, back, faint: one.faint * behind * (one.back > 0 ? 0.6 : 1), bright: back > 0 ? one.bright * behind : 0, tail: long * 1.6, warm: one.warm });
  });
}
let sincePluck = 0;
let paid = 0;
/** How bright they are: only a glimmer while people stand in front. */
let behind = 0;
/** Small payments a second. */
let rate = 0;
let left = 0;
const crowd = [];
function send(from, to) {
  if (from === to || crowd.length > (isSmall ? 34 : 60)) return;
  const { steps } = net.search(from, to, 1000 + Math.floor(random() ** 3 * 4e6));
  if (!steps || steps.length > 14) return;
  const word = newWord();
  const lock = lockOf(word);
  if (!steps.every((step) => net.lock(step, lock))) return void steps.forEach((step) => net.giveBack(step));
  crowd.push({ steps, word, at: 0, back: 0, bright: 0, faint: 0.55, warm: random() ** 2 * 0.9, t: 0, opened: 0 });
}
function anybody() {
  const a = Math.floor(random() * homes.length);
  // Most trade is near, some goes across the whole bay.
  const others = homes.map((_, i) => i).filter((i) => i !== a && (random() < 0.12 || hypot(homes[i].x - homes[a].x, homes[i].z - homes[a].z) < 420));
  if (others.length) send(a, others[Math.floor(random() * others.length)]);
}
function openFor(one, step) {
  if (!net.open(step, one.word)) throw new Error("A promise stayed shut for the right word");
}
function stepCrowd(dt) {
  for (left += dt * rate; left > 1; left--) anybody();
  const slow = isCalm ? 0.55 : 1;
  behind = follow(behind, framing.name === "bay" ? 1 : 0.22, dt, 0.4);
  let lit = 0;
  for (const one of crowd) {
    const { steps } = one;
    if (one.at < steps.length) one.at = min(steps.length, one.at + (dt * 1150 * slow) / metres(steps[Math.floor(one.at)]));
    else if (one.back < steps.length) {
      one.bright = 0.34;
      const n = Math.floor(one.back);
      const step = steps[steps.length - 1 - n];
      // In one picture the word can pass more than one hut, and it opens each promise on its way.
      for (; one.opened < n; one.opened++) openFor(one, steps[steps.length - 1 - one.opened]);
      if (one.opened === n) {
        openFor(one, step);
        one.opened++;
        wanted[step.to] = 2;
        hops[step.to] = 0;
        if (sincePluck > (n === 0 ? 0.03 : 0.075)) {
          sincePluck = 0;
          hear.paid(homes[step.to].y / 300, onScreen(homes[step.to]).x / film.W, 0.07);
        }
      }
      one.back = min(steps.length, one.back + (dt * 1900 * slow) / metres(step));
      if (one.back === steps.length) for (; one.opened < steps.length; one.opened++) openFor(one, steps[steps.length - 1 - one.opened]);
      if (lit < 6) {
        lit++;
        // A payment across the bay should kindle a distant window.
        // On the close-up the same point light used to hit the wall
        // next to Ida for a single frame, bleaching it almost white.
        const at = along(step, clamp(1 - (one.back - n)));
        const distance = hypot(at.x - view.at.x, at.y - view.at.y, at.z - view.at.z);
        const remote = smooth(clamp((distance - 60) / 170));
        const strong = (isCalm ? 0.09 : 0.36) * behind * remote;
        if (strong > 0.003) sparks.push({ at, size: -34, strong, tint: [1, 0.95, 1.1] });
      }
    } else {
      one.t += dt;
      one.bright = 0.34 * max(0, 1 - one.t / 0.55) ** 1.4;
      one.faint = 0.55 * max(0, 1 - one.t / 0.5);
    }
    drawPayment(one);
  }
  for (let i = crowd.length - 1; i >= 0; i--) if (crowd[i].t > 0.55) crowd.splice(i, 1), paid++;
}

// ---------------------------------------------------------------- the clock
let now = 0;
const film = createFilm({
  resize(size) {
    fit(size);
    path.lay(film.isTall);
  },
  step(dt, time) {
    now = time;
    tempo.now = follow(tempo.now, tempo.wanted, dt, tempo.soon);
    weather.wet = follow(weather.wet, weather.wanted, dt, 0.7);
    world.time.value += dt * tempo.now;
    world.wet.value = weather.wet;
    rainLook.blur.value = abs(tempo.now) * 0.017;
    view.shake = follow(view.shake, 0, dt, 2.6);
    moveCamera(time);
    hear.weather(tempo.now, weather.wet);
    sincePluck += dt;
    lights.clear();
    sparks = [];
    stepCrowd(dt);
    path.update(dt, time, shine(dt, time));
    flash.show();
    laid.begin();
    pairs.forEach((_, n) => {
      const one = lights.get(n);
      if (one) shineOnLand(n, one.state);
      if (one || dimmed.has(n)) ways.tell(n, one ? one.state : {});
      if (one) dimmed.add(n);
      else dimmed.delete(n);
    });
    laid.end();
    stepThings(dt, time);
    layPapers(film.W, film.H, film.H * (film.isTall ? 0.74 : film.H < 480 ? 0.75 : 0.82));
  },
  draw: (dt) => film.isBlind || film.reading || draw(dt),
});
const dimmed = new Set();
const words = createWords(film, sound, SPOKEN, () => refill());
const teller = createTeller(film, sound, words, times);
let began = 0;
const tell = (line, settings) => {
  began = film.time;
  return teller.tell(line, settings);
};
const cue = (line, name, lead = 0) => {
  const offset = teller.at(line, words.of("cues")[name]);
  return film.wait(max(0, began + offset - film.time - lead));
};
let act = "";
const pictureOf = (which, data) => inlet(which, { film, sound, teller, words, data, here: (key) => (act = key) });

function stepThings(dt, time) {
  halos.begin();
  const tall = film.isTall ? 1.25 : 1;
  // From close by, the light in the mist is thin.
  const veil = (at) => clamp(hypot(at.x - view.at.x, at.y - view.at.y, at.z - view.at.z) / 420, 0.02, 1);
  homes.forEach((home, i) => {
    const before = warmth[i];
    warmth[i] = follow(warmth[i], wanted[i] * bright[i], dt, 3);
    wanted[i] = follow(wanted[i], min(wanted[i], 1.35), dt, 0.8);
    if (abs(before - warmth[i]) > 0.002) (home.isBoat ? boats : huts).light(i, warmth[i]);
    hops[i] += dt;
    folk.set(i, hops[i] < 0.9 ? abs(sin((hops[i] / 0.45) * PI)) * 0.55 * (1 - hops[i]) : 0, 0.35 + warmth[i] * 0.8);
    const w = warmth[i] * (0.93 + 0.07 * sin(time * 3 + i * 9)) * veil(home) * 0.7;
    if (home.isBoat) {
      const [c, d] = [Math.cos(home.turn) * 1.08 * home.size, sin(home.turn) * 1.08 * home.size];
      const y = home.y + (5.1 + sin(world.time.value * 1.1 + home.z) * 0.16) * home.size;
      halos.put(home.x + c, y, home.z - d, 12 * tall, 0.55 * w, 0.27 * w, 0.085 * w);
      halos.put(home.x + c, y, home.z - d, 20, 0.12 * w, 0.055 * w, 0.016 * w);
      return;
    }
    for (const s of [-1, 1]) halos.put(home.x + s * 2.35 * home.size, home.y + 2.75 * home.size, home.z + 3.6 * home.size, 9 * tall, 0.34 * w, 0.155 * w, 0.045 * w);
    halos.put(home.x, home.y + 3 * home.size, home.z + 5 * home.size, 24, 0.085 * w, 0.036 * w, 0.010 * w);
  });
  for (const one of lanterns) {
    if (one.is < 0.01) continue;
    const { x, y, z } = one.light.getWorldPosition(place);
    halos.put(x, y, z, 3.6, 0.26 * one.is, 0.14 * one.is, 0.048 * one.is);
    halos.put(x, y, z, 11, 0.035 * one.is, 0.017 * one.is, 0.006 * one.is);
  }
  halos.end();
}

// ---------------------------------------------------------------- the four of them
const look = (i, at) => people[i].lookAt(at === undefined ? null : people[at]);
/** Somebody holds out a hand to somebody else for a moment. */
function holdOut(i, to, seconds = 1.1) {
  const goal = path.at(to, 0, 1.0, 0.3);
  people[i].reachFor(new THREE.Vector3(goal.x, goal.y, goal.z));
  people[i].pose("reach", 0.85, { seconds: 0.35 });
  void film.wait(seconds).then(() => people[i].pose("stand", 1, { seconds: 0.5 }));
}
/** One of the strangers comes out to their place, or goes away from it. */
function comeOut(i, isThere = true) {
  const one = people[i];
  lanterns[i].wanted = isThere ? 1 : 0;
  if (isThere) {
    one.group.visible = true;
    one.back = 1;
    one.backTo = 0;
    one.turnTo = one.turn;
    void film.during(0.35, (k) => one.group.scale.setScalar(max(0.001, smooth(k))));
    return;
  }
  one.turnTo = one.turn + PI;
  one.backTo = 1;
}
const names = [];
const nameOf = (i) => {
  // Before the boards on which they stand.
  names[i] ??= hang("name", paperAt(i, 0, -0.17, 0.95), { text: () => words.of(["ida", "firstStop", "secondStop", "tomas"][i]), lean: [-1, 1.2, -1.2, 1][i] });
  return names[i];
};
const note = (at, key, kind = "", more = {}) => hang(`note ${kind}`, at, { text: () => words.of(key), lean: random() * 3 - 1.5, ...more });
const chest = (i) => paperAt(i, 0, film.H < 480 ? 0.7 : 0.8, 0.5);
/** The lock number i. The card gets so small there that it goes in like a key. */
const keyhole = (i) => () => ({ ...onScreen(path.lockAt(i)), k: 0.3 });
/** How far to the right somebody is, from 0 to 1. */
const side = (i) => onScreen(path.at(i)).x / film.W;
const tillSpot = (i, rises) => () => {
  const at = path.till(i, 0);
  const k = clamp(metreAt(at) / 128, 0.78, 1.25);
  const { x, y } = onScreen(at);
  return { x, y: y + rises * k, k };
};
// This is the name on the bakery's card, a memory aid. Each viewing
// still draws 32 fresh bytes and tests the actual fingerprint.
const wordOfTomas = () => words.of("wordForBread");
const coinSound = (i) => (k) => hear.coin(k, onScreen(path.at(i)).x / film.W);

// ---------------------------------------------------------------- the film
/** Bread now, and a book that takes its time. */
async function slow() {
  act = "slow";
  people[FIRST].group.visible = people[SECOND].group.visible = false;
  lanterns[IDA].wanted = lanterns[TOMAS].wanted = 1;
  path.deal([amounts[0], 0, 0, 0]);
  look(IDA, TOMAS);
  look(TOMAS, IDA);
  void growFlash().catch(failed);
  teller.ready("slow", "idea", "bank");
  await opening(film, { to: () => ({ ...onScreen(lanterns[IDA].light.getWorldPosition(new THREE.Vector3())), size: 34 }) });
  sound.mood("night", { loud: 0.45, open: 560, seconds: 2 });
  const said = tell("slow", { rest: 0.7 });
  nameOf(IDA);
  void sound.cue("crust", { level: 0.6, pan: 0.37 });
  void sound.cue("drizzle", { level: 0.87 });
  void film.wait(0.7).then(() => nameOf(TOMAS));
  await cue("slow", "page");
  const middle = () => ({ x: film.W * (film.isTall ? 0.62 : 0.52), y: film.H * (film.isTall ? 0.26 : film.H < 480 ? 0.35 : 0.33), k: film.isTall ? 0.86 : film.H < 480 ? 0.68 : 1 });
  const page = pageOf(middle, words);
  hear.paper(0.5);
  await cue("slow", "room", 0.53);
  let last = 0;
  await film.during(1.7, (k) => {
    page.fillUp(k);
    if (Math.floor(k * 14) !== last) (last = Math.floor(k * 14)), hear.scratch(last);
  });
  hear.stamp();
  await film.wait(0.5);
  // Hers comes too late for this page.
  const under = () => {
    const { x, y, k } = middle();
    return { x, y: y + 152 * k, k: k * 1.1 };
  };
  const late = [note(under, "bread", "", { lean: -1 }), note(() => ({ ...under(), y: under().y + 32 * under().k }), "waits", "bad", { lean: 1, late: 0.5 })];
  hear.no(0.5);
  people[IDA].pose("look", 0.4);
  await said;
  takeDown(page, ...late);
  people[IDA].pose("stand");
}
/** From hand to hand. */
async function idea() {
  act = "idea";
  sound.mood("open", { loud: 0.5, open: 800, seconds: 2 });
  const said = tell("idea", { rest: 0.9 });
  for (const i of [FIRST, SECOND]) {
    comeOut(i);
    hear.hop(i, i / 3);
    void film.wait(0.5).then(() => nameOf(i));
    await film.wait(0.45);
  }
  await cue("idea", "aside");
  path.deal([0, amounts[1], amounts[2]], { drops: true, only: [FIRST, SECOND] });
  for (const i of [FIRST, SECOND]) for (let k = 0; k < amounts[i]; k++) hear.coin(k, i / 3, 0.35 + k * 0.09 + (i - 1) * 0.04);
  const asides = [FIRST, SECOND].map((i) => note(tillSpot(i, film.isTall ? 26 : -84), "aside", "good", { late: 0.7 }));
  await cue("idea", "later", 0.28);
  takeDown(...asides);
  await film.wait(0.2);
  // Where nobody stands: over the stair, in a low window beside it.
  const book = () => (film.isTall ? { x: film.W * 0.56, y: film.H * 0.15, k: 0.8 } : film.H < 480 ? { x: film.W * 0.9, y: film.H * 0.24, k: 0.6 } : { x: film.W * 0.71, y: film.H * 0.17, k: 0.9 });
  const page = pageOf(book, words, { isLater: true });
  page.fillUp(0.1);
  const later = note(() => { const { x, y, k } = book(); return { x, y: y + k * 128, k: film.H < 480 ? 0.8 : 1 }; }, "written", "", { lean: 1 });
  hear.paper(0.5);
  await cue("idea", "name");
  takeDown(page, later);
  // And so does everybody around the bay.
  quietNames(true);
  rate = isSmall ? 9 : 15;
  void frame("bay", 3.2);
  sound.mood("lift", { loud: 0.65, open: 1200, seconds: 2 });
  await said;
  await film.wait(1.38);
  rate = 0;
  await pictureOf("direct", payment.receipt());
}
const quietNames = (isQuiet) => names.forEach((one) => one?.box.classList.toggle("shown", !isQuiet));

/** What everybody asks at once. */
async function problem() {
  act = "problem";
  rate = 0;
  teller.ready("stepOne", "stepTwo", "stepThree");
  sound.mood("tense", { loud: 0.45, open: 480, seconds: 1.5 });
  void frame(either("first"), 2.4).then(() => quietNames(false));
  const said = tell("problem", { rest: 0.9 });
  await film.wait(1.1);
  holdOut(IDA, FIRST, 1.6);
  look(IDA, FIRST);
  look(FIRST, IDA);
  await cue("problem", "keep", 0.42);
  await film.wait(path.give(IDA, FIRST, Infinity, { onLand: coinSound(FIRST) }));
  // They turn away with it.
  people[FIRST].lookAt(null);
  people[FIRST].turnTo = people[FIRST].turn + 2.5;
  people[FIRST].backTo = 0.5;
  hear.no(0.4);
  const bad = [note(tillSpot(FIRST, film.isTall ? 26 : -118), "keeps", "bad")];
  if (!isClose()) bad.push(note(paperAt(TOMAS, 0, 2.12, 0, 0), "nothing", "bad", { late: 0.5 }));
  await said;
  await film.wait(1.1);
  takeDown(...bad);
  // It was only a thought. Everything goes back.
  hear.rewind();
  people[FIRST].turnTo = people[FIRST].turn;
  people[FIRST].backTo = 0;
  await film.wait(path.give(FIRST, IDA, amounts[0], { seconds: 0.5, apart: 0.04 }));
}
let card;
/** The word goes into the lock number i, and that opens. */
async function unlock(i, from, seconds = 1) {
  const way = { k: 0 };
  card.at = between(from, keyhole(i), () => way.k);
  await film.during(seconds, (k) => (way.k = k));
  card.show(false);
  path.boxes[i].shine = 1;
  hear.click(side(i));
  path.box(i, { isLocked: false });
}
/** A word, and a lock that only this word opens. */
async function stepOne() {
  act = "one";
  sound.mood("night", { loud: 0.5, open: 640, seconds: 1.5 });
  teller.steps(["s1", "s2", "s3"], 1);
  look(FIRST);
  look(IDA);
  look(TOMAS);
  void frame("baker", 2);
  const said = tell("stepOne", { rest: 0.9 });
  await film.wait(1.6);
  quietNames(true);
  const high = film.isTall ? paperAt(TOMAS, -0.3, 0.62, 0.7) : paperAt(TOMAS, -0.78, 1.42, 0.5);
  card = cardOf(high, words, wordOfTomas);
  hear.word(0.8);
  await cue("stepOne", "lock");
  path.showLock(film.isTall ? [0.62, 0.55, 0.75] : [-0.78, 0.68, 0.5]);
  hear.snap(0.5);
  await cue("stepOne", "only", 0.15);
  await unlock(SECOND, high, 0.8);
  await film.wait(0.7);
  // One for each of the three boxes that stand open between them.
  void frame("all", 1.6).then(() => quietNames(false));
  for (const i of [IDA, FIRST, SECOND]) path.box(i, { isThere: true, isOpen: true });
  await film.wait(0.5);
  for (const i of [IDA, FIRST, SECOND]) {
    path.handOutLock(i);
    hear.hop(4 - i * 2, 0.6);
    await film.wait(0.3);
  }
  await said;
  await film.wait(1);
}
/** Everybody puts the money for the next one into a box and shuts it. */
async function stepTwo() {
  act = "two";
  teller.steps(["s1", "s2", "s3"], 2);
  void frame(either("first"), 1.4);
  look(IDA, FIRST);
  look(FIRST, IDA);
  const said = tell("stepTwo", { rest: 0.5 });
  // The narration and the boxes proceed together. A stop never needs
  // a gesture from the viewer in order to forward the payment.
  for (const i of [IDA, FIRST, SECOND]) {
    await cue("stepTwo", ["first", "second", "third"][i], i ? 0.97 : 0.19);
    if (i > 0) {
      void frame(either(["first", "second", "third"][i]), 1);
      look(i, i + 1);
      look(i + 1, i);
      await film.wait(0.53);
    }
    if (!hands.lock(deal.steps[i], deal.lock)) throw new Error("Somebody has too little money for the box");
    holdOut(i, i + 1, 1.3);
    const long = path.give(i, BOX + i, amounts[i], { seconds: 0.6, onLand: (k) => hear.coin(k, side(i)) });
    await film.wait(long + 0.1);
    path.box(i, { isOpen: false });
    await film.wait(0.4);
    path.box(i, { isLocked: true });
    path.boxes[i].shine = 0.5;
    hear.snap(side(i));
    await film.wait(0.55);
  }
  await said;
  await film.wait(0.5);
}
/** The word goes back up, and at every lock the money comes out for it. */
async function stepThree() {
  act = "three";
  teller.steps(["s1", "s2", "s3"], 3);
  sound.mood("warm", { loud: 0.5, open: 900, seconds: 1.5 });
  teller.ready("fees", "safe", "time");
  const said = tell("stepThree", { rest: 0.4 });
  quietNames(true);
  card.brief();
  card.at = chest(TOMAS);
  card.show(true);
  hear.word(0.9);
  people[TOMAS].pose("sing", 0.6, { seconds: 0.3 });
  await film.wait(1.1);
  people[TOMAS].pose("stand");
  for (const i of [SECOND, FIRST, IDA]) {
    // The money in the box that i has filled is for i + 1.
    if (i !== SECOND) await cue("stepThree", i ? "six" : "seven", 1.32);
    look(i + 1, i);
    look(i, i + 1);
    holdOut(i + 1, i, 1.6);
    if (!hands.open(deal.steps[i], deal.word)) throw new Error("The right word did not open the lock");
    await unlock(i, chest(i + 1), 0.81);
    hear.right(2 - i, side(i));
    await film.wait(0.22);
    path.box(i, { isOpen: true });
    await film.wait(0.24);
    const long = path.give(BOX + i, i + 1, amounts[i], { onLand: coinSound(i + 1) });
    await film.wait(long * 0.9);
    const got = note(tillSpot(i + 1, film.isTall ? 26 : -(38 + amounts[i] * 8)), i === SECOND ? "paid" : "extra", "good");
    await film.wait(0.6);
    if (i === SECOND) await cue("stepThree", "learns");
    takeDown(got);
    // Whoever has filled the box sees with which word it was opened.
    if (i > IDA) void frame(either(["first", "second", "third"][i - 1]), 1);
    const way = { k: 0 };
    const hole = keyhole(i);
    card.at = between(hole, chest(i), () => way.k);
    card.show(true);
    hear.word(side(i));
    await film.during(0.8, (k) => (way.k = k));
    await film.wait(0.24);
  }
  await said;
  await film.wait(0.3);
  teller.noSteps();
  takeDown(card);
}
/** Large, over the bay: the dim one comes down in steps, and the bright one runs back up on its way. */
async function upwards() {
  act = "sky";
  quietNames(true);
  words.hush();
  sound.hush(0.3);
  pace(0.35, 1.5);
  seed.wanted = 0.8;
  void frame("sky", 3.8);
  await feelDown(0, 1.9);
  hear.rise(1.2, 0.16);
  pace(0.06, 2);
  flash.state.tail = 520;
  flash.state.bright = 0.6;
  await climb(632, isCalm ? 2.6 : 1.7);
  sound.mood("home", { loud: 0.85, open: 1500, seconds: 0.4 });
  sound.theme("string", { beat: 0.42, loud: 0.36 });
  sound.thump({ note: 26, loud: 0.8, seconds: 2.6 });
  hear.thunder(0.9, 0.5);
  void film.wait(0.5).then(() => (view.shake = 1));
  flash.state.tail = 1500;
  await film.during(3, (k) => {
    flash.state.bright = isCalm ? 0.8 * (1 - 0.6 * k) : mix(1.35, 0.42, smooth(k * 1.4)) + 0.5 * Math.exp(-(((k * 3 - 0.9) / 0.13) ** 2));
  });
  pace(0.8, 1.6);
  await film.during(1, (k) => {
    flash.state.bright = 0.42 * (1 - k) ** 1.5;
    flash.state.faint = 0.6 * (1 - k);
  });
  flash.state.bright = flash.state.faint = flash.state.back = 0;
  seed.wanted = 0;
  await pictureOf("shares", payment.receipt());
}
/** A new attempt, before the final secret has been disclosed. */
async function safe() {
  act = "safe";
  const { hands: bank, deal: retry } = bakery();
  film.attempt = { bank, retry };
  for (const one of retry.steps) if (!bank.lock(one, retry.lock)) throw new Error("Missing balance on the second attempt");
  sound.mood("open", { loud: 0.45, open: 760, seconds: 2 });
  path.deal([0, 0, 0, 0, ...amounts]);
  for (const i of [IDA, FIRST, SECOND]) path.box(i, { isOpen: false, isLocked: true });
  void frame(either("second"), 2).then(() => quietNames(false));
  const said = tell("safe", { rest: 1 });
  await film.wait(1.9);
  // The stranger pulls at the box that is meant for him, without the word.
  look(SECOND, FIRST);
  holdOut(SECOND, FIRST, 1.6);
  await film.wait(0.3);
  path.boxes[FIRST].rattle = 1;
  hear.rattle(side(FIRST));
  const shut = note(() => ({ ...onScreen(path.overBox(FIRST, 0.24)), k: 1 }), "shut", "bad", { late: 0.3 });
  await cue("safe", "drops");
  takeDown(shut);
  void frame("all", 1.4);
  comeOut(SECOND, false);
  hear.no(0.62);
  const gone = note(paperAt(SECOND, 0, 1.95, 0), "gone", "bad");
  await cue("safe", "back", 0.5);
  for (const i of [SECOND, FIRST, IDA]) {
    if (!bank.giveBack(retry.steps[i])) throw new Error("An unresolved box was omitted");
    path.box(i, { isOpen: true, isLocked: false });
    hear.back(i * 2, side(i));
    void film.wait(0.25).then(() => path.give(BOX + i, i, amounts[i], { onLand: coinSound(i) }));
    await film.wait(0.35);
  }
  await film.wait(1);
  const returned = note(tillSpot(IDA, film.isTall ? 26 : -94), "returned", "good");
  hear.right(3, 0.1);
  look(IDA);
  await said;
  await film.wait(0.4);
  takeDown(returned, gone);
  quietNames(true);
  await pictureOf("deadlines", { ends: retry.steps.map(({ until }) => until) });
}
/** What you see of it. */
async function quick() {
  act = "quick";
  sound.mood("warm", { loud: 0.5, open: 900, seconds: 1.5 });
  weather.wanted = 0.25;
  pace(1, 1);
  await film.wait(0.2);
  quietNames(true);
  for (const i of [IDA, FIRST, SECOND]) path.box(i, { isThere: false });
  path.visit(true);
  people[IDA].turnTo = -0.55;
  look(IDA, TOMAS);
  look(TOMAS, IDA);
  people[TOMAS].turnTo = 0.5;
  comeOut(SECOND);
  path.code.visible = true;
  void frame("counter", 0);
  rate = isSmall ? 2 : 4;
  const said = tell("quick", { rest: 0.9 });
  await film.wait(0.5);
  names[IDA] = takeDown(names[IDA]);
  names[TOMAS] = takeDown(names[TOMAS]);
  names[IDA] = hang("name", () => {
    const at = path.at(TOMAS, path.half + 1.72, -0.17, 0.95);
    return { ...onScreen(at), k: clamp(metreAt(at) / 128, 0.78, 1.25) };
  }, { text: () => words.of("ida"), lean: -1 });
  nameOf(TOMAS);
  const phone = phoneOf(() => {
    const at = path.at(TOMAS, path.half + (film.isTall ? 0.95 : 1.02), film.isTall ? 2.1 : 1.52, 0.3);
    return { ...onScreen(at), k: film.H < 480 ? 0.56 : film.isTall ? 0.78 : 1 };
  }, words);
  people[IDA].pose("reach", 0.8);
  await cue("quick", "few");
  phone.show("waits");
  hear.right(0, 0.6);
  await cue("quick", "paid");
  phone.show("done");
  // The same as before, only this time nobody has to look.
  for (let i = 0; i < 3; i++) path.give(i, i + 1, amounts[i], { apart: 0.03, onLand: i === 2 ? coinSound(TOMAS) : undefined });
  hear.right(3, 0.6);
  sound.thump({ note: 45, loud: 0.3 });
  people[IDA].pose("stand");
  await film.wait(0.7);
  path.handOver();
  void sound.cue("crust", { level: 0.58, pan: 0.15 });
  hear.paper(0.6);
  await said;
  await film.wait(0.8);
  takeDown(phone);
}
async function home() {
  act = "home";
  rate = isSmall ? 4 : 7;
  sound.mood("home", { loud: 0.6, open: 1000, seconds: 2 });
  weather.wanted = 0.08;
  void frame("calm", 3.4);
  void film.wait(1.6).then(() => quietNames(false));
  look(TOMAS);
  look(IDA);
  await tell("take", { rest: 1.6 });
  act = "next";
  rate = 0;
  sound.mood("open", { loud: 0.4, open: 700, seconds: 2 });
  const said = tell("next", { rest: 0.9 });
  await film.wait(0.6);
  // Three pairs of eyes, and one loaf that is pressed a little closer.
  for (const i of [TOMAS, SECOND, FIRST]) look(i, IDA), await film.wait(0.25);
  people[IDA].turnTo = 0.9;
  await said;
  quietNames(true);
  await words.end({ from: () => ({ ...onScreen(path.loaf()), size: 60 }) });
  act = "over";
}

const failed = (error) => setTimeout(() => { throw error; });
document.fonts?.load?.("400 24px Fraunces").catch(() => {});
path.lay(innerWidth < innerHeight * 0.95);
film.start(renderer);
frame("all");
globalThis.film = Object.assign(film, {
  path, hands, deal, payment, amounts, crowd, words, view, guard, flash, tempo, eye, names, net, SHOTS, lanterns, isClose,
  /** For the tour: runs until something is so. */
  async to(test, most = 240) {
    film.isBlind = true;
    let isFound = false;
    for (let t = 0; t < most && !(isFound = Boolean(test())); t += 0.05) await film.run(0.05, 0.05);
    film.isBlind = false;
    return isFound;
  },
});
Object.defineProperties(film, { act: { get: () => act }, paid: { get: () => paid }, shot: { get: () => framing }, line: { get: () => document.getElementById("together-line").textContent } });
for (const one of [slow, idea, problem, stepOne, stepTwo, stepThree, upwards, safe, quick, home]) await one();
