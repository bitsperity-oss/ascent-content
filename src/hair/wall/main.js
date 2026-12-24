// Two pendulums in the same place, as far as anybody can see. Their lamps paint on an open shutter.
import { Room } from "./light.js";
import { sound, VOICES } from "./sound.js";
import { advance, reach, Swing } from "./swing.js";
import { speak, words } from "./words.js";

const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));
const ease = (x) => ((x = clamp(x)), x * x * (3 - 2 * x));
const lerpTo = (dt, seconds) => 1 - Math.exp(-dt / seconds);
const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const TWO = { many: 2, apart: 1e-4, seconds: 24, rate: 240, fine: 4 };
const MANY = { many: 300, apart: 1.6e-6, seconds: 13.5, rate: 160, fine: 3 };
const BLOOM = 4; // seconds the many have after they part, before nobody can tell one from another
const SEEN = 0.14; // metres between two lights that anybody sees

const canvas = document.querySelector("canvas");
const line = document.querySelector("p");
const touch = document.querySelector("#pendulum");
const speaker = document.querySelector("#sound");
const keeper = document.querySelector("#keep");
const print = document.querySelector("#print");
const room = new Room(canvas);

if (globalThis.ascent) globalThis.ascent.onLanguages((names) => (speak(names), label()));
else speak(navigator.languages);

// ---------------------------------------------------------------- the size

let sharp = Math.min(devicePixelRatio || 1, 2);
let unit;
let middle;
function resize() {
  const [w, h] = [innerWidth, innerHeight];
  const isTall = w / h < 0.8;
  unit = Math.min((w - (isTall ? 14 : 40)) / 4.12, (h * 0.92) / 4.2);
  middle = isTall ? 0.44 : 0.5;
  room.resize(Math.round(w * sharp), Math.round(h * sharp), unit * sharp, middle);
  if (swing) room.expose(Math.floor(cut));
}
const toRoom = (x, y) => [(x - innerWidth / 2) / unit, (innerHeight * middle - y) / unit];

// ---------------------------------------------------------------- what happens

let time = 0;
let swing;
let at = 0; // how far the shutter has seen, in steps of the swing
let cut = 0;
let angles = [0.25, 0.4];
let rest = [0.32, 0.5, 0, 0]; // it hangs and sways a little
let act = "rest"; // rest, held, two, back, many, end
let since = 0;
let splitAt = Infinity;
let hasSeenBack = false;
let isGhost = false; // it plays by itself
let lamps = 1;
let bright = 3.2; // how much the lamps light the wall while nothing is written on it
let exposure = 1;
let wantedExposure = 1;
let soft = 0.12;
let idle = 0;
let side = 1;
let finished = false;

function begin(next) {
  act = next;
  since = 0;
}
function release(kind = hasSeenBack ? MANY : TWO) {
  swing = new Swing(angles[0], angles[1], kind);
  at = cut = 0;
  room.take(swing);
  splitAt = Infinity;
  if (kind === TWO) {
    swing.until(Infinity);
    for (let i = 0; i <= swing.steps; i++) if (swing.apart(i) > SEEN) {
      splitAt = i / swing.rate;
      break;
    }
  }
  told.delete("split");
  told.delete("back");
  told.delete("higher");
  sound.click();
  begin(kind === TWO ? "two" : "many");
  hush();
  keeper.hidden = true;
  if (kind === MANY && !isGhost) globalThis.ascent?.bookmark(spot()).catch(console.warn);
}
const spot = () => `pull-${angles.map((a) => Math.round((((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) * 1e4)).join("-")}`;
globalThis.ascent?.onSpot((name) => {
  const found = /^pull-(\d{1,5})-(\d{1,5})$/.exec(name);
  if (!found) return;
  angles = [Number(found[1]) / 1e4, Number(found[2]) / 1e4];
  hasSeenBack = true;
  release(MANY);
});

// ---------------------------------------------------------------- the words

let saying;
let until = 0;
const told = new Set();
function tell(name, seconds = 5) {
  if (told.has(name)) return;
  told.add(name);
  saying = name;
  until = time + seconds;
  line.textContent = words[name];
  line.classList.add("shown");
}
function hush() {
  if (saying) until = Math.min(until, time);
}
let isLoud = true;
speaker.onclick = () => {
  sound.wake();
  isLoud = sound.toggle();
  label();
};
function label() {
  speaker.textContent = isLoud ? words.soundOff : words.soundOn;
  keeper.textContent = words.keep;
  print.querySelector("button").textContent = words.leave;
  print.querySelector("span").textContent = words.how;
  touch.setAttribute("aria-label", words.help);
  if (saying) line.textContent = words[saying];
}

// ---------------------------------------------------------------- the hands

let finger;
let grabbed;
/** The hand takes the outer light. The arms bend the way they already do. */
function lift(x, y) {
  const [px, py] = toRoom(x, y);
  angles = reach(px, py, side);
}
touch.onpointerdown = (event) => {
  if (finger !== undefined || event.button > 0) return;
  sound.wake();
  finger = event.pointerId;
  touch.setPointerCapture(finger);
  idle = 0;
  grabbed = { x: event.clientX, y: event.clientY, cut, far: 0 };
  if (act === "back" || act === "two") {
    if (act === "back") isGhost = false;
    return;
  }
  if (act === "many") return;
  if (act === "rest" || act === "end") {
    isGhost = false;
    if (act === "end") {
      swing = undefined;
      room.clear();
      keeper.hidden = true;
    }
    side = Math.sin(rest[1] - rest[0]) > 0 ? -1 : 1;
    begin("held");
    lift(event.clientX, event.clientY);
  }
};
touch.onpointermove = (event) => {
  if (event.pointerId !== finger) return;
  idle = 0;
  grabbed.far = Math.max(grabbed.far, Math.hypot(event.clientX - grabbed.x, event.clientY - grabbed.y));
  if (act === "held") lift(event.clientX, event.clientY);
  if (act === "back") wind(grabbed.cut + ((event.clientX - grabbed.x) / (innerWidth * 0.75)) * swing.steps * 0.8);
};
touch.onpointerup = touch.onpointercancel = (event) => {
  if (event.pointerId !== finger) return;
  sound.wake();
  finger = undefined;
  if (act === "held") release();
};
const keys = new Set();
touch.onkeydown = (event) => {
  if (event.key.startsWith("Arrow")) {
    event.preventDefault();
    keys.add(event.key);
    sound.wake();
    idle = 0;
    if (act === "rest" || act === "end") {
      swing = undefined;
      room.clear();
      keeper.hidden = true;
      angles = [1.2, 1.9];
      isGhost = false;
      begin("held");
    }
  } else if ((event.key === "Enter" || event.key === " ") && !event.repeat) {
    event.preventDefault();
    sound.wake();
    if (act === "held") release();
  }
};
touch.onkeyup = (event) => keys.delete(event.key);
touch.onblur = () => keys.clear();

function wind(to) {
  cut = at = clamp(to, 0, swing.steps);
}

keeper.onclick = () => {
  // A print with a white edge, as a picture of its own that can be saved
  const [w, h] = [canvas.width, canvas.height];
  const size = Math.min(w, h, Math.round(unit * sharp * 4.3));
  const border = Math.round(size * 0.055);
  const paper = Object.assign(document.createElement("canvas"), { width: size + border * 2, height: size + border * 3.1 });
  const c = paper.getContext("2d");
  c.fillStyle = "#f3efe6";
  c.fillRect(0, 0, paper.width, paper.height);
  draw(true);
  c.drawImage(canvas, (w - size) / 2, clamp(h * middle - size / 2, 0, h - size), size, size, border, border, size, size);
  c.fillStyle = "#3b3530";
  c.font = `${Math.round(size * 0.0195)}px Martian`;
  c.textBaseline = "middle";
  c.fillText(words.caption(...angles.map((a) => (((((a * 180) / Math.PI) % 360) + 360) % 360).toFixed(1)), swing.many), border, size + border * 2.05);
  const image = print.querySelector("img");
  paper.toBlob((blob) => {
    URL.revokeObjectURL(image.src);
    image.src = URL.createObjectURL(blob);
    image.alt = words.end;
    print.hidden = false;
    print.querySelector("button").focus();
  }, "image/png");
};
print.querySelector("button").onclick = () => {
  print.hidden = true;
  touch.focus({ preventScroll: true });
};

// ---------------------------------------------------------------- the clock

function step(dt) {
  time += dt;
  since += dt;
  idle += dt;
  wantedExposure = 1;
  let glow = act === "rest" || act === "held" ? 2.6 : 1;
  if (act === "rest") {
    for (let i = 0; i < 8; i++) advance(rest, 0, dt / 8);
    rest[2] *= Math.exp(-dt * 0.02);
    angles = [rest[0], rest[1]];
    if (time > 1.2) tell("pull", 90);
    if (idle > 8.5) {
      // Nobody touches it, so it shows what it does.
      isGhost = true;
      side = 1;
      begin("held");
    }
  } else if (act === "held") {
    if (isGhost) {
      const k = ease(since / 2.2);
      const [a, b] = [2.25, 2.62];
      angles = [rest[0] + (a - rest[0]) * k, rest[1] + (b - rest[1]) * k];
      if (since > 2.7) release(TWO);
    } else if (keys.size) {
      angles[0] += ((keys.has("ArrowRight") ? 1 : 0) - (keys.has("ArrowLeft") ? 1 : 0)) * dt * 1.1;
      angles[1] += ((keys.has("ArrowUp") ? 1 : 0) - (keys.has("ArrowDown") ? 1 : 0)) * dt * 1.1;
    }
  } else if (act === "two") {
    at += dt * swing.rate;
    cut = Math.min(swing.steps, at);
    const seconds = cut / swing.rate;
    if (splitAt === Infinity && seconds > 11) {
      // Pulled too little, it swings like any other pendulum.
      
      settle();
      tell("higher", 5);
    } else if (seconds > splitAt + 0.9) tell("split", 6);
    if (seconds > Math.min(splitAt + 10, 23.9)) begin("back");
  } else if (act === "back") {
    glow = 0.75;
    if (since > 0.5) tell("back", 60);
    if (keys.size) wind(cut + ((keys.has("ArrowRight") ? 1 : 0) - (keys.has("ArrowLeft") ? 1 : 0)) * dt * swing.rate * 5);
    if (idle > 6.5 && since > 6 && finger === undefined) wind(cut - dt * swing.rate * 4.2 * ease((idle - 6.5) / 1.5));
    if (cut < swing.rate * 0.35) {
      wind(Math.max(0, cut - dt * swing.rate * 0.6));
      if (!told.has("chance")) hush();
      tell("chance", 4.4);
      if (cut === 0 && finger === undefined && time > until + 0.4) {
        hasSeenBack = true;
        release(MANY);
        tell("many", 3.6);
      }
    }
  } else if (act === "many") {
    at += dt * swing.rate;
    // Working out two hundred ways takes a while, so a little of what comes is always ready.
    swing.until(Math.ceil(at + swing.rate * 0.05));
    cut = Math.min(swing.steps, swing.done, at);
    if (splitAt === Infinity && swing.apart(Math.floor(cut)) > SEEN) splitAt = cut / swing.rate;
    if (cut >= swing.steps && splitAt === Infinity) {
      settle();
      tell("higher", 5);
    } else if (cut >= swing.steps || cut / swing.rate > splitAt + BLOOM) {
      sound.click(true);
      begin("end");
      hush();
    }
  } else if (act === "end") {
    glow = 1 - ease(since / 1.6);
    wantedExposure = 1.7;
    if (since > 2.2) {
      tell("end", 6);
      keeper.hidden = false;
    }
    if (since > 9 && !finished) {
      finished = true;
      globalThis.ascent?.finished().catch(console.warn);
    }
  }
  lamps += (glow - lamps) * lerpTo(dt, 0.25);
  soft = swing?.many > 2 ? 0.45 : 0.12;
  bright += ((act === "rest" || act === "held" ? 3.2 : 1) - bright) * lerpTo(dt, 0.5);
  exposure += (wantedExposure - exposure) * lerpTo(dt, 0.8);
  if (saying && time > until) {
    line.classList.remove("shown");
    saying = undefined;
  }
}
function settle() {
  const from = (cut | 0) * swing.many * 2;
  const [x, y, u, v] = [swing.joints[from], swing.joints[from + 1], swing.way[from], swing.way[from + 1]];
  rest = [Math.atan2(x, -y), Math.atan2(u - x, -(v - y)), 0, 0];
  swing = undefined;
  room.clear();
  told.delete("pull");
  idle = 0;
  begin("rest");
}

const [joints, tips] = [new Float32Array(MANY.many * 2), new Float32Array(MANY.many * 2)];
let sung = [];
function draw(isPrint = false) {
  let many = 1;
  if (swing) {
    many = swing.many;
    const a = Math.min(swing.done, Math.floor(cut));
    const b = Math.min(swing.done, a + 1);
    const t = cut - a;
    for (let i = 0; i < many * 2; i++) {
      joints[i] = swing.joints[a * many * 2 + i] * (1 - t) + swing.joints[b * many * 2 + i] * t;
      tips[i] = swing.way[a * many * 2 + i] * (1 - t) + swing.way[b * many * 2 + i] * t;
    }
    room.expose(Math.floor(cut));
  } else {
    joints.set([Math.sin(angles[0]), -Math.cos(angles[0])]);
    tips.set([joints[0] + Math.sin(angles[1]), joints[1] - Math.cos(angles[1])]);
  }
  room.live(joints.subarray(0, many * 2), tips.subarray(0, many * 2), many, isPrint ? 0 : lamps * (0.35 + 0.65 * ease(time / 1.5)));
  room.draw({ time: isCalm ? 0 : time, exposure, soft, wall: bright, lit: ease(time / 2) * (act === "end" ? 0.75 : 1) });

  const heard = Array.from({ length: Math.min(VOICES, many) }, (_, k) => {
    const i = many <= VOICES ? k : Math.round((k * (many - 1)) / (VOICES - 1));
    return { x: tips[i * 2], y: tips[i * 2 + 1], speed: sung[k] ? Math.min(12, Math.hypot(tips[i * 2] - sung[k].x, tips[i * 2 + 1] - sung[k].y) * 60) : 0 };
  });
  sung = heard;
  sound.sing(heard, act === "end" ? lamps : 1);
}

let before = performance.now();
let slow = 0;
let pace = 0;
let isStill = false;
function frame(now) {
  if (isStill) return;
  const took = Math.min(0.6, (now - before) / 1000);
  before = now;
  pace = pace ? pace * 0.95 + took * 0.05 : took;
  // A slow phone gets fewer pixels before it gets fewer pictures.
  slow = took > 0.03 ? slow + took : Math.max(0, slow - took * 2);
  if (slow > 1.8 && sharp > 0.9) {
    sharp *= 0.8;
    slow = 0;
    resize();
  }
  step(Math.min(0.05, took));
  draw();
  requestAnimationFrame(frame);
}
addEventListener("resize", resize);
label();
resize();
await document.fonts.load("20px Martian").catch(() => {});
requestAnimationFrame(frame);

/** For the tour: faster than the clock, and a sharp picture that stands still. */
globalThis.hair = {
  run(seconds) {
    for (let t = 0; t < seconds; t += 1 / 40) step(1 / 40);
  },
  look: () => ({ act, since, cut, steps: swing?.steps, many: swing?.many, splitAt, angles, apart: swing ? swing.apart(Math.floor(Math.min(cut, swing.done))) : 0, pictures: Math.round(1 / pace), sharp }),
  pull: (a, b) => ((angles = [a, b]), (hasSeenBack = true), release(MANY)),
  tip: () => [innerWidth / 2 + tips[0] * unit, innerHeight * middle - tips[1] * unit],
  still(value) {
    isStill = Boolean(value);
    if (value) sharp = value;
    resize();
    draw();
    if (!value) requestAnimationFrame(frame);
  },
};
