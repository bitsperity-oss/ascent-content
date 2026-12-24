// Six leaks in a roof, each with its own time, and six things that ring when a drop falls into them.
import { drawLantern, glow, layout, paintRoom } from "./room.js";
import { sound } from "./sound.js";
import { drawThing, heightOf, mouthOf, THINGS } from "./things.js";
import { speak, words } from "./words.js";

const BEAT = 60 / 92 / 2;
/** Where each leak is, how many beats lie between its drops, and on which beat it starts. */
const LEAKS = [
  { x: 0.09, every: 4, first: 0 },
  { x: 0.26, every: 6, first: 2 },
  { x: 0.43, every: 3, first: 1 },
  { x: 0.6, every: 8, first: 3 },
  { x: 0.76, every: 5, first: 2 },
  { x: 0.92, every: 16, first: 7 },
];
const DROPS_TO_FILL = 56;
const LISTEN = 24; // seconds of the whole band until the work says it is finished
const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const canvas = document.querySelector("canvas");
const c = canvas.getContext("2d");
const line = document.querySelector("p");
let place;
let room;
let dpr;

// ---------------------------------------------------------------- the band

const band = THINGS.map((thing, i) => ({ thing, x: 0.09 + i * 0.166, isDown: false, level: 0, lit: 0, wave: 1, lift: 0, shown: undefined }));

/** The band as a short text, for the storage and for a bookmark: two signs for the place, one for the shelf, one for the water. */
const write = () => `band-${band.map(({ x, isDown, level }) => `${Math.round(x * 1295).toString(36).padStart(2, "0")}${isDown ? "f" : "s"}${Math.round(level * 35).toString(36)}`).join("")}`;
/** Anybody can write such a text, so it counts only when all of it fits. */
function read(text) {
  const parts = /^band-((?:[0-9a-z]{2}[fs][0-9a-z]){6})$/.exec(text ?? "")?.[1].match(/.{4}/g);
  parts?.forEach((part, i) => Object.assign(band[i], { x: Math.min(1, parseInt(part.slice(0, 2), 36) / 1295), isDown: part[2] === "f", level: parseInt(part[3], 36) / 35, shown: undefined }));
  return parts !== undefined;
}

let isGuest = false;
function keep() {
  const now = write();
  globalThis.ascent?.bookmark(now).catch((error) => console.warn(error.message));
  // Somebody else's band, opened from a comment, takes the place of your own only when you touch it.
  if (isGuest) return;
  try {
    localStorage.setItem("band", now);
  } catch {
    // Without a storage the band is new next time.
  }
}
function recall() {
  try {
    return localStorage.getItem("band");
  } catch {
    return null;
  }
}

const catcherOf = (leak) => {
  let best;
  for (const one of band) {
    if (!one.isDown || one === held?.one) continue;
    const off = (Math.abs(leak.x - one.x) * place.span) / (mouthOf(one.thing) * place.size);
    if (off < 1.12 && (!best || off < best.off)) best = { one, off };
  }
  return best;
};

// ---------------------------------------------------------------- the rain

let time = 0;
let drops = [];
let splashes = [];
let rings = [];
let caught = 0;
let moon = 0;
let whole = 0;
let isFinished = false;

const floorAt = (leak) => place.floor + ((leak.x * 7.3) % 1) * place.h * 0.03;
const groundOf = (one) => (one.isDown ? place.floor + place.h * 0.012 : place.shelf);
const xOf = (x) => place.left + x * place.span;
const FALL = 0.62; // seconds from the beam to the floor

function rain() {
  const beats = Math.floor((time + FALL) / BEAT);
  for (; rain.next <= beats; rain.next++) {
    for (const leak of LEAKS) if ((rain.next - leak.first) % leak.every === 0) drops.push({ leak, lands: rain.next * BEAT });
  }
  for (const drop of drops) {
    const late = drop.lands - time;
    // The sound is ordered a little ahead, so that it comes on the beat and not on the next picture.
    if (!drop.target && late < 0.09) {
      const { one, off } = catcherOf(drop.leak) ?? {};
      drop.target = { one, isRim: off > 0.86, y: one ? groundOf(one) - heightOf(one.thing) * place.size : floorAt(drop.leak) };
      const pan = drop.leak.x * 1.4 - 0.7;
      if (one) {
        const step = Math.min(one.thing.notes.length - 1, Math.floor(one.level * one.thing.notes.length));
        const accent = Math.round(drop.lands / BEAT) % 8 === 0 ? 1 : 0.72;
        sound.ring(one.thing, one.thing.notes[step], { late: Math.max(0, late), loudness: accent, pan, rim: drop.target.isRim });
      } else sound.splash(Math.max(0, late), pan);
    }
    if (late <= 0) land(drop);
  }
  drops = drops.filter(({ lands }) => lands > time);
}
rain.next = 1;

function land({ leak, target: { one, isRim, y } }) {
  const x = xOf(leak.x);
  if (!one) {
    rings.push({ x, y, age: 0, size: place.size * 0.42, colour: "150,180,225" });
    spray(x, y, 5, "170,195,235", 0.7);
    return;
  }
  one.lit = 1;
  one.wave = 0;
  if (!isRim) one.level = Math.min(1, one.level + 1 / DROPS_TO_FILL);
  spray(x, y, isRim ? 9 : 5, one.thing.glow, isRim ? 1.25 : 0.9);
  if (one.level === 1) {
    rings.push({ x: xOf(one.x), y: groundOf(one), age: 0, size: place.size * 0.75, colour: one.thing.glow });
    tell("full");
  }
}

function spray(x, y, count, colour, force) {
  if (isCalm) count = 2;
  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.7;
    const speed = place.size * (1.1 + Math.random() * 1.5) * force;
    splashes.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: 0, colour, size: 0.8 + Math.random() * 1.4 });
  }
}

function count() {
  const now = LEAKS.filter((leak) => {
    const found = catcherOf(leak);
    return found && found.off <= 1.12;
  }).length;
  if (now === caught) return;
  caught = now;
  sound.fill(caught, caught === LEAKS.length);
  if (caught >= 2) tell("rhythm");
}

// ---------------------------------------------------------------- the words

const told = new Set();
let saying;
let until = Infinity;
/** Says a sentence once per visit. */
function tell(name, seconds = 6) {
  if (told.has(name) || (saying && until === Infinity && name !== "rhythm" && name !== "whole")) return;
  told.add(name);
  saying = name;
  until = time + seconds;
  line.textContent = words[name];
  line.classList.add("shown");
}

// ---------------------------------------------------------------- the hands

let held;
const box = document.querySelector("#things");
for (const one of band) {
  const button = document.createElement("button");
  one.button = button;
  box.append(button);
  button.onpointerdown = (event) => {
    if (held || event.button > 0) return;
    sound.wake();
    button.setPointerCapture(event.pointerId);
    held = { one, id: event.pointerId, from: [event.clientX, event.clientY], dx: event.clientX - one.shown.x, dy: event.clientY - one.shown.y, home: { x: one.x, isDown: one.isDown }, isMoving: false };
  };
  button.onpointermove = (event) => {
    if (held?.one !== one || held.id !== event.pointerId) return;
    if (!held.isMoving && Math.hypot(event.clientX - held.from[0], event.clientY - held.from[1]) < 7) return;
    held.isMoving = true;
    one.shown.x = Math.min(place.w - 20, Math.max(20, event.clientX - held.dx));
    one.shown.y = Math.min(place.h - 10, Math.max(place.beam + place.size, event.clientY - held.dy));
  };
  button.oncontextmenu = (event) => event.preventDefault();
  button.onpointercancel = () => held?.one === one && (held = undefined);
  button.onpointerup = (event) => {
    if (held?.one !== one || held.id !== event.pointerId) return;
    sound.wake();
    const { isMoving, home } = held;
    held = undefined;
    if (isMoving) put(one, (one.shown.x - place.left) / place.span, one.shown.y > (place.shelf + place.floor) / 2, home);
    // With the finger a tap pours here. With the keyboard it is the click below.
    else pour(one);
  };
  button.onclick = (event) => event.detail === 0 && (sound.wake(), pour(one));
  button.onkeydown = (event) => {
    const step = { ArrowLeft: [-1, one.isDown], ArrowRight: [1, one.isDown], ArrowDown: [0, true], ArrowUp: [0, false] }[event.key];
    if (!step) return;
    event.preventDefault();
    sound.wake();
    put(one, step[0] ? nextLeak(one.x, step[0]) : one.x, step[1], { x: one.x, isDown: one.isDown });
  };
}

function nextLeak(x, way) {
  const ahead = LEAKS.map((leak) => leak.x).filter((at) => (at - x) * way > 0.01);
  return ahead.length ? (way > 0 ? Math.min(...ahead) : Math.max(...ahead)) : x;
}

/** Puts a thing down. Whatever stands there goes to where it came from. */
function put(one, x, isDown, home) {
  const at = Math.min(1, Math.max(0, x));
  const near = 0.55 * (place.size / place.span);
  const other = band.find((two) => two !== one && two.isDown === isDown && Math.abs(two.x - at) < near + mouthOf(two.thing) * near * 0.4);
  if (other) Object.assign(other, home);
  Object.assign(one, { x: at, isDown });
  isGuest = false;
  if (saying === "begin" && isDown) until = time;
  keep();
}

function pour(one) {
  if (one.level < 0.02) return void (one.lit = 1);
  sound.pour(one.x * 1.4 - 0.7, one.level);
  one.pouring = { from: one.level, at: 0 };
  isGuest = false;
  if (saying === "full") until = time;
}

const speaker = document.querySelector("#sound");
let isLoud = true;
speaker.onclick = () => {
  sound.wake();
  isLoud = sound.toggle();
  label();
};

function label() {
  speaker.textContent = isLoud ? words.soundOff : words.soundOn;
  for (const { button, thing } of band) button.setAttribute("aria-label", words.help(words.things[thing.name]));
  if (saying) line.textContent = words[saying];
}

// ---------------------------------------------------------------- the picture

const streaks = Array.from({ length: isCalm ? 24 : 80 }, () => ({ x: Math.random(), y: Math.random(), speed: 0.7 + Math.random() * 0.8, long: 0.05 + Math.random() * 0.1 }));

function draw() {
  const { w, h, floor, beam, window: hole, size } = place;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.drawImage(room.back, 0, 0, w, h);

  // Behind the glass
  c.save();
  c.beginPath();
  c.arc(hole.x, hole.y, hole.r, 0, Math.PI * 2);
  c.clip();
  c.drawImage(room.cloudy, room.x, room.y, hole.r * 2, hole.r * 2);
  c.globalAlpha = moon;
  c.drawImage(room.clear, room.x, room.y, hole.r * 2, hole.r * 2);
  c.globalAlpha = 1;
  c.strokeStyle = `rgba(190,210,245,${0.3 - moon * 0.12})`;
  c.lineWidth = 1;
  c.beginPath();
  for (const one of streaks) {
    const y = ((one.y + time * one.speed * 0.9) % 1.2) - 0.1;
    const [px, py] = [room.x + one.x * hole.r * 2 - y * 10, room.y + y * hole.r * 2];
    c.moveTo(px, py);
    c.lineTo(px - one.long * 12, py + one.long * hole.r * 2);
  }
  c.stroke();
  c.restore();
  c.drawImage(room.front, 0, 0, w, h);

  // Moonlight falls through the window onto the floor.
  if (moon > 0.01) {
    c.globalCompositeOperation = "lighter";
    c.globalAlpha = moon;
    c.drawImage(room.light, 0, 0, w, h);
    c.globalAlpha = 1;
    c.globalCompositeOperation = "source-over";
  }

  const swing = isCalm ? 0 : Math.sin(time * 0.9) * 0.025;
  const flame = 0.9 + Math.sin(time * 7) * 0.04 + Math.sin(time * 17.3) * 0.03;
  drawLantern(c, place, swing, flame);

  // The wet leaks
  for (const { x, every, first } of LEAKS) {
    const beats = time / BEAT + FALL / BEAT - first;
    const grown = (((beats % every) + every) % every) / every;
    const px = xOf(x);
    c.globalCompositeOperation = "lighter";
    glow(c, px, beam + 1, 10 + grown * 6, "175,205,255", 0.25 + grown * 0.4);
    c.globalCompositeOperation = "source-over";
    c.fillStyle = "rgba(215,230,255,.9)";
    c.beginPath();
    c.ellipse(px, beam + 1.5 + grown * 3, 1.4 + grown * 1.6, 1 + grown * 4, 0, 0, Math.PI * 2);
    c.fill();
  }

  const order = [...band].sort((a, b) => a.shown.y - b.shown.y);
  // The wet floor shows everything once more.
  c.save();
  c.beginPath();
  c.rect(0, floor - h * 0.05, w, h);
  c.clip();
  for (const one of order) {
    if (one.shown.y < floor - h * 0.05) continue;
    c.save();
    c.globalAlpha = 0.24;
    c.translate(one.shown.x, one.shown.y + 4);
    c.scale(1, -0.8);
    drawThing(c, one.thing, size, { ...one, moon, time });
    c.restore();
  }
  for (const { x, y, age, size: wide, colour } of rings) {
    c.lineWidth = 1.4;
    for (const late of [0, 0.22]) {
      const at = age - late;
      if (at <= 0) continue;
      c.strokeStyle = `rgba(${colour},${Math.max(0, 1 - at) * 0.6})`;
      c.beginPath();
      c.ellipse(x, y, wide * at, wide * at * 0.2, 0, 0, Math.PI * 2);
      c.stroke();
    }
  }
  c.restore();

  for (const one of order) {
    const { x, y } = one.shown;
    const top = y - heightOf(one.thing) * size;
    c.save();
    c.translate(x, y + 2);
    c.scale(1, 0.2);
    const dark = c.createRadialGradient(0, 0, 0, 0, 0, size * 0.62);
    dark.addColorStop(0, `rgba(0,0,0,${0.75 * (1 - one.lift)})`);
    dark.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = dark;
    c.fillRect(-size, -size, size * 2, size * 2);
    c.restore();
    c.save();
    c.translate(x, y);
    if (one.pouring) c.rotate(Math.sin(Math.min(1, one.pouring.at) * Math.PI) * 0.16);
    drawThing(c, one.thing, size * (1 + one.lift * 0.06), { ...one, moon, time });
    c.restore();
    if (one.lit > 0.01) {
      c.globalCompositeOperation = "lighter";
      glow(c, x, top, size * (0.5 + 0.5 * one.lit), one.thing.glow, one.lit * 0.55);
      c.globalCompositeOperation = "source-over";
    }
  }

  // Falling water
  for (const drop of drops) {
    const t = 1 - (drop.lands - time) / FALL;
    if (t < 0) continue;
    const end = drop.target?.y ?? catchHeight(drop.leak);
    const y = beam + 6 + (end - beam - 6) * t * t;
    const long = 3 + t * size * 0.17;
    const x = xOf(drop.leak.x);
    const g = c.createLinearGradient(0, y - long, 0, y);
    g.addColorStop(0, "rgba(190,215,255,0)");
    g.addColorStop(1, "rgba(235,243,255,.95)");
    c.strokeStyle = g;
    c.lineCap = "round";
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(x, y - long);
    c.lineTo(x, y);
    c.stroke();
  }
  c.globalCompositeOperation = "lighter";
  for (const { x, y, age, colour, size: r } of splashes) {
    c.fillStyle = `rgba(${colour},${Math.max(0, 1 - age * 2)})`;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  c.globalCompositeOperation = "source-over";
}

const catchHeight = (leak) => {
  const found = catcherOf(leak);
  return found ? groundOf(found.one) - heightOf(found.one.thing) * place.size : floorAt(leak);
};

// ---------------------------------------------------------------- the clock

let last = performance.now();
let saved = 0;
function step(dt) {
  time += dt;
  rain();
  count();
  for (const one of band) {
    const goal = { x: xOf(one.x), y: groundOf(one) };
    const isHeld = held?.one === one && held.isMoving;
    one.shown ??= goal;
    if (!isHeld) {
      const k = 1 - Math.exp(-dt * 13);
      one.shown.x += (goal.x - one.shown.x) * k;
      one.shown.y += (goal.y - one.shown.y) * k;
    }
    one.lift += ((isHeld ? 1 : 0) - one.lift) * (1 - Math.exp(-dt * 12));
    one.lit *= Math.exp(-dt * 5);
    one.wave = Math.min(1, one.wave + dt * 1.6);
    if (one.pouring) {
      one.pouring.at += dt * 1.5;
      one.level = one.pouring.from * Math.max(0, 1 - one.pouring.at);
      if (one.pouring.at < 0.8 && Math.random() < 0.6) spray(one.shown.x + place.size * mouthOf(one.thing), one.shown.y - heightOf(one.thing) * place.size, 1, one.thing.glow, 0.5);
      if (one.pouring.at >= 1) {
        one.pouring = undefined;
        rings.push({ x: one.shown.x, y: groundOf(one) + 4, age: 0, size: place.size, colour: one.thing.glow });
        keep();
      }
    }
    // The buttons lie over the picture, never smaller than a finger.
    const wide = Math.max(46, place.size * 0.98);
    const high = Math.max(56, heightOf(one.thing) * place.size + 16);
    Object.assign(one.button.style, { width: `${wide}px`, height: `${high}px`, transform: `translate(${one.shown.x - wide / 2}px, ${one.shown.y - high + 8}px)` });
  }
  for (const drop of splashes) {
    drop.age += dt;
    drop.vy += place.size * 9 * dt;
    drop.x += drop.vx * dt;
    drop.y += drop.vy * dt;
  }
  splashes = splashes.filter(({ age }) => age < 0.5);
  for (const ring of rings) ring.age += dt * 1.3;
  rings = rings.filter(({ age }) => age < 1.3);

  const isWhole = caught === LEAKS.length;
  moon += ((isWhole ? 1 : 0) - moon) * (1 - Math.exp(-dt * 0.45));
  whole = isWhole ? whole + dt : 0;
  if (whole > 3) tell("whole", 9);
  if (whole > LISTEN && !isFinished) {
    isFinished = true;
    globalThis.ascent?.finished().catch((error) => console.warn(error.message));
  }
  if (time > until) {
    line.classList.remove("shown");
    saying = undefined;
    until = Infinity;
  }
  // The water rises by itself, so it is kept now and then.
  if (time - saved > 8 && band.some(({ isDown }) => isDown)) {
    saved = time;
    if (!held) keep();
  }
}

function frame(now) {
  step(Math.min(0.05, (now - last) / 1000));
  last = now;
  draw();
  requestAnimationFrame(frame);
}

function fit() {
  dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(innerWidth * dpr);
  canvas.height = Math.round(innerHeight * dpr);
  place = layout(innerWidth, innerHeight);
  room = paintRoom(place, dpr);
  for (const one of band) one.shown = undefined;
}

addEventListener("resize", fit);
fit();
read(recall());
if (globalThis.ascent) {
  ascent.onLanguages((languages) => (speak(languages), label()));
  ascent.onSpot((spot) => (isGuest = read(spot)));
} else {
  speak(navigator.languages);
  label();
}
if (!band.some(({ isDown }) => isDown)) {
  tell("begin");
  until = Infinity;
}
requestAnimationFrame(frame);
