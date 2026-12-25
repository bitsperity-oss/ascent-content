// Silence Her. She sings, and somebody wants quiet: that is you. The more you try, the more it is a song.
import { renderer } from "./paper/stage.js";
import { createWords } from "../../shared/together/words.js";
import { clamp, createFilm, follow, isCalm, mix, outBack, smooth, smoother } from "../../shared/together/film.js";
import { sound } from "../../shared/together/sound.js";
import { home, opening } from "../../shared/together/star.js";
import { createAmara, createChild, PANE } from "./paper/amara.js";
import { createBirds, createHouses, createPeople } from "./paper/houses.js";
import { camera, canvas, createGlow, dim, draw, resize as fit, RINGS, spill, THREE, world } from "./paper/stage.js";
import { createSky, createValley, EARLY, lower, ridge, ROWS, rowZ } from "./paper/valley.js";
import { spoken } from "./lines.js";
import { createMusic, EIGHTH, ROUND, TUTTI_SECONDS, VOICES } from "./song/music.js";

const Z = 26; // how far the camera stands from the front row
const FAR = 66; // and at the end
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

const valley = createValley((row, x, isLow) => row !== ROWS - 1 && (row !== 0 || ((!isLow || Math.abs(x) > 5) && Math.abs(x + 4.05) > 1.5 && Math.abs(x + 1.75) > 1.25)));
const sky = createSky();
const amara = createAmara();
const child = createChild();
const town = createHouses(760);
const crowd = createPeople(96);
const { people } = crowd;
const birds = createBirds(isCalm ? 14 : 64);
const glow = createGlow(170);
const music = createMusic();

const place = { isTall: false, y: [], half: 8, stage: new THREE.Vector3(), child: new THREE.Vector3(), scale: 1 };
const state = {
  act: "open", song: 1, songTo: 1, night: 0, nightTo: 0, sky: 1, skyTo: 1, taps: 0, shut: 0, carried: 0, learn: 0.6, isChildAwake: 0, childOpen: 0, childTo: 0, isChildShut: false, isLed: false, isShot: false, rows: 0, calm: 0,
};
const eye = { x: 0, y: 0, z: Z, focus: -5, room: 40 };
const look = { x: 0, y: 0 };
const hand = { x: 0, y: 0 };
const early = [];
const buttons = [];
let later = [];

// ---------------------------------------------------------------------------------------------------------------- places

const ground = (row, x) => place.y[row] + ridge(row, x);
function build() {
  const slots = place.isTall ? TALL : WIDE;
  slots.forEach((slot, i) => early.push(town.add({ ...slot, slot: i, kind: [0, 1, 2, 0, 1][(i * 7 + slot.row) % 5], isEarly: true, size: place.isTall ? 1.12 : 1 })));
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
        later.push(town.add({ row, isLow, x: side * x + (row >= EARLY ? 0.4 : 0), size: 0.86 + random() * 0.3, voice: undefined }));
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
  place.eyeY = place.isTall ? 4.2 : 1.6;
  for (let row = EARLY; row < ROWS; row++) {
    const j = row - EARLY + 1;
    // The last one stays dark and empty: it closes the picture below, and the words stand on it.
    const v = row === ROWS - 1 ? (place.isTall ? -0.67 : -0.68) : place.isTall ? -0.36 - 0.06 * j : -0.41 - 0.054 * j;
    place.y[row] = place.eyeY + v * slope * (FAR - rowZ(row));
  }
  place.scale = place.isTall ? 0.215 : 0.225;
  place.stage.set(place.isTall ? place.half * 0.36 : place.half * 0.42, place.isTall ? high * 0.27 : high * 0.2, -7.4);
  const cx = place.isTall ? -place.half * 0.52 : -4.05;
  place.child.set(cx, ground(0, cx) - 0.12, 0.05);
  for (const house of early) {
    house.z = rowZ(house.row) - 0.2;
    house.x = house.at * place.half * ((Z - house.z) / Z);
  }
  valley.peaks.forEach((peak, i) => (peak.position.y = high * (place.isTall ? 0.13 : 0.1) + i * 0.5));
}
/** A point of the world on the screen, and how many pixels one unit is there. */
const seen = new THREE.Vector3();
function onScreen(x, y, z) {
  seen.set(x, y, z).project(camera);
  const unit = film.H / (2 * Math.tan((camera.fov * Math.PI) / 360) * Math.max(0.1, camera.position.z - z));
  return { x: (seen.x * 0.5 + 0.5) * film.W, y: (0.5 - seen.y * 0.5) * film.H, unit };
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
  const many = lit().length;
  music.voice("tune", many ? 0.72 + 0.28 * clamp(many / 7) : 0, { pan: place.isTall ? 0.12 : 0.22, seconds: many ? 0.2 : 0.06 });
  music.near(clamp(0.35 + many / 8));
}
/** For the great moments: everybody by name. */
function lead(loud, seconds = 0.6) {
  state.isLed = true;
  for (const { name } of VOICES) music.voice(name, loud[name] ?? loud.rest ?? 0, { seconds });
}

// ---------------------------------------------------------------------------------------------------------------- houses and people

const rings = Array.from({ length: RINGS }, () => ({ x: 0, y: 0, r: 0, strong: 0, speed: 7, far: 14, age: 99 }));
function ring(x, y, strong, { speed = 7, far = 15, isHand = false } = {}) {
  const from = isHand ? rings.slice(5) : rings.slice(0, 5);
  const one = from.reduce((old, next) => (next.age > old.age ? next : old));
  Object.assign(one, { x, y, r: 0.05, strong, speed, far, age: 0 });
}
function open(house, { seconds = 0.5, late = 0, light = 1 } = {}) {
  if (house.isOpen) return;
  house.isOpen = true;
  house.isMeant = false;
  house.since = film.time + late;
  Object.assign(house, { from: house.open, to: 1, t: -late, seconds, lightTo: light });
  if (house.isEarly) mixVoices(0.12);
}
function shut(house, seconds = 0.13) {
  if (!house.isOpen) return;
  house.isOpen = false;
  Object.assign(house, { from: house.open, to: 0, t: 0, seconds, lightTo: 0 });
  if (house.isEarly) mixVoices(0.05);
}
const free = () => people.find((one) => one.is === "away");
/** Somebody comes to listen under a window. */
function listen(house, side = Math.random() > 0.5 ? 1 : -1) {
  const one = free();
  if (!one) return undefined;
  const x = house.x + side * (0.72 + Math.random() * 0.2) * house.size;
  Object.assign(one, { is: "listens", tone: 1, house, row: house.row, x, dx: x, face: side, walk: 0, carries: 0, size: 0, full: (0.6 + Math.random() * 0.14) * (place.isTall ? 1.1 : 1), arc: 0 });
  return one;
}
/** They have the song now. They carry it to a house that is dark. */
function carry(one, house, then) {
  house.isMeant = true;
  Object.assign(one, { is: "carries", house, from: { x: one.x, row: one.row }, k: 0, then, wants: 1 });
  const way = Math.abs(house.x - one.x) + Math.abs(house.row - one.row) * 1.6;
  one.lasts = clamp(way / 4.2, 0.7, 2);
}
const strikeLight = (house) => {
  open(house);
  house.hit = 0.6;
  ring(house.x, house.y + 0.56, 0.5, { speed: 4, far: 2.4, isHand: true });
};
function sendOn(house) {
  if (state.isShot) return;
  const listeners = people.filter((one) => one.is === "listens" && one.house === house);
  const learned = film.time - house.since > state.learn && state.shut >= 3;
  const dark = early.filter((one) => !one.isOpen && !one.isMeant && one !== house && Math.abs(one.row - house.row) < 3);
  for (const one of listeners) {
    if (!learned || !dark.length) {
      one.is = "leaves";
      continue;
    }
    dark.sort((a, b) => Math.abs(a.x - one.x) + Math.abs(a.row - one.row) * 2 - Math.abs(b.x - one.x) - Math.abs(b.row - one.row) * 2);
    const [to] = dark.splice(Math.floor(Math.random() * Math.min(3, dark.length)), 1);
    carry(one, to, () => {
      strikeLight(to);
      state.carried++;
      if (!people.some((other) => other.is === "listens" && other.house === to && other !== one)) listen(to);
    });
  }
}

/** The hand on one house, or beside all of them. */
function hit(house, x, y) {
  film.touched();
  const pan = clamp((x / film.W) * 2 - 1, -1, 1) * 0.6;
  if (state.act === "one" || state.act === "still" || state.act === "open") return;
  if (!house) {
    const at = underHand(x, y);
    music.tap(at.row, pan, 0.55);
    ring(at.x, at.y, 0.45, { speed: 5, far: 2.6, isHand: true });
    return;
  }
  music.tap(house === child ? 0 : house.row, pan, 1);
  state.taps++;
  if (house === child) {
    state.childTo = state.act === "choir" ? 1 : 0;
    state.childBack = film.time + 1.3;
    ring(place.child.x, place.child.y + PANE.y, 0.6, { speed: 5, far: 3, isHand: true });
    return;
  }
  house.hit = 1;
  ring(house.x, house.y + 0.56, 0.7, { speed: 5, far: 3, isHand: true });
  if (state.act === "choir") {
    open(house);
    return;
  }
  if (!house.isOpen) return;
  shut(house);
  state.shut++;
  sendOn(house);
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
  const c = onScreen(place.child.x, place.child.y + PANE.y, 0.1);
  if (Math.abs(x - c.x) < c.unit * 0.85 && Math.abs(y - c.y) < c.unit * 1.15) return child;
  let [best, near] = [undefined, 1];
  for (const house of state.act === "choir" ? town.houses : early) {
    if (house.grow < 0.5) continue;
    const p = onScreen(house.x, house.y + 0.58 * house.size, house.z);
    const reach = Math.max(30, p.unit * house.size * 0.72);
    const d = Math.hypot((x - p.x) / reach, (y - p.y) / (reach * 1.25));
    if (d < near) [best, near] = [house, d];
  }
  return best;
}

// ---------------------------------------------------------------------------------------------------------------- the clock

const windows = document.querySelector("#windows");
const film = createFilm({
  resize(size) {
    fit(size);
    layout();
    if (!early.length) build();
    layout();
  },
  step,
  draw: paint,
});
const words = createWords(film, sound, spoken, () => named());

function step(dt, time) {
  music.step(dt);
  world.time.value = isCalm ? time * 0.3 : time;
  world.beat.value = music.eighth / 3;
  // She sings what is heard, and every note goes out as a ring.
  const tune = music.sings("tune");
  const high = tune ? clamp((tune.note - 60) / 14) : 0;
  const voice = state.act === "open" ? state.first ?? 0 : 1;
  const beat = (music.eighth / 3) % 1;
  const sway = Math.sin((music.eighth / 6) * Math.PI) * (0.35 + music.heat * 0.65);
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
  if (tune && tune.id !== step.note && voice) ring(mx, my, (tune.isTheme ? 1.25 : 0.5 + tune.open * 0.5) * (0.25 + 0.75 * clamp(state.song + 0.15)), { speed: tune.isTheme ? 13 : 7.5, far: (tune.isTheme ? 60 : 17) * (state.night > 0.7 ? 0.14 : 1) });
  step.note = tune?.id;
  rings.forEach((one, i) => {
    one.age += dt;
    one.r += one.speed * dt;
    const k = clamp(one.r / one.far);
    world.rings.value[i].set(one.x, one.y, one.r, one.strong * (1 - k) ** 1.4 * clamp(one.r * 2.2) * (isCalm ? 0.6 : 1));
  });

  state.song = follow(state.song, state.songTo, dt, state.songTo > state.song ? 3 : 2.2);
  state.night = follow(state.night, state.nightTo, dt, 1.6);
  state.sky = follow(state.sky, state.skyTo, dt, state.skyTo > state.sky ? 2.6 : 1.5);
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
    house.y = valley.rows[house.row].y + (house.isLow ? lower(house.row, house.x) : ridge(house.row, house.x)) - 0.16 + hop;
    house.grow = valley.rows[house.row].rise > 0.01 ? 1 : 0;
  }
  for (const one of people) walk(one, dt, beat);
  birds.update(time, mx, my, place.stage.z, Math.max(18, eye.z - 6));

  // The child.
  if (state.childBack && time > state.childBack) state.childTo = 1, (state.childBack = 0);
  state.childOpen = follow(state.childOpen, state.childTo, dt, state.childTo > state.childOpen ? 7 : state.act === "still" ? 6 : 22);
  child.whole.position.set(place.child.x, place.child.y + valley.rows[0].y - place.y[0], place.child.z);
  child.whole.scale.setScalar(place.isTall ? 0.98 : 1.02);
  const kid = music.sings("child");
  const c = onScreen(place.child.x, place.child.y + PANE.y, 0);
  look.x = follow(look.x, clamp((hand.x - c.x) / (film.W * 0.3), -1, 1), dt, 6);
  look.y = follow(look.y, clamp((c.y - hand.y) / (film.H * 0.3), -1, 1), dt, 6);
  child.set({ open: state.childOpen, sing: (kid?.open ?? 0) * 0.8, look: [look.x, look.y], blink: time % 4.1 < 0.13 || (time + 1.3) % 6.7 < 0.12 ? 1 : 0, sway, time });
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
}

function walk(one, dt, beat) {
  if (one.is === "away") {
    one.size = 0;
    one.isNear = false;
    return;
  }
  one.hop = one.is === "listens" && !isCalm ? Math.max(0, Math.sin(beat * Math.PI * 2 + (one.i % 2) * Math.PI)) * music.heat * 0.8 : 0;
  if (one.is === "listens") {
    one.size = follow(one.size, one.full, dt, 7);
    one.walk = follow(one.walk, 0, dt, 8);
    one.carries = follow(one.carries, 0, dt, 6);
    one.x = follow(one.x, one.dx, dt, 3);
  } else if (one.is === "takes") {
    // Has the song in both hands.
    one.size = follow(one.size, one.full, dt, 7);
    one.walk = follow(one.walk, 0, dt, 8);
    one.carries = follow(one.carries, 1, dt, 5);
  } else if (one.is === "leaves") {
    one.walk = follow(one.walk, 1, dt, 8);
    one.phase += dt * 9;
    one.x += one.face * dt * 1.1;
    one.size = follow(one.size, 0, dt, 1.6);
    if (one.size < 0.03) one.is = "away";
  } else if (one.is === "carries") {
    one.k += dt / one.lasts;
    one.size = follow(one.size, one.full, dt, 7);
    const k = clamp(one.k);
    const e = k * 0.75 + smooth(k) * 0.25;
    const to = one.house.x - Math.sign(one.house.x - one.from.x || 1) * 0.62;
    one.x = mix(one.from.x, to, e);
    one.face = to > one.from.x ? -1 : 1;
    one.walk = follow(one.walk, 1, dt, 10);
    one.phase += dt * 11;
    one.carries = follow(one.carries, 1, dt, 9);
    if (one.k >= 1) {
      one.row = one.house.row;
      one.is = "listens";
      one.dx = one.x;
      one.then?.();
    }
  } else if (one.is === "stands") {
    one.size = follow(one.size, one.full, dt, 5);
    one.walk = 0;
    one.carries = 1;
    one.hop = isCalm ? 0 : Math.max(0, Math.sin(beat * Math.PI * 2 + (one.i % 2) * Math.PI)) * music.heat * 0.6;
  } else if (one.is === "strolls") {
    one.size = one.full;
    one.walk = 1;
    one.carries = 1;
    one.phase += dt * 9;
    one.x += -one.face * dt * 0.9;
    if (Math.abs(one.x) > 16) one.face *= -1;
  }
  const at = (row, x) => valley.rows[row].y + ridge(row, x) - 0.06;
  if (one.is === "carries" && one.from.row !== one.house.row) {
    const jump = smoother(clamp((one.k - 0.3) / 0.45));
    one.y = mix(at(one.from.row, one.x), at(one.house.row, one.x), jump) + Math.sin(jump * Math.PI) * 0.75;
    one.z = mix(rowZ(one.from.row), rowZ(one.house.row), jump) + 0.1;
  } else {
    one.y = at(one.row, one.x);
    one.z = rowZ(one.row) + (one.isNear ? 0.35 : 0.1);
  }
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
  for (const house of early) glow.set(g++, house.x, house.y + 0.56 * house.size, house.z + 0.35, 1.25 * house.size, 1, 0.45, 0.2, clamp(house.light, 0, 1.4) * warm);
  glow.set(g++, place.child.x, child.whole.position.y + PANE.y, 0.5, 1.9, 1, 0.5, 0.2, state.childOpen * warm * mix(0.16, 0.8, smooth((eye.z - 8) / 14)));
  for (const one of people) if (one.size > 0.05 && one.carries > 0.05 && g < 168) glow.set(g++, one.x - one.face * 0.26 * one.size, one.y + 0.56 * one.size, one.z + 0.25, 0.62, 1, 0.62, 0.25, one.carries * (one.is === "stands" ? 0.4 : 0.7 + n * 0.3));
  // In the dark her song is a small warm light of its own.
  const m = amara.mouth(seen);
  if (n > 0.5) glow.set(g++, m.x, m.y, m.z + 0.5, 1.7, 1, 0.55, 0.3, (n - 0.5) * (0.22 + 0.5 * (music.sings("tune")?.open ?? 0)));
  while (g < 170) glow.set(g++, 0, 0, 0, 0, 0, 0, 0, 0);
  town.isWide = state.act === "choir" || state.act === "leave";
  town.update();
  crowd.update();
  const front = valley.rows.reduce((most, row, i) => (row.mesh.visible && rowZ(i) < eye.z - 3 ? Math.max(most, rowZ(i)) : most), 0);
  draw({ front, depth: eye.focus, near: eye.z < 8 ? 0.4 : 1.2, room: eye.room });
  tell();
}

// ---------------------------------------------------------------------------------------------------------------- hands, keys, names

const wakeHand = (event) => ((hand.x = event.clientX), (hand.y = event.clientY));
[hand.x, hand.y] = [innerWidth * 0.5, innerHeight * 0.55];
canvas.addEventListener("pointermove", wakeHand);
canvas.addEventListener("pointerdown", (event) => {
  wakeHand(event);
  event.preventDefault();
  hit(houseAt(event.clientX, event.clientY), event.clientX, event.clientY);
  if (state.act === "one" && houseAt(event.clientX, event.clientY) === child) state.isChildShut = true;
});
/** Every window has a name and can be reached with keys. */
function named() {
  for (const button of buttons) button.textContent = "";
  buttons.forEach((button) => (button.isTold = undefined));
}
function press(house) {
  const p = house === child ? onScreen(place.child.x, place.child.y + PANE.y, 0) : onScreen(house.x, house.y + 0.5, house.z);
  if (state.act === "one" && house === child) state.isChildShut = true;
  hit(house, p.x, p.y);
}
let told = 0;
function tell() {
  if (film.time < told && film.time > told - 1) return;
  told = film.time + 0.2;
  const all = [child, ...early];
  while (buttons.length < all.length) {
    const button = document.createElement("button");
    button.type = "button";
    const house = all[buttons.length];
    button.onclick = () => press(house);
    windows.append(button);
    buttons.push(button);
  }
  const isPlay = ["fight", "one", "choir"].includes(state.act);
  all.forEach((house, i) => {
    const button = buttons[i];
    const p = house === child ? onScreen(place.child.x, place.child.y + PANE.y, 0) : onScreen(house.x, house.y + 0.58, house.z);
    const wide = Math.max(44, p.unit * (house === child ? 1.1 : 0.8));
    Object.assign(button.style, { left: `${p.x}px`, top: `${p.y}px`, width: `${wide}px`, height: `${wide}px` });
    const isOut = !isPlay || p.x < 0 || p.x > film.W || p.y < 0 || p.y > film.H || (state.act === "one" && house !== child);
    if (button.hidden !== isOut) button.hidden = isOut;
    const what = words.of(house === child ? "childWindow" : house.isOpen ? "openWindow" : "darkWindow");
    if (button.isTold !== what) button.setAttribute("aria-label", (button.isTold = what));
  });
}
addEventListener("keydown", (event) => {
  if (event.key !== " " || event.repeat || event.target.tagName === "BUTTON" || event.target.closest?.("dialog")) return;
  event.preventDefault();
  if (state.act === "one") state.isChildShut = true;
  const from = state.act === "choir" ? early : state.isShot ? [state.shotOf].filter((house) => house?.isOpen) : lit();
  if (state.isShot && !from.length) return;
  press(from.length ? from[Math.floor(Math.random() * from.length)] : child);
});

// ---------------------------------------------------------------------------------------------------------------- the film

/** The camera goes somewhere. */
function go(to, seconds, ease = smoother) {
  const from = { ...eye };
  return film.during(isCalm ? Math.min(seconds, 1.5) : seconds, (k) => {
    const e = ease(k);
    for (const name of Object.keys(to)) eye[name] = name === "z" ? mix(from.z, to.z, e) : mix(from[name], to[name], e);
    if (isCalm) dim.value = 1 - Math.sin(k * Math.PI) * 0.9;
  });
}
const mouthOnScreen = () => {
  const m = amara.mouth(new THREE.Vector3());
  const p = onScreen(m.x, m.y, m.z);
  return { x: p.x, y: p.y, size: p.unit * 0.22 };
};
/** Where she stands on the screen, from the headscarf to the hem and from the hand to the sleeve. */
function singerBox() {
  const { scale, position } = amara.whole;
  const [a, b] = [onScreen(position.x - scale.x * 5, position.y + scale.y * 10.4, position.z), onScreen(position.x + scale.x * 3.6, position.y, position.z)];
  return { left: a.x, top: a.y, right: b.x, bottom: b.y };
}
const face = () => ({ x: place.stage.x - 0.02, y: place.stage.y + place.scale * (place.isTall ? 7.6 : 7.3), z: place.stage.z + (place.isTall ? 6.4 : 6.0), focus: -7, room: 1.6 });
const all_ = () => ({ x: 0, y: 0, z: Z, focus: -5, room: 40 });
const window_ = () => ({ x: place.child.x, y: place.child.y + PANE.y - (place.isTall ? 0.25 : 0.12), z: place.isTall ? 4.2 : 5.6, focus: -0.6 });

/** She and the child, both whole in the picture, as near as that goes. */
function both_() {
  const high = Math.tan((camera.fov * Math.PI) / 360) * 0.9;
  const wide = high * camera.aspect;
  const [top, foot] = [place.stage.y + place.scale * 10.6, place.child.y + PANE.y - 1.05];
  for (let z = 10; ; z += 0.25) {
    const x = [place.stage.x + 1.1 - wide * (z - place.stage.z), place.child.x - 1.2 + wide * z];
    const y = [top - high * (z - place.stage.z), foot + high * z];
    if ((x[0] <= x[1] && y[0] <= y[1]) || z > Z) return { x: (x[0] + x[1]) / 2, y: (y[0] + y[1]) / 2, z, focus: -3, room: 40 };
  }
}

async function begin() {
  Object.assign(eye, face());
  state.childTo = 1;
  await film.until(() => music.canBegin, 8);
  await opening(film, { to: mouthOnScreen, hold: 0.9, seconds: 1.6 });
  state.first = 1;
  step.note = undefined;
  await film.wait(1.0);
  const back = go(all_(), 4.6);
  // The rings run over the valley, and where they come to a window it opens.
  const first = [...early].filter((_, i) => (place.isTall ? i % 3 !== 1 : i % 2 === 0));
  first.sort((a, b) => Math.hypot(a.x - place.stage.x, a.y - place.stage.y) - Math.hypot(b.x - place.stage.x, b.y - place.stage.y));
  first.forEach((house, i) => open(house, { late: 0.9 + i * 0.27, seconds: 0.55 }));
  first.forEach((house, i) => void film.wait(1.7 + i * 0.27).then(() => (listen(house, 1), i % 2 && listen(house, -1))));
  await film.wait(3.4);
  await film.until(() => music.ready, 10);
  state.act = "fight";
  film.touched();
  void words.say("make");
  await back;
}

/** What the film does by itself while nobody touches it: it shuts windows, on the beat. */
async function helper(isOver) {
  const figure = [0, 3, 5, 6, 9, 10, 12, 15, 17, 18, 20, 21, 23];
  while (!isOver()) {
    await film.until(() => isOver() || (!state.isShot && film.idle > (state.taps ? 5 : 7)));
    if (isOver()) return;
    const slot = Math.floor(music.eighth) % 24;
    if (slot !== helper.slot && figure.includes(slot)) {
      const from = lit();
      const house = from.length ? from[Math.floor(Math.random() * from.length)] : early[Math.floor(Math.random() * early.length)];
      const idle = film.idle;
      press(house);
      film.idle = idle;
    }
    helper.slot = slot;
    await film.wait(0.05);
  }
}

/** For a moment we are close to one of them: he takes the song under his arm, runs, knocks, and somebody opens. Put that window out as well, and there are two. */
async function handOver() {
  const pairs = [];
  for (const from of early) for (const to of early) {
    const far = Math.abs(from.x - to.x);
    const isPastChild = from.row < 2 && Math.min(from.x, to.x) < place.child.x + 1.8 && Math.max(from.x, to.x) > place.child.x - 1.8;
    // Best in the front row, where nothing stands before them, and never behind the house of the child.
    if (from.row === to.row && from.row < 3 && !to.isOpen && !to.isMeant && !isPastChild && far > 1.6 && far < 6.5) pairs.push({ from, to, cost: Math.abs(far - 3.4) + from.row * 5 + (from.isOpen ? 0 : 0.6) });
  }
  const best = pairs.sort((a, b) => a.cost - b.cost)[0];
  if (!best) return;
  const { from, to } = best;
  const side = Math.sign(to.x - from.x);
  const one = people.find((person) => person.is === "listens" && person.house === from) ?? listen(from, side);
  if (!one) return;
  state.isShot = true;
  state.shotOf = to;
  to.isMeant = true;
  const near = (x) => ({ x, y: place.y[from.row] + ridge(from.row, x) + (place.isTall ? 0.5 : 0.6), z: rowZ(from.row) + (place.isTall ? 6.4 : 8), focus: rowZ(from.row) });
  // The others make room.
  for (const person of people) if (person !== one && person.is === "listens" && person.row <= from.row + 1) person.is = "leaves";
  Object.assign(one, { is: "takes", face: -side, isNear: true });
  lead({ tune: 0.5, neighbour: 1 }, 0.5);
  music.voice("neighbour", 1, { pan: from.at * 0.6, seconds: 0.5 });
  music.near(0.3);
  music.band(0.3);
  void words.say("carried", { seconds: 3.4 });
  await go(near(one.x + side * 0.5), 2.4);
  // He runs, and the eye runs with him.
  carry(one, to, () => (one.is = "takes"));
  one.lasts = isCalm ? 2.4 : 3.3;
  const start = { ...eye };
  await film.during(one.lasts + 0.05, (k) => {
    const at = near(one.x + side * 0.5 * (1 - k) + side * 0.3 * k);
    for (const name of ["x", "y"]) eye[name] = mix(start[name] + (name === "x" ? one.x - one.from.x : 0), at[name], smooth(k));
    music.voice("neighbour", 1, { pan: mix(from.at, to.at, k) * 0.6 });
  });
  Object.assign(one, { is: "takes", row: to.row, dx: one.x, face: -side });
  // He knocks, on the beat.
  const late = (Math.ceil(music.eighth + 0.5) - music.eighth) * EIGHTH;
  for (const k of [0, 1, 3]) {
    music.strike("wood", 0.9, to.at * 0.5, late + k * EIGHTH);
    void film.wait(late + k * EIGHTH).then(() => (to.hit = 0.5));
  }
  await film.wait(late + 5 * EIGHTH);
  strikeLight(to);
  state.carried++;
  void go({ x: to.x, z: rowZ(to.row) + (place.isTall ? 8.4 : 8) }, 1.4);
  music.voice(to.voice, 1.1, { pan: to.at * 0.6, seconds: 0.1 });
  await film.wait(0.7);
  const two = listen(to, side);
  if (two) Object.assign(two, { is: "takes", carries: 0, isNear: true });
  film.touched();
  // The hand may do what it always does. Whoever only watches sees it done.
  await film.wait(0.5);
  if (!(await film.until(() => !to.isOpen, 3.4)) && to.isOpen) press(to);
  music.voice(to.voice, 0, { seconds: 0.05 });
  await film.wait(0.9);
  // Too late: two of them know it by now.
  const dark = early.filter((house) => !house.isOpen && !house.isMeant && house !== to).sort((a, b) => Math.abs(a.x - to.x) - Math.abs(b.x - to.x));
  [[one, dark.find((house) => (house.x - to.x) * side < 0)], [two, dark.find((house) => (house.x - to.x) * side > 0)]].forEach(([person, house]) => {
    const goal = house && !house.isMeant ? house : dark.find((other) => !other.isMeant);
    if (person && goal) carry(person, goal, () => (strikeLight(goal), state.carried++));
    else if (person) person.is = "listens";
  });
  for (const house of lit()) if (Math.abs(house.row - to.row) < 2) listen(house);
  state.isLed = false;
  state.isShot = false;
  mixVoices(0.6);
  music.band(1);
  film.touched();
  await go(all_(), 2.8);
}

async function fight() {
  const start = film.time;
  const is = { over: false };
  void helper(() => is.over);
  const follow_ = async () => {
    while (!is.over) {
      const many = lit().length / early.length;
      state.songTo = clamp(0.18 + many * 1.15);
      state.skyTo = 0.2 + many * 1.12 + music.heat * 0.16;
      state.nightTo = state.isShot ? 0.62 : clamp(0.62 - many * 1.7);
      music.loud(state.isShot ? 0.58 : 0.3 + many * 0.05 + music.heat * 0.07);
      await film.wait(0.1);
    }
  };
  void follow_();
  // One goes out, two are lit: whoever knows the song already brings it to somebody who does not.
  void (async () => {
    while (!is.over) {
      await film.wait(0.28);
      const many = lit().length + early.filter((house) => house.isMeant && !house.isOpen).length;
      if (state.isShot || state.learn === Infinity || state.shut < 4 || many >= Math.min(early.length - 2, early.length * (0.42 + state.shut * 0.02))) continue;
      const knows = people.filter((one) => one.is === "listens" && one.house.isOpen);
      const from = knows[Math.floor(Math.random() * knows.length)];
      const dark = early.filter((house) => !house.isOpen && !house.isMeant);
      if (!from || !dark.length) continue;
      dark.sort((a, b) => Math.abs(a.x - from.x) + Math.abs(a.row - from.row) * 2 - Math.abs(b.x - from.x) - Math.abs(b.row - from.row) * 2);
      const to = dark[Math.floor(Math.random() * Math.min(3, dark.length))];
      const next = listen(from.house, from.face);
      if (next) carry(Object.assign(next, { x: from.x, size: from.size }), to, () => (strikeLight(to), state.carried++));
    }
  })();
  await film.until(() => state.shut >= 3);
  if (film.time - start < 60) await words.say("easy", { seconds: 2.2 });
  await handOver();
  await film.until(() => state.shut >= 14, 10);
  void words.say("faster", { seconds: 2 });
  state.learn = 0.25;
  await film.until(() => state.taps >= 30 && music.heat > 0.55, 14);
  void words.say("drum", { seconds: 3.2 });
  // For one round it belongs to the song, whatever the hand does.
  for (const house of early) if (!house.isOpen && !house.isMeant) open(house, { late: Math.random() * 1.6 });
  for (const house of early) if (people.filter((one) => one.house === house && one.is === "listens").length < 1) listen(house);
  music.floor = 0.75;
  await film.wait(8.5);
  // Nobody learns that fast. Now it can be done.
  state.learn = Infinity;
  music.floor = 0;
  if (film.idle > 2) film.idle = 99;
  const isDone = await film.until(() => lit().length === 0 && !people.some((one) => one.is === "carries"), 26);
  if (!isDone) for (const house of lit()) await film.wait(0.2), shut(house), (house.hit = 1), music.tap(house.row, house.at * 0.6);
  is.over = true;
}

async function one() {
  state.act = "one";
  state.childTo = 1;
  state.childBack = 0;
  music.hold(true);
  music.band(0);
  music.floor = 0;
  Object.assign(state, { songTo: 0.05, skyTo: 0, nightTo: 1 });
  for (const person of people) if (person.is !== "away") person.is = "leaves";
  lead({ child: 1 }, 0.35);
  music.near(0.1);
  music.loud(0.62, 0.6);
  await film.wait(1.2);
  film.touched();
  const near = go(window_(), 4.2);
  await film.wait(2.2);
  void words.say("one", { seconds: 4 });
  await near;
  film.touched();
  await film.until(() => state.isChildShut, 9.5);
  if (state.isChildShut) {
    state.act = "still";
    lead({}, 0.04);
    music.tap(0, 0, 0.9);
    state.childTo = 0;
    state.songTo = 0;
    await film.wait(1.6);
    await words.say("quiet", { seconds: 2.2 });
    await film.wait(0.6);
    // She has not stopped. Nobody passes her on, that is all.
    void go({ x: place.stage.x * 0.55, y: place.stage.y * 0.55, z: 17, focus: -6 }, 4.5);
    music.near(0, 0.6, 0.1);
    music.loud(1, 0.1);
    lead({ tune: 0.001 }, 0.01);
    music.voice("tune", 0.45, { seconds: 1.4 });
    state.nightTo = 0.92;
    void words.say("needs", { seconds: 5 });
    await film.wait(1.8);
    const house = early.filter(({ row }) => row === 3).sort((a, b) => b.x - a.x)[0];
    const runner = listen(house, 1);
    if (runner) {
      Object.assign(runner, { x: place.stage.x - 0.4, row: 3, size: 0.3 });
      await new Promise((done) => carry(runner, house, () => (strikeLight(house), done())));
    } else strikeLight(house);
    music.near(0.35, 0.3, 0.3);
    await film.wait(1.6);
  } else {
    state.act = "still";
    await words.say("spared", { seconds: 2.6 });
    void go({ x: 0, y: 0, z: 19, focus: -4 }, 3.4);
    await film.wait(1.4);
  }
}

async function turn() {
  // Nothing. Then a whole valley breathes in.
  state.act = "still";
  lead({}, 0.12);
  music.near(1, 0, 0.1);
  await film.wait(1.4);
  // Whoever only watched, or hit softly, gets a drum as well.
  for (const [slot, name] of [[0, "low"], [3, "mid"], [5, "high"], [6, "low"], [9, "mid"], [11, "slap"], [12, "low"], [14, "high"], [15, "mid"], [18, "low"], [20, "slap"], [21, "mid"], [23, "high"]]) music.remember(slot, name, 0.7, slot % 2 ? 0.3 : -0.3);
  music.band(0.75);
  music.floor = 0.5;
  music.loud(1, 0.01);
  music.wide(1, 0.01);
  const start = music.tutti();
  await film.until(() => music.now >= start - 0.02);
  state.act = "choir";
  Object.assign(state, { nightTo: 0, songTo: 1.1, skyTo: 1.3, childTo: 1 });
  state.night = Math.min(state.night, 0.5);
  sound.thump({ note: 38, loud: 0.55 });
  birds.fly(film.time);
  for (const house of early) open(house, { late: 0.05 + Math.hypot(house.x - place.stage.x, house.y - place.stage.y) * 0.05 });
  const wide = later.filter(({ row }) => row < EARLY);
  for (const house of wide) open(house, { late: Math.abs(house.x) * 0.09 });
  for (const house of early) listen(house);
  const from = { ...eye };
  const to = { x: place.stage.x * 0.72, y: place.eyeY, z: FAR, focus: 6 };
  const NOTE = 6 * EIGHTH;
  // With every note one more row of mountains stands up, and the camera has to step back for it.
  const steps = film.during(8.4 * NOTE, (_, t) => {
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
      if (one) Object.assign(one, { is: "strolls", row, x: (Math.random() - 0.5) * 22, face: Math.random() > 0.5 ? 1 : -1, full: 0.62 });
    }
    if (row === ROWS - 1) {
      // In front, near us, stand people like us.
      for (const [x, size, face_] of place.isTall ? [[-3.7, 2.1, -1], [-2.5, 1.35, 1], [3.7, 2.2, 1]] : [[-9.6, 2.5, -1], [-8.0, 1.5, 1], [7.6, 2.2, -1], [9.5, 2.5, 1]]) {
        const one = free();
        if (one) Object.assign(one, { is: "stands", tone: 0.42, row, x: x + to.x, face: face_, full: size, size: 0 });
      }
    }
  }
  await steps;
  await film.until(() => music.now >= start + TUTTI_SECONDS - 0.7);
  music.floor = 0.95;
  birds.fly(film.time);
  music.band(1);
  music.loud(1, 0.5);
  lead({ rest: 1, child: 0.8, tune: 1.15, neighbour: 0.6 }, 0.25);
  await film.wait(1.6);
  void words.say("relay", { seconds: 5 });
  void go({ z: FAR + 4, y: place.eyeY + 0.6 }, 16, (k) => k);
  await film.wait(8.2);
  void words.say("no", { seconds: 6 });
  await film.until(() => music.now >= start + TUTTI_SECONDS + ROUND - 0.3, 14);
}

async function leave() {
  words.hush();
  // The drum lets go, the many step back, and it is she and the child.
  music.floor = 0;
  music.hold(false);
  music.band(0.25);
  music.loud(0.6, 2);
  music.wide(0.6, 2);
  lead({ tune: 0.85, "alto oo": 1, "tenor oo": 1, "soprano oo": 0.8, "bass oh": 0.9, child: 1 }, 1.2);
  state.act = "leave";
  state.skyTo = 1.5;
  void film.wait(4).then(() => music.band(0));
  // Both stay in the picture up to the end: the one who sings and the one who listens.
  await go(both_(), 7.2);
  await film.wait(1.2);
  const star = () => {
    const at = child.star();
    const p = onScreen(at.x, at.y, at.z);
    return { x: p.x, y: p.y, size: p.unit * 0.17 };
  };
  void film.wait(4.4).then(() => lead({ tune: 0.55, child: 0.8, "alto oo": 0.6, "tenor oo": 0.6 }, 1.5));
  const start = music.themeAt + TUTTI_SECONDS + ROUND;
  void film.until(() => music.now >= start + ROUND - 0.55, 16).then(() => lead({}, 0.5));
  state.isStarOut = true;
  await words.end({ from: star });
}

const acts = { begin, fight, one, turn, leave };

async function play(from = "begin") {
  const names = Object.keys(acts);
  for (const name of names.slice(names.indexOf(from))) {
    film.act = name;
    await acts[name]();
  }
}

globalThis.film = film;
Object.assign(film, { renderer, words, state, music, early, town, people, press, onScreen, lit, eye, place, childAt: () => onScreen(place.child.x, place.child.y + PANE.y, 0), homeAt: home, singerBox });
film.start();
// Everything is drawn once under the dark, so that nothing stutters when it is needed.
state.rows = 0;
void play();
