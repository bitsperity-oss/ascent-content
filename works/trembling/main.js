// A day of the Earth in two hands: every quake comes to the finger that holds it, and then come the years.
import { canvas, fit, isCalm, loadRelief, measure, mend, paint, sharpen, unmend, view, WAVES } from "./globe.js";
import { sound } from "./sound.js";
import { speak, words } from "./words.js";

const FEED = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson";
const DAY = 86400e3;
const LASTS = 62; // seconds a day takes here
const YEARS = 19; // seconds for all the years since 1970
const FIRST = 1970;
const say = document.querySelector("#say");
const where = document.querySelector("#where");
const clock = document.querySelector("time");
const speaker = document.querySelector("button");
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const follow = (from, to, dt, speed) => from + (to - from) * (1 - Math.exp(-dt * speed));
const ease = (t) => (t = clamp(t, 0, 1)) * t * (3 - 2 * t);

// ---------------------------------------------------------------- turning

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a) => {
  const l = Math.hypot(...a) || 1;
  return a.map((v) => v / l);
};
/** The rows say where the three axes of the room lie on the globe, so row times room gives the globe. */
let turn = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const toGlobe = (v) => [0, 1, 2].map((i) => turn[0][i] * v[0] + turn[1][i] * v[1] + turn[2][i] * v[2]);
const toRoom = (g) => turn.map((row) => dot(row, g));
function spin(axis, angle) {
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  const k = unit(axis);
  // Turning the globe by an angle turns the axes of the room back by it, seen from the globe.
  const g = toGlobe(k);
  turn = turn.map((row) => {
    const x = cross(g, row);
    const d = dot(g, row) * (1 - c);
    return unit(row.map((v, i) => v * c - x[i] * s + g[i] * d));
  });
}
const onGlobe = (lon, lat) => {
  const [a, b] = [(lon * Math.PI) / 180, (lat * Math.PI) / 180];
  return [Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)];
};
const TIP = 0.2; // the eye looks down on the globe a little
const upright = (v) => [v[0], v[1] * Math.cos(TIP) + v[2] * Math.sin(TIP), -v[1] * Math.sin(TIP) + v[2] * Math.cos(TIP)];
const tipped = (v) => [v[0], v[1] * Math.cos(TIP) - v[2] * Math.sin(TIP), v[1] * Math.sin(TIP) + v[2] * Math.cos(TIP)];
/** The point of the globe under a finger, as a direction in the room. */
function under(x, y) {
  const s = [(x - view.x) / view.unit, (view.y - y) / view.unit];
  const l = Math.hypot(...s);
  const far = l > 0.985 ? 0.985 / l : 1;
  const [a, b] = [s[0] * far, s[1] * far];
  return { room: upright(unit([a, b, Math.sqrt(Math.max(0, 1 - a * a - b * b))])), isOn: l < 1.06 };
}

// ---------------------------------------------------------------- the quakes

let quakes = [];
let dayEnds = 0;
let isLive = false;
function lay(list) {
  dayEnds = Math.max(...list.map(([time]) => time));
  const begins = Math.min(dayEnds - DAY, list[0][0]);
  quakes = list.map(([time, size, lon, lat, depth, place]) => ({ time, at: (time - begins) / (dayEnds - begins), size, depth, place, lon, lat, dir: onGlobe(lon, lat) })).sort((a, b) => a.at - b.at);
}
/** The last day from the seismographs of the world, if Ascent lets it through. */
async function fetchDay() {
  if (!(await globalThis.ascent?.ask(FEED))) return false;
  const answer = await fetch(FEED);
  if (!answer.ok) return false;
  const { features } = await answer.json();
  const list = features
    .filter(({ properties: { type, mag, time }, geometry }) => type === "earthquake" && Number.isFinite(mag) && Number.isFinite(time) && geometry?.coordinates?.length >= 2)
    .map(({ properties: { time, mag, place }, geometry: { coordinates: [lon, lat, depth] } }) => [time, Math.round(mag * 10) / 10, lon, lat, depth ?? 10, String(place ?? "")])
    .sort((a, b) => a[0] - b[0]);
  if (list.length < 8) return false;
  lay(list);
  return true;
}

let waves = [];
const shove = { x: 0, y: 0, vx: 0, vy: 0 };
let warm = 0;
function shake(dir, force) {
  waves.push({ dir, age: 0, force });
  if (waves.length > WAVES) waves.splice(waves.reduce((least, one, i) => (one.force * Math.exp(-one.age) < waves[least].force * Math.exp(-waves[least].age) ? i : least), 0), 1);
  const v = toRoom(dir);
  const k = force * (isCalm ? 0.12 : 1);
  shove.vx -= v[0] * k * 1.1;
  shove.vy -= (v[1] + 0.15) * k * 1.1;
  spin(cross(v, [0, 0, 1]), force * 0.05 * (isCalm ? 0.2 : 1));
}
let felt = 0;
let strongest = { size: 0, until: 0 };
function strike(quake) {
  const force = clamp((quake.size - 0.6) / 5.5, 0.05, 1.1) ** 1.7;
  shake(quake.dir, 0.05 + force * 1.15);
  const v = toRoom(quake.dir);
  sound.quake(quake.size, quake.depth, clamp(v[0], -1, 1) * 0.8);
  mend([quake.lon / 360 + 0.5, 0.5 - quake.lat / 180, clamp(quake.size / 6, 0.15, 1.2)], { wide: 24, force: 1.1, isStar: true });
  if (held && quake.size > 2 && !isCalm && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(Math.round(8 + force * 160));
  felt++;
  if (quake.size >= 4 || (quake.size >= 2.5 && time > strongest.until)) {
    if (quake.size >= strongest.size || time > strongest.until) {
      strongest = { size: quake.size, until: time + 2.4, quake };
      name();
    }
  }
}
function name() {
  const { quake } = strongest;
  if (!quake) return;
  where.textContent = `${new Intl.NumberFormat(document.documentElement.lang, { minimumFractionDigits: 1 }).format(quake.size)}  ·  ${words.place(quake.place)}`;
  where.classList.add("shown");
}

// ---------------------------------------------------------------- the years

let years; // [longitude, latitude, strength] of everything since 1970, the oldest first
let yearOf; // and how many days after the first of January 1970 each came
async function loadYears() {
  // Four columns one after the other: longitude, latitude and day in two bytes each, the strength in one.
  const raw = await (await fetch("years.bin")).arrayBuffer();
  const n = raw.byteLength / 7;
  const [lon, lat, day] = [0, 1, 2].map((i) => new Uint16Array(raw, i * n * 2, n));
  const size = new Uint8Array(raw, n * 6, n);
  years = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) years.set([lon[i] / 65535, lat[i] / 65535, clamp((size[i] / 20 - 4.8) / 3, 0, 1.2)], i * 3);
  yearOf = day;
}
let laid = 0;

// ---------------------------------------------------------------- the story

let time = 0;
let act = "still"; // still, day, count, years, whole
let since = 0;
let idle = 0;
let level = 0;
let shine = 1;
let near = 1;
let isFinished = false;
let isAsking = false;
let lastYear = 0;
let until = Infinity;
let saying;
function tell(name, seconds = 5, ...more) {
  saying = () => (typeof words[name] === "function" ? words[name](...more.map((one) => one())) : words[name]);
  say.textContent = saying();
  say.classList.add("shown");
  until = time + seconds;
}
const pass = (next) => ([act, since] = [next, 0]);
const dateOf = (moment) => new Intl.DateTimeFormat(document.documentElement.lang === "de" ? "de" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(moment);
const hourOf = (moment) => new Date(moment).toISOString().slice(11, 16);

let next = 0;
function beginDay() {
  unmend();
  [next, felt] = [0, 0];
  waves = [];
  pass("day");
}
/** The first hand on it is the moment to ask for today. */
async function take() {
  if (isAsking || act !== "still") return;
  isAsking = true;
  until = time;
  try {
    isLive = await fetchDay();
  } catch (error) {
    console.warn(error.message);
  }
  beginDay();
  if (isLive) tell("live", 4.5);
  else tell("recorded", 5.5, () => dateOf(dayEnds));
}

function story(dt) {
  if (act === "still") {
    if (time > 1.6 && !saying) tell("begin", Infinity);
    if (idle > 11 && !isAsking) {
      // Nobody takes it, so the recorded day passes by itself.
      beginDay();
      tell("recorded", 5.5, () => dateOf(dayEnds));
    }
  } else if (act === "day") {
    const at = (since - 1.2) / LASTS;
    while (next < quakes.length && quakes[next].at <= at) strike(quakes[next++]);
    clock.textContent = `${hourOf(dayEnds - DAY * (1 - clamp(at, 0, 1)))} UTC`;
    if (at > 1.02) {
      pass("count");
      clock.textContent = "";
      tell("count", 4.6, () => new Intl.NumberFormat(document.documentElement.lang).format(felt));
    }
  } else if (act === "count") {
    if (since > 5.4 && years) {
      pass("years");
      tell("since", 4);
      [laid, lastYear] = [0, 0];
    }
  } else if (act === "years") {
    // The sea runs out, and what lies below shows where the Earth is open.
    const k = clamp((since - 2.6) / YEARS, 0, 1);
    level = -1.15 * ease((since - 0.6) / (YEARS * 0.8));
    const n = yearOf.length;
    const to = Math.floor(n * k ** 1.15);
    if (to > laid) {
      mend(years.subarray(laid * 3, to * 3), { wide: 11, force: 0.3 });
      const year = Math.floor(yearOf[to - 1] / 365.25);
      if (year !== lastYear) {
        lastYear = year;
        clock.textContent = String(FIRST + year);
      }
      if (Math.floor((to / n) * 56) !== Math.floor((laid / n) * 56)) sound.year(year, Math.sin(year));
      laid = to;
      const i = Math.floor(Math.random() * 0 + to - 1) * 3;
      if (waves.length < 6 || waves[0].age > 0.5) shake(onGlobe((years[i] - 0.5) * 360, (0.5 - years[i + 1]) * 180), isCalm ? 0.08 : 0.2);
    }
    warm = follow(warm, 0.25 + k * 0.5, dt, 0.8);
    sound.years(k);
    if (k >= 1) {
      sound.end();
      clock.textContent = "";
      pass("whole");
      tell("end", 9);
    }
  } else if (act === "whole") {
    warm = follow(warm, 0.05, dt, 0.35);
    // The sea comes back and covers most of it again.
    if (since > 6) level = -1.15 * (1 - ease((since - 6) / 7));
    if (since > 17 && !isFinished) {
      isFinished = true;
      globalThis.ascent?.finished().catch((error) => console.warn(error.message));
    }
  }
}

// ---------------------------------------------------------------- the hands

let held; // { x, y, isStill, grip } while a finger or the space bar holds it
const whirl = { axis: [0, 1, 0], speed: 0.12 };
canvas.onpointerdown = (event) => {
  sound.wake();
  if (event.button > 0) return;
  const { isOn, room } = under(event.clientX, event.clientY);
  if (!isOn) return;
  canvas.setPointerCapture(event.pointerId);
  held = { id: event.pointerId, x: event.clientX, y: event.clientY, grip: toGlobe(room), rest: 0, moved: 0 };
  whirl.speed = 0;
  idle = 0;
  knock(room);
  void take();
};
/** Porcelain answers a finger, gold answers longer. */
function knock(room) {
  const g = toGlobe(room);
  waves.push({ dir: g, age: 0, force: 0.16 });
  if (waves.length > WAVES) waves.shift();
  sound.tap(Math.round((g[1] + 1) * 7), room[0] * 0.7, act === "whole");
}
canvas.onpointermove = (event) => {
  if (held?.id !== event.pointerId) return;
  const from = under(held.x, held.y).room;
  const to = under(event.clientX, event.clientY).room;
  const far = Math.hypot(event.clientX - held.x, event.clientY - held.y);
  [held.x, held.y] = [event.clientX, event.clientY];
  held.moved += far;
  if (far < 0.5) return;
  held.rest = 0;
  const axis = cross(from, to);
  const angle = Math.asin(clamp(Math.hypot(...axis), 0, 1));
  if (angle > 0) {
    spin(axis, angle);
    held.axis = axis;
    held.speed = follow(held.speed ?? 0, angle * 60, 1 / 60, 14);
  }
  idle = 0;
};
canvas.onpointerup = canvas.onpointercancel = (event) => {
  sound.wake();
  if (held?.id !== event.pointerId) return;
  if (held.axis && held.rest < 0.12) Object.assign(whirl, { axis: held.axis, speed: clamp(held.speed, 0, 5) });
  held = undefined;
};
const keys = new Set();
addEventListener("keydown", (event) => {
  const isKey = event.key.startsWith("Arrow") || (event.key === " " && event.target !== speaker);
  if (!isKey) return;
  event.preventDefault();
  sound.wake();
  idle = 0;
  if (event.key !== " ") return void keys.add(event.key);
  if (event.repeat || held) return;
  held = { x: view.x, y: view.y, rest: 1, moved: 0 };
  knock(under(view.x, view.y).room);
  void take();
});
addEventListener("keyup", (event) => {
  keys.delete(event.key);
  if (event.key === " " && held?.id === undefined) held = undefined;
});
addEventListener("blur", () => {
  keys.clear();
  held = undefined;
});

/** While it is held, the globe rolls until the next strong one lies under the finger. */
function roll(dt) {
  if (keys.size > 0) {
    const x = (keys.has("ArrowRight") ? 1 : 0) - (keys.has("ArrowLeft") ? 1 : 0);
    const y = (keys.has("ArrowDown") ? 1 : 0) - (keys.has("ArrowUp") ? 1 : 0);
    if (x || y) spin([y, x, 0], dt * 1.5);
    return void (whirl.speed = 0);
  }
  if (held) {
    held.rest += dt;
    if (act === "day" && held.rest > 0.25) {
      const now = (since - 1.2) / LASTS;
      let best;
      for (let i = next; i < quakes.length && quakes[i].at < now + 2.6 / LASTS; i++) if (!best || quakes[i].size > best.size) best = quakes[i];
      const goal = best ?? held.last;
      held.last = goal;
      if (goal) {
        const from = toRoom(goal.dir);
        const to = under(held.x, held.y).room;
        const axis = cross(from, to);
        const angle = Math.atan2(Math.hypot(...axis), dot(from, to));
        held.pull = follow(held.pull ?? 0, 3.2, dt, 2);
        if (angle > 0.001) spin(axis, angle * (1 - Math.exp(-dt * held.pull)));
      }
    }
    return;
  }
  const rest = act === "years" ? 0.34 : 0.13;
  whirl.speed = follow(whirl.speed, 0, dt, 0.9);
  if (whirl.speed > 0.02) spin(whirl.axis, whirl.speed * dt);
  const free = clamp(1 - whirl.speed * 2, 0, 1);
  spin([0, 1, 0], rest * dt * free * (isCalm ? 0.5 : 1));
  // Left alone, it slowly stands up again.
  const north = toRoom([0, 1, 0]);
  const goal = unit([-0.18, 1, 0.12]);
  const axis = cross(north, goal);
  spin(axis, Math.atan2(Math.hypot(...axis), dot(north, goal)) * (1 - Math.exp(-dt * 0.35 * free)));
}

let isLoud = true;
speaker.onclick = () => {
  sound.wake();
  isLoud = sound.toggle();
  label();
};
function label() {
  document.title = words.title;
  speaker.textContent = isLoud ? words.soundOff : words.soundOn;
  canvas.setAttribute("aria-label", words.globe);
  if (saying) say.textContent = saying();
  name();
}

// ---------------------------------------------------------------- the clock

function step(dt) {
  time += dt;
  since += dt;
  idle += dt;
  story(dt);
  roll(dt);
  for (const wave of waves) wave.age += dt;
  waves = waves.filter(({ age }) => age < 4.6);
  // It hangs as if on a spring: every blow throws it, and it swings back.
  const steps = 4;
  for (let i = 0; i < steps; i++) {
    const h = dt / steps;
    shove.vx += (-shove.x * 210 - shove.vx * 7.5) * h;
    shove.vy += (-shove.y * 210 - shove.vy * 7.5) * h;
    shove.x += shove.vx * h;
    shove.y += shove.vy * h;
  }
  near = follow(near, act === "years" ? 1.07 : act === "whole" ? 1.04 : held ? 1.03 : 1, dt, 1.4);
  if (time > until) {
    say.classList.remove("shown");
    until = Infinity;
  }
  if (time > strongest.until || act !== "day") where.classList.remove("shown");
}
function draw() {
  const drift = isCalm ? 0 : Math.sin(time * 0.7) * 0.012;
  paint({ turn: turn.flat(), waves: waves.map((wave) => ({ ...wave, dir: toRoom(wave.dir) })), shove: [clamp(shove.x, -0.12, 0.12), clamp(shove.y + drift, -0.12, 0.12)], level, time, shine, near, warm, dark: Math.max(0, 1 - time / 1.4) });
}
let before = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - before) / 1000);
  measure((now - before) / 1000);
  before = now;
  step(dt);
  draw();
  requestAnimationFrame(frame);
}

addEventListener("resize", fit);
fit();
if (globalThis.ascent) ascent.onLanguages((languages) => (speak(languages), label()));
else {
  speak(navigator.languages);
  label();
}
spin([0, 1, 0], -0.35);
spin([1, 0, 0], 0.25);
/** For the tour: what has been felt so far, and a clock that runs faster. */
globalThis.day = {
  sharpen,
  get now() {
    return { act, felt, all: quakes.length, isLive, laid, level, isFinished, date: dateOf(dayEnds), under: held && quakes[next - 1] ? dot(toRoom(quakes[next - 1].dir), under(held.x, held.y).room) : undefined };
  },
  get middle() {
    return { x: view.x, y: view.y, r: view.unit };
  },
  run(seconds) {
    for (let t = 0; t < seconds; t += 1 / 30) step(1 / 30);
  },
  /** Turns a place to the front, for the picture of the work. */
  face(lon, lat) {
    turn = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    spin([0, 1, 0], (-lon * Math.PI) / 180);
    spin([1, 0, 0], ((lat - 11.5) * Math.PI) / 180);
  },
};
const [recorded] = await Promise.all([fetch("day.json").then((answer) => answer.json()), loadRelief("relief.webp")]);
lay(recorded);
before = performance.now();
requestAnimationFrame(frame);
void loadYears();
