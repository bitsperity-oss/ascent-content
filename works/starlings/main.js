// A falcon, tens of thousands of starlings and one evening.
import { paintFalcon } from "./falcon.js";
import { fewer, fly, hatch, many, paintFlock, picked } from "./flock.js";
import { add, canvas, cross, dot, fit, look, measure, paintSky, sharpen, unit, view } from "./sky.js";
import { beatOne, burst, flap, setOn, sound, wake } from "./sound.js";
import { speak, words } from "./words.js";

const line = document.querySelector("p");
const speaker = document.querySelector("#sound");
const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const follow = (from, to, dt, speed) => from + (to - from) * (1 - Math.exp(-dt * speed));
const ease = (k) => k * k * (3 - 2 * k);
const PASSES = 3;
const WEST = 0.35; // where the sun goes down, as an angle around the up axis
const towards = (angle, height = 0) => unit([Math.sin(angle), height, -Math.cos(angle)]);

let time = 0;
let act = "hunt"; // hunt, giant, pour, sleep
let since = 0; // seconds in this act
let faced = 0; // seconds the great bird has been looked at
let passes = 0;
let isFinished = false;
let byKeys = false;
let hasHeld = false;
let idle = 0;
let saying;
let until = Infinity;
const told = new Set();
function tell(name, seconds = 5) {
  saying = name;
  told.add(name);
  line.textContent = words[name];
  line.classList.add("shown");
  until = seconds;
}

const flock = { middle: [0, 96, 0], giant: 0, big: [0, 60, 0], bigAhead: [0, 0, 1], bigWay: [0, 0, 1], beat: 0, pour: 0, rise: 0, haste: 0, broad: view.isTall ? 0.66 : 1, roost: [0, 0, 0] };
const falcon = { at: [-44, 52, 122], yaw: WEST, pitch: 0, speed: 15, roll: 0, fold: 0, beat: 0, spread: 0.3, lean: 0, right: [1, 0, 0], up: [0, 1, 0], ahead: [0, 0, -1], phase: "seek", timer: 0 };
const eye = { yaw: falcon.yaw, pitch: 0, wide: 0.6, shake: 0 };
const aim = { x: 0, y: 0, goalX: 0, goalY: 0, isHeld: false, keys: new Set() };
let evening = 0; // 0 the sun stands over the marsh, 1 it is gone
let eveningGoal = 0;
let slow = 1;
let close = 0;
let wings = 0;
let nearest = 999;
let chaos = 0;
let glow = 1;
let spark = [0, 60, 0];

const turnTo = (from, to) => {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
};
const yawOf = (v) => Math.atan2(v[0], -v[2]);
const pitchOf = (v) => Math.atan2(v[1], Math.hypot(v[0], v[2]));

function next(name) {
  act = name;
  since = faced = 0;
  if (name === "giant") {
    // It stands up between the falcon and the sun.
    const way = towards(WEST);
    flock.big = add(falcon.at, way, 175);
    flock.big[1] = clamp(falcon.at[1] + 44, 96, 135);
    flock.bigWay = way.map((v) => -v);
    eveningGoal = 0.66;
  }
  if (name === "pour") {
    flock.roost = add([falcon.at[0], 0, falcon.at[2]], towards(WEST), 275);
    eveningGoal = 1;
  }
  if (name === "sleep") tell("asleep", 9);
  if (name === "hunt") {
    flock.rise = 0.001;
    flock.pour = flock.giant = passes = 0;
    evening = eveningGoal = 0;
    falcon.phase = "seek";
    flock.middle = add([falcon.at[0], 96, falcon.at[2]], towards(WEST), 150);
    told.clear();
  }
}

function moveFlock(dt) {
  if (act === "hunt") {
    if (flock.rise) flock.rise = flock.rise > 1.3 ? 0 : flock.rise + dt * 0.4;
    // The flock wanders over the marsh.
    flock.middle = add(flock.middle, [Math.sin(time * 0.11) * 2.2, Math.cos(time * 0.17) * 0.8 + (96 - flock.middle[1]) * 0.05, Math.cos(time * 0.09) * 2.2], dt);
  }
  if (act === "giant" || act === "pour") {
    flock.giant = act === "giant" ? clamp(since / 3.5, 0, 1) : Math.max(0, flock.giant - dt * 0.8);
    const before = Math.sin(flock.beat);
    flock.beat += dt * (isCalm ? 1.7 : 2.3);
    if (before < 0.9 && Math.sin(flock.beat) >= 0.9 && act === "giant" && since > 2) beatOne(clamp(faced / 7, 0.4, 1));
    if (act === "giant" && faced > 3.6) flock.big = add(flock.big, flock.bigWay, dt * Math.min(24, (faced - 3.6) * 6));
    if (act === "giant") {
      // It turns to whoever looks at it.
      const to = unit(add(falcon.at, flock.big, -1));
      flock.bigWay = unit(add(flock.bigWay, to, dt * 1.2));
      // It rears up, all wings, and leans forward when it comes.
      const rear = 1.15 * (1 - ease(clamp((faced - 4.6) / 3, 0, 1)));
      flock.bigAhead = unit([flock.bigWay[0], flock.bigWay[1] + rear, flock.bigWay[2]]);
      flock.middle = flock.middle.map((v, i) => follow(v, flock.big[i], dt, 1.2));
    }
  }
  if (act === "pour") {
    flock.pour = clamp((since - 4.5) / 12.5, 0, 1.2);
    const at = add(flock.roost, [0, 1, 0], 52 - flock.pour * 14);
    flock.middle = flock.middle.map((v, i) => follow(v, at[i], dt, 1.3));
  }
}

function moveFalcon(dt) {
  const { keys } = aim;
  const push = [(keys.has("ArrowRight") ? 1 : 0) - (keys.has("ArrowLeft") ? 1 : 0), (keys.has("ArrowDown") ? 1 : 0) - (keys.has("ArrowUp") ? 1 : 0)];
  if (byKeys && !push[0]) aim.goalX = follow(aim.goalX, 0, dt, 2.5);
  if (byKeys && !push[1]) aim.goalY = follow(aim.goalY, 0, dt, 2.5);
  if (push[0] || push[1]) {
    byKeys = true;
    aim.goalX = clamp(aim.goalX + push[0] * dt * 1.6, -1, 1);
    aim.goalY = clamp(aim.goalY + push[1] * dt * 1.6, -1, 1);
  }
  aim.x = follow(aim.x, aim.goalX, dt, 5);
  aim.y = follow(aim.y, aim.goalY, dt, 5);

  const target = act === "giant" ? flock.big : act === "hunt" ? flock.middle : add(flock.roost, [0, act === "sleep" ? 30 : 34 - Math.min(16, since * 1.4), 0]);
  const to = add(target, falcon.at, -1);
  const far = Math.hypot(...to);
  const facing = dot(unit(to), falcon.ahead);
  if (act === "giant" && facing > 0.9 && since > 4.5) faced += dt;
  const isShown = idle > 5 && act === "hunt" && falcon.phase === "seek" && far < 135;
  const isDiving = (aim.isHeld || isShown) && falcon.phase !== "turn" && act !== "sleep" && act !== "pour" && (act !== "giant" || faced > 3);
  let [yaw, pitch] = [yawOf(to), pitchOf(to)];
  let quick = isDiving ? 44 : act === "giant" ? 9 : 15;
  let agile = isDiving ? 1.1 : 1.0;

  if (act === "hunt" || act === "giant") {
    falcon.timer += dt;
    if (falcon.phase === "seek") {
      const free = act === "giant" ? 0.4 : 1;
      yaw += aim.x * 0.42 * free;
      pitch -= aim.y * 0.30 * free;
      nearest = Math.min(nearest, far);
      if (far < 34 || (facing < 0.1 && far < 60)) [falcon.phase, falcon.timer] = ["through", 0];
    } else if (falcon.phase === "through") {
      [yaw, pitch] = [falcon.yaw + aim.x * 0.5, falcon.pitch * 0.9 - aim.y * 0.2];
      nearest = Math.min(nearest, far);
      quick = Math.max(quick, 24);
      if (far > 48 && facing < 0.2) {
        [falcon.phase, falcon.timer] = ["turn", 0];
        if (act === "hunt") passed();
        else next("pour");
      }
    } else {
      // Down and away in a wide arc, and round again.
      const out = act === "hunt" && far < 118;
      if (out) [yaw, pitch] = [yawOf(to) + Math.PI - 0.25, clamp((50 - falcon.at[1]) * 0.03, -0.42, 0.4)];
      quick = out ? 30 : 18;
      agile = out ? 0.9 : 1.5;
      if (!out && facing > 0.86) {
        [falcon.phase, falcon.timer] = ["seek", 0];
        nearest = 999;
      }
    }
  } else {
    yaw += aim.x * 0.12;
    pitch -= aim.y * 0.15;
    // Low over the reeds, so that the flock stands against the last light.
    pitch = clamp((21 - falcon.at[1]) * 0.03, -0.5, 0.3) - aim.y * 0.1;
    quick = act === "pour" ? (falcon.at[1] > 32 ? 23 : 6) : 4;
    if (act === "sleep") [yaw, pitch] = [falcon.yaw + aim.x * 0.12, clamp((17 - falcon.at[1]) * 0.03, -0.2, 0.2)];
  }

  const turning = clamp(turnTo(falcon.yaw, yaw) * 2.6, -agile, agile);
  falcon.yaw += turning * dt;
  falcon.pitch = follow(falcon.pitch, clamp(pitch, -0.95, 0.6), dt, 1.9);
  if (falcon.at[1] < 11 && falcon.pitch < 0) falcon.pitch = follow(falcon.pitch, 0.25, dt, 6);
  falcon.speed = follow(falcon.speed, quick, dt, isDiving ? 1.5 : 0.9);
  falcon.roll = follow(falcon.roll, clamp(turning * 0.95, -1.15, 1.15), dt, 3.4);
  falcon.lean = follow(falcon.lean, clamp(turning * 1.3, -1, 1), dt, 5);
  falcon.fold = follow(falcon.fold, isDiving ? 1 : 0, dt, isDiving ? 5 : 3.6);
  falcon.spread = follow(falcon.spread, falcon.phase === "turn" ? 0.9 : isDiving ? 0 : 0.35, dt, 3);
  // Beats in bursts, glides in between.
  const beats = !isDiving && (falcon.pitch > 0.12 || falcon.phase === "turn" || Math.sin(time * 0.9) > 0.35) && act !== "sleep";
  const before = wings;
  if (beats || Math.sin(wings) < 0.1) wings += dt * 15;
  if (Math.floor(before / 6.283) !== Math.floor(wings / 6.283)) flap();
  falcon.beat = follow(falcon.beat, beats ? Math.sin(wings) * 0.85 : 0.16 + Math.sin(time * 1.7) * 0.05, dt, 14);

  const [cp, sp] = [Math.cos(falcon.pitch), Math.sin(falcon.pitch)];
  falcon.ahead = [Math.sin(falcon.yaw) * cp, sp, -Math.cos(falcon.yaw) * cp];
  falcon.at = add(falcon.at, falcon.ahead, falcon.speed * dt);
  falcon.at[1] = Math.max(7, falcon.at[1]);
  const flat = unit(cross(falcon.ahead, [0, 1, 0]));
  const top = cross(flat, falcon.ahead);
  const [c, s] = [Math.cos(falcon.roll), Math.sin(falcon.roll)];
  falcon.right = flat.map((v, i) => v * c - top[i] * s);
  falcon.up = top.map((v, i) => v * c + flat[i] * s);

  const inside = act === "hunt" || act === "giant" ? clamp(1 - (far - 16) / 40, 0, 1) : clamp(1 - far / 90, 0, 0.35);
  if (inside > 0.45 && close <= 0.45) {
    burst();
    if (!isCalm) navigator.vibrate?.([12, 40, 20, 30, 40]);
  }
  close = inside;
  // Inside the flock the time stands almost still.
  slow = follow(slow, falcon.phase === "through" && far < 34 && (act === "hunt" || act === "giant") ? 0.42 : 1, dt / slow, 5);
  chaos = follow(chaos, falcon.phase !== "turn" && act === "hunt" ? clamp(1.35 - far / 62, 0, 1) * 0.16 : 0, dt, 4);
  glow = follow(glow, act === "hunt" && falcon.phase === "seek" ? clamp((far - 40) / 45, 0, 1) : 0, dt, 5);
}

function passed() {
  passes++;
  eveningGoal = passes * 0.16;
  if (passes >= PASSES) return next("giant");
  tell(passes === 1 ? "lost" : "seven", 5.5);
}

function moveEye(dt) {
  const calm = isCalm ? 0.4 : 1;
  // It looks past the falcon at what matters, and is always a little late.
  const goal = act === "sleep" ? falcon.yaw : act === "pour" ? yawOf(add(flock.middle, falcon.at, -1)) : falcon.phase === "turn" && act !== "pour" ? falcon.yaw + clamp(turnTo(falcon.yaw, yawOf(add(flock.middle, falcon.at, -1))), -0.7, 0.7) : falcon.yaw;
  eye.yaw += turnTo(eye.yaw, goal) * (1 - Math.exp(-dt * 3.4));
  eye.pitch = follow(eye.pitch, act === "pour" ? clamp(pitchOf(add(flock.middle, falcon.at, -1)) * 0.7, -0.32, 0.12) : falcon.pitch * 0.82, dt, act === "pour" ? 1.4 : 3.2);
  const rush = clamp((falcon.speed - 16) / 28, 0, 1);
  eye.wide = follow(eye.wide, (view.isTall ? 0.76 : 0.56) + rush * 0.26 * calm, dt, 3);
  const back = (view.isTall ? 3.5 : 2.75) - rush * 0.5;
  const cp = Math.cos(eye.pitch);
  const ahead = [Math.sin(eye.yaw) * cp, Math.sin(eye.pitch), -Math.cos(eye.yaw) * cp];
  const tremble = rush * 0.012 * (isCalm ? 0 : 1);
  const side = unit(cross(ahead, [0, 1, 0]));
  const top = cross(side, ahead);
  // The falcon hangs in the lower part of the picture and swings out in its turns.
  let at = add(falcon.at, ahead, -back);
  at = add(at, top, 0.66 + (view.isTall ? 0.34 : 0));
  at = add(at, side, -falcon.roll * 0.35);
  at = add(at, top, Math.sin(time * 41) * tremble);
  at = add(at, side, Math.sin(time * 37) * tremble);
  at[1] = Math.max(5, at[1]);
  look(at, ahead, falcon.roll * 0.36 * calm, eye.wide);
}

function move(real, isShort) {
  const dt = real * slow;
  time += dt;
  since += dt;
  idle += real;
  moveFlock(dt);
  moveFalcon(dt);
  moveEye(dt);
  evening = follow(evening, eveningGoal, dt, act === "pour" ? 0.16 : 0.3);
  const angle = act === "sleep" || act === "pour" || act === "giant" ? 0.095 - evening * 0.17 : 0.115 - evening * 0.14;
  state.sun = towards(WEST, follow(state.sun[1], angle, dt, 1.2));
  state.night = ease(clamp((evening - 0.60) / 0.40, 0, 1));
  until -= real;
  if (until < 0) {
    line.classList.remove("shown");
    until = Infinity;
    if (saying === "lost" && !hasHeld && !told.has("hold")) setTimeout(() => act === "hunt" && !hasHeld && tell("hold", 5), 900);
  }
  if (act === "hunt" && !told.has("pick") && since > 0.8) tell("pick", 5);
  if (act === "giant" && !told.has("giant") && faced > 0.4) tell("giant", 5);
  if (act === "giant" && since > 34) next("pour");
  if (act === "pour" && since > 19) next("sleep");
  if (act === "sleep" && since > 9 && !isFinished) {
    isFinished = true;
    globalThis.ascent?.finished().catch(console.warn);
  }
  fly(Math.min(dt, 0.034), {
    time,
    anchor: flock.middle,
    middle: act === "giant" ? flock.big : flock.middle,
    hunter: falcon.at,
    rush: falcon.ahead.map((v) => v * falcon.speed),
    fright: act === "hunt" ? 19 : act === "giant" ? 8 : 5,
    giant: flock.giant,
    beat: flock.beat,
    big: flock.big,
    bigAhead: flock.bigAhead,
    pour: act === "pour" || act === "sleep" ? flock.pour : 0,
    rise: flock.rise,
    broad: view.isTall ? 0.66 : 1,
    haste: act === "pour" ? clamp(1 - (since - 6) / 3, 0, 1) : 0,
    roost: flock.roost,
  });
  if (!isShort) sound({ speed: clamp((falcon.speed - 8) / 36, 0, 1), close, act, isFolded: falcon.fold > 0.5, chatter: act === "sleep" ? clamp(1.1 - since / 14, 0.12, 1) : act === "pour" ? 0.5 : 0 });
}

const state = { sun: towards(WEST, 0.115), night: 0 };
function paint() {
  const all = { ...state, time, falcon, chaos, glow };
  paintSky(all);
  paintFlock(all);
  paintFalcon(all);
}

// ---------------------------------------------------------------- the hand

const place = ({ clientX, clientY }) => {
  aim.goalX = clamp((clientX / view.w) * 2 - 1, -1, 1);
  aim.goalY = clamp((clientY / view.h - 0.45) * 2, -1, 1);
  idle = 0;
  byKeys = false;
};
function hold() {
  aim.isHeld = hasHeld = true;
  idle = 0;
  if (act === "sleep" && isFinished && since > 11) next("hunt");
}
canvas.addEventListener("pointerdown", (event) => {
  canvas.setPointerCapture(event.pointerId);
  wake();
  place(event);
  hold();
});
canvas.addEventListener("pointermove", (event) => {
  if (event.pointerType === "mouse" || aim.isHeld) place(event);
});
for (const name of ["pointerup", "pointercancel"]) canvas.addEventListener(name, (event) => {
  wake();
  aim.isHeld = false;
  if (event.pointerType !== "mouse") aim.goalX = aim.goalY = 0;
});
addEventListener("keydown", (event) => {
  if (event.target === speaker) return;
  if (event.key.startsWith("Arrow")) aim.keys.add(event.key);
  else if (event.key === " ") {
    if (!event.repeat) hold();
  } else return;
  wake();
  idle = 0;
  event.preventDefault();
});
addEventListener("keyup", (event) => {
  aim.keys.delete(event.key);
  if (event.key === " ") aim.isHeld = false;
});
addEventListener("blur", () => {
  aim.keys.clear();
  aim.isHeld = false;
});

let isLoud = true;
function name() {
  canvas.setAttribute("aria-label", words.canvas);
  speaker.textContent = isLoud ? words.off : words.on;
  if (saying && until < Infinity) line.textContent = words[saying];
}
speaker.addEventListener("click", () => {
  isLoud = !isLoud;
  wake();
  setOn(isLoud);
  name();
});
if (globalThis.ascent) ascent.onLanguages((languages) => (speak(languages), name()));
else {
  speak(navigator.languages);
  name();
}

// ---------------------------------------------------------------- the clock

addEventListener("resize", fit);
fit();
const isSmall = Math.min(innerWidth, innerHeight) < 600;
hatch(isSmall ? 18000 : 40000, flock.middle);
// The flock is already flying when the curtain goes up.
for (let i = 0; i < 150; i++) {
  time += 0.033;
  fly(0.033, { time, anchor: flock.middle, middle: flock.middle, hunter: [0, -900, 0], rush: [0, 0, 0], fright: 1, giant: 0, beat: 0, big: flock.big, bigAhead: flock.bigAhead, pour: 0, rise: 0, haste: 0, broad: view.isTall ? 0.66 : 1, roost: flock.roost });
}
let last = 0;
function tick(at) {
  const dt = Math.min(0.05, (at - last) / 1000 || 0.016);
  if (measure((at - last) / 1000)) fewer();
  last = at;
  move(dt);
  paint();
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// For the tour, which plays the work and looks whether everything happens.
globalThis.dusk = {
  get now() {
    return { act, faced, phase: falcon.phase, passes, many, evening, isFinished, fold: falcon.fold, speed: falcon.speed, height: falcon.at[1], far: Math.hypot(...add(flock.middle, falcon.at, -1)), saying, aim: aim.x };
  },
  picked,
  sharpen,
  /** Lets some seconds pass at once. */
  run(seconds) {
    for (let t = 0; t < seconds; t += 0.033) move(0.033, true);
  },
};
