// Take a Number: an account that is locked turns into sand, and out of the sand comes one that nobody can lock.
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, outBack, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { opening, skip } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import * as body from "./body.js";
import * as profile from "./card.js";
import { sands } from "./crystals.js";
import { number, place as placeNumber } from "./digits.js";
import { ground } from "./ground.js";
import { drawKey } from "./key.js";
import { fill, label, lay, quiet, refill } from "./labels.js";
import { music, sound } from "./music.js";
import { POUR, place as placeName, publicName, write } from "./publicname.js";
import { sow } from "./space.js";
import { fit, look, renderer, world } from "./stage.js";
import times from "./voice.json";
import { spoken } from "./words.js";
import { COUNT, draw, eye, heap, inPicture, now, poise, sand, stirred, toHeap, toScreen } from "./worlds.js";

const { card } = profile;
const film = createFilm({ step, draw: (dt) => isReady && !film.isBlind && draw(dt, film), resize: (size) => (fit(size), isReady && poise(), card.plane.visible && !card.isFalling && layCard()) });
let isReady = false;
const OPEN = now.open; // how wide the lens is open in front of the heap
let act = "account";
const button = document.querySelector("#pick");
const words = createWords(film, sound, spoken, (_, lines) => {
  button.setAttribute("aria-label", lines.pick);
  if (!card.isFalling) profile.paint(lines.card);
  queueMicrotask(refill);
});
const teller = createTeller(film, sound, words, times);
const { tell } = teller;
const STEPS = ["s1", "s2", "s3"];
const isLow = () => film.H < 500 && !film.isTall;

// ---------------------------------------------------------------- the heap

const settled = new Int16Array(await (await fetch("heap.bin")).arrayBuffer());
for (let i = 0; i < COUNT; i++) heap.lay(i, settled[i * 3] / 512, settled[i * 3 + 1] / 512, settled[i * 3 + 2] / 512);
heap.step(1 / 60);
heap.openUp([...Array(COUNT).keys()]);
/** Lays the grains where the heap has them. */
function show() {
  for (let i = 0; i < COUNT; i++) {
    for (let k = 0; k < 3; k++) sand.at[i * 3 + k] = heap.at[i * 3 + k];
    for (let k = 0; k < 4; k++) sand.turn[i * 4 + k] = heap.turn[i * 4 + k];
    sand.about[i * 4] = heap.size[i];
    sand.about[i * 4 + 2] = heap.open[i];
    sand.dye[i] = 0;
  }
  stirred();
}
/** All but the one are gone. */
function alone() {
  for (let i = 0; i < COUNT; i++) if (i !== mine.grain) sand.at[i * 3 + 1] = -9999;
  sand.glow.fill(0);
  warm.fill(0);
  stirred();
}

const mine = { grain: 0, figures: "", name: "" };
/** Where the secret grain is, how large, and how much it shines. It is a grain of the heap, and later one in the hand. */
const secret = { at: new THREE.Vector3(), size: 0.5, light: 0, isFree: false };
const warm = new Float32Array(COUNT); // how much every grain should glow
const sun = { value: 0, wanted: 0 };
let glimmer = 0; // how many grains light up in a second, by chance
let owed = 0;
const random = (list) => list[Math.floor(Math.random() * list.length)];
/** The grains that lie on top. */
let open = [];
const findOpen = () => (open = [...heap.open.keys()].filter((i) => heap.open[i] > 0.6));

/** A number for everything that draws the letters: where the secret and the line of the public name are, in pixels. */
const sheet = () => {
  const wide = film.isTall ? film.W * 0.93 : Math.min(film.W * 0.72, film.H * (isLow() ? 1.32 : 1.5));
  return { wide, secret: { x: film.W / 2, y: film.H * (film.isTall ? 0.265 : isLow() ? 0.215 : 0.2) }, name: { x: film.W / 2, y: film.H * (film.isTall ? 0.48 : isLow() ? 0.455 : 0.51) } };
};
const nameAt = new THREE.Vector3();

let passed = 0, ticked = -1;
function step(dt, time) {
  world.time.value = time;
  if (!isReady) return;
  passed = dt;
  sun.value = follow(sun.value, sun.wanted, dt, 1.6);
  now.key = sun.value;
  // The eye breathes a little. In front of the profile it stands still.
  const isStill = isCalm || act === "account";
  now.turn = follow(now.turn, isStill ? 0 : Math.sin(time * 0.13) * 1.6, dt, 1.2);
  now.tip = follow(now.tip, isStill ? 0 : Math.sin(time * 0.17 + 1) * 0.7, dt, 1.2);
  if (now.q < 3.4) poise();

  if (card.isFalling) {
    profile.fall(dt);
    music.sand(card.landed / 5, card.flying * 1.6, dt);
  } else if (publicName.isShown) music.sand(publicName.landed / 3, publicName.landed * 90, dt);
  else music.sand(0, 0, dt);
  owed += glimmer * dt;
  for (; owed > 1; owed--) {
    warm[random(open)] = 1;
    if (Math.random() < 0.3) music.spark(Math.random(), 0.05, Math.random() - 0.5);
  }
  if (now.q < 0.5) {
    for (let i = 0; i < COUNT; i++) {
      const g = sand.glow[i], to = warm[i];
      if (Math.abs(g - to) > 0.002) sand.glow[i] = follow(g, to, dt, to > g ? 14 : 5);
      if (glimmer && to > 0) warm[i] = Math.max(0, to - dt * 1.4);
    }
  }
  if (secret.isFree) {
    secret.at.toArray(sand.at, mine.grain * 3);
    sand.about[mine.grain * 4] = secret.size;
    sand.about[mine.grain * 4 + 2] = 1;
    warm[mine.grain] = 1;
  }
  sands.flame.value.set(secret.at.x, secret.at.y + 0.3, secret.at.z, secret.light);

  if (number.isShown) {
    if (number.fallen > 0) number.fallen += dt;
    const here = Math.round(number.at);
    if (here !== ticked && here >= 0 && here < number.figures.length && !number.fallen) {
      const figure = Number(number.figures[here]);
      sound.note("grain", 62 + figure * 2, { loud: 0.12, wet: 0.7, pan: 0.1 });
      sound.note("wood", 50 + figure * 2, { loud: 0.04, wet: 0.5 });
    }
    ticked = here;
    if (number.fallen > 2.6) number.isShown = false;
    else placeNumber(eye(), MIDDLE, (film.W / 2) * eye().unit, time);
  }
  if (publicName.isShown) {
    const { wide, name } = sheet();
    placeName(eye(), secret.at, inPicture(name.x, name.y, nameAt), wide * eye().unit, dt);
  }
  music.fall(isCalm ? 0 : now.speed, now.q);
  if (film.still) Object.assign(now, film.still);
  lay();
}
const MIDDLE = new THREE.Vector3(0, 25.5, 0);

// ---------------------------------------------------------------- the ways of the eye

async function travel(to, seconds, bend = smoother) {
  const from = now.q;
  await film.during(seconds, (k) => (now.q = mix(from, to, bend(k))));
}
async function aim(x, y, z, seconds) {
  const from = now.aim.clone(), to = new THREE.Vector3(x, y, z);
  await film.during(seconds, (k) => now.aim.lerpVectors(from, to, smoother(k)));
}
/** For those who asked for less movement: dark, there, light. */
async function blink(change) {
  await film.during(0.4, (k) => (look.light.value = 1 - smooth(k)));
  change();
  await film.during(0.6, (k) => (look.light.value = smooth(k)));
}
/** A smooth line through points [second, value]. */
function through(points, t) {
  let i = 1;
  while (i < points.length - 1 && points[i][0] < t) i++;
  const [a, b] = [points[i - 1], points[i]], h = b[0] - a[0], k = clamp((t - a[0]) / h);
  const slope = (n) => (n <= 0 || n >= points.length - 1 ? 0 : (points[n + 1][1] - points[n - 1][1]) / (points[n + 1][0] - points[n - 1][0]));
  return (2 * k ** 3 - 3 * k * k + 1) * a[1] + (k ** 3 - 2 * k * k + k) * h * slope(i - 1) + (3 * k * k - 2 * k ** 3) * b[1] + (k ** 3 - k * k) * h * slope(i);
}

// ---------------------------------------------------------------- the film

/** How the profile stands in the picture: above the line of the narrator, its label over it. */
const cardAt = () => {
  const high = Math.min(film.H * (film.isTall ? 0.5 : isLow() ? 0.55 : 0.6), (film.W * 0.88 * 1120) / 1000);
  return { x: film.W / 2, y: film.H * (film.isTall ? 0.38 : isLow() ? 0.385 : 0.405), high };
};
function layCard() {
  const { x, y, high } = cardAt();
  profile.put(inPicture(x, y), eye().turn, high * eye().unit);
}

const acts = {
  async account() {
    for (let i = 0; i < COUNT; i++) sand.at[i * 3 + 1] = -9999;
    stirred();
    // No depth of field in front of a flat thing.
    Object.assign(now, { q: -1.15, palm: 0, turn: 0, tip: 0, open: 0 });
    now.aim.set(0, 28, 0);
    sun.value = sun.wanted = 0.75;
    poise();
    layCard();
    card.plane.visible = true;
    teller.ready("account", "locked", "idea");
    sound.mood("open", { loud: 0.4, open: 700 });
    // The star becomes the light on the portrait.
    void film.during(4, (k) => (card.light.value = smooth((k - 0.42) / 0.35)));
    await opening(film, { to: () => { const { x, y, high } = cardAt(); return { x: x - high * 0.3, y: y - high * 0.14, size: 40 }; }, hold: 0.7, seconds: 1.3 });
    const yours = label(() => { const { x, y, high } = cardAt(); return { x, y: y - high / 2 - (film.H < 500 ? 14 : 26) }; }, () => [words.of("yours")]);
    const said = tell("account", { rest: 0.6 });
    await film.wait(saidAt("account", "ownedAt"));
    // The other half of the sentence: whose it is.
    profile.paint(words.of("card"), "owned");
    sound.note("wood", 50, { loud: 0.3 });
    sound.note("bowl", 45, { loud: 0.12 });
    sound.mood("tense", { loud: 0.4, open: 520, seconds: 1 });
    await said;
    // Locked: name, contacts, pictures, words, and at last the frame.
    const line = tell("locked", { rest: 0.4 });
    await film.wait(0.45);
    quiet(yours);
    profile.paint(words.of("card"), "locked");
    sound.thump({ note: 33, loud: 0.7, seconds: 1.4 });
    sound.mood("dark", { loud: 0.5, open: 420, seconds: 0.5 });
    void film.during(0.35, (k) => (card.grey.value = k));
    const long = times[words.language].locked;
    const starts = words.of("partsAt").map((part) => saidAt("locked", part) - 0.45);
    starts.push(long - 0.3);
    card.time = 0;
    const end = profile.crumble(starts);
    void film.during(long + 1, (k) => (sun.wanted = mix(0.75, 1, smooth(k))));
    void film.wait(starts[1]).then(() => aim(0, 3.4, 0, end - starts[1] + 0.6));
    void film.wait(starts[1]).then(() => travel(-1.27, end - starts[1]));
    void film.wait(starts[3]).then(() => film.during(2, (k) => (now.open = OPEN * smooth(k))));
    await line;
    await film.until(() => !card.isFalling, 6);
  },
  async idea() {
    // The sand lies there, and it belongs to nobody.
    teller.ready("stepOne", "stepTwo");
    sound.mood("night", { loud: 0.45, open: 700, seconds: 2 });
    findOpen();
    glimmer = 9;
    await Promise.all([tell("idea", { rest: 0.4 }), isCalm ? undefined : travel(-1.42, 6.5)]);
  },
  async pick() {
    teller.steps(STEPS, 1);
    sound.mood("open", { loud: 0.45, open: 900, seconds: 2 });
    glimmer = 34;
    void aim(0, 3.4, 0, 2);
    void travel(-1.33, 3);
    let tapped;
    button.onclick = (event) => (tapped = event.detail ? { x: event.clientX, y: event.clientY } : toScreen(new THREE.Vector3(2, 7, 4)));
    const said = tell("stepOne", { rest: 0.3 });
    await film.wait(times[words.language].stepOne * 0.55);
    button.hidden = false;
    const hint = label(() => ({ x: film.W / 2, y: film.H * (film.isTall ? 0.26 : isLow() ? 0.2 : 0.155) }), () => [words.of("pick")], "touch");
    const isHand = await film.until(() => tapped, times[words.language].stepOne * 0.45 + 5.5);
    film.isPicked = isHand;
    button.hidden = true;
    button.onclick = undefined;
    quiet(hint);
    tapped ??= toScreen(new THREE.Vector3(1.5, 7, 3));
    take(tapped);
    await Promise.all([said, chosen()]);
  },
  async number() {
    teller.steps(STEPS, 2);
    teller.ready("far", "stepThree");
    await number.prepare(mine.figures);
    now.sharp = 1;
    sun.wanted = 1;
    Object.assign(number, { at: -2.2, fallen: 0, isShown: true });
    ticked = -1;
    sound.mood("night", { loud: 0.5, open: 900, seconds: 2 });
    sound.air({ from: 900, to: 6000, seconds: 1.6, loud: 0.1 });
    void film.during(1.2, (k) => (secret.light = 2.6 * (1 - k)));
    void aim(0, 22.5, 0, 1.1);
    void travel(-1.12, 1.1);
    const count = label(() => ({ x: film.W / 2, y: film.H * (film.isTall ? 0.52 : 0.62) }), () => [words.of("digits")(clamp(Math.round(number.at) + 1, 1, mine.figures.length))], "count");
    const last = mine.figures.length;
    void film.during(times[words.language].stepTwo + 1.2, (k) => {
      number.at = mix(-2.2, last + 0.4, k < 0.12 ? k * k * 3.8 : mix(0.0547, 1, 1 - (1 - (k - 0.12) / 0.88) ** 1.25));
      fill(count);
    });
    await tell("stepTwo", { rest: 1 });
    number.fallen = 0.001;
    quiet(count);
  },
  async fall() {
    now.sharp = 0;
    warm.fill(0);
    glimmer = 0;
    void aim(0, 3, 0, 2);
    void film.wait(0.7).then(() => film.during(1.2, (k) => (now.palm = smooth(k))));
    let dry = 0;
    const seas = () => (now.dry = Math.max(dry, smooth((now.q - 7.45) / 0.4)));
    const turnDry = () => film.during(2.6, (k) => ((dry = smooth(k)), seas()));
    now.day = 1;
    if (isCalm) {
      await blink(() => (now.q = 0.6));
      await film.wait(1.2);
      await blink(() => (now.q = 7.24));
      const said = tell("far", { rest: 1 });
      await turnDry();
      await film.wait(2);
      await blink(() => (now.q = 14));
      await said;
      return;
    }
    // Slowly at first, then a hand, a person, a beach, the Earth, and out.
    const early = 5.4;
    const way = [[0, now.q], [1.6, -1.05], [3, 0.35], [4.7, 1.8], [7, 6.8], [7.9, 7.2], [9.8, 7.28], [10.5, 7.42], [13, 11.1], [15.4, 13.8], [17.4, 14.12]];
    let last = now.q, strings = 0;
    const moods = [[1.4, "open", 900], [7, "warm", 1200], [12, "lift", 1600], [13.6, "hope", 2300]];
    const flight = film.during(17.4, (_, t) => {
      const q = through(way, t);
      now.speed = passed > 0 ? (q - last) / passed : 0;
      if (Math.floor(q * 3) !== Math.floor(last * 3)) music.step(strings++, now.speed);
      while (moods.length && q > moods[0][0]) {
        const [, chord, high] = moods.shift();
        sound.mood(chord, { loud: 0.62, open: high, seconds: 1.4 });
        sound.thump({ note: 40 - moods.length * 2, loud: 0.5, seconds: 2.2 });
      }
      last = now.q = q;
      seas();
    });
    void film.wait(7.6).then(turnDry);
    await film.wait(early);
    const said = tell("far", { rest: 0.4 });
    await flight;
    await said;
  },
  /** Back into the hand, where one grain is lit, and then only the grain is there. */
  async back() {
    teller.ready("stepThree", "name");
    alone();
    Object.assign(secret, { size: 0.72, isFree: true, light: 0 });
    secret.at.set(0.3, 0.6, 0.2);
    now.palm = 1;
    now.lamp = 1;
    now.aim.copy(secret.at);
    const to = -0.62;
    if (isCalm) {
      await blink(() => (Object.assign(now, { day: 0.16, q: to }), (sun.value = sun.wanted = 0.13)));
    } else {
      const from = now.q;
      sound.air({ from: 120, to: 5200, seconds: 2.8, loud: 0.34, attack: 1, q: 0.5, wet: 0.8 });
      sound.thump({ note: 26, loud: 0.9, seconds: 2.4 });
      let last = from;
      await film.during(4.1, (k) => {
        // It lets go gently, races, and arrives as softly as a hand opens.
        const q = mix(from, to, plunge(k));
        now.speed = passed > 0 ? (q - last) / passed : 0;
        if (Math.floor(last * 2) !== Math.floor(q * 2)) sound.note("grain", 100 - Math.round(((from - q) / (from - to)) * 50), { loud: 0.09 + 0.08 * Math.sin(k * 3.1), pan: Math.sin(q * 4.2) * 0.7, wet: 1 });
        // It is night when we are back, and the only light is ours.
        const night = smooth((k - 0.42) / 0.4);
        now.day = mix(1, 0.16, night);
        sun.value = sun.wanted = mix(0.62, 0.13, night);
        last = now.q = q;
      });
      now.speed = 0;
    }
    now.dry = 0;
    music.quiet();
    sound.note("grain", 74, { loud: 0.4, wet: 1 });
  },
  async name() {
    act = "name";
    teller.steps(STEPS, 3);
    sound.mood("warm", { loud: 0.45, open: 800, seconds: 2 });
    await write(mine.name);
    // The hand sinks into the dark, the grain rises out of it.
    const from = secret.at.clone(), up = new THREE.Vector3(), high = new THREE.Vector3(0, 9, 0), before = now.aim.clone();
    publicName.time = -1e9;
    const said = tell("stepThree", { rest: 0.8 });
    const q = now.q;
    void film.during(1.6, (k) => {
      const e = smoother(k);
      now.palm = 1 - smooth(k * 1.3);
      now.q = mix(q, -1.27, e);
      now.aim.lerpVectors(before, high, e);
      now.lamp = 1 - e;
      now.open = OPEN * (1 - e); // letters have to be sharp
      poise();
      const { secret: at } = sheet();
      secret.at.lerpVectors(from, inPicture(at.x, at.y, up), e);
      secret.size = mix(0.72, eye().high * (film.isTall ? 0.026 : 0.034), e);
      secret.light = 3 * e;
      sun.value = sun.wanted = mix(0.13, 1, e);
      now.day = 0.16 * (1 - e);
    }).then(() => film.until(() => {
      const { secret: at } = sheet();
      if (act === "name") inPicture(at.x, at.y, secret.at);
      return act !== "name";
    }));
    await film.wait(1);
    const beside = (dx, dy) => () => { const { secret: at } = sheet(); return { x: at.x + dx(), y: at.y + dy }; };
    const tags = [label(beside(() => (film.isTall ? 0 : Math.min(film.W * 0.13, 170)), film.isTall ? -62 : 0), () => [words.of("secret"), `${mine.figures.slice(0, 9)} …`], "key")];
    await film.wait(0.9);
    publicName.time = 0;
    sound.mood("open", { loud: 0.5, open: 1100, seconds: 1.5 });
    [62, 66, 69, 71, 74, 78].forEach((note, i) => sound.note("grain", note, { late: i * 0.6, loud: 0.16, wet: 1 }));
    await film.wait(1.1);
    const middle = () => { const { secret: a, name: b } = sheet(); return { x: a.x + (film.isTall ? 74 : 110), y: mix(a.y, b.y, 0.5) }; };
    await film.wait(POUR * 0.45);
    tags.push(label(() => { const { name, wide } = sheet(); return { x: name.x, y: name.y + (wide / 14) * 1.1 + (isLow() ? 22 : 34) }; }, () => [words.of("public"), mine.name], "open"));
    sound.note("glass", 74, { loud: 0.14, wet: 0.9 });
    await film.wait(Math.max(0, saidAt("stepThree", "backAt") - (1 + 0.9 + 1.1 + POUR * 0.45)));
    // Somebody tries to go back up.
    publicName.back = 0;
    sound.mood("tense", { loud: 0.5, open: 700, seconds: 0.5 });
    sound.air({ from: 500, to: 2600, seconds: 0.9, loud: 0.12 });
    await film.wait(1.1);
    tags.push(label(middle, () => [words.of("oneWay")], "way"));
    await film.wait(0.4);
    sound.thump({ note: 38, loud: 0.45, seconds: 1.4 });
    sound.mood("warm", { loud: 0.5, open: 900, seconds: 1 });
    await said;
    tags.forEach(quiet);
    teller.noSteps();
    void film.during(1.4, (k) => (publicName.gone = k)).then(() => (publicName.isShown = false));
  },
  async key() {
    act = "key";
    teller.ready("honest", "take", "next");
    const from = secret.at.clone(), before = now.aim.clone(), to = new THREE.Vector3(0.3, 0.6, 0.2), [q, size] = [now.q, secret.size];
    sound.mood("home", { loud: 0.45, open: 900, seconds: 2 });
    const said = tell("name", { rest: 0.7 });
    await film.during(isCalm ? 1 : 1.9, (k) => {
      const e = smoother(k);
      now.palm = smooth(k * 1.4 - 0.2);
      now.q = mix(q, -0.58, e);
      now.aim.lerpVectors(before, to, e);
      now.lamp = e;
      now.open = OPEN * e;
      now.day = 0.16 * e;
      secret.at.lerpVectors(from, to, e);
      secret.size = mix(size, 0.8, e);
      secret.light = 3 * (1 - e);
      sun.value = sun.wanted = mix(1, 0.13, e);
    });
    sound.note("bowl", 50, { loud: 0.25, wet: 1 });
    const under = (d) => () => { const { x, y } = toScreen(secret.at); return { x, y: y + d * film.H }; };
    const yours = label(under(isLow() ? 0.13 : 0.1), () => [words.of("yourKey")], "key");
    await film.wait(Math.max(0, saidAt("name", "appsAt") - 1.9));
    // Lights go up out of the hand: the apps that this key opens.
    const spots = film.isTall ? [[0.24, 0.17], [0.76, 0.17], [0.2, 0.31], [0.8, 0.31]] : [[0.16, 0.17], [0.86, 0.15], [0.12, 0.45], [0.9, 0.45]];
    const helpers = spots.map((spot, i) => fly(i, spot));
    await film.wait(Math.max(2.5, saidAt("name", "gaveAt") - saidAt("name", "appsAt")));
    // No company gave it, so none can take it away: everything else goes, the key stays.
    helpers.forEach((one, i) => void film.wait(i * 0.18).then(one.leave));
    void film.during(2.4, (k) => (now.lamp = 1 + 0.9 * Math.sin(Math.PI * k)));
    sound.note("bowl", 62, { loud: 0.2, wet: 1 });
    await said;
    mine.label = yours;
  },
  async honest() {
    act = "honest";
    sound.mood("alone", { loud: 0.45, open: 600, seconds: 2 });
    const said = tell("honest", { rest: 0.8 });
    await film.wait(saidAt("honest", "copyAt"));
    // One more of it, and it goes to another place.
    const copy = fly(4, film.isTall ? [0.24, 0.24] : [0.16, 0.4], "copy");
    await film.wait(Math.max(0.5, saidAt("honest", "whoAt") - saidAt("honest", "copyAt")));
    sound.mood("tense", { loud: 0.45, open: 480, seconds: 0.8 });
    // What a hand holds, a hand can lose: the light nearly goes out.
    void film.during(3.2, (k) => (now.lamp = 1 - 0.72 * Math.sin(Math.PI * k) ** 2 + (isCalm ? 0 : 0.05 * Math.sin(k * 50))));
    await said;
    now.lamp = 1;
    quiet(mine.label);
    copy.leave();
  },
  async home() {
    act = "home";
    sound.mood("home", { loud: 0.6, open: 1000, seconds: 2 });
    void (isCalm ? blink(() => (now.q = 0.3)) : travel(0.36, 9, (k) => smoother(k * 0.98)));
    music.theme();
    await film.wait(0.5);
    await tell("take", { rest: 2.4 });
    sound.mood("open", { loud: 0.4, open: 800, seconds: 2 });
    await tell("next", { rest: 0.6 });
    music.quiet();
    await words.end({ from: () => ({ ...toScreen(secret.at), size: 20 }) });
    act = "over";
  },
};
/** When in a line a place is said, in seconds. `mark` names the word of the line, or is it. */
function saidAt(key, mark) {
  const line = words.of(key), word = words.of(mark) ?? mark, at = line.indexOf(word);
  if (at < 0) throw new Error(`The line ${key} does not say "${word}"`);
  return (at / line.length) * times[words.language][key];
}
/** A grain that goes out of the hand to a place in the picture and carries words. */
function fly(i, [x, y], name) {
  const grain = (mine.grain + 1 + i) % COUNT;
  const at = new THREE.Vector3(), to = new THREE.Vector3(), from = secret.at.clone();
  let [k, gone] = [0, 0];
  sand.about[grain * 4 + 2] = 1;
  warm[grain] = 1;
  sound.note("glass", [69, 74, 78, 81, 66][i], { loud: 0.09, late: (i % 4) * 0.25, wet: 1, pan: x * 2 - 1 });
  void film.until(() => {
    inPicture(x * film.W, y * film.H, to, 0.7); // in front of the fingers
    const e = smoother(k);
    at.lerpVectors(from, to, e).addScaledVector(eye().up, Math.sin(e * Math.PI) * 14);
    at.toArray(sand.at, grain * 3);
    sand.about[grain * 4] = mix(0.7, eye().high * 0.0105, e) * (1 - gone);
    if (gone < 1) return false;
    sand.at[grain * 3 + 1] = -9999;
    return true;
  });
  let tag;
  void film.wait(name ? 0 : i * 0.25).then(() => film.during(isCalm ? 0.6 : 1.1, (part) => (k = part))).then(() => {
    if (!gone) tag = label(() => ({ x: x * film.W, y: y * film.H + 38 }), () => (name ? [words.of(name), words.of("safe")] : [words.of("apps")[i]]));
  });
  return {
    leave() {
      quiet(tag);
      void film.during(0.9, (part) => (gone = part));
    },
  };
}
/** Slow, then a rush, then very slow: where one is after the part k of the time. */
function plunge(k) {
  const early = 0.13, share = 0.088;
  return k < early ? share * (k / early) ** 2 : share + (1 - share) * (1 - (1 - (k - early) / (1 - early)) ** 3.1);
}
/** The grain at this place in the picture is taken, and with it a number: real chance, the tap is only mixed in. */
function take({ x, y }) {
  let at = toHeap(x, y) ?? { x: 0, z: 0 };
  const far = Math.hypot(at.x, at.z);
  if (far > 11) at = { x: (at.x * 11) / far, z: (at.z * 11) / far };
  Object.assign(mine, { grain: Math.max(0, heap.top(at.x, at.z, 1.5).grain) }, drawKey(x, y));
  for (const language of Object.values(spoken)) language.truth_[0] = language.drawn(mine);
}
/** All that glimmers goes out, half of it at a time. One stays, and the number of it appears. */
async function chosen() {
  glimmer = 0;
  sun.wanted = 0.25;
  sound.mood("tense", { loud: 0.4, open: 800, seconds: 0.6 });
  let lit = open.filter(() => Math.random() < 0.4);
  warm.fill(0);
  for (const i of lit) warm[i] = 1;
  for (let round = 0; lit.length > 1; round++) {
    await film.wait(0.16);
    lit = lit.filter((i) => Math.random() < 0.5 || ((warm[i] = 0), false));
    music.spark(round / 8, 0.2, (round % 2 ? 1 : -1) * 0.3);
  }
  warm.fill(0);
  // It comes up out of the others.
  const [x, y, z] = heap.at.subarray(mine.grain * 3, mine.grain * 3 + 3);
  secret.at.set(x, y, z);
  Object.assign(secret, { size: heap.size[mine.grain], isFree: true });
  void film.during(1.5, (k) => {
    secret.at.y = y + 1.9 * outBack(k, isCalm ? 0 : 1);
    secret.size = mix(heap.size[mine.grain], 0.8, smooth(k));
    secret.light = 3 * smooth(k);
    stirred();
  });
  sound.mood("warm", { loud: 0.55, open: 1100, seconds: 1.6 });
  sound.note("bowl", 50, { loud: 0.22, wet: 1 });
  void aim(x, y + 1, z, 2.2);
  void travel(-1.84, 2.4);
  await film.wait(1.1);
  let settledTo = 0;
  const rolled = () => [...mine.figures].map((figure, i) => (i < settledTo ? figure : Math.floor(Math.random() * 10))).join("");
  const tag = label(() => { const at = toScreen(secret.at); return { x: film.W / 2, y: at.y + film.H * (film.isTall ? 0.14 : 0.2) }; }, () => [words.of("secretNumber"), rolled()], "key long");
  await film.during(1.6, (k) => {
    const before = settledTo;
    settledTo = Math.ceil(outCubic(k) * mine.figures.length);
    if (settledTo > before && settledTo % 3 === 0) sound.note("grain", 74 + (settledTo % 5) * 2, { loud: 0.08, wet: 0.6 });
    fill(tag);
  });
  await film.wait(2.2);
  quiet(tag);
}

sow();
ground.person.value = await body.ready;
// The slowest forms are cut before anybody waits for them.
await number.prepare("0");
isReady = true;
fit({ W: film.W, H: film.H, ratio: 0.2 });
// Everything is drawn once before it is needed, or the first look at a new world would stutter.
now.palm = 1;
for (const q of [-1.3, 1, 7.4, 12, 13.6]) {
  now.q = q;
  draw(0.01, { W: 64, H: 64, ratio: 1 });
}
now.palm = 0;

const order = Object.keys(acts);
/** Where people may hang a comment and come in: the picture has to be as it would be there. */
const spots = { pick: "pick", number: "number", fall: "fall", public: "back", key: "key" };
let wanted;
function arrive(name) {
  skip();
  show();
  findOpen();
  card.plane.visible = card.isFalling = number.isShown = publicName.isShown = false;
  take({ x: film.W / 2, y: film.H * 0.4 });
  const isBack = order.indexOf(name) >= order.indexOf("back");
  Object.assign(now, { q: name === "back" ? 14 : -1.27, palm: 0, lamp: 0, day: 1, dry: 0, sharp: 0, speed: 0, open: OPEN });
  now.aim.set(0, isBack ? 9 : 3.4, 0);
  Object.assign(secret, { light: 0, isFree: isBack, size: 1 });
  secret.at.set(0, 14, 0);
  if (isBack) alone();
  sun.wanted = sun.value = 1;
  look.light.value = 1;
}
async function play() {
  let from = 0;
  if (wanted) (from = order.indexOf(wanted)), arrive(wanted), (wanted = undefined);
  for (let i = from; i < order.length; i++) {
    const [spot] = Object.entries(spots).find(([, name]) => name === order[i]) ?? [];
    if (spot && i > from) globalThis.ascent?.bookmark(spot).catch(console.warn);
    act = order[i];
    await acts[act]();
    if (!wanted) continue;
    i = order.indexOf(wanted) - 1;
    arrive(wanted);
    wanted = undefined;
  }
}
globalThis.ascent?.onSpot?.((spot) => Object.hasOwn(spots, spot) && (wanted = spots[spot]));
globalThis.film = Object.assign(film, {
  now, mine, secret, card, words, number, publicName, renderer,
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
film.start(renderer);
void play();
