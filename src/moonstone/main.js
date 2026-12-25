// It Never Left: a stone in a hand, and many other hands that would like to have it.
import { Vector3 } from "three/src/math/Vector3.js";
import { clamp, createFilm, follow, isCalm, mix, outBack, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { ANSWER, sound, THEME } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { createWords } from "../../shared/together/words.js";
import { mixPose, POSES } from "./hand/hand.js";
import { createKeys } from "./keys.js";
import { createStage, CROWD, RINGS } from "./stage.js";
import { voice } from "./voice.js";
import { SPOKEN } from "./words.js";

const canvas = document.querySelector("canvas");
const stage = await createStage(canvas);
const { S } = stage;
const keys = createKeys();

// ---------------------------------------------------------------- the hand of the person

const hand = { at: undefined, kind: undefined, x: 0, y: 0, dx: 0, dy: 0, isKey: false };
let act = "opening";
/** Which touches mean something now. */
const may = { turn: false, give: false, answer: false, hold: false };
let asking;
let auto = 0;

const film = createFilm({
  // A phone has so many points that fewer of them are as sharp, and it stays cool.
  highest: Math.min(innerWidth, innerHeight) < 600 ? 1.6 : 1.8,
  resize: (size) => stage.resize(size),
  step(dt) {
    handle(dt);
    stage.step(dt);
    voice.turn(S.wake > 0.5 ? S.spin.length() : 0, dt, act === "crowd" ? 0.4 : 1);
    layLabels();
  },
  draw: () => film.isBlind || stage.draw(),
});
const words = createWords(film, sound, SPOKEN, () => queueMicrotask(name));

function handle(dt) {
  const isHeld = hand.kind === "still" && hand.at !== undefined;
  const isYes = may.hold && ((isHeld && hand.isOnStone) || hand.isKey === "yes" || auto === "yes");
  const before = S.charge;
  // Outside of a question the stone answers as well, but nothing comes of it.
  S.charge = clamp(isYes ? S.charge + dt / (asking ? 0.95 : 1.4) : S.charge - dt * (asking?.answer ? 0.8 : 1.9), 0, asking || S.free ? 1 : 0.55);
  if (isYes && Math.floor(before * 7) !== Math.floor(S.charge * 7)) voice.gather(S.charge);
  if (asking && !asking.answer && S.charge >= 1) asking.answer = "yes";
  if (hand.kind === "close" && hand.at !== undefined) S.curlTo = clamp(hand.dy / Math.min(240, film.H * 0.26)) * 0.92;
  else if (!S.isShut && auto !== "no" && hand.isKey !== "no") S.curlTo = S.rest ?? 0;
  if (auto === "no" || hand.isKey === "no") S.curlTo = Math.min(1, (S.curlTo ?? 0) + dt * 1.4);
  if (S.isShut) S.curlTo = 1;
  S.curl = follow(S.curl, S.curlTo ?? 0, dt, S.isShut ? 9 : 7);
  if (asking && !asking.answer && S.curl > 0.8 && (auto === "no" || hand.isKey === "no")) asking.answer = "no";
  // The stone and the hand it lies in go along a little, and no further.
  const wanted = new Vector3();
  if (hand.kind === "give" && hand.at !== undefined) {
    const way = Math.hypot(hand.dx, hand.dy) || 1;
    const long = 0.62 * (1 - Math.exp(-way / film.H / 0.3));
    wanted.set((hand.dx / way) * long, (-hand.dy / way) * long, long * 0.25);
  } else if (S.giving) wanted.copy(S.giving);
  const speed = hand.kind === "give" || S.giving ? 90 : 55;
  S.swing ??= new Vector3();
  S.swing.addScaledVector(wanted.sub(S.pull), speed * dt).multiplyScalar(Math.exp(-dt * (isCalm ? 14 : 7)));
  S.pull.addScaledVector(S.swing, dt);
}
const down = (event) => {
  film.touched();
  if (hand.at !== undefined) return;
  const { x, y } = stage.center();
  const reach = Math.max(54, stage.radius() * 1.25);
  Object.assign(hand, { at: event.pointerId, kind: "still", x: event.clientX, y: event.clientY, dx: 0, dy: 0, lx: event.clientX, ly: event.clientY, lt: performance.now(), isOnStone: Math.hypot(event.clientX - x, event.clientY - y) < reach });
  canvas.setPointerCapture?.(event.pointerId);
  canvas.classList.add("held");
  auto = 0;
  S.touched?.(event.clientX, event.clientY);
};
const move = (event) => {
  if (event.pointerType === "mouse" && hand.at === undefined) S.leanTo = [(event.clientX / film.W - 0.5) * 0.14, (0.5 - event.clientY / film.H) * 0.1];
  if (event.pointerId !== hand.at) return;
  hand.dx = event.clientX - hand.x;
  hand.dy = event.clientY - hand.y;
  const far = Math.hypot(hand.dx, hand.dy);
  if (hand.kind === "still" && far > 14) {
    if (may.give) hand.kind = "give";
    else if (may.answer && hand.dy > Math.abs(hand.dx) * 0.9) hand.kind = "close";
    else hand.kind = may.turn ? "turn" : "none";
  }
  if (hand.kind === "turn") {
    const now = performance.now();
    const past = Math.max(8, now - hand.lt) / 1000;
    const much = 1 / Math.max(70, stage.radius() * 0.95);
    const wanted = new Vector3((event.clientY - hand.ly) * much, (event.clientX - hand.lx) * much, 0).divideScalar(past);
    S.spin.lerp(wanted.clampLength(0, 9), 0.55);
    S.wasTurned = (S.wasTurned ?? 0) + Math.hypot(event.clientX - hand.lx, event.clientY - hand.ly) * much;
    hand.lt = now;
  }
  hand.lx = event.clientX;
  hand.ly = event.clientY;
  S.touched?.(event.clientX, event.clientY, true);
};
const release = (event) => {
  if (event.pointerId !== hand.at) return;
  canvas.classList.remove("held");
  if (hand.kind === "close" && asking && !asking.answer && (S.curlTo ?? 0) > 0.4) asking.answer = "no";
  if (hand.kind === "give" && Math.hypot(hand.dx, hand.dy) > 60) S.gave = true;
  hand.at = hand.kind = undefined;
};
canvas.addEventListener("pointerdown", down);
canvas.addEventListener("pointermove", move);
for (const kind of ["pointerup", "pointercancel"]) canvas.addEventListener(kind, release);

// Buttons over the things, for those who do not see or do not point.
const button = (id, press, set = {}) => {
  const one = Object.assign(document.createElement("button"), { type: "button", id, className: "touch", hidden: true, ...set });
  one.addEventListener("click", (event) => event.detail === 0 && press());
  document.body.append(one);
  return one;
};
const stoneButton = button("stone", () => { S.spin.y += 2.4; film.touched(); }, { hidden: false });
const yesButton = button("yes", () => may.answer && (auto = "yes"));
const noButton = button("no", () => may.answer && (auto = "no"));
const approveButton = button("approve", () => {});
function name() {
  if (!stoneButton || !words.of) return;
  approveButton.setAttribute("aria-label", words.of("approve"));
  stoneButton.setAttribute("aria-label", words.of("stone"));
  for (const label of labels) label.box.textContent = words.of("asks")[label.key];
  if (asking) {
    yesButton.setAttribute("aria-label", words.of("yes")(words.of("asks")[asking.key]));
    noButton.setAttribute("aria-label", words.of("no")(words.of("asks")[asking.key]));
  }
}
addEventListener("keydown", (event) => {
  const turn = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[event.key];
  if (may.answer && (event.key === "ArrowDown" || event.key === "n" || event.key === "N")) return void (hand.isKey = "no");
  if (may.give && turn) return void (S.gave = true, (S.giving = new Vector3(turn[1] * 0.4, -turn[0] * 0.4, 0.1)), setTimeout(() => (S.giving = undefined), 500));
  if (turn && may.turn) S.spin.add(new Vector3(turn[0] * 0.9, turn[1] * 0.9, 0)), (S.wasTurned = (S.wasTurned ?? 0) + 0.4);
  if ((event.key === " " || event.key === "Enter") && (document.activeElement === document.body || document.activeElement === yesButton || document.activeElement === stoneButton)) {
    if (may.hold) event.preventDefault(), (hand.isKey = "yes");
    S.pressed?.();
  }
});
addEventListener("keyup", () => (hand.isKey = false));

// ---------------------------------------------------------------- what the hands say

const labels = [];
function say(one, key, isSoft = false) {
  const box = Object.assign(document.createElement("p"), { className: isSoft ? "ask soft" : "ask", textContent: words.of("asks")[key] });
  box.setAttribute("aria-live", "polite");
  document.body.append(box);
  const label = { box, one, key, gone: false };
  labels.push(label);
  layLabels();
  requestAnimationFrame(() => requestAnimationFrame(() => label.gone || box.classList.add("shown")));
  one.label = label;
  return label;
}
function quiet(label, mood) {
  if (!label || label.gone) return;
  label.gone = true;
  if (mood) label.box.classList.add(mood);
  const end = film.time + (mood === "yes" ? 1.6 : 0.3);
  void film.until(() => film.time > end).then(() => {
    label.box.classList.remove("shown");
    setTimeout(() => (label.box.remove(), labels.splice(labels.indexOf(label), 1)), 700);
  });
}
function layLabels() {
  for (const { box, one } of labels) {
    const { x, y } = one.words(film);
    const half = box.offsetWidth / 2 + 14;
    box.style.transform = `translate(${clamp(x, half, Math.max(half, film.W - half))}px, ${y}px) translate(-50%, -50%)`;
  }
  const { x, y } = stage.center();
  const r = Math.max(28, stage.radius());
  Object.assign(stoneButton.style, { left: `${x - r}px`, top: `${y - r}px`, width: `${r * 2}px`, height: `${r * 2}px` });
  Object.assign(yesButton.style, { left: `${x - r}px`, top: `${y - r}px`, width: `${r * 2}px`, height: `${r * 2}px` });
  Object.assign(noButton.style, { left: `${x - r}px`, top: `${y - r * 2.6}px`, width: `${r * 2}px`, height: `${r * 1.4}px` });
}

// ---------------------------------------------------------------- the other hands

// Places in the window for hands that come: [across, up] of the palm, the size, and where its words stand (in parts of the window).
const WIDE = {
  left: { at: [-0.63, 0.47], size: 1.0, side: -1, words: [0.5, 0.15] },
  right: { at: [0.63, 0.47], size: 1.0, side: 1, words: [0.5, 0.15] },
  top: { at: [-0.2, 0.86], size: 0.96, side: -1, words: [0.665, 0.17] },
  farLeft: { at: [-0.86, -0.22], size: 0.96, side: -1, words: [0.18, 0.8] },
  farRight: { at: [0.86, -0.22], size: 0.96, side: 1, words: [0.82, 0.8] },
};
const TALL = {
  left: { at: [-0.42, 0.79], size: 1.0, side: -1, words: [0.5, 0.436] },
  right: { at: [0.42, 0.79], size: 1.0, side: 1, words: [0.5, 0.436] },
  top: { at: [0.06, 0.8], size: 1.0, side: 1, words: [0.5, 0.436] },
  farLeft: { at: [-0.8, -0.86], size: 0.95, side: 1, words: [0.5, 0.425] },
  farRight: { at: [0.8, -0.86], size: 0.95, side: -1, words: [0.5, 0.425] },
};
let count = 0;
function come(slot, { row = 1 + (count % 7), late = 0 } = {}) {
  const seed = ++count * 1.7;
  const one = { slot, row, seed, out: 1, light: 0, gold: 0, pen: 0, glow: 0, beam: 0, sign: 0, pose: mixPose(POSES.keep, POSES.ask, 0.3), roll: Math.sin(seed * 3) * 0.12, tilt: -0.42, bow: 0, P: new Vector3() };
  const lay = () => {
    const place = (film.isTall ? TALL : WIDE)[slot];
    one.P.copy(stage.inPlane(...place.at)).setZ(0.05);
    Object.assign(one, { size: place.size * (film.isTall ? 1 : clamp(film.W / film.H / 1.6, 0.85, 1.15)), side: place.side });
    // In a low window the lower ones speak above their hand, the words of the film need the place below.
    one.words = () => ({ x: place.words[0] * film.W, y: (film.H < 500 && place.words[1] > 0.7 ? 0.29 : place.words[1]) * film.H });
  };
  lay();
  one.lay = lay;
  S.others.push(one);
  const pan = one.P.x * 0.5;
  one.pan = clamp(pan, -0.8, 0.8);
  one.here = (async () => {
    if (late) await film.wait(late);
    voice.come(one.pan);
    await film.during(1.35, (k) => {
      one.out = 1 - outCubic(k);
      one.light = smooth(k * 1.4);
      one.pose = mixPose(POSES.keep, POSES.ask, smoother(clamp(k * 1.3 - 0.2)));
    });
  })();
  return one;
}
async function leave(one, { seconds = 1.5, isGlad = true } = {}) {
  const from = one.pose;
  await film.during(0.75, (k) => (one.bow = Math.sin(smooth(k) * Math.PI * 0.5) * 0.42));
  await film.during(seconds, (k) => {
    const e = smoother(k);
    one.out = e;
    one.light = 1 - smooth(clamp(k * 1.25 - 0.25));
    one.glow = (one.glow || 0) * (k > 0.6 ? 0.94 : 1);
    one.bow = 0.42 * (1 - e);
    if (!isGlad) one.pose = mixPose(from, POSES.keep, e * 0.6);
  });
  S.others.splice(S.others.indexOf(one), 1);
}
/** The beam goes through the stone and writes the sign into the open hand. */
async function write(one, { sign, notes }) {
  one.sign = sign;
  one.glow = 1;
  voice.write(one.pan, notes);
  await film.during(isCalm ? 1 : 1.45, (k) => {
    one.pen = Math.max(0.001, k);
    one.beam = smooth(k * 8) * (1 - smooth((k - 0.9) / 0.1));
    one.gold = smooth(k * 1.2);
    S.flash = 1 + 0.5 * Math.sin(Math.PI * k);
  });
  one.beam = 0;
  await film.during(0.35, (k) => (one.glow = 1 + 1.6 * Math.sin(k * Math.PI)));
}

// What is asked for is a real draft of a Nostr event. The two that go too far are no drafts at all.
const DRAFTS = {
  hello: { kind: 1, content: "Good morning, Ida." },
  picture: { kind: 20, content: "Fog over the gorge.", tags: [["title", "This morning"]] },
  song: { kind: 7, content: "❤" },
  bread: { kind: 1, content: "Tomás, two loaves for tomorrow, please." },
  follow: { kind: 3, content: "", tags: [["p", "0".repeat(64)]] },
  give: { kind: 22242, content: "" },
};
const events = [];
const isWritten = {};
const DRAWINGS = [{ kind: 1063, content: "Footbridge, side view. Checked." }, { kind: 1063, content: "Joint of the two main beams. Checked." }];
let rowsDone = 0;
async function prepare() {
  const { me, plumb } = await keys.shapes;
  const of = (bytes, i) => bytes[i] / 255;
  const angle = of(me, 0) * Math.PI * 2;
  S.shape = [0.55 + 0.45 * Math.cos(angle), 0.75 * Math.sin(angle * 0.5), of(me, 1) * 6.28, of(me, 2) * 6.28];
  S.smallShape = [of(plumb, 0) - 0.5, of(plumb, 1), of(plumb, 2) * 6.28, of(plumb, 3) * 6.28];
  for (const [key, draft] of Object.entries(DRAFTS)) {
    const { event, figure } = await keys.sign(draft);
    isWritten[key] = rowsDone;
    stage.write(rowsDone++, figure);
    events.push(event);
  }
  for (const [i, draft] of DRAWINGS.entries()) {
    const { event, figure } = await keys.sign(draft, "plumb");
    isWritten[`drawing${i}`] = rowsDone;
    stage.write(rowsDone++, figure);
    events.push(event);
  }
  // Plumb's stone does not sign a letter: this comes back empty.
  S.refused = (await keys.sign({ kind: 1, content: "Dear Ida" }, "plumb")).event === undefined;
  for (let i = 0; i < CROWD; i++) {
    const { event, figure } = await keys.sign({ kind: 1, content: `${i + 1}`, created_at: 1798146000 + i });
    stage.write(32 + i, figure);
    events.push(event);
  }
  S.isSigned = true;
}
const signing = prepare();

// ---------------------------------------------------------------- the film

/** A hand comes with a wish and gets an answer. */
async function request(slot, key, { wanted = "yes", patience = 5, teach, notes = [62, 66, 69], one = come(slot), isKept = false } = {}) {
  await one.here;
  say(one, key);
  if (teach) void film.wait(1.0).then(() => !one.answer && words.say(teach, { seconds: Infinity }));
  asking = one;
  one.key = key;
  one.answer = undefined;
  S.charge = 0;
  auto = 0;
  Object.assign(may, { answer: true, hold: true, turn: true });
  yesButton.hidden = noButton.hidden = false;
  name();
  film.idle = Math.min(film.idle, 0.5);
  const began = film.time;
  // Fingers that would like to close, a stone that would like to be held.
  void film.until(() => {
    if (one.answer) return true;
    const t = film.time - began;
    S.rest = teach === "close" && hand.at === undefined ? 0.16 * Math.max(0, Math.sin(t * 2.4)) : 0;
    if (teach === "hold" && Math.floor(t / 1.7) !== S.beat) S.beat = Math.floor(t / 1.7), t > 0.6 && ring(0.9, 0.35);
    if (!auto && film.idle > patience && t > patience * 0.8 && hand.at === undefined) auto = wanted;
    return false;
  });
  await film.until(() => one.answer);
  const isYes = one.answer === "yes";
  auto = 0;
  S.rest = 0;
  Object.assign(may, { answer: false, hold: false });
  yesButton.hidden = noButton.hidden = true;
  if (teach) words.hush();
  if (isYes) {
    quiet(one.label, "yes");
    ring(1.6, 0.8);
    const begun = write(one, { sign: isWritten[key] ?? 0, notes });
    await film.wait(0.6);
    asking = undefined;
    await begun;
    const open = one.pose;
    await film.wait(teach ? 0.9 : 0.35);
    await film.during(0.6, (k) => (one.pose = mixPose(open, POSES.keep, smoother(k) * 0.82)));
    if (!isKept) void leave(one);
    await film.wait(0.25);
  } else {
    quiet(one.label, "no");
    S.isShut = true;
    voice.shut();
    sound.mood("dark", { loud: 0.4, open: 240, seconds: 0.25 });
    asking = undefined;
    await film.wait(0.75);
    const open = one.pose;
    await film.during(0.5, (k) => (one.pose = mixPose(open, POSES.keep, smoother(k) * 0.4)));
    void leave(one, { isGlad: false, seconds: 1.4 });
    await film.wait(teach === "close" ? 1.9 : 1.3);
    S.isShut = false;
    voice.open();
  }
  return isYes;
}
/** A thin ring of light that goes out from the stone. */
function ring(to, light, color = [1, 0.66, 0.28]) {
  if (isCalm) return;
  const one = { k: 0, light: 0, size: to, color };
  S.rings.push(one);
  void film.during(1.3, (k) => ((one.k = mix(0.25, 0.95, outCubic(k))), (one.light = light * 0.5 * (1 - k) ** 1.6))).then(() => S.rings.splice(S.rings.indexOf(one), 1));
}
const near = () => (film.isTall ? Math.max(2.2, 1.58 / (film.W / film.H)) : 1.75);
const table = () => (film.isTall ? 10 : 6.5);

async function wake() {
  S.distTo = S.dist = near();
  S.atTo = [0, 0.16];
  S.at = [0, 0.16];
  // So near that one sees the layers. The window lies wide on the velvet behind.
  S.pane = 2.6;
  void film.during(3.2, (k) => {
    S.wake = smoother(clamp(k * 1.35 - 0.25));
    S.flash = 0.25 + 0.75 * smooth(k * 1.2 - 0.2);
    S.core = 1.6 - 0.6 * smooth(k);
  });
  void film.wait(1.7).then(() => sound.note("bowl", 50, { loud: 0.3, wet: 0.9 }));
  await opening(film, { to: () => stage.core(), hold: 1 });
}
async function mine() {
  act = "mine";
  Object.assign(may, { turn: true, hold: true });
  sound.mood("night", { loud: 0.42, open: 520, seconds: 3 });
  // Whoever does nothing sees the stone turn by itself, slowly, and the light go through it.
  let next = 7;
  let isDone = false;
  let isBlue = false;
  void film.until(() => {
    S.toBlue = isBlue && hand.at === undefined ? 1 : 0;
    if (film.idle > next && !isDone && !isBlue) S.spin.set(0.10, 1.05, 0), voice.pitch(50), (next = film.idle + 5.5);
    if (film.idle < 1) next = 5;
    return isDone;
  });
  await film.wait(6);
  await film.until(() => (S.wasTurned ?? 0) > 2.2, 7);
  sound.mood("open", { loud: 0.5, open: 760, seconds: 3 });
  // It is said when the stone is at its bluest: a stone that is let go finds there by itself.
  isBlue = true;
  await film.until(() => stage.blue() > 0.988, 4);
  await words.say("yours", { seconds: 4.4 });
  isBlue = false;
  S.toBlue = 0;
  await film.until(() => (S.wasTurned ?? 0) > 7, 7);
  isDone = true;
}
async function knock() {
  act = "knock";
  sound.hush(0.4);
  await film.wait(0.7);
  voice.knock();
  void film.during(0.9, (k, t) => (S.flash = 1 - 0.75 * Math.exp(-(t % 0.28) * 9) * (1 - k)));
  await film.wait(1.3);
  S.flash = 1;
  // The dark goes back, and the stone lies in a hand.
  S.ease = 1.15;
  S.settle = 1.1;
  S.distTo = table();
  S.atTo = film.isTall ? [0, -0.46] : [0, -0.24];
  sound.mood("alone", { loud: 0.4, open: 420, seconds: 2 });
  void film.during(3.4, (k) => ((S.grow = 0.25 + 4 * smoother(k)), (S.pane = 2.6 - 1.3 * smooth(k))));
  await film.wait(2.1);
  const first = come("left", { row: 1 });
  await first.here;
  say(first, "give");
  Object.assign(may, { give: true, turn: true, hold: false });
  S.gave = false;
  const more = [come("right", { row: 2, late: 1.9 }), come("farLeft", { row: 3, late: 3.6 })];
  // Where there is little room one speaks after the other.
  const chime = (one, key, label, x, y) => one.here.then(() => {
    if (first.isGone) return;
    if (film.isTall) quiet(label());
    else one.words = () => ({ x: film.W * x, y: film.H * y });
    say(one, key, !film.isTall);
  });
  void chime(more[0], "easy", () => first.label, 0.84, 0.56);
  void chime(more[1], "everybody", () => more[0].label, 0.2, 0.84);
  film.idle = 0;
  const isBy = await film.until(() => S.gave && hand.at === undefined, 10);
  if (!isBy) {
    // The film tries it itself: the hand goes up to the other, as far as it can.
    for (const [x, y] of [[-0.42, 0.34], [0.4, 0.32]]) {
      S.giving = new Vector3(x, y, 0.12);
      sound.note("horn", 50, { loud: 0.1, long: 0.9 });
      await film.wait(0.95);
      S.giving = undefined;
      await film.wait(0.55);
    }
  } else await film.wait(0.7);
  sound.note("bowl", 57, { loud: 0.26 });
  await words.say("stays", { seconds: 2.6 });
  Object.assign(may, { give: false });
  first.isGone = true;
  for (const one of more) quiet(one.label, "no");
  quiet(first.label, "no");
  for (const one of more) void leave(one, { isGlad: false });
  await words.say("what", { seconds: 2.7 });
  return first;
}
async function consent(first) {
  act = "consent";
  sound.mood("open", { loud: 0.5, open: 700, seconds: 1.5 });
  await film.until(() => rowsDone >= 8, 3);
  let isYes = await request("left", "hello", { teach: "hold", patience: 6.5, one: first, notes: [62, 69, 74] });
  if (isYes) await words.say("enough", { seconds: 2.4 });
  sound.mood("warm", { loud: 0.55, open: 820, seconds: 1.2 });
  await request("right", "picture", { patience: 4, notes: [59, 66, 71] });
  isYes = await request(film.isTall ? "top" : "farRight", "letters", { wanted: "no", teach: "close", patience: 6 });
  sound.mood("home", { loud: 0.6, open: 1000, seconds: 1.4 });
  await words.say(isYes ? "may" : "fine", { seconds: 2.6 });
  // Now it has a pulse.
  const pulse = { on: true };
  void (async () => {
    while (pulse.on) {
      sound.thump({ note: 38, loud: 0.26, seconds: 0.4 });
      sound.note("wood", 62, { loud: 0.05, late: 0.6, wet: 0.8 });
      await film.wait(1.2);
    }
  })();
  await request("left", "song", { patience: 2.6, notes: [62, 66, 74] });
  sound.mood("lift", { loud: 0.55, open: 1000 });
  await request("right", "bread", { patience: 2.4, notes: [64, 67, 71] });
  await request(film.isTall ? "top" : "farLeft", "everything", { wanted: "no", patience: 3.4 });
  sound.mood("hope", { loud: 0.6, open: 1200 });
  await request("left", "follow", { patience: 2.2, notes: [66, 69, 74] });
  pulse.on = false;
}
async function night() {
  act = "night";
  Object.assign(may, { turn: false, hold: false });
  await film.wait(0.6);
  // The hand falls asleep around the stone.
  S.isShut = true;
  voice.shut();
  sound.mood("night", { loud: 0.4, open: 380, seconds: 2 });
  S.ease = 0.9;
  S.atTo = film.isTall ? [0, -0.4] : [-0.42, -0.36];
  void film.during(2.5, (k) => (S.sleep = smoother(k)));
  const tall = film.isTall;
  // In a low window the sheet goes beside the words, there is no room above them.
  const isLow = film.H < 500 && !tall;
  const lay = stage.inPlane(...(tall ? [0, 0.62] : isLow ? [0.62, 0.54] : [0.3, 0.51]));
  const size = tall ? 0.95 : isLow ? 0.84 : 0.92;
  Object.assign(S.plumb, { x: lay.x, y: lay.y + 2.2, z: 0.3, size, work: 0, come: 0, sheets: [] });
  void film.during(2.4, (k) => ((S.plumb.come = smooth(k * 2)), (S.plumb.y = lay.y + 2.2 * (1 - outBack(k, isCalm ? 0 : 0.7)))));
  void film.wait(0.9).then(() => [74, 78, 81].forEach((note, i) => sound.note("glass", note, { loud: 0.07, late: i * 0.2, pan: 0.3 })));
  const said = words.say("plumb", { seconds: 5.2 });
  const { hx } = stage.frame;
  const under = lay.y - size * (tall ? 1.42 : 1.36);
  const sheet = (paper) => {
    const one = { paper, x: lay.x + hx * 2.4, y: under, z: -0.05, size: tall ? 0.72 : 0.78, light: 0, lit: 0, roll: 0.03, pen: 0, beam: 0 };
    S.plumb.sheets.push(one);
    return one;
  };
  const pass = async (one, isDrawing, row, notes) => {
    sound.air({ from: 1800, to: 900, seconds: 0.7, loud: 0.05, attack: 0.2, pan: 0.5 });
    const from = one.x;
    await film.during(1.2, (k) => ((one.x = mix(from, lay.x, outCubic(k))), (one.light = smooth(k * 2)), (one.roll = 0.10 * (1 - k) - 0.02)));
    if (isDrawing) {
      await film.during(0.35, (k) => ((S.plumb.work = k), (one.lit = k)));
      one.sign = row;
      voice.write(0.3, notes);
      await film.during(1.2, (k) => ((one.pen = Math.max(0.001, k)), (one.beam = smooth(k * 8) * (1 - smooth((k - 0.9) * 10)))));
      await film.during(0.4, (k) => (S.plumb.work = 1 - k));
    } else {
      // A letter. The opening of this stone stays dark for it.
      await film.wait(0.7);
      sound.note("wood", 45, { loud: 0.18 });
      await film.during(0.6, (k) => (one.roll = -0.02 + Math.sin(k * Math.PI * 3) * 0.03 * (1 - k)));
    }
    const to = lay.x - hx * 2.4;
    void film.during(1.5, (k) => ((one.x = mix(lay.x, to, smoother(k))), (one.light = 1 - smooth(k * 1.3 - 0.3)), (one.roll = -0.02 - 0.1 * k))).then(() => S.plumb.sheets.splice(S.plumb.sheets.indexOf(one), 1));
    await film.wait(0.35);
  };
  await film.wait(2.2);
  await pass(sheet(0), true, isWritten.drawing0, [62, 66, 69]);
  await said;
  void words.say("only", { seconds: 4 });
  await pass(sheet(1), false);
  await pass(sheet(2), true, isWritten.drawing1, [59, 66, 74]);
  await film.wait(0.8);
  void film.during(1.6, (k) => ((S.plumb.y = lay.y + 2.6 * smoother(k)), (S.plumb.come = 1 - smooth(k * 1.4 - 0.4))));
  await film.wait(1.2);
}
async function crowd() {
  act = "crowd";
  await film.until(() => S.isSigned, 4);
  sound.hush(0.5);
  words.hush();
  S.ease = 1;
  S.atTo = film.isTall ? [0, 0.1] : [0, 0.06];
  S.distTo = table() * 0.72;
  await film.wait(1.9);
  // Two seconds of nothing. Then the hand opens, and we fall back.
  S.isShut = false;
  S.crowd.lit.fill(0);
  void film.during(2, (k) => (S.sleep = 1 - k));
  voice.open();
  S.ease = isCalm ? 3 : 0.42;
  S.distTo = film.isTall ? 27 : 20.5;
  void film.during(isCalm ? 2 : 8.4, (k) => (S.crowd.come = k));
  void film.until(() => ((S.crowd.turn = (S.crowd.turn ?? 0) + (isCalm ? 0 : 0.00045)), act !== "crowd" && act !== "never"));
  await film.wait(1.3);
  sound.thump({ note: 38, loud: 0.7, seconds: 2.4 });
  const beat = 0.72;
  const notes = [...THEME, ...ANSWER];
  sound.mood("home", { loud: 0.75, open: 900, seconds: 3 });
  for (let i = 0; i < RINGS.length; i++) {
    sound.note("bowl", notes[i], { loud: 0.4, wet: 0.9, pan: Math.sin(i * 1.9) * 0.4 });
    sound.note("glass", notes[i] + 12, { loud: 0.06 + i * 0.008, wet: 1, pan: -Math.sin(i * 1.9) * 0.6 });
    if (i % 4 === 0) sound.thump({ note: 38, loud: 0.5, seconds: 1.6 });
    void film.during(1.25, (k) => (S.crowd.lit[i] = smooth(k)));
    sound.mood(["home", "home", "warm", "warm", "lift", "lift", "hope", "home"][i], { loud: 0.75 + i * 0.03, open: 900 + i * 260, seconds: 0.8 });
    await film.wait(i === 3 ? beat * 1.5 : beat);
  }
  ring(9, 0.9);
  // Every sign answers to a finger.
  let last = -1;
  S.touched = (x, y, isMove) => {
    let best = Math.min(film.W, film.H) * 0.12;
    let found = -1;
    for (const one of stage.crowd) {
      if (!one.m) continue;
      const p = stage.project(new Vector3(0, 0.47, 0.2).applyMatrix4(one.m));
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < best) [best, found] = [d, one.i];
    }
    if (found < 0 || (isMove && found === last)) return;
    last = found;
    sound.note("glass", [74, 78, 81, 83, 86, 88][found % 6], { loud: 0.1, wet: 0.9, pan: (x / film.W) * 2 - 1 });
    void film.during(1.4, (k) => (S.crowd.touched[found] = (1 - k) ** 2));
  };
  await film.wait(1.6);
  void film.during(1, (k) => (S.shade = 0.88 * smooth(k)));
  await words.say("all", { seconds: 4 });
}
async function never() {
  act = "never";
  sound.mood("open", { loud: 0.4, open: 600, seconds: 1.5 });
  // Back to the one in the middle.
  S.ease = isCalm ? 2 : 0.62;
  S.distTo = film.isTall ? 7 : 4.9;
  S.atTo = [0, 0.16];
  await film.wait(2.4);
  void film.during(2.2, (k) => {
    S.crowd.dim = 1 - 0.8 * smooth(k);
  });
  sound.note("bowl", 50, { loud: 0.34, wet: 0.9 });
  S.spin.set(0, 0.9, 0);
  await words.say("never", { seconds: 4.2 });
  S.touched = undefined;
  await film.during(1.6, (k) => ((S.crowd.come = 1 - smoother(k)), (S.shade = 0.88 * (1 - k))));
}
async function box() {
  act = "box";
  // The same light runs over a slab of dark stone, and what is cut into it is the app.
  S.crowd.come = 0;
  Object.assign(may, { turn: true, hold: true });
  S.ease = 1.3;
  const tall = film.isTall;
  S.distTo = tall ? 9.4 : 6.2;
  S.atTo = tall ? [0, -0.52] : [-0.6, -0.3];
  void words.say("name", { seconds: 3.4 });
  sound.mood("home", { loud: 0.5, open: 800, seconds: 2 });
  await film.wait(1.7);
  const lay = () => {
    const hx = (S.distTo * 0.268 * film.W) / film.H;
    if (film.isTall) stage.laySlab("tall", stage.inPlane(0, 0.4).setZ(0.2), hx * 0.88, 0, -0.06);
    else stage.laySlab("wide", stage.inPlane(0.27, 0.14).setZ(0.1), Math.min(hx * 0.61, 2.1), -0.13, -0.03);
  };
  lay();
  voice.write(0.3, [62, 66, 69, 74]);
  void film.during(1.1, (k) => (S.slab.come = smooth(k)));
  await film.during(2.4, (k) => ((S.slab.sweep = smoother(k)), (S.charge = Math.max(S.charge, 0.5 * Math.sin(k * Math.PI)))));
  const said = words.say("home", { seconds: 4.2 });
  // One real touch: the button in the picture.
  let isApproved = false;
  const isOn = (x, y) => {
    const { x: bx, y: by, w, h } = stage.button();
    return x > bx - 16 && x < bx + w + 16 && y > by - 18 && y < by + h + 18;
  };
  S.touched = (x, y, isMove) => !isMove && isOn(x, y) && (isApproved = true);
  approveButton.hidden = false;
  approveButton.onclick = () => (isApproved = true);
  const began = film.time;
  void film.until(() => {
    if (act === "box") lay();
    const { x, y, w, h } = stage.button();
    Object.assign(approveButton.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px`, borderRadius: "8px" });
    S.slab.press = isApproved ? S.slab.press * 0.97 : 0.45 + 0.4 * Math.sin((film.time - began) * 3.2);
    return act !== "box";
  });
  film.idle = 0;
  await film.until(() => isApproved && film.time - began > 0.6, 8.5);
  isApproved = true;
  S.slab.press = 2.2;
  approveButton.hidden = true;
  S.touched = undefined;
  sound.note("wood", 57, { loud: 0.3 });
  sound.note("bowl", 62, { loud: 0.3, late: 0.08, wet: 0.9 });
  sound.note("glass", 81, { loud: 0.1, late: 0.2, wet: 0.9 });
  ring(1.9, 0.9);
  await film.during(0.7, (k) => (S.charge = Math.max(S.charge, 0.7 * Math.sin(k * Math.PI))));
  // The light goes over the slab once more, and there are the ones who live in this box: Nora, and Plumb with its few kinds.
  await film.during(1.5, (k) => (S.slab.changed = smoother(k)));
  await said;
  await film.wait(3.6);
  void film.during(1.2, (k) => (S.slab.come = 1 - smooth(k)));
  S.atTo = [0, 0.16];
  S.distTo = tall ? 7 : 4.9;
  await film.wait(1.2);
}
async function away() {
  act = "away";
  Object.assign(may, { turn: false, hold: false });
  sound.mood("home", { loud: 0.4, open: 700, seconds: 3 });
  void film.during(2, (k) => (S.curlTo = S.rest = 0.3 * smooth(k)));
  await film.wait(0.6);
  void film.during(3, (k) => ((S.core = 1 + 1.4 * smooth(k * 3)), (S.light = 1)));
  await words.end({ from: () => stage.core() });
  act = "over";
}

document.fonts?.load?.("400 24px Fraunces").catch(() => {});
film.start();
globalThis.film = Object.assign(film, {
  S, stage, keys, events, words,
  auto: (what) => (auto = what),
  /** For the tour: runs until an act begins, or a question is asked. */
  async to(test, most = 240) {
    film.isBlind = true;
    let isFound = false;
    for (let t = 0; t < most && !(isFound = Boolean(test())); t += 0.05) await film.run(0.05, 0.05);
    film.isBlind = false;
    return isFound;
  },
});
Object.defineProperties(film, { act: { get: () => act }, asking: { get: () => asking?.key } });
await wake();
await mine();
const first = await knock();
await consent(first);
await night();
await crowd();
await never();
await box();
await away();
void signing;
