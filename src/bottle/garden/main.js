// A closed bottle. How it looks follows from how long ago it was closed, where it rained and how it was turned.
import * as THREE from "three";
import { lens } from "./lens.js";
import { garden } from "./plants.js";
import { caustic, glass, room, snail, vessel } from "./room.js";
import { chance, clamp, ease, groundAt, lerpTo, mix, TAU, wallAt } from "./shape.js";
import { sound } from "./sound.js";
import { speak, words } from "./words.js";

const HOUR = 3600e3;
const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const line = document.querySelector("p");
const touch = document.querySelector("#glass");
const speaker = document.querySelector("#sound");

// ---------------------------------------------------------------- what is kept

const FIRST = 62; // the first minute, in which the garden lives through its first two months
const YOUNG = 60; // how old it is after that, in days of the garden
/** How old the garden is after so many hours. Much at first, and it never stops. */
const ageAfter = (hours) => YOUNG + 22 * Math.log1p(0.9 * Math.max(0, hours));

const START = [
  { kind: "fern", seed: 3, x: -0.34, z: -0.28, born: 1, big: 1.3 },
  { kind: "coin", seed: 8, x: 0.42, z: -0.2, born: 2 },
  { kind: "sorrel", seed: 21, x: -0.42, z: 0.5, born: 3 },
  { kind: "creeper", seed: 5, x: 0.72, z: 0.42, born: 4 },
  { kind: "creeper", seed: 14, x: -0.8, z: -0.34, born: 9 },
  { kind: "fern", seed: 12, x: 0.34, z: 0.52, born: 12, big: 0.62 },
  { kind: "mushroom", seed: 6, x: 0.02, z: 0.42, born: 40 },
  { kind: "mushroom", seed: 9, x: -0.62, z: 0.12, born: 47 },
  { kind: "sorrel", seed: 33, x: 0.05, z: -0.74, born: 16 },
];
const KINDS = ["sorrel", "fern", "coin", "mushroom", "creeper"];
const MOST = 8;

function recall() {
  try {
    const kept = JSON.parse(localStorage.getItem("garden"));
    if (!Number.isFinite(kept?.sealed) || !Number.isFinite(kept.seen) || !Array.isArray(kept.rained)) return;
    kept.rained = kept.rained.filter((one) => KINDS.includes(one.kind) && [one.seed, one.x, one.z, one.born].every(Number.isFinite) && Math.hypot(one.x, one.z) < 1).slice(0, MOST);
    return kept;
  } catch {
    return;
  }
}
const now = Date.now();
const kept = recall();
const state = kept ?? { sealed: now, seen: now, turn: -0.15, rained: [], snail: false };
const away = Math.max(0, now - state.seen);
const isBack = Boolean(kept);
const hadSnail = state.snail;
function keep() {
  state.seen = Date.now();
  state.turn = turn;
  try {
    localStorage.setItem("garden", JSON.stringify(state));
  } catch {
    // Without a storage it is a new garden next time.
  }
}

if (globalThis.ascent) globalThis.ascent.onLanguages((names) => (speak(names), label()));
else speak(navigator.languages);
await document.fonts.load("italic 40px Fraunces").catch(() => {});

// ---------------------------------------------------------------- the stage

const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector("canvas"), powerPreference: "high-performance" });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.autoClear = false;
const scene = new THREE.Scene();
const front = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(26, 1, 0.5, 40);
const lights = room(scene, renderer);
const { turning, tag } = vessel(scene, { word: words.sealed, date: new Intl.DateTimeFormat(document.documentElement.lang, { day: "numeric", month: "short", year: "numeric" }).format(state.sealed) });
const inner = new THREE.Group();
turning.add(inner);
const life = garden(inner);
const visitor = snail(inner);
const pane = glass(turning);
front.add(pane.front);
const gathered = caustic(scene);
tag.traverse((one) => one.layers.enable(1));
for (const light of [lights.sun, lights.sky, lights.back]) light.layers.enable(1);
const picture = lens(renderer);
// The mushrooms light the moss around them.
const foxfire = START.filter((one) => one.kind === "mushroom").map(({ x, z }) => {
  const light = new THREE.PointLight(new THREE.Color(0.12, 1, 0.72), 0, 1.3, 1.6);
  light.position.set(x, 0.86, z + 0.06);
  inner.add(light);
  return light;
});

const falling = Array.from({ length: 14 }, () => ({ y: -9, x: 0, z: 0, speed: 0, wait: 0 }));
const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.013, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.05, emissive: 0x99aa99, emissiveIntensity: 0.4 }), falling.length);
drops.frustumCulled = false;
inner.add(drops);

let sharp = Math.min(devicePixelRatio || 1, 1.6);
let isNarrow;
function resize() {
  renderer.setPixelRatio(sharp);
  renderer.setSize(innerWidth, innerHeight, false);
  picture.resize(Math.round(innerWidth * sharp), Math.round(innerHeight * sharp));
  camera.aspect = innerWidth / innerHeight;
  isNarrow = camera.aspect < 0.8;
}
addEventListener("resize", resize);
resize();

// ---------------------------------------------------------------- the hands

let turn = Number.isFinite(state.turn) ? state.turn : 0.35;
let spin = 0;
let tilt = 0.17;
let held;
let turned = 0;
const ray = new THREE.Raycaster();
const drips = pane.uniforms.drips.value;
let nextDrip = 0;

touch.onpointerdown = (event) => {
  if (held || event.button > 0) return;
  sound.wake();
  touch.setPointerCapture(event.pointerId);
  held = { id: event.pointerId, x: event.clientX, y: event.clientY, far: 0, at: performance.now() };
};
touch.onpointermove = (event) => {
  if (held?.id !== event.pointerId) return;
  const [dx, dy] = [event.clientX - held.x, event.clientY - held.y];
  held.far += Math.hypot(dx, dy);
  if (held.far < 6) return;
  Object.assign(held, { x: event.clientX, y: event.clientY });
  const step = (dx / Math.min(innerWidth, innerHeight)) * 3.6;
  turn += step;
  turned += Math.abs(step);
  spin = mix(spin, step * 60, 0.4);
  tilt = clamp(tilt + (dy / innerHeight) * 0.9, 0.02, 0.62);
};
touch.onpointercancel = () => (held = undefined);
touch.onpointerup = (event) => {
  if (held?.id !== event.pointerId) return;
  sound.wake();
  if (held.far < 6) rainAt(event.clientX, event.clientY);
  held = undefined;
  keep();
};
touch.onclick = (event) => event.detail === 0 && (sound.wake(), rainAt(innerWidth * (0.42 + Math.random() * 0.16), innerHeight * 0.45));
touch.onkeydown = (event) => {
  const [side, up] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[event.key] ?? [0, 0];
  if (!side && !up) return;
  event.preventDefault();
  sound.wake();
  spin = clamp(spin + side * 1.1, -4, 4);
  turned += 0.2 * Math.abs(side);
  tilt = clamp(tilt + up * 0.07, 0.02, 0.62);
};

/** Shakes the water from the glass. Some of it runs down, some falls, and where it falls something comes up. */
function rainAt(px, py) {
  ray.setFromCamera(new THREE.Vector2((px / innerWidth) * 2 - 1, 1 - (py / innerHeight) * 2), camera);
  const [hit] = ray.intersectObject(pane.front);
  if (!hit) return;
  const at = turning.worldToLocal(hit.point.clone());
  sound.ting(clamp((px / innerWidth) * 2 - 1, -0.8, 0.8), clamp(day / 160));
  for (let i = 0; i < 2; i++) {
    const top = clamp(at.y + 0.12 - i * 0.2, 0.7, 2.2);
    drips[nextDrip++ % drips.length].set(Math.atan2(at.z, at.x) + (i - 0.5) * 0.24, top, top, 1);
  }
  // The place on the ground behind the finger, or below it when the finger is higher up.
  const { origin, direction } = ray.ray;
  const reach = (0.56 - origin.y) / direction.y;
  const down = origin.clone().addScaledVector(direction, reach);
  if (reach < 0 || Math.hypot(down.x, down.z) > 0.92) down.set(hit.point.x * 0.8, 0.5, (Math.random() - 0.2) * 0.9);
  const spot = turning.worldToLocal(down);
  const wall = wallAt(0.55) - 0.12;
  const r = Math.hypot(spot.x, spot.z);
  if (r > wall) spot.multiplyScalar(wall / r);
  falling.forEach((one, i) => Object.assign(one, { x: spot.x + (Math.random() - 0.5) * 0.26, z: spot.z + (Math.random() - 0.5) * 0.26, y: 1.5 + Math.random() * 0.5, speed: 0, wait: 0.1 + i * 0.06 + Math.random() * 0.05 }));
  if (state.rained.length < MOST) {
    const seed = 40 + state.rained.length * 7;
    let kind = KINDS[state.rained.length % KINDS.length];
    if (kind === "creeper" && r > 0.01) spot.multiplyScalar(wall / Math.hypot(spot.x, spot.z));
    // It is up within seconds, so that the hand sees what it did, and then grows as slowly as everything else.
    state.rained.push({ kind, seed, x: spot.x, z: spot.z, born: day, big: 0.42 + chance(seed)() * 0.2 });
    hurry.push({ plant: state.rained.at(-1), left: 11 });
    tell("sprout", 5);
    until = Math.min(until, time + 5);
  }
  keep();
}
const hurry = [];

// ---------------------------------------------------------------- the words

let saying;
let until = 0;
const told = new Set();
function tell(name, seconds = 6, text) {
  if (told.has(name)) return;
  told.add(name);
  saying = { name, text };
  until = time + seconds;
  line.textContent = text ?? words[name];
  line.classList.add("shown");
}
let isLoud = true;
speaker.onclick = () => {
  sound.wake();
  isLoud = sound.toggle();
  label();
};
function label() {
  speaker.textContent = isLoud ? words.soundOff : words.soundOn;
  touch.setAttribute("aria-label", words.glass);
  if (saying && !saying.text) line.textContent = words[saying.name];
}
label();
const span = (ms) => {
  const hours = ms / HOUR;
  if (hours < 1) return words.minutes(Math.max(1, Math.round(hours * 60)));
  return hours < 24 ? words.hours(Math.round(hours)) : words.days(Math.round(hours / 24));
};

// ---------------------------------------------------------------- the time

let time = 0;
let day = 0;
let hour = 7.4;
let night = 0;
const lean = new THREE.Vector3(-0.3, 0, -0.3);
const toSun = new THREE.Vector3();
const colour = new THREE.Color();
let shownDay = -9;
let bloom = 0;
let lastLeaf = 0;
let isFinished = false;
const clockHour = () => {
  const d = new Date();
  return d.getHours() + d.getMinutes() / 60;
};
const LAPSE = isCalm ? 4 : 9; // how long the time that was missed takes to pass
const isLong = isBack && away > 45e3;
const ageThen = ageAfter((state.seen - state.sealed) / HOUR);

/** The hour in the window and the age of the garden, for the seconds since somebody came. */
function tellTime() {
  const real = ageAfter((Date.now() - state.sealed) / HOUR);
  if (!isBack) {
    const t = clamp(time / FIRST);
    day = time < FIRST ? 5 + (YOUNG - 5) * (1 - (1 - t) ** 1.5) : real;
    hour = time < FIRST ? 7.4 + 12.4 * t : 19.8 + clamp((time - FIRST) / 14) * 2.2;
    const late = time - FIRST - 34;
    if (late > 0) hour = 22 + ((clockHour() + 2) % 24) * ease(late / 12);
    return;
  }
  const t = isLong ? clamp((time - 1.4) / LAPSE) : 1;
  day = mix(ageThen, real, ease(t));
  const days = isCalm ? 0 : Math.min(3, Math.round((away / HOUR / 24) * 1.2));
  hour = clockHour() - (1 - ease(t)) * (24 * days + Math.min(5, away / HOUR));
  if (t === 1 && time < 60) {
    state.snail ||= away > 12 * HOUR;
  }
}

function sunlight(dt) {
  const h = ((hour % 24) + 24) % 24;
  // The sun goes behind the window from left to right, and the moon after it.
  const up = Math.sin(((h - 6) / 14) * Math.PI);
  const isDay = h > 6 && h < 20;
  night = 1 - ease((isDay ? up : 0) / 0.3);
  const t = isDay ? (h - 6) / 14 : ((h + 4) % 24) / 10;
  toSun.set(mix(-0.85, 0.75, t), 0.36 + 0.55 * Math.max(0, Math.sin(t * Math.PI)), -0.72).normalize();
  const low = 1 - ease(Math.max(0, up) / 0.75);
  colour.setRGB(1, mix(0.9, 0.62, low), mix(0.7, 0.28, low)).lerp(new THREE.Color(0.42, 0.62, 1), night);
  lights.sun.color.copy(colour);
  const cloud = isCalm ? 1 : 0.92 + 0.08 * Math.sin(time * 0.7);
  lights.sun.intensity = mix(6.4, 0.62, night) * cloud * (1 - 0.75 * ease(1 - Math.abs(night - 0.5) * 2));
  lights.sun.position.copy(toSun).multiplyScalar(7).add(lights.sun.target.position);
  lights.sky.color.setRGB(mix(0.95, 0.12, night), mix(1, 0.2, night), mix(0.86, 0.36, night));
  lights.sky.groundColor.setRGB(mix(0.6, 0.02, night), mix(0.5, 0.05, night), mix(0.34, 0.07, night));
  lights.sky.intensity = mix(0.85, 0.42, night);
  lights.back.color.setRGB(mix(1, 0.25, night), mix(0.95, 0.4, night), mix(0.82, 0.62, night));
  lights.back.intensity = mix(0.8, 0.2, night);
  for (const one of [lights.behind.night, pane.uniforms.night, gathered.night, picture.last.night]) one.value = night;
  for (const one of foxfire) one.intensity = night * clamp((day - 42) / 10) * 0.17;
  gathered.sun.value.copy(toSun);
  pane.uniforms.sun.value.copy(toSun);
  sound.night(night);

  // The plants turn after the light, slowly enough to be seen doing it.
  const local = toSun.clone().setY(0).normalize().multiplyScalar(0.62).applyAxisAngle(new THREE.Vector3(0, 1, 0), -turn);
  lean.lerp(local, lerpTo(dt, isLong && time < LAPSE ? 0.8 : 3.4));
}

let last = performance.now();
let slow = 0;
let skipped = 0;
let isRushed = false;
let pace = 0;
let isStill = false;
let saved = 0;
function step(dt) {
  time += dt;
  if (!held) {
    turn += spin * dt;
    spin *= Math.exp(-dt / 0.55);
  } else spin *= Math.exp(-dt / 0.12);
  tellTime();
  sunlight(dt);
  turning.rotation.y = turn;
  pane.front.rotation.y = turn;

  for (const one of hurry) {
    one.plant.born -= Math.min(dt * 2.4, one.left);
    one.left -= dt * 2.4;
  }
  while (hurry[0]?.left <= 0) hurry.shift();

  // Flowers open while nobody is here. Whoever comes back finds them open, and stays long enough to see them close.
  const goal = isBack && away > 0.3 * HOUR && time < 75 ? 1 : night > 0.5 ? 0.08 : 0.34;
  bloom += (goal - bloom) * lerpTo(dt, isLong && time < LAPSE ? 1.6 : 7);

  drips.forEach((one) => {
    if (one.w <= 0) return;
    if (one.y > 0.55) one.y -= dt * (0.32 + 0.24 * Math.sin(one.y * 17 + one.x * 5) ** 2);
    else one.w -= dt * 0.09;
  });
  const m = new THREE.Matrix4();
  falling.forEach((one, i) => {
    one.wait -= dt;
    if (one.y > 0 && one.wait < 0) {
      one.speed += dt * 5.5;
      one.y -= one.speed * dt;
      if (one.y < groundAt(one.x, one.z)) {
        one.y = -9;
        if (i % 2 === 0) sound.drop(Math.random() - 0.5);
      }
    }
    drops.setMatrixAt(i, m.makeTranslation(one.x, one.wait < 0 ? one.y : -9, one.z));
  });
  drops.instanceMatrix.needsUpdate = true;

  visitor.group.visible = state.snail;
  if (state.snail) {
    const way = time * (isCalm ? 0 : 0.011) + 0.3;
    const [x, z] = [0.2 + Math.cos(way) * 0.36, 0.42 + Math.sin(way) * 0.3];
    visitor.group.position.set(x, groundAt(x, z) + 0.045, z);
    visitor.group.rotation.set(0, -way - Math.PI / 2, 0);
    visitor.horns.forEach((one, i) => (one.rotation.z = -0.5 + (isCalm ? 0 : Math.sin(time * 1.1 + i * 2) * 0.16)));
  }

  const isFast = Math.abs(day - shownDay) > 0.02 || hurry.length > 0 || Math.abs(spin) > 0.01 || held || time < FIRST;
  if (!isRushed && (isFast || ++skipped > 2)) {
    skipped = 0;
    shownDay = day;
    const sun = toSun.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), -turn);
    life.draw({ plants: [...START, ...state.rained], day, lean, sun, wind: isCalm ? 0 : time * 0.8, bloom, night, wet: 0.4 });
  }
  if ((time < FIRST || (isLong && time < LAPSE)) && day - lastLeaf > 3.1) {
    lastLeaf = day;
    sound.leaf(clamp((day - 5) / 120 + Math.random() * 0.25));
  }

  // The words, one after the other and most of the time none
  if (!isBack) {
    if (time > 4 && turned < 0.6) tell("turn", 40);
    if (saying?.name === "turn" && turned > 0.9) until = Math.min(until, time);
    if (time > 24 && time > until + 1.5 && state.rained.length === 0) tell("tap", 22);
    if (time > FIRST + 7) {
      if (!told.has("on")) sound.chord([50, 57, 62, 66, 69]);
      tell("on", 9);
    }
    if (time > FIRST + 24 && !isFinished) {
      isFinished = true;
      globalThis.ascent?.finished().catch(console.warn);
    }
  } else if (isLong) {
    if (time > 0.6) tell("away", LAPSE + 1, words.away(span(away)));
    if (time > LAPSE + 4 && away > 0.3 * HOUR) tell(state.snail && !hadSnail ? "snail" : "bloom", 7);
    if (time > LAPSE + 20 && !isFinished) {
      isFinished = true;
      globalThis.ascent?.finished().catch(console.warn);
    }
  }
  if (saying && time > until) {
    line.classList.remove("shown");
    saying = undefined;
  }
  // Somebody who does nothing sees the bottle turn by itself.
  if (!isBack && turned < 0.2 && time > 9 && time < 24 && !held) turn += Math.sin(((time - 9) / 15) * TAU) * dt * 0.42;

  if (time - saved > 10) {
    saved = time;
    keep();
  }
}

function draw() {
  const far = Math.max(3.62 / (2 * Math.tan((camera.fov * Math.PI) / 360)), 2.62 / (2 * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect));
  const sway = isCalm ? 0 : Math.sin(time * 0.23) * 0.018;
  const y = 1.45;
  camera.position.set(Math.sin(sway) * far, y + Math.sin(tilt) * far, Math.cos(sway) * Math.cos(tilt) * far);
  camera.lookAt(0, y, 0);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  pane.uniforms.time.value = gathered.time.value = isCalm ? 0 : time;
  picture.last.time.value = isCalm ? 0 : time;
  picture.last.light.value = mix(0.95, 1.5, night);
  picture.last.dim.value = 1 - ease(time / 1.2);
  picture.draw({ scene, camera, glass: front, uniforms: pane.uniforms, tag });
}

let before = last;
function frame(at) {
  if (isStill) return;
  const dt = Math.min(0.1, (at - last) / 1000);
  last = at;
  pace = mix(pace || dt, dt, 0.05);
  // A slow phone gets fewer pixels before it gets fewer pictures.
  const took = Math.min(0.6, (at - before) / 1000);
  before = at;
  slow = took > 0.03 ? slow + took : Math.max(0, slow - took * 2);
  if (slow > 1.6 && sharp > 0.8) {
    sharp *= 0.8;
    slow = 0;
    resize();
  }
  step(dt);
  draw();
  requestAnimationFrame(frame);
}
addEventListener("pagehide", keep);
document.addEventListener("visibilitychange", () => document.hidden && keep());
keep();
requestAnimationFrame(frame);

/** For the tour: lets time run without waiting for it. */
globalThis.bottle = {
  run(seconds) {
    isRushed = true;
    for (let t = 0; t < seconds; t += 1 / 20) step(1 / 20);
    isRushed = false;
  },
  look: () => ({ day, night, hour, time, turn, lean: lean.toArray(), bloom, plants: START.length + state.rained.length, snail: state.snail, pictures: Math.round(1 / pace), leaves: life.piles.pinna.mesh.count + life.piles.heart.mesh.count + life.piles.disc.mesh.count, sharp }),
  /** Stops for a sharp picture, and goes on without a number. */
  still(value, towards = turn) {
    isStill = Boolean(value);
    if (value) sharp = value;
    turn = towards;
    spin = 0;
    for (let i = 0; i < 90 && value; i++) step(1 / 30);
    resize();
    draw();
    if (!value) requestAnimationFrame(frame);
  },
};
