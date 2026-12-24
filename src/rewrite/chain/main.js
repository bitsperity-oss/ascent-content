// Pull a payment out of the past, and see what stands on top of it.
import * as THREE from "three";
import { bits, COINS, consequences, EXPECTED, forged, hashOf, isValid, last, PIZZA, tip, TRUE } from "./blocks.js";
import { crack, free, home, setOn, snap, sound, strike, thud, wake } from "./sound.js";
import { air, bar, crumbs, dome, HIGH, letters, otherTowers, ownTower, SHOWN, WIDE } from "./tower.js";
import { number, speak, words } from "./words.js";

const canvas = document.querySelector("canvas");
const line = document.querySelector("#say");
const counter = document.querySelector("#count");
const speaker = document.querySelector("#sound");
const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, k) => a + (b - a) * k;
const ease = (k) => ((k = clamp(k)), k * k * k * (k * (k * 6 - 15) + 10));
const follow = (from, to, dt, speed) => from + (to - from) * (1 - Math.exp(-dt * speed));
const chance = (n) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

const TOP = 560; // levels of the tower one flies past, for the 900,000 there are
const BEAT = 5.2; // seconds between two blocks, for ten minutes

// ---------------------------------------------------------------- the stage

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(34, 1, 0.4, 2000);
const glyphs = await letters();
const own = ownTower(glyphs);
const isSmall = Math.min(innerWidth, innerHeight) < 600;
const others = otherTowers(isSmall ? 700 : 1700, isSmall ? 9.5 : 8.6);
const gold = bar(glyphs);
const bits_ = crumbs();
scene.add(dome(), own.mesh, others.group, gold, bits_.points);

const view = { w: 1, h: 1, far: 10, isTall: false };
let ratio = Math.min(devicePixelRatio, 2);
let isHeld = false;
function fit() {
  view.w = innerWidth;
  view.h = innerHeight;
  view.isTall = view.h > view.w;
  renderer.setPixelRatio(ratio);
  renderer.setSize(view.w, view.h, false);
  camera.aspect = view.w / view.h;
  camera.updateProjectionMatrix();
  const half = Math.tan((34 * Math.PI) / 360);
  view.far = Math.max(3.05 / half, 3.55 / (half * camera.aspect));
  bits_.size.value = (view.h * ratio) / half;
}
let spent = 0;
let seen = 0;
function measure(dt) {
  if (isHeld || dt > 0.2) return;
  spent += dt;
  if (++seen < 45) return;
  if (spent / seen > 0.025 && ratio > 0.75) {
    ratio = Math.max(0.75, ratio * 0.8);
    fit();
  }
  spent = seen = 0;
}

// ---------------------------------------------------------------- the story

let act = "pull"; // pull, crack, forge, rise, field, heal, paid
let since = 0;
let time = 0;
let pull = 0; // 0 the payment lies in its block, 1 it is out
let pullGoal = 0;
let isOut = false;
let broken = -1; // up to this level nothing fits any more
let whole = Infinity; // from this level on everything fits again
let changed; // the hashes that follow from the change
let fall = { y: 0, go: 0, turn: 0 };
let heat = 1; // of the changed block
let forging = 0;
let held = 0;
let thuds = 0;
let sinceThud = 0;
let ownTop = TOP;
let isFinished = false;
let idle = 0;
let shake = 0;
let answer = 0;
const told = new Set();
const hand = { isDown: false, isForging: false, x: 0, y: 0, keys: new Set(), yaw: 0, pitch: 0 };
const look = { y: 0, yaw: 0.56, pitch: 0.13, far: 1, x: 0.75 };
const forge = { tries: 0, speed: 0, last: "", best: "" };

let until = Infinity;
let saying;
function tell(name, seconds = 5, ...values) {
  saying = [name, values];
  told.add(name);
  const text = words[name];
  line.textContent = typeof text === "function" ? text(...values) : text;
  line.classList.add("shown");
  until = seconds;
}
const next = (name) => ([act, since] = [name, 0]);

const smith = new Worker("forge.js");
smith.onmessage = ({ data }) => {
  Object.assign(forge, data);
  if (data.found) {
    // One chance in ten thousand, and it is real.
    changed.set(PIZZA, data.found.hash);
    if (act === "forge") tell("found", 6);
  }
};
const setForging = (isOn) => {
  if (isOn === hand.isForging) return;
  hand.isForging = isOn;
  smith.postMessage({ isOn });
};

function takeOut() {
  isOut = true;
  pull = 1;
  fall = { y: 0, go: 1.6, turn: 0 };
  changed = consequences(0);
  smith.postMessage({ header: forged(0) });
  free();
  shake = 0.5;
  if (!isCalm) navigator.vibrate?.(60);
  next("crack");
  line.classList.remove("shown");
}

/** The real number of a level. In between they rush by. */
const heightOf = (level) => {
  if (level < 60) return PIZZA + level;
  if (level > TOP - 60) return last - (TOP - level);
  return Math.round(mix(PIZZA + 60, last - 60, (level - 60) / (TOP - 120)));
};
const HEX = "0123456789abcdef";
function hashAt(level) {
  const height = heightOf(level);
  const isWrong = level >= 0 && level <= broken && level < whole;
  if (isWrong && changed?.has(height)) return changed.get(height);
  if (!isWrong && TRUE.has(height)) return TRUE.get(height);
  // Nobody can read these: they pass at a thousand blocks a second.
  const zeros = isWrong ? 0 : Math.round(8 + 11 * clamp(level / TOP));
  let hash = "0".repeat(zeros);
  for (let i = zeros; i < 64; i++) hash += HEX[Math.floor(chance(level * 71.7 + i * 3.1 + (isWrong ? 9 : 0)) * 16)];
  return hash;
}

const carried = Array(SHOWN).fill();
function moveTower(dt) {
  const first = Math.floor(look.y / HIGH) - Math.floor(SHOWN * 0.42);
  for (let k = 0; k < SHOWN; k++) {
    const level = first + k;
    const row = ((level % SHOWN) + SHOWN) % SHOWN;
    const isWrong = level >= 0 && level <= broken && level < whole;
    const signature = `${level}${isWrong}`;
    if (carried[row] !== signature) {
      if (level > 0 && carried[row]?.startsWith(`${level}t`) !== isWrong && Math.abs(level * HIGH - look.y) < 26) (isWrong ? crack : snap)(clamp(level / 30));
      carried[row] = signature;
      own.write(row, hashAt(level), number(heightOf(level)).padStart(7).replace(/[^\d.,]/g, " "));
    }
    if (level === 0 && (act === "pull" || act === "paid" || pull < 1)) own.write(row, hashOf(Math.round(COINS * (1 - pull) * 100) / 100));
    else if (level === 0 && hand.isForging && forge.last) own.write(row, forge.last);
    // Out of place by as much as it is out of order.
    const age = isWrong ? clamp((broken - level) / 3.2) : whole < Infinity ? 1 - clamp((level - whole) / 2.4) : 0;
    const loose = level > 0 ? (isWrong ? Math.sin(Math.min(1, age * 1.15) * 1.9) * 1.06 : ease(age) * (level <= broken ? 1 : 0)) : 0;
    const n = level * 3.7;
    let y = level * HIGH;
    if (level > ownTop) y = -900;
    else if (level > TOP) {
      const k = clamp(ownTop - level + 1);
      y += (1 - k) * (1 - k) * 16;
    }
    const isZero = level === 0;
    const jolt = isZero ? forging * 0.012 * Math.sin(time * 61) * (isCalm ? 0 : 1) : 0;
    own.place.setXYZW(row, (chance(n) - 0.5) * 0.62 * loose + jolt, y, (chance(n + 1) - 0.5) * 0.62 * loose, row);
    own.pose.setXYZW(row, (chance(n + 2) - 0.5) * 0.36 * loose, (chance(n + 3) - 0.5) * 0.022 * loose, isZero ? heat : isWrong ? Math.max(0, 1 - age * 3) * 1.6 : 1, isZero ? 0 : isWrong && age < 1 ? 1 - age * 0.8 : 0);
  }
  own.place.needsUpdate = own.pose.needsUpdate = true;
  const zero = Math.floor(first) <= 0 && first + SHOWN > 0 ? 0 : -9;
  own.material.uniforms.hole.value = zero;
  own.material.uniforms.open.value = clamp(pull * 3);
  own.material.uniforms.hot.value = Math.max(forging, pull > 0 && !isOut ? 0.25 + pull * 0.5 : 0);
}

function moveBar(dt) {
  const jolt = pull > 0 && !isOut ? Math.sin(time * 47) * 0.006 * (isCalm ? 0 : 1) : 0;
  gold.rotation.set(0, 0, 0);
  gold.position.set(0.55 + pull * 3.5, jolt, 0);
  if (isOut && act !== "paid") {
    fall.go -= dt * 7;
    fall.y += fall.go * dt;
    fall.turn += dt;
    gold.position.y += fall.y;
    gold.position.x += fall.turn * 0.9;
    gold.rotation.set(fall.turn * 0.5, fall.turn * 0.3, -fall.turn * 1.1);
  }
  gold.visible = fall.y > -40 || act === "paid";
}

function move(real) {
  const dt = Math.min(real, 0.05);
  time += dt;
  since += dt;
  idle += dt;
  sinceThud += dt;
  const { keys } = hand;
  let grind = 0;
  shake = follow(shake, 0, dt, 4);
  answer = Math.max(0, answer - dt * 0.5);

  if (act === "pull") {
    if (since > 1 && !told.has("pull")) tell("pull", 30);
    if (keys.has("ArrowRight")) pullGoal = clamp(pullGoal + dt * 0.55);
    if (keys.has("ArrowLeft")) pullGoal = clamp(pullGoal - dt * 0.8);
    // Whoever waits is shown that it moves.
    const hint = !hand.isDown && idle > 6 && pullGoal < 0.03 ? 0.10 * Math.max(0, Math.sin((idle - 6) * 1.9)) ** 2 : 0;
    if (!hand.isDown && !keys.size && pullGoal < 0.985) pullGoal = follow(pullGoal, 0, dt, 0.9);
    const before = pull;
    pull = follow(pull, Math.max(pullGoal, hint), dt, 7);
    grind = clamp(Math.abs(pull - before) / dt, 0, 1.6) * 0.8;
    heat = 1 - pull * 0.55;
    if (pull > 0.93) takeOut();
    if (grind > 0.3 && Math.random() < 0.5) bits_.throw([WIDE / 2 + 0.05, (Math.random() - 0.5) * 0.7, (Math.random() - 0.5) * 1.5], [1 + Math.random() * 2, Math.random() * 1.4, (Math.random() - 0.5) * 2], 1, 0.9);
  }
  if (act === "crack") {
    heat = follow(heat, 0, dt, 3);
    broken = since < 0.7 ? 0 : 1 + (since - 0.7) ** 1.7 * 9;
    if (since > 1.7 && !told.has("wrong")) tell("wrong", 4.6);
    if (since > 0.7 && since < 3 && Math.random() < 0.6) {
      const y = broken * HIGH;
      bits_.throw([(Math.random() - 0.5) * 4, Math.min(y, 24), 2.1], [(Math.random() - 0.5) * 2, Math.random(), Math.random() * 2], 0, 1.8);
    }
    if (since > 7) {
      next("forge");
      broken = TOP + 9;
      tell("forge", 60);
      held = 0;
      idle = 0;
    }
  }
  if (act === "forge") {
    const isWorking = hand.isDown || keys.has(" ") || idle > 6;
    setForging(isWorking);
    if (isWorking) held += dt;
    forging = follow(forging, isWorking ? 1 : 0, dt, 3);
    heat = forging * (0.35 + 0.25 * Math.sin(time * 9) * Math.sin(time * 5.3));
    if (isWorking && Math.random() < dt * 16) {
      strike();
      const a = Math.random() * 4 - 2;
      for (let i = 0; i < 6; i++) bits_.throw([a, (Math.random() - 0.5) * 1.2, 2.05], [(Math.random() - 0.5) * 5, 1 + Math.random() * 4, 1 + Math.random() * 3], 1, 0.7);
    }
    if (forge.tries && held > 0.3) {
      counter.textContent = words.tries(number(forge.tries));
      counter.classList.add("shown");
    }
    if (held > 0.8 && saying?.[0] === "forge") until = Math.min(until, 0);
    if (held > 4 && !told.has("alone") && forge.speed) {
      const hours = EXPECTED / forge.speed / 3600;
      tell("alone", 5, hours < 72 ? words.hours(number(Math.max(1, hours))) : words.days(number(hours / 24)));
    }
    if (held > 9.4 && !told.has("above")) tell("above", 5, number(Math.round((tip() - PIZZA) / 1000) * 1000));
    if (held > 14 || since > 40) {
      setForging(false);
      counter.classList.remove("shown");
      until = 0;
      thuds = Math.min(thuds, 2);
      next("rise");
    }
  } else forging = follow(forging, 0, dt, 3);

  // Everybody else, all the while.
  if (act !== "pull" && act !== "paid" && sinceThud > BEAT) {
    sinceThud = 0;
    thuds++;
    setTimeout(() => {
      thud(act === "field" ? 1 : 0.3);
      shake = Math.max(shake, act === "field" ? 0.35 : 0.2);
    }, 640);
  }

  // The camera.
  const top = TOP * HIGH;
  let goal = { y: 0, yaw: 0.56, pitch: 0.13, far: 1, x: 0.75 };
  let wind = 0;
  let up = 0;
  if (act === "crack") {
    const k = ease((since - 0.9) / 2.2) * (1 - ease((since - 4.4) / 2.2));
    goal = { y: k * 19, yaw: 0.56, pitch: 0.13 - k * 0.62, far: 1 + k * 0.6, x: 0.4 };
  }
  if (act === "rise") {
    up = ease(since / 7);
    wind = Math.sin(clamp(since / 7) * Math.PI);
    goal = { y: up * top, yaw: 0.56 + up * 0.5, pitch: mix(0.13, -0.05, Math.sin(up * Math.PI)) + up * 0.17, far: 1 + up * 2.1, x: 0.75 * (1 - up) };
    if (since > 0.4 && since < 6.6) {
      counter.textContent = number(mix(PIZZA, last, up));
      counter.classList.add("shown");
    } else counter.classList.remove("shown");
    if (since > 7) next("field");
  }
  const field = { y: top + thuds * 0.6, yaw: 1.06 + since * 0.035 + hand.yaw, pitch: 0.30 + hand.pitch, far: 3.1, x: 0 };
  if (act === "field") {
    up = 1;
    goal = field;
    if (since > 1.4 && !told.has("built")) tell("built", 4.6);
    if (since > 7.4 && !told.has("copies")) tell("copies", 5);
    if (since > 14) {
      next("heal");
      whole = TOP + 1;
      answer = 1;
    }
  }
  if (act === "heal") {
    // What everybody has flows back: the blocks that are missing, then all below, down to the one.
    ownTop = Math.min(TOP + thuds, TOP + Math.max(0, since - 0.6) * 5);
    whole = since < 1.4 ? TOP + 9 : TOP + 9 - (since - 1.4) * 20;
    const down = ease((since - 2.4) / 7);
    up = 1 - down;
    wind = Math.sin(clamp((since - 2.4) / 7) * Math.PI);
    if (since > 2.4) whole = Math.min(whole, (up * top) / HIGH - 6 * (1 - down) - 3);
    if (since > 8.6) whole = Math.min(whole, 40 - (since - 8.6) * 50);
    goal = { y: up * (top + 3), yaw: 1.06 + 0.49 - down * 0.99 + hand.yaw * up, pitch: 0.30 * up + 0.13 * down, far: 1 + up * 2.1, x: 0.75 * down };
    if (since > 9.9) {
      next("paid");
      broken = -1;
      whole = Infinity;
      isOut = false;
      pull = 1.25;
      hand.yaw = hand.pitch = 0;
    }
  }
  if (act === "paid") {
    const before = pull;
    pull = Math.max(0, 1.25 * (1 - ease(since / 1.7)));
    if (before > 0.004 && pull <= 0.004) {
      home();
      shake = 0.6;
      if (!isCalm) navigator.vibrate?.(90);
      for (let i = 0; i < 50; i++) bits_.throw([2.1, (Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 1.6], [2 + Math.random() * 5, Math.random() * 4, (Math.random() - 0.5) * 5], 1, 1.1);
    }
    grind = before > pull ? 0.7 : 0;
    heat = ease((since - 1.2) / 0.7) * (1 + 0.7 * Math.exp(-Math.max(0, since - 1.8) * 1.4));
    if (since > 2.5 && !told.has("paid")) tell("paid", 7);
    if (since > 9 && !isFinished) {
      isFinished = true;
      globalThis.ascent?.finished().catch(console.warn);
    }
    if (since > 10) {
      // The tower stands as before, and the payment can be pulled again.
      next("pull");
      ownTop = TOP;
      pullGoal = pull = thuds = 0;
      idle = 0;
      for (const name of ["wrong", "forge", "alone", "above", "built", "copies", "paid"]) told.delete(name);
      changed = undefined;
    }
  }
  const stiff = act === "rise" || act === "heal" ? 14 : 3;
  for (const key of ["y", "yaw", "pitch", "far", "x"]) look[key] = follow(look[key], goal[key], dt, stiff);
  const high = clamp(look.y / top) ** 8;
  const lens = 34 + 16 * high;
  if (Math.abs(camera.fov - lens) > 0.01) {
    camera.fov = lens;
    camera.updateProjectionMatrix();
  }
  air.sea.value = Math.max(-12, look.y - 27);
  air.thick.value = mix(0.017 * Math.min(1, 10.5 / view.far), 0.0034, high);
  air.time.value = time;
  const breath = isCalm ? 0.2 : 1;
  const yaw = look.yaw + Math.sin(time * 0.21) * 0.022 * breath;
  const pitch = look.pitch + Math.sin(time * 0.17) * 0.012 * breath;
  const far = view.far * (view.isTall ? 1 + (look.far - 1) * 0.55 : look.far);
  const tremble = shake * 0.06 * (isCalm ? 0 : 1);
  camera.position.set(look.x + Math.sin(yaw) * Math.cos(pitch) * far + Math.sin(time * 71) * tremble, look.y + Math.sin(pitch) * far + Math.sin(time * 83) * tremble, Math.cos(yaw) * Math.cos(pitch) * far);
  camera.lookAt(look.x, look.y, 0);

  others.shared.top.value = (TOP + thuds - (thuds ? 1 : 0)) * HIGH + HIGH / 2;
  others.shared.fall.value = thuds ? sinceThud : 9;
  others.shared.answer.value = answer;
  others.shared.room.value = high;
  moveBar(dt);
  moveTower(dt);
  bits_.move(dt);
  sound({ grind, fire: forging, wind, high });
  until -= dt;
  if (until < 0) {
    line.classList.remove("shown");
    until = Infinity;
  }
}

// ---------------------------------------------------------------- the hand

const along = new THREE.Vector3();
const outward = () => {
  // Where the payment slides to, in pixels.
  const from = along.set(0, 0, 0).project(camera).clone();
  const to = along.set(3.5, 0, 0).project(camera);
  return [((to.x - from.x) * view.w) / 2, ((from.y - to.y) * view.h) / 2];
};
canvas.addEventListener("pointerdown", (event) => {
  canvas.setPointerCapture(event.pointerId);
  wake();
  Object.assign(hand, { isDown: true, x: event.clientX, y: event.clientY });
  idle = 0;
});
canvas.addEventListener("pointermove", (event) => {
  if (!hand.isDown) return;
  const [dx, dy] = [event.clientX - hand.x, event.clientY - hand.y];
  Object.assign(hand, { x: event.clientX, y: event.clientY });
  idle = 0;
  if (act === "pull") {
    const [ox, oy] = outward();
    pullGoal = clamp(pullGoal + (dx * ox + dy * oy) / (ox * ox + oy * oy));
  } else if (act === "field") {
    hand.yaw -= (dx / view.w) * 2.4;
    hand.pitch = clamp(hand.pitch + (dy / view.h) * 1.2, -0.1, 0.6);
  }
});
for (const name of ["pointerup", "pointercancel"]) canvas.addEventListener(name, () => {
  wake();
  hand.isDown = false;
  idle = 0;
});
addEventListener("keydown", (event) => {
  if (event.target === speaker || !(event.key.startsWith("Arrow") || event.key === " ")) return;
  hand.keys.add(event.key);
  wake();
  idle = 0;
  if (act === "field" && event.key === "ArrowLeft") hand.yaw += 0.08;
  if (act === "field" && event.key === "ArrowRight") hand.yaw -= 0.08;
  event.preventDefault();
});
addEventListener("keyup", (event) => hand.keys.delete(event.key));
addEventListener("blur", () => {
  hand.keys.clear();
  hand.isDown = false;
});

let isLoud = true;
function name() {
  canvas.setAttribute("aria-label", words.canvas);
  speaker.textContent = isLoud ? words.off : words.on;
  if (saying && until < Infinity) {
    const text = words[saying[0]];
    line.textContent = typeof text === "function" ? text(...saying[1]) : text;
  }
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

addEventListener("resize", fit);
document.addEventListener("visibilitychange", () => document.hidden && setForging(false));
fit();
let lastAt = 0;
function tick(at) {
  const dt = (at - lastAt) / 1000 || 0.016;
  measure(dt);
  lastAt = at;
  move(dt);
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// For the tour, which plays the work and looks whether everything happens.
globalThis.tower = {
  PIZZA,
  COINS,
  hashOf,
  isValid,
  truth: TRUE.get(PIZZA),
  bits,
  get now() {
    return { act, since, pull, broken, whole, thuds, held, tries: forge.tries, speed: forge.speed, last: forge.last, best: forge.best, isFinished, saying: saying?.[0] };
  },
  /** Where the bar is on the screen, and where it slides to. */
  get bar() {
    const at = along.set(2.6, 0, 0.4).project(camera).clone();
    const [x, y] = outward();
    return { x: ((at.x + 1) * view.w) / 2, y: ((1 - at.y) * view.h) / 2, toX: x, toY: y };
  },
  run(seconds) {
    for (let t = 0; t < seconds; t += 0.033) move(0.033);
  },
  sharpen() {
    isHeld = true;
    ratio = 2;
    fit();
  },
};
