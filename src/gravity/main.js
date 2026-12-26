// Give It Gravity. Nora's idea, the website that keeps a part, the black hole that pulls in whom the idea fits, one job in three steps, and a bridge.
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, outBack, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { ANSWER, sound } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import * as gorge from "./bridge/gorge.js";
import { deckAt } from "./bridge/model.js";
import { find, good, goodPart, layTags, mark, marks, quiet, shot, showShot, site, tag, writeFind, writeGood, writeSite } from "./cards.js";
import { develop, fit, look, renderer } from "./print.js";
import { beds, bird, boom, caught, creak, play, score, scratch, stepScore } from "./score.js";
import { createSigner, fits } from "./signatures.js";
import { extras } from "./space/extras.js";
import { guestGroup, guests, invite, moveGuests, pull, showGuests } from "./space/guests.js";
import { createSwarm, swarm } from "./space/lanterns.js";
import { sheetFor, terms, posting } from "./folio.js";
import { submissions } from "./check.js";
import { cuts } from "./cuts.js";
import { createPicture } from "./space/pictures.js";
import { paper, sheet, write } from "./space/sheet.js";
import { aim, camera, drawSpace, fitSpace, hole, onPage, scene, space, view } from "./space/stage.js";
import { coins, drawStand, mira, eye, fitStand, fromPage, nora, onStand, places, stepStand, sums } from "./stand/stand.js";
import times from "./voice.json";
import { spoken } from "./words.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const ZERO = V();
const isSmall = matchMedia("(pointer: coarse)").matches;
const people = createSwarm(isSmall ? 3000 : 5600);
scene.add(paper, ...extras, people, guestGroup);
let act = "idea";
let spun = 0;

// ---------------------------------------------------------------------------------------------------------- the clock

/** What moves by itself towards where it should be. x and y: how far the eye looks beside the middle. */
const to = { heavy: 0, slow: 1, x: 0, y: 0 };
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
const cam = { x: 0, y: 1.2, z: 32, tx: 0, ty: 0, tz: 0, fov: 34 };
/** Where the sheet hangs: before our eyes (fall 0) or in the middle of the space (fall 1). face: how much it looks at us there. */
const paperAt = { fall: 0, face: 0, turn: 0, scale: 1 };
const isHere = () => act !== "bridge";

const film = createFilm({
  step(dt, time) {
    space.time.value = look.time.value = sheet.time.value = time;
    stepScore(dt);
    if (isHere()) stepSpace(dt, time);
    else {
      nora.update(dt);
      mira.update(dt);
      mira.lantern.position(gorge.air.lampAt.value);
      gorge.air.lamp.value = mira.lantern.light * 0.5;
      lookAtBridge();
    }
    layGood();
    layFind();
    layTags(film);
  },
  draw(dt) {
    if (film.isBlind || film.reading) return;
    if (isHere()) {
      showGuests();
      drawSpace(drawStand);
      return;
    }
    gorge.drawGorge(film.time);
    develop();
    gorge.pencil.draw();
  },
  resize({ W, H, ratio }) {
    renderer.setPixelRatio(ratio);
    renderer.setSize(W, H, false);
    const [w, h] = [Math.round(W * ratio), Math.round(H * ratio)];
    fit(w, h);
    fitSpace(w, h, W / H);
    fitStand(w, h, { W, H });
    gorge.fitGorge(w, h, W / H);
    gorge.pencil.screen.value.set(w, h);
    // A phone marches with fewer and longer steps.
    const load = w * h;
    hole.steps.value = load > 2.6e6 && isSmall ? 64 : isSmall ? 74 : 104;
    hole.fine.value = isSmall ? 0.135 : 0.1;
    if (smallPages !== film.isTall) reprint();
    if (S.shot) layShot(S.shot);
  },
});
function stepSpace(dt, time) {
  pull.slow = follow(pull.slow, to.slow, dt, 1.2);
  spun += dt * Math.sqrt(pull.strength) * pull.slow;
  hole.spun.value = swarm.spun.value = spun;
  moveGuests(dt, spun);
  if (!S.isStanding) space.heavy.value = follow(space.heavy.value, to.heavy, dt, 2.2);
  for (const one of pictures) one.move(spun);
  // The middle of the space lies a little above the middle of the page: below stand the people, and the words.
  view.x = follow(view.x, to.x, dt, 1.4);
  view.y = follow(view.y, to.y - (film.isTall ? 0.095 : film.H < 520 ? 0.05 : 0.06), dt, 1.4);
  view.round += dt * 0.006 * (isCalm ? 0.3 : 1);
  aim();
  hang(dt, time);
  stepStand(dt, true);
}
const words = createWords(film, sound, spoken, (_, lines) => {
  write(lines.notes);
  writeSite(lines.site);
  writeFind(lines.find);
});
const teller = createTeller(film, sound, words, times);
const STEPS = ["s1", "s2", "s3"];
const delivery = submissions();
const scenes = cuts(film, sound, words, teller, delivery);
const deal = film.deal = { signatures: [], paid: false, accepted: false };
/** The narrator begins a line. `at` waits until a word of it is said, `done` until all of it is. */
function say(key, options) {
  const from = film.time;
  const done = teller.tell(key, options);
  return {
    done,
    at(name, early = 0) {
      const when = from + teller.at(key, words.of("cues")[name]) - early;
      return film.until(() => film.time >= when);
    },
  };
}
/** How far the eye has to go back so that a thing as wide as the window is still in it on a phone. */
const back = (far) => far * (film.isTall ? 1.62 : 1);

// ---------------------------------------------------------------------------------------------------------- the sheets

const [q1, q2] = [new THREE.Quaternion(), new THREE.Quaternion()];
const near = V();
/** Hangs a sheet before our eyes: x and y from -1 to 1, as high and as wide as these parts of the page at most. */
function before(mesh, { x, y, high, wide, turn = 0 }, time) {
  const t = Math.tan((camera.fov * Math.PI) / 360);
  const far = Math.max(1 / (2 * t * high), 1.414 / (2 * t * camera.aspect * wide));
  near.set(x * t * far * camera.aspect, y * t * far, -far).applyMatrix4(camera.matrixWorld);
  q1.setFromEuler(new THREE.Euler(-0.12 + Math.sin(time * 0.5 + x) * 0.05, -0.16 + Math.sin(time * 0.37 + y) * 0.09 + turn, -0.045 + Math.sin(time * 0.43 + x) * 0.02)).premultiply(camera.quaternion);
  mesh.position.copy(near);
  mesh.quaternion.copy(q1);
  return { t, far };
}
/** Where the three sheets hang: her own, the sign and the song. */
const HANGS = {
  wide: [{ x: 0.03, y: 0.3, high: 0.48, wide: 0.5 }, { x: 0.76, y: 0.62, high: 0.2, wide: 0.2, turn: -0.12 }, { x: 0.76, y: 0.1, high: 0.2, wide: 0.2, turn: -0.12 }],
  tall: [{ x: 0, y: 0.5, high: 0.3, wide: 0.82 }, { x: -0.1, y: 0.09, high: 0.12, wide: 0.34 }, { x: 0.62, y: 0.02, high: 0.12, wide: 0.34 }],
};
const hangs = () => HANGS[film.isTall ? "tall" : "wide"];
function hang(dt, time) {
  const { t, far } = before(paper, hangs()[0], time);
  sheet.lampAt.value.set(-0.62 * t * far * camera.aspect, -0.05 * t * far, -far * 0.72).applyMatrix4(camera.matrixWorld);
  const e = paperAt.fall;
  q2.setFromEuler(new THREE.Euler(-1.15 + Math.sin(time * 0.3) * 0.2, paperAt.turn, 0.2 + Math.sin(time * 0.24) * 0.2, "YXZ"));
  paperAt.turn += dt * 0.12;
  paper.position.lerp(ZERO, e);
  if (paperAt.face) {
    q1.setFromEuler(new THREE.Euler(-0.05 + Math.sin(time * 0.5) * 0.05, Math.sin(time * 0.37) * 0.14, Math.sin(time * 0.43) * 0.03)).premultiply(camera.quaternion);
    q2.slerp(q1, paperAt.face);
  }
  paper.quaternion.slerp(q2, smooth(e * 1.15));
  // It sails: a leaf does not fall straight.
  const sail = Math.sin(e * Math.PI);
  paper.position.addScaledVector(near.set(Math.sin(e * 9), 0, Math.cos(e * 7)), sail * 0.9);
  paper.scale.setScalar(mix(1, film.isTall ? 3.9 : 4.4, e) * paperAt.scale);
  sheet.curl.value = 1 + sail * 2.2;
  extras.forEach((one, i) => {
    one.visible = one.uniforms.shown.value > 0.004;
    if (one.visible) before(one, hangs()[i + 1], time);
  });
}

// ---------------------------------------------------------------------------------------------------------- the people

const signNora = createSigner();
const signMira = createSigner();
/** Where somebody's name stands: on the rock under the feet. */
const under = (place) => () => {
  const { x, y, metre } = onStand(V(place.x, 0, 0));
  return { x, y: y + metre * (film.isTall ? 0.16 : 0.12) };
};
const over = (one, more = 0.16) => () => onStand(one.head(V()).add(V(0, more + 0.14, 0)));
const names = {};
const nameOf = (who) => (names[who] ??= tag(film, under(places[who]), () => words.of(who), { className: "name", grow: [-0.5, 0] }));
const unname = (who) => (quiet(names[who]), delete names[who]);
const spot = (x, y) => () => ({ x: film.W * x, y: film.H * y });

async function walkIn(seconds = 1.9) {
  Object.assign(places.mira, { off: film.isTall ? 1.9 : 2.4, turn: -Math.PI / 2 });
  mira.lantern.light = 1;
  mira.pose("walk");
  await glide(places.mira, { off: 0 }, seconds, (k) => 1 - (1 - k) ** 1.6);
  mira.pose("stand");
  void glide(places.mira, { turn: -1.05 }, 0.7);
  mira.lookAt(nora);
}
const hand = (one) => one.hand("right", V()).add(V(0, 0.12, 0.25));
const bow = (a, b, high, k) => a.clone().multiplyScalar((1 - k) ** 2).addScaledVector(b, k * k).addScaledVector(V((a.x + b.x) / 2, Math.max(a.y, b.y) + high, 0.3), 2 * k * (1 - k));
/** The coins go from Nora to Mira, one after the other. `cut` is the number of the one that somebody keeps on the way, `keptAt` where. */
async function pay({ high, seconds = 1.5, beat = 0.13, cut = -1, keptAt } = {}) {
  await Promise.all(coins.map(async (coin, i) => {
    await film.wait(i * beat);
    const [a, b] = [hand(nora), i === cut ? keptAt() : hand(mira)];
    coin.visible = true;
    coin.scale.setScalar(1);
    sound.note("glass", 74 + (i % 4) * 2, { loud: 0.06, pan: -0.5 });
    await film.during(seconds, (k) => {
      const e = smooth(k);
      if (i === cut) coin.position.lerpVectors(a, b, e).add(V(0, Math.sin(e * Math.PI) * 0.2, 0));
      else coin.position.copy(bow(a, b, high, e));
      coin.scale.setScalar(Math.min(1, k * 7) * (i === cut ? mix(1, 1.5, smooth(k * 3 - 2)) : Math.min(1, (1 - k) * 9)));
    });
    if (i !== cut) coin.visible = false;
    sound.note(i === cut ? "wood" : "glass", i === cut ? 45 : 81 + (i % 3) * 2, { loud: i === cut ? 0.3 : 0.08, pan: i === cut ? 0 : 0.5 });
  }));
}

// ---------------------------------------------------------------------------------------------------------- pictures of the app

const KEYS = ["idea", "job", "offer", "contract", "rated"];
await Promise.all([document.fonts.load("465 79px Fraunces"), document.fonts.load('500 40px "Plex Sans"')]);
let smallPages = film.isTall;
const pictures = KEYS.map((key, i) => Object.assign(createPicture({
  image: sheetFor(key, words.language, smallPages), ring: 6.5, phase: -i * 1.047 + 0.4, high: 0.7 + (i % 2) * 0.45,
}), { key }));
const picture = (key) => pictures[KEYS.indexOf(key)];
function reprint() {
  smallPages = film.isTall;
  for (const one of pictures) one.load(sheetFor(one.key, words.language, smallPages));
  if (S.shot) showShot(S.shot.image, "Horizon");
}
words.onChange(reprint);
/** What is on the page now: the picture, how far it has come, and from where. */
const S = { isStanding: false, shot: undefined, come: 0, from: () => ({ x: 0, y: 0 }), find: 0, findFrom: () => ({ x: 0, y: 0 }), good: 0, copies: 0, key: 0 };
/** Between the two people, over the gap. A picture that is too tall shows its upper part. */
function shotBox(one) {
  const { W, H, isTall } = film;
  const isLow = H < 520;
  const top = isTall ? 128 : isLow ? 52 : 78;
  const [most, high] = isTall ? [W * 0.92, H * 0.315] : isLow ? [W * 0.58, H * 0.5] : [W * 0.56, H * 0.525];
  const shape = one.shape ?? (isTall ? 1.35 : 1.84);
  const w = Math.min(most, high * shape);
  return { w, h: w / shape, x: W / 2, y: top + w / shape / 2, shape };
}
function layShot(one) {
  const { w, h, x, y } = shotBox(one);
  const from = S.from();
  const k = S.come;
  Object.assign(shot.style, { width: `${w}px`, height: `${h}px`, opacity: clamp(k * 3), transform: `translate(${mix(from.x, x, k) - w / 2}px, ${mix(from.y, y, k) - h / 2}px) scale(${mix(0.08, 1, k)})` });
  // The contract keeps its lower half free for the two signatures.
  const isInside = one.key === "contract";
  marks.classList.toggle("inside", isInside);
  Object.assign(marks.style, { top: `${isInside ? y - h * 0.08 : y + h / 2 + (film.isTall || film.H < 520 ? 6 : 14)}px` });
}
/** A picture of the app comes out of somebody's hand and stands still over the gap. */
async function bring(key, who, seconds = 0.9) {
  const one = picture(key);
  const at = who ? onStand(hand(who)) : { x: film.W / 2, y: film.H * 0.4 };
  Object.assign(S, { shot: one, come: 0, from: () => at });
  showShot(one.image, `Horizon: ${key}`);
  sound.air({ from: 300, to: 1400, seconds: 0.7, loud: 0.08, wet: 0.7 });
  sound.note("organ", [62, 64, 66, 69, 74][KEYS.indexOf(key)], { loud: 0.14, long: 1.4, wet: 1 });
  await film.during(isCalm ? 0.4 : seconds, (k) => ((S.come = isCalm ? 1 : outBack(k, 0.5)), layShot(one), isCalm && (shot.style.opacity = k)));
}
async function putAway(seconds = 0.45) {
  marks.replaceChildren();
  S.shot = undefined;
  await film.during(seconds, (k) => (shot.style.opacity = 1 - k));
}
/** The picture flies off into the ring, where the light bends it, and everybody passes it. */
async function letFly(seconds = 1.7) {
  const one = S.shot;
  const { w, h, x, y, shape } = shotBox(one);
  one.uniforms.shape.value = shape;
  one.uniforms.crop.value = 1;
  one.uniforms.box.value.set((x / film.W) * 2 - 1, 1 - (y / film.H) * 2, w / film.W, h / film.H);
  Object.assign(one.uniforms.near, { value: 1 });
  Object.assign(one.uniforms.shown, { value: 1 });
  one.uniforms.lit.value = 1;
  // Its place is in front of the hole, slowly on to the right, away from the two people.
  const [first, last] = [-1.62, -1.3];
  void film.during(6, (k) => (one.phase = -view.round - mix(first, last, k) - spun / one.ring ** 1.5));
  // The promise that cued this move can resolve after WebGL has finished
  // drawing the current frame. Keep the paper until the *next* tick, when
  // its twin in the ring is rendered for the first time.
  void film.during(0, () => {
    marks.replaceChildren();
    S.shot = undefined;
    shot.style.opacity = 0;
  });
  sound.air({ from: 1300, to: 260, seconds: 1.1, loud: 0.08, wet: 0.7 });
  await glide(one.uniforms.near, { value: 0 }, isCalm ? 0.5 : seconds);
  return one;
}

/** The search comes out of Mira's hand. */
function layFind() {
  const k = S.find;
  find.style.visibility = k > 0.004 ? "visible" : "hidden";
  if (k <= 0.004) return;
  const [w, h] = [find.offsetWidth, find.offsetHeight];
  const from = S.findFrom();
  const y = film.H * (film.isTall ? 0.12 : film.H < 520 ? 0.09 : 0.13) + h / 2;
  find.style.opacity = clamp(k * 2);
  find.style.transform = `translate(${mix(from.x, film.W * (film.H < 520 ? 0.43 : 0.5), k) - w / 2}px, ${mix(from.y, y, k) - h / 2}px) scale(${mix(0.08, 1, k)})`;
}

// ---------------------------------------------------------------------------------------------------------- the good name

/** Beside Mira, or over her on a narrow screen. She takes it along because it hangs on what is hers. */
function layGood() {
  good.style.visibility = S.good > 0.004 ? "visible" : "hidden";
  if (S.good <= 0.004) return;
  const { x, y } = onStand(mira.head(V()));
  const [w, h] = [good.offsetWidth, good.offsetHeight];
  const left = film.isTall ? clamp(x - w / 2, 10, film.W - w - 10) : x - w - film.H * 0.12;
  const top = film.isTall ? Math.max(54, y - h - 34) : Math.max(film.H < 520 ? 10 : 40, y - h * 0.52);
  good.style.opacity = S.good;
  good.style.transform = `translate(${left}px, ${top + (1 - S.good) * 14}px) rotate(${(isCalm ? 0 : Math.sin(film.time * 1.3) * 0.7 * S.key).toFixed(3)}deg)`;
  good.style.setProperty("--copies", S.copies.toFixed(3));
  good.style.setProperty("--key", S.key.toFixed(3));
}

// ---------------------------------------------------------------------------------------------------------- the acts

/** Something everybody knows: an idea, and nobody to do it with. */
async function idea() {
  act = "idea";
  Object.assign(view, { far: back(21), high: 1.02, round: 0.6, roll: 0 });
  sheet.lamp.value = film.isTall ? 0.72 : 1;
  sheet.pale.value = 0.18;
  hole.stars.value = 0.65;
  hole.gas.value = 0;
  nora.lantern.light = 1;
  mira.lantern.light = 0;
  teller.ready("idea", "sites", "pull");
  await film.wait(0.05);
  await opening(film, { to: () => ({ ...onStand(nora.lantern.position(V())), size: 34 }), hold: 0.7, seconds: 1.2 });
  sound.mood("alone", { loud: 0.4, open: 420 });
  nora.lookAt(fromPage(film.W * 0.5, film.H * 0.3, -1));
  nameOf("nora");
  const line = say("idea", { rest: 0.4 });
  await film.wait(0.8);
  const gap = tag(film, spot(0.5, film.isTall ? 0.62 : film.H < 520 ? 0.62 : 0.7), () => words.of("gorge"), { className: "name", grow: [-0.5, -0.5] });
  const labels = [];
  for (const [i, key] of [["orSign"], ["orSong"]].entries()) {
    await line.at(key[0], 0.35);
    const one = extras[i];
    glide(one.uniforms.shown, { value: 1 }, 0.7);
    sound.note("glass", 74 + i * 4, { loud: 0.09, pan: 0.6, wet: 0.9 });
    labels.push(tag(film, () => {
      const at = hangs()[i + 1];
      const high = Math.min(film.H * at.high, (film.W * at.wide) / 1.414);
      return { x: (at.x * 0.5 + 0.5) * film.W, y: (0.5 - at.y * 0.5) * film.H + high * 0.55 };
    }, () => words.of(i ? "aSong" : "aSign"), { grow: [-0.5, 0] }));
  }
  await line.at("alone", 0.1);
  quiet(...labels, gap);
  for (const one of extras) glide(one.uniforms.shown, { value: 0 }, 0.8);
  glide(sheet.lamp, { value: 0.34 }, 1.6);
  sound.mood("alone", { loud: 0.3, open: 300, seconds: 1.4 });
  nora.lookAt(fromPage(film.W * 0.9, film.H * 0.55));
  await film.wait(0.4);
  const empty = tag(film, () => onStand(V(-places.nora.x, film.isTall ? 0.5 : 0.75, 0)), () => words.of("nobody"), { className: "ghost" });
  await line.done;
  quiet(empty);
}
/** How it usually goes: a company sits in between. It keeps a part of the money, and later the reviews. */
async function sites() {
  act = "sites";
  void glide(paperAt, { fall: 1 }, 2);
  void glide(sheet.shown, { value: 0 }, 1.3);
  sound.mood("open", { loud: 0.4, open: 620, seconds: 1.5 });
  const line = say("sites", { rest: 0.7 });
  site.classList.add("shown");
  nora.lookAt(null);
  await film.wait(0.4);
  void walkIn(1.7);
  await film.wait(0.7);
  nameOf("mira");
  await line.at("cut", 1.1);
  const kept = () => {
    const { right, top } = site.getBoundingClientRect();
    return fromPage(right - 46, top - (film.H < 520 ? 12 : 20), 0.2);
  };
  nora.pose("reach");
  void pay({ high: 2.2, cut: 2, keptAt: kept, seconds: 1.6 }).then(() => nora.pose("stand"));
  await film.wait(1.9);
  const cut = tag(film, () => {
    const { x, y, metre } = onStand(coins[2].position);
    return { x: x - metre * 0.24, y };
  }, () => words.of("theCut"), { className: "bad", grow: [-1, -0.5] });
  await line.at("leave");
  nora.pose("stand");
  mira.pose("walk");
  mira.lookAt(null);
  glide(places.mira, { turn: Math.PI / 2 }, 0.6);
  unname("mira");
  void glide(places.mira, { off: film.isTall ? 2 : 2.6 }, 2.5, (k) => k * k * (2 - k));
  await line.at("stay", 0.2);
  quiet(cut);
  coins[2].visible = false;
  site.classList.add("left");
  sound.note("wood", 50, { loud: 0.25 });
  const stay = tag(film, () => {
    const { left, right, bottom } = site.querySelector(".hers").getBoundingClientRect();
    return { x: film.isTall ? (left + right) / 2 : right - 70, y: bottom + 6 };
  }, () => words.of("stays"), { className: "bad", grow: [-0.5, 0] });
  await line.done;
  quiet(stay);
  site.classList.remove("shown");
  mira.lantern.light = 0;
  mira.pose("stand");
}
const ray = new THREE.Raycaster();
/** The point of the disk that is seen at this part of the page. */
function onDisk(x, y) {
  ray.setFromCamera(new THREE.Vector2(x * 2 - 1, 1 - y * 2), camera);
  const { origin, direction } = ray.ray;
  return origin.clone().addScaledVector(direction, -origin.y / direction.y).setY(0).clampLength(4, 11);
}
/** She publishes it, somebody searches and answers. Then many come, and all of them stay round the idea. */
async function gravity() {
  act = "pull";
  Object.assign(paperAt, { fall: 1, face: 1, scale: 0.7 });
  sheet.lamp.value = 0;
  sheet.pale.value = 0.5;
  sheet.round.value = 0.8;
  glide(hole.stars, { value: 1 }, 3);
  sound.mood("night", { loud: 0.45, open: 560, seconds: 2 });
  void sound.cue("orbit", { level: 0.94 });
  const line = say("pull", { rest: 2.31 });
  nora.pose("lift", 0.6);
  nora.lookAt(fromPage(film.W * 0.5, film.H * 0.3));
  await film.wait(0.3);
  void walkIn(1.8).then(() => act === "pull" && mira.pose("lift", 0.6));
  void film.wait(1.2).then(() => nameOf("mira"));
  await bring("idea", nora);
  await line.at("helps", 0.35);
  nora.pose("stand");
  // It is out there now, and she looks for something like it.
  const middle = () => ({ x: film.W / 2, y: film.H * (film.isTall ? 0.3 : 0.36) });
  S.from = middle;
  const one = S.shot;
  await film.during(0.45, (k) => ((S.come = 1 - smoother(k)), layShot(one), (shot.style.opacity = 1 - smooth(k * 1.6 - 0.6))));
  S.shot = undefined;
  sound.thump({ note: 33, loud: 0.4, seconds: 0.9 });
  S.findFrom = () => onStand(hand(mira));
  await glide(S, { find: 1 }, 0.6, (k) => outBack(k, 0.4));
  await line.at("searches", 0.3);
  const typed = find.querySelector(".box span");
  for (const letter of words.of("find").word) {
    typed.textContent += letter;
    sound.note("wood", 74, { loud: 0.07, pan: 0.4 });
    await film.wait(0.11);
  }
  await line.at("finds", 0.25);
  find.classList.add("found");
  sound.note("glass", 81, { loud: 0.12, wet: 0.9 });
  await line.at("answers", 0.1);
  const answer = tag(film, over(mira), () => words.of("sayHelp"), { className: "says" });
  nora.lookAt(mira);
  await line.at("pulls");
  // What she found becomes the drawing in the middle, and it stays there.
  S.findFrom = () => onPage(ZERO);
  glide(sheet.shown, { value: 1 }, 0.8);
  void glide(S, { find: 0 }, 0.7);
  const mine = tag(film, underIdea, () => words.of("herIdea"), { className: "big", grow: [-0.5, 0] });
  mira.pose("stand");
  sound.mood("lift", { loud: 0.55, open: 900, seconds: 3 });
  play("gather", { loud: 0.05, beat: 0.34 });
  const long = 5.9;
  glide(view, { high: 0.62, far: back(19.5), roll: film.isTall ? -0.5 : -0.09 }, long);
  glide(pull, { strength: 62 }, long * 0.7);
  to.heavy = 0.42;
  glide(paperAt, { scale: film.isTall ? 0.62 : 0.55 }, long);
  glide(hole.gas, { value: 0.75 }, long, (k) => k ** 2.2);
  glide(eye, { warm: 0.55 }, long, (k) => k * k);
  const growing = film.during(long, (k) => {
    swarm.come.value = Math.max(swarm.come.value, 0.02 + 0.98 * k ** 1.5);
    score.loud = mix(0.05, 0.13, k);
    score.beat = mix(0.34, 0.2, k);
    beds.low.set({ loud: mix(0.1, 0.55, k * k), frequency: mix(70, 130, k) }, 0.4);
    beds.wind.set({ loud: 0.1 * k * k, frequency: mix(300, 1500, k * k) }, 0.4);
    view.swell = isCalm ? 0 : 0.35 * Math.sin(Math.PI * smooth(k)) ** 2;
  });
  const calls = [["sums", 0.72, 0.17], ["larch", 0.3, 0.14], ...(film.isTall ? [["rope", 0.16, 0.42]] : [["rope", 0.27, 0.5]])];
  const labels = [];
  for (const [i, [key, x, y]] of calls.entries()) {
    const at = onDisk(x, y);
    const guest = invite({ at, speed: V(-at.z, 0, at.x).setLength(Math.sqrt(pull.strength / at.length()) * 0.72), ring: 4 + i * 0.7, size: 1.35 });
    guest.onCatch = () => caught(i + 2);
    guest.isKept = true;
    sound.note("glass", 74 + i * 3, { loud: 0.08, wet: 1 });
    labels.push(tag(film, () => {
      const p = onPage(guest.p);
      return { x: p.x, y: p.y - 16 };
    }, () => words.of("guests")[key]));
    await film.wait(0.3);
  }
  quiet(answer);
  nora.lookAt(fromPage(film.W * 0.5, film.H * 0.38, -7));
  mira.lookAt(fromPage(film.W * 0.5, film.H * 0.38, -7));
  void film.wait(1.7).then(() => quiet(...labels));
  await growing;
  await line.done;
  quiet(mine);
}
/** Under the drawing in the middle. */
const underIdea = () => {
  const { x, y, size } = onPage(ZERO);
  return { x, y: y + size * paper.scale.x * 0.54 + 4 };
};
/** A moment without a sound. It gets dark, one single light runs round, and then even the light bends round the idea. */
async function stand() {
  act = "stand";
  teller.ready("river", "stepOne", "stepTwo");
  score.figure = null;
  sound.hush(0.12);
  for (const bed of [beds.low, beds.wind]) bed.set({ loud: 0 }, 0.12);
  view.swell = 0;
  S.isStanding = true;
  unname("nora");
  unname("mira");
  glide(look.exposure, { value: 0.22 }, 0.5);
  to.slow = 0.12;
  const runner = invite({ at: V(4.6, 0, 0), state: "led", size: 0.5, light: 1.8, trail: 2 });
  runner.isKept = true;
  await film.during(1.2, (k) => {
    const a = view.round * -1 + 2.4 + smooth(k) * 7;
    runner.p.set(Math.cos(a) * 3.6, 0, Math.sin(a) * 3.6);
  });
  Object.assign(runner, { state: "gone", light: 0 });
  boom();
  const start = space.heavy.value;
  // The travelling light opens the iris over six frames at 25 fps.
  // The glow subsides much more slowly, leaving the drawing readable.
  const rise = isCalm ? 0.62 : 0.24;
  const peak = isCalm ? 1.08 : 1.57;
  const dark = look.exposure.value;
  void film.during(1.6, (k) => {
    const t = k * 1.6;
    look.exposure.value = t < rise
      ? mix(dark, peak, smooth(t / rise))
      : mix(peak, 1, smooth((t - rise) / (1.6 - rise)));
  });
  glide(hole.gas, { value: 1 }, rise);
  to.slow = 0.42;
  eye.warm = 1;
  void film.during(isCalm ? 0.8 : 2.2, (k) => (space.heavy.value = mix(start, 1, isCalm ? smooth(k) : outBack(k, 1.1))));
  void film.during(3.2, (k) => {
    swarm.wave.value.set(mix(0.5, 26, 1 - (1 - k) ** 2), 1 - k);
    // A damped recoil tied to this moment in the story, independent of
    // the voice's language and the number of seconds since the opening.
    const t = k * 3.2;
    view.swell = isCalm ? 0 : -1.65 * Math.sin(t * 7) * Math.exp(-2.8 * t) * (1 - k * k);
  });
  glide(view, { high: 0.105, far: back(15.6), roll: film.isTall ? -0.94 : -0.2 }, 6);
  await film.wait(0.8);
  sound.mood("home", { loud: 0.8, open: 1500, seconds: 1.2 });
  beds.low.set({ loud: 0.35, frequency: 90 }, 2);
  const mine = tag(film, underIdea, () => words.of("herIdea"), { className: "big", grow: [-0.5, 0] });
  sound.theme("organ", { beat: 0.8, loud: 0.275, answer: false, wet: 1 });
  sound.theme("organ", { beat: 0.8, loud: 0.12, answer: false, up: -12, wet: 1 });
  await film.wait(3.4);
  quiet(mine);
  glide(eye, { dim: 0.52 }, 1);
  glide(sheet.shown, { value: 0.25 }, 1);
}
async function river() {
  act = "river";
  // Let the river take over from the organ before the first words.
  sound.mood("home", { loud: 0.48, open: 1000, seconds: 1.5 });
  beds.low.set({ loud: 0.07, frequency: 70 }, 1.1);
  await scenes.witness();
}
/** The first job covers only a model. */
async function stepOne() {
  act = "one";
  nameOf("nora");
  nameOf("mira");
  sound.mood("warm", { loud: 0.5, open: 900, seconds: 2 });
  beds.low.set({ loud: 0.16, frequency: 90 }, 2);
  teller.steps(STEPS, 1);
  const line = say("stepOne", { rest: 1.1 });
  nora.lookAt(null);
  nora.pose("lift", 0.6);
  await bring("job", nora);
  nora.pose("stand");
  await line.at("signed");
  deal.post = signNora(posting(words.language));
  mark(words.of("signedNora"), deal.post, "hers");
  sound.air({ from: 2600, to: 3600, seconds: 0.5, loud: 0.05, pan: -0.3 });
  await line.at("everybody");
  const job = await letFly(1.6);
  const label = tag(film, () => onPage(job.at), () => words.of("herJob"), { grow: [-0.5, 1] });
  void film.during(2.2, (k) => swarm.wave.value.set(mix(5, 24, 1 - (1 - k) ** 2), (1 - k) * 0.8));
  caught(5);
  // Somebody has found it.
  mira.lookAt(fromPage(film.W * 0.6, film.H * 0.3));
  void film.wait(0.8).then(() => mira.pose("reach"));
  await line.done;
  quiet(label);
  void glide(job.uniforms.shown, { value: 0 }, 1);
}
/** Step two: an offer, and one contract with two signatures. */
async function stepTwo() {
  act = "two";
  teller.steps(STEPS, 2);
  const line = say("stepTwo", { rest: 1.96 });
  teller.ready("deliver", "revise");
  mira.pose("lift", 0.6);
  await bring("offer", mira, 0.75);
  mira.pose("stand");
  await line.at("agree", 0.15);
  await putAway(0.25);
  await bring("contract", undefined, 0.6);
  await line.at("both");
  const agreement = terms(words.language);
  for (const [key, sign, one, side] of [["signedNora", signNora, nora, "hers"], ["signedMira", signMira, mira, "theirs"]]) {
    one.pose("write");
    const event = sign(agreement, [["e", deal.post.id]]);
    if (!fits(event)) throw new Error("Agreement signature did not verify");
    deal.signatures.push(event);
    void sound.cue("nib", { duration: 0.47, level: 0.5, pan: side === "hers" ? -0.3 : 0.3 });
    mark(words.of(key), event, side);
    sound.air({ from: 2600, to: 3600, seconds: 0.5, loud: 0.05, pan: side === "hers" ? -0.4 : 0.4 });
    await film.wait(0.6);
    one.pose("stand");
  }
  sound.thump({ note: 38, loud: 0.5 });
  for (const [i, note] of [50, 57, 62, 66, 69, 74].entries()) sound.note("organ", note, { loud: 0.12, long: 2.6, wet: 1, late: i * 0.03 });
  await line.done;
}
async function revise() {
  act = "deliver";
  await putAway(0.42);
  await scenes.compare();
  deal.accepted = delivery.ready(delivery.versions[1]);
}
const rating = {};
/** The checked revision goes to Nora. Only then does she pay and review. */
async function stepThree() {
  act = "three";
  teller.steps(STEPS, 3);
  teller.ready("name", "honest");
  glide(sheet.shown, { value: 0 }, 0.6);
  const line = say("stepThree", { rest: 2.4 });
  mira.pose("reach");
  sums.visible = true;
  const [a, b] = [hand(mira), hand(nora).add(V(0.5, 0.05, 0.1))];
  const done = tag(film, () => onStand(V(0, 0.52, 0).add(sums.position)), () => words.of("sums"));
  sound.air({ from: 900, to: 1700, seconds: 1, loud: 0.07 });
  await film.during(1.35, (k) => {
    const e = smoother(k);
    sums.position.copy(bow(a, b, film.isTall ? 1.4 : film.H < 520 ? 1.2 : 1.9, e));
    sums.rotation.set(0.1, Math.sin(k * 5) * 0.4 + 0.2, Math.sin(k * 6) * 0.12);
    sums.scale.setScalar(mix(0.5, 1, smooth(k * 3)) * mix(1, 0.8, smooth(k * 3 - 2)));
  });
  mira.pose("stand");
  quiet(done);
  await line.at("money", 0.25);
  nora.pose("reach");
  const high = film.isTall ? 1.5 : film.H < 520 ? 1 : 2;
  const money = tag(film, () => {
    const { x, y } = onStand(V(0, 0, 0).add(bow(hand(nora), hand(mira), high, 0.5)));
    return { x, y: y - (film.H < 520 ? 14 : 26) };
  }, () => words.of("money"));
  const [buyer, seller] = deal.signatures;
  if (!deal.accepted || !fits(buyer) || !fits(seller) || seller.pubkey === buyer.pubkey ||
      buyer.content !== seller.content || !delivery.ready(delivery.versions[1])) throw new Error("No matching accepted work");
  await pay({ high, seconds: 1.3, beat: 0.1 });
  deal.paid = true;
  nora.pose("stand");
  sound.thump({ note: 38, loud: 0.4 });
  await line.at("rates", 0.3);
  quiet(money);
  rating.nora = signNora([words.of("positive"), words.of("why")].join(" · "), [["p", seller.pubkey], ["e", seller.id]]);
  void film.during(0.4, (k) => sums.scale.setScalar(0.8 * (1 - k))).then(() => (sums.visible = false));
  await bring("rated", undefined, 0.8);
  mark(words.of("noraRates"), rating.nora, "hers");
  play("whole", { loud: 0.05, beat: 0.28 });
  await line.done;
  score.figure = null;
  teller.noSteps();
}
/** What Mira has from it: a good name that is hers. */
async function goodName() {
  act = "name";
  void putAway(0.4);
  unname("nora");
  unname("mira");
  writeGood(words, rating.nora);
  goodPart(".plate").classList.remove("broken");
  sound.mood("open", { loud: 0.5, open: 760, seconds: 2 });
  glide(eye, { close: 1, dim: 0.6 }, 1.5);
  glide(places.mira, { turn: -0.75 }, 1.4);
  to.x = -0.1;
  const line = say("name", { rest: 1.28 });
  await film.wait(0.7);
  await glide(S, { good: 1 }, 0.7, outCubic);
  goodPart(".sig").classList.add("written");
  mira.lookAt(fromPage(film.W * (film.isTall ? 0.5 : 0.35), film.H * 0.4, 1));
  await line.at("secretly", -0.5);
  // Somebody changes a single word. The check is a real one.
  const word = goodPart(".word");
  word.textContent = words.of("negative");
  const forged = { ...rating.nora, content: [words.of("negative"), words.of("why")].join(" · ") };
  film.isForgeryFound = !fits(forged) && fits(rating.nora);
  await film.wait(0.35);
  goodPart(".plate").classList.toggle("broken", film.isForgeryFound);
  sound.note("wood", 45, { loud: 0.35 });
  sound.mood("tense", { loud: 0.4, open: 520, seconds: 0.5 });
  await line.at("lock", 0.15);
  word.textContent = words.of("positive");
  goodPart(".plate").classList.remove("broken");
  sound.mood("open", { loud: 0.5, open: 820, seconds: 0.6 });
  glide(S, { copies: 1 }, 1, (k) => outBack(k, 0.8));
  [74, 78, 81].forEach((note, i) => sound.note("glass", note, { loud: 0.08, late: i * 0.14, wet: 0.9 }));
  await line.at("hangs", 0.1);
  await film.wait(0.8);
  glide(S, { copies: 0 }, 0.7);
  glide(S, { key: 1 }, 0.9, (k) => outBack(k, 0.7));
  sound.note("bowl", 62, { loud: 0.3, wet: 0.9 });
  sound.note("glass", 86, { loud: 0.1, wet: 1, late: 0.25 });
  await line.at("along", 0.25);
  mira.lookAt(null);
  glide(places.mira, { turn: Math.PI / 2 }, 0.6);
  mira.pose("walk");
  to.x = -0.26;
  const walk = glide(places.mira, { off: 3.4 }, 3.4, (k) => k * (1 - 0.25 * k * k) / 0.75);
  await line.done;
  await walk;
  mira.pose("stand");
}
/** Ten endorsements need not mean ten independent observations. */
async function honest() {
  act = "honest";
  teller.ready("build", "take", "next");
  glide(S, { good: 0 }, 0.5);
  sound.mood("night", { loud: 0.28, open: 600, seconds: 1.5 });
  to.x = 0;
  glide(eye, { close: 0, dim: 0.66 }, 1.5);
  glide(places.mira, { off: 0 }, 1.5);
  glide(places.mira, { turn: -1.05 }, 0.9);
  mira.pose("stand");
  await scenes.weigh();
}
async function build() {
  act = "build";
  nameOf("nora");
  nameOf("mira");
  sound.mood("warm", { loud: 0.38, open: 760, seconds: 1 });
  const line = say("build", { rest: 1.3 });
  glide(sheet.shown, { value: 1 }, 0.8);
  glide(eye, { dim: 0.45 }, 0.8);
  const caption = tag(film, underIdea, () => words.of("model"), { className: "gold", grow: [-0.5, 0] });
  await line.at("local");
  quiet(caption);
  nora.pose("reach");
  mira.pose("lift");
  const here = tag(film, underIdea, () => words.of("together"), { className: "gold", grow: [-0.5, 0] });
  await line.at("many", 0.7);
  void sound.cue("hammer", { level: 0.73, pan: -0.18 });
  await line.at("each");
  quiet(here);
  const a = tag(film, over(nora), () => words.of("yes"), { className: "says" });
  await line.at("no", 0.4);
  const b = tag(film, over(mira), () => words.of("later"), { className: "says" });
  await line.done;
  quiet(a, b);
  nora.pose("stand");
  mira.pose("stand");
}
/** The drawing comes towards us out of all the lights, until there is only paper. Nobody falls anywhere. */
async function fall() {
  act = "fall";
  unname("nora");
  unname("mira");
  for (const one of pictures) glide(one.uniforms.shown, { value: 0 }, 0.4);
  sound.mood("lift", { loud: 0.8, open: 1800, seconds: 1.4 });
  play("whole", { loud: 0.08, beat: 0.16 });
  beds.wind.set({ loud: 0.16, frequency: 1800 }, 1.8);
  glide(eye, { shown: 0, dim: 0 }, 0.9);
  glide(sheet.shown, { value: 1 }, 0.6);
  to.slow = 1;
  void film.wait(1.3).then(() => glide(swarm.glow, { value: 0 }, 1));
  glide(paperAt, { scale: film.isTall ? 5.2 : 3.5 }, 2.6, (k) => k ** 2.4);
  glide(sheet.round, { value: 1.5 }, 2.4);
  await film.wait(1.8);
  score.figure = null;
  for (const bed of [beds.low, beds.wind]) bed.set({ loud: 0 }, 0.4);
  look.bloom.value = 0.3;
  sound.note("glass", 81, { loud: 0.06, wet: 1 });
  await glide(look.white, { value: 1 }, 0.8, (k) => k ** 1.6);
}
function toBridge() {
  act = "bridge";
  document.body.classList.add("morning", "white");
  look.bloom.value = 0.12;
  look.exposure.value = 0.74;
  look.split.value = 0.0007;
  look.warm.value = 0.6;
  for (const one of [nora, mira]) {
    gorge.scene.add(one.group);
    one.lookAt(null);
    one.group.traverse((o) => o.isMesh && (o.castShadow = o.receiveShadow = true));
  }
  nora.lantern.visible = false;
  nora.group.position.set(0, deckAt(0), 0.05);
  nora.group.rotation.y = 2.55;
  nora.pose("stand");
  mira.group.position.set(8.2, deckAt(8.2), 0);
  mira.group.rotation.y = -Math.PI / 2;
  mira.lantern.light = 1;
  mira.pose("walk");
  // The whole bridge in the picture, exactly from the side, as it was drawn.
  // On an upright phone it lies small under a high sky, seen with a wide eye.
  if (film.isTall) return void Object.assign(cam, { x: 0, y: 5, z: 47 / (Math.tan((74 * Math.PI) / 360) * gorge.camera.aspect), tx: 0, ty: 18, tz: 0, fov: 74 });
  const t = Math.tan((34 * Math.PI) / 360);
  Object.assign(cam, { x: 0, y: 0.4, z: Math.max(60, 50.5 / (t * gorge.camera.aspect)), tx: 0, ty: -3.4, tz: 0, fov: 34 });
}
function lookAtBridge() {
  gorge.camera.position.set(cam.x, cam.y, cam.z);
  gorge.camera.lookAt(cam.tx, cam.ty, cam.tz);
  if (gorge.camera.fov !== cam.fov) {
    gorge.camera.fov = cam.fov;
    gorge.camera.updateProjectionMatrix();
  }
  gorge.camera.updateMatrixWorld();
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
const onBridge = (p) => {
  const v = p.project(gorge.camera);
  return { x: (v.x * 0.5 + 0.5) * film.W, y: (0.5 - v.y * 0.5) * film.H };
};
async function morning() {
  toBridge();
  look.white.value = 1;
  scratch(2.2);
  gorge.pencil.strong.value = 1;
  await film.during(isCalm ? 1.2 : 2, (k) => (gorge.pencil.reveal.value = k));
  sound.mood("open", { loud: 0.35, open: 700, seconds: 3 });
  beds.river.set({ loud: 0.035 }, 4);
  beds.wind.set({ loud: 0.02, frequency: 520 }, 4);
  for (const [i, late] of [1.2, 3.6, 6.9, 11, 16].entries()) bird(late, (i % 3) - 1, (i % 2) * 3);
  glide(look.white, { value: 0 }, 3.4, smooth);
  void film.wait(1.1).then(() => glide(gorge.pencil.strong, { value: 0 }, 2.4));
  void film.wait(1.3).then(() => document.body.classList.remove("white"));
  await film.wait(0.9);
  void sound.cue("blackbird", { level: 0.71, pan: 0.31 });
  const preview = tag(film, spot(0.5, 0.12), () => words.of("whole"), { grow: [-0.5, 0] });
  const line = say("take", { rest: 1.2 });
  const close = film.isTall ? { x: -3.1, y: 1.6, z: 10.6, tx: 0.76, ty: 0.9, tz: 0 } : { x: -3.4, y: 1.7, z: 7.6, tx: 1.05, ty: 1.2, tz: 0 };
  void fly(close, isCalm ? 3 : 8.6);
  // A glimpse of the outcome after the physical work.
  const start = 9.6;
  const walk = film.during((start - 1.42) / 0.98, (_, t) => {
    const x = Math.max(1.42, start - t * 0.98);
    mira.group.position.set(x, deckAt(x), 0);
  });
  creak(0.6);
  for (let i = 0; i < 9; i++) creak(1.4 + i * 0.66);
  await line.at("goes");
  quiet(preview);
  nora.lookAt(mira.group);
  void film.during(2.2, (k) => (nora.group.rotation.y = mix(2.55, 1.5, smoother(k))));
  await walk;
  mira.pose("stand");
  mira.lookAt(nora.group);
  const name = tag(film, spot(0.5, 0.14), () => words.of("carried"), { className: "gold" });
  await line.done;
  // The answer to the four notes of the ring.
  ANSWER.forEach((note, i) => {
    sound.note("organ", note, { loud: 0.122, long: i === 3 ? 4 : 1.1, late: i * 0.95, wet: 1 });
    sound.note("organ", note - 12, { loud: 0.06, long: i === 3 ? 4 : 1.1, late: i * 0.95, wet: 1 });
  });
  sound.mood("home", { loud: 0.33, open: 1000, seconds: 3 });
  mira.pose("lift", 0.55);
  void film.wait(1).then(() => nora.pose("reach", 0.7));
  glide(cam, film.isTall ? { x: -1.5, y: 1.7, z: 8.7, tx: 0.75, ty: 0.87 } : { x: -1.7, y: 1.8, z: 6.4, tx: 0.95, ty: 1.2 }, 9, smooth);
  await film.wait(2.35);
  quiet(name);
  await teller.tell("next", { rest: 0.8 });
  const { x, y } = onBridge(mira.lantern.position(V()));
  document.body.classList.remove("morning");
  beds.river.set({ loud: 0 }, 2);
  await words.end({ from: { x, y, size: 60 } });
  act = "over";
}

globalThis.film = Object.assign(film, {
  words, view, space, look, guests, pictures, S, places, eye, onPage, onStand,
  /** For the tour: runs until something is so. */
  async to(test, most = 240) {
    film.isBlind = true;
    let isFound = false;
    for (let t = 0; t < most && !(isFound = Boolean(test())); t += 0.05) await film.run(0.05, 0.05);
    film.isBlind = false;
    return isFound;
  },
});
Object.defineProperties(film, { act: { get: () => act }, line: { get: () => document.getElementById("together-line").textContent } });
places.mira.off = 8;
stepStand(0, true);
document.fonts?.load?.("400 24px Fraunces").catch(() => {});
film.start(renderer);
aim();
await film.wait(0.25);
for (const one of [idea, sites, gravity, stand, river, stepOne, stepTwo, revise, stepThree, goodName, honest, build, fall, morning]) await one();
