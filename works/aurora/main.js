// A song goes up, stays there as a curtain of light, and the sky sings it back.
import { cloth, canvas, fit, gives, isCalm, measure, paint, POINTS, RIBBONS, sharpen, toSky, view } from "./sky.js";
import { voice } from "./voice.js";
import { speak, words } from "./words.js";

const line = document.querySelector("p");
const ear = document.querySelector("#ear");
const speaker = document.querySelector("#sound");
const SONGS = RIBBONS - 1;
const LOWEST = 45;
const HIGHEST = 84;
const LONGEST = 9; // seconds of one song
const PAUSE = 0.95; // seconds of silence after which the sky answers
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const follow = (from, to, dt, speed) => from + (to - from) * (1 - Math.exp(-dt * speed));

let time = 0;
let state = "quiet"; // quiet, singing, waiting, answering, chorus
let songs = []; // each: { points: [seconds, note, loudness, azimuth, height], row }
let live;
let hush = 0; // seconds since the last tone
let idle = 0;
let isListening = false;
let deafUntil = 0; // while it sings itself, and a moment longer, it does not listen
let bloom = 0;
let bloomGoal = 0;
let isWhole = false;
let isFinished = false;
let dark = 1;
let loudness = 0;
const ribbons = Array.from({ length: RIBBONS }, () => ({ bright: 0, goal: 0, alive: 0.2, sung: -9, voice: 0 }));

// ---------------------------------------------------------------- the words

let saying;
let until = Infinity;
const told = new Set();
function tell(name, seconds = 6) {
  saying = name;
  told.add(name);
  line.textContent = words[name];
  line.classList.add("shown");
  until = time + seconds;
}
const hushed = () => (until = Math.min(until, time));

// ---------------------------------------------------------------- the songs

/** Low notes stand low over the mountains, high ones high up. */
const heightOf = (note) => {
  const k = clamp((note - LOWEST) / (HIGHEST - LOWEST), 0, 1);
  const top = toSky(view.w / 2, view.h * 0.30).e;
  const low = toSky(view.w / 2, view.h * (1 - view.horizon) - view.h * 0.10).e;
  return low + (top - low) * k;
};
const noteAt = (y) => {
  const top = view.h * 0.30;
  const low = view.h * (1 - view.horizon) - view.h * 0.10;
  return clamp(LOWEST + ((low - y) / (low - top)) * (HIGHEST - LOWEST), LOWEST - 2, HIGHEST + 5);
};
const SCALE = [0, 2, 4, 7, 9];
/** The next note that sounds well over the hum of the night. */
const near = (note, root = 38) => {
  let best = note;
  let off = 99;
  for (let n = Math.floor(note) - 3; n <= note + 3; n++) {
    if (SCALE.includes((((n - root) % 12) + 12) % 12) && Math.abs(n - note) < off) [best, off] = [n, Math.abs(n - note)];
  }
  return best;
};

function freeRow() {
  const used = songs.map(({ row }) => row);
  for (let row = 0; row < SONGS; row++) if (!used.includes(row)) return row;
  // The oldest song fades and makes room.
  return songs.shift().row;
}
function begin(by) {
  live = { by, points: [], row: freeRow(), at: time };
  ribbons[live.row] = { bright: 0, goal: 1, alive: 0.05, sung: -9, voice: 1 };
  state = "singing";
  idle = 0;
  hushed();
}
function add(note, loud, azimuth, height = heightOf(note)) {
  const last = live.points.at(-1);
  const seconds = time - live.at;
  if (last && seconds - last[0] < 0.028) return;
  // A voice glides, and so does its light.
  const soft = last ? 0.42 : 1;
  const mix = (i, v) => (last ? last[i] + (v - last[i]) * soft : v);
  live.points.push([seconds, note, mix(2, loud), mix(3, azimuth), mix(4, height)]);
  weave(live);
}
/** Lays a song into its row of the cloth, evenly from its beginning to its end. */
function weave({ points, row }) {
  const n = points.length;
  if (n < 2) return;
  const far = [0];
  for (let i = 1; i < n; i++) far.push(far[i - 1] + Math.hypot(points[i][3] - points[i - 1][3], points[i][4] - points[i - 1][4]) + 0.0004);
  const long = far[n - 1];
  let j = 0;
  for (let i = 0; i < POINTS; i++) {
    const at = (i / (POINTS - 1)) * long;
    while (j < n - 2 && far[j + 1] < at) j++;
    const t = clamp((at - far[j]) / (far[j + 1] - far[j]), 0, 1);
    const end = Math.min(1, i / 34, (POINTS - 1 - i) / (live ? 8 : 34));
    const of = (k) => points[j][k] + (points[j + 1][k] - points[j][k]) * t;
    cloth.set([of(3), of(4), of(2) * end * end * (3 - 2 * end), long * 14], (row * POINTS + i) * 4);
  }
  songLong[row] = long * 14 * 5;
}
const songLong = [];

function endSong() {
  const { points } = live;
  voice.touch(60, 0);
  if (points.length < 9 || points.at(-1)[0] < 0.3) {
    ribbons[live.row].goal = 0;
    live = undefined;
    state = "quiet";
    return;
  }
  // A line that is cleaner than the voice was, but keeps its glides.
  const notes = points.map(([, note]) => note);
  const smooth = notes.map((_, i) => notes.slice(Math.max(0, i - 3), i + 4).sort((a, b) => a - b)[Math.floor(Math.min(3, i) + 0.5)] ?? notes[i]);
  live.key = keyOf(points.map(([, , loud], i) => [smooth[i], loud]));
  points.forEach((point, i) => (point[1] = smooth[i]));
  songs.push(live);
  const song = live;
  live = undefined;
  state = "waiting";
  keep();
  since = time;
  answering = song;
}
let since = 0;
let answering;

/** In which key somebody sang, and how far off the piano: the sky tunes itself to people, not they to it. */
function keyOf(sung) {
  let [x, y] = [0, 0];
  for (const [note, loud] of sung) {
    x += Math.cos(note * Math.PI * 2) * loud;
    y += Math.sin(note * Math.PI * 2) * loud;
  }
  const off = Math.atan2(y, x) / (Math.PI * 2);
  let best = 0;
  let most = -1;
  for (let root = 0; root < 12; root++) {
    let sum = 0;
    for (const [note, loud] of sung) {
      const step = (((Math.round(note - off) - root) % 12) + 12) % 12;
      sum += loud * (step === 0 ? 1.25 : SCALE.includes(step) ? 1 : [5, 11].includes(step) ? 0.35 : 0);
    }
    if (sum > most) [best, most] = [root, sum];
  }
  return best + off + 36;
}

const lineOf = (song) => song.points.map(([seconds, note, loud]) => [seconds, near(note, song.key), loud]);
const lift = (steps, root) => (note) => near(note + steps, root);

function answer() {
  const song = answering;
  const isLast = songs.length >= 3 && !isWhole;
  voice.tune(song.key);
  const long = song.points.at(-1)[0];
  const parts = Math.min(3, songs.length);
  const octave = song.points.reduce((sum, [, note]) => sum + note, 0) / song.points.length < 62 ? 12 : 0;
  const sung = lineOf(song);
  voice.sing(sung, { pan: 0.25, loud: 0.32, shift: (note) => note + octave });
  if (parts > 1) voice.sing(sung, { late: 0.05, pan: -0.45, loud: 0.17, shift: lift(octave + 4, song.key) });
  if (parts > 2) voice.sing(sung, { late: 0.05, pan: 0.6, loud: 0.13, shift: lift(octave - 5, song.key) });
  song.sings = time;
  state = "answering";
  deafUntil = time + long + 1.6;
  tellOnce("answers", 4.5);
  if (isLast) chorusAt = time + long + 1.5;
}
const tellOnce = (name, seconds) => told.has(name) || tell(name, seconds);
let chorusAt = Infinity;

/** Everything that was sung comes back at once, in one key, one voice after the other. */
function chorus() {
  chorusAt = Infinity;
  isWhole = true;
  state = "chorus";
  const root = songs.at(-1).key;
  let end = 0;
  songs.forEach((song, i) => {
    let shift = (((root - song.key) % 12) + 12) % 12;
    if (shift > 6) shift -= 12;
    const line = lineOf(song);
    for (const [turn, octave] of [[0, 0], [1, 12]]) {
      const late = i * 1.4 + turn * (line.at(-1)[0] + 0.7);
      voice.sing(line, { late, pan: [-0.6, 0.6, 0, 0.3][i], loud: 0.2, shift: (note) => near(note + shift, root) + octave });
      end = Math.max(end, late + line.at(-1)[0]);
    }
    song.sings = time + i * 1.4;
    song.again = time + i * 1.4 + line.at(-1)[0] + 0.7;
  });
  voice.bloom(root + (root < 42 ? 12 : 0));
  bloomGoal = 1;
  deafUntil = time + end + 3;
  bloomUntil = time + Math.max(11, end + 1.5);
  setTimeoutOn(2.5, () => tell(hasGuest ? "both" : "whole", 8));
}
let bloomUntil = 0;
const later = [];
const setTimeoutOn = (seconds, run) => later.push({ at: time + seconds, run });

// ---------------------------------------------------------------- what stays

const SIGNS = 21;
const sign = (v) => Math.round(clamp(v, 0, 1) * 35).toString(36);
/** All songs as one short text: for each 21 moments with note and place, and how long it was. */
const write = () => `sky-${songs.map(({ points }) => sign(points.at(-1)[0] / 12) + Array.from({ length: SIGNS }, (_, i) => {
  const point = points[Math.round((i / (SIGNS - 1)) * (points.length - 1))];
  return sign((point[1] - LOWEST + 2) / 44) + sign(point[3] / view.wide / 2 + 0.5);
}).join("")).join("")}`;
/** Anybody can write such a text, so it counts only when all of it fits. */
function read(text) {
  if (!/^sky-(?:[0-9a-z]{43}){1,4}$/.test(text ?? "")) return false;
  songs = [];
  later.length = 0;
  for (const [row, part] of text.slice(4).match(/.{43}/g).entries()) {
    const long = Math.max(0.6, (parseInt(part[0], 36) / 35) * 12);
    const points = [];
    const of = (i, k) => parseInt(part[1 + clamp(i, 0, SIGNS - 1) * 2 + k], 36) / 35;
    for (let i = 0; i <= (SIGNS - 1) * 6; i++) {
      const at = i / 6;
      const j = Math.min(SIGNS - 2, Math.floor(at));
      const t = at - j;
      const s = t * t * (3 - 2 * t);
      const note = LOWEST - 2 + (of(j, 0) + (of(j + 1, 0) - of(j, 0)) * s) * 44;
      const place = of(j, 1) + (of(j + 1, 1) - of(j, 1)) * t;
      points.push([(at / (SIGNS - 1)) * long, note, 0.75, (place - 0.5) * 2 * view.wide, heightOf(note)]);
    }
    const song = { points, row, key: keyOf(points.map(([, note]) => [note, 1])) };
    songs.push(song);
    weave(song);
    ribbons[row] = { bright: 0, goal: 0.62, alive: 1, sung: -9, voice: 0 };
  }
  for (let row = songs.length; row < SONGS; row++) ribbons[row].goal = 0;
  return true;
}
/** Whether songs of somebody else hang here, that came with a comment. */
let hasGuest = false;
function keep() {
  const now = write();
  globalThis.ascent?.bookmark(now).catch((error) => console.warn(error.message));
  try {
    localStorage.setItem("sky", now);
  } catch {
    // Without a storage the sky is empty next time.
  }
}
function recall() {
  try {
    return localStorage.getItem("sky");
  } catch {
    return null;
  }
}
/** Songs that hung there already are sung once, as soon as there may be sound. */
let hasGreeted = false;
function greet() {
  if (hasGreeted || songs.length === 0 || !voice.isAwake) return;
  hasGreeted = true;
  answering = songs.at(-1);
  if (state === "quiet") {
    voice.tune(answering.key);
    songs.forEach((song, i) => {
      voice.sing(lineOf(song), { late: i * 0.9, pan: [-0.5, 0.5, 0, 0.3][i], loud: 0.2, shift: (note) => note });
      song.sings = time + i * 0.9;
    });
    deafUntil = time + Math.max(...songs.map((song, i) => song.points.at(-1)[0] + i * 0.9)) + 1.2;
  }
}

// ---------------------------------------------------------------- the hand and the keys

let finger;
canvas.onpointerdown = (event) => {
  voice.wake();
  if (event.button > 0 || finger || state === "chorus") return;
  canvas.setPointerCapture(event.pointerId);
  finger = { id: event.pointerId, x: event.clientX, y: event.clientY, seen: performance.now(), loud: 0.5 };
  if (live && live.by !== "hand") endSong();
  if (!live) begin("hand");
};
canvas.onpointermove = (event) => {
  if (finger?.id !== event.pointerId) return;
  const far = Math.hypot(event.clientX - finger.x, event.clientY - finger.y);
  finger.loud = clamp(finger.loud + far / 260, 0.45, 1);
  [finger.x, finger.y] = [event.clientX, event.clientY];
};
canvas.onpointerup = canvas.onpointercancel = (event) => {
  voice.wake();
  if (finger?.id !== event.pointerId) return;
  finger = undefined;
  if (live?.by === "hand") endSong();
};

const KEYS = { KeyA: 0, KeyS: 1, KeyD: 2, KeyF: 3, KeyG: 4, KeyH: 5, KeyJ: 6, KeyK: 7, KeyL: 8, Semicolon: 9 };
const pressed = [];
addEventListener("keydown", (event) => {
  if (!(event.code in KEYS) || event.ctrlKey || event.metaKey || event.altKey) return;
  event.preventDefault();
  voice.wake();
  if (event.repeat || state === "chorus") return;
  pressed.push(event.code);
  if (live && live.by !== "keys") endSong();
  if (!live) begin("keys");
});
addEventListener("keyup", (event) => {
  const at = pressed.indexOf(event.code);
  if (at >= 0) pressed.splice(at, 1);
});
addEventListener("blur", () => (pressed.length = 0));

ear.onclick = async () => {
  voice.wake();
  if (isListening) return;
  hushed();
  let may = false;
  try {
    may = Boolean(await globalThis.ascent?.ask("microphone"));
    if (may) await voice.listen();
  } catch (error) {
    may = false;
    console.warn(error.message);
  }
  isListening = may;
  idle = 0;
  ear.hidden = !may;
  ear.classList.toggle("open", may);
  label();
  tell(may ? "hum" : "hand", may ? 7 : 6);
};

let isLoud = true;
speaker.onclick = () => {
  voice.wake();
  isLoud = voice.toggle();
  label();
};
function label() {
  document.title = words.title;
  speaker.textContent = isLoud ? words.soundOff : words.soundOn;
  ear.lastElementChild.textContent = isListening ? words.hears : words.ear;
  canvas.setAttribute("aria-label", words.sky);
  if (saying) line.textContent = words[saying];
}

// ---------------------------------------------------------------- the clock

/** While somebody sings, their light walks over the sky from left to right. */
const walk = () => -view.wide * 0.80 + ((time - live.at) / LONGEST) * view.wide * 1.6;

const SHOWN = [[0, 57], [0.7, 62], [1.3, 66], [1.9, 69], [2.6, 66], [3.2, 71], [3.8, 69]];
function listen() {
  const { loud, note, sure } = voice.hear();
  loudness = follow(loudness, clamp(loud * 7, 0, 1), 1 / 60, 14);
  if (time < deafUntil) return undefined;
  return note !== undefined && sure > 0.8 && note > 36 && note < 96 ? { note, loud: clamp(0.35 + loud * 5, 0, 1) } : undefined;
}

function step(dt) {
  time += dt;
  idle += dt;
  dark = Math.max(0, 1 - time / 2.5);
  for (const one of later.splice(0)) one.at <= time ? one.run() : later.push(one);
  if (voice.isAwake) greet();

  const heard = isListening ? listen() : undefined;
  if (heard && !live && !finger && pressed.length === 0 && state !== "chorus") begin("voice");
  if (state === "quiet" && !finger && songs.length === 0 && idle > 11 && !live) {
    // The wind tries it, for hands that do nothing.
    begin("wind");
  }
  if (live) {
    const seconds = time - live.at;
    let sounds = false;
    if (live.by === "hand" && finger) {
      const { a } = toSky(finger.x, finger.y);
      const raw = noteAt(finger.y);
      const note = near(raw);
      finger.loud = follow(finger.loud, 0.5, dt, 1.4);
      add(note, finger.loud, a, heightOf(raw));
      voice.touch(note, 0.22 * finger.loud + 0.06);
      sounds = true;
    } else if (live.by === "keys") {
      const key = pressed.at(-1);
      if (key) {
        const step = KEYS[key];
        const note = 50 + Math.floor(step / 5) * 12 + SCALE[step % 5] + 0;
        add(note, 0.85, walk());
        voice.touch(note, 0.26);
        sounds = true;
      } else voice.touch(live.points.at(-1)?.[1] ?? 60, 0);
    } else if (live.by === "voice" && heard) {
      // An octave that is only guessed wrong for a moment does not tear the curtain.
      const before = live.points.at(-1)?.[1];
      if (before === undefined || Math.abs(heard.note - before) < 9 || (live.leap = (live.leap ?? 0) + 1) > 4) {
        live.leap = 0;
        add(heard.note, heard.loud, walk());
      }
      sounds = true;
    } else if (live.by === "wind") {
      const next = SHOWN.findLast(([at]) => at <= seconds);
      if (seconds < 4.6) {
        add(next[1], 0.42, walk() * 0.8);
        sounds = true;
      }
    }
    hush = sounds ? 0 : hush + dt;
    // In a pause between two notes the light walks on, only weaker.
    if (!sounds && live.points.length > 0 && live.by !== "hand") add(live.points.at(-1)[1], 0.12, walk());
    if (live && (hush > PAUSE || (live.by !== "hand" && seconds > LONGEST) || seconds > 14)) {
      hush = 0;
      endSong();
    }
  }
  if (state === "waiting" && time - since > 0.45) answer();
  if (state === "answering" && time > deafUntil - 0.6 && chorusAt === Infinity) state = "quiet";
  if (time > chorusAt) chorus();
  if (state === "chorus" && time > bloomUntil) {
    bloomGoal = 0;
    if (time > bloomUntil + 3.5) {
      state = "quiet";
      if (!isFinished) {
        isFinished = true;
        globalThis.ascent?.finished().catch((error) => console.warn(error.message));
      }
    }
  }
  bloom = follow(bloom, bloomGoal, dt, bloomGoal > bloom ? (isCalm ? 0.35 : 0.9) : 0.35);

  // Every curtain breathes; the one that is sung just now has a light that runs along it.
  for (const song of songs) {
    const one = ribbons[song.row];
    const long = song.points.at(-1)[0];
    let from = song.sings;
    if (song.again && time > song.again) from = song.again;
    const t = from === undefined ? 9 : (time - from) / long;
    const isSung = t >= 0 && t <= 1.02;
    if (isSung) one.sung = t * songLong[song.row];
    one.voice = follow(one.voice, isSung ? 1 : 0, dt, isSung ? 9 : 1.6);
    one.goal = 0.52 + 0.33 * (isSung ? 1 : 0) + 0.12 * Math.sin(time * 0.31 + song.row * 1.9) + bloom * 0.35;
    one.alive = follow(one.alive, 1, dt, 0.35);
  }
  if (live) {
    const one = ribbons[live.row];
    one.goal = 1.05;
    one.sung = songLong[live.row] ?? 0;
    one.voice = follow(one.voice, 1, dt, 6);
  }
  const arc = ribbons[SONGS];
  arc.goal = state === "singing" ? 0.12 : 0.2 + 0.05 * Math.sin(time * 0.23) + bloom * 0.7;
  for (const one of ribbons) one.bright = follow(one.bright, one.goal, dt, one.goal > one.bright ? 2.2 : 0.9);
  if (isListening) ear.style.setProperty("--loud", loudness.toFixed(3));
  if (time > 2.6 && !told.has("begin") && !live && songs.length === 0) tell("begin", 9);
  if (time > until) {
    line.classList.remove("shown");
    until = Infinity;
  }
}

/** The quiet arc that hangs over the north on every clear night. */
function layArc() {
  const low = heightOf(LOWEST + 1);
  for (let i = 0; i < POINTS; i++) {
    const k = (i / (POINTS - 1)) * 2 - 1;
    cloth.set([k * view.wide * 1.25, low * (0.72 + 0.35 * (1 - k * k)), 0.5 * (1 - Math.abs(k) ** 6), view.wide * 26], (SONGS * POINTS + i) * 4);
  }
  ribbons[SONGS].alive = 1;
}

let before = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - before) / 1000);
  measure((now - before) / 1000);
  before = now;
  step(dt);
  paint(time, { ribbons, bloom, dark });
  requestAnimationFrame(frame);
}

function lay() {
  const wide = view.wide;
  fit();
  for (const song of songs) {
    for (const point of song.points) {
      point[3] *= view.wide / wide;
      point[4] = heightOf(point[1]);
    }
    weave(song);
  }
  layArc();
}
addEventListener("resize", lay);
fit();
layArc();
read(recall());
if (globalThis.ascent) {
  ascent.onLanguages((languages) => (speak(languages), label()));
  ascent.onSpot((spot) => {
    if (read(spot)) [hasGuest, hasGreeted] = [true, false];
  });
} else {
  speak(navigator.languages);
  label();
}
/** For the tour: what the sky has heard so far. */
globalThis.night = {
  sharpen() {
    sharpen();
    lay();
  },
  get now() {
    return { state, songs: songs.length, notes: songs.map(({ points }) => points.map(([, note]) => note)), bloom, isWhole, isFinished, isListening, hasGuest, light: gives[1], by: live?.by, saying: line.textContent };
  },
};
requestAnimationFrame(frame);
