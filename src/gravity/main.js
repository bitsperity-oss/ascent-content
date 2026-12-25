// Give It Gravity. The one sheet, the first light, the ring of thousands, the hole, and what comes out of it.
import * as THREE from "three";
import { createPerson } from "../../shared/together/people.js";
import { clamp, createFilm, follow, isCalm, mix, outBack, smooth, smoother } from "../../shared/together/film.js";
import { ANSWER, sound } from "../../shared/together/sound.js";
import { opening, skip } from "../../shared/together/star.js";
import { createWords } from "../../shared/together/words.js";
import * as gorge from "./bridge/gorge.js";
import { deckAt } from "./bridge/model.js";
import { canvas, develop, fit, look, renderer } from "./print.js";
import { beds, bird, boom, caught, creak, play, scratch, score, stepScore, thrown } from "./score.js";
import { guestGroup, guests, invite, moveGuests, pull, showGuests } from "./space/guests.js";
import { createSwarm, swarm } from "./space/lanterns.js";
import { createPicture } from "./space/pictures.js";
import { core, heart, paper, sheet, write } from "./space/sheet.js";
import { aim, camera, drawSpace, fitSpace, hole, onPage, onPlane, scene, space, view } from "./space/stage.js";
import { spoken, voices } from "./words.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const isSmall = matchMedia("(pointer: coarse)").matches;
const people = createSwarm(isSmall ? 3000 : 5600);
scene.add(core, paper, people, guestGroup);
let act = "sheet";
let spun = 0;

// ---------------------------------------------------------------------------------------------------------- the clock

/** What moves by itself towards where it should be. */
const to = { heavy: 0, slow: 1 };
const glides = new Map();
/** Takes numbers of a thing to new values, softly. A later glide takes them over. */
function glide(thing, values, seconds, ease = smoother) {
  const from = {};
  for (const key of Object.keys(values)) {
    from[key] = thing[key];
    if (!glides.has(thing)) glides.set(thing, {});
    glides.get(thing)[key] = values;
  }
  return film.during(seconds, (k) => {
    for (const [key, value] of Object.entries(values)) if (glides.get(thing)?.[key] === values) thing[key] = mix(from[key], value, ease(k));
  });
}

const paperAt = { fall: 0, held: 0, x: 0, y: 0, vx: 0, vy: 0, turn: 0, scale: 1 };
const near = V();
const spread = { x: 0, y: 0 };
const nora = createPerson({ who: "nora", detail: isSmall ? 1 : 1.4 });
const guest = createPerson({ who: "elif", detail: isSmall ? 1 : 1.4, pointLight: true });
for (const one of [nora, guest]) {
  gorge.scene.add(one.group);
  one.group.traverse((o) => o.isMesh && (o.castShadow = o.receiveShadow = true));
}
const cam = { x: 0, y: 1.2, z: 32, tx: 0, ty: 0, tz: 0, fov: 34 };

const film = createFilm({
  step(dt, time) {
    space.time.value = look.time.value = sheet.time.value = time;
    stepScore(dt);
    if (act === "bridge") {
      nora.update(dt);
      guest.update(dt);
      guest.lantern.position(gorge.air.lampAt.value);
      gorge.air.lamp.value = guest.lantern.light * 0.5;
      return;
    }
    pull.slow = follow(pull.slow, to.slow, dt, 1.2);
    spun += dt * Math.sqrt(pull.strength) * pull.slow;
    hole.spun.value = swarm.spun.value = spun;
    moveGuests(dt, spun);
    space.heavy.value = act === "hole" ? space.heavy.value : follow(space.heavy.value, to.heavy, dt, 2.2);
    for (const one of pictures) one.move(spun);
    // The eye follows the hand a little, so that one feels the depth.
    const calm = isCalm ? 0.3 : 1;
    view.x = follow(view.x, -spread.x * 0.03 * calm, dt, 1.6);
    view.y = follow(view.y, (film.isTall ? 0 : 0) - spread.y * 0.02 * calm, dt, 1.6);
    view.round += dt * 0.006 * calm;
    aim(time);
    movePaper(dt, time);
  },
  draw(dt) {
    if (act === "bridge") {
      gorge.camera.position.set(cam.x, cam.y, cam.z);
      gorge.camera.lookAt(cam.tx, cam.ty, cam.tz);
      if (gorge.camera.fov !== cam.fov) {
        gorge.camera.fov = cam.fov;
        gorge.camera.updateProjectionMatrix();
      }
      gorge.drawGorge(film.time);
      develop();
      gorge.pencil.draw();
    } else {
      showGuests();
      drawSpace();
    }
    placeVoices();
  },
  resize({ W, H, ratio }) {
    renderer.setPixelRatio(ratio);
    renderer.setSize(W, H, false);
    const [w, h] = [Math.round(W * ratio), Math.round(H * ratio)];
    fit(w, h);
    fitSpace(w, h, W / H);
    gorge.fitGorge(w, h, W / H);
    gorge.pencil.screen.value.set(w, h);
    // A phone marches with fewer and longer steps.
    const load = w * h;
    hole.steps.value = load > 2.6e6 && isSmall ? 64 : isSmall ? 74 : 104;
    hole.fine.value = isSmall ? 0.135 : 0.1;
    for (const one of pictures) one.fit(W, H, film.isTall);
    if (shownNow) lay(shownNow);
  },
});
const button = Object.assign(document.createElement("button"), { id: "hand", type: "button" });
document.body.append(button);
let lines_;
const words = createWords(film, sound, spoken, (language, lines) => {
  lines_ = lines;
  write(lines.notes);
  tellHand();
});

/** How far the eye has to go back so that a thing as wide as the window is still in it on a phone. */
const back = (far) => far * (film.isTall ? 1.62 : 1);

// ---------------------------------------------------------------------------------------------------------- the sheet

const lamp = invite({ at: V(0, 99, 0), state: "led", trail: 0, size: 0.32 });
lamp.isKept = true;
const [q1, q2] = [new THREE.Quaternion(), new THREE.Quaternion()];
function movePaper(dt, time) {
  const t = Math.tan((camera.fov * Math.PI) / 360);
  const far = Math.max(1 / (2 * t * 0.54), 1.414 / (2 * t * camera.aspect * 0.9));
  paperAt.x = follow(paperAt.x, paperAt.held ? paperAt.toX : 0, dt, 7);
  paperAt.y = follow(paperAt.y, paperAt.held ? paperAt.toY : 0, dt, 7);
  const e = paperAt.fall;
  near.set(paperAt.x * t * far * camera.aspect, (paperAt.y + (film.isTall ? 0.12 : 0.10)) * t * far, -far).applyMatrix4(camera.matrixWorld);
  paper.position.lerpVectors(near, V(), e);
  q1.setFromEuler(new THREE.Euler(-0.20 + Math.sin(time * 0.5) * 0.05 - paperAt.y * 0.4, 0.30 + Math.sin(time * 0.37) * 0.09 + paperAt.x * 0.5, -0.045 + Math.sin(time * 0.43) * 0.02)).premultiply(camera.quaternion);
  q2.setFromEuler(new THREE.Euler(-1.15 + Math.sin(time * 0.3) * 0.22, paperAt.turn, 0.2 + Math.sin(time * 0.24) * 0.2, "YXZ"));
  paperAt.turn += dt * 0.12;
  paper.quaternion.slerpQuaternions(q1, q2, smooth(e * 1.15));
  // It sails: a leaf does not fall straight.
  const sail = Math.sin(e * 3.14159);
  paper.position.addScaledVector(V(Math.sin(e * 9), 0, Math.cos(e * 7)), sail * 0.9);
  paper.scale.setScalar(mix(1, film.isTall ? 3.7 : 4.5, e) * paperAt.scale);
  sheet.curl.value = 1 + sail * 2.2 + paperAt.held * 0.5;
  if (act === "sheet" && !lamp.isFree) {
    lamp.p.set((film.isTall ? -0.42 : -0.60) * t * far * camera.aspect, (film.isTall ? 0.52 : 0.55) * t * far, -far * 0.8).applyMatrix4(camera.matrixWorld);
  }
  sheet.lampAt.value.copy(lamp.p).add(V(0, 0.15, 0));
  lamp.light = follow(lamp.light, sheet.lamp.value > 0.02 ? 0.5 : lamp.light, dt, 1);
}

// ---------------------------------------------------------------------------------------------------------- small voices

const box = Object.assign(document.createElement("div"), { id: "voices" });
document.body.append(box);
const said = [];
/** A few words beside a light, as somebody says them who comes by. */
function voice(one, key, seconds = 3.4, { side, down = 0 } = {}) {
  const p = Object.assign(document.createElement("p"), { textContent: voices[words.language][key] });
  box.append(p);
  const entry = { one, p, side, down };
  said.push(entry);
  void film.wait(0.05).then(() => p.classList.add("shown"));
  void film.wait(seconds).then(async () => {
    p.classList.remove("shown");
    await film.wait(0.9);
    p.remove();
    said.splice(said.indexOf(entry), 1);
  });
}
const ZERO = V();
function placeVoices() {
  for (const entry of said) {
    const { x, y } = onPage(entry.one.p);
    const wide = entry.p.offsetWidth;
    // On the side that looks away from the middle
    entry.side ??= x > innerWidth / 2 ? 1 : -1;
    let left = entry.side > 0 ? x + 22 : x - 22 - wide;
    let top = y - 34 + entry.down;
    if (act === "throw") {
      // Nobody writes on the sheet. The words keep to their side of it, or on a narrow screen above or below it.
      const middle = onPage(ZERO);
      const half = (paper.scale.x * 0.72 * innerHeight) / (2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.length());
      if (middle.x - half - 34 > wide + 14) left = entry.side > 0 ? Math.max(left, middle.x + half + 20) : Math.min(left, middle.x - half - 20 - wide);
      else top = entry.side > 0 ? Math.max(top, middle.y + half + 14) : Math.min(top, middle.y - half - 44);
    }
    left = clamp(left, 14, innerWidth - wide - 14);
    top = clamp(top, 84, innerHeight * 0.76);
    // The words come after the light without haste, so that one can read them.
    entry.x = entry.x === undefined ? left : mix(entry.x, left, 0.055);
    entry.y = entry.y === undefined ? top : mix(entry.y, top, 0.055);
    entry.p.style.transform = `translate(${entry.x.toFixed(1)}px, ${entry.y.toFixed(1)}px)`;
  }
}

// ---------------------------------------------------------------------------------------------------------- the hand

const hand = { one: undefined, path: [], canThrow: false, count: 0, voice: 0 };
const KEYS = ["school", "sats", "larch", "weekend", "weigh", "rope", "brother", "me"];
function whenCaught(one) {
  hand.count++;
  caught(hand.count);
  if (act !== "throw") return;
  if (hand.count % 2 === 1 || hand.count < 4) voice(one, KEYS[hand.voice++ % KEYS.length], 2.8);
  weigh();
}
function weigh() {
  const n = hand.count;
  to.heavy = 0.012 + 0.27 * Math.min(1, n / 10) ** 1.7;
  glide(pull, { strength: 16 + n * 4.2 }, 1.4);
  glide(sheet.round, { value: Math.min(1.1, 0.14 + n * 0.1) }, 0.8);
  // The more there are, the more of the space belongs to them.
  glide(paperAt, { scale: mix(1, 0.52, smooth(Math.min(1, (n - 1) / 7))) }, 1.4);
  glide(sheet.pale, { value: Math.max(0, 0.8 - n * 0.12) }, 1.4);
  sheet.glow.value += 0.7;
  glide(sheet.glow, { value: n * 0.03 }, 1.6);
  glide(heart.light, { value: 0.05 + n * 0.035 }, 1);
  beds.low.set({ loud: 0.05 + n * 0.02 }, 1);
}
/** Not faster than what the middle can still hold, or it would only hurt. */
function release(one, speed) {
  const r = one.p.length();
  const most = Math.sqrt((2 * pull.strength) / r) * 0.96;
  if (speed.length() < 0.5) speed.set(-one.p.z, 0, one.p.x).setLength(most * 0.38);
  speed.setY(0).clampLength(0.3, most);
  // Straight at the middle nothing would go round.
  const side = speed.clone().cross(one.p).y / r;
  if (Math.abs(side) < most * 0.28) speed.addScaledVector(V(-one.p.z, 0, one.p.x).normalize(), most * 0.30);
  one.v.copy(speed);
  one.state = "free";
  one.born = -1;
  one.onCatch = whenCaught;
  thrown(speed.length(), clamp(one.p.x / 10, -0.8, 0.8));
}
function throwOne() {
  const angle = view.round + Math.random() * 6.28;
  const one = invite({ at: V(Math.sin(angle), 0, Math.cos(angle)).multiplyScalar(film.isTall ? 9 : 11) });
  release(one, V(-one.p.z, 0, one.p.x).setLength(Math.sqrt(pull.strength / 11) * (0.55 + Math.random() * 0.3)).addScaledVector(one.p, -0.09));
  return one;
}
const isOnPaper = (x, y) => {
  const ray = new THREE.Raycaster();
  ray.setFromCamera(new THREE.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), camera);
  return ray.intersectObject(paper).length > 0;
};
let isLetGo = false;
canvas.addEventListener("pointerdown", (event) => {
  sound.wake();
  const { clientX: x, clientY: y } = event;
  canvas.setPointerCapture(event.pointerId);
  if (act === "sheet" && !isLetGo && film.isReady && isOnPaper(x, y)) {
    Object.assign(paperAt, { held: 1, fromX: x, fromY: y, toX: 0, toY: 0 });
    sound.air({ from: 1800, to: 3200, seconds: 0.18, loud: 0.06 });
    return;
  }
  if (shownNow) return void (shownNow.isDone = true);
  const hit = act === "hole" && pictures.filter((one) => one.uniforms.shown.value > 0.5).map((one) => [one, onPage(one.at)]).find(([, p]) => Math.hypot(p.x - x, p.y - y) < Math.max(44, p.size * 0.7));
  if (hit) return void (wanted = hit[0]);
  if (!hand.canThrow) return;
  hand.one = invite({ at: onPlane(x, y), state: "held" });
  hand.path = [{ p: hand.one.p.clone(), t: event.timeStamp }];
  sound.note("glass", 74, { loud: 0.05 });
});
canvas.addEventListener("pointermove", (event) => {
  spread.x = (event.clientX / innerWidth) * 2 - 1;
  spread.y = (event.clientY / innerHeight) * 2 - 1;
  if (paperAt.held) Object.assign(paperAt, { toX: ((event.clientX - paperAt.fromX) / innerWidth) * 2, toY: (-(event.clientY - paperAt.fromY) / innerHeight) * 2 });
  if (hand.one) {
    onPlane(event.clientX, event.clientY, hand.one.p);
    hand.path.push({ p: hand.one.p.clone(), t: event.timeStamp });
    if (hand.path.length > 6) hand.path.shift();
  }
});
for (const kind of ["pointerup", "pointercancel"]) canvas.addEventListener(kind, (event) => {
  sound.wake();
  if (paperAt.held) {
    paperAt.held = 0;
    isLetGo = true;
  }
  if (!hand.one) return;
  const [first, last] = [hand.path[0], hand.path.at(-1)];
  const passed = Math.max(0.016, (last.t - first.t) / 1000);
  release(hand.one, event.timeStamp - last.t > 90 ? V() : last.p.clone().sub(first.p).divideScalar(passed * 2.6));
  hand.one = undefined;
});
/** For keys and screen readers: one button that always does what the hand would do now. */
function tellHand() {
  button.textContent = lines_[act === "sheet" ? "doLet" : act === "hole" ? "doCatch" : "doThrow"];
  button.hidden = act === "bridge" || act === "fall";
}
button.onclick = () => {
  sound.wake();
  if (act === "sheet") isLetGo = film.isReady || isLetGo;
  else if (shownNow) shownNow.isDone = true;
  else if (act === "hole") wanted = pictures.find((one) => !one.isSeen);
  else if (hand.canThrow) throwOne();
};
canvas.addEventListener("keydown", (event) => (event.key === " " || event.key === "Enter") && (event.preventDefault(), button.click()));
document.addEventListener("visibilitychange", () => !document.hidden && sound.wake());

// ---------------------------------------------------------------------------------------------------------- the pictures

const STORY = ["idea", "job", "offer", "contract", "paid", "rated"];
const pictures = STORY.map((key, i) => Object.assign(createPicture({ file: `shots/${i + 1}${innerHeight > innerWidth ? "-phone" : ""}.webp`, ring: 6.5, phase: -i * 1.047 + 0.4, high: 0.7 + (i % 2) * 0.45 }), { key }));
/** Once a picture stands still before us, the page itself shows it: small writing stays sharp, however few pixels the sky gets. */
const sharp = Object.assign(new Image(), { id: "sharp", alt: "Horizon", decoding: "async" });
document.body.append(sharp);
function lay(one) {
  const { x, y, z, w } = one.uniforms.box.value;
  Object.assign(sharp.style, { width: `${z * film.W}px`, height: `${w * film.H}px`, left: `${((1 + x - z) / 2) * film.W}px`, top: `${((1 - y - w) / 2) * film.H}px`, borderRadius: `${w * film.H * 0.0275}px` });
}
let wanted;
let shownNow;
async function show(one, seconds) {
  shownNow = one;
  one.isSeen = true;
  one.isDone = false;
  one.fit(film.W, film.H, film.isTall);
  one.mesh.renderOrder = 10;
  sharp.src = one.file;
  lay(one);
  sound.air({ from: 300, to: 1400, seconds: 0.7, loud: 0.09, wet: 0.7 });
  sound.note("organ", [62, 64, 66, 69, 71, 74][STORY.indexOf(one.key)], { loud: 0.14, long: 1.4, wet: 1 });
  glide(look.dim, { value: 0.72 }, 0.9);
  await glide(one.uniforms.near, { value: 1 }, isCalm ? 0.5 : 1.15, smoother);
  sharp.classList.add("shown");
  void words.say(one.key, { seconds: seconds - 0.8 });
  await film.until(() => one.isDone, seconds);
  sharp.classList.remove("shown");
  words.hush();
  sound.air({ from: 1300, to: 260, seconds: 0.6, loud: 0.06, wet: 0.7 });
  glide(look.dim, { value: 0 }, 0.9);
  glide(one.uniforms.shown, { value: 0.0 }, 1.5);
  await glide(one.uniforms.near, { value: 0 }, isCalm ? 0.4 : 1.0, smoother);
  one.mesh.renderOrder = 0;
  shownNow = undefined;
}

// ---------------------------------------------------------------------------------------------------------- the acts

async function letGo() {
  act = "sheet";
  tellHand();
  Object.assign(view, { far: back(21), high: 1.02, round: 0.6, roll: 0 });
  sheet.lamp.value = film.isTall ? 0.66 : 0.9;
  hole.stars.value = 0.35;
  hole.gas.value = 0;
  await film.wait(0.05);
  await opening(film, { to: () => ({ ...onPage(lamp.p), size: 26 }), hold: 0.8 });
  sound.mood("alone", { loud: 0.35, open: 380 });
  film.isReady = true;
  void film.wait(1.1).then(() => !isLetGo && words.say("years"));
  void film.wait(6.6).then(() => !isLetGo && words.say("go", { seconds: 7 }));
  await film.until(() => isLetGo, 11);
  isLetGo = true;
  words.hush();
  film.touched();
  sound.air({ from: 900, to: 180, seconds: 2.6, loud: 0.1, wet: 0.8 });
  sound.hush(1.4);
  // The light stays behind with us and goes out of the picture; the sheet falls out of its reach.
  lamp.isFree = true;
  glide(sheet.lamp, { value: 0.5 }, 3);
  void film.during(2.6, (k) => lamp.p.addScaledVector(V(-Math.cos(view.round), 0.2, Math.sin(view.round)), k * 0.07));
  glide(hole.stars, { value: 1 }, 5);
  glide(sheet.pale, { value: 1.25 }, 2.2);
  await glide(paperAt, { fall: 1 }, isCalm ? 3 : 3.9, (k) => 1 - (1 - smooth(k)) ** 1.6);
}
async function first() {
  act = "throw";
  tellHand();
  lamp.shown = 0;
  lamp.light = 0;
  void words.say("nothing", { seconds: 3 });
  await film.wait(1.5);
  // Somebody passes, slows down, and turns.
  const side = V(Math.cos(view.round), 0, -Math.sin(view.round));
  const up = V(-Math.sin(view.round), 0, -Math.cos(view.round));
  const from = V().addScaledVector(side, film.isTall ? 7 : 14).addScaledVector(up, 9);
  const speed = side.clone().multiplyScalar(-2.0).addScaledVector(up, -0.35);
  // The way it came from out there is long. We meet it where one can first see it.
  for (let i = 0; i < 2000 && from.length() > (film.isTall ? 9 : 10.5); i++) {
    speed.addScaledVector(from, (-pull.strength / from.length() ** 3) * 0.01);
    from.addScaledVector(speed, 0.01);
  }
  Object.assign(lamp, { p: from, v: speed, state: "free", light: 1, trail: 1, size: 1, ring: 3.6, path: [], born: -1 });
  lamp.onCatch = (one) => {
    hand.count = 1;
    caught(0);
    weigh();
    voice(one, "over", 4.6);
    sound.mood("night", { loud: 0.4, open: 520, seconds: 3 });
  };
  sound.note("organ", 57, { loud: 0.06, long: 4, wet: 1, pan: 0.7 });
  await film.until(() => lamp.isCaught, 14);
  await film.wait(2.4);
}
async function gather() {
  hand.canThrow = true;
  film.touched();
  void words.say("throw", { seconds: 6 });
  let last = film.time - 2;
  let wait = 7;
  const enough = 9;
  while (hand.count < enough) {
    const before = hand.count;
    await film.until(() => hand.count > before || (film.idle > wait && film.time - last > 1.7));
    if (hand.count === before) {
      last = film.time;
      wait = 2.2;
      throwOne();
    }
    if (hand.count > 2) words.hush();
    if (hand.count === 4) sound.mood("open", { loud: 0.45, open: 620, seconds: 2.5 });
    if (hand.count === 5) play("gather", { loud: 0.035, beat: 0.42 });
    // From here on others come by themselves.
    if (hand.count >= 5) glide(swarm.come, { value: 0.004 * (hand.count - 4) }, 2);
  }
}
async function grow() {
  words.hush();
  sound.mood("lift", { loud: 0.55, open: 900, seconds: 4 });
  play("gather", { loud: 0.05, beat: 0.36 });
  glide(view, { high: 0.62, far: back(19.5), roll: film.isTall ? -0.5 : -0.09 }, 14);
  glide(pull, { strength: 62 }, 9);
  to.heavy = 0.42;
  glide(paperAt, { scale: 0.05 }, 9, (k) => k * k);
  void film.during(9, (k) => (sheet.glow.value = k * k * 5));
  glide(heart.light, { value: 1.5 }, 9, (k) => k * k);
  void glide(hole.gas, { value: 0.75 }, 14, (k) => k ** 2.4);
  void film.wait(3).then(() => voice(guests.at(-1) ?? lamp, "plumb", 3));
  await film.during(14, (k) => {
    swarm.come.value = Math.max(swarm.come.value, 0.02 + 0.98 * k ** 2.1);
    score.loud = mix(0.05, 0.13, k);
    score.beat = mix(0.36, 0.21, k);
    beds.low.set({ loud: mix(0.2, 0.55, k * k), frequency: mix(70, 130, k) }, 0.4);
    beds.wind.set({ loud: 0.10 * k * k, frequency: mix(300, 1500, k * k) }, 0.4);
    view.shake = isCalm ? 0 : k ** 4 * 0.5;
  });
}
async function stand() {
  // Two seconds without a sound. It gets dark, and one single light runs round.
  score.figure = null;
  hand.canThrow = false;
  sound.hush(0.12);
  for (const bed of [beds.low, beds.wind]) bed.set({ loud: 0 }, 0.12);
  view.shake = 0;
  act = "hole";
  document.body.classList.add("busy");
  tellHand();
  glide(look.exposure, { value: 0.16 }, 0.7);
  glide(heart.light, { value: 0 }, 1.1);
  paper.visible = false;
  to.slow = 0.12;
  const runner = invite({ at: V(1.9, 0, 0), state: "led", size: 0.5, light: 1.8, trail: 2 });
  runner.isKept = true;
  await film.during(2.3, (k, t) => {
    const a = view.round * -1 + 2.4 + smooth(k) * 11;
    const r = mix(4.6, 1.55, smooth(k));
    runner.p.set(Math.cos(a) * r, 0, Math.sin(a) * r);
  });
  Object.assign(runner, { state: "gone", light: 0 });
  boom();
  const start = space.heavy.value;
  look.exposure.value = 2.1;
  glide(look.exposure, { value: 1 }, 1.8, (k) => 1 - (1 - k) ** 3);
  hole.gas.value = 1;
  to.slow = 0.42;
  void film.during(isCalm ? 0.8 : 2.4, (k) => (space.heavy.value = mix(start, 1, isCalm ? smooth(k) : outBack(k, 1.1))));
  void film.during(3.2, (k) => {
    swarm.wave.value.set(mix(0.5, 26, 1 - (1 - k) ** 2), 1 - k);
    view.shake = isCalm ? 0 : (1 - k) ** 2 * 2.4;
  });
  glide(view, { high: 0.105, far: back(15.6), roll: film.isTall ? -0.94 : -0.2 }, 9.5);
  await film.wait(1.5);
  sound.mood("home", { loud: 0.8, open: 1500, seconds: 1.2 });
  beds.low.set({ loud: 0.35, frequency: 90 }, 2);
  await film.wait(0.8);
  sound.theme("organ", { beat: 1.05, loud: 0.42, answer: false, wet: 1 });
  sound.theme("organ", { beat: 1.05, loud: 0.2, answer: false, up: -12, wet: 1 });
  await film.wait(5.4);
  play("whole", { loud: 0.07, beat: 0.26 });
  hand.canThrow = true;
  await words.say("somebody");
}
/** Whichever picture is caught, it tells what comes next. In flight nobody can tell them apart. */
function trade(a, b) {
  for (const key of ["key", "file", "shape"]) [a[key], b[key]] = [b[key], a[key]];
  [a.uniforms.picture.value, b.uniforms.picture.value] = [b.uniforms.picture.value, a.uniforms.picture.value];
}
async function moments() {
  for (const [i, one] of pictures.entries()) void film.wait(i * 0.35).then(() => glide(one.uniforms.shown, { value: 1 }, 1.4));
  sound.mood("warm", { loud: 0.55, open: 1000, seconds: 3 });
  film.touched();
  await film.wait(2.6);
  while (pictures.some((one) => !one.isSeen)) {
    const next = pictures.filter((one) => !one.isSeen).sort((a, b) => STORY.indexOf(a.key) - STORY.indexOf(b.key))[0];
    glide(next.uniforms.lit, { value: 1 }, 1);
    await film.until(() => wanted && !wanted.isSeen, next.key === "idea" ? 3.4 : 1.1);
    const one = wanted && !wanted.isSeen ? wanted : next;
    wanted = undefined;
    if (one !== next) trade(one, next);
    if (one.key === "contract") await pair(one);
    else await show(one, 4.6);
  }
}
/** Two lights come out of the ring, turn round each other before the dark, and each gives the other something. Both get brighter. */
async function pair(picture) {
  picture.isSeen = true;
  const c = camera.position.clone().multiplyScalar(0.47);
  const right = V(1, 0, 0).applyQuaternion(camera.quaternion);
  const up = V(0, 1, 0).applyQuaternion(camera.quaternion);
  c.addScaledVector(up, 0.62);
  const two = [0, 1].map((i) => invite({ at: c.clone().addScaledVector(right, i ? 4 : -4), state: "led", tint: i ? [1, 0.80, 0.52] : [1, 0.5, 0.16], light: 0.7, size: 1.35 }));
  for (const one of two) one.isKept = true;
  glide(look.dim, { value: 0.5 }, 1.4);
  const state = { r: 3.6, a: 0.15, light: 0.9 };
  let isTurning = true;
  void (async () => {
    while (isTurning)
      await film.during(0.05, () => {
        state.a += 0.016 * (2.6 / Math.max(state.r, 0.7)) ** 1.1;
        two.forEach((one, i) => {
          const a = state.a + i * Math.PI;
          one.p.copy(c).addScaledVector(right, Math.cos(a) * state.r).addScaledVector(up, Math.sin(a) * state.r * 0.42).addScaledVector(camera.position, 0.02 * Math.sin(a));
          one.light = state.light;
        });
      });
  })();
  sound.note("organ", 57, { loud: 0.16, long: 3, pan: -0.6, wet: 1 });
  sound.note("organ", 64, { loud: 0.14, long: 3, pan: 0.6, wet: 1, late: 0.5 });
  voice(two[0], "need", 3.4, { side: 1, down: -18 });
  void film.wait(0.8).then(() => voice(two[1], "love", 3.2, { side: -1, down: 44 }));
  await glide(state, { r: 0.85 }, 3.4, smooth);
  // Each gives the other a spark.
  const c2 = [invite({ at: two[0].p, state: "led", size: 0.4 }), invite({ at: two[1].p, state: "led", size: 0.4 })];
  await film.during(0.9, (k) => c2.forEach((one, i) => one.p.lerpVectors(two[i].p, two[1 - i].p, smoother(k)).addScaledVector(up, Math.sin(k * 3.14) * (i ? -0.3 : 0.3))));
  for (const one of c2) one.state = "gone";
  sound.thump({ note: 38, loud: 0.5 });
  for (const [i, note] of [50, 57, 62, 66, 69, 74].entries()) sound.note("organ", note, { loud: 0.13, long: 3.4, wet: 1, late: i * 0.03 });
  sound.note("glass", 86, { loud: 0.12, wet: 1 });
  void film.during(0.5, (k) => (state.light = mix(0.9, 4.2, k))).then(() => glide(state, { light: 2.4 }, 1.4));
  await film.wait(1.7);
  await show(picture, 5.2);
  isTurning = false;
  await film.wait(0.1);
  for (const one of two) Object.assign(one, { state: "free", isCaught: true, born: -1, ring: 4 + Math.random(), v: V(-one.p.z, 0, one.p.x).setLength(2.4) });
}
async function trouble() {
  words.hush();
  wanted = undefined;
  sound.mood("tense", { loud: 0.55, open: 800, seconds: 1.2 });
  play("broken", { loud: 0.05, beat: 0.3 });
  // Somebody close to us tears away.
  const a0 = Math.PI / 2 - view.round - 0.5;
  const one = invite({ at: V(Math.cos(a0), 0, Math.sin(a0)).multiplyScalar(6.4), state: "led", light: 2.2, size: 1.5, trail: 2, tint: [1, 0.34, 0.10] });
  one.isKept = true;
  const v0 = Math.sqrt(pull.strength / 6.4) * pull.slow;
  await film.during(1.6, (_, t) => {
    const a = a0 + (t * v0) / 6.4;
    one.p.set(Math.cos(a) * 6.4, 0.1, Math.sin(a) * 6.4);
  });
  sound.air({ from: 260, to: 3000, seconds: 0.9, loud: 0.24, wet: 0.7 });
  sound.note("gong", 37, { loud: 0.3, wet: 1 });
  const from = one.p.clone();
  // Up and out of the ring, into the dark where everybody sees it
  const way = V(-0.92, 1, 0.1).applyQuaternion(camera.quaternion).normalize();
  glide(swarm.shake, { value: isCalm ? 0.25 : 1 }, 0.5);
  void film.during(7, (k, t) => {
    one.p.copy(from).addScaledVector(way, t * 0.8 + t * t * 0.26);
    one.light = 2.2 * (1 - k * 0.85);
  }).then(() => (one.state = "gone"));
  voice(one, "left", 4.6);
  void film.during(1.6, (k) => (view.shake = isCalm ? 0 : (1 - k) * 1.1));
  await film.wait(0.7);
  await words.say("broken", { seconds: 3.1 });
  // Somebody with a long thread of light behind.
  const a1 = Math.PI / 2 - view.round + 1.15;
  const next = invite({ at: V(Math.cos(a1), 0.12, Math.sin(a1)).multiplyScalar(13), state: "led", light: 2, size: 1.15, trail: 2.4, tint: [1, 0.78, 0.46] });
  next.isKept = true;
  void words.say("seen", { seconds: 4.6 });
  voice(next, "kept", 5);
  sound.note("organ", 57, { loud: 0.16, long: 3, wet: 1 });
  await film.during(3.6, (k) => {
    const r = mix(13, 5.6, smooth(k));
    const a = a1 - smooth(k) * 2.0 + 0;
    next.p.set(Math.cos(a) * r, 0.12, Math.sin(a) * r);
  });
  glide(swarm.shake, { value: 0 }, 1.2);
  caught(6);
  sound.mood("home", { loud: 0.7, open: 1300, seconds: 0.8 });
  play("whole", { loud: 0.08, beat: 0.25 });
  void film.during(1.6, (k) => swarm.wave.value.set(mix(4, 22, k), (1 - k) * 0.6));
  Object.assign(next, { state: "free", isCaught: true, born: -1, ring: 5.6, v: V(next.p.z, 0, -next.p.x).setLength(1.6) });
  await film.wait(3.2);
}
async function fall() {
  words.hush();
  act = "fall";
  tellHand();
  hand.canThrow = false;
  for (const one of pictures) glide(one.uniforms.shown, { value: 0 }, 0.8);
  sound.mood("lift", { loud: 0.8, open: 1800, seconds: 2 });
  score.beat = 0.17;
  beds.wind.set({ loud: 0.16, frequency: 1800 }, 2.5);
  to.heavy = 1;
  for (const one of guests) {
    Object.assign(one, { state: "led" });
    glide(one, { trail: 0 }, 1.1);
    glide(one, { light: 0 }, 3, (k) => k * k);
  }
  const seats = guests.map((one) => one.p.clone());
  void film.during(3, (k) => guests.forEach((one, i) => seats[i] && one.p.copy(seats[i]).multiplyScalar(Math.max(0.02, 1 - smooth(k))).applyAxisAngle(V(0, 1, 0), -k * k * 9)));
  glide(hole.gas, { value: 0 }, 3.4, (k) => k ** 1.5);
  glide(view, { far: back(12), high: 0.2 }, 4.2, (k) => k * k);
  await glide(swarm.fall, { value: 1 }, 4, (k) => k ** 1.35);
  // Nothing. Then white.
  score.figure = null;
  sound.hush(0.08);
  for (const bed of [beds.low, beds.wind]) bed.set({ loud: 0 }, 0.08);
  hole.stars.value = 0.25;
  swarm.glow.value = 0;
  // Only the smallest point is left where the sheet once hung.
  heart.light.value = 0.035;
  await film.wait(1.7);
  look.bloom.value = 0.3;
  void film.during(0.9, (k) => (heart.light.value = 0.035 + k * k * 26, heart.size.value = 1 + k * 7));
  sound.note("glass", 81, { loud: 0.06, wet: 1 });
  await glide(look.white, { value: 1 }, 1.0, (k) => k ** 2.2);
}
function toBridge() {
  act = "bridge";
  tellHand();
  box.replaceChildren();
  document.body.classList.replace("busy", "morning");
  document.body.classList.add("morning", "white");
  Object.assign(look.bloom, { value: 0.12 });
  look.exposure.value = 0.74;
  look.split.value = 0.0007;
  look.warm.value = 0.6;
  look.dim.value = 0;
  nora.group.position.set(0, deckAt(0), 0.05);
  nora.group.rotation.y = 2.55;
  nora.pose("stand");
  guest.group.position.set(14.2, deckAt(14.2), 0);
  guest.group.rotation.y = -Math.PI / 2;
  guest.lantern.light = 1;
  guest.pose("walk");
  // The whole bridge in the picture, exactly from the side, as it was drawn.
  // On an upright phone it lies small under a high sky, seen with a wide eye.
  if (film.isTall) return void Object.assign(cam, { x: 0, y: 5, z: 47 / (Math.tan((74 * Math.PI) / 360) * gorge.camera.aspect), tx: 0, ty: 18, tz: 0, fov: 74 });
  const t = Math.tan((34 * Math.PI) / 360);
  Object.assign(cam, { x: 0, y: 0.4, z: Math.max(60, 50.5 / (t * gorge.camera.aspect)), tx: 0, ty: -3.4, tz: 0, fov: 34 });
}
/** From far away to close by: every second brings the same part of the way that is left. */
function fly(to, seconds, ease = smoother) {
  const [a, b] = [V(cam.x, cam.y, cam.z), V(to.x, to.y, to.z)];
  const [p, q] = [V(cam.tx, cam.ty, cam.tz), V(to.tx, to.ty, to.tz)];
  const [r, s] = [a.clone().sub(p), b.clone().sub(q)];
  const [far, close] = [r.length(), s.length()];
  const [fov, at, way] = [cam.fov, V(), V()];
  return film.during(seconds, (k) => {
    const e = ease(k);
    const now = far * (close / far) ** e;
    const done = (far - now) / (far - close);
    at.lerpVectors(p, q, done);
    way.copy(r).normalize().lerp(s.clone().normalize(), e).setLength(now).add(at);
    Object.assign(cam, { x: way.x, y: way.y, z: way.z, tx: at.x, ty: at.y, tz: at.z, fov: mix(fov, 34, e) });
  });
}
async function morning() {
  toBridge();
  look.white.value = 1;
  await film.wait(0.7);
  scratch(3.0);
  gorge.pencil.strong.value = 1;
  await film.during(isCalm ? 1.5 : 3.4, (k) => (gorge.pencil.reveal.value = k));
  await film.wait(0.7);
  sound.mood("open", { loud: 0.35, open: 700, seconds: 4 });
  beds.river.set({ loud: 0.035 }, 4);
  beds.wind.set({ loud: 0.02, frequency: 520 }, 4);
  for (const [i, late] of [1.6, 4.4, 8.3, 13, 19].entries()) bird(late, (i % 3) - 1, (i % 2) * 3);
  glide(look.white, { value: 0 }, 5.4, smooth);
  void film.wait(1.9).then(() => glide(gorge.pencil.strong, { value: 0 }, 3.2));
  void film.wait(2.4).then(() => document.body.classList.remove("white"));
  await film.wait(3.1);
  const close = film.isTall ? { x: -3.1, y: 1.9, z: 8.2, tx: 0.55, ty: 1.45, tz: 0 } : { x: -3.4, y: 1.75, z: 7.6, tx: 1.05, ty: 1.55, tz: 0 };
  void fly(close, isCalm ? 3 : 12.5);
  await film.wait(4.2);
  creak(1);
  // From the other side somebody comes.
  const walk = film.during(15.5, (k, t) => {
    const x = Math.max(1.42, 14.2 - t * 0.86);
    guest.group.position.set(x, deckAt(x), 0.0);
  });
  for (let i = 0; i < 11; i++) creak(5.4 + i * 0.66);
  await film.wait(5.2);
  nora.lookAt(guest.group);
  await film.wait(2.2);
  void film.during(2.4, (k) => (nora.group.rotation.y = mix(2.55, 1.5, smoother(k))));
  await walk;
  guest.pose("stand");
  guest.lookAt(nora.group);
  // The answer to the four notes of the ring.
  ANSWER.forEach((note, i) => {
    sound.note("organ", note, { loud: 0.2, long: i === 3 ? 4 : 1.1, late: i * 1.05, wet: 1 });
    sound.note("organ", note - 12, { loud: 0.1, long: i === 3 ? 4 : 1.1, late: i * 1.05, wet: 1 });
  });
  sound.mood("home", { loud: 0.5, open: 1000, seconds: 3 });
  guest.pose("lift", 0.55);
  void film.wait(1.4).then(() => nora.pose("reach", 0.7));
  glide(cam, film.isTall ? { x: -1.5, y: 1.95, z: 7.2, tx: 0.80, ty: 1.45 } : { x: -1.7, y: 1.85, z: 6.2, tx: 0.95, ty: 1.55 }, 12, smooth);
  await film.wait(5.6);
  await words.say("name", { seconds: 3.4 });
  await film.wait(0.6);
  await words.say("bring", { seconds: 4.6 });
  await film.wait(0.6);
  const v = guest.lantern.position(V()).project(gorge.camera);
  document.body.classList.remove("morning");
  beds.river.set({ loud: 0 }, 2);
  await words.end({ from: { x: (v.x * 0.5 + 0.5) * innerWidth, y: (0.5 - v.y * 0.5) * innerHeight, size: 60 } });
}

// ---------------------------------------------------------------------------------------------------------- to jump

/** For the tour: puts the world as it is at the beginning of an act. */
const jumps = {
  throw() {
    skip();
    isLetGo = film.isReady = true;
    act = "throw";
    paperAt.fall = 1;
    sheet.pale.value = 1.25;
    lamp.isFree = true;
    hole.gas.value = 0;
    Object.assign(view, { far: back(21), high: 1.02, round: 0.6, roll: 0 });
  },
  grow() {
    jumps.throw();
    hand.count = 9;
    weigh();
    hand.canThrow = true;
    for (let i = 0; i < 9; i++) throwOne();
  },
  stand() {
    jumps.grow();
    Object.assign(view, { high: 0.62, far: back(19.5), roll: film.isTall ? -0.5 : -0.09 });
    pull.strength = 62;
    to.heavy = space.heavy.value = 0.42;
    swarm.come.value = 1;
    hole.gas.value = 0.75;
    heart.light.value = 1.5;
  },
  moments() {
    jumps.stand();
    glides.clear();
    act = "hole";
    document.body.classList.add("busy");
    paper.visible = false;
    heart.light.value = 0;
    space.heavy.value = hole.gas.value = 1;
    pull.slow = to.slow = 0.42;
    Object.assign(view, { high: 0.105, far: back(15.6), roll: film.isTall ? -0.94 : -0.2 });
  },
};
const ACTS = { sheet: letGo, first, throw: gather, grow, stand, moments, trouble, fall, bridge: morning };
async function from(name) {
  const names = Object.keys(ACTS);
  if (name !== "sheet") (jumps[name] ?? { first: jumps.throw, trouble: jumps.moments, fall: jumps.moments, bridge: () => skip() }[name])();
  for (const one of names.slice(names.indexOf(name))) {
    film.act = one;
    globalThis.ascent?.bookmark(one).catch(() => {});
    await ACTS[one]();
  }
}
film.start();
aim(0);
let wish;
globalThis.ascent?.onSpot?.((spot) => (wish = Object.hasOwn(ACTS, spot) ? spot : undefined));
globalThis.film = Object.assign(film, { view, space, hole, swarm, look, cam, gorge, pictures, hand, guests, words, throwOne, to, onPage, paper, get state() { return act; }, get seen() { return pictures.filter((one) => one.isSeen).length; } });
await film.wait(0.25);
void from(wish ?? "sheet");
