// Morning: the night of `switch` ends. You pull up the sun, and the lights turn out to have been people.
import { clamp, createFilm, follow, isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { createCrowd } from "../../shared/together/people.js";
import { sound } from "../../shared/together/sound.js";
import { opening, skip } from "../../shared/together/star.js";
import { createWords } from "../../shared/together/words.js";
import { createValley, heightAt, makeMeadow, PLACES, THREE } from "../../shared/together/valley.js";
import { makeBirds, makeBreath, makeSmoke, makeStorks } from "./air.js";
import { light, makeDay, missing, NOTCH } from "./day.js";
import { makeHill, NEAR } from "./hill.js";
import { clay, flame, sparks } from "./kit.js";
import { clean, forget, keep, parse, recall, write } from "./keep.js";
import { makeBeach } from "./places/beach.js";
import { along, deck, LONG, makeGorge } from "./places/gorge.js";
import { makeHeights } from "./places/heights.js";
import { makeLedge } from "./places/ledge.js";
import { makeShore } from "./places/shore.js";
import { makeVillage } from "./places/village.js";
import * as score from "./score.js";
import { createWarm, pause, secondsFor, wait } from "./slowly.js";
import { WORDS } from "./words.js";

const $ = (id) => document.getElementById(id);
const isSmall = Math.min(innerWidth, innerHeight) < 500;
const valley = await createValley({ canvas: $("valley") });
const { camera, scene, world } = valley;
// Everybody with a real body who is no friend: first those on the hill, then some who are lent to whatever place one looks at.
const LENT = isSmall ? 22 : 40;
const crowd = createCrowd({ count: NEAR + LENT, seed: 5, light: 0 });
crowd.group.traverse((one) => one.layers.set(1));
scene.add(crowd.group);
const lend = (i, to) => i < LENT && crowd.set(NEAR + i, to);
const goOut = wait();
await pause(0);
const meadow = makeMeadow();
scene.add(meadow);
const state = { act: "begin", woken: [], isOver: false };
const film = createFilm({ step, draw, resize, highest: 1.5 });
const day = makeDay(valley, { meadow });
const warm = createWarm({ valley, day, THREE });
// Who casts a shadow in the morning
const isCaster = (mesh) => mesh.isMesh && (mesh.material === clay() || mesh.isSkinnedMesh || (mesh.customDepthMaterial && !mesh.material.transparent));
await warm.passes();
await warm.show(scene, (mesh) => crowd.group === mesh.parent && isCaster(mesh));
await pause();
const hill = await makeHill(valley, crowd, film.isTall);
await warm.show(hill.group, isCaster);
const words = createWords(film, sound, WORDS, () => relabel());

// ------------------------------------------------------------------------------------------------ what stands in the valley

await pause();
const smoke = makeSmoke();
const storks = makeStorks();
const breath = makeBreath();
const starlings = makeBirds({ many: isSmall ? 150 : 340, at: [62, 101, 520], wide: 72, high: 26, wing: 0.95, beat: 15, speed: 21, glide: 0.75, seed: 4 });
const gulls = makeBirds({ many: 26, at: [-60, 15, 60], wide: 60, high: 20, wing: 0.72, beat: 5.5, speed: 9, glide: 0.95, tint: [0.72, 0.72, 0.74], seed: 9, body: 0.8 });
scene.add(smoke, storks.group, breath.mesh, starlings, gulls);
const places = {};
for (const make of [() => makeHeights(valley), makeLedge, () => makeGorge(words), makeVillage, () => makeShore(words), () => makeBeach(words)]) {
  await pause();
  const place = await make();
  scene.add(place.group);
  await warm.show(place.group, isCaster);
  places[place.name] = place;
}
{
  const { x, z, lamp } = PLACES.mast;
  places.mast = {
    name: "mast", group: new THREE.Group(), crowd: [], persons: [], far: true,
    shots: [[x - 9.5, lamp + 18.6, z + 10.5, x + 1.6, lamp + 15.2, z, 38], [x - 9.5, lamp + 18.8, z + 12, x + 0.2, lamp + 15.4, z, 50]],
    drift: [1.2, 0.3, -0.2], sun: { az: 1.75, el: 0.3 }, focus: { x, z, y: lamp + 6, wide: 40, deep: 600 },
    spots: [{ id: "switch", at: storks.at, size: 3 }],
  };
}
scene.add(places.mast.group);

const glints = sparks(valley, 6);
const own = sparks(valley, 3); // the light of the visitor, one of a stranger, the one under the hand
await warm.show(storks.group, isCaster);
await warm.show(scene);
if (isSmall) valley.lens.bloom = 0.19;
valley.parts.cables.visible = false;
{
  // No tree of the valley grows where one stands to look, or through something that was built since.
  const { spot } = valley.parts.trees.geometry.attributes;
  const free = [[-26, -364, 18], [-30, -384, 15], [-28, -408, 17], [-30, -432, 16], [-14, -454, 16], [-46, -398, 12], [-66, -432, 14], [-84, -430, 14], [-100, -424, 13], [-160, -108, 24], [-420, -315, 20], [553, -1286, 26], [-138, 6, 22], [316, 84, 20], [-104, -150, 14], [-68, -246, 16]];
  for (let i = 0; i < spot.count; i++) if (free.some(([x, z, r]) => Math.hypot(spot.getX(i) - x, spot.getZ(i) - z) < r)) spot.setW(i, 0);
  spot.needsUpdate = true;
}

// ------------------------------------------------------------------------------------------------ camera

const n0 = hill.seat;
/** eye, where it looks, how wide. The second one is for a phone held upright. */
const SHOTS = {
  evening: [[21, 101.6, 685, 6, 110, 0, 38], [20.4, 102.4, 688, 6, 112, 0, 52]],
  toSun: [[21.4, 99.4, 682, 74, 128, 0, 41], [20.6, 100.2, 684, 96, 132, 0, 52]],
  whole: [[22.4, 97.6, 678.4, 92, 122, 0, 42], [20.9, 98.6, 680, 112, 128, 0, 56]],
  nora: [[n0.x - 2.05, n0.y + 0.62, n0.z + 0.42, n0.x + 0.5, n0.y + 0.44, n0.z - 0.55, 37], [n0.x - 2.1, n0.y + 0.62, n0.z + 0.5, n0.x + 0.12, n0.y + 0.36, n0.z - 0.12, 50]],
  mend: [[14, 124, 560, 10, 30, 40, 50], [16, 150, 610, 6, 30, 60, 60]],
};
const p3 = new THREE.Vector3();
const view = [...SHOTS.evening[0]];
const parallax = { x: 0, y: 0, wx: 0, wy: 0 };
let shot = "evening";
let flying = 0;
let drift = [0, 0, 0];
let drifted = 0;
const shotOf = (name) => (name === "last" ? lastShot() : (SHOTS[name] ?? places[name].shots)[film.isTall ? 1 : 0]);
function cutTo(name) {
  flying++;
  shot = name;
  drift = places[name]?.drift ?? [0, 0, 0];
  drifted = 0;
  shotOf(name).forEach((n, i) => (view[i] = n));
}
async function dip(change, seconds = 0.42) {
  await film.during(seconds, (k) => (valley.lens.dark = Math.max(valley.lens.dark, smooth(k))));
  change();
  void film.during(seconds * 1.3, (k) => (valley.lens.dark = 1 - smooth(k)));
}
async function fly(name, seconds, ease = smoother) {
  if (isCalm) return dip(() => cutTo(name), 0.7);
  const mine = ++flying;
  const from = [...view];
  shot = name;
  drift = [0, 0, 0];
  await film.during(seconds, (k) => {
    if (mine !== flying) return;
    const to = shotOf(name);
    const e = ease(k);
    // Up over the hill a little on the way, never through it
    const high = Math.sin(e * Math.PI) * Math.min(26, Math.hypot(to[0] - from[0], to[2] - from[2]) * 0.05);
    to.forEach((n, i) => (view[i] = mix(from[i], n, e) + (i === 1 ? high : 0)));
  });
}
/** The last picture: the sun stands exactly where the star stands in every other film, at 50 % and 42 %. */
function lastShot() {
  const [x, y, z, , , , fov] = SHOTS.whole[film.isTall ? 1 : 0];
  const { az, el } = go;
  const tilt = el - Math.atan(0.16 * Math.tan((fov * Math.PI) / 360));
  return [x, y, z, x + Math.sin(az) * Math.cos(tilt) * 700, y + Math.sin(tilt) * 700, z - Math.cos(az) * Math.cos(tilt) * 700, fov];
}
/** Over the valley, while everything sounds. eye, goal, fov, and where on the way (0 to 1). */
const TOUR = [
  [0.0, 22.4, 97.6, 678.4, 92, 122, 0, 42],
  [0.17, 21.8, 98.6, 676, 86, 118, 0, 44],
  [0.27, -30, 78, 430, -112, 24, 60, 50],
  [0.38, -92, 22, 128, -138, 9, 0, 50],
  [0.46, -150, 64, 8, -150, 38, -118, 52],
  [0.53, -98, 122, -190, -56, 94, -430, 50],
  [0.595, -54, 107, -366, -55, 93, -442, 50],
  [0.655, -29.7, 95.3, -442.7, -62.5, 93.5, -439.3, 46],
  [0.7, -31, 100, -436, -62, 96, -452, 48],
  [0.78, -34, 164, -410, 50, 128, -860, 56],
  [0.85, 10, 260, 60, 100, 160, -900, 58],
  [1.0, 24, 236, 520, 78, 96, -420, 52],
];
function tourAt(t) {
  let i = 0;
  while (i < TOUR.length - 2 && TOUR[i + 1][0] < t) i++;
  const [a, b, c, d] = [TOUR[Math.max(0, i - 1)], TOUR[i], TOUR[i + 1], TOUR[Math.min(TOUR.length - 1, i + 2)]];
  const long = c[0] - b[0];
  const k = clamp((t - b[0]) / long);
  return b.slice(1).map((from, n) => {
    const [p, r, s] = [a[n + 1], c[n + 1], d[n + 1]];
    const m1 = a === b ? 0 : ((r - p) / (c[0] - a[0])) * long;
    const m2 = c === d ? 0 : ((s - from) / (d[0] - b[0])) * long;
    const [k2, k3] = [k * k, k * k * k];
    return (2 * k3 - 3 * k2 + 1) * from + (k3 - 2 * k2 + k) * m1 + (3 * k2 - 2 * k3) * r + (k3 - k2) * m2;
  });
}
function look(dt, time) {
  parallax.x = follow(parallax.x, parallax.wx, dt, 2);
  parallax.y = follow(parallax.y, parallax.wy, dt, 2);
  drifted += dt;
  const far = Math.min(700, Math.hypot(view[0] - view[3], view[2] - view[5]));
  const calm = isCalm ? 0 : 1;
  const k = (drifted / 11) * calm;
  const near = clamp(far / 300, 0.05, 1);
  camera.position.set(view[0] + drift[0] * k + (parallax.x * 0.9 + Math.sin(time * 0.21) * 0.5) * calm * mix(0.06, 1, near), view[1] + drift[1] * k + (Math.sin(time * 0.17 + 1) * 0.3 - parallax.y * 0.35) * calm * mix(0.05, 1, near), view[2] + drift[2] * k);
  p3.set(view[3] + drift[0] * k * 0.3 + parallax.x * far * 0.02 * calm, view[4] - parallax.y * far * 0.011 * calm, view[5]);
  camera.lookAt(p3);
  camera.fov = view[6];
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}

// ------------------------------------------------------------------------------------------------ light

/** What is on its way to its value by itself. */
const go = { gold: 1, air: 1, people: 0.42, tone: 0, az: NOTCH, el: -0.12, reach: 0, mist: 1, exposure: 1, alp: 0, glassy: 0, clear: 0, rise: 0, wide: 0.99994, flameOf: 1, all: 0 };
let here; // the place one looks at, nothing on the hill
/** How high the shadow of the mountains stands over a spot. */
function shadowOver(x, z, az, el) {
  let high = -1e9;
  const [dx, dz, up] = [Math.sin(az), -Math.cos(az), Math.tan(el)];
  for (let d = 40; d < 3800; d *= 1.045) high = Math.max(high, heightAt(x + dx * d, z + dz * d) - d * up);
  return high;
}
let lit = 0;
let litFor = 0;
function shine(dt) {
  if (here) {
    const { sun, need, tone } = here;
    const k = here.k;
    go.az = sun.az;
    go.el = sun.el;
    go.reach = need + mix(-24, 18, smooth(k * 1.25));
    go.tone = tone + 0.65 * k;
  }
  day.set({ tone: go.tone, az: go.az, el: go.el, reach: go.reach, mist: (here?.mist ?? 1) * go.mist, glowAz: here ? go.az : NOTCH });
  world.glow.value.multiplyScalar(go.gold);
  world.haze.value *= go.air;
  day.people = go.people;
  light.glassy.value = go.glassy;
  light.clear.value = go.clear;
  light.sunWide.value = go.wide;
  valley.lens.exposure = go.exposure;
  valley.lamp = 0;
  starlings.visible = starlings.userData.uniforms.rise.value > 0;
  // By day nobody sees a lantern any more, and the windows go out.
  valley.points.lanterns.value = valley.points.windows.value = 1 - smooth((go.tone - 0.9) / 1.0);
  valley.parts.crowd.visible = !here && go.all < 0.5;
  // The people made of another material are asked by hand whether the sun has reached them.
  if ((litFor -= dt) < 0) {
    litFor = 0.12;
    const at = here ? here.focus : { x: 19, y: 95, z: 664 };
    const over = shadowOver(at.x, at.z, go.az, go.el);
    lit = here ? smooth(clamp((k3() + 0.02) * 1.5 - 0.3)) : smooth(clamp((at.y + go.reach - over + 6) / 11));
  }
  day.hill = follow(day.hill, lit, dt, 6);
  flame.value = mix(1, 0.4, light.day.value);
}
const k3 = () => here?.k ?? 0;

function setFocus({ x, y, z, wide, deep, tall }) {
  Object.assign(day.focus, { x, y, z, wide, deep, tall, isNew: true });
}
const ON_HILL = { x: 18, y: 95, z: 655, wide: 46, deep: 900 };
const OVER_ALL = { x: -40, y: 50, z: -120, wide: 330, deep: 1300 };

/** Goes to a place: everything that belongs only to others is hidden. */
function enter(name) {
  here = name ? places[name] : undefined;
  hill.group.visible = meadow.visible = !here;
  hill.flames.points.visible = !here;
  for (const one of Object.values(places)) one.group.visible = here ? one === here || (one.far && here.sees?.includes(one.name)) : one.far === true && !isSmall;
  smoke.visible = !here || ["village", "gorge", "shore", "ledge", "mast"].includes(name);
  storks.group.visible = !here || name === "mast" || name === "shore";
  gulls.visible = !here || name === "shore" || name === "beach" || name === "mast";
  // From above one would see where the high grass ends.
  for (const one of Object.values(places)) one.group.traverse((mesh) => mesh.userData.isTuft && (mesh.visible = Boolean(here)));
  state.woken = [];
  for (let i = 0; i < LENT; i++) lend(i, { y: -500, walk: 0, light: 0 });
  if (!here) return setFocus(ON_HILL);
  here.k = 0.22;
  here.enter?.();
  setFocus(here.focus);
  here.need = shadowOver(here.focus.x, here.focus.z, here.sun.az, here.sun.el) - here.focus.y;
  here.crowd.forEach((one, i) => lend(i, { ...one, walk: one.walk ? 0.9 : 0 }));
  if (name === "shore") gulls.userData.uniforms.middle.value.set(-128, 13, 24);
  if (name === "beach") gulls.userData.uniforms.middle.value.set(322, 12, 96);
  if (name === "mast") gulls.userData.uniforms.middle.value.set(40, 60, 60);
  for (let i = 0; i < 12; i++) for (const one of here.persons) one.update(0.1);
}
/** Those who cross the bridge, from both sides at once. */
function cross(dt) {
  const { walkers } = places.gorge;
  walkers.forEach((one, i) => {
    one.t += (one.way * one.speed * dt) / LONG;
    if (one.t > 1.05) one.t = -0.05;
    if (one.t < -0.05) one.t = 1.05;
    const at = deck(one.t, one.side);
    lend(i, { x: at.x, y: at.y, z: at.z, turn: along(one.way), walk: one.speed, light: here ? 0 : 0.9 });
  });
}

// ------------------------------------------------------------------------------------------------ every step

function step(dt, time) {
  valley.step(dt);
  day.isStill = state.act === "begin" || state.act === "night";
  if (state.act === "place") climb(dt);
  shine(dt);
  look(dt, time);
  hill.glow = 1 - smooth((go.tone - 0.7) / 1.3);
  hill.step(dt, time);
  if (places.gorge.group.visible) cross(dt);
  for (const one of Object.values(places)) {
    if (!one.group.visible) continue;
    if (one === here || !here) for (const person of one.persons) person.update(dt);
    one.step?.(dt, time, one === here ? one.k : 1, isCalm);
  }
  crowd.update(dt);
  if (storks.group.visible) storks.step(dt, time);
  breath.step(dt);
  score.step(dt);
  spotsOf(dt, time);
  lights(dt, time);
  handles();
}
function draw(dt) {
  day.draw();
  valley.draw(dt);
}
/** A slow card begins with fewer pixels. The clock of the film would find that out as well, but only while the star is already flying. */
let fewer = 1;
let sized;
function resize({ W, H, ratio }) {
  const next = { W, H, ratio: Math.max(Math.min(0.6, ratio), ratio * fewer) };
  // Making all pictures anew takes time, so not for the same size.
  if (sized !== (sized = Object.values(next).join())) valley.resize(next);
  if (state.act !== "begin" && (SHOTS[shot] || places[shot])) shotOf(shot).forEach((n, i) => (view[i] = n));
}

const { sharpen } = film;
/** For the tour and the preview: every pixel that is asked for. */
film.sharpen = (to) => {
  fewer = 1;
  sharpen(to);
};

// ------------------------------------------------------------------------------------------------ places that wake

const caption = $("caption");
let spoken; // { until, at }
function speak(id, seconds = 3.4) {
  const [line, small] = typeof id === "string" ? words.of("is")[id] : [id.line, ""];
  caption.children[0].textContent = line;
  caption.children[1].textContent = small;
  caption.classList.add("shown");
  const spot = typeof id === "string" ? here.spots.find((one) => one.id === id) : id;
  spoken = { id, spot, left: seconds };
  layCaption();
}
function silent() {
  spoken = undefined;
  caption.classList.remove("shown");
}
function layCaption() {
  if (!spoken) return;
  spoken.spot.at(p3);
  const at = valley.project(p3.x, p3.y, p3.z);
  const size = valley.pixels(camera.position.distanceTo(p3)) * (spoken.spot.size ?? 1);
  const [w, h] = [caption.offsetWidth, caption.offsetHeight];
  // Under the thing if there is room, otherwise over it
  const low = at.y + size * 0.55 + 14;
  const y = low + h < film.H - 64 && !spoken.spot.isOver ? low : at.y - size * 0.6 - h - 14;
  caption.style.transform = `translate(${clamp(at.x - w / 2, 18, film.W - w - 18)}px, ${clamp(y, 84, film.H - h - 58)}px)`;
}
function wake(spot) {
  if (state.woken.includes(spot.id)) return speak(spot.id);
  state.woken.push(spot.id);
  spot.flare = 1;
  score.wake(spot.id);
  if (spot.id === "flash") here.strike();
  if (spot.id === "switch") {
    storks.clap();
    score.rattle();
  }
  speak(spot.id);
  state.next = 3.7;
}
function climb(dt) {
  // The sun wants to go up. A hand makes it faster.
  here.k = follow(here.k, clamp(here.k + dt * 0.17 + state.lift), dt, 60);
  state.lift *= Math.exp(-dt * 7);
  state.next -= dt;
  if (state.next < 0) {
    const spot = here.spots.find((one) => !state.woken.includes(one.id));
    if (spot) wake(spot);
    else state.isDone = true;
  }
}
function spotsOf(dt, time) {
  if (spoken && (spoken.left -= dt) < 0) silent();
  layCaption();
  for (let i = 0; i < 6; i++) {
    const spot = state.act === "place" && i < 3 ? here.spots[i] : undefined;
    if (!spot) {
      glints.set(i, 0, 0, 0, 0, 1);
      continue;
    }
    spot.at(p3);
    spot.flare = follow(spot.flare ?? 0, 0, dt, 1.6);
    const far = camera.position.distanceTo(p3);
    p3.lerp(camera.position, 0.04);
    const wait = state.woken.includes(spot.id) ? 0 : 0.34 * (0.6 + 0.4 * Math.sin(time * 2.4 + i * 2)) * smooth(here.k * 5);
    glints.set(i, p3.x, p3.y, p3.z, wait + spot.flare * 1.5, far * (0.045 + 0.14 * spot.flare));
  }
  // The climbers on the mountain
  climbers.points.visible = Boolean(here) && here.name === "heights";
  if (climbers.points.visible) here.climb.forEach((at, i) => climbers.set(i, at.x, at.y, at.z, 0.85, 17));
}
const climbers = sparks(valley, places.heights.climb.length);

// ------------------------------------------------------------------------------------------------ the light of the visitor

let mine = recall();
let strange;
const bounds = ({ x, z }) => ({ x: clamp(x, -420, 420), z: clamp(z, -420, 420) });
function lights(dt, time) {
  const show = (i, one, strong) => {
    if (!one) return own.set(i, 0, 0, 0, 0, 1);
    one.shown = follow(one.shown ?? 0, strong, dt, 2.2);
    const y = Math.max(0, heightAt(one.x, one.z)) + 5;
    const far = camera.position.distanceTo(p3.set(one.x, y, one.z));
    own.set(i, one.x, y, one.z, one.shown * 1.7, clamp(far * 0.085, 5, 60) * (1 + 0.05 * Math.sin(time * 2)));
  };
  const isThere = !here;
  show(0, mine, isThere ? 1 : 0);
  show(1, strange, isThere ? 1 : 0);
  show(2, state.carried, state.act === "where" ? 1 : 0);
}
const spotOf = (one, line = one.line) => ({ line, size: 1, at: (v) => v.set(one.x, Math.max(0, heightAt(one.x, one.z)) + 5, one.z) });

const ray = new THREE.Vector3();
/** Where on the ground a pixel lies, or nothing for the sky. */
function groundAt(x, y) {
  ray.set((x / film.W) * 2 - 1, 1 - (y / film.H) * 2, 0.5).unproject(camera).sub(camera.position).normalize();
  let last = 0;
  for (let t = 12; t < 2600; t *= 1.03) {
    const [px, py, pz] = [camera.position.x + ray.x * t, camera.position.y + ray.y * t, camera.position.z + ray.z * t];
    if (py > 700) return undefined;
    if (py < Math.max(0, heightAt(px, pz))) return bounds({ x: camera.position.x + ray.x * (t + last) * 0.5, z: camera.position.z + ray.z * (t + last) * 0.5 });
    last = t;
  }
  return undefined;
}

// ------------------------------------------------------------------------------------------------ hands

const buttons = { sun: $("sun"), here: $("here") };
const spotButtons = [0, 1, 2].map((i) => {
  const button = Object.assign(document.createElement("button"), { type: "button", hidden: true });
  button.onclick = () => state.act === "place" && here.spots[i] && wake(here.spots[i]);
  $("spots").append(button);
  return button;
});
const form = $("mend");
const field = $("sentence");
function relabel() {
  if (!buttons?.sun) return;
  buttons.sun.setAttribute("aria-label", words.of("sun"));
  buttons.here.setAttribute("aria-label", words.of("here"));
  field.setAttribute("aria-label", words.of("write"));
  field.placeholder = words.of("write");
  $("put").textContent = words.of("put");
  $("chips").replaceChildren(...words.of("chips").map((text) => {
    const chip = Object.assign(document.createElement("button"), { type: "button", textContent: text });
    chip.onclick = () => choose(text);
    return chip;
  }));
  for (const one of Object.values(places)) one.again?.();
  spotButtons.forEach((one) => (one.dataset.id = ""));
}
function handles() {
  spotButtons.forEach((button, i) => {
    const spot = state.act === "place" ? here.spots[i] : undefined;
    button.hidden = !spot;
    if (!spot) return;
    if (button.dataset.id !== spot.id) {
      button.dataset.id = spot.id;
      button.setAttribute("aria-label", `${words.of("touch")}: ${words.of("is")[spot.id][0]}`);
    }
    spot.at(p3);
    const at = valley.project(p3.x, p3.y, p3.z);
    const size = clamp(valley.pixels(camera.position.distanceTo(p3)) * spot.size, 56, film.H * 0.4);
    button.style.transform = `translate(${at.x - size / 2}px, ${at.y - size / 2}px)`;
    button.style.width = button.style.height = `${size}px`;
  });
  const isPull = state.act === "night" || state.act === "place";
  if (buttons.sun.hidden === isPull) buttons.sun.hidden = !isPull;
  if (isPull) {
    const at = sunAt();
    buttons.sun.style.transform = `translate(${clamp(at.x, 60, film.W - 60) - 48}px, ${clamp(at.y, 130, film.H - 60) - 48}px)`;
  }
  const isWhere = state.act === "where";
  if (buttons.here.hidden === isWhere) buttons.here.hidden = !isWhere;
  if (isWhere && state.carried) {
    const at = valley.project(state.carried.x, Math.max(0, heightAt(state.carried.x, state.carried.z)) + 5, state.carried.z);
    buttons.here.style.transform = `translate(${at.x - 32}px, ${at.y - 32}px)`;
  }
}
function sunAt() {
  const s = world.sunTo.value;
  const at = valley.project(camera.position.x + s.x * 5000, camera.position.y + s.y * 5000, camera.position.z + s.z * 5000);
  return { ...at, size: Math.min(film.W, film.H) * 0.3 };
}
let steps = 0;
/** The hand on the sun: by so much of the height of the window. */
function pull(by) {
  if (state.act === "night") {
    state.wanted = clamp(state.wanted + by * 1.25);
    state.isPulled = true;
  } else if (state.act === "place") {
    state.lift = clamp(state.lift + by * 0.5, 0, 0.6);
    if (by > 0) state.next -= by * 4;
  } else return;
  if (by > 0 && Math.floor(film.time * 3) !== steps) {
    steps = Math.floor(film.time * 3);
    score.pull(state.act === "night" ? state.wanted : here.k);
  }
}
const hand = { isDown: false, x: 0, y: 0, moved: 0 };
$("valley").addEventListener("pointerdown", (event) => {
  Object.assign(hand, { isDown: true, x: event.clientX, y: event.clientY, moved: 0 });
  $("valley").classList.add("held");
  $("valley").setPointerCapture?.(event.pointerId);
  if (document.activeElement === field) field.blur();
  if (state.act === "where") carry(event);
});
addEventListener("pointermove", (event) => {
  parallax.wx = (event.clientX / innerWidth) * 2 - 1;
  parallax.wy = (event.clientY / innerHeight) * 2 - 1;
  if (state.act === "where" && (hand.isDown || event.pointerType === "mouse")) carry(event);
  if (!hand.isDown) return;
  hand.moved += Math.hypot(event.clientX - hand.x, event.clientY - hand.y);
  pull((hand.y - event.clientY) / film.H);
  [hand.x, hand.y] = [event.clientX, event.clientY];
});
for (const kind of ["pointerup", "pointercancel"]) addEventListener(kind, () => {
  if (!hand.isDown) return;
  hand.isDown = false;
  $("valley").classList.remove("held");
  if (hand.moved > 12) {
    if (state.act === "where") state.isPut = true;
    return;
  }
  if (state.act === "place") {
    const near = here.spots.map((spot) => {
      spot.at(p3);
      const at = valley.project(p3.x, p3.y, p3.z);
      const size = Math.max(44, valley.pixels(camera.position.distanceTo(p3)) * spot.size * 0.6);
      return { spot, off: Math.hypot(at.x - hand.x, at.y - hand.y) / size };
    }).sort((a, b) => a.off - b.off)[0];
    if (near && near.off < 1.25) wake(near.spot);
  } else if (state.act === "where") state.isPut = true;
  else if (state.act === "night") pull(0.12);
});
addEventListener("wheel", (event) => pull(clamp(-event.deltaY / 900, -0.2, 0.2)), { passive: true });
addEventListener("keydown", (event) => {
  if (event.target === field) return;
  if (event.key === "ArrowUp" || event.key === "PageUp") pull(0.12);
  if (state.act === "where" && state.carried) {
    const by = { ArrowLeft: [-14, 0], ArrowRight: [14, 0], ArrowUp: [0, -14], ArrowDown: [0, 14] }[event.key];
    if (by) Object.assign(state.carried, bounds({ x: state.carried.x + by[0], z: state.carried.z + by[1] }));
  }
});
buttons.sun.onclick = () => pull(0.22);
buttons.here.onclick = () => (state.isPut = true);
function carry(event) {
  const at = groundAt(event.clientX, event.clientY);
  if (at) Object.assign(state.carried, at);
}
form.onsubmit = (event) => {
  event.preventDefault();
  choose(field.value);
};
function choose(text) {
  const line = clean(text);
  if (state.act !== "mend") return;
  if (!line) return void field.focus();
  state.line = line;
}

// ------------------------------------------------------------------------------------------------ the film

/** The night at the end of `switch`. Then the hand lifts the sun up to the edge of the mountains. */
async function night() {
  cutTo("evening");
  enter();
  valley.spread.all();
  valley.now = 9999;
  Object.assign(go, { tone: 0, el: -0.1, reach: -400, clear: 0.5 });
  starlings.userData.uniforms.rise.value = 0;
  Object.assign(go, { exposure: 1 });
  sound.mood("night", { loud: 0.35, open: 380, seconds: 3 });
  score.nature.sea = 0.7;
  // The star is the last one in the sky. It goes down where the sun will come up.
  const down = () => {
    const at = valley.project(camera.position.x + Math.sin(NOTCH) * 5000, camera.position.y + 0.13 * 5000, camera.position.z - Math.cos(NOTCH) * 5000);
    return { ...at, size: 40 };
  };
  await opening(film, { to: down, hold: 0.5, seconds: 2.0, bend: -0.4 });
  state.act = "night";
  state.wanted = 0;
  void film.wait(1.6).then(() => state.act === "night" && !state.isPulled && words.say("pull", { seconds: 5 }));
  let k = 0;
  let speed = 0;
  let from = film.time;
  await film.until(() => {
    const dt = Math.min(0.1, film.time - from);
    from = film.time;
    // It is heavy, and it comes a little after the hand. After a while it goes up without one.
    const helped = film.idle > 5.5 || k > 0.8 ? 0.075 : 0.012;
    state.wanted = clamp(state.wanted + helped * dt);
    speed = follow(speed, Math.min(0.13, (state.wanted - k) * 1.5), dt, 3.2);
    k = clamp(k + speed * dt);
    go.rise = k;
    go.tone = 1.5 * smooth(k);
    go.el = mix(-0.09, 0.05, k);
    go.reach = -60;
    score.nature.birds = smooth((k - 0.3) / 0.7);
    return k > 0.965;
  }, 40);
  words.hush();
}
async function visit(name, tone, chord) {
  await dip(() => {
    silent();
    enter(name);
    Object.assign(here, { tone });
    cutTo(name);
    go.glassy = name === "heights" ? 1 : 0;
    go.clear = name === "shore" || name === "beach" ? 1 : 0.5;
    Object.assign(score.nature, { sea: { shore: 1, beach: 1, mast: 0.5 }[name] ?? 0.15, gulls: { shore: 0.7, beach: 1 }[name] ?? 0, fall: name === "gorge" ? 1 : 0, birds: name === "heights" ? 0.2 : 0.8 });
    Object.assign(state, { act: "place", lift: 0, next: 2.0, isDone: false });
    sound.mood(chord, { loud: 0.4, open: 800, seconds: 1.4 });
  });
  await film.until(() => state.isDone, 40);
  state.act = "between";
}
/** The great moment: two seconds of nothing, then the sun comes over the mountains and everything sounds. */
async function sunbreak() {
  sound.hush(0.25);
  Object.assign(score.nature, { sea: 0.15, birds: 0, gulls: 0, fall: 0 });
  starlings.userData.uniforms.rise.value = 0;
  await dip(() => {
    silent();
    enter();
    cutTo("toSun");
    Object.assign(go, { tone: 1.75, az: NOTCH, el: 0.128, reach: -6, glassy: 0, clear: 0.5, mist: 0.6, wide: 0.99984, air: 0.5 });
    gulls.userData.uniforms.middle.value.set(-60, 24, 120);
  }, 0.6);
  state.act = "still";
  await film.wait(2.2);
  state.act = "sunbreak";
  sound.thump({ note: 38, loud: 0.4, seconds: 2 });
  void film.during(9, (k) => {
    go.el = mix(0.128, 0.196, smooth(k));
    go.tone = mix(1.75, 2.35, smooth(k));
    go.exposure = 1 + 0.16 * Math.sin(smooth(k * 1.3) * Math.PI);
    go.gold = mix(1, 1.7, smooth(k * 1.5));
  });
  void film.during(13, (k) => (go.reach = mix(-6, 48, smooth(k))));
  // While the eye flies and does not see the sun, it may stand where it shows the valley best.
  void film.wait(11).then(() => film.during(5, (k) => {
    go.az = mix(NOTCH, 0.98, smooth(k));
    go.el = mix(0.196, 0.36, smooth(k));
    go.mist = mix(0.6, 0.35, k);
    go.gold = mix(1.7, 1, k);
  }));
  void film.during(isCalm ? 0.1 : 7, (k) => (starlings.userData.uniforms.rise.value = k));
  void film.wait(1.5).then(() => {
    score.nature.birds = 1;
    score.nature.sea = 0.5;
    hill.child.pose("lift", 1);
    hill.amara.pose("sing", 1);
    hill.jonas.lookAt(hill.ida);
    hill.ida.lookAt(hill.jonas);
  });
  const long = score.LENGTH;
  let t0 = film.time;
  const last = score.PHRASE * 0.94;
  let isWide = false;
  if (isCalm) {
    // The same way in still pictures
    void (async () => {
      cutTo("whole");
      for (const at of [0.38, 0.6, 0.9]) {
        await film.until(() => (film.time - t0) / (long - last) > at - 0.12);
        await dip(() => {
          flying++;
          shot = "";
          tourAt(at).forEach((n, i) => (view[i] = n));
          overAll();
        }, 0.7);
      }
    })();
  } else {
    const run = ++flying;
    shot = "";
    void film.during(long - last, (k) => {
      if (run !== flying) return;
      const start = shotOf("toSun");
      const e = smooth(clamp(k / 0.14));
      const wide = film.isTall ? 1.24 : 1;
      tourAt(k).forEach((n, i) => (view[i] = mix(start[i], i === 6 ? n * wide : n, e)));
      if (k > 0.2 && !isWide) overAll();
      if (isWide) {
        // The shadows are sharpest where one is looking.
        const reach = Math.min(330, Math.hypot(view[0] - view[3], view[2] - view[5]) + 60);
        Object.assign(day.focus, { x: mix(view[0], view[3], 0.62), y: view[4], z: mix(view[2], view[5], 0.62), wide: clamp(reach, 110, 330) });
      }
    });
  }
  function overAll() {
    isWide = true;
    go.all = 1;
    for (const one of Object.values(places)) one.group.visible = one.far === true || one.name === "village";
    setFocus(OVER_ALL);
    void film.during(4, (k) => Object.assign(go, { tone: mix(2.35, 3.2, k), exposure: mix(go.exposure, 0.88, k) }));
  }
  await score.finale(film, (part) => {
    // Just when one comes close to those who cross the bridge
    if (part === 2) void film.wait(1.6).then(() => words.say("lights", { seconds: 4.6 }));
    if (part === 3) void film.wait(1.2).then(() => words.say("nobody", { seconds: 4.4 }));
    if (part === 4) void close();
  });
}
/** Close to the one who had your lantern. She puts it down, blows on her hands and looks up. */
async function close() {
  const { nora, lamp } = hill;
  await dip(() => {
    enter();
    go.all = 0;
    cutTo("nora");
    Object.assign(go, { az: NOTCH, el: 0.2, reach: 40, tone: 2.6, exposure: 1.02, mist: 0.7, gold: 1.2, people: 0.2 });
    day.focus.wide = 9;
    Object.assign(day.focus, { x: n0.x, y: n0.y, z: n0.z - 1 });
    drift = [-0.32, -0.04, 0.35];
  }, 0.5);
  await film.wait(1.4);
  // Down on the wall beside her
  const spot = new THREE.Vector3(n0.x - (film.isTall ? 0.34 : 0.46), n0.y + 0.02, n0.z - 0.02);
  nora.over("reach", 1, { seconds: 0.7 });
  nora.reachFor(spot);
  nora.lookAt(spot);
  await film.wait(0.95);
  nora.lit = 0;
  nora.lantern.visible = false;
  lamp.position.copy(spot);
  lamp.visible = true;
  score.lantern();
  await film.wait(0.45);
  nora.reachFor(null);
  nora.over(null);
  // Both hands before her mouth
  const nothing = new THREE.Object3D();
  nora.hold(nothing, "both");
  const palms = new THREE.Vector3();
  await film.wait(0.7);
  nora.lookAt({ head: (v) => nora.hand("left", v).add(nora.hand("right", palms)).multiplyScalar(0.5) });
  await film.wait(0.4);
  for (let n = 0; n < 2; n++) {
    score.breath();
    const mouth = nora.head(new THREE.Vector3());
    mouth.y -= 0.05;
    for (let i = 0; i < 7; i++) {
      breath.puff({ x: mouth.x, y: mouth.y - 0.02, z: mouth.z - 0.13 }, { x: 0.02, y: -0.1, z: -0.34 }, 0.9);
      await film.wait(0.09);
    }
    await film.wait(0.75);
  }
  nora.hold(null, "both");
  // Over the valley, and then round to you
  nora.lookAt(new THREE.Vector3(-40, 60, 0));
  await film.wait(1.5);
  nora.lookAt({ head: (v) => v.copy(camera.position) });
  await film.wait(0.8);
  // And closer
  state.isSeen = true;
  const from = [...view];
  const mine = flying;
  const head = nora.head(new THREE.Vector3());
  void film.during(isCalm ? 0.01 : 5, (k) => mine === flying && [...from.slice(0, 3), mix(from[3], head.x + 0.16, 0.7), head.y - 0.14, mix(from[5], head.z - 0.05, 0.7), from[6] * 0.74].forEach((n, i) => (view[i] = mix(from[i], n, smooth(k)))));
}
async function mend() {
  sound.mood("warm", { loud: 0.35, open: 700, seconds: 3 });
  Object.assign(score.nature, { sea: 0.6, birds: 0.9, gulls: 0.2 });
  go.all = 1;
  setFocus(OVER_ALL);
  for (const one of Object.values(places)) one.group.visible = one.far === true || (one.name === "village" && !isSmall);
  const [tone, az, el, bright] = [go.tone, go.az, go.el, go.exposure];
  void film.during(6, (k) => Object.assign(go, { tone: mix(tone, 3.3, k), az: mix(az, -0.95, smooth(k)), el: mix(el, 0.36, smooth(k)), mist: mix(0.6, 0.3, k), people: 0.42, exposure: mix(bright, 0.86, k) }));
  // The starlings go down to rest, so that the bay lies calm for what is said now.
  const high = starlings.userData.uniforms.rise.value;
  void film.during(4, (k) => (starlings.userData.uniforms.rise.value = high * (1 - k)));
  await fly("mend", 5);
  if (strange) {
    speak(spotOf(strange), 5.5);
    await words.say("other", { seconds: 5, at: "high" });
  } else if (mine) {
    speak(spotOf(mine), 5);
    await words.say("back", { seconds: 4.6, at: "high" });
    field.value = mine.line;
  }
  state.act = "mend";
  film.touched();
  form.hidden = false;
  requestAnimationFrame(() => form.classList.add("shown"));
  void words.say("mend", { seconds: Infinity, at: film.H < 500 ? "high" : "middle" });
  // Nobody has to. After a while the film shows how it goes, with somebody else's wish.
  const isWritten = await film.until(() => state.line || (film.idle > 13 && document.activeElement !== field) || film.idle > 60, Infinity).then(() => Boolean(state.line));
  const chips = [...$("chips").children];
  if (!isWritten) {
    chips[0]?.classList.add("chosen");
    await film.wait(1.2);
  }
  form.classList.remove("shown");
  words.hush();
  field.blur();
  const line = state.line ?? chips[0]?.textContent ?? "";
  await film.wait(0.7);
  form.hidden = true;
  const one = { x: -96, z: 66, line };
  Object.assign(one, groundAt(film.W * 0.5, film.H * 0.56) ?? {});
  state.carried = one;
  if (isWritten) {
    state.isPut = false;
    state.act = "where";
    film.touched();
    void words.say("where", { seconds: 5, at: "high" });
    await film.until(() => state.isPut || film.idle > 9);
    words.hush();
    forget();
    mine = { x: Math.round(one.x), z: Math.round(one.z), line, shown: one.shown };
    keep(mine);
    globalThis.ascent?.bookmark(write(mine)).catch((error) => console.warn(error.message));
  } else if (!mine) {
    strange = { x: -60, z: -40, line };
  }
  state.carried = undefined;
  state.act = "put";
  const shown = isWritten || (mine && !strange) ? mine : strange;
  score.light();
  speak(spotOf(shown), 5);
  await film.wait(1.6);
  void words.say("yours", { seconds: 3.2, at: "high" });
  await film.wait(4.2);
}
async function name() {
  silent();
  state.act = "name";
  sound.mood("home", { loud: 0.45, open: 1000, seconds: 3 });
  // Back to the wall. The sun has gone on, and stands where the star stands in all the other films.
  const { az, el, tone } = go;
  const turn = (k) => Object.assign(go, { az: mix(az, NOTCH, smooth(k)), el: mix(el, 0.215, smooth(k)), tone: mix(tone, 2.7, smooth(k)), mist: mix(0.3, 0.4, k), exposure: mix(0.86, 0.95, k), gold: mix(1, 1.15, k) });
  if (!isCalm) void film.during(6.4, turn);
  hill.group.visible = meadow.visible = true;
  hill.nora.lookAt(null);
  for (const one of [hill.nora, hill.child]) one.over(null);
  if (isCalm) await dip(() => (turn(1), cutTo("last")), 0.7);
  else await fly("last", 7);
  setFocus(ON_HILL);
  await words.say("name", { seconds: 3.4 });
  await words.say("hope", { seconds: 4.4 });
  sound.theme("glass", { beat: 0.62, loud: 0.16, answer: false, up: 12 });
  await film.wait(1.4);
  document.body.classList.add("day");
  state.isOver = true;
  await words.end({ from: () => ({ ...sunAt(), size: 60 }) });
  state.act = "end";
}
async function story() {
  if (strange) {
    // Opened at somebody's light: it is day already.
    skip();
    enter();
    cutTo("whole");
    Object.assign(go, { tone: 2.75, el: 0.2, reach: 34, wide: 0.99984, air: 0.5 });
    valley.spread.all();
    valley.now = 9999;
  } else {
    await night();
    await visit("heights", 1.55, "open");
    await visit("ledge", 1.7, "warm");
    await visit("gorge", 1.8, "lift");
    await visit("mast", 1.9, "open");
    await visit("village", 2.05, "warm");
    await visit("shore", 2.15, "open");
    await visit("beach", 2.2, "hope");
    await sunbreak();
    await film.until(() => state.isSeen, 8);
    await words.say("live", { seconds: 4.2 });
  }
  await mend();
  await name();
}

globalThis.ascent?.onSpot((spot) => {
  const one = parse(spot);
  if (one) strange = { ...one, ...bounds(one) };
});
relabel();
await warm.finish();
cutTo("evening");
enter();
resize({ W: innerWidth, H: innerHeight, ratio: Math.min(devicePixelRatio || 1, 1.5) });
step(0, 0);
fewer = clamp(Math.sqrt(0.024 / (await secondsFor(() => draw(0), valley.renderer.getContext()))), 0.5, 1);
await goOut();
globalThis.film = film;
globalThis.stage = { draw, state, valley, go, day, places, hill, view, words, missing, starlings, gulls, light, setFocus, cutTo, enter, shotOf, tourAt, wake, sunAt, choose, score, sound, get mine() { return mine; }, get here() { return here; }, ON_HILL, OVER_ALL, silent };
film.start();
void film.wait(strange ? 0 : 0.6).then(() => document.body.classList.remove("lit"));
void story();
