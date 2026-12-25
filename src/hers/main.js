// Which One Was Hers? A bank statement that says too much, an envelope with carbon paper inside, a stamp that goes through, and twelve slips.
import { clamp, createFilm, isCalm, mix, outBack, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { opening, skip } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import { makeProof } from "./close.js";
import { makeDesk, SLIP_SIZE, SLIP_X, CARBON_X, STATEMENT } from "./desk.js";
import { CAST } from "./folk.js";
import { aim, effort, fit, isPlain, onScreen, print, show, still, THREE, time } from "./lens.js";
import { SPOKEN } from "./lines.js";
import { digits, envelope, newBag, stamper } from "./mint.js";
import { ground, makeField } from "./snow.js";
import { sound, stove, tone, wind } from "./tone.js";
import times from "./voice.json";

const fonts = Promise.all(["500 40px Plex Mono", "500 40px Fraunces"].map((font) => document.fonts.load(font)));
const COUNT = 12;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------------------------------------------------ the two sets
const field = makeField();
const outside = still(field, new THREE.PerspectiveCamera(44, 2, 0.5, 900), 1024, 512);
const desk = makeDesk({ backdrop: outside.texture });
const proof = makeProof(field);
/** The coin that goes from hand to hand in front of the bakery. */
const cash = field.thing(new THREE.CylinderGeometry(0.13, 0.13, 0.03, 32).rotateX(Math.PI / 2), field.stuff({ surface: "s.color = vec3(1.,.66,.24); s.metal = 1.; s.rough = .25; s.glow = vec3(1.,.55,.14) * .9;" }));
cash.visible = false;

const film = createFilm({ ...(isPlain ? { highest: effort > 6 ? 0.6 : 0.8, lowest: 0.45 } : {}), step, resize, draw: (dt) => film.isBlind || show(stage, next, blend, dt) });
const words = createWords(film, sound, SPOKEN, () => queueMicrotask(writeAll));
const teller = createTeller(film, sound, words, times);

let [stage, next, blend] = [field, null, 0];
print.dark.value = 0;
const T = () => film.isTall;
const isLow = () => film.H < 500 && !T();

/** A camera on rails: it always breathes a little, and it can be shaken. */
function rig(set) {
  const now = { at: V(0, 20, 30), to: V(0, 0, 0), fov: 38, focus: 30, open: 0.3, lift: 0 };
  const lift = (shot) => shot.lift ?? (T() ? 0.24 : isLow() ? 0.2 : 0.15);
  let shake = 0;
  let flight = 0;
  return {
    now,
    shake: (much) => (shake = isCalm ? 0 : much),
    set(shot) {
      flight++;
      now.at.copy(shot.at); now.to.copy(shot.to);
      Object.assign(now, { fov: shot.fov ?? now.fov, open: shot.open ?? now.open, focus: shot.focus ?? shot.at.distanceTo(shot.to), lift: lift(shot) });
    },
    async fly(goal, seconds, ease = smoother) {
      const mine = ++flight;
      const from = { ...now, at: now.at.clone(), to: now.to.clone() };
      await film.during(seconds, (k) => {
        if (mine !== flight) return;
        const e = ease(k);
        now.at.lerpVectors(from.at, goal.at, e);
        now.to.lerpVectors(from.to, goal.to, e);
        now.fov = mix(from.fov, goal.fov ?? from.fov, e);
        now.open = mix(from.open, goal.open ?? from.open, e);
        now.focus = mix(from.focus, goal.focus ?? goal.at.distanceTo(goal.to), e);
        now.lift = mix(from.lift, lift(goal), e);
      });
    },
    step(dt) {
      shake *= Math.exp(-dt * 9);
      const t = film.time;
      const sway = isCalm ? 0 : now.at.distanceTo(now.to) * 0.0045;
      const { camera, lens } = set;
      camera.position.copy(now.at).add(V(Math.sin(t * 0.31) * sway + Math.sin(t * 71) * shake, Math.sin(t * 0.43 + 1) * sway * 0.7 + Math.sin(t * 83) * shake, Math.cos(t * 0.27) * sway * 0.5));
      camera.lookAt(now.to);
      camera.fov = now.fov;
      Object.assign(lens, { focus: now.focus, open: now.open, lift: now.lift });
      aim(set);
    },
  };
}
const over = rig(field);
const near = rig(desk);

// ------------------------------------------------------------------------------------------------ words in the picture
/** Small paper tags that say what a thing is. `put` gives the point in pixels, asked in every step. */
const tags = [];
function tag(put, text, { kind = "", late = 0 } = {}) {
  const box = Object.assign(document.createElement("p"), { className: `tag ${kind}` });
  box.style.setProperty("--lean", `${(((tags.length * 7) % 5) - 2) * 0.35}deg`);
  document.body.append(box);
  const one = { box, put, text };
  tags.push(one);
  fillTag(one);
  layTag(one);
  void film.wait(0.05 + late).then(() => one.isGone || box.classList.add("shown"));
  return one;
}
function fillTag({ box, text }) {
  const lines = [text()].flat();
  const span = document.createElement("span");
  span.append(...lines.map((line, i) => Object.assign(document.createElement(i ? "small" : "b"), { textContent: line })));
  box.replaceChildren(span);
}
function layTag({ box, put }) {
  const { x, y } = put();
  const half = box.offsetWidth / 2 + 8;
  box.style.transform = `translate(${clamp(x, half, Math.max(half, film.W - half))}px, ${y}px) translate(-50%, -50%)`;
}
function untag(...some) {
  for (const one of some.flat()) {
    if (!one || one.isGone) continue;
    one.isGone = true;
    one.box.classList.remove("shown");
    setTimeout(() => (one.box.remove(), tags.splice(tags.indexOf(one), 1)), 450);
  }
}
const say = (key) => () => words.of(key);
/** A point of the desk or the field in pixels, moved by some pixels. */
const at = (set, point, dx = 0, dy = 0) => () => {
  const p = typeof point === "function" ? point() : point;
  const { x, y } = onScreen(set, p.x, p.y, p.z);
  // On a telephone lying on its side everything stands closer together.
  const near = film.isTall ? 1 : clamp(film.H / 640, 0.6, 1);
  return { x: x + dx, y: y + dy * near };
};

/** The places that one may touch: real buttons that lie over the things. */
const box = document.querySelector("#hands");
function touchable(name, put, size, act) {
  const button = Object.assign(document.createElement("button"), { type: "button", hidden: true });
  button.onclick = () => (film.touched(), act());
  box.append(button);
  return { button, name, put, size };
}
let whenStamped = () => {};
let whenPicked = () => {};
const sealSpot = touchable(() => words.of("seal"), at(desk, () => V(0, 0.2, 0.24)), () => (T() ? [240, 190] : [340, isLow() ? 150 : 250]), () => whenStamped());
const slipSpots = Array.from({ length: COUNT }, (_, i) => touchable(() => words.of("slip")(i + 1), at(desk, () => slipPlace(i)), () => {
  const p = slipPlace(i);
  const [a, b] = [onScreen(desk, p.x - 0.5, 0, p.z - 0.375), onScreen(desk, p.x + 0.5, 0, p.z + 0.375)];
  return [Math.abs(b.x - a.x), Math.abs(b.y - a.y)];
}, () => whenPicked(i)));
const spots = [sealSpot, ...slipSpots];
let pointed = -1;
slipSpots.forEach(({ button }, i) => {
  for (const kind of ["pointerenter", "focus"]) button.addEventListener(kind, () => (pointed = i));
  for (const kind of ["pointerleave", "blur"]) button.addEventListener(kind, () => (pointed = -1));
});
/** While one may choose, a light runs over the slips, and the one under the hand rises a little. */
function offerSlips(dt) {
  if (state.ask !== "slip") return;
  desk.slips.forEach((slip, i) => {
    slip.position.y += ((i === pointed ? 0.2 : 0.05) - slip.position.y) * (1 - Math.exp(-dt * 12));
    slip.own.lit.value = i === pointed ? 0.9 : 0.75 * Math.max(0, Math.sin(film.time * 3.2 - (i % 4) * 0.5 - Math.floor(i / 4) * 0.7)) ** 3;
  });
}
function lay() {
  tags.forEach(layTag);
  for (const { button, put, size } of spots) {
    if (button.hidden) continue;
    const { x, y } = put();
    const [w, h] = size();
    Object.assign(button.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` });
  }
}

// ----------------------------------------------------------------------------------------------------------- the ink
const group = (hex, from, count) => Array.from({ length: count }, (_, i) => hex.slice(from + i * 4, from + i * 4 + 4)).join(" ");
function writeStatement() {
  const { pen, canvas: page, done } = desk.statementInk;
  pen.clearRect(0, 0, page.width, page.height);
  pen.fillStyle = "rgb(36 58 96)";
  pen.font = "600 66px Fraunces";
  pen.fillText(words.of("bank"), 62, 118);
  pen.font = "500 44px Fraunces";
  pen.fillStyle = "rgb(60 60 66)";
  pen.fillText(words.of("holder"), 64, 190);
  pen.fillRect(62, 226, 900, 3);
  words.of("rows").forEach(([day, what, much], i) => {
    const y = STATEMENT[i] * 1024 + 14;
    pen.fillStyle = "rgb(110 110 116)";
    pen.font = "500 36px Plex Mono";
    pen.fillText(day, 62, y);
    pen.fillStyle = "rgb(26 28 36)";
    pen.font = "560 54px Fraunces";
    pen.fillText(what, 262, y + 2, 460);
    pen.font = "500 46px Plex Mono";
    pen.textAlign = "right";
    pen.fillText(`-${much}`, 962, y);
    pen.textAlign = "left";
    pen.fillStyle = "rgb(170 170 172)";
    pen.fillRect(62, y + 62, 900, 2);
  });
  done();
}
/** Signs that nobody can read: in every place many different ones, pale and on top of each other. */
function writeTicket(many) {
  const { pen, canvas: page, done } = desk.ticketInk;
  pen.clearRect(0, 0, page.width, page.height);
  pen.font = "500 300px Plex Mono";
  pen.fillStyle = "rgb(40 34 40 / .055)";
  for (let k = 0; k < many; k++) {
    const [x, y] = [68 + (k % 2) * 180, 352 + Math.floor(k / 2) * 284];
    for (let i = 0; i < 46; i++) { const r = 30 * Math.sqrt((i + 0.5) / 46); pen.fillText(blurred[(k * 11 + i) % blurred.length], x + Math.cos(i * 2.4) * r, y + Math.sin(i * 2.4) * r); }
  }
  done();
}
// None of them comes from the real number.
const blurred = Array.from(crypto.getRandomValues(new Uint8Array(47)), (n) => (n % 16).toString(16));
let ticketMany = 0;
function writeEnvelope(one, number, name) {
  const { pen, canvas: page, done } = one.ink;
  pen.clearRect(0, 0, page.width, page.height);
  pen.fillStyle = "rgb(52 44 62)";
  pen.font = "560 60px Fraunces";
  pen.fillText(name, 34, page.height - 32, 440);
  pen.font = "500 33px Plex Mono";
  pen.textAlign = "right";
  pen.fillText(group(number, 2, 3), page.width - 30, page.height - 34);
  pen.textAlign = "left";
  done();
}
/** Which token stands on which slip of the table. */
let onTable = [];
function writeSlips() {
  const { pen, canvas: page, done } = desk.slipInk;
  pen.clearRect(0, 0, page.width, page.height);
  onTable.forEach(({ secret }, i) => {
    const [x, y] = [(i % 4) * 512, Math.floor(i / 4) * 384];
    // The first four signs of its number, as large as they fit beside the stamp.
    pen.fillStyle = "rgb(40 34 40)";
    pen.font = "500 150px Plex Mono";
    for (let k = 0; k < 2; k++) pen.fillText(secret.slice(k * 2, k * 2 + 2), x + 34, y + 176 + k * 142);
    pen.strokeStyle = "rgb(60 50 60 / .55)";
    pen.lineWidth = 2;
    pen.strokeRect(x + 14, y + 14, 484, 356);
  });
  done();
}
/** What stands on the telephone: a page to pay on, or a wallet with so many notes in it. */
const glass = { page: "shop", notes: [], red: 0 };
function writePhone() {
  const { pen, canvas: page, done } = desk.phoneInk;
  const [w, h] = [page.width, page.height];
  const round = (x, y, a, b, r) => (pen.beginPath(), pen.roundRect(x, y, a, b, r), pen.fill());
  const isShop = glass.page === "shop";
  pen.fillStyle = isShop ? "#dfe5ee" : "#141c36";
  pen.fillRect(0, 0, w, h);
  pen.textAlign = "center";
  if (isShop) {
    const { shop, goods, pay } = words.of("page");
    pen.fillStyle = "#a4552a";
    pen.fillRect(0, 0, w, 210);
    pen.fillStyle = "#fff";
    pen.font = "600 74px Fraunces";
    pen.fillText(shop, w / 2, 146, w - 60);
    pen.fillStyle = "#8c96a8";
    pen.font = "500 40px Plex Mono";
    pen.fillText("https://", w / 2, 296);
    pen.fillStyle = "#1d2436";
    pen.font = "500 56px Fraunces";
    pen.fillText(goods, w / 2, 480, w - 60);
    pen.font = "500 96px Plex Mono";
    pen.fillText(words.of("rows")[0][2], w / 2, 640);
    pen.fillStyle = "#2c5fc4";
    round(60, 800, w - 120, 150, 40);
    pen.fillStyle = "#fff";
    pen.font = "600 62px Fraunces";
    pen.fillText(pay, w / 2, 896, w - 160);
  } else {
    pen.fillStyle = "#ffce7a";
    pen.font = "600 84px Fraunces";
    pen.fillText(words.of("wallet"), w / 2, 160);
    pen.fillStyle = "#b9c4ea";
    pen.font = "500 46px Fraunces";
    pen.fillText(words.of("walletHas"), w / 2, 240, w - 60);
    glass.notes.forEach(({ secret }, i) => {
      const y = 310 + i * 196;
      pen.fillStyle = "#f3ead6";
      round(40, y, w - 80, 172, 22);
      pen.fillStyle = "#2a242a";
      pen.textAlign = "left";
      pen.font = "500 62px Plex Mono";
      pen.fillText(`${secret.slice(0, 4)} ${secret.slice(4, 8)}`, 70, y + 78, 300);
      pen.font = "500 36px Fraunces";
      pen.fillStyle = "#7a6d62";
      pen.fillText(words.of("walletNote"), 72, y + 134);
      pen.fillStyle = pen.strokeStyle = "#2342b8";
      pen.lineWidth = 6;
      pen.beginPath(); pen.arc(w - 120, y + 86, 58, 0, 7); pen.stroke();
      pen.beginPath();
      for (let a = 0; a < 8; a++) { const r = a % 2 ? 12 : 46; pen.lineTo(w - 120 + Math.sin((a * Math.PI) / 4) * r, y + 86 - Math.cos((a * Math.PI) / 4) * r); }
      pen.fill();
      pen.textAlign = "center";
    });
  }
  done();
}
function writeAll() {
  for (const { button, name } of spots) button.setAttribute("aria-label", name());
  writeStatement();
  writeTicket(ticketMany);
  writePhone();
  tags.forEach(fillTag);
}

// -------------------------------------------------------------------------------------------------- the acts, in order
const STOP = Symbol("stop");
let run = 0;
const LIST = ["statement", "cash", "idea", "number", "stamp", "paid", "back", "try", "wallet", "honest", "home", "end"];
/** Everything an act waits for goes through here, so that a jump can end it. */
function guard() {
  const mine = run;
  const on = async (promise) => {
    const value = await promise;
    if (mine !== run) throw STOP;
    return value;
  };
  /** What runs beside the act and is not waited for. */
  const beside = (promise) => void on(promise).catch((error) => { if (error !== STOP) throw error; });
  const go = {
    on, beside,
    wait: (s) => on(film.wait(s)),
    during: (s, fn) => on(film.during(s, (k, t) => mine === run && fn(k, t))),
    until: (test, most) => on(film.until(() => mine !== run || test(), most)),
    /** Says a line. `cues`: what happens when the narrator comes to a word, by its name. The line is over when the promise is kept. */
    async tell(key, { rest = 0.15, ...cues } = {}) {
      const text = words.of(key);
      for (const [name, what] of Object.entries(cues)) {
        const from = text.indexOf(words.of("cues")[key][name]);
        if (from < 0) throw new Error(`${key} does not say ${name}`);
        beside(film.wait(0.1 + (from / text.length) * times[words.language][key]).then(() => mine === run && what()));
      }
      await on(teller.tell(key, { rest }));
    },
  };
  return go;
}
async function play(from) {
  run++;
  words.hush();
  teller.stop();
  teller.noSteps();
  untag([...tags]);
  for (const { button } of spots) button.hidden = true;
  const go = guard();
  try {
    for (const name of LIST.slice(LIST.indexOf(from))) {
      state.act = name;
      state.isIn = false;
      await go.on(ACTS[name](go));
    }
  } catch (error) {
    if (error !== STOP) throw error;
  }
}
async function fade(go, to, seconds) {
  const from = print.dark.value;
  await go.during(seconds, (k) => (print.dark.value = mix(from, to, smooth(k))));
}
const state = { act: "opening", pressed: 0, ask: "", picked: -1, checked: 0 };
const steps = (n) => teller.steps(["s1", "s2", "s3"], n);

// ------------------------------------------------------------------------------------------------------------ the field
const ida = field.person(CAST[0], { size: 1.55, props: true });
ida.group.visible = false;
ida.lantern.visible = true;
/** The others take a moment to make, so they are made while it is dark. */
const people = {};
const make = {
  baker: () => (people.baker ??= field.person(CAST[1], { size: 1.6 })),
  guests: () => (people.guests ??= [0, 1].map((i) => desk.visitor(CAST[i]))),
  room() {
    if (people.room) return;
    const { home } = field.houses;
    people.room = field.person(CAST[0], { size: 1.08, props: false });
    home.add(people.room.group);
    people.room.group.position.set(home.win.x, 0.2, home.front - 0.98);
    people.room.group.visible = false;
  },
};
const shoes = field.newShoes(0.92);
field.houses.home.add(shoes);
shoes.visible = false;

const wide = () => (T() ? { at: V(0, 39, 43), to: V(0, 0, -1.5), fov: 40, open: 0.22, lift: 0 } : { at: V(0, 23.5, 33), to: V(0.4, 0, -1.6), fov: 38, open: 0.3, lift: 0 });
function place(one, x, z, turn) {
  one.group.position.set(x, ground(x, z), z);
  if (turn !== undefined) one.group.rotation.y = turn;
}
/** Leaves prints along a way: left, right, and the small hole of a stick for whoever has one. */
function track(from, to, { stick = false, start = 0, end = 1 } = {}) {
  const [dx, dz] = [to.x - from.x, to.z - from.z];
  const long = Math.hypot(dx, dz);
  const [ux, uz] = [dx / long, dz / long];
  for (let s = start, i = 0; s < long * end; s += 0.66, i++) footprint(from.x + ux * s, from.z + uz * s, ux, uz, i % 2 ? 1 : -1, stick);
}
function footprint(x, z, ux, uz, side, stick) {
  const wobble = Math.sin(x * 13 + z * 7) * 0.04;
  field.press(x - uz * side * (0.17 + wobble), z + ux * side * (0.17 + wobble), Math.atan2(-ux, -uz) - side * 0.12);
  if (stick && side > 0) field.press(x - uz * 0.52 + ux * 0.4, z + ux * 0.52 + uz * 0.4, 0, { kind: 1, size: 0.8 });
}
/** Ida goes from a to b, and the snow keeps every step. */
async function walk(go, a, b, seconds) {
  const u = b.clone().sub(a).setY(0);
  const long = u.length();
  u.normalize();
  ida.pose("walk");
  let [steps_, side] = [0, 1];
  await go.during(seconds, (k) => {
    const s = long * (1 - (1 - k) ** 1.25);
    place(ida, a.x + u.x * s, a.z + u.z * s, Math.atan2(u.x, u.z));
    while (steps_ * 0.66 < s) {
      footprint(a.x + u.x * steps_ * 0.66, a.z + u.z * steps_ * 0.66, u.x, u.z, (side *= -1), true);
      steps_++;
      const { x } = onScreen(field, ida.group.position.x, 0, ida.group.position.z);
      tone.step(clamp((x / film.W) * 2 - 1, -1, 1) * 0.7, 0.8);
    }
  });
  ida.pose("stand");
}
/** In front of Ida's window, so many metres away. */
function atWindow(far) {
  const { pane, face } = field.houses.home;
  const side = V(face.z, 0, -face.x);
  const k = T() ? 1.5 : 1;
  return { at: V(pane.x + face.x * far * k + side.x * 0.25, 1.72 + (far - 3) * 0.10, pane.z + face.z * far * k + side.z * 0.25), to: V(pane.x, 1.44, pane.z), fov: 36, open: 0.22, focus: far * k + 0.75, lift: 0.1 };
}
const roomLight = field.lamps[2];
/** Somebody is at home everywhere, and Ida has what she has bought. */
function dressWindows() {
  make.room();
  const { houses } = field;
  for (const [name, who] of Object.entries({ doctor: 4, law: 5, night: 6, shoes: 3, bread: 2, office: 4, left: 0, right: 4 })) {
    houses[name].own.who.value = who;
    houses[name].own.here.value = 1;
    houses[name].own.curtain.value = 0.2;
  }
  const { home } = houses;
  people.room.group.visible = shoes.visible = true;
  people.room.pose("carry");
  roomLight.position.copy(home.localToWorld(V(home.win.x + 0.45, 1.62, home.front - 0.12)));
  roomLight.intensity = 2.4;
  const p = home.localToWorld(V(home.win.x + 0.3, 2.0, home.front - 0.55));
  field.light(2, [p.x, p.y, p.z], [0.55, 0.32, 0.13]);
}
function moveRoom() {
  if (!people.room?.group.visible) return;
  const { home } = field.houses;
  // She holds them up in both hands, turns them a little, and looks at nothing else.
  const y = 1.06 + Math.sin(film.time * 0.8) * 0.012;
  shoes.position.set(home.win.x + 0.02, y, home.front - 0.60);
  // From the side, so that one sees at once what they are: heel, bow and toe.
  shoes.rotation.set(0.12, 0.95 + Math.sin(film.time * 0.45) * 0.28, 0.05);
  people.room.lookAt(home.localToWorld(V(home.win.x + 0.05, y + 0.22 + Math.sin(film.time * 0.31) * 0.06, home.front + 0.35)));
}
/** What one sees through the hatch is a picture of the real field as it is now. */
function takeOutside() {
  const { office } = field.houses;
  const eye = outside.camera;
  eye.position.set(...(T() ? [3, 3, 12] : [6, 3, 9]));
  eye.lookAt(T() ? -2 : -3, 2.6, T() ? -8 : -10);
  office.visible = false;
  outside.take();
  office.visible = true;
}

// ------------------------------------------------------------------------------------------------------------ the table
const mint = stamper();
let bag = newBag();
const envelopes = Array.from({ length: COUNT }, (_, i) => Object.assign(desk.newEnvelope(i === 0), { visible: false }));
const [hers] = envelopes;
const { seal, ladle, thread, threadOwn, ticket, carbon, inside, loupe, statement, phone, spike, pencil, hands, way } = desk;
const PAD = V(0, 0.075, 0.14);
const HOVER = () => (T() ? V(1.05, 1.25, 0.35) : V(1.62, 1.12, 0.05));

const shots = {
  paper: () => (T() ? { at: V(0, 8.4, 3.2), to: V(0, 0, 0.12), fov: 40, open: 0.3 } : { at: V(0.35, 5.0, 2.9), to: V(0.35, 0, 0.12), fov: 40, open: 0.4 }),
  phone: () => (T() ? { at: V(0, 6.6, 3.0), to: V(0, 0, 0.1), fov: 40, open: 0.4 } : { at: V(0.4, 4.5, 2.6), to: V(0.4, 0, 0.1), fov: 40, open: 0.5 }),
  table: () => (T() ? { at: V(0, 6.9, 4.3), to: V(0, 0.1, 0.2), fov: 42, open: 0.4 } : { at: V(0, 4.1, 3.7), to: V(0, 0.1, 0.15), fov: 40, open: 0.5 }),
  layers: () => (T() ? { at: V(0.1, 5.7, 9.9), to: V(0, 1.2, 0.1), fov: 40, open: 0.1, lift: 0.02 } : { at: V(0.55, 4.3, 7.4), to: V(0.55, 1.42, 0.1), fov: 37, open: 0.12 }),
  hatch: () => (T() ? { at: V(0, 6.0, 6.3), to: V(0, 1.0, -1.35), fov: 50, focus: 8.4, open: 0.4, lift: 0 } : { at: V(0.1, 3.7, 5.5), to: V(0.35, 1.1, -1.1), fov: 44, focus: 7.0, open: 0.42 }),
  kept: () => (T() ? { at: V(2.55, 6.6, 3.6), to: V(2.55, 0.1, -0.5), fov: 40, open: 0.4 } : { at: V(2.5, 2.9, 2.5), to: V(2.3, 0.2, -0.6), fov: 40, open: 0.5 }),
  work: () => (T() ? { at: V(0, 6.2, 4.9), to: V(0, 0.2, -0.05), fov: 42, open: 0.5 } : { at: V(0.1, 3.3, 3.8), to: V(0.05, 0.25, 0), fov: 40, open: 0.6 }),
  close: () => (T() ? { at: V(0.1, 3.9, 2.9), to: V(0, 0.12, 0.2), fov: 42, open: 0.45 } : { at: V(0.25, 2.2, 2.2), to: V(0.02, 0.1, 0.2), fov: 38, open: 0.5 }),
  used: () => (T() ? { at: V(0.1, 5.4, 5.7), to: V(0, 0.55, 0.1), fov: 42, open: 0.4, lift: 0.1 } : { at: V(0.15, 2.7, 4.6), to: V(0.15, 0.78, 0), fov: 40, open: 0.4 }),
  rows: () => (T() ? { at: V(0, 10.9, 3.6), to: V(0, 0, 0.42), fov: 44, open: 0.12 } : { at: V(-0.6, 6.4, 2.9), to: V(-0.6, 0, 0.06), fov: 40, open: 0.18 }),
  bowl: () => (T() ? { at: V(1.35, 8.6, 3.9), to: V(1.35, 0.1, -0.3), fov: 48, open: 0.3 } : { at: V(1.7, 3.3, 3.0), to: V(1.6, 0.15, -0.35), fov: 40, open: 0.5 }),
};

/** The envelope lies in layers: its front, the carbon paper, the slip, its back. 0 is closed, 1 is wide open. */
const layers = { front: 0, carbon: 0, slip: 0, aside: 0, isOpen: false };
function layLayers() {
  const { front, carbon: middle, slip, aside, isOpen } = layers;
  if (!isOpen) return;
  inside.visible = ticket.visible = carbon.visible = true;
  const breath = isCalm ? 0 : Math.sin(film.time * 1.1) * 0.02;
  hers.position.set(-5.5 * aside, PAD.y + 2.6 * front + breath * front, PAD.z - 1.2 * aside);
  hers.rotation.set(0.1 * front, 0, 0.3 * aside);
  carbon.position.set(CARBON_X + 5.6 * aside, 0.10 + 1.72 * middle - breath * middle, PAD.z + 0.1 - 1.4 * aside);
  carbon.rotation.set(0.1 * middle, -0.4 * aside, 0);
  ticket.position.set(SLIP_X, 0.085 + 0.84 * slip + breath * slip, PAD.z + 0.1);
  ticket.rotation.set(0.1 * slip, 0, 0);
  inside.position.set(0, 0.06, PAD.z);
}
/** Opens the envelope, layer after layer. */
async function openUp(go, seconds) {
  layers.isOpen = true;
  tone.paper(0.9);
  // So high up the lamp would stand right over the paper and throw its shadow on all that lies below.
  for (const one of [hers, hers.wax, carbon, ticket]) one.layers.disable(1);
  await go.during(seconds, (k) => {
    const part = (late) => smoother(clamp((k - late) / 0.7));
    Object.assign(layers, { front: part(0), carbon: part(0.15), slip: part(0.3) });
    desk.raiseLamp(layers.front);
    // The window behind them steps back.
    desk.uniforms.blue.value = 1 - 0.8 * layers.front;
    if (k > 0.2) desk.clear(true);
  });
}

/** Lays wax onto an envelope. */
async function pour(go, one, seconds) {
  const { amount, press, heat } = one.wax.own;
  press.value = 0;
  heat.value = 1;
  one.wax.visible = true;
  const [away, there] = [V(6.0, 2.2, -2.4), V(0.02, 1.28, 0.24)];
  tone.pour(seconds);
  await go.during(seconds * 1.7, (k, t) => {
    const come = smoother(clamp(t / (seconds * 0.45)));
    const leave = smoother(clamp((t - seconds * 1.25) / (seconds * 0.45)));
    ladle.position.lerpVectors(away, there, come - leave);
    ladle.position.x += 0.26;
    ladle.rotation.set(0, 0, 0.62 * smooth(come) * (1 - leave));
    const run_ = clamp((t - seconds * 0.35) / (seconds * 0.9));
    thread.visible = run_ > 0 && run_ < 1;
    threadOwn.flow.value = smooth(clamp(run_ * 6)) * smooth(clamp((1 - run_) * 3));
    const [top, bottom] = [ladle.position.y + 0.12, 0.2];
    thread.position.set(0, (top + bottom) / 2, 0.24);
    thread.scale.y = top - bottom;
    amount.value = smooth(run_);
  });
  thread.visible = false;
  ladle.position.set(9, 0, 0);
}
/** The seal waits over the wax and wants to go down. */
let isWaiting = false;
function hoverSeal(dt) {
  if (!isWaiting) return;
  const follow = 1 - Math.exp(-dt * 7);
  seal.position.lerp(V(0.10, 1.0 + Math.sin(film.time * 2.6) * 0.07, 0.30), follow);
  seal.rotation.x += (-0.30 - seal.rotation.x) * follow;
  seal.rotation.z += (0.28 - seal.rotation.z) * follow;
}
/** The seal comes down on an envelope: weight, wax that gives way, and it lets go again. `quick` for the small ones in a row. */
async function stamp(go, one, { quick = false } = {}) {
  isWaiting = false;
  const s = one.scale.x;
  const spot = V(one.position.x, one.position.y, one.position.z + 0.1 * s);
  const [from, turn] = [seal.position.clone(), seal.rotation.clone()];
  const { press } = one.wax.own;
  const [high, low] = [spot.y + 0.28 * s, spot.y + 0.105 * s];
  tone.reach();
  seal.scale.setScalar(s);
  await go.during(quick ? 0.1 : 0.09, (k) => {
    const e = quick ? smooth(k) : k ** 3;
    seal.position.lerpVectors(from, V(spot.x, high, spot.z), e);
    if (quick) seal.position.y += Math.sin(k * Math.PI) * 0.12;
    seal.rotation.set(turn.x * (1 - e), 0, turn.z * (1 - e));
  });
  tone.stamp(quick ? 0.5 : 1);
  if (!quick) (desk.jump(isCalm ? 0.4 : 1), navigator.vibrate?.(28));
  near.shake(quick ? 0.007 : 0.028);
  one.wax.own.heat.value = 1;
  await go.during(quick ? 0.07 : 0.34, (k, t) => {
    // Wax is slow: at first it gives way at once, then it fights.
    const given = quick ? k : 0.80 * outCubic(t / 0.07) + 0.20 * (1 - Math.exp(-Math.max(0, t - 0.07) * 7));
    seal.position.set(spot.x, mix(high, low, given), spot.z);
    press.value = one.own.dent.value = one.own.waxed.value = given;
  });
  press.value = 1;
  if (quick) return void (seal.position.y = high);
  tone.squeeze();
  tone.peel();
  const rest = HOVER();
  await go.during(0.55, (k, t) => {
    const e = outBack(clamp((t - 0.085) / 0.45), 1.1);
    seal.position.lerpVectors(V(spot.x, low + 0.05 * smooth(t / 0.085), spot.z), rest, e);
    seal.rotation.set(-0.42 * e, 0, 0.5 * e);
  });
}
/** The sum behind a stamp: done now, by the one who stamps, and nobody looks inside. */
function sign(theirs) {
  theirs.open(mint.press(theirs.outside));
  state.pressed = bag.size;
}
let hersInside;
/** The envelope is Ida's: closed, with a number on the outside that the one inside is hidden in. */
function prepareHers() {
  bag = newBag();
  state.pressed = 0;
  hersInside = envelope(mint.K, bag);
  writeEnvelope(hers, digits(hersInside.outside), SPOKEN.en.holder);
}
function waxOn(one, pressed) {
  one.wax.visible = true;
  one.wax.own.amount.value = 1;
  one.wax.own.press.value = one.own.dent.value = one.own.waxed.value = pressed;
}

/** The coin rolls, falls over the edge of the bowl and rings. */
const coins = [];
async function coinIn(seconds = 0.8, from = V(1.2, 0.6, -4.2)) {
  const i = coins.length;
  const coin = desk.newCoin();
  coins.push(coin);
  const home = desk.coinHome(i);
  await film.during(seconds, (k) => {
    const e = smooth(k);
    coin.position.set(mix(from.x, home.x, e), mix(from.y, home.y, k) + Math.sin(k * Math.PI) * 0.75, mix(from.z, home.z, e));
    coin.rotation.set(k * 9 * (1 - k) + home.tilt, 0, k * 7 * (1 - k) + home.roll);
  });
  tone.coin(i);
}
function fillBowl(many) {
  while (coins.length < many) {
    const { x, y, z, tilt, roll } = desk.coinHome(coins.length);
    const coin = desk.newCoin();
    coin.position.set(x, y, z);
    coin.rotation.set(tilt, 0, roll);
    coins.push(coin);
  }
}
/** Slips and envelopes in rows, laid down by chance, like the slips themselves. */
function slipPlace(i) {
  const [jx, jz, turn] = [Math.sin(i * 12.9) * 0.045, Math.sin(i * 78.2) * 0.04, Math.sin(i * 37.7) * 0.075];
  return T() ? { x: ((i % 3) - 1) * 1.13 + jx, y: 0.05, z: -0.42 + Math.floor(i / 3) * 0.87 + jz, turn } : { x: -0.88 + (i % 4) * 1.13 + jx, y: 0.05, z: -0.88 + Math.floor(i / 4) * 0.91 + jz, turn };
}
/** Where her envelope stays, so that one can compare. */
const herPlace = () => (T() ? { x: 0, z: -1.72, s: 0.72 } : { x: -2.75, z: 0.0, s: 0.86 });

function sill(one, x = 0, z = -5.35) {
  one.group.position.set(x, -2.05 + (one.height < 1.56 ? 0.42 : 0), z);
  one.group.rotation.y = 0;
}
/** Whoever stands outside looks around, at the seal and at whoever sits behind it, and their breath stands in the cold. */
const minds = [{ look: 0, breath: 0 }, { look: 0.4, breath: 0.7 }];
function meet(dt) {
  people.guests?.forEach((one, i) => {
    if (!one.group.visible) return;
    const mind = minds[i];
    if ((mind.look -= dt) < 0) {
      mind.look = 1.1 + Math.random() * 1.8;
      one.lookAt(Math.random() < 0.6 ? near.now.at.clone() : V(0.2, 0.3, 0));
    }
    if ((mind.breath -= dt) < 0) {
      mind.breath = 2.2 + Math.random() * 1.6;
      const head = one.head(V(0, 0, 0));
      desk.breathe(head.x + 0.05, head.y - 0.12, head.z + 0.45);
    }
  });
}
/** Clears the table and lays only what an act needs: "pad", "bowl", "statement", "phone", "spike". */
function setTable(...what) {
  [stage, next, blend] = [desk, null, 0];
  desk.translate();
  desk.clear(!what.includes("bowl"), what.includes("statement") || what.includes("rows"));
  desk.uniforms.blue.value = 1;
  for (const [name, one] of Object.entries({ pad: desk.pad, statement, phone, spike })) one.visible = what.includes(name);
  for (const one of [...envelopes, ...desk.slips, ...hands, pencil, loupe, thread, way, ticket, carbon, inside, ...(people.guests ?? []).map(({ group: g }) => g)]) one.visible = false;
  Object.assign(layers, { front: 0, carbon: 0, slip: 0, aside: 0, isOpen: false });
  for (const one of [hers, hers.wax, carbon, ticket]) one.layers.enable(1);
  desk.raiseLamp(0);
  desk.uniforms.warm.value = 1;
  desk.fall.value = 0.12;
  isWaiting = false;
  seal.scale.setScalar(1);
  seal.position.set(9, 0, 0);
  ladle.position.set(9, 0, 0);
  hers.scale.setScalar(1);
  hers.position.copy(PAD);
  hers.rotation.set(0, 0, 0);
}
/** For a jump into the middle: what the acts before have left behind. */
function asIfStamped() {
  if (bag.size) return;
  prepareHers();
  sign(hersInside);
  waxOn(hers, 1);
  ticketMany = 4;
  writeTicket(4);
}

const ACTS = {
  async statement(go) {
    void go.on(over.fly(atWindow(8.5), 2.3)).catch(() => {});
    await go.wait(1.35);
    await fade(go, 1, 0.45);
    make.baker();
    people.baker.group.visible = false;
    ida.group.visible = false;
    setTable("statement");
    desk.seen.value.set(0, 0, 0);
    near.set(shots.paper());
    stove.set({ loud: 0.04 }, 1);
    wind.set({ loud: 0.02 }, 1);
    sound.mood("alone", { loud: 0.24, open: 420, seconds: 2 });
    tone.paper(0.8);
    const row = (i, x = -0.3) => V(x, 0.45, (STATEMENT[i] - 0.5) * 2.9);
    loupe.visible = true;
    loupe.position.set(3.4, 1.0, 1.9);
    let goal = row(1, T() ? -0.7 : -0.2);
    let before = 0;
    go.beside(go.during(10, (k, t) => {
      const { x } = loupe.position;
      loupe.position.lerp(goal, 1 - Math.exp((before - t) * 4.2));
      loupe.rotation.z += (clamp((x - loupe.position.x) * 1.5, -0.2, 0.2) - loupe.rotation.z) * 0.1;
      before = t;
    }));
    go.beside(near.fly({ ...shots.paper(), at: shots.paper().at.multiplyScalar(0.94) }, 9, smooth));
    await fade(go, 0, 0.5);
    const mine = [];
    const read = (i, key) => () => {
      goal = row(i, T() ? -0.7 : -0.2);
      tone.over(i * 3);
      go.beside(go.during(0.7, (k) => desk.seen.value.setComponent(i - 1, smooth(k))));
      mine.push(tag(at(desk, T() ? V(0.9, 0.05, (STATEMENT[i] - 0.5) * 2.9 + 0.19) : V(1.62, 0.05, (STATEMENT[i] - 0.5) * 2.9), T() ? 0 : 60), say(key), { kind: "loud", late: 0.35 }));
    };
    await go.tell("statement", { doctor: read(1, "doctor"), worries: read(2, "worries"), plans: read(3, "plans"), rest: 0.5 });
    untag(mine);
    await fade(go, 1, 0.3);
  },
  async cash(go) {
    // In front of the bakery: a coin goes from hand to hand, and the snow forgets who came.
    const { bread } = field.houses;
    const { step: door, face } = bread;
    const side = V(-face.z, 0, face.x);
    [stage, next, blend] = [field, null, 0];
    field.smooth();
    field.uniforms.fill.value = 0;
    field.fall.value = 0.5;
    const stands = door.clone().addScaledVector(face, 1.25);
    const baker = make.baker();
    baker.group.visible = ida.group.visible = true;
    place(baker, door.x - face.x * 0.55, door.z - face.z * 0.55, bread.rotation.y);
    place(ida, stands.x, stands.z, bread.rotation.y + Math.PI);
    track(stands.clone().addScaledVector(face, 7).addScaledVector(side, T() ? 0.5 : 3.5), stands, { stick: true });
    const [hand, palm] = [ida, baker].map((one) => one.group.position.clone().setY(one.group.position.y + 1.42));
    ida.pose("reach", 0.75, { seconds: 0.1 });
    baker.pose("reach", 0.6, { seconds: 0.1 });
    ida.lookAt(baker);
    baker.lookAt(ida);
    cash.visible = true;
    const middle = hand.clone().lerp(palm, 0.5);
    const shot = { at: middle.clone().addScaledVector(side, T() ? 5.6 : 4.6).addScaledVector(face, T() ? 4.6 : 3.0).setY(3.0), to: middle.clone().setY(middle.y + (T() ? 0 : 0.05)), fov: T() ? 44 : 38, open: 0.4 };
    over.set(shot);
    go.beside(over.fly({ ...shot, at: shot.at.clone().lerp(middle, 0.1) }, 5, smooth));
    field.light(1, [middle.x + side.x * 0.8 + face.x * 0.4, middle.y + 0.9, middle.z + side.z * 0.8 + face.z * 0.4], [1.0, 0.6, 0.28]);
    sound.mood("warm", { loud: 0.26, open: 520, seconds: 1.2 });
    go.beside(go.during(7, (k) => (field.uniforms.fill.value = smoother(clamp(k * 1.25)))));
    go.beside(go.during(1.7, (k) => {
      cash.position.lerpVectors(hand, palm, mix(0.25, 0.62, smoother(k)));
      cash.position.y += Math.sin(k * Math.PI) * 0.16;
      cash.rotation.set(0.5, k * 7, 0);
    }).then(() => tone.coin(0)));
    go.beside(fade(go, 0, 0.45));
    const mine = [tag(at(field, () => cash.position, 0, T() ? 70 : 92), say("coin"))];
    let [isOver, gone] = [false, undefined];
    await Promise.all([go.tell("cash", {
      async but() {
        await fade(go, 1, 0.22);
        untag(mine);
        cash.visible = ida.group.visible = people.baker.group.visible = false;
        field.light(1, [0, -500, 0], [0, 0, 0]);
        make.guests();
        // A coin that falls onto a telephone does what coins do.
        glass.page = "shop";
        writePhone();
        setTable("phone");
        phone.position.set(0, 0, 0.1);
        near.set(shots.phone());
        near.now.lift = shots.phone().lift ?? near.now.lift;
        const coin = desk.newCoin();
        coin.scale.setScalar(1.7);
        coin.position.set(0, 6, 0);
        go.beside(near.fly({ ...shots.phone(), at: shots.phone().at.multiplyScalar(0.94) }, 5, smooth));
        go.beside(fade(go, 0, 0.3));
        mine.push(tag(at(desk, V(T() ? 0 : -0.75, 0.1, T() ? 1.42 : -0.1), T() ? 0 : -78, T() ? 12 : 0), say("internet")));
        await go.during(0.55, (k) => (coin.position.set(-0.05, mix(4.4, 0.18, k * k), 0.35), coin.rotation.set(k * 5, 0, k * 3)));
        tone.coin(1);
        tone.reach();
        const there = tag(at(desk, () => coin.position, 0, -78), say("coinThere"));
        for (const [high, far, long] of [[0.75, 0.55, 0.62], [0.34, 0.45, 0.42]]) {
          const from = coin.position.clone();
          const isLast = high < 0.5;
          await go.during(long, (k) => {
            coin.position.set(from.x + far * k, mix(from.y, isLast ? 0.05 : 0.18, k) + 4 * high * k * (1 - k), from.z + 0.12 * k);
            coin.rotation.set(5 + k * 6.2, 0, 3 - k * 3);
          });
          tone.coin(isLast ? 3 : 2);
        }
        const from = coin.position.clone();
        await go.during(1.5, (k) => {
          coin.position.set(from.x + 1.0 * outCubic(k), 0.05 + 0.1 * (1 - k) * Math.abs(Math.sin(k * 22)), from.z + 0.25 * outCubic(k));
          coin.rotation.set(0.5 * (1 - k) * Math.sin(k * 40), 0, 0.5 * (1 - k) * Math.cos(k * 40));
        });
        await go.until(() => isOver);
        untag(there);
        gone = coin;
      },
      rest: 0.6,
    }).then(() => (isOver = true))]);
    untag(mine);
    await fade(go, 1, 0.3);
    gone?.position.set(0, -5, 0);
  },
  async idea(go) {
    prepareHers();
    takeOutside();
    setTable();
    ticketMany = 0;
    writeTicket(0);
    ticket.own.printed.value = carbon.own.dent.value = 0;
    hers.wax.visible = false;
    hers.own.dent.value = hers.own.waxed.value = 0;
    hers.visible = true;
    near.set(shots.table());
    sound.mood("open", { loud: 0.24, open: 520, seconds: 2 });
    go.beside(fade(go, 0, 0.5));
    go.beside(go.during(0.9, (k) => (hers.position.x = mix(-3.4, 0, outCubic(k)), hers.rotation.set(0, 0.5 * (1 - outCubic(k)), 0))));
    tone.paper(0.8);
    const mine = [];
    const right = (one, x, y = 0) => (T() ? at(desk, () => V(0, one.position.y - 0.02, one.position.z + y), 0, 4) : at(desk, () => V(one.position.x + x, one.position.y, one.position.z), 20));
    await go.tell("idea", {
      works: () => mine.push(tag(at(desk, V(0, 0.1, -1.0), 0, -16), say("envelope"))),
      async inside() {
        untag(mine);
        go.beside(near.fly(shots.layers(), 1.5));
        await openUp(go, 1.5);
        mine.push(
          tag(right(carbon, T() ? 0 : 2.05, 0.95), say("carbon"), { kind: "loud" }),
          tag(right(ticket, T() ? 0 : 2.0, 0.9), say("paper"), { late: 0.4 }),
          tag(right(hers, T() ? 0 : 2.15, 1.12), say("envelope"), { late: 0.8 }));
      },
      rest: 1.9,
    });
    untag(mine);
  },
  async number(go) {
    if (!layers.isOpen) { setTable(); if (!hersInside) prepareHers(); hers.visible = true; Object.assign(layers, { front: 1, carbon: 1, slip: 1, isOpen: true }); near.set(shots.layers()); print.dark.value = 0; }
    steps(1);
    // Front and carbon paper go aside, the blank slip stays, and Ida writes on it.
    go.beside(near.fly(shots.table(), 1.3));
    const [pen, holds] = hands;
    const restAt = V(1.0, 0.16, 2.4);
    const write = (k) => {
      // Two lines of two signs, from left to right.
      const n = Math.min(3.999, k * 4);
      const [i, line] = [n % 2, Math.floor(n / 2)];
      return V(SLIP_X + (-0.42 + i * 0.17) * SLIP_SIZE, 0.12 + Math.abs(Math.sin(n * Math.PI)) * 0.03, PAD.z + 0.1 + (-0.134 + line * 0.277) * SLIP_SIZE + Math.sin(k * 60) * 0.12);
    };
    const hold = (p) => {
      pencil.position.copy(p);
      pencil.rotation.set(0.75, 0, -0.42);
      pen.position.set(p.x + 0.42, p.y + 0.34, p.z + 0.72);
      pen.rotation.set(-0.1, 0.35, 0.25);
    };
    const mine = [];
    hold(restAt);
    const wrote = (async () => {
      await go.during(0.9, (k) => {
        const e = smoother(k);
        Object.assign(layers, { front: 1 - e * 0.75, carbon: 1 - e * 0.75, slip: 1 - e, aside: smooth(k) });
        desk.raiseLamp(1 - e);
        for (const one of [pencil, ...hands]) one.visible = true;
        hold(restAt.clone().lerp(write(0), smoother(clamp(k * 2 - 1))));
        holds.position.set(mix(-1.6, -1.02, e), 0.12, mix(3.2, 1.14, e));
        holds.rotation.set(-0.1, -0.5, 0);
      });
      for (const one of [hers, carbon, ticket]) one.layers.enable(1);
      mine.push(tag(at(desk, V(SLIP_X, 0.1, PAD.z - 0.62), T() ? 30 : 0, T() ? -34 : -30), say("number"), { kind: "loud" }));
      let done = -1;
      await go.during(1.9, (k) => {
        hold(write(k));
        const many = Math.min(4, Math.ceil(k * 4));
        if (many === done) return;
        done = many;
        writeTicket((ticketMany = many));
        sound.air({ from: 2600, to: 3400, seconds: 0.07, loud: 0.05, q: 1.4, attack: 0.01 });
      });
    })();
    let sealed;
    await Promise.all([wrote, go.tell("stepOne", {
      async seals() {
        await wrote;
        const p = write(0.99);
        // Carbon paper on it, the front of the envelope over both, closed.
        sealed = go.during(1.25, (k) => {
          hold(p.clone().lerp(V(1.7, 0.4, 4.6), smoother(clamp(k * 1.8))));
          holds.position.lerpVectors(V(-1.02, 0.12, 1.14), V(-1.7, 0.2, 4.4), smoother(clamp(k * 1.8)));
          Object.assign(layers, { aside: 1 - smoother(clamp(k * 1.15)), carbon: 0.25 * (1 - smoother(clamp(k * 1.5 - 0.35))), front: 0.25 * (1 - smoother(clamp(k * 1.6 - 0.6))) });
        });
        untag(mine);
        await sealed;
        layers.isOpen = false;
        hers.position.copy(PAD);
        for (const one of [pencil, ...hands, inside, ticket, carbon]) one.visible = false;
        tone.paper(1);
        mine.push(tag(at(desk, V(0, 0.1, -1.0), 0, -16), say("hers")));
      },
      hands: () => handOver(go, mine),
      pays: () => payForIt(go),
      keeps: () => keepIt(go),
      gives: () => giveOut(go),
      rest: 0.1,
    })]);
  },
  async stamp(go) {
    if (stage !== desk || !desk.pad.visible) { setTable("pad", "bowl"); if (!hersInside) prepareHers(); hers.visible = true; near.set(shots.work()); print.dark.value = 0; ticketMany = 4; writeTicket(4); }
    untag([...tags]);
    steps(2);
    go.beside(near.fly(shots.work(), 1.3));
    if (!hers.wax.visible) await go.on(pour(go, hers, 0.8));
    seal.position.copy(HOVER());
    seal.rotation.set(-0.42, 0, 0.5);
    seal.visible = true;
    isWaiting = true;
    // Now it is the person's turn. Nobody has to: the narrator goes on, and the seal comes down on the word.
    const shown = [tag(at(desk, V(0, 0.1, 1.05), 0, T() ? 34 : 22), say("tapStamp"), { kind: "tap" })];
    sealSpot.button.hidden = false;
    let isDown = false;
    let stamped = 0;
    const press = async (isHand) => {
      if (isDown) return;
      isDown = true;
      state.byHand = isHand;
      sealSpot.button.hidden = true;
      state.ask = "";
      untag(shown);
      go.beside(near.fly(shots.close(), 0.9, outCubic));
      sound.note("bell", 62, { loud: 0.34, wet: 0.9, late: 0.16 });
      sound.note("bell", 69, { loud: 0.16, wet: 0.9, late: 0.5 });
      sound.mood("home", { loud: 0.24, open: 620, seconds: 2 });
      await go.on(stamp(go, hers));
      sign(hersInside);
      stamped = film.time;
    };
    whenStamped = () => void press(true).catch((error) => { if (error !== STOP) throw error; });
    state.ask = "stamp";
    film.idle = 0;
    await go.wait(1.2);
    const mine = [];
    const look = async () => {
      // Whoever has not touched it by now watches.
      await press(false);
      await go.until(() => stamped && film.time > stamped + 0.35);
      go.beside(near.fly(shots.layers(), 1.35));
      seal.position.set(9, 0, 0);
      desk.pad.visible = false;
      await openUp(go, 1.35);
      const right = (one, x, y) => (T() ? at(desk, () => V(0, one.position.y - 0.02, one.position.z + y), 0, 4) : at(desk, () => V(one.position.x + x, one.position.y, one.position.z), 20));
      mine.push(tag(right(hers, 2.1, 1.12), say("yourStamp")), tag(right(carbon, 2.05, 0.95), say("carbonShort"), { late: 0.15 }), tag(at(desk, () => V(ticket.position.x - 0.55, ticket.position.y, ticket.position.z + 0.7), T() ? 0 : -40, T() ? 8 : 4), say("numberShort"), { late: 0.3 }));
      // The stamp sinks through the layers, and leaves itself on the slip.
      const top = hers.position.y - 0.05;
      const long = top - ticket.position.y;
      way.visible = true;
      way.position.set(0, top, PAD.z + 0.1);
      way.scale.set(1, long, 1);
      sound.air({ from: 1800, to: 420, seconds: 1.5, loud: 0.07, attack: 0.1, wet: 0.8 });
      const { sunk, strong } = way.own;
      const carbonAt = (top - carbon.position.y) / long;
      await go.during(isCalm ? 0.8 : 1.5, (k) => {
        sunk.value = k * 1.02;
        strong.value = smooth(k * 8);
        carbon.own.dent.value = smooth((k - carbonAt) * 9);
        carbon.own.lit.value = Math.max(0, 1 - Math.abs(k - carbonAt) * 5) * 1.6;
      });
      tone.sealed(0, 0.3);
      tone.lift();
      mine.push(tag(T() ? at(desk, () => V(0.25, ticket.position.y, ticket.position.z + 0.9), 0, 38) : at(desk, () => V(ticket.position.x + 1.75, ticket.position.y, ticket.position.z), film.H < 480 ? 46 : 20), say("through"), { kind: "loud" }));
      go.beside(go.during(1.8, (k) => (ticket.own.lit.value = Math.sin(Math.min(1, k * 1.2) ** 0.5 * Math.PI) * 0.9)));
      await go.during(0.5, (k) => ((ticket.own.printed.value = smooth(k)), (carbon.own.lit.value *= 0.9), (strong.value = 1 - 0.75 * smooth(k))));
      state.isIn = true;
    };
    let looked;
    await go.tell("stepTwo", { inside: () => (looked = look()), rest: 0.6 });
    await looked;
    await go.wait(1.4);
    untag(mine);
    go.beside(go.during(0.4, (k) => (way.own.strong.value = 0.25 * (1 - k))));
    await fade(go, 1, 0.4);
    way.visible = false;
  },
  async paid(go) {
    // Outside. She takes the envelope off, and there is the stamp.
    asIfStamped();
    [stage, next, blend] = [field, null, 0];
    field.uniforms.fill.value = 0;
    field.smooth();
    field.fall.value = 0.06;
    const { office } = field.houses;
    for (const name of ["home", "doctor", "law", "shoes", "bread"]) track(field.houses[name].step, office.step, { start: 0.4, stick: name === "home" });
    const spot = T() ? V(0.4, 0, 13.5) : office.localToWorld(V(-4.6, 0, office.front + 1.0));
    const dir = V(T() ? 0 : -7, 0, T() ? -8 : -11).sub(V(spot.x, 0, spot.z)).normalize();
    proof.visible = true;
    proof.position.set(spot.x, 2.35, spot.z);
    proof.rotation.set(0, Math.atan2(-dir.x, -dir.z), 0);
    // From behind her shoulder, down onto her hands, with the field beyond.
    const far = T() ? 2.9 : 1.75;
    const from = V(spot.x - dir.x * far, 3.12 + (far - 1.75) * 0.55, spot.z - dir.z * far);
    over.set({ at: from, to: V(spot.x + dir.x * 0.22, 2.27, spot.z + dir.z * 0.22), fov: T() ? 50 : 37, open: 0.42, focus: far + 0.15, lift: T() ? 0.24 : 0.1 });
    field.light(1, [spot.x - dir.x * 1.1 + dir.z * -1.0, 3.3, spot.z - dir.z * 1.1 + dir.x * 1.0], [1.7, 0.95, 0.40]);
    const { slip, cover } = proof;
    cover.visible = true;
    slip.rotation.set(0.72, 0, 0);
    slip.position.set(0, 0, 0);
    sound.note("bell", 71, { loud: 0.2, wet: 0.9, late: 0.7 });
    go.beside(over.fly({ at: from.clone().add(V(dir.x * 0.30, -0.22, dir.z * 0.30)), to: V(spot.x + dir.x * 0.05, 2.25, spot.z + dir.z * 0.05), open: 0.42, focus: far - 0.15, lift: T() ? 0.24 : 0.1 }, 5, smooth));
    go.beside(fade(go, 0, 0.45));
    const mine = [tag(() => ({ x: film.W / 2, y: film.H * (T() ? 0.75 : 0.88) }), say("pays"), { late: 0.4 })];
    let isOff = false;
    await go.during(1.3, (k) => {
      const e = smoother(clamp((k - 0.15) / 0.8));
      cover.position.set(0.02 + e * 0.5, 0.06 + e * 0.75, -0.02 - e * 0.9);
      cover.rotation.set(0.72 - e * 0.5, e * 0.4, -e * 0.25);
      if (k > 0.2 && !isOff) (isOff = true), tone.paper(1.1);
    });
    cover.visible = false;
    go.beside(go.during(1.6, (k) => (proof.own.lit.value = Math.sin(k * Math.PI) * 0.8)));
    await go.wait(2.5);
    untag(mine);
    await fade(go, 1, 0.35);
    proof.visible = false;
    field.light(1, [0, -500, 0], [0, 0, 0]);
  },
  async back(go) {
    asIfStamped();
    make.guests();
    setTable("pad", "bowl", "spike");
    spike.position.set(T() ? 0.72 : 1.25, 0.07, T() ? -0.5 : -0.1);
    seal.position.set(T() ? -1.3 : -2.5, 0, T() ? -1.1 : -0.9);
    seal.rotation.set(0, 0, 0);
    fillBowl(3);
    const [, baker] = people.guests;
    baker.group.visible = true;
    sill(baker, 0.15);
    baker.pose("carry", 0.8, { seconds: 0.1 });
    near.set(shots.hatch());
    stove.set({ loud: 0.05 }, 1);
    sound.mood("warm", { loud: 0.24, open: 520, seconds: 2 });
    steps(3);
    const mine = [tag(at(desk, () => baker.head(V(0, 0, 0)), T() ? 70 : 170, T() ? -30 : 34), say("baker"))];
    ticket.own.printed.value = 1;
    ticket.own.lit.value = 0;
    const small = 1.25;
    ticket.scale.setScalar(small);
    const [there, onPad] = [V(0.1, 0.62, -4.2), V(T() ? -0.3 : -0.2, 0.1, T() ? 0.4 : 0.25)];
    go.beside(fade(go, 0, 0.45));
    go.beside(go.wait(0.7).then(async () => {
      ticket.visible = true;
      baker.pose("reach", 0.5);
      tone.paper(0.8);
      await go.during(1.0, (k) => {
        const e = outCubic(k);
        ticket.position.set(mix(there.x, onPad.x, e), mix(there.y, onPad.y, smooth(clamp(k * 1.5))), mix(there.z, onPad.z, e));
        ticket.rotation.set(0, 0.5 * (1 - e) + 0.05, 0);
      });
    }));
    let spiked;
    await go.tell("stepThree", {
      real() {
        untag(mine);
        go.beside(near.fly(shots.used(), 1.2));
        if (!mint.isMine(bag.slips[0])) throw new Error("The stamp is not real");
        go.beside(go.wait(0.5).then(() => {
          tone.check(3, 0);
          mine.push(tag(at(desk, () => ticket.position, 0, T() ? 78 : 92), say("real"), { kind: "good" }));
          go.beside(go.during(1.6, (k) => (ticket.own.lit.value = Math.sin(Math.min(1, k * 1.15) ** 0.45 * Math.PI))));
        }));
      },
      once() {
        spiked = (async () => {
          untag(mine);
          const from = ticket.position.clone();
          const { x, z } = spike.position;
          tone.lift();
          await go.during(0.65, (k) => {
            const e = smoother(k);
            // The spike goes through the middle of the paper.
            ticket.position.set(mix(from.x, x, e), mix(from.y, 1.5, e), mix(from.z, z, e));
            ticket.rotation.set(0.1 * e, 0.05 - 0.2 * e, 0);
          });
          await go.during(0.22, (k) => (ticket.position.y = mix(1.5, 0.27, k * k)));
          sound.note("wood", 57, { loud: 0.3 });
          tone.paper(0.9, 0.3);
          mine.push(tag(at(desk, () => V(ticket.position.x, 0.27, ticket.position.z + 0.45), 0, T() ? 40 : 46), say("once"), { kind: "good" }));
        })();
      },
      async whose() {
        await spiked;
        await go.wait(0.7);
        untag(mine);
        baker.pose("look", 0.6);
        go.beside(go.during(1.4, (k) => (ticket.rotation.y = -0.15 + 0.5 * smoother(k))));
        mine.push(tag(T() ? at(desk, () => V(ticket.position.x, 0.27, ticket.position.z + 0.45), 0, 40) : at(desk, () => V(spike.position.x, 1.4, spike.position.z), 0, -30), say("whose"), { kind: "loud" }));
      },
      rest: 0.3,
    });
    untag(mine);
    ticket.scale.setScalar(SLIP_SIZE);
  },
  async try(go) {
    asIfStamped();
    if (stage !== desk) { setTable(); print.dark.value = 0; }
    // Eleven more, each with a real hidden number and the name of whoever brought it.
    const theirs = Array.from({ length: COUNT }, (_, i) => (i ? envelope(mint.K, bag) : undefined));
    const names = ["Ida Holm", "Tomás Rivera", "Nora Lind", "Jonas Weidt", "Amara Diallo", "Yuki Tanabe", "Elif Aydın"];
    teller.noSteps();
    await fade(go, 1, 0.3);
    setTable("rows");
    envelopes.forEach((one, i) => {
      if (i) writeEnvelope(one, digits(theirs[i].outside), names[i] ?? "");
      waxOn(one, i ? 0 : 1);
      one.scale.setScalar(0.4);
      one.wax.own.heat.value = 0.8;
      one.wax.own.seed.value = 1 + ((i * 2.31) % 6.28);
      const p = slipPlace(i);
      one.position.set(p.x, 0.03, p.z);
      one.rotation.set(0, p.turn, 0);
      one.visible = true;
    });
    near.set(shots.rows());
    seal.scale.setScalar(0.4);
    seal.position.set(2.8, 0.6, -0.6);
    seal.rotation.set(-0.3, 0, 0.4);
    go.beside(fade(go, 0, 0.35));
    const mine = [tag(at(desk, () => V(envelopes[0].position.x, 0.1, envelopes[0].position.z - 0.95 * hers.scale.x), 0, T() ? -14 : -18), say("hers"), { kind: "loud" })];
    const CH = ["night", "night", "open", "open", "warm", "warm", "lift", "lift", "hope", "hope", "home", "home"];
    const stamped = (async () => {
      await go.wait(0.35);
      const long = times[words.language].try * (words.of("try").indexOf(words.of("cues").try.which) / words.of("try").length) - 0.3;
      for (let i = 1; i < COUNT; i++) {
        const began = film.time;
        await go.on(stamp(go, envelopes[i], { quick: true }));
        sign(theirs[i]);
        tone.sealed(i, 0.2);
        sound.mood(CH[i], { loud: 0.2 + 0.02 * i, open: 420 + i * 85, seconds: 0.4 });
        const beat = (long / 11) * mix(1.35, 0.65, (i - 1) / 10);
        await go.until(() => film.time - began >= beat);
      }
      await go.during(0.3, (k) => seal.position.set(mix(seal.position.x, 4, k), 0.6, seal.position.z));
      seal.position.set(9, 0, 0);
    })();
    let laid;
    const shuffled = async () => {
      await stamped;
      // Hers stays, the others go back to their people. Some time later the slips come in, in an order that nobody has made.
      const home = herPlace();
      const from = envelopes.map((one) => one.position.clone());
      tone.paper(1);
      go.beside(go.during(0.75, (k) => {
        const e = smoother(k);
        hers.position.set(mix(from[0].x, home.x, e), 0.05, mix(from[0].z, home.z, e));
        hers.scale.setScalar(mix(0.4, home.s, e));
        hers.rotation.y = -0.03 * e;
        envelopes.forEach((one, i) => i && one.position.set(from[i].x, 0.03 + k * 0.5, from[i].z - 9 * k * k * k));
      }));
      await go.wait(0.55);
      onTable = bag.slips;
      writeSlips();
      state.checked = 0;
      const landings = desk.slips.map(async (slip, i) => {
        await go.wait(i * 0.055);
        const p = slipPlace(i);
        if (!mint.isMine(bag.slips[i])) throw new Error("A slip is not real");
        slip.visible = true;
        await go.during(0.6, (k) => {
          const e = outCubic(k);
          slip.position.set(mix(p.x * 0.4, p.x, e), 0.05 + 0.5 * (1 - e), mix(-6, p.z, e));
          slip.rotation.set(0, p.turn + (1 - e) * 1.1 * (i % 2 ? 1 : -1), 0);
        });
        state.checked++;
        tone.paper(0.25, p.x * 0.25);
      });
      await Promise.all(landings);
      envelopes.forEach((one, i) => i && (one.visible = false));
    };
    await go.tell("try", { which: () => (laid = shuffled()), rest: 0.2 });
    await laid;

    // The second touch.
    sound.mood("alone", { loud: 0.16, open: 340, seconds: 1.5 });
    const invite = tag(at(desk, T() ? V(0, 0.05, 2.62) : V(0.82, 0.05, 1.42), 0, T() ? 20 : 14), say("tapSlip"), { kind: "tap" });
    state.picked = -1;
    let isByHand = false;
    whenPicked = (i) => state.picked < 0 && ((state.picked = i), (isByHand = true));
    for (const { button } of slipSpots) button.hidden = false;
    state.ask = "slip";
    await go.until(() => state.picked >= 0, 5.5);
    if (state.picked < 0) state.picked = 5;
    state.byHand = isByHand;
    state.ask = "";
    for (const { button } of slipSpots) button.hidden = true;
    untag(invite);
    pointed = -1;
    for (const slip of desk.slips) (slip.position.y = 0.05), (slip.own.lit.value = 0);
    const chosen = desk.slips[state.picked];
    const home = slipPlace(state.picked);
    const { camera } = desk;
    const up = camera.position.clone().lerp(near.now.to, 0.5).add(V(T() ? 0 : 0.35, 0, T() ? 0.4 : 0.1));
    tone.lift();
    const hold = (e) => {
      chosen.position.set(mix(home.x, up.x, e), mix(0.05, up.y, e), mix(home.z, up.z, e));
      chosen.rotation.set(mix(0, T() ? 0.25 : 0.42, e), mix(home.turn, 0, e), 0);
      chosen.own.back.value = smooth((e - 0.35) / 0.65) * 0.7;
      near.now.focus = mix(camera.position.distanceTo(near.now.to), camera.position.distanceTo(up), e);
    };
    await go.during(0.7, (k) => hold(smoother(k)));
    const doubt = tag(at(desk, () => V(chosen.position.x, chosen.position.y - 0.18, chosen.position.z + 0.36), 0, T() ? 30 : 34), say("nothing"), { kind: "loud" });
    await go.wait(0.7);
    const all = [];
    go.beside(go.wait(0.9).then(async () => {
      untag(doubt);
      await go.during(0.6, (k) => hold(1 - smoother(k)));
      hold(0);
      // It could be this one. Or this one.
      for (let n = 0; n < COUNT; n++) {
        const i = (state.picked + n * 5) % COUNT;
        const p = slipPlace(i);
        all.push(tag(at(desk, V(p.x + 0.23, 0.05, p.z + 0.33)), say("isIt"), { kind: "small" }));
        tone.over(n);
        go.beside(go.during(1.2, (k) => (desk.slips[i].own.lit.value = Math.sin(Math.min(1, k * 1.15) ** 0.45 * Math.PI) * 0.9)));
        await go.wait(0.11);
      }
      state.isIn = true;
    }));
    await go.tell("cannot", { rest: 1.3 });
    await go.until(() => state.isIn, 3);
    untag(all, mine);
  },
  async wallet(go) {
    asIfStamped();
    if (stage !== desk || !desk.slips[0].visible) { setTable(); near.set(shots.rows()); print.dark.value = 0; }
    // Everything leaves the table, a telephone comes in. Four fresh numbers, stamped by the mint, go into it.
    const notes = newBag();
    for (let i = 0; i < 4; i++) { const one = envelope(mint.K, notes); one.open(mint.press(one.outside)); }
    const from = desk.slips.map((one) => one.position.clone());
    const was = hers.position.clone();
    tone.paper(1);
    go.beside(near.fly({ ...shots.phone() }, 1.2));
    glass.page = "wallet";
    glass.notes = [];
    writePhone();
    sound.mood("open", { loud: 0.28, open: 700, seconds: 1.5 });
    await go.during(0.7, (k) => {
      const e = k * k;
      desk.slips.forEach((one, i) => one.position.set(from[i].x - 8 * e, 0.05, from[i].z - 2 * e));
      hers.position.x = was.x - 8 * e;
      phone.visible = true;
      phone.position.set(mix(4.6, 0, outCubic(k)), 0, 0.1);
      phone.rotation.y = -0.5 * (1 - outCubic(k));
    });
    hers.visible = false;
    desk.slips.forEach((one) => (one.visible = false));
    onTable = notes.slips;
    writeSlips();
    const mine = [];
    const drop = async (i) => {
      const slip = desk.slips[i];
      slip.visible = true;
      const start = V(T() ? 0.6 - (i % 2) * 1.2 : (i % 2 ? -1 : 1) * 2.1, 1.7, -0.6 + i * 0.3);
      const slot = V(0, 0.16, 0.1 - 1.18 + (396 + i * 196) / 1160 * 2.36);
      await go.during(0.75, (k) => {
        const e = smoother(k);
        slip.position.lerpVectors(start, slot, e);
        slip.position.y += Math.sin(k * Math.PI) * 0.5;
        slip.rotation.set(0.3 * (1 - e), (1 - e) * (i % 2 ? 0.6 : -0.6), 0);
        slip.scale.setScalar(mix(0.95, 0.34, smoother(clamp(k * 1.6 - 0.6))));
      });
      slip.visible = false;
      slip.scale.setScalar(1);
      glass.notes = [...glass.notes, notes.slips[i]];
      writePhone();
      tone.check(i * 2, 0);
    };
    await go.tell("name", {
      cash: async () => {
        for (let i = 0; i < 4; i++) {
          go.beside(drop(i));
          await go.wait(0.5);
        }
      },
      rest: 1.0,
    });
    untag(mine);
  },
  async honest(go) {
    if (stage !== desk || !phone.visible) { setTable("phone"); near.set(shots.phone()); print.dark.value = 0; }
    desk.clear(false);
    fillBowl(26);
    sound.mood("night", { loud: 0.26, open: 520, seconds: 2 });
    go.beside(near.fly(shots.bowl(), 1.8));
    const { TRAY } = desk;
    seal.scale.setScalar(1);
    seal.position.set(TRAY.x + (T() ? -0.2 : 1.25), 0, TRAY.z - (T() ? 1.3 : 0.35));
    seal.rotation.set(0, 0, 0);
    const mine = [
      tag(at(desk, () => V(seal.position.x, 1.95, seal.position.z), T() ? 74 : 0, T() ? 34 : -18), say("mint"), { late: 1.0 }),
      tag(at(desk, V(TRAY.x, 0.1, TRAY.z + 0.75), 0, 24), say("holds"), { kind: "loud", late: 1.4 }),
    ];
    // All of it slides away together, or nothing does: the mint cannot pick one.
    const lying = coins.map((coin) => coin.position.clone());
    const slide = (from, to, seconds) => go.during(seconds, (k) => {
      const far = mix(from, to, smoother(k));
      coins.forEach((coin, n) => coin.position.set(lying[n].x - far * 1.5, lying[n].y + far * 1.1, lying[n].z - far * 2.2));
    });
    await go.tell("honest", {
      runs() {
        untag(mine[1]);
        mine.push(tag(at(desk, V(TRAY.x, 0.1, TRAY.z + 0.75), 0, 24), say("gone"), { kind: "loud" }));
        tone.coin(3);
        go.beside(slide(0, 1, 1.6));
      },
      rest: 0.5,
    });
    await go.tell("everybody", {
      you() {
        untag(mine[2]);
        go.beside(slide(1, 0, 1.4));
      },
      which() {
        mine.push(tag(at(desk, () => coins[4].position.clone().add(V(0, 0.4, 0)), 0, -24), say("yours")));
      },
      rest: 0.6,
    });
    untag(mine[3]);
    await go.tell("little", {
      async goes() {
        // Most of it goes home. A handful stays.
        const all = coins.slice(5).reverse();
        for (const [n, coin] of all.entries()) {
          const from = coin.position.clone();
          go.beside(go.during(0.55, (k) => {
            const e = smooth(k);
            coin.position.set(from.x + 4.5 * e * e, from.y + Math.sin(k * 2.2) * 1.3, from.z + 1.6 * e);
            coin.rotation.x += 0.2;
          }).then(() => (coin.position.set(0, -5, 0))));
          if (n % 3 === 0) tone.coin(n);
          await go.wait(0.07);
        }
        coins.length = 5;
        await go.wait(0.3);
        mine.push(tag(at(desk, V(TRAY.x, 0.1, TRAY.z + 0.75), 0, 24), say("pocket"), { kind: "good" }));
      },
      rest: 0.9,
    });
    untag(mine);
  },
  async home(go) {
    if (stage !== desk) { setTable("phone"); near.set(shots.phone()); print.dark.value = 0; }
    // The roof lifts. From the table up into the night, and the snow has forgotten everybody.
    const { office } = field.houses;
    field.smooth();
    field.uniforms.fill.value = 0;
    field.fall.value = 0.25;
    ida.group.visible = false;
    dressWindows();
    office.hinge.rotation.z = 1.9;
    office.smoke.visible = false;
    const c = office.position;
    over.set({ at: V(c.x + office.face.x * 1.3, 8.6, c.z + office.face.z * 1.3), to: V(c.x + office.face.x * 0.5, 1, c.z + office.face.z * 0.5), fov: T() ? 46 : 40, open: 0.3, lift: 0 });
    tone.roof();
    sound.hush(0.6);
    stove.set({ loud: 0 }, 1);
    wind.set({ loud: 0.04 }, 2);
    next = field;
    const now = near.now;
    go.beside(near.fly({ at: V(now.at.x, now.at.y + 4.5, now.at.z - 1.0), to: now.to.clone(), fov: now.fov, open: 0.3 }, 1.9, (k) => k * k));
    go.beside(over.fly({ at: V(c.x * 0.8, 15, c.z * 0.8 + 6), to: V(c.x * 0.75, 0, c.z * 0.72), fov: T() ? 46 : 40, open: 0.3, lift: 0 }, 4, (k) => smooth(k) * k));
    await go.during(1.7, (k) => (blend = smooth((k - 0.25) / 0.75)));
    [stage, next, blend] = [field, null, 0];
    go.beside(go.during(2.4, (k) => (office.hinge.rotation.z = 1.9 * (1 - smoother(k)))).then(() => sound.note("wood", 33, { loud: 0.2, wet: 0.7 })));
    sound.mood("home", { loud: 0.4, open: 900, seconds: 2 });
    sound.thump({ note: 26, loud: 0.5, seconds: 2.4 });
    go.beside(go.during(5, (k) => (field.fall.value = mix(0.25, 0.03, k))));
    go.beside(go.wait(0.4).then(() => sound.theme("bell", { beat: 0.85, loud: 0.4, wet: 1 })));
    await go.wait(1.3);
    // Down to her window: she has bought something, and that is nobody's business.
    await go.on(over.fly(wide(), 3.0, smoother));
    office.smoke.visible = true;
    go.beside(over.fly(atWindow(T() ? 3.0 : 3.2), 5.2, smoother));
    await go.wait(2.6);
    await go.tell("take", { rest: 1.3 });
  },
  async end(go) {
    if (stage !== field || !people.room?.group.visible) { dressWindows(); field.smooth(); [stage, next, blend] = [field, null, 0]; over.set(atWindow(3.2)); print.dark.value = 0; }
    // And up again, over all the houses.
    const low = T() ? { at: V(3, 6.5, 38), to: V(-13, 12.5, 0), fov: 58, focus: 40, open: 0.15, lift: 0 } : { at: V(5, 5.6, 27), to: V(-9.5, 10.6, 0), fov: 53, focus: 32, open: 0.2, lift: 0 };
    go.beside(over.fly(low, 5.5, smoother));
    await go.tell("next", { rest: 0.5 });
    const { pane } = field.houses.home;
    const spot = onScreen(field, pane.x, pane.y, pane.z);
    state.act = "over";
    await go.on(words.end({ from: { x: clamp(spot.x, 40, film.W - 40), y: spot.y, size: 40 } }));
  },
};
/** Ida goes to the mint and gives it her envelope. */
async function handOver(go, mine) {
  await fade(go, 1, 0.25);
  untag(mine);
  const { office, home } = field.houses;
  [stage, next, blend] = [field, null, 0];
  field.smooth();
  field.uniforms.fill.value = 0;
  field.fall.value = 0.1;
  ida.group.visible = true;
  ida.lookAt(null);
  const { face } = office;
  const side = V(face.z, 0, -face.x);
  // In front of the lit window.
  const goal = office.pane.clone().setY(0).addScaledVector(face, 1.5);
  const from = goal.clone().addScaledVector(face, 1.6).addScaledVector(side, -3.4);
  track(home.step, from, { stick: true, start: 0.5 });
  const middle = office.pane.clone().addScaledVector(face, 0.8).addScaledVector(side, T() ? 0.6 : 0.4).setY(1.7);
  over.set({ at: middle.clone().addScaledVector(face, T() ? 10.5 : 6.4).addScaledVector(side, T() ? -1.6 : -2.6).setY(3.1), to: middle, fov: T() ? 46 : 40, open: 0.35 });
  tag(at(field, office.localToWorld(V(2.2, 0.95, office.front + 0.62))), say("whoIsMint"), { kind: "loud" });
  tag(at(field, () => ida.group.position.clone().setY(2.2), T() ? -50 : -86, 0), say("ida"));
  go.beside(fade(go, 0, 0.25));
  await walk(go, from, goal, 1.6);
}
/** Inside: the envelope comes over the sill, and a coin after it. */
async function payForIt(go) {
  await fade(go, 1, 0.2);
  untag([...tags]);
  ida.group.visible = false;
  make.guests();
  setTable("pad", "bowl");
  coins.splice(0).forEach((coin) => coin.position.set(0, -5, 0));
  const [guest] = people.guests;
  guest.group.visible = true;
  sill(guest, 0);
  guest.pose("reach", 0.5, { seconds: 0.1 });
  hers.visible = true;
  near.set(shots.hatch());
  sound.mood("warm", { loud: 0.24, open: 460, seconds: 2 });
  tone.paper(0.8);
  go.beside(fade(go, 0, 0.25));
  go.beside(go.during(0.95, (k) => {
    const e = outCubic(clamp((k - 0.1) / 0.9));
    const low = smooth(clamp(k * 1.7));
    hers.position.set(0, PAD.y + 0.66 * (1 - low), mix(-4.35, PAD.z, e));
    hers.rotation.set(0.22 * (1 - low), -0.12 * (1 - e), 0);
  }));
  tag(at(desk, () => guest.head(V(0, 0, 0)), T() ? 74 : 130, -6), say("ida"));
  await go.wait(0.3);
  go.beside(T() ? coinIn(1.4, V(-0.9, 0.6, -4.2)) : coinIn(0.9));
  tag(at(desk, () => coins[0].position, 0, -44), say("bitcoin"), { kind: "loud" });
}
/** What a mint is for: the coin lies safe in its bowl. */
function keepIt(go) {
  untag([...tags]);
  const { TRAY } = desk;
  go.beside(near.fly(shots.kept(), 1.2));
  tag(at(desk, V(TRAY.x, 0.1, TRAY.z + 0.75), 0, T() ? 30 : 26), say("kept"), { kind: "loud", late: 0.5 });
}
/** And what it gives for that: the wax for its stamp runs onto her envelope. */
async function giveOut(go) {
  untag([...tags]);
  people.guests[0].group.visible = false;
  go.beside(near.fly(shots.work(), 1.2));
  await go.wait(0.5);
  go.beside(pour(go, hers, 0.9));
  tag(T() ? at(desk, V(0, 0.1, 1.05), 0, 34) : at(desk, V(-0.8, 0.1, -0.78), 0, -20), say("willBe"), { kind: "loud", late: 0.4 });
}

// ------------------------------------------------------------------------------------------------------------ the clock
function step(dt) {
  time.value += dt;
  if (stage === field || next === field) {
    moveRoom();
    field.live(dt);
    if (ida.group.visible) {
      const p = ida.lantern.position(V(0, 0, 0));
      field.light(0, [p.x, p.y, p.z], [0.75, 0.40, 0.14]);
    } else field.light(0, [0, -500, 0], [0, 0, 0]);
    field.houses.office.openLight = field.houses.office.hinge.rotation.z;
  }
  if (stage === desk) {
    meet(dt);
    hoverSeal(dt);
    offerSlips(dt);
    layLayers();
    for (const { wax } of envelopes) wax.own.heat.value = Math.max(0.12, wax.own.heat.value - dt * 0.24);
    desk.live(dt);
  }
  over.step(dt);
  near.step(dt);
  lay();
}
function resize(size) {
  const wasTall = field.isTall;
  fit(size);
  const isTall = size.W < size.H * 0.95;
  if (wasTall === isTall) return;
  field.settle(isTall);
  desk.lampIsSeen(!isTall);
}

globalThis.film = Object.assign(film, {
  state, desk, field, over, near, layers, effort, isPlain, words,
  bag: () => bag, isReal: () => bag.size === COUNT && bag.slips.every(mint.isMine),
  jump(act) { skip(); print.dark.value = 0; void play(act); },
  now: () => ({ ...state, slips: bag.size, time: film.time, isOver: Boolean(words.isOver), line: document.getElementById("together-line").textContent }),
  /** For the tour: runs until something is so. */
  async to(test, most = 60) {
    film.isBlind = true;
    let isFound = false;
    for (let t = 0; t < most && !(isFound = Boolean(test())); t += 0.05) await film.run(0.05, 0.05);
    film.isBlind = false;
    return isFound;
  },
});

// -------------------------------------------------------------------------------------------------------- the beginning
await fonts;
writeAll();
{
  fit({ W: innerWidth, H: innerHeight, ratio: Math.min(devicePixelRatio || 1, 2) });
  field.settle(innerWidth < innerHeight * 0.95);
  desk.lampIsSeen(!field.isTall);
  over.set(wide());
  over.step(0);
  const { home } = field.houses;
  place(ida, home.step.x, home.step.z, home.rotation.y);
  ida.lantern.light = 1;
  await field.translate("compileAsync");
}
film.start();
// The table is translated behind the star, so that it does not have to wait later.
void desk.translate("compileAsync");
ida.group.visible = true;
field.fall.value = 0.012;
wind.set({ loud: 0.05 }, 2);
sound.mood("night", { loud: 0.3, open: 480 });
teller.ready("statement", "cash", "idea", "stepOne");
await opening(film, { to: () => { const { pane } = field.houses.home; const p = onScreen(field, pane.x, pane.y, pane.z); return { x: p.x, y: p.y, size: 40 }; } });
if (state.act === "opening") void play("statement");
