// The Flash Runs Back. One storm, one bay, and one light that is drawn the same way whether it belongs to a cloud or to somebody who buys bread.
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, outBack, smooth, smoother } from "../../shared/together/film.js";
import { opening, skip } from "../../shared/together/star.js";
import { createWords } from "../../shared/together/words.js";
import { hear, sound } from "./hear.js";
import { spoken } from "./lines.js";
import { fits, lockOf, Network, newWord } from "./pay.js";
import { Leader, Ways } from "./scene/bolts.js";
import { dice } from "./scene/dice.js";
import { homes, IDA, pairs, slope, step as front, TOMAS } from "./scene/homes.js";
import { buildLand, buildSea, buildTrees, height } from "./scene/land.js";
import { rainLook } from "./scene/rain.js";
import { air, bolts, camera, bloom, canvas, draw, fit, parts, renderer, front as ahead, land, lens, sea } from "./scene/stage.js";
import { buildBoats, buildChests, buildFolk, buildHalos, buildHuts, buildLocks, buildPeople, buildPorches, buildSteam } from "./scene/village.js";
import { laid, LAMPS, world } from "./scene/world.js";

const isSmall = Math.min(innerWidth, innerHeight) < 600;
const { sin, cos, max, min, hypot, random, PI } = Math;

// ---------------------------------------------------------------- what is there
const huts = buildHuts(homes);
const boats = buildBoats(homes);
const porches = buildPorches(homes);
const steam = buildSteam();
const chests = buildChests(40);
const halos = buildHalos(700);
homes[IDA].isEmpty = homes[TOMAS].isEmpty = true;
const folk = buildFolk(homes);
const hops = new Float32Array(homes.length).fill(9);
const locks = buildLocks(40);
const ways = new Ways(2, pairs.map(([a, b]) => [front(homes[a]), front(homes[b])]));
/** The flash of the sky, and the one that comes down to Ida. */
const flash = new Leader(0);
const second = new Leader(1);
const [ida, tomas] = [homes[IDA], homes[TOMAS]];
const spotOf = (home, x, z, y = 0.3) => ({ x: home.x + x * home.size, y: home.y + y * home.size, z: home.z + z * home.size });
const { group, people } = buildPeople([
  { ...spotOf(ida, -0.2, 5.4), size: 2.05, turn: 0.5, coat: [0.24, 0.045, 0.085], second: [0.50, 0.46, 0.40], skin: [0.52, 0.36, 0.28], hat: "shawl", round: 1.06 },
  { ...spotOf(tomas, -0.2, 5.5), size: 2.3, turn: 0.35, coat: [0.06, 0.10, 0.19], second: [0.70, 0.67, 0.60], skin: [0.40, 0.25, 0.17], hat: "baker", round: 1.12 },
  { ...spotOf(ida, -1.7, 5.3), size: 2.3, turn: 0.6, coat: [0.12, 0.17, 0.13], second: [0.10, 0.08, 0.07], skin: [0.46, 0.31, 0.23], hat: "brim", round: 1 },
]);
const [IdaHolm, TomasRivera, stranger] = people;
stranger.body.visible = false;
land.add(buildLand(homes), buildTrees(homes, isSmall ? 3400 : 6500), huts.mesh, boats.mesh, ...porches.map(({ mesh }) => mesh), folk.mesh, chests.mesh, group);
air.add(halos.mesh, steam.mesh);
bolts.add(flash.mesh, second.mesh, ways.mesh);
ahead.add(locks.mesh);
sea.add(buildSea());

const luck = dice(2009);
const net = new Network(homes.length, pairs, luck);
/** How brightly every hut is lit. It gets a little more with everything that passes through. */
const warmth = new Float32Array(homes.length).fill(1);
const wanted = new Float32Array(homes.length).fill(1);
/** Not everybody has the same lamp. */
const bright = homes.map(({ luck }, i) => (i < 2 ? 1.15 : 0.35 + luck * 0.8));

// ---------------------------------------------------------------- the camera
const near = (home, [x, y, z], [tx, ty, tz], fov) => ({ at: [home.x + x, home.y + y, home.z + z], to: [home.x + tx, home.y + ty, home.z + tz], fov });
const SHOTS = {
  storm: { at: [-120, 22, 700], to: [-60, 225, 0], fov: 52, tall: { at: [-190, 24, 720], to: [-170, 235, 0], fov: 62 } },
  strike: { at: [-150, 16, 620], to: [-130, 235, 0], fov: 58, tall: { at: [-200, 18, 700], to: [-185, 245, 0], fov: 66 } },
  ida: { ...near(ida, [8.5, 5.6, 30], [-3.4, 5.6, 8], 40), close: 1, tall: { ...near(ida, [7, 6.2, 36], [-0.8, 5.4, 9], 46), close: 1 } },
  tomas: { ...near(tomas, [-10, 5.8, 30], [0.4, 5.4, 8], 40), close: 1, tall: { ...near(tomas, [-9, 6.4, 37], [-1.4, 5.4, 9], 46), close: 1 } },
  lock: { ...near(tomas, [-14, 11, 56], [3.4, 7.4, 6], 42), close: 1, tall: { ...near(tomas, [-14, 13, 104], [4.8, 7, 6], 46), close: 1 } },
  slope: { at: [6, 150, 430], to: [10, 124, -150], fov: 51, tall: { at: [-4, 165, 470], to: [2, 150, -150], fov: 60 } },
  turn: { at: [-70, 120, 640], to: [-62, 262, -150], fov: 57, tall: { at: [-55, 130, 740], to: [-50, 272, -150], fov: 68 } },
  bay: { at: [-86, 236, 800], to: [-50, 104, 0], fov: 55, tall: { at: [-10, 330, 700], to: [16, 112, -60], fov: 60 } },
  end: { at: [-150, 40, 780], to: [-150, 300, 0], fov: 52, tall: { at: [-200, 40, 800], to: [-190, 290, 0], fov: 62 } },
};
const view = { at: new THREE.Vector3(), to: new THREE.Vector3(), fov: 50, shake: 0 };
let framing = { from: undefined, name: "storm", k: 1 };
const customs = {};
const shotOf = (name) => {
  const shot = customs[name] ?? SHOTS[name];
  return film.isTall && shot.tall ? shot.tall : shot;
};
function frame(name, seconds = 0) {
  framing = { from: seconds ? { at: view.at.clone(), to: view.to.clone(), fov: view.fov, close: world.close.value } : undefined, name, k: seconds ? 0 : 1 };
  const mine = framing;
  return seconds ? film.during(isCalm ? seconds * 0.8 : seconds, (k) => mine === framing && (mine.k = k)) : undefined;
}
const place = new THREE.Vector3();
function moveCamera(time) {
  const shot = shotOf(framing.name);
  const e = smoother(framing.k);
  view.at.fromArray(shot.at);
  view.to.fromArray(shot.to);
  view.fov = shot.fov;
  if (framing.from && framing.k < 1) {
    view.at.lerpVectors(framing.from.at, place.copy(view.at), e);
    // Go over a slope and not through it.
    view.at.y += sin(e * PI) * min(60, framing.from.at.distanceTo(place) * 0.05);
    view.to.lerpVectors(framing.from.to, place.copy(view.to), e);
    view.fov = mix(framing.from.fov, shot.fov, e);
  }
  world.close.value = framing.from ? mix(framing.from.close, shot.close ?? 0, e) : (shot.close ?? 0);
  camera.position.copy(view.at);
  const far = max(0.06, view.at.distanceTo(view.to) * 0.0022);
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
  return { x: (place.x * 0.5 + 0.5) * film.W, y: (0.5 - place.y * 0.5) * film.H, isBehind: place.z > 1 };
};
const perMetre = ({ x, y, z }) => film.H / (2 * Math.tan((camera.fov * PI) / 360) * place.set(x, y, z).distanceTo(camera.position));
/** Where a point of the screen lies on the wall of air in which the flash comes down. */
const WALL = -10;
function inTheAir(x, y) {
  place.set((x / film.W) * 2 - 1, 1 - (y / film.H) * 2, 0.5).unproject(camera).sub(camera.position);
  const k = (WALL - camera.position.z) / min(place.z, -0.001);
  return { x: camera.position.x + place.x * k, y: camera.position.y + place.y * k, z: WALL };
}

// ---------------------------------------------------------------- light
/** Where the light waits in the cloud. */
const SEED = { x: -236, y: 632, z: WALL };
const seed = { light: 0, wanted: 0 };
let lamps = [];
const lamp = (at, size, strong, tint = [1, 0.95, 1.1]) => strong > 0.003 && lamps.push({ at, size, strong, tint });
/** The same curve as in the shader of the bolts. */
const shining = (s, reached, tail) => (s > reached ? 0 : 0.3 + 0.9 * Math.exp(-(reached - s) / (tail * 0.22)) + 0.55 * Math.exp(-(reached - s) / tail));
/**
 * Large light may rise fast, but at most once in 1.1 seconds. Everything in between rises slowly. So no more than one flash a second fills the picture,
 * whatever a hand does, and with reduced motion there is none at all, only a glow.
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
  lamp(SEED, 60, seed.light * (0.85 + 0.15 * sin(now * 2.1) * sin(now * 0.9)) * 0.95);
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
  for (const one of [flash, second]) {
    const { back, bright, out, faint, tail } = one.state;
    if (one.path && bright > 0.004 && back > 0) {
      const { long } = one.state;
      for (const [k, strong] of [[0.9, 2.4], [0.72, 1.5], [0.45, 0.8], [0.2, 0.6], [0.02, 0.5]]) {
        const s = shining(long * k, back, tail) * bright;
        if (s > 0) lamp(one.place(long * k), 34, s * strong * power.value);
        large += (s * strong) / 5;
      }
      if (back < long) lamp(one.place(back), 16, bright * 0.9);
    } else if (one.growth && faint > 0.05 && out > 0) lamp(one.tip, 12, faint * 0.10);
  }
  // From close by, a light that opens a box must not fill the picture.
  const calmer = 1 - 0.92 * world.close.value;
  for (const one of sparks) lamp(one.at, one.size, one.strong * calmer, one.tint), (large += one.strong * 0.05);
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
}
const abs = Math.abs;
const power = { value: 1 };
const guardShare = () => power.value;
const eye = { value: 1.5 };
let sparks = [];

// ---------------------------------------------------------------- time and weather
const tempo = { now: 1, wanted: 1, soon: 5 };
const weather = { wet: 1, wanted: 1 };
const pace = (wanted, soon = 5) => Object.assign(tempo, { wanted, soon });

// ---------------------------------------------------------------- the hand
const hand = { x: 0, y: 0, isDown: false, isFilm: false, taps: 0 };
let onMove = () => {};
let onTap = () => {};
canvas.addEventListener("pointerdown", (event) => {
  canvas.setPointerCapture(event.pointerId);
  Object.assign(hand, { x: event.clientX, y: event.clientY, isDown: true, isFilm: false, from: { x: event.clientX, y: event.clientY } });
  onTap(hand);
  onMove(hand);
});
canvas.addEventListener("pointermove", (event) => {
  Object.assign(hand, { x: event.clientX, y: event.clientY });
  if (hand.isDown) onMove(hand);
});
for (const kind of ["pointerup", "pointercancel"]) canvas.addEventListener(kind, () => (hand.isDown = false));

// Invisible buttons for keyboard and screen readers, over what can be touched right now.
const holder = document.querySelector("#huts");
let choices = [];
function offer(list) {
  const isInside = holder.contains(document.activeElement);
  choices = list;
  holder.replaceChildren(...list.map(({ name, act }) => {
    const button = Object.assign(document.createElement("button"), { type: "button" });
    button.setAttribute("aria-label", words.of(name));
    button.onclick = () => (film.touched(), act());
    return button;
  }));
  if (isInside) holder.firstChild?.focus({ preventScroll: true });
}
function layChoices() {
  choices.forEach(({ at }, i) => {
    const { x, y } = onScreen(at());
    holder.children[i].style.transform = `translate(${clamp(x, 30, film.W - 30)}px, ${clamp(y, 30, film.H - 30)}px)`;
  });
}

// Words that stand at somebody's side.
const names = document.querySelector("#names");
const tags = new Set();
function tag(text, at, { seconds = 3, kind = "" } = {}) {
  const span = Object.assign(document.createElement("span"), { textContent: text, className: kind });
  names.append(span);
  const one = { span, at, half: span.offsetWidth / 2 + 10 };
  tags.add(one);
  requestAnimationFrame(() => requestAnimationFrame(() => span.classList.add("shown")));
  void film.wait(seconds).then(async () => {
    span.classList.remove("shown");
    await film.wait(0.9);
    span.remove();
    tags.delete(one);
  });
}
function layTags() {
  for (const { span, at, half } of tags) {
    const { x: middle, y } = onScreen(at());
    const x = clamp(middle, half, film.W - half);
    span.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
  }
}

// ---------------------------------------------------------------- payments one can see
/** What every box looks like: hut -> { shown, open, near, shake, lit, ring }. */
const boxes = new Map();
const boxAt = (hut) => {
  if (!boxes.has(hut)) boxes.set(hut, { hut, shown: 0, wanted: 0, open: 0, lid: 0, near: 0, shake: 0, lit: 0, ring: 0, ringWanted: 0, burst: 0 });
  return boxes.get(hut);
};
/** What somebody pays for, beside the hut. Never more than a few, and never one over the other. */
let sinceGift = 0;
function giftAt(home, text) {
  const { x, y, isBehind } = onScreen(home);
  const most = isSmall ? 2 : 3, apart = isSmall ? 110 : 190;
  if (sinceGift < 0.8 || tags.size >= most || isBehind || x < film.W * 0.1 || x > film.W * 0.9 || y < 90 || y > film.H * 0.72) return;
  if ([...tags].some(({ span }) => span.textContent === text)) return;
  for (const { at } of tags) if (hypot(onScreen(at()).x - x, (onScreen(at()).y - y) * 2.4) < apart) return;
  sinceGift = 0;
  tag(text, () => ({ ...home, y: home.y + 11 * SIZE_ }), { seconds: 2, kind: "gift" });
}
/** The state of every way in this moment. Whoever is brighter counts. */
const lights = new Map();
const wayOf = ({ channel, from }) => ({ n: channel.id, isTurned: channel.a === from ? 0 : 1 });
function lightWay(step, state) {
  const { n, isTurned } = wayOf(step);
  const known = lights.get(n);
  const weight = (state.bright ?? 0) * 3 + (state.faint ?? 0);
  if (known && known.weight > weight) return;
  lights.set(n, { weight, state: { ...state, isTurned } });
}
const along = (step, k) => {
  const { n, isTurned } = wayOf(step);
  return ways.place(n, isTurned ? 1 - k : k);
};
/** Every flash between the huts lies on the hill and on the water below it. */
function shineOnLand(n, { out, back = 0, faint = 0, bright = 0, isTurned }) {
  const long = ways.long[n], many = max(3, Math.ceil(long / 16));
  for (let i = 0; i <= many; i++) {
    const k = i / many, s = isTurned ? k * long : (1 - k) * long;
    const strong = (s <= back ? bright * 0.34 : 0) + (long - s <= out ? faint * 0.045 : 0);
    if (strong > 0.004) laid.put(ways.place(n, k), strong * guardShare());
  }
}
const metres = (step) => ways.long[step.channel.id];
const hutScreen = (hut) => onScreen(front(homes[hut]));

/** One payment as a picture. at: how many steps the promise has gone, back: how many steps the word has come back. */
const shown = { steps: [], at: 0, back: 0, bright: 0, faint: 1 };
function drawPayment(one) {
  one.steps.forEach((step, i) => {
    const long = metres(step);
    const out = clamp(one.at - i) * long * 1.02;
    const back = clamp(one.back - (one.steps.length - 1 - i)) * long * 1.02;
    if (out <= 0) return;
    lightWay(step, { out, back, faint: one.faint * (one.back > 0 ? 0.6 : 1), bright: back > 0 ? one.bright * (1 - 0.75 * world.close.value) : 0, tail: long * 1.6, warm: one.warm ?? 0 });
  });
}

// ---------------------------------------------------------------- the clock
let now = 0;
let sincePluck = 0;
const crowd = [];
const film = createFilm({
  resize: fit,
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
    sinceGift += dt;
    lights.clear();
    sparks = [];
    act.step?.(dt, time);
    if (shown.steps.length > 0) drawPayment(shown);
    stepCrowd(dt);
    shine(dt, time);
    for (const one of [flash, second]) one.show();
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
    layChoices();
    layTags();
  },
  draw,
});
const dimmed = new Set();
const words = createWords(film, sound, spoken);
const act = { name: "", step: undefined };

function stepThings(dt, time) {
  halos.begin();
  const tall = film.isTall ? 1.25 : 1;
  // From close by, the light in the mist is thin.
  const veil = (at) => clamp(hypot(at.x - view.at.x, at.y - view.at.y, at.z - view.at.z) / 420, 0.02, 1);
  homes.forEach((home, i) => {
    const before = warmth[i];
    warmth[i] = follow(warmth[i], net.dark.has(i) ? 0 : wanted[i] * bright[i], dt, 3);
    wanted[i] = follow(wanted[i], min(wanted[i], 1.35), dt, 0.8);
    if (abs(before - warmth[i]) > 0.002) (home.isBoat ? boats : huts).light(i, warmth[i]);
    hops[i] += dt;
    folk.set(i, i === secret.away ? -99 : hops[i] < 0.9 ? abs(sin((hops[i] / 0.45) * PI)) * 0.55 * (1 - hops[i]) : 0, 0.35 + warmth[i] * 0.8);
    const w = warmth[i] * (0.93 + 0.07 * sin(time * 3 + i * 9)) * veil(home) * 0.7;
    if (home.isBoat) {
      const [c, d] = [cos(home.turn) * 1.08 * home.size, sin(home.turn) * 1.08 * home.size];
      const y = home.y + (5.1 + sin(world.time.value * 1.1 + home.z) * 0.16) * home.size;
      halos.put(home.x + c, y, home.z - d, 12 * tall, 0.55 * w, 0.27 * w, 0.085 * w);
      halos.put(home.x + c, y, home.z - d, 20, 0.12 * w, 0.055 * w, 0.016 * w);
      return;
    }
    for (const s of [-1, 1]) halos.put(home.x + s * 2.35 * home.size, home.y + 2.75 * home.size, home.z + 3.6 * home.size, 9 * tall, 0.34 * w, 0.155 * w, 0.045 * w);
    halos.put(home.x, home.y + 3 * home.size, home.z + 5 * home.size, 24, 0.085 * w, 0.036 * w, 0.010 * w);
  });
  const [lids, rings] = [[], []];
  for (const box of boxes.values()) {
    box.shown = follow(box.shown, box.wanted, dt, 7);
    box.ring = follow(box.ring, box.ringWanted, dt, 6);
    box.lid = follow(box.lid, box.open, dt, 11);
    box.shake = follow(box.shake, 0, dt, 5);
    box.lit = follow(box.lit, box.open * 1.6 + box.shown * 0.3, dt, 8);
    if (box.isBurst) box.burst = min(1, box.burst + dt * 1.5);
    if (box.shown < 0.01 && box.wanted === 0) {
      boxes.delete(box.hut);
      continue;
    }
    const at = front(homes[box.hut]);
    const jump = sin(time * 55) * box.shake * 0.35;
    lids.push({ x: at.x + jump, y: homes[box.hut].y + 0.3 * SIZE_, z: at.z + 0.4, size: 1.18 * SIZE_, turn: -0.18, open: outBack(clamp(box.lid), 1.2) + box.shake * abs(sin(time * 47)) * 0.10, shown: max(0.001, box.shown), lit: box.lit });
    const k = box.lit * (0.1 + 0.9 * veil(at));
    halos.put(at.x, at.y + 1.5, at.z + 2, 15 + box.lit * 6, 0.24 * k, 0.15 * k, 0.06 * k);
    rings.push({ x: at.x, y: at.y + 1.6 * SIZE_, z: at.z, size: 5.6 * SIZE_ * (0.7 + 0.3 * box.ring), shown: box.ring, near: box.near, open: box.burst, shake: box.shake });
  }
  chests.show(lids);
  locks.show(rings);
  locks.uniforms.clock.value = time;
  locks.uniforms.heat.value = follow(locks.uniforms.heat.value, 0, dt, 2.6);
  // The two of them, and the one who would like to keep it.
  for (const [one, home, k] of [[IdaHolm, ida, 0], [TomasRivera, tomas, 1], [stranger, stranger.home ?? ida, 2]]) {
    one.lit(home.x + 1.6 * SIZE_, home.y + 3.2 * SIZE_, home.z + 8.4 * SIZE_, 0.5 - 0.4 * world.close.value);
    one.body.rotation.z = sin(time * 0.9 + k * 2) * 0.012;
    one.head.rotation.y = sin(time * 0.43 + k * 3) * 0.22 + (one.looks ?? 0);
    one.head.rotation.x = follow(one.head.rotation.x, one.nod ?? 0, dt, 4);
    one.arms.forEach((arm, i) => {
      arm.rotation.x = follow(arm.rotation.x, (one.reach?.[i] ?? -0.25) + sin(time * 0.9 + i + k) * 0.03, dt, 6);
    });
  }
  // Ida carries a lantern: the light she wants to give.
  if (lantern.light > 0.01) {
    const at = lanternAt();
    const k = lantern.light * (0.012 + 0.988 * veil(at) ** 2);
    const core = lantern.light * (1 - 0.8 * world.close.value);
    halos.put(at.x, at.y, at.z, 20, 0.85 * k, 0.60 * k, 0.34 * k);
    halos.put(at.x, at.y, at.z, 1.9, 1.5 * core, 1.1 * core, 0.6 * core);
  }
  lantern.light = follow(lantern.light, lantern.wanted, dt, 3);
  // Three lights that throw shadows: hers in the hand, his on the table, and the lock over the box of the one who would like to keep it.
  const flicker = 1 + 0.05 * sin(time * 11) * sin(time * 4.3);
  const table = spotOf(tomas, -1.8, 6.15, 1.86);
  const held = stranger.body.visible ? boxes.get(secret.thief) : undefined;
  const shut = held && front(stranger.home);
  [[lanternAt(), 15 * lantern.light * flicker, IdaHolm], [table, 26 * flicker, TomasRivera], [shut ? { x: shut.x, y: shut.y + 2, z: shut.z + 3 } : table, held ? 26 * held.ring + 40 * locks.uniforms.heat.value : 0, stranger]].forEach(([at, strong, who], i) => {
    const { x, y, z } = who.body.position;
    world.lanternAt.value[i].set(at.x, at.y, at.z, strong);
    world.feet.value[i].set(x, y + 0.6, z, 0.60 * who.size);
    world.head.value[i].set(x, y + 2.75 * who.size, z);
  });
  world.lanternIs.value[2].set(0.62 + 0.5 * locks.uniforms.heat.value, 0.52, 1.05 - 0.6 * locks.uniforms.heat.value);
  halos.put(table.x, table.y, table.z, 2.6, 0.35 * world.close.value, 0.20 * world.close.value, 0.07 * world.close.value);
  steam.set(spotOf(tomas, -3.0, 5.6, 1.9), 1.6 * world.close.value);
  for (const one of crumbs) {
    one.t += dt / one.seconds;
    const k = smooth(one.t);
    const p = { x: mix(one.from.x, one.to.x, k), y: mix(one.from.y, one.to.y, k) + sin(k * PI) * 7, z: mix(one.from.z, one.to.z, k) };
    halos.put(p.x, p.y, p.z, 6 * tall, 1.9, 1.25, 0.45);
    halos.put(p.x, p.y, p.z, 15 * tall, 0.35, 0.21, 0.07);
  }
  for (let i = crumbs.length - 1; i >= 0; i--) if (crumbs[i].t >= 1) crumbs.splice(i, 1)[0].done?.();
  for (const { at, light, size } of beacons) halos.put(at.x, at.y, at.z, size, 0.52 * light, 0.44 * light, 0.95 * light);
  halos.end();
}
const SIZE_ = homes[0].size;
const lantern = { light: 0, wanted: 0 };
const lanternAt = () => ({ x: ida.x + 0.75 * SIZE_, y: ida.y + 1.8 * SIZE_, z: ida.z + 6.63 * SIZE_ });
const crumbs = [];
let beacons = [];

/** The promise at this hut has become a payment: the lid springs open, and what is in it goes into the hut. */
function springOpen(hut, crumb = 1) {
  const box = boxAt(hut);
  Object.assign(box, { open: 1, isBurst: true });
  const at = front(homes[hut]);
  crumbs.push({ t: 0, seconds: 0.9, from: { x: at.x, y: at.y + 3, z: at.z + 1 }, to: { x: homes[hut].x, y: homes[hut].y + 3 * SIZE_, z: homes[hut].z + 3 * SIZE_ }, done: () => ((wanted[hut] = 1.9 * crumb), (hops[hut] = 0)) });
}

// ---------------------------------------------------------------- 1. the flash
const groundAt = (x) => max(0, height(x, WALL));
function beginLeader(one = flash, set = {}) {
  one.begin({ from: SEED, to: { x: SEED.x, y: 300, z: WALL }, cell: 13, seed: Math.floor(random() * 1e6), pull: 0.46, sharp: 2.3, most: 1450, ...set });
  one.state.tail = 420;
}
async function theFlash() {
  film.touched();
  act.name = "leader";
  seed.wanted = 1;
  let budget = 0, isLed = false, contact = false;
  beginLeader();
  flash.state.faint = 0;
  const target = { x: SEED.x, y: 560 };
  onTap = () => {
    if (isLed) return;
    isLed = true;
    pace(0.012, 3.5);
    words.hush();
    hear.touch(hand.x / film.W);
    sound.mood("night", { loud: 0.4, open: 420 });
  };
  onMove = () => Object.assign(target, inTheAir(hand.x, hand.y));
  if (hand.isDown) onTap(), onMove();
  let ghost;
  const ghostGoes = () => {
    if (ghost) return;
    onTap();
    hand.isFilm = true;
    ghost = film.during(4.6, (k) => {
      if (hand.isDown) return;
      const e = smooth(k);
      Object.assign(target, { x: SEED.x - 30 * sin(e * 5) - 26 * e, y: mix(540, -10, e) });
    });
  };
  offer([{ name: "light", at: () => SEED, act: ghostGoes }]);
  act.step = (dt, time) => {
    const { growth } = flash;
    beacons = [{ at: SEED, light: isLed ? 0 : 0.25 + 0.15 * sin(time * 2.2), size: 90 }];
    if (!isLed) return;
    const ground = groundAt(target.x);
    const isLow = target.y < ground + 20 || flash.tip.y < groundAt(flash.tip.x) + 95;
    const x = isLow && target.y > ground + 20 ? flash.tip.x : target.x;
    growth.to.x = follow(growth.to.x, clamp(x, -900, 700), dt, 20);
    growth.to.y = isLow ? groundAt(growth.to.x) : max(ground, min(target.y, 600));
    flash.state.faint = follow(flash.state.faint, hand.isDown || ghost ? 1 : 0.45, dt, 6);
    budget += dt * 270;
    // It goes in jerks, as the real one does: a step, a breath, a step.
    if (budget < 9) return;
    const isThere = growth.distance(flash.tip) < growth.cell * (isLow ? 1.75 : 2.6);
    if (!isThere && growth.sites.length < 1440) {
      if (flash.grow(Math.floor(budget)) > 0) {
        const { x: sx, y: sy } = onScreen(flash.tip);
        hear.step(sx / film.W, sy / film.H, time);
      }
    } else if (isThere && isLow) contact = true;
    else if (growth.sites.length >= 1440) {
      // It has lost itself in branches. The cloud sends a new one.
      beginLeader();
      flash.state.faint = 0.5;
    }
    budget = 0;
  };
  void words.say("take", { seconds: Infinity });
  await film.until(() => isLed, 8.5);
  if (!isLed) ghostGoes();
  // Whoever lets go half way gets help.
  await film.until(() => {
    if (!contact && !hand.isDown && film.idle > 6) ghostGoes();
    return contact;
  }, 45);
  words.hush();
  offer([]);
  onTap = onMove = () => {};
  act.step = undefined;
  beacons = [];
  flash.meet();
  hear.contact();
  sound.hush();
  pace(0, 9);
  // Nothing. One breath long.
  await film.during(1.05, (k) => (flash.state.faint = 0.85 * (0.55 + 0.45 * k)));

  // Once as fast as it is.
  act.name = "strike";
  pace(1, 40);
  seed.wanted = 0;
  strike(flash, 1.25);
  hear.rise(0.12, 0.06);
  hear.thunder(1, 1.35);
  void film.wait(1.35).then(() => (view.shake = 1));
  await film.wait(3.4);
  await words.say("which", { seconds: 2.7 });

  // And again, slowly, in the hand.
  act.name = "pull";
  hear.rewind();
  pace(-0.9, 5);
  flash.state.bright = 0;
  await film.during(1.5, (k) => (flash.state.faint = 0.7 * smooth(k)));
  pace(0.0015, 6);
  const { long } = flash.state;
  let goal = 0, isPulled = false, top = 0, before = 0;
  const metresAt = (y) => {
    // The front stays level with the finger.
    let best = 0, near = Infinity;
    for (const spot of flash.path) {
      const d = abs(onScreen(spot).y - y);
      if (d < near) (near = d), (best = spot.back);
    }
    return best;
  };
  onMove = () => {
    isPulled = true;
    const roof = film.H * 0.07;
    goal = hand.y < roof ? long * 1.02 : metresAt(hand.y);
  };
  const auto = () => {
    isPulled = true;
    void film.during(isCalm ? 5 : 3.6, (k) => !hand.isDown && (goal = long * 1.02 * smooth(k)));
  };
  offer([{ name: "pull", at: () => flash.place(max(0, flash.state.back)), act: auto }]);
  void words.say("again", { seconds: Infinity });
  flash.state.bright = 1;
  flash.state.tail = 520;
  act.step = (dt, time) => {
    flash.state.back = follow(flash.state.back, goal, dt, isCalm ? 4 : 9);
    const at = flash.place(min(long, max(1, flash.state.back)));
    beacons = isPulled ? [] : [{ at: flash.place(1), light: 1.1 + 0.5 * sin(time * 3), size: 46 }];
    if (flash.state.back / long > 0.985) top += dt;
    if (abs(flash.state.back - before) > long / 15) {
      before = flash.state.back;
      hear.scrub(before / long, onScreen(at).x / film.W);
    }
  };
  await film.until(() => isPulled, 7);
  if (!isPulled) auto();
  words.hush();
  const helped = film.wait(15).then(() => top > 0.35 || auto());
  await film.until(() => top > 0.35, 21);
  void helped;
  onMove = () => {};
  offer([]);
  act.step = undefined;
  beacons = [];
  flash.state.back = long * 1.02;
  hear.thunder(0.7, 1.1, 0.6);
  void words.say("up", { seconds: 3.4 });
  void film.during(3.2, (k) => (flash.state.bright = mix(1.25, 0.45, smooth(k))));
  await film.wait(2.6);
  pace(1, 1.6);
  await film.during(2.6, (k) => {
    flash.state.bright = 0.45 * (1 - k) ** 1.5;
    flash.state.faint = 0.6 * (1 - k);
  });
  flash.state.bright = flash.state.faint = 0;
}
/** The whole way at once, and then it cools. */
function strike(one, strong = 1.2, seconds = 1.7) {
  one.state.back = one.state.long * 1.05;
  one.state.faint = 0.2;
  one.state.tail = 1500;
  return film.during(isCalm ? 2.6 : seconds, (k, t) => {
    if (isCalm) {
      one.state.back = one.state.long * 1.05 * smooth(k * 1.6);
      one.state.bright = strong * 0.6 * sin(clamp(k) * PI) ** 0.8;
    } else one.state.bright = strong * (1.25 * Math.exp(-t * 4.2) + 0.42 * Math.exp(-(((t - 0.42) / 0.16) ** 2))) * (1 - smooth((k - 0.7) / 0.3));
    one.state.faint = 0.2 * (1 - k);
  });
}

// ---------------------------------------------------------------- 2. the bread
const AMOUNT = 3_000_000; // three thousand satoshis, a loaf
const secret = { word: newWord() };
secret.lock = lockOf(secret.word);
/** The promise goes one hut further. */
async function promise(step, i, seconds = 0.42) {
  if (!net.lock(step, secret.lock)) throw new Error("There was no money on this side");
  shown.steps = [...shown.steps.slice(0, i), step];
  await film.during(seconds, (k) => (shown.at = i + smooth(k)));
  const box = boxAt(step.to);
  Object.assign(box, { wanted: 1, ringWanted: 1, near: 0, open: 0, burst: 0, isBurst: false });
  box.lid = 0.9;
  hear.hop(i, hutScreen(step.to).x / film.W);
}
/** The time is up, one after the other, back to Ida. */
async function giveBack(seconds = 0.22) {
  for (let i = shown.steps.length - 1; i >= 0; i--) {
    const step = shown.steps[i];
    const box = boxAt(step.to);
    box.wanted = box.ringWanted = 0;
    net.giveBack(step);
    hear.back(i, hutScreen(step.to).x / film.W);
    await film.during(seconds, (k) => (shown.at = i + 1 - smooth(k)));
  }
  shown.steps = [];
}
async function theBread() {
  act.name = "bread";
  seed.wanted = 0.22;
  sound.mood("open", { loud: 0.42, open: 600 });
  lantern.wanted = 1;
  await frame("ida", 4.8);
  tag("Ida", () => ({ x: IdaHolm.x, y: IdaHolm.y + 7.6, z: IdaHolm.z }), { seconds: 4.4 });
  IdaHolm.reach = [-0.25, -1.15];
  void words.say("ida", { seconds: 6.6 });
  await film.wait(3.2);
  await frame("tomas", 4.6);
  tag("Tomás", () => ({ x: TomasRivera.x, y: TomasRivera.y + 9.1, z: TomasRivera.z }), { seconds: 3.2 });
  await film.wait(2.2);
  await frame("slope", 4);

  act.name = "lead";
  locks.set({ lock: secret.lock });
  let route = [IDA], isBusy = false, isMine = false;
  const reachable = () => net.neighbours(route.at(-1)).filter((hut) => hut < slope && !route.includes(hut));
  const go = async (hut) => {
    if (isBusy || route.at(-1) === TOMAS) return;
    isBusy = true;
    words.hush();
    const i = route.length - 1;
    route.push(hut);
    const [step] = net.along([route[i], hut], AMOUNT);
    await promise(step, i, 0.34);
    isBusy = false;
    choose();
  };
  /** A step back: this promise is undone before it goes on. */
  const undo = async () => {
    if (isBusy || route.length < 2) return;
    isBusy = true;
    const i = route.length - 2;
    const step = shown.steps[i];
    route.pop();
    boxAt(step.to).wanted = boxAt(step.to).ringWanted = 0;
    net.giveBack(step);
    hear.back(i, 0.5);
    await film.during(0.2, (k) => (shown.at = i + 1 - k));
    shown.steps = shown.steps.slice(0, i);
    isBusy = false;
    choose();
  };
  const choose = () => {
    if (act.name !== "lead") return;
    offer(route.at(-1) === TOMAS ? [] : reachable().map((hut) => ({ name: hut === TOMAS ? "says" : "hut", at: () => front(homes[hut]), act: () => void go(hut) })));
  };
  onMove = () => {
    if (isBusy) return;
    const reach = clamp(perMetre(front(homes[route.at(-1)])) * 17, 24, 60);
    const away = (hut) => hypot(hutScreen(hut).x - hand.x, hutScreen(hut).y - hand.y);
    // Whichever is nearest counts: the hut where the light is, the one before it, or one it can go to.
    const here = away(route.at(-1));
    if (route.length > 1 && hand.isDown && away(route.at(-2)) < min(reach, here * 0.6)) return void undo();
    const hut = reachable().filter((one) => away(one) < min(reach, here)).sort((p, q) => away(p) - away(q))[0];
    if (hut !== undefined) (isMine = true), void go(hut);
  };
  act.step = (dt, time) => {
    beacons = [];
    // The hand may have gone on while the light was still under way.
    if (hand.isDown) onMove();
    if (route.at(-1) === TOMAS) return;
    // Where it can go from here.
    for (const hut of reachable()) beacons.push({ at: { ...front(homes[hut]), y: front(homes[hut]).y + 3 }, light: 0.42 + 0.26 * sin(time * 3.2 + hut), size: 30 });
    beacons.push({ at: front(homes[route.at(-1)]), light: 1.1 + 0.3 * sin(time * 5), size: 34 });
  };
  choose();
  film.touched();
  void words.say("lead", { seconds: 5.5 });
  await film.until(() => {
    if (route.at(-1) === TOMAS && !isBusy) return true;
    if (isBusy || film.idle < (isMine ? 6 : 8)) return false;
    // The film goes the rest of the way: searched from here, around what has been taken already.
    const { steps } = net.search(route.at(-1), TOMAS, AMOUNT, { avoid: new Set([...route.slice(0, -1), ...homes.keys()].filter((hut) => hut >= slope || route.slice(0, -1).includes(hut))) });
    if (steps) void go(steps[0].to);
    else void undo();
    return false;
  }, 120);
  onMove = () => {};
  offer([]);
  beacons = [];
  act.step = undefined;
  // What was led by hand is reckoned once more as one way, so that the tolls are right.
  shown.steps.forEach((step) => net.giveBack(step));
  shown.steps = net.along(route, AMOUNT);
  shown.steps.forEach((step) => net.lock(step, secret.lock));
  await film.wait(0.5);
  await words.say("locked", { seconds: 4.2 });
  await theGrab(route);
  await theWord();
}

// What if one keeps it?
async function theGrab(route) {
  act.name = "keep";
  let picked;
  const strangers = route.slice(1, -1);
  onTap = () => {
    const near = strangers.map((hut) => ({ hut, far: hypot(hutScreen(hut).x - hand.x, hutScreen(hut).y - hand.y) })).sort((a, b) => a.far - b.far)[0];
    if (near.far < clamp(perMetre(homes[near.hut]) * 24, 44, 90)) picked ??= near.hut;
  };
  offer(strangers.map((hut) => ({ name: "stranger", at: () => front(homes[hut]), act: () => (picked ??= hut) })));
  act.step = (_, time) => {
    beacons = picked === undefined ? strangers.map((hut, i) => ({ at: { ...front(homes[hut]), y: front(homes[hut]).y + 3 }, light: 0.5 + 0.35 * sin(time * 3 - i * 0.9), size: 36 })) : [];
  };
  void words.say("keep", { seconds: Infinity });
  await film.until(() => picked !== undefined, 8);
  picked ??= strangers[Math.floor(strangers.length / 2)];
  words.hush();
  onTap = () => {};
  offer([]);
  const home = homes[picked];
  secret.thief = picked;
  Object.assign(stranger, { home, looks: 0.3, nod: 0.3, reach: [-0.3, -0.3] });
  const spot = spotOf(home, 0.1, 5.3);
  stranger.body.position.set(spot.x, spot.y, spot.z);
  stranger.body.rotation.y = 1.0;
  folk.set(picked, -99, 0);
  secret.away = picked;
  stranger.body.visible = true;
  customs.stranger = { ...near(home, [-22, 14, 62], [1.5, 8, 0], 42), tall: near(home, [-24, 17, 108], [3, 8, 0], 46) };
  for (const one of [customs.stranger, customs.stranger.tall]) one.close = 1;
  sound.mood("tense", { loud: 0.4, open: 500 });
  await frame("stranger", 2.6);
  act.step = undefined;
  beacons = [];
  const box = boxAt(picked);
  const mine = shown.steps.find(({ to }) => to === picked);
  stranger.reach = [-1.0, -1.25];
  await film.wait(0.7);
  // He tries three words. Each is a real one with a real SHA-256, and none is the one.
  for (let i = 0; i < 3; i++) {
    const guess = newWord();
    locks.set({ tried: lockOf(guess) });
    // It goes in as far as the first tooth that meets no gap.
    const { near: far, tooth } = locks.stops();
    locks.uniforms.caught.value = tooth;
    box.near = 0.001;
    const long = i === 0 ? 1.25 : 0.75;
    hear.turns(0.55, long);
    await film.during(long, (k) => (box.near = far * (0.35 * k + 0.65 * k ** 2.2)));
    if (net.open(mine, guess) || fits(guess, secret.lock)) throw new Error("A wrong word opened a box");
    box.shake = 1;
    locks.uniforms.heat.value = 1;
    hear.wrong(0.55);
    stranger.nod = i % 2 ? 0.45 : 0.15;
    // He pushes once more, and it does not move.
    await film.during(0.7, (k) => (box.near = far - 0.03 * abs(sin(k * PI * 2)) * (1 - k)));
    await film.during(0.35, (k) => (box.near = far * (1 - smooth(k))));
  }
  box.near = 0;
  locks.uniforms.caught.value = -1;
  Object.assign(stranger, { reach: [-0.15, -0.15], nod: 0.5, looks: 0 });
  await film.wait(0.9);
  await Promise.all([frame("slope", 2.8), film.wait(1.7).then(() => giveBack())]);
  sound.mood("open", { loud: 0.4, open: 650 });
  lantern.light = 2.2;
  wanted[IDA] = 1.7;
  await words.say("returned", { seconds: 3.6 });
}

// The one who knows the word.
async function theWord() {
  act.name = "word";
  const { steps, seen } = net.search(IDA, TOMAS, AMOUNT, { avoid: new Set([secret.thief, ...homes.keys()].filter((hut) => hut >= slope || hut === secret.thief)) });
  secret.word = newWord();
  secret.lock = lockOf(secret.word);
  locks.set({ lock: secret.lock, tried: secret.lock });
  secret.seen = seen.length;
  const start = front(ida);
  beginLeader(second, { from: { x: ida.x + 40, y: 700, z: ida.z - 10 }, to: start, cell: 13, pull: 0.5, seed: 12 });
  void frame("turn", 5);
  pace(0.02, 1.2);
  await film.during(1.9, () => {
    if (second.growth.distance(second.tip) > 20) second.grow(isCalm ? 3 : 4);
    const { x, y } = onScreen(second.tip);
    hear.step(x / film.W, y / film.H, now);
  });
  while (second.growth.distance(second.tip) > 20 && second.growth.sites.length < 1440) second.grow(20);
  second.meet();
  second.state.tail = 420;
  stranger.body.visible = false;
  secret.away = undefined;
  // It feels its way: a glimpse into every hut that was looked at, and then the way that was found.
  void film.during(1.6, (k) => {
    const upto = Math.floor(k * seen.length);
    for (let i = max(0, upto - 5); i < upto; i++) for (const channel of net.at[seen[i]]) if (channel.a < slope && channel.b < slope) lightWay({ channel, from: seen[i] }, { out: metres({ channel }) * 0.5, faint: 0.35, tail: 40 });
  });
  shown.at = shown.back = shown.bright = 0;
  shown.faint = 1;
  for (const [i, step] of steps.entries()) await promise(step, i, 0.3);
  if (steps.length !== shown.steps.length) throw new Error("The way is not whole");

  let isSaid = false;
  onTap = () => {
    const { x, y } = hutScreen(TOMAS);
    if (hypot(x - hand.x, y - hand.y) < max(70, perMetre(tomas) * 34)) isSaid = true;
  };
  offer([{ name: "says", at: () => front(tomas), act: () => (isSaid = true) }]);
  act.step = (_, time) => (beacons = [{ at: { ...front(tomas), y: front(tomas).y + 12 }, light: 0.8 + 0.6 * sin(time * 3), size: 34 }]);
  void words.say("word", { seconds: Infinity, at: "high" });
  await film.until(() => isSaid, 7.5);
  offer([]);
  onTap = () => {};
  words.hush();
  act.step = undefined;
  beacons = [];

  // Everything holds its breath, the rain too.
  pace(0, 6);
  sound.hush(0.4);
  const box = boxAt(TOMAS);
  const { click } = locks.uniforms;
  click.value = 0;
  await frame("lock", 2.1);
  if (locks.stops().near !== 1) throw new Error("The right word meets a tooth");
  hear.turns(0.5, 1.3);
  await film.during(1.35, (k) => (box.near = 0.4 * k + 0.6 * k ** 2.4));
  hear.fits();
  await film.wait(0.24);
  await film.during(0.3, (k) => (click.value = outBack(k, 1.6)));
  click.value = 1;
  await film.wait(0.55);
  void frame("turn", 2.3);
  await film.wait(0.45);

  // And back it runs.
  act.name = "turn";
  shown.bright = 1.0;
  const many = steps.length;
  const beat = isCalm ? 0.6 : 0.36;
  for (let n = 0; n < many; n++) {
    const step = steps[many - 1 - n];
    if (!net.open(step, secret.word)) throw new Error("The right word did not open a box");
    boxAt(step.to).near = 1;
    springOpen(step.to, step.to === TOMAS ? 1.2 : 1);
    const { x } = hutScreen(step.to);
    hear.open(n + 6 - many, x / film.W, beat * 1.3);
    // On a shorter way the first box plays what is missing.
    if (n === 0) for (let i = 0; i < 6 - many; i++) hear.open(i, x / film.W, beat);
    await film.during(beat * (1 - n * 0.035), (k) => {
      shown.back = n + k;
      sparks.push({ at: along(step, 1 - k), size: -22, strong: 0.5, tint: [1, 0.95, 1.1] });
    });
  }
  secret.opened = many;
  hear.open(6, 0.5, 0.5);
  lantern.light = 3;
  hear.rise(0.5, 0.2);
  second.state.bright = 1.3;
  // From her hand up into the cloud: it is the same light.
  await film.during(isCalm ? 1.4 : 0.5, (k) => (second.state.back = second.state.long * 1.03 * k));
  hear.open(7, 0.5, 3.4);
  sound.mood("home", { loud: 0.85, open: 1500, seconds: 0.4 });
  sound.thump({ note: 26, loud: 0.8, seconds: 2.6 });
  // And beside it, once more, the one from the sky. Two pictures, one picture.
  second.state.tail = 1500;
  void strike(flash, 1.0, 4.6);
  hear.thunder(0.9, 1.0);
  void film.wait(1.0).then(() => (view.shake = 1));
  act.name = "same";
  await film.during(4.4, (k) => {
    second.state.bright = 1.3 * (1 - smooth(k) * 0.75);
    second.state.faint = 0.3;
    if (!isCalm) flash.state.bright = max(flash.state.bright, 1.0 * (1 - smooth(k) * 0.8));
    shown.bright = 1.0 * (1 - smooth(k) * 0.6);
  });
  pace(1, 1.4);
  void words.say("crumb", { seconds: 4.4 });
  await film.during(3.4, (k) => {
    second.state.bright = 0.32 * (1 - k);
    second.state.faint = 0.3 * (1 - k);
    flash.state.bright = 0.2 * (1 - k) ** 2;
    flash.state.faint = 0;
    shown.bright = 0.46 * (1 - k);
    shown.faint = 1 - k;
  });
  shown.steps = [];
  for (const box of boxes.values()) box.wanted = box.ringWanted = 0;
  await film.wait(1.4);
}

// ---------------------------------------------------------------- 3. everybody
let paid = 0;
function send(from, to, amount = 1000 + Math.floor(random() ** 3 * 4e6), { gift, isMine = false } = {}) {
  if (from === to || crowd.length > (isSmall ? 46 : 90)) return false;
  const { steps } = net.search(from, to, amount);
  if (!steps || steps.length > 14) return false;
  const word = newWord();
  const lock = lockOf(word);
  if (!steps.every((step) => net.lock(step, lock))) return steps.forEach((step) => net.giveBack(step)), false;
  crowd.push({ steps, word, at: 0, back: 0, bright: 0, faint: 0.55, warm: random() ** 2 * 0.9, t: 0, long: steps.reduce((sum, step) => sum + metres(step), 0), opened: 0, isMine, gift });
  return true;
}
function openFor(one, step) {
  if (!net.open(step, one.word)) throw new Error("A box stayed shut for the right word");
}
function stepCrowd(dt) {
  const slow = isCalm ? 0.55 : 1;
  let lit = 0;
  for (const one of crowd) {
    const { steps } = one;
    if (one.at < steps.length) one.at = min(steps.length, one.at + (dt * 1150 * slow) / metres(steps[Math.floor(one.at)]));
    else if (one.back < steps.length) {
      one.bright = one.isMine ? 0.7 : 0.30;
      const n = Math.floor(one.back);
      const step = steps[steps.length - 1 - n];
      // In one picture the word can pass more than one box, and it opens each of them.
      for (; one.opened < n; one.opened++) openFor(one, steps[steps.length - 1 - one.opened]);
      if (one.opened === n) {
        openFor(one, step);
        one.opened++;
        wanted[step.to] = 2;
        hops[step.to] = 0;
        if (n === 0 && one.gift) giftAt(homes[step.to], one.gift);
        if (sincePluck > (n === 0 ? 0.03 : 0.075)) {
          sincePluck = 0;
          hear.paid(homes[step.to].y / 300, hutScreen(step.to).x / film.W, one.isMine ? 0.18 : 0.10);
        }
      }
      one.back = min(steps.length, one.back + (dt * 1900 * slow) / metres(step));
      if (one.back === steps.length) for (; one.opened < steps.length; one.opened++) openFor(one, steps[steps.length - 1 - one.opened]);
      if (lit < 6) {
        lit++;
        sparks.push({ at: along(step, 1 - (one.back - n)), size: -22, strong: one.isMine ? 0.6 : 0.36, tint: [1, 0.95, 1.1] });
      }
    } else {
      one.t += dt;
      one.bright = (one.isMine ? 0.7 : 0.30) * max(0, 1 - one.t / 0.55) ** 1.4;
      one.faint = 0.55 * max(0, 1 - one.t / 0.5);
    }
    drawPayment(one);
  }
  for (let i = crowd.length - 1; i >= 0; i--) if (crowd[i].t > 0.55) crowd.splice(i, 1), paid++;
}
async function everybody() {
  act.name = "all";
  sound.mood("hope", { loud: 0.55, open: 900 });
  await frame("bay", 4.6);
  let rate = 0.6, left = 0, from;
  const gifts = words.of("gifts");
  let gift = 0;
  const nearest = (reach = 70) => {
    let best, far = reach;
    homes.forEach((home, i) => {
      if (net.dark.has(i)) return;
      const { x, y } = onScreen(home);
      const d = hypot(x - hand.x, y - hand.y);
      if (d < far) (far = d), (best = i);
    });
    return best;
  };
  onTap = () => {
    from = nearest(160);
    if (from !== undefined) wanted[from] = 2.4;
  };
  onMove = () => {
    const to = nearest();
    if (from === undefined) return void (from = to);
    if (to === undefined || to === from || hypot(homes[to].x - homes[from].x, homes[to].z - homes[from].z) < 90) return;
    if (send(from, to, undefined, { isMine: true, gift: gifts[gift++ % gifts.length] })) from = to;
  };
  const any = () => {
    const a = Math.floor(random() * homes.length);
    // Most trade is near, some goes across the whole bay.
    const others = homes.map((_, i) => i).filter((i) => i !== a && !net.dark.has(i) && (random() < 0.12 || hypot(homes[i].x - homes[a].x, homes[i].z - homes[a].z) < 420));
    return net.dark.has(a) ? undefined : [a, others[Math.floor(random() * others.length)]];
  };
  offer([{ name: "send", at: () => homes[TOMAS], act: () => {
    const pair = any();
    if (pair) send(...pair, undefined, { isMine: true, gift: gifts[gift++ % gifts.length] });
  } }]);
  act.step = (dt) => {
    left += dt * rate;
    while (left > 1) {
      left--;
      const pair = any();
      if (pair?.[1] !== undefined) send(...pair, undefined, { gift: random() < 0.4 ? gifts[gift++ % gifts.length] : undefined });
    }
  };
  void words.say("all", { seconds: 4 });
  void film.during(24, (k) => (rate = mix(1.6, isSmall ? 20 : 30, k ** 1.15)));
  await film.wait(11);
  // One goes dark, and whoever pays goes round it.
  const busy = homes.map((_, i) => i).filter((i) => i > TOMAS && i < slope && net.at[i].length > 4);
  const lost = busy[Math.floor(busy.length / 2)];
  net.dark.add(lost);
  secret.lost = lost;
  sound.note("deep", 38, { loud: 0.3 });
  void words.say("dark", { seconds: 4 });
  sound.mood("lift", { loud: 0.7, open: 1300, seconds: 3 });
  await film.wait(13);
  sound.mood("home", { loud: 0.95, open: 2000, seconds: 1.4 });
  // The whole bay at once.
  secret.most = crowd.length;
  void strike(flash, 0.9, 3.6);
  hear.thunder(0.8, 1.2);
  await film.wait(1.8);
  act.name = "name";
  await words.say("name", { seconds: 5 });
  act.step = undefined;
  onTap = onMove = () => {};
  offer([]);
}

// ---------------------------------------------------------------- 4. the name
async function theEnd() {
  net.dark.clear();
  weather.wanted = 0.18;
  seed.wanted = 1.1;
  sound.mood("open", { loud: 0.35, open: 600, seconds: 3 });
  await frame("end", 5.5);
  seed.wanted = 1.8;
  await film.wait(2.4);
  act.name = "over";
  await words.end({ from: () => ({ ...onScreen(SEED), size: 60 }) });
  act.name = "finished";
}

// ----------------------------------------------------------------
const ACTS = { flash: theFlash, bread: theBread, all: everybody, end: theEnd };
async function play(first) {
  const list = Object.values(ACTS);
  for (const one of list.slice(Object.keys(ACTS).indexOf(first))) await one();
}
film.start();
frame("storm");
seed.wanted = 1;
globalThis.film = Object.assign(film, {
  act, net, hand, shown, crowd, secret, words, view, guard, homes, flash, second, boxes, SHOTS, tempo, eye, world, lens, draw, renderer, parts,
  frame, onScreen, front, fits, IDA, TOMAS, slope, hutScreen, lit: () => glow, lockHeat: () => locks.uniforms.heat.value, shotName: () => framing.name, paid: () => paid,
  /** For the tour: straight to one of the acts. */
  jump(name) {
    isJumped = true;
    skip();
    if (name !== "flash") seed.light = 0.2;
    if (name === "all" || name === "bread") {
      beginLeader(flash, { seed: 5 });
      flash.growth.to = { x: -262, y: 0, z: WALL };
      while (flash.growth.distance(flash.tip) > 22) flash.grow(10);
      flash.meet();
      flash.state.faint = 0;
    }
    failed(play(name));
  },
});
let isJumped = false;
const failed = (promised) => promised.catch((error) => setTimeout(() => { throw error; }));
await opening(film, { to: () => ({ ...onScreen(SEED), size: 70 }) });
if (!isJumped) failed(play("flash"));
