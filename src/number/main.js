import { schnorr, secp256k1 } from "@noble/curves/secp256k1.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, concatBytes } from "@noble/hashes/utils.js";
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { opening, skip } from "../../shared/together/star.js";
import { createWords } from "../../shared/together/words.js";
import * as body from "./body.js";
import { sands } from "./crystals.js";
import { HOW_MANY, WIDE, number, place } from "./digits.js";
import { ground } from "./ground.js";
import { music, sound } from "./music.js";
import { photograph, sow } from "./space.js";
import { fit, renderer, world } from "./stage.js";
import { spoken } from "./words.js";
import { COUNT, GRAIN, draw, eye, heap, now, sand, stirred, toHeap, toScreen } from "./worlds.js";

const button = document.querySelector("#hand");
const film = createFilm({ step, draw: (dt) => isReady && draw(dt, film), resize: fit });
let isReady = false;
let act = "open";
const names = { stir: "handStir", seek: "handSeek", fall: "handPull", number: "handPull" };
let named = {};
const label = () => button.setAttribute("aria-label", named[names[act] ?? "handRest"] ?? "");
const words = createWords(film, sound, spoken, (_, lines) => ((named = lines), label()));
const enter = (next) => {
  act = next;
  label();
};

// ---- the heap as it lies there, and the last grains, which are still in the star
const LATE = 620;
const settled = new Int16Array(await (await fetch("heap.bin")).arrayBuffer());
for (let i = 0; i < COUNT; i++) heap.lay(i, settled[i * 3] / 512, settled[i * 3 + 1] / 512, settled[i * 3 + 2] / 512);
heap.step(1 / 60);
heap.openUp([...Array(COUNT).keys()]);
function show(list = heap.changed) {
  for (const i of list) {
    const hidden = heap.isIn[i] ? 0 : -9999;
    for (let k = 0; k < 3; k++) sand.at[i * 3 + k] = heap.at[i * 3 + k];
    sand.at[i * 3 + 1] += hidden;
    for (let k = 0; k < 4; k++) sand.turn[i * 4 + k] = heap.turn[i * 4 + k];
    sand.about[i * 4] = heap.size[i];
    sand.about[i * 4 + 2] = heap.open[i];
  }
  if (list.length) {
    stirred();
  }
}
const all = [...Array(COUNT).keys()];

// ---- the hand
const pointer = { x: 0, y: 0, isDown: false, isHere: false, fast: 0, moved: 0 };
const finger = { x: 0, z: 0, isOn: false, long: 0 };
let push = 0; // how hard the fall is pulled
let pulled = 0; // how far the number is pulled, in places
let tapped; // a place that was tapped
const pool = { bytes: sha256(crypto.getRandomValues(new Uint8Array(32))), count: 0 };
/** Every movement of the hand goes into the chance. */
function stirIn(...values) {
  pool.bytes = sha256(concatBytes(pool.bytes, new Uint8Array(new Float64Array([...values, performance.now()]).buffer)));
  pool.count++;
}
button.addEventListener("pointerdown", (event) => {
  button.setPointerCapture?.(event.pointerId);
  Object.assign(pointer, { x: event.clientX, y: event.clientY, isDown: true, isHere: true });
  stirIn(event.clientX, event.clientY);
  tapped = { x: event.clientX, y: event.clientY };
});
const fingers = new Map();
button.addEventListener("pointermove", (event) => {
  const [dx, dy] = [event.clientX - pointer.x, event.clientY - pointer.y];
  if (event.pointerType !== "mouse" || act === "stir") pointer.isHere = true;
  stirIn(event.clientX, event.clientY, event.pressure);
  if (pointer.isDown) {
    if (act === "number") pulled -= dx / unit();
    if (act === "fall") push += (Math.hypot(dx, dy) / Math.min(innerWidth, innerHeight)) * 5;
  }
  pointer.x = event.clientX;
  pointer.y = event.clientY;
});
for (const kind of ["pointerup", "pointercancel"]) button.addEventListener(kind, (event) => {
  pointer.isDown = false;
  if (event.pointerType !== "mouse") pointer.isHere = false;
});
button.addEventListener("wheel", (event) => {
  if (act === "number") pulled += (event.deltaX + event.deltaY) * 0.006;
  if (act === "fall") push += Math.abs(event.deltaY) * 0.004;
}, { passive: true });
const keys = new Set();
addEventListener("keydown", (event) => {
  if (event.target !== button && event.target !== document.body) return;
  if (!/^(Arrow|Enter$| $)/.test(event.key)) return;
  event.preventDefault();
  keys.add(event.key);
  stirIn(event.key.charCodeAt(0), film.time);
  if (event.key === "Enter" && act === "seek") tapped = toScreen(new THREE.Vector3(finger.x, heap.top(finger.x, finger.z).y, finger.z));
});
addEventListener("keyup", (event) => keys.delete(event.key));
addEventListener("blur", () => keys.clear());
const held = (name) => (keys.has(name) ? 1 : 0);

// ---- what the film itself does when nobody does anything
let ghost = 0; // since when the film moves the hand itself
const mine = { grain: -1, key: undefined, first: "" };
const lamp = { grain: -1, light: 0, at: new THREE.Vector3() };
const sun = { value: 0, wanted: 0 };
let flowing = 0;
const pour = new THREE.Vector3(0, 19, 0);

function stirHand(dt) {
  const isStirring = act === "stir";
  let [x, z, isOn] = [finger.x, finger.z, false];
  const [kx, kz] = [held("ArrowRight") - held("ArrowLeft"), held("ArrowDown") - held("ArrowUp")];
  if (kx || kz) {
    x += kx * dt * 26; z += kz * dt * 26;
    isOn = true;
    film.touched();
  } else if (pointer.isHere && (isStirring || pointer.isDown)) {
    const at = toHeap(pointer.x, pointer.y);
    if (at) (x = at.x), (z = at.z), (isOn = true);
  } else if (isStirring && film.idle > 9.5) {
    // The film stirs by itself, as somebody would: round and through the middle.
    ghost += dt;
    const t = ghost * 1.15;
    x = Math.sin(t * 1.7) * 9.5 + Math.sin(t * 0.63) * 2; z = Math.sin(t * 2.6 + 0.8) * 6.5;
    isOn = true;
    stirIn(x, z);
  }
  const far = Math.hypot(x, z);
  if (far > 21) (x *= 21 / far), (z *= 21 / far);
  const [dx, dz] = [x - finger.x, z - finger.z], way = Math.hypot(dx, dz);
  const most = 70 * dt, k = finger.isOn && way > most ? most / way : 1;
  finger.x += dx * k; finger.z += dz * k;
  const moved = finger.isOn ? way * k : 0;
  finger.isOn = isOn;
  if (isStirring && isOn) {
    finger.long += moved;
    const top = heap.top(finger.x, finger.z, 1.6).y;
    finger.y = follow(finger.y ?? top, top, dt, 9);
    Object.assign(heap.hand, { x: finger.x, y: finger.y + 0.35, z: finger.z, r: moved > 0.004 ? 2.7 : 0 });
    // What the hand touches keeps a glimmer.
    if (moved > 0.02) for (const i of heap.changed) {
      if (Math.hypot(heap.at[i * 3] - finger.x, heap.at[i * 3 + 1] - finger.y, heap.at[i * 3 + 2] - finger.z) < 4 && Math.random() < dt * 5 && warm[i] < 0.4) {
        warm[i] = 0.55 + 0.45 * Math.random();
        if (Math.random() < 0.35) music.spark(Math.random(), 0.07, finger.x / 24);
      }
    }
  } else heap.hand.r = 0;
}
const warm = new Float32Array(COUNT); // how much every grain should glow

// ---- the fall
const stops = [
  { q: 1.72, say: "beach", chord: "open", open: 900 },
  { q: 7.24, say: "earth", chord: "warm", open: 1100 },
  { q: 12.98, say: "galaxy", chord: "lift", open: 1500 },
  { q: 14.02, say: "field", chord: "hope", open: 2100 },
  { q: 18.45, say: "universes", chord: "home", open: 2600 },
];
let stop = 0, rests = 0, strings = 0;
const cruise = (q) => (q < 0 ? 0.62 : q < 1.5 ? 0.85 : q < 6.2 ? 1.3 : q < 8.3 ? 0.72 : q < 9 ? 0.5 : q < 9.3 ? 1 : q < 10.8 ? 0.62 : q < 12.4 ? 1.7 : q < 14.4 ? 0.75 : q < 15.9 ? 1.15 : q < 17.9 ? 0.5 : 0.7);
function fall(dt) {
  const isPulled = held(" ") || held("ArrowDown") || held("ArrowUp") || held("ArrowRight") || held("ArrowLeft") || held("Enter");
  if (isPulled) (push += dt * 2.2), film.touched();
  push = Math.min(2.6, push) * Math.exp(-dt * 1.5);
  const here = stops[stop];
  if (!here) return;
  const left = here.q - now.q;
  let wanted = Math.min(cruise(now.q) * (1 + push * 0.9), Math.max(0, left) * 1.7 + 0.03);
  if (left < 0.12 && !here.isSaid) {
    here.isSaid = true;
    rests = 0;
    void words.say(here.say, { seconds: 3.4 });
    sound.mood(here.chord, { loud: 0.62, open: here.open, seconds: 1.4 });
    sound.thump({ note: 33 + stop * 2, loud: 0.5, seconds: 2.2 });
  }
  if (here.isSaid) {
    rests += dt;
    wanted = 0.035;
    if (rests > (stop === 1 ? 5 : push > 0.7 ? 1.7 : 4.1) && stop < stops.length - 1) stop++, words.hush();
  }
  now.speed = follow(now.speed, wanted, dt, here.isSaid ? 2.4 : 1.8);
  move(dt);
}
function move(dt) {
  const before = Math.floor(now.q * 3);
  now.q += now.speed * dt;
  const after = Math.floor(now.q * 3);
  if (after !== before && Math.abs(now.speed) > 0.12) music.step(strings++, now.speed);
}

const unit = () => {
  // How many pixels lie between two figures of the number.
  const { half } = eye();
  return (innerWidth / 2 / half) * WIDE;
};
let ticked = 0;
let passed = 0;

function step(dt, time) {
  world.time.value = time;
  passed = dt;
  if (!isReady) return;
  sun.value = follow(sun.value, sun.wanted, dt, 1.6);
  now.key = sun.value;
  // The Earth is blue until somebody says what would happen if it were sand.
  now.dry = Math.max(smooth((now.q - 7.45) / 0.4), act === "fall" && stops[1].isSaid ? smooth((stop === 1 ? rests - 1.5 : 9) / 2.6) : 0);
  pointer.fast *= Math.exp(-dt * 4);
  // The eye breathes a little.
  const isClose = act !== "fall" && act !== "home" && act !== "in";
  const wantX = pointer.isHere && isClose && !isCalm ? (pointer.x / innerWidth - 0.5) * 5 : 0;
  now.turn = follow(now.turn, wantX + (isCalm ? 0 : Math.sin(time * 0.13) * 1.6), dt, 1.2);
  now.tip = follow(now.tip, isCalm ? 0 : Math.sin(time * 0.17 + 1) * 0.7, dt, 1.2);

  if (act === "stir" || act === "seek") stirHand(dt);
  else heap.hand.r = 0;
  if (now.q < 0.5 && act !== "in" && act !== "home") {
    heap.step(Math.min(dt, 1 / 40));
    if (heap.moving) show();
    music.sand(heap.knocks, heap.energy, dt, finger.x / 30);
    for (let i = 0; i < COUNT; i++) {
      const g = sand.glow[i], to = i === mine.grain ? warm[i] : warm[i];
      if (Math.abs(g - to) > 0.002) sand.glow[i] = follow(g, to, dt, to > g ? 14 : 5);
      if (act === "stir" && warm[i] > 0) warm[i] = Math.max(0, warm[i] - dt * 0.05);
    }
  }
  if (flowing > 0) {
    // The star runs out as sand.
    for (let k = 0; k < Math.ceil(LATE * dt / 1.5) && flowing > 0; k++) {
      const i = COUNT - flowing--;
      const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * 2.2;
      heap.put(i, pour.x + Math.cos(a) * r, pour.y + (Math.random() - 0.5) * 3, pour.z + Math.sin(a) * r, Math.cos(a) * r * 2.4, 3 - Math.random() * 14, Math.sin(a) * r * 2.4);
      warm[i] = 0;
      sand.glow[i] = 1;
    }
  }
  if (lamp.grain >= 0) lamp.at.set(heap.at[lamp.grain * 3], heap.at[lamp.grain * 3 + 1] + 0.3, heap.at[lamp.grain * 3 + 2]);
  sands.flame.value.set(lamp.at.x, lamp.at.y, lamp.at.z, lamp.light);
  if (act === "fall") fall(dt);
  if (act === "number") {
    if (film.idle > 2.2) pulled += dt * 9.5;
    const arrow = held("ArrowRight") - held("ArrowLeft") + held(" ") + held("Enter");
    if (arrow) (pulled += arrow * dt * 12), film.touched();
    pulled = clamp(pulled, -0.4, HOW_MANY.length + 2.5);
    number.at = follow(number.at, pulled, dt, 7);
    const here = Math.round(number.at);
    if (here !== ticked && here >= 0 && here < HOW_MANY.length) {
      sound.note("grain", 50 + Number(HOW_MANY[here]) * 2 + 12, { loud: 0.15, wet: 0.7, pan: 0.1 });
      sound.note("wood", 50 + Number(HOW_MANY[here]) * 2, { loud: 0.05, wet: 0.5 });
    }
    ticked = here;
  }
  if (number.isShown) {
    if (act !== "number") number.fallen += dt;
    if (number.fallen > 2.6) number.isShown = false;
    else place(eye(), time);
  }
  music.fall(isCalm ? 0 : now.speed, now.q);
  if (film.still) Object.assign(now, film.still);
}

// ---- the film
/** The number: real chance, and everything the hand did. */
function drawKey() {
  do mine.key = sha256(concatBytes(pool.bytes, crypto.getRandomValues(new Uint8Array(32))));
  while (!secp256k1.utils.isValidSecretKey(mine.key));
  mine.first = bytesToHex(mine.key).slice(0, 4);
  mine.person = bytesToHex(schnorr.getPublicKey(mine.key)); // it really opens something
  for (const language of Object.values(spoken)) language.truth_[0] = language.drawn(mine.first);
}
const nearest = () => {
  // A grain on top, near the middle and turned to us.
  let [best, most] = [-1, -1e9];
  const v = new THREE.Vector3();
  for (let i = 0; i < COUNT; i++) {
    if (!heap.isIn[i]) continue;
    v.fromArray(heap.at, i * 3);
    if (Math.hypot(v.x, v.z) > 11 || v.y < 2.5) continue;
    const isTop = heap.top(v.x, v.z, 0.5).grain === i ? 0 : -8;
    // Which one it is comes from the key itself.
    const luck = ((mine.key[i % 32] * 7 + i * 13) % 97) / 97;
    const score = isTop + heap.open[i] * 4 + luck * 3 + v.z * 0.12 - Math.abs(v.x) * 0.1;
    if (score > most) (most = score), (best = i);
  }
  return best;
};
async function travel(to, seconds, bend = smoother) {
  const from = now.q;
  let last = from;
  await film.during(seconds, (k) => {
    now.q = mix(from, to, bend(k));
    now.speed = 0;
    last = now.q;
  });
}
async function look(aim, seconds) {
  const from = now.aim.clone();
  await film.during(seconds, (k) => now.aim.lerpVectors(from, aim, smoother(k)));
}
/** For those who asked for less movement: dark, there, light. */
async function blink(to) {
  const { light } = (await import("./stage.js")).look;
  await film.during(0.5, (k) => (light.value = 1 - smooth(k)));
  now.q = to;
  now.speed = 0;
  await film.during(0.7, (k) => (light.value = smooth(k)));
}

const acts = {
  async open() {
    for (let i = COUNT - LATE; i < COUNT; i++) heap.isIn[i] = 0;
    show(all);
    now.q = -1.27; now.palm = 0; now.aim.set(0, 3.4, 0);
    sun.value = 0; sun.wanted = 0.16;
    sound.mood("alone", { loud: 0.35, open: 380 });
    lamp.at.copy(pour);
    void film.during(3.4, (k) => (lamp.light = 34 * smooth((k - 0.45) / 0.5)));
    await opening(film, { to: () => ({ ...toScreen(pour), size: 46 }), hold: 0.7, seconds: 1.5 });
    flowing = LATE;
    sun.wanted = 1;
    sound.air({ from: 6000, to: 2600, seconds: 1.8, loud: 0.12 });
    [62, 69, 74, 78].forEach((note, i) => sound.note("glass", note, { late: i * 0.09, loud: 0.12, wet: 0.9 }));
    await film.during(2.4, (k) => (lamp.light = 34 * (1 - smooth(k / 0.75))));
    lamp.light = 0;
  },
  async stir() {
    enter("stir");
    film.touched();
    finger.long = 0;
    sound.mood("night", { loud: 0.4, open: 520, seconds: 4 });
    await film.until(() => finger.long > 14, 1.6);
    void words.say("stir", { seconds: 4.4 });
    const start = film.time;
    await film.until(() => finger.long > 150 || (film.time - start > 13 && finger.long > 60), 40);
    enter("choose");
    words.hush();
    drawKey();
    await film.until(() => heap.moving < 40, 1.2);
    mine.grain = nearest();
    // All that glowed goes out, half of it at a time, and one stays.
    let lit = all.filter((i) => warm[i] > 0.03 && i !== mine.grain);
    for (let extra = 0; lit.length < 220 && extra < 4000; extra++) { const i = Math.floor(Math.random() * COUNT); if (heap.open[i] > 0.6 && i !== mine.grain && !lit.includes(i)) lit.push(i); }
    for (const i of [...lit, mine.grain]) warm[i] = 1;
    sun.wanted = 0.22;
    sound.mood("tense", { loud: 0.45, open: 700, seconds: 1 });
    music.spark(0, 0.2);
    await film.wait(0.7);
    for (let round = 1; lit.length; round++) {
      const keep = lit.filter(() => Math.random() < 0.5);
      for (const i of lit) if (!keep.includes(i)) warm[i] = 0;
      lit = lit.length > 3 ? keep : [];
      if (!lit.length) for (const i of all) if (i !== mine.grain) warm[i] = 0;
      music.spark(round / 8, 0.2, (round % 2 ? 1 : -1) * 0.3);
      await film.wait(0.27 + round * 0.02);
    }
    lamp.grain = mine.grain;
    warm[mine.grain] = 0.62;
    const [x, y, z] = [0, 1, 2].map((k) => heap.at[mine.grain * 3 + k]);
    sound.mood("warm", { loud: 0.55, open: 1000, seconds: 1.6 });
    sound.note("bowl", 50, { loud: 0.22, wet: 1 });
    void film.during(1.6, (k) => (lamp.light = 2.6 * smooth(k)));
    void look(new THREE.Vector3(x, y, z), 3);
    void words.say("mine", { seconds: 3.6 });
    await travel(-2.02, 3.4);
    await film.wait(2.2);
  },
  async seek() {
    // It goes out, and nobody could say which one it was.
    void film.during(1.4, (k) => (lamp.light = 2.6 * (1 - smooth(k))));
    warm[mine.grain] = 0;
    sun.wanted = 1;
    sound.mood("dark", { loud: 0.5, open: 520, seconds: 2 });
    void look(new THREE.Vector3(0, 3, 0), 2.6);
    await travel(-1.37, 2.4);
    lamp.grain = -1;
    enter("seek");
    film.touched();
    tapped = undefined;
    void words.say("same", { seconds: 5 });
    let tries = 0, since = 0;
    while (tries < 4) {
      const isHand = await film.until(() => tapped || (film.idle > 7 && film.time > since), 30);
      let at = tapped && toHeap(tapped.x, tapped.y);
      tapped = undefined;
      if (!isHand && !at) continue;
      if (!at) at = { x: Math.sin(tries * 2.4 + 1) * 7, z: 3 + Math.cos(tries * 1.7) * 4 };
      const { grain } = heap.top(at.x, at.z, 1.5);
      since = film.time + 1.3;
      if (grain < 0) continue;
      tries++;
      // A second number, drawn just as honestly, and compared.
      const other = crypto.getRandomValues(new Uint8Array(32));
      if (other.every((byte, i) => byte === mine.key[i])) throw new Error("This will not happen");
      void refuse(grain, tries);
    }
    await film.wait(1.3);
    enter("rest");
    await words.say("more", { seconds: 2.6 });
  },
  async number() {
    await number.prepare();
    now.sharp = 1;
    Object.assign(number, { at: -2.2, fallen: 0, isShown: true });
    pulled = isCalm ? 0 : -0.4;
    sun.wanted = 1;
    sound.mood("night", { loud: 0.5, open: 900, seconds: 2 });
    sound.air({ from: 900, to: 6000, seconds: 1.6, loud: 0.1 });
    enter("number");
    film.idle = 0.9;
    await Promise.all([travel(-1.12, 1.6), look(new THREE.Vector3(0, 19.5, 0), 1.6)]);
    await film.until(() => number.at > 7, 30);
    void words.say("tens", { seconds: 3.6 });
    await film.until(() => number.at > HOW_MANY.length + 1.2, 60);
    enter("rest");
    number.isShown = false;
  },
  async fall() {
    now.sharp = 0;
    void look(new THREE.Vector3(0, 3, 0), 2.4);
    void film.during(1.2, (k) => (now.palm = smooth(k)));
    void words.say("sand", { seconds: 3.6 });
    await travel(-1.32, 2.2);
    enter("fall");
    sound.mood("night", { loud: 0.5, open: 700, seconds: 2 });
    push = 0;
    if (isCalm) {
      for (const [i, { q, say, chord, open }] of stops.entries()) {
        await blink(q);
        sound.mood(chord, { loud: 0.6, open, seconds: 1.4 });
        await words.say(say, { seconds: 3.4 });
        stop = i;
      }
    } else await film.until(() => stop === stops.length - 1 && stops[stop].isSaid && rests > 4.2);
  },
  async turn() {
    enter("turn");
    words.hush();
    // Slowly on, until it is a beach to the horizon.
    const from = now.q;
    void words.say("enough", { seconds: 3 });
    sound.mood("home", { loud: 0.7, open: 3200, seconds: 2 });
    if (!isCalm) await film.during(4.6, (k) => ((now.q = mix(from, 19.05, smoother(k))), (now.speed = 0)));
    else await film.wait(4);
    sound.hush(1.2);
    await film.wait(1.6);
    await words.say("nobody", { seconds: 4.6 });
    music.quiet();
    await film.wait(1.6);
  },
  async in() {
    enter("in");
    // The heap is gone. One grain lies in the hand.
    for (const i of all) if (i !== mine.grain) heap.isIn[i] = 0;
    heap.size[mine.grain] = 0.72;
    heap.lay(mine.grain, 0.3, 0.6, 0.2);
    heap.open[mine.grain] = 1;
    show(all);
    sand.glow.fill(0);
    sand.glow[mine.grain] = warm[mine.grain] = 1;
    now.palm = 1; sun.value = sun.wanted = 0.62;
    now.aim.set(0.3, 0.6, 0.2);
    lamp.grain = mine.grain;
    lamp.light = 0;
    now.lamp = 1;
    if (isCalm) {
      now.day = 0.16; sun.value = sun.wanted = 0.13;
      await blink(-0.45);
    } else {
      const from = now.q, to = -0.45;
      sound.air({ from: 120, to: 5200, seconds: 3.4, loud: 0.34, attack: 1.2, q: 0.5, wet: 0.8 });
      sound.thump({ note: 26, loud: 0.9, seconds: 2.4 });
      let last = from;
      const seconds = 4.9;
      await film.during(seconds, (k) => {
        // It lets go gently, races, and arrives as softly as a hand opens.
        const e = plunge(k);
        const q = mix(from, to, e);
        now.speed = passed > 0 ? (q - last) / passed : 0;
        const [a, b] = [Math.floor(last * 2), Math.floor(q * 2)];
        if (a !== b) sound.note("grain", 100 - Math.round(((from - q) / (from - to)) * 50), { loud: 0.09 + 0.08 * Math.sin(k * 3.1), pan: Math.sin(b * 2.1) * 0.7, wet: 1 });
        // It is night when we are back, and the only light is ours.
        now.day = mix(1, 0.16, smooth((k - 0.42) / 0.4));
        sun.value = sun.wanted = mix(0.62, 0.13, smooth((k - 0.42) / 0.4));
        last = now.q = q;
      });
      now.speed = 0;
    }
    music.quiet();
  },
  async home() {
    enter("home");
    sound.note("grain", 74, { loud: 0.4, wet: 1 });
    sound.note("bowl", 38, { loud: 0.3, wet: 1 });
    void travel(-1.08, 16, (k) => outCubic(k));
    await film.wait(1.1);
    sound.mood("home", { loud: 0.42, open: 900, seconds: 3 });
    music.theme();
    await words.say("hand", { seconds: 4.4 });
    await film.wait(1.4);
    await words.say("gave", { seconds: 5 });
    await film.wait(0.6);
    await words.end({ from: () => ({ ...toScreen(lamp.at), size: 26 }) });
  },
};
/** Slow, then a rush, then very slow: where one is after the part k of the time. */
function plunge(k) {
  const a = 0.13;
  return k < a ? 0.5 * a * (k / a) ** 2 * 1.35 : (() => { const s = 0.5 * a * 1.35, t = (k - a) / (1 - a); return s + (1 - s) * (1 - (1 - t) ** 3.1 * (1 + 0.0 * t)); })();
}
/** The tapped grain hops, shines white for a moment and is not the one. */
async function refuse(grain, tries) {
  heap.put(grain, heap.at[grain * 3], heap.at[grain * 3 + 1] + 0.2, heap.at[grain * 3 + 2], (Math.random() - 0.5) * 6, 26, 7);
  warm[grain] = 0.75;
  sound.note("grain", 81 - tries * 2, { loud: 0.2, wet: 0.7 });
  await film.wait(0.42);
  warm[grain] = 0;
  sound.note("wood", 57 - tries * 2, { loud: 0.2, wet: 0.4 });
}

for (const [i, one] of [sow, photograph].entries()) one(i);
ground.person.value = await body.ready;
number.scene.visible = true;
isReady = true;
// Everything is drawn once before it is needed, or the first look at a new world would stutter.
for (const q of [-1.3, 1, 7.4, 12, 13.6, 16.9, 18.4]) {
  now.q = q;
  now.palm = 1;
  draw(0.01, { W: 64, H: 64, ratio: 1 });
}
now.palm = 0;
now.q = -1.27;

const order = ["open", "stir", "seek", "number", "fall", "turn", "in", "home"];
/** Where people may hang a comment and come in: the picture has to be as it would be there. */
const spots = { stir: "stir", number: "number", fall: "fall", beach: "turn", hand: "in" };
let wanted;
function arrive(name) {
  skip();
  for (const i of all) heap.isIn[i] = 1;
  if (name !== "stir") {
    drawKey();
    mine.grain = nearest();
  }
  show(all);
  number.isShown = false;
  Object.assign(now, { palm: name === "stir" || name === "number" ? 0 : 1, q: name === "turn" || name === "in" ? stops.at(-1).q : -1.27, lamp: 0, day: 1, sharp: 0, speed: 0 });
  if (name === "in") now.q = 19.05;
  now.aim.set(0, 3.4, 0);
  Object.assign(lamp, { grain: -1, light: 0 });
  sun.wanted = sun.value = 1;
  warm.fill(0);
  stop = 0;
  for (const one of stops) one.isSaid = false;
}
async function play() {
  let from = 0;
  if (wanted) {
    from = order.indexOf(wanted);
    arrive(wanted);
    wanted = undefined;
  }
  for (let i = from; i < order.length; i++) {
    const [spot] = Object.entries(spots).find(([, name]) => name === order[i]) ?? [];
    if (spot && i > from) globalThis.ascent?.bookmark(spot).catch(console.warn);
    film.act = order[i];
    await acts[order[i]]();
    if (!wanted) continue;
    i = order.indexOf(wanted) - 1;
    arrive(wanted);
    wanted = undefined;
  }
}
globalThis.ascent?.onSpot?.((spot) => Object.hasOwn(spots, spot) && (wanted = spots[spot]));
globalThis.film = Object.assign(film, {
  now, heap, finger, mine, stops, words, number, pool, acts, toScreen, renderer,
  state: () => ({ act, scene: film.act, q: now.q, speed: now.speed, stirred: finger.long, stop, at: number.at, isOver: Boolean(words.isOver), hasKey: Boolean(mine.key) }),
  isReady: true,
});
film.start();
void play();
