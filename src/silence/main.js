// Silence Her. One house that holds all of somebody's words, and it goes dark. Then many windows, and the one who watches may try to make her quiet.
import { sound } from "../../shared/together/sound.js";
import { createWords } from "../../shared/together/words.js";
import { clamp, createFilm, follow, isCalm, mix, outBack, smooth, smoother } from "../../shared/together/film.js";
import { opening } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createAmara, createChild, PANE } from "./paper/amara.js";
import { createCompany } from "./paper/company.js";
import { createBirds, createHouses, createPeople } from "./paper/houses.js";
import { createSheets } from "./paper/sheets.js";
import { camera, canvas, createGlow, dim, draw, renderer, resize as fit, RINGS, spill, THREE, world } from "./paper/stage.js";
import { createSky, createValley, EARLY, lower, ridge, ROWS, rowZ } from "./paper/valley.js";
import { spoken } from "./lines.js";
import { createMusic, EIGHTH, TUTTI_SECONDS, VOICES } from "./song/music.js";
import times from "./voice.json";

const Z = 26; // how far the camera stands from the front row
const FAR = 66; // and at the great moment
/** Where the early houses stand: row, place from -1 to 1 across the picture, voices. */
const WIDE = [
  [0, -0.8, "bass walk"], [0, -0.14, "bass oh"], [0, 0.17, "tenor la"], [0, 0.52, "tenor oo"], [0, 0.83, "bass oh"],
  [1, -0.9, "tenor answer"], [1, -0.66, "alto la"], [1, -0.27, "hop"], [1, 0.0, "tenor oo"], [1, 0.27, "alto oo"], [1, 0.6, "alto answer"], [1, 0.87, "tenor la"],
  [2, -0.76, "alto oo"], [2, -0.47, "soprano answer"], [2, -0.2, "alto answer"], [2, 0.08, "skip"],
  [3, -0.88, "soprano oo"], [3, -0.6, "descant two"], [3, -0.34, "soprano ah"], [3, -0.08, "descant"],
].map(([row, at, voice]) => ({ row, at, voice }));
const TALL = [
  [0, 0.12, "bass oh"], [0, 0.66, "bass walk"],
  [1, -0.76, "tenor la"], [1, -0.24, "hop"], [1, 0.3, "tenor oo"], [1, 0.8, "tenor answer"],
  [2, -0.68, "alto oo"], [2, -0.16, "alto answer"], [2, 0.36, "alto la"], [2, 0.84, "skip"],
  [3, -0.85, "soprano oo"], [3, -0.5, "soprano answer"], [3, -0.17, "descant"],
].map(([row, at, voice]) => ({ row, at, voice }));
/** The relays she uses in the three steps: `no` is the one that refuses, `other` where its listeners go. */
const FEW = { wide: { all: [18, 8, 9, 10], no: 8, other: 9 }, tall: { all: [6, 3, 4, 9], no: 3, other: 4 } };

const valley = createValley((row, x, isLow) => row !== ROWS - 1 && (row !== 0 || ((!isLow || Math.abs(x) > 5) && Math.abs(x + 4.05) > 1.5 && Math.abs(x + 1.75) > 1.25)));
const sky = createSky();
const amara = createAmara();
const child = createChild();
const company = createCompany();
const town = createHouses(760);
const crowd = createPeople(96);
const { people } = crowd;
const paperSong = createSheets(110);
const birds = createBirds(isCalm ? 14 : 64);
const glow = createGlow(240);
const music = createMusic();

const place = { isTall: false, y: [], half: 8, stage: new THREE.Vector3(), scale: 1, seats: [], company: { x: 0, y: 0, z: -2.5, size: 1 } };
const state = {
  act: "company", song: 1, songTo: 1, night: 0, nightTo: 0, sky: 1, skyTo: 1, her: 1, herTo: 1, firm: 1, firmTo: 1, sunk: 0, taps: 0, shut: 0, childOpen: 0, isPlay: false, isLed: false, sends: "", rows: 0,
};
const eye = { x: 0, y: 0, z: Z, focus: -5, room: 40 };
const look = { x: 0, y: 0 };
const hand = { x: 0, y: 0 };
const early = [];
const buttons = [];
let later = [];
/** The house in front with the neighbour in it. It opens and shuts like all the others. */
const near = { isNear: true, row: 0, x: 0, y: 0, z: 0, size: 1, isOpen: false, light: 0, hit: 0, show: 0, showTo: 0 };

// ---------------------------------------------------------------------------------------------------------------- places

const ground = (row, x) => place.y[row] + ridge(row, x);
function build() {
  const slots = place.isTall ? TALL : WIDE;
  slots.forEach((slot, i) => early.push(town.add({ ...slot, slot: i, kind: [0, 1, 2, 0, 1][(i * 7 + slot.row) % 5], isEarly: true, show: 0, showTo: 0, size: place.isTall ? 1.12 : 1 })));
  // All the houses beyond the edge of the picture and in the rows that are still to come.
  const random = ((seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647))(4711);
  const slope = Math.tan((camera.fov * Math.PI) / 360);
  for (let row = 0; row < ROWS - 1; row++) {
    const z = rowZ(row);
    const wide = Math.min(31, slope * camera.aspect * (FAR - z) * 1.12 + 3);
    const from = row < EARLY ? place.half * ((Z - z) / Z) + 1.1 : 0.3 * random();
    for (const isLow of [false, true]) for (const side of [-1, 1]) {
      for (let x = from + (isLow ? 0.9 : 0); x < wide; x += (isLow ? 2.6 : 1.25) + random() ** 2 * (isLow ? 4 : 2.6)) {
        if (row === 3 && side > 0 && x < 17) continue; // the cliff
        later.push(town.add({ row, isLow, x: side * x + (row >= EARLY ? 0.4 : 0), size: 0.86 + random() * 0.3, voice: undefined, show: row < EARLY ? 0 : 1, showTo: row < EARLY ? 0 : 1 }));
      }
    }
  }
}
function layout() {
  place.isTall = film.isTall;
  camera.fov = place.isTall ? 39 : 21.8;
  const slope = Math.tan((camera.fov * Math.PI) / 360);
  place.half = slope * Z * camera.aspect;
  const high = slope * Z;
  const early_ = place.isTall ? [-0.6, -0.375, -0.175, 0.02] : [-0.74, -0.46, -0.21, 0.02];
  place.y = early_.map((v) => v * high);
  place.eyeY = place.isTall ? 0.4 : 0.1;
  for (let row = EARLY; row < ROWS; row++) {
    const j = row - EARLY + 1;
    // The last one stays dark and empty: it closes the picture below, and the words stand on it.
    const v = row === ROWS - 1 ? (place.isTall ? -0.52 : -0.57) : place.isTall ? -0.24 - 0.05 * j : -0.3 - 0.05 * j;
    place.y[row] = place.eyeY + v * slope * (FAR - rowZ(row));
  }
  place.scale = place.isTall ? 0.215 : 0.225;
  place.stage.set(place.isTall ? place.half * 0.36 : place.half * 0.42, place.isTall ? high * 0.27 : high * 0.2, -7.4);
  near.x = place.isTall ? -place.half * 0.52 : -4.05;
  near.base = ground(0, near.x) - 0.12;
  for (const house of early) {
    house.z = rowZ(house.row) - 0.2;
    house.x = house.at * place.half * ((Z - house.z) / Z);
  }
  // Where one can stand in front of the neighbour's window: beside the house, and in a second line below it.
  place.seats = [];
  for (const deep of [0, 1, 2]) for (let k = 0; k < 14; k++) for (const side of [1, -1]) {
    const x = near.x + side * ((deep ? 0.28 : 1.22) + k * 0.46 + deep * 0.12);
    if (Math.abs(x) < place.half * 0.93) place.seats.push({ x, deep, far: Math.abs(x - near.x) + deep * 1.3 });
  }
  place.seats.sort((a, b) => a.far - b.far);
  const { company: firm } = place;
  firm.size = place.isTall ? 0.92 : 0.93;
  firm.x = place.isTall ? -place.half * 0.3 : -place.half * 0.33;
  firm.y = place.y[1] + lower(1, firm.x, 2.05) + 1.1 * firm.size;
  valley.peaks.forEach((peak, i) => (peak.position.y = high * (place.isTall ? 0.13 : 0.1) + i * 0.5));
}
/** A point of the world on the screen, and how many pixels one unit is there. */
const seen = new THREE.Vector3();
function onScreen(x, y, z) {
  seen.set(x, y, z).project(camera);
  const unit = film.H / (2 * Math.tan((camera.fov * Math.PI) / 360) * Math.max(0.1, camera.position.z - z));
  return { x: (seen.x * 0.5 + 0.5) * film.W, y: (0.5 - seen.y * 0.5) * film.H, unit };
}
/** The middle of a window, and the top of the roof. */
const pane = (house) => (house.isNear ? { x: house.x, y: house.y + PANE.y * house.size, z: 0.25 } : { x: house.x, y: house.y + 0.56 * house.size, z: house.z + 0.3 });
const roof = (house) => ({ x: house.x, y: house.y + (house.isNear ? 2.5 : [1.6, 1.9, 1.45][house.kind % 3]) * house.size, z: house.z });
/** The sheet that somebody holds. */
const inHand = (one) => ({ x: one.x - one.face * 0.26 * one.size, y: one.y + 0.56 * one.size, z: one.z + 0.25 });
const herPhone = () => {
  const { x, y, z } = amara.phone(new THREE.Vector3());
  return { x, y, z: z + 0.2 };
};

// ---------------------------------------------------------------------------------------------------------------- what stands in the picture

/** Words that belong to a thing: `put` says where in the world, `key` which words, read again when the language changes. */
const tags = [];
function tag(put, key, { kind = "", lean = -1.2, up = 0, aside = 0 } = {}) {
  const box = Object.assign(document.createElement("p"), { className: `tag ${kind}` });
  box.append(document.createElement("span"));
  box.style.setProperty("--lean", `${lean}deg`);
  document.body.append(box);
  const one = { box, put, key, up, aside };
  tags.push(one);
  box.firstChild.textContent = words.of(key);
  layTags();
  requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add("shown")));
  return one;
}
function retag(one, key, kind = "") {
  one.key = key;
  one.box.className = `tag shown ${kind}`;
  one.box.firstChild.textContent = words.of(key);
}
function quiet(...some) {
  for (const one of some) {
    if (!one || one.isGone) continue;
    one.isGone = true;
    one.box.classList.remove("shown");
    void film.wait(0.6).then(() => (one.box.remove(), tags.splice(tags.indexOf(one), 1)));
  }
}
function layTags() {
  for (const { box, put, up, aside } of tags) {
    const at = put();
    const p = onScreen(at.x, at.y, at.z);
    const half = box.offsetWidth / 2 + 10;
    box.style.transform = `translate(${clamp(p.x + aside, half, Math.max(half, film.W - half))}px, ${Math.max(box.offsetHeight + 6, p.y - up)}px) translate(-50%, -100%)`;
  }
}

// ---------------------------------------------------------------------------------------------------------------- voices

const lit = () => early.filter((house) => house.isOpen);
function mixVoices(seconds) {
  if (state.isLed) return;
  const now = {};
  for (const house of lit()) (now[house.voice] ??= []).push(house);
  for (const { name } of VOICES) {
    if (name === "tune" || name === "child") continue;
    const from = now[name] ?? [];
    music.voice(name, from.length ? (from.length > 1 ? 1.2 : 1) : 0, { pan: from.length ? from.reduce((sum, one) => sum + one.at, 0) / from.length : undefined, seconds });
  }
  // As long as one window is open she is heard, and as clearly as before.
  music.voice("tune", 0.95, { pan: place.isTall ? 0.12 : 0.22, seconds: 0.2 });
  music.near(1);
}
/** For the great moments: everybody by name. */
function lead(loud, seconds = 0.6) {
  state.isLed = true;
  for (const { name } of VOICES) music.voice(name, loud[name] ?? loud.rest ?? 0, { seconds });
}

// ---------------------------------------------------------------------------------------------------------------- windows

const rings = Array.from({ length: RINGS }, () => ({ x: 0, y: 0, r: 0, strong: 0, speed: 7, far: 14, age: 99 }));
function ring(x, y, strong, { speed = 7, far = 15, isHand = false } = {}) {
  const from = isHand ? rings.slice(5) : rings.slice(0, 5);
  const one = from.reduce((old, next) => (next.age > old.age ? next : old));
  Object.assign(one, { x, y, r: 0.05, strong, speed, far, age: 0 });
}
function open(house, { seconds = 0.5, late = 0, light = 1 } = {}) {
  house.lightTo = light;
  if (house.isOpen) return;
  house.isOpen = true;
  house.isMeant = false;
  if (house.isNear) return;
  Object.assign(house, { from: house.open, to: 1, t: -late, seconds });
  if (house.isEarly) mixVoices(0.12);
}
function shut(house, seconds = 0.13) {
  if (!house.isOpen) return;
  house.isOpen = false;
  house.lightTo = 0;
  if (house.isNear) return;
  Object.assign(house, { from: house.open, to: 0, t: 0, seconds });
  if (house.isEarly) mixVoices(0.05);
}
const strikeLight = (house) => {
  open(house);
  house.hit = 0.6;
  const at = pane(house);
  ring(at.x, at.y, 0.5, { speed: 4, far: 2.4, isHand: true });
};
/** Sends her song to a window. If it is shut by the time it comes, it is turned away. */
function send(house, { late = 0, seconds = 1.5, light = 1 } = {}) {
  const big = place.isTall ? 1.25 : 1.05;
  return paperSong.fly({
    from: herPhone, to: () => pane(house), late, seconds, light, size: [0.35 * big, big],
    then(one) {
      if (!house.isOpen) return void paperSong.drop(Object.assign(one, { is: "falls" }), house.x > place.stage.x ? 1 : -1);
      house.hit = Math.max(house.hit, 0.22);
      house.has = true;
      house.lightTo = 1;
    },
  });
}

// ---------------------------------------------------------------------------------------------------------------- the people who follow her

const free = () => people.find((one) => one.is === "away");
const at = (house) => people.filter((one) => one.house === house && (one.is === "listens" || one.is === "walks"));
/** A place in front of a house where nobody stands yet. */
function seat(one, house) {
  const taken = new Set(at(house).filter((other) => other !== one).map((other) => other.seat));
  let n = 0;
  while (taken.has(n)) n++;
  one.seat = n;
  one.house = house;
  if (house.isNear) {
    const spot = place.seats[n % place.seats.length];
    return { x: spot.x, deep: spot.deep };
  }
  return { x: house.x + (n % 2 ? -1 : 1) * (0.76 + (n >> 1) * 0.4) * house.size, deep: 0 };
}
/** Somebody comes to listen at a window. */
function listen(house, { full = (0.6 + Math.random() * 0.14) * (place.isTall ? 1.15 : 1.05) } = {}) {
  const one = free();
  if (!one) return undefined;
  const { x, deep } = seat(one, house);
  return Object.assign(one, { is: "listens", tone: 1, row: house.row, x, dx: x, deep, face: x > house.x ? 1 : -1, walk: 0, carries: 0, size: 0, full, has: false, comes: false, waits: 0.3 + Math.random() * 0.5 });
}
/** Goes to another window. `brings`: has the light along and opens it. */
function walkTo(one, house, { brings = false, then } = {}) {
  const from = { x: one.x, row: one.row, deep: one.deep ?? 0 };
  const { x, deep } = seat(one, house);
  if (brings) house.isMeant = true;
  else one.has = false;
  Object.assign(one, { is: "walks", from, goal: x, deep, k: 0, brings, then, comes: false });
  one.lasts = clamp((Math.abs(x - from.x) + Math.abs(house.row - from.row) * 1.6) / 4.2, 0.6, 2);
}
/** Every one of them looks for a window of their own choice that is open: the near ones first, not the crowded ones. */
function choose(one, { isFree = false } = {}) {
  const from = [...lit(), ...(near.isOpen ? [near] : [])].filter((house) => house !== one.house);
  const cost = (house) => (isFree ? 0 : Math.abs(house.x - one.x) + Math.abs(house.row - one.row) * 1.6) + at(house).length * (house.isNear ? 0.5 : 1.1) + Math.random() * 2;
  return from.map((house) => ({ house, cost: cost(house) })).sort((a, b) => a.cost - b.cost)[0]?.house;
}
/** From the window the song goes on to whoever stands there. */
function pass(house, one) {
  one.comes = true;
  paperSong.fly({
    from: pane(house), to: () => inHand(one), seconds: 0.75, bend: 0.5, size: [0.4, 0.62],
    then() {
      one.comes = false;
      if (one.house === house && house.isOpen && one.is === "listens") one.has = true;
    },
  });
}

function walk(one, dt, beat) {
  if (one.is === "away") {
    one.size = 0;
    return;
  }
  const row = (r, x, deep = 0) => valley.rows[r].y + ridge(r, x) - 0.06 - deep * 0.34;
  const bob = !isCalm && (one.is === "listens" || one.is === "watches") && one.has ? Math.max(0, Math.sin(beat * Math.PI * 2 + (one.i % 2) * Math.PI)) * Math.max(0.35, music.heat) * 0.8 : 0;
  one.hop = bob;
  if (one.is === "watches") {
    // In front of the one big house.
    one.size = follow(one.size, one.full, dt, 6);
    one.walk = follow(one.walk, 0, dt, 8);
    one.carries = follow(one.carries, one.has ? 1 : 0, dt, one.has ? 8 : 26);
    one.y = one.isBack ? valley.rows[1].y + lower(1, one.x, 2.05) - 0.05 : row(0, one.x);
    one.z = one.isBack ? -2.2 : 0.1;
    return;
  }
  if (one.is === "listens") {
    one.size = follow(one.size, one.full, dt, 7);
    one.walk = follow(one.walk, 0, dt, 8);
    one.carries = follow(one.carries, one.has ? 1 : 0, dt, one.has ? 9 : 18);
    one.x = follow(one.x, one.dx, dt, 3);
    if (one.house.isOpen) {
      if (!one.has && !one.comes && one.house.has && one.size > one.full * 0.8) pass(one.house, one);
    } else {
      one.has = false;
      one.waits -= dt;
      if (one.waits < 0 && state.canWalk) {
        one.waits = 0.25 + Math.random() * 0.45;
        const next = choose(one);
        if (next) walkTo(one, next);
      }
    }
  } else if (one.is === "leaves") {
    one.has = false;
    one.carries = follow(one.carries, 0, dt, 9);
    one.walk = follow(one.walk, 1, dt, 8);
    one.phase += dt * 9;
    one.x += -one.face * dt * 1.2;
    one.size = follow(one.size, 0, dt, 1.5);
    if (one.size < 0.03) one.is = "away";
    if (one.isBack !== undefined) return;
  } else if (one.is === "walks") {
    one.k += dt / one.lasts;
    one.size = follow(one.size, one.full, dt, 7);
    const k = clamp(one.k);
    one.x = mix(one.from.x, one.goal, k * 0.75 + smooth(k) * 0.25);
    one.face = one.goal > one.from.x ? -1 : 1;
    one.walk = follow(one.walk, 1, dt, 10);
    one.phase += dt * 11;
    one.carries = follow(one.carries, one.brings ? 1 : 0, dt, 9);
    if (one.k >= 1) {
      Object.assign(one, { is: "listens", row: one.house.row, dx: one.goal, face: one.goal > one.house.x ? 1 : -1, has: one.brings, waits: 0.25 + Math.random() * 0.4 });
      one.then?.();
      one.then = undefined;
    }
  } else if (one.is === "strolls") {
    one.size = one.full;
    one.walk = 1;
    one.carries = 1;
    one.phase += dt * 9;
    one.x += -one.face * dt * 0.9;
    if (Math.abs(one.x) > 16) one.face *= -1;
  }
  if (one.is === "walks") {
    const jump = smoother(clamp((one.k - 0.3) / 0.45));
    const isUp = one.from.row !== one.house.row;
    one.y = mix(row(one.from.row, one.x, one.from.deep), row(one.house.row, one.x, one.deep), jump) + (isUp ? Math.sin(jump * Math.PI) * 0.75 : 0);
    one.z = mix(rowZ(one.from.row) + one.from.deep * 0.3, rowZ(one.house.row) + one.deep * 0.3, jump) + 0.1;
  } else {
    one.y = row(one.row, one.x, one.deep);
    one.z = rowZ(one.row) + 0.1 + (one.deep ?? 0) * 0.3;
  }
}

// ---------------------------------------------------------------------------------------------------------------- the hand

function hit(house, x, y) {
  if (!state.isPlay) return;
  const pan = clamp((x / film.W) * 2 - 1, -1, 1) * 0.6;
  if (!house?.isOpen) {
    const spot = underHand(x, y);
    music.tap(spot.row, pan, 0.55);
    ring(spot.x, spot.y, 0.45, { speed: 5, far: 2.6, isHand: true });
    return;
  }
  music.tap(house.row, pan, 1);
  state.taps++;
  state.tapped = film.time;
  house.hit = 1;
  const p = pane(house);
  ring(p.x, p.y, 0.7, { speed: 5, far: 3, isHand: true });
  shut(house);
  if (house.isNear) {
    // It is her window. She opens it again.
    void film.wait(1.1).then(() => ["fight", "one"].includes(state.act) && open(house));
    return;
  }
  state.shut++;
}
function underHand(x, y) {
  let row = 3;
  for (let k = EARLY - 1; k >= 0; k--) {
    const z = rowZ(k);
    const slope = Math.tan((camera.fov * Math.PI) / 360) * (camera.position.z - z);
    const wx = camera.position.x + ((x / film.W) * 2 - 1) * slope * camera.aspect;
    const wy = camera.position.y + (1 - (y / film.H) * 2) * slope;
    if (wy < ground(k, wx) + 0.4) row = k;
  }
  const slope = Math.tan((camera.fov * Math.PI) / 360) * (camera.position.z - rowZ(row));
  return { row, x: camera.position.x + ((x / film.W) * 2 - 1) * slope * camera.aspect, y: camera.position.y + (1 - (y / film.H) * 2) * slope };
}
function houseAt(x, y) {
  let [best, least] = [undefined, 1];
  for (const house of [near, ...early]) {
    const middle = pane(house);
    const p = onScreen(middle.x, middle.y, middle.z);
    const reach = Math.max(30, p.unit * house.size * (house.isNear ? 0.95 : 0.72));
    const d = Math.hypot((x - p.x) / reach, (y - p.y) / (reach * 1.25)) + (house.isOpen ? 0 : 0.3);
    if (d < least) [best, least] = [house, d];
  }
  return best;
}
const press = (house) => {
  const middle = pane(house);
  const p = onScreen(middle.x, middle.y, middle.z);
  hit(house, p.x, p.y);
};

// ---------------------------------------------------------------------------------------------------------------- the clock

const windows = document.querySelector("#windows");
const here = Object.assign(document.createElement("div"), { id: "here" });
document.body.append(here);
const film = createFilm({
  resize(size) {
    fit(size);
    layout();
    if (!early.length) build();
    layout();
  },
  step,
  draw: () => film.isBlind || paint(),
});
const words = createWords(film, sound, spoken, () => queueMicrotask(named));
const teller = createTeller(film, sound, words, times);
const { tell } = teller;
/** Waits until the narrator comes to a word of the line that begins now. */
const cue = (line, name) => {
  const text = words.of(line);
  const from = text.indexOf(words.of("cues")[name]);
  if (from < 0) throw new Error(`${line} does not say ${name}`);
  return film.wait(0.3 + (from / text.length) * times[words.language][line]);
};

function step(dt, time) {
  music.step(dt);
  world.time.value = isCalm ? time * 0.3 : time;
  world.beat.value = music.eighth / 3;
  // She sings what is heard, and every note goes out as a ring.
  const tune = music.sings("tune");
  const high = tune ? clamp((tune.note - 60) / 14) : 0;
  const voice = state.isMute ? 0 : 1;
  const beat = (music.eighth / 3) % 1;
  const sway = Math.sin((music.eighth / 6) * Math.PI) * (0.35 + music.heat * 0.65) * voice;
  state.her = follow(state.her, state.herTo, dt, state.herTo > state.her ? 2 : 7);
  amara.seen.value = state.her;
  amara.sing((tune?.open ?? 0) * voice, high, isCalm ? sway * 0.3 : sway, time);
  // From very far she would be too small to be seen, so she and her rock grow while the camera steps back.
  const grown = 1 + 0.75 * smooth((eye.z - Z) / (FAR - Z));
  amara.whole.scale.set(place.scale * grown, place.scale * grown, 0.6);
  amara.whole.position.copy(place.stage);
  amara.rock.scale.set(0.6 * grown, 0.6 * grown, 1);
  amara.rock.position.set(place.stage.x, place.stage.y + 0.03, place.stage.z - 0.45);
  amara.whole.updateMatrixWorld(true);
  const mouth = amara.mouth(seen);
  const [mx, my] = [mouth.x, mouth.y];
  if (tune && tune.id !== step.note && voice) {
    ring(mx, my, (tune.isTheme ? 1.25 : 0.5 + tune.open * 0.5) * (0.25 + 0.75 * clamp(state.song + 0.15)), { speed: tune.isTheme ? 13 : 7.5, far: (tune.isTheme ? 60 : 17) * (state.night > 0.7 ? 0.14 : 1) });
    // Every note goes to the windows that are open.
    if (state.sends) {
      const from = [...(state.sends === "few" ? few().all.filter((house) => house.isOpen) : lit()), ...(near.isOpen && state.sends === "all" ? [near] : [])];
      for (let i = 0; i < Math.min(isCalm ? 1 : 2, from.length); i++) send(from.splice(Math.floor(Math.random() * from.length), 1)[0], { late: i * 0.12 });
    }
  }
  step.note = tune?.id;
  rings.forEach((one, i) => {
    one.age += dt;
    one.r += one.speed * dt;
    const k = clamp(one.r / one.far);
    world.rings.value[i].set(one.x, one.y, one.r, one.strong * (1 - k) ** 1.4 * clamp(one.r * 2.2) * (isCalm ? 0.6 : 1));
  });

  state.song = follow(state.song, state.songTo, dt, state.songTo > state.song ? 3 : 2.2);
  state.night = follow(state.night, state.nightTo, dt, state.isSudden ? 6 : 1.6);
  state.sky = follow(state.sky, state.skyTo, dt, state.isSudden ? 5 : state.skyTo > state.sky ? 2.6 : 1.5);
  const pulse = isCalm ? 0 : (1 - smooth(beat * 2.2)) * music.heat * 0.035;
  sky.set(state.sky * (1 + pulse), mx, my, clamp(0.03 + state.sky * 1.02 - state.night * 0.2, 0.02, 1.0));

  valley.rows.forEach((row, i) => {
    if (i >= EARLY) row.rise = follow(row.rise, i < EARLY + state.rows && (state.act !== "leave" || eye.z > rowZ(i) + 24) ? 1 : 0, dt, 5.5);
    row.mesh.visible = row.rise > 0.002;
    const up = i >= EARLY ? outBack(row.rise, 1.2) : 1;
    row.y = place.y[i] - (1 - up) * 9 + (isCalm ? 0 : Math.max(0, Math.sin(beat * Math.PI * 2 + i)) * 0.022 * music.heat);
    row.mesh.position.y = row.y;
  });
  for (const house of town.houses) {
    if (house.t !== undefined && house.t < house.seconds) {
      house.t += dt;
      const k = clamp(house.t / house.seconds);
      house.open = house.to ? mix(house.from, 1, outBack(k, 1.9)) : mix(house.from, 0, k * k);
      house.light = follow(house.light, k > 0 ? house.lightTo : house.light, dt, house.to ? 9 : 40);
    } else house.light = follow(house.light, house.lightTo ?? 0, dt, 9);
    house.hit = follow(house.hit, 0, dt, 8);
    if (!house.isEarly) house.z = rowZ(house.row) + (house.isLow ? 0.22 : -0.2);
    // On the beat those who sing make the house hop a little.
    const hop = house.isOpen && !isCalm ? Math.max(0, Math.sin((music.eighth / 3 + (house.i % 2)) * Math.PI)) ** 6 * 0.05 * music.heat : 0;
    house.show = clamp(house.show + (house.showTo ? 1 : -1) * dt * 2.2);
    const shown = isCalm ? smooth(house.show) : outBack(house.show, 1.3);
    house.y = valley.rows[house.row].y + (house.isLow ? lower(house.row, house.x) : ridge(house.row, house.x)) - 0.16 - (1 - shown) * 0.4 + hop;
    house.grow = valley.rows[house.row].rise > 0.01 ? (house.show > 0 ? Math.max(0.01, shown) : 0) : 0;
  }
  for (const one of people) walk(one, dt, beat);
  paperSong.step(dt);
  birds.update(time, mx, my, place.stage.z, Math.max(18, eye.z - 6));

  // The one big house. When it is not needed any more it goes down behind the hill.
  state.firm = follow(state.firm, state.firmTo, dt, state.firmTo > state.firm ? 3 : 12);
  company.light.value = state.firm;
  const { company: firm } = place;
  company.whole.visible = state.sunk < 1;
  company.whole.scale.set(firm.size, firm.size, 1);
  company.whole.position.set(firm.x, firm.y - smoother(state.sunk) * 7, firm.z - 0.3 * smooth(state.sunk * 4));
  company.whole.updateMatrixWorld(true);

  // The neighbour.
  near.show = clamp(near.show + (near.showTo ? 1 : -1) * dt * 1.8);
  near.light = follow(near.light, near.isOpen ? 1 : 0, dt, 9);
  near.hit = follow(near.hit, 0, dt, 8);
  state.childOpen = follow(state.childOpen, near.isOpen ? 1 : 0, dt, near.isOpen ? 7 : 22);
  near.size = place.isTall ? 0.98 : 1.02;
  near.y = near.base + valley.rows[0].y - place.y[0];
  const up = near.show > 0 ? (isCalm ? smooth(near.show) : outBack(near.show, 1.3)) : 0;
  child.whole.visible = near.show > 0;
  child.whole.position.set(near.x, near.y - (1 - up) * 0.8, near.z);
  child.whole.scale.set(near.size * Math.max(0.01, up) * (1 + near.hit * 0.03), near.size * Math.max(0.01, up) * (1 - near.hit * 0.05), 1);
  const kid = music.sings("child");
  const c = onScreen(near.x, near.y + PANE.y, 0);
  look.x = follow(look.x, clamp((hand.x - c.x) / (film.W * 0.3), -1, 1), dt, 6);
  look.y = follow(look.y, clamp((c.y - hand.y) / (film.H * 0.3), -1, 1), dt, 6);
  child.set({ open: state.childOpen, sing: (kid?.open ?? 0) * 0.8 * (state.act === "leave" ? 0 : 1), look: [look.x, look.y], blink: time % 4.1 < 0.13 || (time + 1.3) % 6.7 < 0.12 ? 1 : 0, sway, time });
  child.whole.updateMatrixWorld(true);

  // The camera breathes, and leans a little towards the hand.
  const lean = isCalm ? 0 : 1;
  camera.position.set(
    eye.x + lean * (Math.sin(time * 0.21) * 0.16 + (hand.x / film.W - 0.5) * 0.5 * clamp((eye.z - 4) / 20)),
    eye.y + lean * (Math.sin(time * 0.17 + 1) * 0.09 - (hand.y / film.H - 0.5) * 0.28 * clamp((eye.z - 4) / 20)),
    eye.z,
  );
  camera.updateMatrixWorld();
  camera.updateProjectionMatrix();
  layTags();
}

function paint() {
  const [n, s] = [state.night, clamp(state.song)];
  // The further one looks, the later it gets: many small lights need a little dusk.
  const dusk = smooth((eye.z - Z - 4) / 30);
  const bright = mix(0.54 + 0.4 * s, 0.15, n);
  world.skyKey.value.setRGB(bright, bright * 0.94, bright * mix(0.9, 1.5, n));
  const key = mix(bright, bright * 0.52, dusk);
  spill(mix(mix(0.09, 0.2, smooth(eye.z / 20)), 0.075, dusk));
  world.key.value.setRGB(key, key * mix(0.94, 0.86, n), key * mix(0.88, 1.5, n));
  const fill = mix(mix(0.27 + 0.06 * s, 0.23, dusk), 0.13, n);
  world.fill.value.setRGB(fill, fill * mix(0.77, 0.7, n), fill * mix(1.2, 1.7, n));
  let g = 0;
  const warm = 0.3 + n * 0.55;
  for (const house of early) glow.set(g++, house.x, house.y + 0.56 * house.size, house.z + 0.35, 1.25 * house.size, 1, 0.45, 0.2, clamp(house.light, 0, 1.4) * warm * (house.grow > 0.5 ? 1 : 0));
  glow.set(g++, near.x, near.y + PANE.y, 0.5, 1.9, 1, 0.5, 0.2, state.childOpen * warm * near.show * mix(0.16, 0.8, smooth((eye.z - 8) / 14)));
  if (company.whole.visible) glow.set(g++, place.company.x, place.company.y + 2 * place.company.size, place.company.z + 0.8, 3.6, 1, 0.5, 0.2, state.firm * warm * 0.16);
  for (const one of people) if (one.size > 0.05 && one.carries > 0.05 && g < 200) glow.set(g++, one.x - one.face * 0.26 * one.size, one.y + 0.56 * one.size, one.z + 0.25, 0.62, 1, 0.6, 0.22, one.carries * (one.is === "watches" ? 0.32 : one.house?.isNear ? 0.36 : 0.6 + n * 0.3));
  for (const one of paperSong.sheets) if (one.is === "flies" && one.size > 0.05 && g < 237) glow.set(g++, one.x, one.y, one.z + 0.1, 0.7 * one.size + 0.15, 1, 0.6, 0.25, one.light * (0.16 + n * 0.22));
  // In the dark her song is a small warm light of its own.
  const m = amara.mouth(seen);
  if (n > 0.4 && state.her > 0.5) glow.set(g++, m.x, m.y, m.z + 0.5, 1.9, 1, 0.55, 0.3, (n - 0.4) * (0.22 + 0.36 * (music.sings("tune")?.open ?? 0)));
  while (g < 240) glow.set(g++, 0, 0, 0, 0, 0, 0, 0, 0);
  town.isWide = state.act === "choir" || state.act === "leave";
  town.update();
  crowd.update();
  paperSong.update();
  const front = valley.rows.reduce((most, row, i) => (row.mesh.visible && rowZ(i) < eye.z - 3 ? Math.max(most, rowZ(i)) : most), 0);
  draw({ front, depth: eye.focus, near: eye.z < 8 ? 0.4 : 1.2, room: eye.room });
  nameWindows();
}

// ---------------------------------------------------------------------------------------------------------------- pointer, keys, names

const wakeHand = (event) => ((hand.x = event.clientX), (hand.y = event.clientY));
[hand.x, hand.y] = [innerWidth * 0.5, innerHeight * 0.5];
canvas.addEventListener("pointermove", (event) => {
  wakeHand(event);
  canvas.style.cursor = state.isPlay && houseAt(event.clientX, event.clientY)?.isOpen ? "pointer" : "";
});
canvas.addEventListener("pointerdown", (event) => {
  wakeHand(event);
  event.preventDefault();
  hit(houseAt(event.clientX, event.clientY), event.clientX, event.clientY);
});
function named() {
  for (const one of tags) one.box.firstChild.textContent = words.of(one.key);
  buttons.forEach((button) => (button.isTold = undefined));
}
/** Every window has a name and can be reached with keys while it may be closed. */
let told = 0;
function nameWindows() {
  if (film.time < told && film.time > told - 1) return;
  told = film.time + 0.2;
  const all = [near, ...early];
  while (buttons.length < all.length) {
    const house = all[buttons.length];
    const button = Object.assign(document.createElement("button"), { type: "button", hidden: true });
    button.onclick = () => press(house);
    windows.append(button);
    buttons.push(button);
  }
  all.forEach((house, i) => {
    const button = buttons[i];
    const middle = pane(house);
    const p = onScreen(middle.x, middle.y, middle.z);
    const wide = Math.max(44, p.unit * (house.isNear ? 1.1 : 0.8));
    Object.assign(button.style, { left: `${p.x}px`, top: `${p.y}px`, width: `${wide}px`, height: `${wide}px` });
    const isOut = !state.isPlay || p.x < 0 || p.x > film.W || p.y < 0 || p.y > film.H;
    if (button.hidden !== isOut) button.hidden = isOut;
    const what = words.of(house.isOpen ? (house.isNear ? "childWindow" : "openWindow") : "darkWindow");
    if (button.isTold !== what) button.setAttribute("aria-label", (button.isTold = what));
  });
}

// ---------------------------------------------------------------------------------------------------------------- the film

/** The camera goes somewhere. */
function go(to, seconds, ease = smoother) {
  const from = { ...eye };
  return film.during(isCalm ? Math.min(seconds, 1.5) : seconds, (k) => {
    const e = ease(k);
    for (const name of Object.keys(to)) eye[name] = mix(from[name], to[name], e);
    if (isCalm) dim.value = 1 - Math.sin(k * Math.PI) * 0.9;
  });
}
const mouthOnScreen = () => {
  const m = amara.mouth(new THREE.Vector3());
  const p = onScreen(m.x, m.y, m.z);
  return { x: p.x, y: p.y, size: p.unit * 0.22 };
};
const few = () => {
  const { all, no, other } = FEW[early.length === TALL.length ? "tall" : "wide"];
  return { all: all.map((i) => early[i]), no: early[no], other: early[other] };
};
// The views. The words of the narrator stand below, so everything that happens stands in the upper two thirds.
const face = () => ({ x: place.stage.x - (place.isTall ? 0.24 : 0.1), y: place.stage.y + place.scale * (place.isTall ? 6.8 : 6.7), z: place.stage.z + (place.isTall ? 7.5 : 6.6), focus: -7, room: 1.6 });
const whole_ = () => ({ x: 0, y: place.isTall ? -3.1 : -1.3, z: Z, focus: -5, room: 40 });
const firm_ = () => (place.isTall ? { x: 0, y: -2.6, z: 25, focus: -4, room: 40 } : { x: -0.1, y: -1.0, z: 21.5, focus: -4, room: 40 });
const shelf_ = () => ({ x: place.company.x + (place.isTall ? 0.15 : 0.5), y: place.company.y + (place.isTall ? 0.2 : 0.9), z: place.isTall ? 13.5 : 11.5, focus: -2.5, room: 40 });
const steps_ = () => (place.isTall ? { ...whole_(), y: -2.55 } : { x: 0.3, y: film.H < 500 ? -0.3 : -0.65, z: film.H < 500 ? 22.5 : 21, focus: -5, room: 40 });
/** She and the neighbour, both whole in the picture, as near as that goes. */
function both_() {
  const slope = Math.tan((camera.fov * Math.PI) / 360);
  const wide = slope * 0.9 * camera.aspect;
  const [top, foot] = [place.stage.y + place.scale * 11.4, near.base + PANE.y - 1.25];
  for (let z = 12; ; z += 0.25) {
    const x = [place.stage.x + 1.1 - wide * (z - place.stage.z), near.x - 1.4 + wide * z];
    const y = [top - slope * (place.isTall ? 0.8 : 0.95) * (z - place.stage.z), foot + slope * (place.isTall ? 0.26 : 0.5) * z];
    if ((x[0] <= x[1] && y[0] <= y[1]) || z > Z) return { x: clamp(0, ...x), y: y[0] <= y[1] ? (y[0] + y[1]) / 2 : whole_().y, z, focus: -3, room: 40 };
  }
}

/** One house has everything, and then it goes dark. */
async function begin() {
  Object.assign(eye, face());
  await film.until(() => music.canBegin, 8);
  teller.ready("banned", "why", "idea");
  lead({ tune: 0.8 }, 0.05);
  music.near(1, 0, 0.05);
  music.loud(0.5, 0.05);
  // Night wind in the valley: what is left when she is gone.
  sound.bed({ frequency: 460, breath: 0.09, wet: 0.4 }).set({ loud: 0.12 }, 1.5);
  // Those who follow her stand in front of the one house, each with a phone.
  const spots = place.isTall
    ? [[-3.5, 1], [-2.75, 1], [-0.35, 1], [0.55, 1], [1.35, 1], [-3.1, 0], [-1.9, 0], [-0.7, 0], [0.5, 0], [1.7, 0], [2.9, 0]]
    : [[-6.4, 1], [-5.7, 1], [-4.35, 1], [-1.6, 1], [-0.7, 1], [0.35, 1], [1.2, 1], [-5.5, 0], [-4.3, 0], [-3.0, 0], [-1.7, 0], [-0.4, 0], [0.9, 0], [2.4, 0], [3.8, 0]];
  const followers = spots.map(([x, isBack], i) => Object.assign(free(), { is: "watches", tone: 1, x: x + (Math.sin(i * 7.3) * 0.16), isBack: Boolean(isBack), face: x > place.company.x ? 1 : -1, full: (isBack ? 0.98 : 1.02) + Math.sin(i * 4.1) * 0.08, size: 0.9, has: false, deep: 0 }));
  // A good part of what she ever sang is there already.
  const songs = [];
  const put = (i, late) => songs.push(paperSong.fly({ from: herPhone, to: () => company.shelf(i), late, seconds: late < 0 ? 0.01 : 1.7, bend: 1.5, size: [0.35, 0.82 * place.company.size], stays: true, then: () => late >= 0 && (sound.note("glass", [74, 78, 81, 86][i % 4], { loud: 0.05, wet: 0.8, pan: -0.3 })) }));
  for (let i = 0; i < company.many - 9; i++) put(i, -1);
  await opening(film, { to: mouthOnScreen, hold: 0.7, seconds: 1.4 });
  for (let i = company.many - 9; i < company.many; i++) put(i, 0.6 + (i - company.many + 9) * 0.42);
  followers.forEach((one, i) => void film.wait(1.2 + ((i * 5) % followers.length) * 0.16).then(() => paperSong.fly({
    from: company.shelf(i % 14), to: () => inHand(one), seconds: 1, bend: 0.7, size: [0.4, 0.8], then: () => (one.has = true),
  })));
  const back = go(firm_(), 3.4);
  await film.wait(1.4);
  const tagged = [
    tag(() => ({ x: place.company.x, y: place.company.y + company.top * place.company.size, z: place.company.z }), "company", { up: 4 }),
  ];
  const said = tell("banned", { rest: 0.5 });
  const gone = cue("banned", "gone");
  await back;
  tagged.push(tag(() => ({ x: place.isTall ? 0.5 : 2.4, y: place.y[0] + (place.isTall ? 1.5 : 1.5), z: 0.1 }), "followers", { lean: 1.4, up: 6 }));
  await gone;
  // All at once.
  state.isSudden = true;
  sound.thump({ note: 33, loud: 0.8, seconds: 1.6 });
  sound.air({ from: 900, to: 120, seconds: 0.6, loud: 0.14 });
  lead({}, 0.03);
  state.isMute = true;
  Object.assign(state, { firmTo: 0, herTo: 0.07, nightTo: 0.8, skyTo: 0, songTo: 0 });
  for (const one of paperSong.sheets) {
    if (one.is === "rests") one.lightTo = 0;
    else if (one.is === "flies") paperSong.drop(one);
  }
  for (const one of followers) one.has = false;
  quiet(tagged[1]);
  await film.wait(1.3);
  // They look for her, and go.
  followers.forEach((one, i) => void film.wait(0.5 + ((i * 7) % 11) * 0.28).then(() => (one.is = "leaves", one.face = i % 2 ? 1 : -1, one.phase = i)));
  await said;
  state.isSudden = false;
  void go(shelf_(), 4.4);
  const kept = tag(() => ({ x: place.company.x, y: place.company.y + 0.9 * place.company.size, z: place.company.z + 0.3 }), "songs", { up: -34, lean: 1 });
  await tell("why", { rest: 0.5 });
  quiet(tagged[0], kept);
  for (const one of songs) if (one) void film.during(1.1, (k) => (one.y -= 0.001 + k * 0.16)).then(() => paperSong.free(one));
}

/** Many windows, and each one belongs to somebody. */
async function many() {
  state.act = "many";
  teller.ready("stepOne", "stepTwo", "stepThree");
  void film.during(1.5, (k) => (state.sunk = k)).then(() => (state.sunk = 1));
  sound.air({ from: 200, to: 700, seconds: 1.2, loud: 0.08 });
  void go(whole_(), 3.6);
  const first = [...early].sort((a, b) => a.x - b.x);
  first.forEach((house, i) => void film.wait(0.5 + i * 0.07).then(() => (house.showTo = 1, sound.note("wood", [50, 57, 62, 66][i % 4], { loud: 0.07, pan: house.at * 0.6 }))));
  void film.wait(1).then(() => (near.showTo = 1));
  await film.wait(1.0);
  Object.assign(state, { herTo: 1, songTo: 0.75, skyTo: 0.85, nightTo: 0.12 });
  state.isMute = false;
  state.isLed = false;
  music.loud(0.55, 0.5);
  mixVoices(0.8);
  [...early].sort((a, b) => Math.hypot(a.x - place.stage.x, a.y - place.stage.y) - Math.hypot(b.x - place.stage.x, b.y - place.stage.y)).forEach((house, i) => open(house, { late: 0.9 + i * 0.1 }));
  void film.wait(1.8).then(() => open(near));
  const said = tell("idea", { rest: 0.7 });
  const [club, firm] = place.isTall ? [early[4], early[9]] : [early[2], early[10]];
  const three = [];
  const show = (house, key, note, more) => {
    three.push(tag(() => roof(house), key, { up: 5, lean: three.length % 2 ? 1.2 : -1.2, ...more }));
    house.hit = 0.5;
    sound.note("glass", note, { loud: 0.12, wet: 0.8 });
  };
  await cue("idea", "club");
  show(club, "club", 74);
  await film.wait(0.9);
  show(firm, "firm", 78);
  await film.wait(0.9);
  show(near, "neighbour", 81);
  await film.wait(times[words.language].idea * 0.16);
  three.forEach((one) => retag(one, "relay", "good"));
  [74, 78, 81].forEach((note, i) => sound.note("glass", note, { loud: 0.1, late: i * 0.06, wet: 0.8 }));
  await said;
  quiet(...three);
}

/** How it works: she sends it to several, one refuses, and whoever followed her there looks in somewhere else. */
async function steps() {
  state.act = "steps";
  const { all, no, other } = few();
  void go(steps_(), 2.6);
  // The others burn low: she does not use them.
  for (const house of [near, ...early]) if (!all.includes(house)) house.isNear ? shut(house) : shut(house, 0.4);
  // This one would stand before the follower whom we watch.
  early[place.isTall ? 0 : 2].showTo = 0;
  for (const house of all) house.lightTo = 0.42, (house.has = false);
  state.nightTo = 0.42;
  const guests = all.flatMap((house) => (place.isTall ? [listen(house, { full: 0.86 })] : [listen(house, { full: 0.86 }), listen(house, { full: 0.8 })]));
  await film.wait(0.9);
  teller.steps(["s1", "s2", "s3"], 1);
  const app = tag(herPhone, "app", { up: -14, aside: place.isTall ? -56 : -66, lean: 1.2 });
  const signs = all.map((house, i) => tag(() => roof(house), "relay", { up: 4, lean: i % 2 ? 1.2 : -1.2 }));
  let said = tell("stepOne", { rest: 0.4 });
  await film.wait(0.5);
  // One song, and a copy of it for each of them.
  for (let wave = 0; wave < 5; wave++) all.forEach((house, i) => send(house, { late: wave * 0.62 + i * 0.05, seconds: 1.9 }));
  sound.theme("glass", { beat: 0.31, loud: 0.05, answer: false, up: 12 });
  await said;
  quiet(app);
  // From the window it has gone on to those who listen there.
  const reader = guests.filter((one) => one.house === no).sort((a, b) => a.x - b.x)[0];
  const them = tag(() => ({ x: reader.x, y: reader.y + 0.02, z: reader.z }), "follower", { up: -36, lean: 1.3 });
  await film.until(() => guests.every((one) => one.has), 2);
  await film.wait(0.9);

  teller.steps(["s1", "s2", "s3"], 2);
  said = tell("stepTwo", { rest: 0.5 });
  const late = 0.35 + (words.of("stepTwo").indexOf(words.of("cues").refuse) / words.of("stepTwo").length) * times[words.language].stepTwo;
  for (let wave = 0; wave < 5; wave++) all.forEach((house, i) => send(house, { late: Math.max(0, late - 1.5) + wave * 0.7 + i * 0.05, seconds: 1.8 }));
  await film.wait(late);
  shut(no, 0.16);
  no.hit = 1;
  music.strike("low", 0.9, 0);
  sound.thump({ note: 40, loud: 0.45 });
  retag(signs[all.indexOf(no)], "refuses", "no");
  await said;

  teller.steps(["s1", "s2", "s3"], 3);
  said = tell("stepThree", { rest: 0.7 });
  await film.wait(0.7);
  const movers = guests.filter((one) => one.house === no).sort((a) => (a === reader ? -1 : 1));
  movers.forEach((one, i) => void film.wait(i * 0.5).then(() => {
    walkTo(one, other);
    one.lasts = isCalm ? 1.6 : 2.1;
  }));
  for (let wave = 0; wave < 6; wave++) all.forEach((house, i) => house !== no && send(house, { late: wave * 0.7 + i * 0.05, seconds: 1.8 }));
  await film.until(() => movers.every((one) => one.has), 7);
  sound.note("glass", 86, { loud: 0.12, wet: 0.9 });
  await said;
  quiet(them, ...signs);
  teller.noSteps();
}

/** What the film does by itself while nobody touches a window: it closes them, on the beat. */
async function helper() {
  const figure = [0, 3, 5, 6, 9, 10, 12, 15, 17, 18, 20, 21, 23];
  let before;
  while (state.isPlay) {
    const slot = Math.floor(music.eighth) % 24;
    const isDue = state.isHurry ? film.time - (state.tapped ?? 0) > 0.7 || state.helps : film.time - state.tapped > (state.helps ? 0.1 : 2.6) || (!state.taps && film.time - state.asked > 5.5);
    const from = lit();
    if (isDue && from.length && slot !== before && figure.includes(slot)) {
      state.helps = true;
      press(from[Math.floor(Math.random() * from.length)]);
    }
    before = slot;
    await film.wait(0.04);
  }
}

/** The heart: windows go dark under the hand, and the song goes on at the others. */
async function fight() {
  state.act = "fight";
  teller.ready("try", "one", "anybody");
  void go(whole_(), 2.2);
  state.canWalk = true;
  Object.assign(state, { songTo: 1, skyTo: 1, nightTo: 0 });
  for (const house of early) house.has = true, (house.showTo = 1), open(house, { late: 0.2 + Math.random() * 0.8 });
  near.has = true;
  open(near);
  [near, ...early].forEach((house, i) => void film.wait(0.3 + i * 0.05).then(() => at(house).length < 1 && listen(house)));
  void film.wait(1.2).then(() => early.forEach((house, i) => i % (place.isTall ? 3 : 2) || listen(house)));
  state.sends = "all";
  music.loud(0.62, 0.8);
  await film.wait(0.9);
  const said = tell("try", { rest: 0.3 });
  Object.assign(state, { asked: film.time + times[words.language].try, taps: 0, shut: 0, isPlay: true, helps: false });
  const [first] = [place.isTall ? early[4] : early[8]];
  void film.until(() => {
    const target = first.isOpen ? first : undefined;
    if (target) {
      const p = pane(target);
      const { x, y } = onScreen(p.x, p.y, p.z);
      here.style.transform = `translate(${x}px, ${y}px)`;
    }
    here.classList.toggle("shown", Boolean(target) && !state.taps);
    return state.taps > 0;
  });
  void helper();
  void (async () => {
    while (state.act === "fight" || state.act === "one") {
      const open_ = lit().length / early.length;
      Object.assign(state, { songTo: 0.35 + open_ * 0.65, skyTo: 0.36 + open_ * 0.66 + music.heat * 0.1, nightTo: 0.72 * (1 - open_) ** 1.3 });
      await film.wait(0.1);
    }
  })();
  await said;
  // Two thirds of them, or as long as a hand has fun with it.
  await film.until(() => lit().length <= early.length - (place.isTall ? 7 : 11), 24);
  state.isHurry = true;
}
async function one() {
  state.act = "one";
  lead({ tune: 1, child: 0.9, "alto oo": 0.35 }, 1.2);
  const said = tell("one", { rest: 0.9 });
  void go(both_(), 5);
  await cue("one", "stays");
  for (const house of lit()) await film.wait(0.09), (house.hit = 1), shut(house), music.tap(house.row, house.at * 0.6);
  open(near);
  const still = tag(() => roof(near), "open", { kind: "good", up: 5 });
  sound.note("bowl", 62, { loud: 0.25, wet: 0.9 });
  await said;
  // Everybody who follows her has found the window that is left.
  await film.until(() => people.every((one) => one.is !== "listens" || one.has), 3);
  await film.wait(0.8);
  state.isPlay = false;
  canvas.style.cursor = "";
  quiet(still);
}

/** And anybody can open a new one. */
async function anybody() {
  state.act = "new";
  teller.ready("take", "next");
  music.hold(true);
  Object.assign(state, { songTo: 0.6, skyTo: 0.55, nightTo: 0.55 });
  for (const house of early) house.has = false;
  const said = tell("anybody", { rest: 0.5 });
  void go(whole_(), 4.6);
  const order = place.isTall ? [0, 3, 1, 4, 7, 8, 6, 5] : [1, 7, 2, 8, 14, 9, 6, 3, 13, 10];
  let fresh;
  const crowd_ = at(near);
  // Somebody goes from the crowd, takes the song along and opens a window with it.
  for (const [i, k] of order.slice(0, place.isTall ? 4 : 5).entries()) void film.wait(0.25 + i * 0.6).then(() => {
    const house = early[k];
    const who = crowd_.filter((one) => one.is === "listens" && !one.brings).sort((a, b) => Math.abs(a.x - house.x) - Math.abs(b.x - house.x))[0];
    const light = () => {
      strikeLight(house);
      house.has = true;
      music.strike("wood", 0.7, house.at * 0.5);
      sound.note("glass", [74, 78, 81, 83, 86][i % 5], { loud: 0.12, wet: 0.9, pan: house.at * 0.5 });
      fresh ??= tag(() => roof(house), "fresh", { kind: "good", up: 5 });
    };
    if (who) walkTo(who, house, { brings: true, then: light });
    else light();
  });
  await cue("anybody", "choose");
  // The others look round, and every one goes where they like.
  for (const k of order.slice(place.isTall ? 4 : 5)) void film.wait(Math.random() * 1.4).then(() => (strikeLight(early[k]), (early[k].has = true)));
  crowd_.filter((one) => one.is === "listens" && one.house === near).slice(2).forEach((one, i) => void film.wait(0.2 + i * 0.17).then(() => {
    const next = one.is === "listens" && choose(one, { isFree: true });
    if (next) walkTo(one, next);
  }));
  await said;
  quiet(fresh);
  await film.wait(0.4);
}

/** The great moment: nothing, a breath, and then a whole valley. */
async function turn() {
  state.act = "still";
  state.sends = "";
  lead({}, 0.12);
  music.near(1, 0, 0.1);
  await film.wait(0.9);
  // Whoever only watched, or hit softly, gets a drum as well.
  for (const [slot, name] of [[0, "low"], [3, "mid"], [5, "high"], [6, "low"], [9, "mid"], [11, "slap"], [12, "low"], [14, "high"], [15, "mid"], [18, "low"], [20, "slap"], [21, "mid"], [23, "high"]]) music.remember(slot, name, 0.7, slot % 2 ? 0.3 : -0.3);
  music.band(0.75);
  music.floor = 0.5;
  music.loud(1, 0.01);
  music.wide(1, 0.01);
  const start = music.tutti();
  await film.until(() => music.now >= start - 0.02);
  state.act = "choir";
  Object.assign(state, { nightTo: 0, songTo: 1.1, skyTo: 1.3 });
  state.night = Math.min(state.night, 0.5);
  sound.thump({ note: 38, loud: 0.55 });
  birds.fly(film.time);
  for (const house of early) house.has = true, open(house, { late: 0.05 + Math.hypot(house.x - place.stage.x, house.y - place.stage.y) * 0.05 });
  for (const house of later) house.show = house.showTo = 1;
  const wide = later.filter(({ row }) => row < EARLY);
  for (const house of wide) open(house, { late: Math.abs(house.x) * 0.09 });
  for (const house of early) if (!at(house).length) listen(house);
  const from = { ...eye };
  const to = { x: place.stage.x * 0.72, y: place.eyeY, z: FAR, focus: 6 };
  const NOTE = 6 * EIGHTH;
  // With every note one more row of mountains stands up, and the camera has to step back for it.
  const back = film.during(8.4 * NOTE, (_, t) => {
    const n = Math.min(8, Math.floor(t / NOTE));
    const part = clamp((t - n * NOTE) / 1.0);
    const k = isCalm ? smoother(t / (8 * NOTE)) : clamp((n + 1 - (1 - part) ** 3) / 8);
    const e = 0.16 * Math.min(1, k * 8) + 0.84 * k;
    for (const name of ["x", "y", "z", "focus"]) eye[name] = mix(from[name], to[name], name === "z" ? e : smooth(k));
  });
  for (let k = 0; k < 8; k++) {
    await film.until(() => music.now >= start + k * NOTE - 0.02);
    state.rows = k + 1;
    state.skyTo = 1.35 + k * 0.27;
    if (k) sound.thump({ note: k === 7 ? 38 : 33, loud: 0.3 });
    const row = EARLY + k;
    for (const house of later) if (house.row === row) open(house, { late: 0.22 + Math.abs(house.x) * 0.045 + (house.isLow ? 0.12 : 0), seconds: 0.45 });
    for (let i = 0; i < 4; i++) {
      const one = free();
      if (one) Object.assign(one, { is: "strolls", tone: 1, row, deep: 0, x: (Math.random() - 0.5) * 22, face: Math.random() > 0.5 ? 1 : -1, full: 0.62 });
    }
  }
  await back;
  await film.until(() => music.now >= start + TUTTI_SECONDS - 0.7);
  music.floor = 0.95;
  birds.fly(film.time);
  music.band(1);
  music.loud(1, 0.5);
  lead({ rest: 1, child: 0.8, tune: 1.15, neighbour: 0.6 }, 0.25);
  void go({ z: FAR + 4 }, 12, (k) => k);
  await film.wait(1);
  await tell("take", { rest: 1.8 });
}

/** And if all of them did? Window after window goes out. */
async function leave() {
  music.floor = 0;
  music.hold(false);
  music.band(0.2);
  music.loud(0.6, 2);
  music.wide(0.6, 2);
  lead({ tune: 0.85, "alto oo": 1, "tenor oo": 1, "soprano oo": 0.8, "bass oh": 0.9, child: 0.6 }, 1.2);
  state.act = "leave";
  Object.assign(state, { skyTo: 0.9, nightTo: 0.35 });
  const said = tell("next", { rest: 0.9 });
  void go({ x: place.stage.x * 0.5, y: place.isTall ? -1.6 : 0.2, z: 21, focus: -6 }, 7);
  await cue("next", "all");
  Object.assign(state, { nightTo: 0.95, skyTo: 0.06, songTo: 0 });
  const all = [...early, ...later, near];
  for (const house of all) void film.wait(Math.random() ** 0.8 * 2.8).then(() => shut(house, 0.2));
  for (const one of people) if (one.is !== "away") one.is = "leaves", (one.isBack = undefined);
  lead({ tune: 0.55 }, 1.6);
  music.band(0);
  music.near(0.35, 0.4, 1);
  await said;
  await film.until(() => !all.some((house) => house.isOpen), 4);
  await film.wait(0.6);
  // Her own light is left.
  const start = film.time;
  void film.until(() => film.time > start + 2.4).then(() => lead({}, 0.8));
  await words.end({ from: mouthOnScreen });
}

const acts = { begin, many, steps, fight, one, anybody, turn, leave };

globalThis.film = Object.assign(film, {
  words, state, music, early, near, later, town, people, press, onScreen, pane, lit, eye, place, tags, at,
  /** For the tour: runs until something is so. */
  async to(test, most = 240) {
    film.isBlind = true;
    let isFound = false;
    for (let t = 0; t < most && !(isFound = Boolean(test())); t += 0.05) await film.run(0.05, 0.05);
    film.isBlind = false;
    return isFound;
  },
});
Object.defineProperty(film, "line", { get: () => document.getElementById("together-line").textContent });
film.start(renderer);
for (const [name, act] of Object.entries(acts)) {
  film.act = name;
  await act();
}
film.act = "over";
