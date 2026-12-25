// Say Something. How do others know that a sentence is mine? A post anybody can bend, and a lantern whose knot comes undone.
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, outBack, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { place as placeStar, opening } from "../../shared/together/star.js";
import { sound } from "../../shared/together/sound.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import * as bay from "./bay.js";
import { KNOT, Lantern, PAGE, WIDE } from "./lantern.js";
import { FONTS, SPOKEN, voicesOf } from "./lines.js";
import { bytesToHex, createKey, hexToBytes, holds, npub, sign } from "./nostr.js";
import { createDevice, createPointer, createPost, createPrints, createWindow, make, photograph } from "./post.js";
import * as shore from "./shore.js";
import { hear } from "./sounds.js";
import * as stage from "./stage.js";
import { createThreads } from "./threads.js";
import times from "./voice.json";

const { camera, canvas, focus, shift, touchWater, world } = stage;
const $ = (id) => document.getElementById(id);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
await Promise.all(FONTS.map((name) => document.fonts.load(`40px "${name}"`, "Aäőßé").catch(() => [])));

const film = createFilm({ step, draw: (dt) => film.isBlind || stage.draw(dt), resize });
let act;
let spokenBy;
const words = createWords(film, sound, SPOKEN, (language) => act && relabel(language));
const teller = createTeller(film, sound, words, times);
const STEPS = ["s1", "s2", "s3"];

/** Says a line. `at(n, more)` waits for its sentence n (0 is the first), and `more` seconds longer. */
function tell(key, options) {
  const since = film.time;
  const text = words.of(key);
  const starts = [0, ...[...text.matchAll(/[.?!:] /g)].map((found) => found.index + 2)];
  const long = times[words.language][key];
  const done = teller.tell(key, options);
  return { done, at: (n, more = 0) => film.until(() => film.time >= since + (starts[n] / text.length) * long + more) };
}

// ------------------------------------------------------------------------------------------------ lanterns and their words

const mine = new Lantern();
const copies = [new Lantern(), new Lantern()];
const all = [mine, ...copies];
for (const one of copies) one.show(false);
mine.light = 0;
mine.uniforms.open.value = 0;
const threads = createThreads(mine);

const cellsOf = (text) => [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text)].map((one) => one.segment);
const key = createKey();
/** What a lantern carries: { event, first, now }. The film never keeps a "right" or "wrong" of its own; it asks the signature. */
const said = new Map();
const isWhole = (lantern) => {
  const { event, now } = said.get(lantern);
  return holds(event, now.join(""));
};

/** Winds the thread into the knot, strand by strand, or lets it go. */
function thread(one, isClosed) {
  one.strands.forEach((strand, i) => void film.wait(isCalm ? 0 : i * (isClosed ? 0.045 : 0.085)).then(() => {
    if (one.isClosed !== isClosed) return;
    strand.to = isClosed ? 1 : 0;
    if (!isClosed) strand.speed -= 5;
    hear.strand(i, isClosed);
  }));
}
/** Runs the real check. The knot follows what it says. */
function check(one) {
  const isRight = isWhole(one);
  const { event, now } = said.get(one);
  film.checks = (film.checks ?? 0) + 1;
  if (isRight === one.isClosed) return isRight;
  one.isClosed = isRight;
  one.lead(hexToBytes(event.sig));
  thread(one, isRight);
  if (isRight) {
    void film.wait(0.3).then(() => {
      if (!one.isClosed) return;
      hear.closed();
      shine(one);
    });
  } else void film.wait(0.42).then(() => !one.isClosed && hear.out());
  $("told").textContent = words.of(isRight ? "holds" : "broken")({ text: now.join("") });
  return isRight;
}
function shine(one) {
  one.knot.material.uniforms.pulse.value = 0;
  one.glow = 1.55;
}

const NEAR = { a: "eou", e: "aio", i: "aou", o: "aeu", u: "aoi", ä: "aü", ö: "oü", ü: "uö", n: "mr", m: "nw", r: "tn", t: "wrd", l: "tk", s: "zr", d: "bt", b: "dh", h: "bk", g: "qj", w: "vm", v: "wr", k: "hl", f: "tl", c: "eo", p: "bg", y: "vj", j: "yi", z: "sr", x: "kz", q: "gp" };
function another(letter) {
  const low = letter.toLowerCase();
  const from = NEAR[low] ?? "!?,";
  const next = from[Math.floor(Math.random() * from.length)];
  return letter === low ? next : next.toUpperCase();
}
/** One letter is wiped away and another one written. Without `to` a changed letter goes back, and a right one becomes something else. */
function change(one, i, to) {
  const { first, now } = said.get(one);
  if (first[i] === undefined || first[i] === " ") return;
  now[i] = to ?? (now[i] !== first[i] ? first[i] : i === spoken.at ? spoken.to : another(first[i]));
  one.write([...now], { soak: i });
  one.uniforms.written.value = 9;
  hear.wipe();
  check(one);
}
const changed = (one) => {
  const { first, now } = said.get(one);
  return first.map((letter, i) => (letter === now[i] ? -1 : i)).filter((i) => i >= 0);
};
/** The sentence of the film, in the language in which it began. */
let spoken;

// ------------------------------------------------------------------------------------------------ the voices of the bay

const voices = [];
const signing = [];
function startVoices(language) {
  spokenBy = language;
  signing.length = 0;
  voicesOf(language).forEach((voice, i) => signing.push([i, voice]));
}
/** One signature after the other, a few in every second, so that nobody waits for forty-eight. */
function signNext() {
  const next = signing.shift();
  if (!next) return;
  const [i, { text, by, hand }] = next;
  const own = createKey();
  const event = sign(own, text);
  voices[i] = { event, by: by ?? `${npub(own.pubkey).slice(0, 12)}…`, hand, cells: cellsOf(text) };
  bay.drawVoice(i, { ...voices[i], sig: hexToBytes(event.sig) });
}

// ------------------------------------------------------------------------------------------------ the eye

const HALF = 0.46;
/**
 * A picture of something `tall` metres high that fills `fill` of the height of the window and stands at x, y (-1 to 1) in it.
 * The lens is shifted for that, so that the horizon stays straight.
 */
const frame = ({ at, fill, x = 0, y = 0, up = 0.3, turn = 0, fov = 30, tall = HALF * 2, open = 1, near = 0 }) => {
  const target = at.clone();
  const far = tall / 2 / (Math.tan((fov * Math.PI) / 360) * fill);
  const pos = target.clone().add(V(Math.sin(turn) * far, up * far * 0.3, Math.cos(turn) * far));
  return { pos, target, fov, x, y, focus: far - WIDE + near, open };
};
const middle = () => mine.group.position.clone().add(V(0, HALF, 0));

let eye = { from: undefined, to: undefined, k: 1 };
const isLow = () => innerHeight < 460;
const pick = (tall, wide, low = wide) => (film.isTall ? tall : isLow() ? low : wide);
const TURN = V(12.5, 7.4, -9.5);
/** Where the three sit in their boats and check. */
const CHECK = V(12.6, 0, -25);
const shots = {
  post: () => frame({ at: V(0, 0.3, 0), fill: pick(0.36, 0.44, 0.5), x: 0, y: pick(-0.12, -0.2, -0.16), up: 0.32, fov: pick(38, 32) }),
  first: () => frame({ at: V(0, 0.76, 0), fill: pick(0.38, 0.52, 0.56), x: 0, y: pick(0.18, 0.2, 0.24), up: 0.32, fov: pick(38, 32) }),
  read: () => frame({ at: middle(), fill: pick(0.36, 0.52, 0.52), x: 0, y: pick(0.22, 0.24, 0.17), up: 0.26, fov: pick(36, 30) }),
  away: () => frame({ at: middle().add(V(0, -0.1, 0)), fill: pick(0.13, 0.19), x: pick(0.1, 0.16), y: 0.12, up: 0.42, turn: 0.16, fov: 34, open: 0.7 }),
  other: () => frame({ at: middle(), fill: pick(0.36, 0.52, 0.52), x: 0, y: pick(0.18, 0.24, 0.17), up: 0.2, turn: -0.22, fov: pick(36, 30) }),
  check: () => frame({ at: CHECK.clone().add(V(0, 0.95, 0)), tall: 2, fill: pick(0.25, 0.39, 0.48), y: pick(0.14, 0.12, 0.1), up: pick(1.75, 0.5, 0.45), fov: pick(38, 30), open: 0.5, near: 0.2 }),
  bay: () => ({ pos: TURN.clone(), target: V(TURN.x + 1.5, TURN.y - 0.55, TURN.z - 40), fov: pick(58, 44, 40), x: 0, y: pick(-0.02, -0.06), focus: 8, open: 0.6 }),
};
eye.to = shots.post;
const go = (name, seconds) => {
  // A picture that follows the lantern goes on following it while the next one comes.
  const still = eye.k < 1 ? now() : undefined;
  const last = eye.to;
  eye = { from: still ? () => still : last, to: shots[name], name, k: seconds ? 0 : 1, seconds };
};
function now() {
  const { k } = eye;
  const goal = eye.to();
  if (k >= 1 || !eye.from) return goal;
  const from = eye.from();
  const e = smoother(k);
  const part = (a, b) => mix(a, b, e);
  return { pos: from.pos.clone().lerp(goal.pos, e), target: from.target.clone().lerp(goal.target, e), fov: part(from.fov, goal.fov), x: part(from.x, goal.x), y: part(from.y, goal.y), focus: part(from.focus, goal.focus), open: part(from.open, goal.open) };
}
/** While a lantern is close, the lens is sharp on it. */
let [near, nearTo] = [0, 0];
const CLOSE = 2.7;
function look(time) {
  const { pos, target, fov, x, y, focus: at, open } = now();
  const breath = pos.distanceTo(target) * 0.0035 * (isCalm ? 0 : 1);
  camera.position.copy(pos).add(V(Math.sin(time * 0.31) * breath, Math.sin(time * 0.23 + 1) * breath * 0.7, 0));
  camera.fov = fov;
  camera.lookAt(target);
  shift.x = -x;
  shift.y = -y;
  focus.at.value = mix(at, CLOSE - WIDE, smooth(near));
  focus.open.value = mix(open, 1.1, smooth(near));
  stage.aim();
}
const project = (v) => {
  const p = v.clone().project(camera);
  return { x: ((p.x + 1) / 2) * film.W, y: ((1 - p.y) / 2) * film.H };
};
/** The point in the world that stands at x, y (parts of the window) and so far away. */
const inWindow = (x, y, far) => {
  const to = V(x * 2 - 1, 1 - y * 2, 0.5).unproject(camera).sub(camera.position).normalize();
  return to.multiplyScalar(far / to.dot(camera.getWorldDirection(V(0, 0, 0)))).add(camera.position);
};
const spotOn = (one, x, y) => project(one.group.localToWorld(V(x, y, WIDE)));
/** The star that the lantern takes in, in pixels. */
const flame = () => ({ ...project(mine.group.position.clone().add(V(0, 0.24, 0))), size: Math.max(26, film.H * 0.05) });

/** Sends a lantern to a place that may move. It stays there until it is sent on. */
function fly(one, goal, seconds, { arc = 0.35, turn = 0 } = {}) {
  const way = { from: one.at.clone(), goal, k: 0, seconds: isCalm ? Math.min(seconds, 1.6) : seconds, arc, turn: [one.turn, turn] };
  one.way = way;
  return film.until(() => way.k >= 1 || one.way !== way);
}
function stepWay(one, dt) {
  const { way } = one;
  if (!way) return;
  way.k = Math.min(1, way.k + dt / way.seconds);
  const e = smoother(way.k);
  one.at.lerpVectors(way.from, way.goal(), e);
  one.at.y += Math.sin(e * Math.PI) * way.arc;
  one.turn = mix(way.turn[0], typeof way.turn[1] === "function" ? way.turn[1]() : way.turn[1], e);
}
const facing = (one) => () => Math.atan2(camera.position.x - one.at.x, camera.position.z - one.at.z);

// ------------------------------------------------------------------------------------------------ what stands in the picture

const photos = photograph(["jonas", "ida", "tomas"]);
const post = createPost(photos);
const pointer = createPointer();
const device = createDevice();
const pulse = make("div", "pulse");
document.body.append(pulse);

/** Words that belong to a thing in the picture: `put` says where the thing is, `lines` what stands there, read again when the language changes. */
const labels = [];
/** The browser has to have seen it without light once, or it would not fade in. */
const appear = (box) => (box.getBoundingClientRect(), box.classList.add("shown"));
function label(put, lines, className = "", side = "") {
  const box = make("p", `ask ${className}`);
  box.dataset.side = side;
  document.body.append(box);
  const one = { box, put, lines };
  labels.push(one);
  fill(one);
  layLabels();
  appear(box);
  return one;
}
function fill({ box, lines }) {
  box.replaceChildren(...lines().map((text, i) => make(i ? "small" : "b", "", text)));
}
function quiet(...gone) {
  for (const one of gone) {
    if (!one || one.isGone) continue;
    one.isGone = true;
    one.box.classList.remove("shown");
    setTimeout(() => (one.box.remove(), labels.splice(labels.indexOf(one), 1)), 600);
  }
}
function layLabels() {
  for (const { box, put } of labels) {
    const { x, y } = put();
    const wide = box.offsetWidth;
    const by = { left: 0, right: 1 }[box.dataset.side] ?? 0.5;
    const left = clamp(x - wide * by, 14, Math.max(14, film.W - wide - 14));
    box.style.transform = `translate(${left}px, ${y}px) translate(0, -50%)`;
  }
}
/** Beside the lantern where there is room, above and below it on a phone. */
const besideWords = () => (film.isTall ? { x: film.W / 2, y: spotOn(mine, 0, 0.915).y - 24 } : { x: spotOn(mine, WIDE, 0.6).x + 34, y: spotOn(mine, 0, 0.62).y });
const besideKnot = () => (film.isTall ? { x: film.W * 0.45, y: spotOn(mine, 0, 0).y + 36 } : { x: spotOn(mine, -WIDE, KNOT).x - 34, y: spotOn(mine, 0, KNOT).y });
/** On a phone, where nothing else is there: under the end of the thread. */
const underKnot = () => (film.isTall ? { x: film.W / 2, y: spotOn(mine, 0, 0).y + 92 } : besideKnot());
const wideSide = (side) => (film.isTall ? "" : side);

/** Where the phone with the key lies. */
const deviceAt = () => (film.isTall ? { x: film.W * 0.76, y: spotOn(mine, 0, 0).y + 48 } : { x: spotOn(mine, WIDE, KNOT).x + (isLow() ? 96 : 130), y: spotOn(mine, 0, KNOT).y + (isLow() ? 14 : 34) });
const phone = { at: deviceAt, light: 0, to: 0, power: 1, fixed: undefined };

let ringAt = -1;
function layPage(dt, time) {
  phone.light = follow(phone.light, phone.to, dt, 4);
  const { x, y } = phone.fixed ?? phone.at();
  device.style.opacity = phone.light;
  device.style.visibility = phone.light < 0.01 ? "hidden" : "visible";
  device.style.transform = `translate(${x}px, ${y + (1 - phone.light) * 30}px) rotate(${8 + Math.sin(time * 0.7) * (isCalm ? 0 : 1.2)}deg)`;
  device.style.setProperty("--power", phone.power.toFixed(3));
  if (ringAt >= 0) {
    const at = project(mine.spotOf(ringAt));
    pulse.style.transform = `translate(${at.x}px, ${at.y}px)`;
  }
  pulse.classList.toggle("shown", ringAt >= 0);
  mine.uniforms.wet.value.copy(mine.boxOf(Math.max(0, ringAt)));
  mine.uniforms.wetness.value = follow(mine.uniforms.wetness.value, ringAt < 0 ? 0 : 0.6 + 0.5 * Math.sin(time * 4), dt, 6);
  const { box, k } = postAt;
  if (k > 0) {
    const calm = isCalm ? 0 : 1;
    const small = isLow() ? 0.92 : 1;
    const top = film.H * pick(0.15, 0.17, 0.16);
    box.style.opacity = smooth(k * 1.6);
    box.style.transform = `perspective(1100px) translate(0, ${top + (1 - outCubic(k)) * 60 + Math.sin(time * 0.8) * 3 * calm}px) rotateY(${Math.sin(time * 0.42) * 3.4 * calm}deg) rotateX(${2 + Math.sin(time * 0.57) * 1.6 * calm}deg) rotateZ(${-0.8 + Math.sin(time * 0.35) * 0.5 * calm}deg) scale(${small})`;
  } else box.style.opacity = 0;
  windows.forEach((one) => one.lay?.(one.box, dt));
  layPrints();
  layLabels();
}
const postAt = { box: post.box, k: 0 };

// ------------------------------------------------------------------------------------------------ the touch

const ray = new THREE.Raycaster();
/** Which letter of the lantern is under the finger, or none. */
function letterAt(x, y) {
  ray.setFromCamera(new THREE.Vector2((x / film.W) * 2 - 1, 1 - (y / film.H) * 2), camera);
  const back = mine.group.matrixWorld.clone().invert();
  const [from, to] = [ray.ray.origin.clone().applyMatrix4(back), ray.ray.direction.clone().transformDirection(back)];
  const k = (WIDE * 0.985 - from.z) / to.z;
  if (!(k > 0)) return -1;
  const [px, py] = [(from.x + to.x * k) / (PAGE.half * 2) + 0.5, (from.y + to.y * k - PAGE.low) / (PAGE.half * 2)];
  const { now, first } = said.get(mine);
  let best = { cost: 0.2, i: -1 };
  now.forEach((_, i) => {
    if (first[i] === " ") return;
    const box = mine.boxOf(i);
    const off = Math.hypot(Math.max(0, box.x - px, px - box.z), Math.max(0, box.y - py, py - box.w));
    const cost = off + Math.hypot((box.x + box.z) / 2 - px, (box.y + box.w) / 2 - py) * 0.1;
    if (cost < best.cost) best = { cost, i };
  });
  return best.i;
}
let canChange = false;
function touch(i) {
  if (!canChange || i < 0) return;
  film.touched();
  film.hand = (film.hand ?? 0) + 1;
  change(mine, i);
}
canvas.addEventListener("pointerdown", (event) => canChange && touch(letterAt(event.clientX, event.clientY)));
canvas.addEventListener("pointermove", (event) => (canvas.style.cursor = canChange && letterAt(event.clientX, event.clientY) >= 0 ? "pointer" : ""));
$("letters").onclick = () => touch(spoken.at);
let hasKeyboard = false;
addEventListener("keydown", () => (hasKeyboard = true), { capture: true });
function placeButton() {
  const button = $("letters");
  if (button.hidden === canChange) {
    button.hidden = !canChange;
    if (canChange && hasKeyboard) button.focus();
  }
  if (!canChange) return;
  const [a, b] = [spotOn(mine, -WIDE, 0.86), spotOn(mine, WIDE, PAGE.low)];
  Object.assign(button.style, { left: `${a.x}px`, top: `${a.y}px`, width: `${b.x - a.x}px`, height: `${b.y - a.y}px` });
}

/** The person changed the language in the middle of the film. What is already signed stays as it was signed. */
function relabel(language) {
  $("letters").setAttribute("aria-label", words.of("tap"));
  pointer.call(words.of("stranger"));
  labels.forEach(fill);
  for (const one of windows) one.name?.replaceChildren(words.of("apps")[one.app]), one.ask?.replaceChildren(words.of("give"));
  if (language !== spokenBy) startVoices(language);
  if (["open", "post"].includes(act) && spoken?.language !== language) {
    spoken = { ...words.of("sentence"), language };
    post.fill({ ...spoken, ago: words.of("ago"), record: words.of("record"), replies: words.of("replies") });
  }
}

// ------------------------------------------------------------------------------------------------ the three who check

const crew = shore.others.slice(0, 3).map((boat, i) => ({ boat, lantern: [copies[0], mine, copies[1]][i], person: boat.people[0] }));
function placeBoats() {
  const wide = [[-2.95, 0.4, 0.2], [-0.45, -0.5, 0], [2.1, 0.4, 0.12]];
  const tall = [[-0.75, 3.5, 0.12], [0.2, 0.1, -0.12], [-0.75, -3.6, 0.1]];
  crew.forEach(({ boat }, i) => {
    const [x, z, turn] = pick(tall, wide)[i];
    boat.mesh.position.x = CHECK.x + x;
    boat.mesh.position.z = CHECK.z + z;
    boat.turn = -Math.PI / 2 + turn;
  });
}
/** Each has a phone of their own in the hand. */
for (const { person } of crew) {
  const slab = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.165, 0.011), new THREE.MeshBasicMaterial({ color: 0x0a1026 }));
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.15), new THREE.MeshBasicMaterial({ color: 0xffd9a0 }));
  glass.position.z = 0.0062;
  slab.add(shell, glass);
  slab.scale.setScalar(1.35);
  slab.position.set(0, 0.05, 0.02);
  person.hold(slab, "right");
}

// ------------------------------------------------------------------------------------------------ every step

const night = { dusk: 1, many: 0, wave: 0 };
/** How tight the thread is drawn while it is tied, 0 to 1. */
let pulled = 0;
function step(dt, time) {
  world.time.value = time;
  world.dusk.value = night.dusk;
  world.many.value = night.many;
  bay.swarm.uniforms.wave.value = night.wave;
  if (act && Math.floor(time * 7) !== Math.floor((time - dt) * 7)) signNext();
  if (Math.floor(time) !== Math.floor(time - dt)) hear.shore();
  if (eye.k < 1) eye.k = Math.min(1, eye.k + dt / eye.seconds);
  near = follow(near, nearTo, dt, 2.6);
  for (const one of all) {
    stepWay(one, dt);
    const uniforms = one.knot.material.uniforms;
    one.glow = follow(one.glow ?? 1, 1, dt, 1.6);
    if (one.isClosed !== undefined) {
      one.lit = follow(one.lit ?? 1, one.isClosed ? 1 : 0, dt, one.isClosed ? 6 : 4.5);
      one.light = one.lit * one.glow * (one.fade ?? 1);
      uniforms.shine.value = follow(uniforms.shine.value, one.isClosed ? 1 : 0, dt, 5);
    }
    one.step(dt, time);
  }
  // The lights that fall on wood, reeds and people.
  [[mine, 0], [copies[0], 1], [copies[1], 3]].forEach(([one, i]) => {
    world.lightAt.value[i].copy(one.group.position).add(V(0, 0.32, 0));
    world.lightIs.value[i].set(1, 0.43, 0.13).multiplyScalar(one.isShown ? one.uniforms.power.value * 0.5 : 0);
  });
  world.lightIs.value[2].set(1, 0.42, 0.12).multiplyScalar(0.34 + 0.012 * Math.sin(time * 8));
  shore.warm.position.copy(world.lightAt.value[0]);
  shore.warm.intensity = 1.5 * mine.uniforms.power.value;
  shore.step(dt, time);
  look(time);
  layPage(dt, time);
  placeButton();
}
let hungFor;
function resize(size) {
  stage.resize(size);
  if (hungFor === film.isTall) return;
  hungFor = film.isTall;
  placeBoats();
  const { pos, target, fov } = shots.bay();
  // Where the app windows and the lantern of the end will stand, no other one is near.
  bay.hang({ position: pos, target, fov, aspect: film.W / film.H }, { many: film.isTall ? 1100 : 1700, free: film.isTall ? [[-0.95, 0.95, -0.25, 0.95]] : [[-0.8, 0.8, -0.32, 0.86]] });
  bay.show(night.wave > 0);
}

// ------------------------------------------------------------------------------------------------ the film

const HERE = V(0, 0.42, 0);
const THERE = V(12.5, 0.55, -17.5);
const windows = [];

/** The thing everybody knows: a post, and nobody can see that it was bent. */
async function problem() {
  shore.growReeds([
    [1.62, 1.25, 30, 0.3, 1.5, { seed: 3, heads: 0.3 }],
    [-1.9, 1.5, 12, 0.25, 0.9, { seed: 4 }],
    [4.4, -5.5, 90, 1.2, 1.8, { seed: 8 }],
    [-8, -9, 130, 2.6, 1.9, { seed: 9 }],
    [6.6, -25, 60, 0.9, 1.7, { seed: 14 }],
    [18.5, -27, 110, 1.8, 2, { seed: 15 }],
  ]);
  mine.at.set(0, 0.06, 0);
  mine.settle();
  go("post");
  sound.mood("alone", { loud: 0.25, open: 420 });
  hear.shore(1);
  act = "open";
  relabel(words.language);
  teller.ready("fake", "trust", "idea");
  // The star lies down in the folded paper on the water and waits there.
  await opening(film, { to: flame, hold: 0.7, seconds: 1.4, stays: true });
  touchWater(0, 0.3, 1);
  hear.drop(0.8);
  void film.during(1.2, (k) => {
    mine.light = 0.55 * smooth(k);
    placeStar({ ...flame(), light: 1 - smooth(k * 1.6) });
  });
  act = "post";
  hear.slip();
  sound.note("paper", 62, { loud: 0.2, late: 0.2 });
  void film.during(0.9, (k) => (postAt.k = k));
  await film.wait(1.6);
  const fake = tell("fake", { rest: 0.5 });
  const { at, to } = spoken;
  const mark = (query) => post.part(query).classList.add("lit");
  void film.wait(0.2).then(() => mark(".name"));
  void film.wait(1.1).then(() => mark(".face"));
  await film.wait(1.3);
  // Somebody else's pointer comes and writes over one letter.
  const goal = () => post.spot(at);
  pointer.show(true);
  await film.during(1.1, (k) => {
    const e = smoother(k);
    const { x, y } = goal();
    pointer.put(mix(film.W * 0.9, x + 4, e), mix(y + film.H * 0.2, y + 6, e));
  });
  await film.during(0.24, (k) => pointer.put(goal().x + 4, goal().y + 6, Math.sin(k * Math.PI)));
  post.change(at, to);
  film.forged = true;
  hear.wipe();
  hear.touch();
  sound.mood("tense", { loud: 0.3, open: 420, seconds: 0.8 });
  post.part(".name").classList.remove("lit");
  post.part(".face").classList.remove("lit");
  await fake.at(1, 0.5);
  const from = { ...pointer.at };
  await film.during(1.3, (k) => pointer.put(mix(from.x, film.W * 0.86, smoother(k)), from.y + film.H * 0.16 * smoother(k)));
  pointer.show(false);
  await fake.done;

  const trust = tell("trust", { rest: 0.6 });
  await film.wait(1.0);
  post.part(".record").classList.add("out");
  hear.slip();
  await trust.at(1, -0.5);
  post.part(".record").classList.remove("out");
  hear.slip();
  // To everybody else it looks like any other post.
  post.box.classList.add("trusted");
  const replies = post.box.querySelectorAll(".reply");
  for (const [i, reply] of [...replies].entries()) {
    await film.wait(i ? 0.75 : 0.35);
    reply.classList.add("out");
    post.count(12 + (i + 1) * 17, i + 1);
    sound.note("wood", 74 + i * 4, { loud: 0.12, wet: 0.4, pan: i ? -0.3 : 0.3 });
  }
  void film.during(2, (k) => post.count(46 + Math.round(214 * k * k), 2 + Math.round(27 * k * k)));
  await trust.done;
}

/** The folded paper stands up. */
async function idea() {
  act = "idea";
  teller.ready("stepOne", "stepTwo");
  go("first", 2.6);
  void film.during(1, (k) => (postAt.k = 1 - k));
  sound.mood("night", { loud: 0.42, open: 620 });
  const line = tell("idea", { rest: 0.35 });
  await film.wait(0.5);
  touchWater(0, 0.3, 1);
  sound.air({ from: 300, to: 900, seconds: 1.1, loud: 0.06 });
  sound.note("paper", 62, { loud: 0.2, late: 0.2 });
  sound.note("paper", 69, { loud: 0.16, late: 0.5 });
  void film.during(1.5, (k) => (mine.light = mix(0.55, 1, smooth(k))));
  await film.during(isCalm ? 0.8 : 1.9, (k) => {
    const e = outCubic(k);
    mine.uniforms.open.value = clamp(e + Math.sin(k * Math.PI) * 0.05);
    mine.at.y = 0.06 + 0.26 * smoother(k);
  });
  const here = label(underKnot, () => [words.of("proof")], "gold", wideSide("right"));
  sound.note("glass", 74, { loud: 0.1, wet: 0.9 });
  await film.during(0.8, (k) => (mine.knot.material.uniforms.shine.value = Math.sin(k * Math.PI) * 0.9));
  await line.done;
  quiet(here);
}

/** Step one: words, a key, and the real signature that leads the thread. */
async function signIt() {
  act = "sign";
  teller.steps(STEPS, 1);
  go("read", 1.8);
  const cells = cellsOf(spoken.text);
  said.set(mine, { event: undefined, first: cells, now: [...cells] });
  const line = tell("stepOne", { rest: 0.3 });
  mine.uniforms.written.value = -0.1;
  mine.write(cells, { by: "Jonas Weidt" });
  const seconds = 1.7;
  cells.forEach((letter, i) => (hear.pen((i / cells.length) * seconds), hear.letter(letter, { late: (i / cells.length) * seconds, loud: 0.2, pan: ((i % 9) - 4) * 0.06 })));
  void film.during(2.4, (k) => (mine.at.y = mix(0.32, HERE.y, smoother(k))));
  const yours = label(besideWords, () => [words.of("yours")], "", wideSide("left"));
  await film.during(seconds, (k) => (mine.uniforms.written.value = k * 1.02));
  mine.uniforms.written.value = 9;

  // The phone takes the end of the thread and draws it tight.
  phone.to = 1;
  const secret = label(() => { const at = phone.fixed ?? phone.at(); return film.isTall ? { x: at.x, y: at.y + 84 } : { x: at.x + (isLow() ? 40 : 54), y: at.y + 6 }; }, () => [words.of("device")], "gold", wideSide("left"));
  await film.wait(0.4);
  const event = (said.get(mine).event = film.event = sign(key, cells.join("")));
  mine.lead(hexToBytes(event.sig));
  const start = mine.bead.position.clone();
  const reach = () => { const { x, y } = phone.at(); return inWindow(x / film.W, y / film.H, camera.position.distanceTo(mine.group.position) - 0.32); };
  await film.during(1.5, (k, t) => {
    const e = smoother(clamp(k * 2));
    mine.hold = start.clone().lerp(reach(), e);
    const before = pulled;
    pulled = smooth((k - 0.35) / 0.65);
    hear.pull(pulled, (pulled - before) * 40);
    phone.power = 1 + pulled * 0.9;
    mine.strands.forEach((strand, i) => (strand.to = clamp(pulled * 1.1 - i * 0.03) * 0.86));
    void t;
  });
  hear.pull(0, 0);
  mine.isClosed = false;
  mine.lit = 1;
  if (!check(mine)) throw new Error("The signature of the film does not hold");
  touchWater(0, 0.2, 1.3);
  sound.mood("warm", { loud: 0.62, open: 1100, seconds: 0.6 });
  await film.wait(0.35);
  mine.hold = undefined;
  void film.during(0.8, (k) => (phone.power = mix(1.9, 1, k)));
  await line.at(1, 0.1);
  quiet(yours);
  const knot = label(besideKnot, () => [words.of("signature")], "gold", "right");
  await line.at(2);
  secret.lines = () => [words.of("secret"), words.of("stays")];
  fill(secret);
  void film.during(1.4, (k) => (phone.power = 1 + 1.1 * Math.sin(k * Math.PI)));
  await line.done;
  quiet(knot);
  return secret;
}

/** The sentence goes out into the world. The key stays. */
async function travel(secret) {
  act = "travel";
  teller.ready("why", "stepThree");
  sound.mood("open", { loud: 0.5, open: 900, seconds: 2 });
  sound.theme("paper", { beat: 0.62, loud: 0.12, answer: false, wet: 0.9 });
  shore.jonas.lookAt(mine.group);
  phone.fixed = phone.at();
  go("away", 2.2);
  void film.wait(0.8).then(() => shore.jonas.over("wave", 1));
  void film.wait(4).then(() => (shore.jonas.over(null), shore.jonas.lookAt(null)));
  void film.wait(2.4).then(() => (quiet(secret), (phone.to = 0)));
  const way = new THREE.CatmullRomCurve3([HERE, V(-0.15, 1.05, -1.1), V(1.6, 1.4, -5), V(8.2, 1.0, -12), THERE]);
  let ring = 0;
  void film.wait(2.6).then(() => go("other", 3.2));
  await film.during(isCalm ? 4.4 : 5.9, (k, t) => {
    const e = smoother(clamp((k - 0.06) / 0.94));
    mine.at.copy(way.getPoint(e));
    mine.tilt.set(-0.1 * Math.sin(k * Math.PI), -0.05 * Math.sin(k * Math.PI));
    mine.turn = -0.22 * smooth(k);
    night.dusk = mix(1, 0.72, smooth(k));
    if (t > ring) (ring += 1.2), touchWater(mine.at.x, mine.at.z, 0.35);
  });
}

/** Step two: one letter, changed by a finger or by a stranger. */
async function bend() {
  act = "bend";
  teller.steps(STEPS, 2);
  sound.mood("night", { loud: 0.36, open: 560 });
  canChange = true;
  ringAt = spoken.at;
  const tap = label(() => besideWords(), () => [words.of("tap")], "", wideSide("left"));
  const isBent = () => changed(mine).length > 0;
  await film.until(isBent, 1.6);
  const line = tell("stepTwo", { rest: 0.2 });
  // Whoever only watches sees the stranger do it, while it is said.
  await film.until(isBent, 2.4);
  if (!isBent()) {
    const goal = () => project(mine.spotOf(spoken.at));
    pointer.show(true);
    await film.during(1, (k) => {
      const e = smoother(k);
      pointer.put(mix(film.W * 0.92, goal().x + 4, e), mix(goal().y + film.H * 0.2, goal().y + 6, e));
      if (isBent()) pointer.show(false);
    });
    if (!isBent()) {
      await film.during(0.24, (k) => pointer.put(goal().x + 4, goal().y + 6, Math.sin(k * Math.PI)));
      if (!isBent()) change(mine, spoken.at);
      film.byStranger = true;
    }
  }
  ringAt = -1;
  quiet(tap);
  sound.mood("alone", { loud: 0.12, open: 300, seconds: 0.4 });
  void film.wait(1.1).then(() => pointer.show(false));
  await film.wait(0.9);
  const fails = label(underKnot, () => (isBent() ? [words.of("fails")] : [words.of("signature")]), "bad", wideSide("right"));
  // The letter can be put back and changed again, and the knot says each time what the check says.
  let was = true;
  void film.until(() => {
    if (was !== isBent()) (was = isBent()), fails.box.classList.toggle("bad", was), fails.box.classList.toggle("gold", !was), fill(fails);
    return fails.isGone;
  });
  await line.done;
  await film.wait(1.8);
  // Somebody who is playing with the letters may go on for a while.
  if (film.hand) await film.until(() => film.idle > 2.2, 8);
  canChange = false;
  canvas.style.cursor = "";
  quiet(fails);
}
function restore() {
  const { first, now } = said.get(mine);
  const [i] = changed(mine);
  if (i === undefined) return;
  now.splice(0, now.length, ...first);
  mine.write([...first], { soak: i });
  mine.uniforms.written.value = 9;
  hear.wipe();
  check(mine);
}

/** Every letter has its thread in the knot. */
async function why() {
  act = "why";
  restore();
  sound.mood("warm", { loud: 0.5, open: 1000, seconds: 0.8 });
  await film.wait(0.55);
  threads.lay();
  const line = tell("why", { rest: 0.4 });
  const [i, to] = spoken.more;
  // The paper steps back a little, so that the threads shine in front of it.
  void film.during(0.8, (k) => (mine.fade = mix(1, 0.42, smooth(k))));
  await film.during(times[words.language].why * 0.5, (k) => threads.run(k, (n) => sound.note("pluck", [62, 64, 66, 69, 71, 74, 76, 78][n % 8], { loud: 0.09, wet: 0.7, pan: (n % 5) * 0.2 - 0.4 })));
  film.isTied = true;
  await line.at(1, 0.15);
  change(mine, i, to);
  sound.mood("alone", { loud: 0.12, open: 300, seconds: 0.4 });
  await film.during(1.5, (k) => threads.tear(k, i));
  mine.fade = 1;
  await line.done;
}

/** Step three: three people, three phones, three checks of their own. */
async function others() {
  act = "check";
  teller.steps(STEPS, 3);
  teller.ready("name");
  restore();
  sound.mood("open", { loud: 0.5, open: 900, seconds: 1 });
  await film.wait(0.7);
  const { event, first } = said.get(mine);
  for (const one of copies) {
    one.at.copy(mine.at);
    one.turn = mine.turn;
    one.write([...first], { by: "Jonas Weidt" });
    one.write([...first]);
    one.uniforms.written.value = 9;
    one.uniforms.change.value = 1;
    one.lead(hexToBytes(event.sig));
    one.tieAll(1);
    one.isClosed = true;
    said.set(one, { event, first, now: [...first] });
    one.show(true);
    one.settle();
  }
  hear.slip();
  go("check", isCalm ? 1.2 : 2.6);
  crew.forEach(({ boat, lantern, person }, i) => {
    person.lookAt(lantern.group);
    person.over("reach", 0.55, { seconds: 0.8 });
    void fly(lantern, () => boat.mesh.position.clone().add(V(pick(0.86, 1.0), 0.62, 0.55)), 2.3 + i * 0.15, { arc: 0.5, turn: 0 });
  });
  // On the way somebody changes the copy that goes to the third.
  void film.wait(1.2).then(() => {
    const bent = [...first];
    bent[spoken.at] = spoken.to;
    said.get(copies[1]).now = bent;
    copies[1].write([...bent], { soak: spoken.at });
    copies[1].uniforms.written.value = 9;
  });
  await film.wait(1.9);
  const line = tell("stepThree", { rest: 0.9 });
  const tags = [];
  await film.wait(0.7);
  for (const [i, { lantern, person }] of crew.entries()) {
    person.lookAt(person.hand("right"));
    const isRight = check(lantern);
    if (isRight) shine(lantern), sound.note("glass", 74 + i * 4, { loud: 0.12, wet: 0.9 });
    const above = () => { const { x, y } = spotOn(lantern, 0, 0.94); return { x, y: y - (isLow() ? 24 : 34) }; };
    tags.push(label(above, () => [words.of("devices")[i], words.of(isRight ? "fits" : "changed")], isRight ? "gold" : "bad"));
    await film.wait(0.95);
    person.lookAt(lantern.group);
  }
  film.verdicts = crew.map(({ lantern }) => isWhole(lantern));
  await line.done;
  quiet(...tags);
  teller.noSteps();
}

/** The net that is there already: a thousand voices, and apps that are only windows to them. */
async function net() {
  act = "net";
  for (const { person } of crew) person.over(null), person.lookAt(null);
  sound.hush(0.5);
  hear.shore(0.15, 0.1);
  bay.show(true);
  bay.swarm.uniforms.from.value.copy(mine.at);
  go("bay", isCalm ? 2.4 : 4.6);
  // The lantern of yours, and two people you know.
  const friends = [voices[15], voices[6]];
  void film.wait(0.8).then(() => copies.forEach((one, i) => {
    const { event, cells, hand, by } = friends[i];
    one.write([...cells], { hand, by });
    one.uniforms.written.value = 9;
    one.lead(hexToBytes(event.sig));
    said.set(one, { event, first: cells, now: [...cells] });
    if (check(one)) one.tieAll(1);
  }));
  const low = isLow();
  const W = () => film.W;
  const H = () => film.H;
  /** The two app windows, in pixels: middle, width and height. */
  const place = (i) => (film.isTall ? { x: W() / 2, y: H() * (0.185 + i * 0.29), w: W() * 0.86, h: H() * 0.265 } : { x: W() * (0.275 + i * 0.45), y: H() * (low ? 0.33 : 0.36), w: W() * 0.4, h: H() * (low ? 0.56 : 0.52) });
  let side = 0;
  const seat = (n) => () => {
    const a = place(0);
    const b = place(1);
    const tall = a.h * (film.isTall ? 0.43 : 0.42);
    const far = (0.92 * H()) / (2 * Math.tan((camera.fov * Math.PI) / 360) * tall);
    const x = mix(a.x, b.x, side) + [-0.32, 0.06, 0.36][n] * a.w;
    const y = mix(a.y, b.y, side) + a.h * 0.21 - Math.sin(side * Math.PI) * H() * (film.isTall ? 0 : 0.1);
    return inWindow(x / W(), y / H(), far);
  };
  all.forEach((one, n) => void film.wait(n * 0.25).then(() => fly(one, seat(n), 4.2, { arc: 0.6, turn: facing(one) })));
  await film.wait(1.1);
  sound.thump({ note: 26, loud: 0.95, seconds: 2.6 });
  sound.mood("lift", { loud: 0.85, open: 1500, seconds: 1.2 });
  hear.many(6);
  void film.wait(0.5).then(() => sound.theme("paper", { beat: 0.78, loud: 0.5, wet: 0.95 }));
  void film.wait(0.5).then(() => sound.theme("glass", { beat: 0.78, loud: 0.07, up: 12, wet: 1 }));
  void film.during(isCalm ? 4 : 7, (k) => {
    night.wave = 760 * k ** 2.5 + 10 * k;
    night.many = smooth(k * 1.1);
    night.dusk = mix(0.72, 0.42, smooth(k));
    stage.print.flash.value = 0.05 * Math.sin(clamp(k * 3) * Math.PI);
  });
  await film.wait(2);
  const line = tell("name", { rest: 0.6 });
  void film.wait(3).then(() => sound.mood("home", { loud: 0.8, open: 1600, seconds: 1.4 }));
  await line.at(2, 1.3);
  const frames = [0, 1].map((i) => {
    const one = Object.assign(createWindow(), { app: i, k: 0 });
    one.lay = (box) => {
      const { x, y, w, h } = place(i);
      Object.assign(box.style, { width: `${w}px`, height: `${h}px`, transform: `translate(${x - w / 2}px, ${y - h / 2}px)` });
    };
    one.name.textContent = words.of("apps")[i];
    windows.push(one);
    return one;
  });
  for (const [i, one] of frames.entries()) {
    one.lay(one.box);
    appear(one.box);
    sound.note("glass", 69 + i * 5, { loud: 0.12, wet: 0.9, pan: i ? 0.4 : -0.4 });
    await film.wait(0.7);
  }
  await line.at(3, 0.2);
  const under = (ones) => () => {
    const spots = ones.map((one) => project(one.group.localToWorld(V(0, 0, 0))));
    return { x: spots.reduce((sum, spot) => sum + spot.x, 0) / ones.length, y: Math.max(...spots.map((spot) => spot.y)) + (low ? 14 : film.isTall ? 17 : 24) };
  };
  frames[0].box.classList.add("left");
  sound.air({ from: 400, to: 1200, seconds: 1.4, loud: 0.05 });
  const who = label(under([mine]), () => [words.of("who")], "gold plate");
  const known = label(under(copies), () => [words.of("contacts")], "plate");
  await film.during(isCalm ? 1 : 2.5, (k) => (side = smoother(k)));
  film.isMoved = true;
  for (const one of all) shine(one);
  sound.note("bell", 62, { loud: 0.12, wet: 0.9 });
  await line.done;
  quiet(who, known);
  for (const one of frames) one.box.classList.remove("shown", "left"), (one.box.style.opacity = 0);
  await film.wait(0.2);
  void film.wait(1).then(() => frames.forEach((one) => (one.box.remove(), windows.splice(windows.indexOf(one), 1))));
}

/** To take home: the photograph is anybody's, the knot is not. */
const prints = { box: createPrints(photos.jonas), k: 0, out: 1 };
function layPrints() {
  if (prints.k <= 0 && prints.out >= 1) return;
  const [x, y] = pick([0.5, 0.135], [0.27, 0.32], [0.24, 0.32]);
  const spread = pick(film.W * 0.2, film.W * 0.062, film.W * 0.066);
  [...prints.box.children].forEach((print, i) => {
    const k = outBack(clamp(prints.k * 2.2 - i * 0.4), 0.6);
    const off = (i - 1.5) * smooth(prints.k * 2 - 0.4);
    print.style.transform = `translate(${film.W * x + off * spread}px, ${film.H * y + Math.abs(off) * 9 + (1 - k) * 30}px) rotate(${off * 7}deg)`;
    print.style.opacity = clamp(k) * (1 - prints.out);
  });
}
async function home() {
  act = "home";
  teller.ready("take", "next");
  sound.mood("open", { loud: 0.6, open: 1000, seconds: 2 });
  copies.forEach((one, i) => void fly(one, () => inWindow(pick(0.2 + i * 0.6, 0.4 + i * 0.2), pick(-0.1, -0.1), 13), 3.2, { turn: 0 }).then(() => one.show(false)));
  nearTo = 1;
  const goal = () => inWindow(pick(0.5, 0.64, 0.66), pick(0.6, 0.6, 0.66), CLOSE * pick(1.24, 1, 0.95));
  await fly(mine, goal, 1.7, { arc: 0.1, turn: facing(mine) });
  const line = tell("take", { rest: 1.2 });
  prints.out = 0;
  void film.during(2, (k) => (prints.k = k));
  [0, 1, 2, 3].forEach((i) => hear.slip(0.1 + i * 0.32));
  await line.at(1, 0.3);
  shine(mine);
  hear.closed();
  const knot = label(() => (film.isTall ? { x: film.W / 2, y: spotOn(mine, 0, 0).y + 26 } : { x: spotOn(mine, WIDE, KNOT).x + 26, y: spotOn(mine, 0, KNOT).y }), () => [words.of("signature")], "gold", wideSide("left"));
  await line.done;
  quiet(knot);
}

/** The question of the next film: everybody would like to have the key. */
async function question() {
  act = "question";
  void film.during(0.8, (k) => (prints.out = k));
  nearTo = 0;
  sound.mood("night", { loud: 0.5, open: 760, seconds: 2 });
  void fly(mine, () => inWindow(0.5, pick(-0.2, -0.3), 9), 3, { turn: 0 });
  phone.fixed = undefined;
  phone.at = () => ({ x: film.W / 2, y: film.H * pick(0.34, 0.33, 0.34) });
  phone.to = 1;
  phone.power = 1.2;
  const mark = label(() => ({ x: film.W / 2, y: phone.at().y - (isLow() ? 62 : 82) }), () => [words.of("key")], "gold plate");
  await film.wait(0.5);
  const spots = pick([[0.27, 0.15], [0.73, 0.47], [0.27, 0.57]], [[0.21, 0.25], [0.79, 0.3], [0.27, 0.52]], [[0.2, 0.22], [0.8, 0.28], [0.24, 0.56]]);
  const line = tell("next", { rest: 0.8 });
  for (const [i, [x, y]] of spots.entries()) {
    const one = Object.assign(createWindow("asks"), { app: i, k: 0, ask: make("span", "", words.of("give")) });
    one.name.textContent = words.of("apps")[i];
    one.box.append(one.ask);
    one.lay = (box, dt = 0) => {
      one.k = Math.min(1, one.k + dt / 0.9);
      const e = 1 - outCubic(one.k);
      const breath = isCalm ? 0 : Math.sin(film.time * 0.9 + i * 2) * 4;
      const half = box.offsetWidth / 2 + 12;
      box.style.transform = `translate(${clamp(film.W * x + (x - 0.5) * e * 160, half, film.W - half)}px, ${film.H * y + breath}px) translate(-50%, -50%)`;
    };
    windows.push(one);
    one.lay(one.box);
    appear(one.box);
    sound.note("wood", 62 + i * 4, { loud: 0.2, pan: x * 2 - 1 });
    await film.wait(0.6);
  }
  await line.done;
  quiet(mark);
  for (const one of windows) one.box.classList.remove("shown");
}

async function begin() {
  await problem();
  await idea();
  const secret = await signIt();
  await travel(secret);
  await bend();
  await why();
  await others();
  await net();
  await home();
  await question();
  act = "over";
  const { sig, id } = film.event;
  const last = words.of("truth_");
  last[1] = `${last[1]} ${sig.slice(0, 16)}…${sig.slice(-8)}`;
  film.id = id;
  phone.to = 0;
  await words.end({ from: () => ({ ...phone.at(), size: 40 }) });
}

// For the tour: what is so, and where things are on the screen.
Object.assign(film, {
  letter: (i) => project(mine.spotOf(i)),
  text: () => said.get(mine)?.now.join(""),
  whole: () => ({ holds: isWhole(mine), tied: mine.tie, light: mine.light }),
  voices: () => voices.filter(Boolean).length,
  bytesToHex,
  stage,
  words,
  mine,
  copies,
  night,
  go,
  phone,
  prints,
  /** For the tour: runs until something is so. */
  async to(test, most = 90) {
    film.isBlind = true;
    let isFound = false;
    for (let t = 0; t < most && !(isFound = Boolean(test())); t += 0.1) await film.run(0.1, 0.05);
    film.isBlind = false;
    return isFound;
  },
});
Object.defineProperties(film, { act: { get: () => act }, canChange: { get: () => canChange }, spoken: { get: () => spoken }, line: { get: () => $("together-line").textContent } });
globalThis.film = film;
film.start(stage.renderer);
await film.wait(0);
await begin();
