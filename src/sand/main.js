// The story: who comes when, and what the film does when nobody does anything.
import * as THREE from "three";
import { clamp, follow, isCalm, mix, outBack, outCubic, smooth } from "../../shared/together/film.js";
import { sound } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { camera, canvas, sky, world } from "./stage.js";
import { bedAt, mark, outer, sea } from "./beach.js";
import { act, crab, edgeOf, film, flyTo, ghost, ghostWrite, grains, groundOf, gulls, hand, HIGH, jonas, laid, jumpTo, keyTide, keyTouch, keyWrite, levelAt, others, paper, pointAt, rays, rules, stick, text, tide, tower, ufo, WIDE, words, written } from "./play.js";
import { lettering, widthOf } from "./letters.js";
import { noises } from "./noises.js";
import { spray } from "./crew.js";
import { phone, room } from "./room.js";

const wait = film.wait;

/** What Tomás left there, in the language of the person. */
function others_() {
  const { x, z, size, how } = act.other;
  const line = words.of("bread_");
  for (const one of lettering(line, x, z + size * 0.4, Math.min(size, 2.6 / widthOf(line)), { deep: 1.35, tilt: -0.05 })) for (let i = 1; i < one.length; i++) mark(...one[i - 1], ...one[i], how);
}

/** What the buttons are called, for the keyboard and for those who listen. */
function name() {
  canvas.setAttribute("aria-label", words.of("title"));
  keyWrite.textContent = words.of("keyWrite");
  keyTide.textContent = words.of("keyTide");
  keyTouch.textContent = words.of(act.name === "coast" ? "keyUfo" : "keyCat");
  for (const [key, is] of [[keyWrite, rules.canWrite], [keyTide, rules.canPull], [keyTouch, act.touch]]) key.setAttribute("aria-disabled", String(!is));
}
/** 1. A beach in the late afternoon, and a stick. */
async function arrive() {
  act.name = "open";
  jumpTo("low");
  act.hour = 0.12;
  noises.quiet = 1;
  await opening(film, { to: () => { const g = pointAt(-3.6, 0, -5.4); return { x: clamp(g.x, 30, film.W - 30), y: g.y, size: 60 }; }, bend: 0.3 });
  sound.mood("open", { loud: 0.28, open: 620 });
  flyTo("play", 4.6);
  void film.during(6, (k) => (act.hour = mix(0.12, 0, smooth(k))));
  await wait(2.4);
}
async function writing(isAgain) {
  act.name = "write";
  rules.canWrite = true;
  rules.canPull = !isAgain;
  written.isGone = false;
  written.byHand = false;
  void words.say(isAgain ? "anew" : "write", { seconds: 5 });
  // Whoever does nothing sees the stick do it.
  await film.until(() => written.byHand || written.isGone || hand.kind === "sea" || film.idle > (isAgain ? 4 : 5.5), 14);
  if (!written.byHand && !written.isGone) {
    ghostWrite(text(isAgain ? "again_" : "first_"), isAgain ? 1.25 : 1);
  }
  // As long as somebody plays, nobody hurries them.
  await film.until(() => written.isGone || hand.kind === "sea" || (!ghost.isOn && !hand.isDown && written.long > 1.2 && written.idle > (written.byHand ? 3.2 : 1.6)) || (written.byHand && !hand.isDown && film.idle > 7), isAgain ? 90 : 240);
  // A dot is not much to wind around a tower. Then the stick adds something.
  if (isAgain && written.long < 0.6) {
    ghostWrite(text("again_"), 1.25);
    await film.until(() => !ghost.isOn, 14);
    await wait(1);
  }
}
/** 2. The hand finds the sea. */
async function pulling() {
  act.name = "pull";
  rules.canPull = true;
  sound.mood("warm", { loud: 0.3, open: 700 });
  if (!written.isGone && hand.kind !== "sea") void words.say("pull", { seconds: 6 });
  const isDone = await film.until(() => written.isGone || !written.lines.length, written.byHand ? 12 : 6.5);
  if (!isDone && !tide.isHeld) await tideOver(0.52, 3.4);
  if (!written.isGone) await film.until(() => written.isGone || !written.lines.length, 9);
  if (!written.isGone && written.lines.length) await tideOver(0.56, 4.5);
  noises.wave(0.3);
  await film.until(() => !tide.isHeld, 14);
  tide.wish = 0;
  sound.mood("alone", { loud: 0.2, open: 420, seconds: 0.8 });
  await film.until(() => tide.front < 0.14, 5);
  await wait(0.7);
  await words.say("gone", { seconds: 2.7 });
  await words.say("yours", { seconds: 3.0 });
}
async function tideOver(level, seconds) {
  tide.pace = 1.6;
  noises.wave(0.4);
  tide.wish = level;
  await wait(seconds);
  tide.wish = 0;
}

/** 3. The sea goes back, a wave stands up out there, and somebody comes from above. */
const foot = new THREE.Vector3();
async function visit() {
  act.name = "turn";
  rules.canWrite = false;
  rules.canPull = false;
  written.byHand = false;
  ghost.isOn = false;
  if (!written.lines.length) written.lines = text("again_");
  act.keeps = true;
  const lines = written.lines.filter((line) => line.length > 0);
  paper.copy(lines);
  const tall = film.isTall;
  foot.set(clamp(paper.box.x, tall ? -0.9 : -1.6, tall ? -0.3 : 1.2), 0, clamp(paper.box.z, -0.6, 1.3));
  foot.y = bedAt(foot.x, foot.z) - 0.02;
  sound.hush(0.8);
  tide.pace = 1.0;
  tide.wish = -0.3;
  sea.crest.value = 0.02;
  noises.quiet = 0.25;
  void film.during(9, (k) => (act.hour = mix(0, 0.42, smooth(k))));
  flyTo("sky", 5.2);
  await wait(1.6);
  // Out there something stands up.
  void film.during(21.6, (k) => {
    sea.bore.value.set(mix(-125, -3, k ** 0.85), 2.1 * smooth(k * 1.9) * (1 - smooth((k - 0.96) / 0.04)), 0.55);
  });
  await wait(1.6);
  gulls.forEach((gull, i) => later(i * 0.11, () => (gull.upWish = 1)));
  noises.oh();
  await wait(0.9);
  jonas.look = 0;
  ufo.all.visible = true;
  ufo.hum = 1;
  ufo.own.warm.value = 0.25;
  ufo.at.set(13, 10, -5);
  ufo.speed.set(-13, -3.4, 2);
  // Too fast, of course.
  ufo.wish.set(foot.x + 1, 6.4, foot.z - 0.5);
  ufo.pull = 3.2;
  ufo.drag = 0.7;
  noises.whoops();
  await wait(1.5);
  gulls.forEach((gull) => (gull.scare(), 0));
  noises.gull(-0.3);
  act.keepsGulls = true;
  await wait(1.6);
  ufo.drag = 2.4;
  ufo.pull = 5;
  // It looks for what it came for, and finds Jonas.
  const seat = jonas.all.position;
  ufo.wish.set(seat.x - 0.1, seat.y + 3.55, seat.z + 0.1);
  flyTo("tea", 2.6);
  await wait(1.9);
  beamOn(1.0, 0.42, () => seat);
  noises.hm();
  await film.during(1.5, (k) => {
    jonas.cupUp = outBack(k) * 0.55;
    jonas.capUp = outCubic(clamp(k * 1.3 - 0.3)) * 0.6;
    jonas.up = smooth(k * 2);
  });
  await wait(0.75);
  // He takes his cup out of the air, drinks, and points.
  await film.during(0.45, (k) => (jonas.lift = smooth(k)));
  sound.note("glass", 86, { loud: 0.12 });
  await film.during(0.5, (k) => {
    jonas.lift = 1 - smooth(k);
    jonas.cupUp = 0.55 * (1 - smooth(k * 1.6));
  });
  await film.during(0.35, (k) => ((jonas.sip = smooth(k)), (jonas.up = 1 - k)));
  noises.slurp(0.4);
  await wait(0.6);
  await film.during(0.4, (k) => ((jonas.sip = 1 - smooth(k)), (jonas.look = -0.75 * smooth(k)), (jonas.point = smooth(k))));
  await wait(0.35);
  noises.oh();
  await film.during(0.7, (k) => (ufo.bow = Math.sin(k * Math.PI) * 0.42));
  ufo.bow = 0;
  await beamOff(0.3);
  void film.during(0.5, (k) => (jonas.capUp = 0.6 * (1 - outCubic(k)))).then(() => ((jonas.capUp = 0), (jonas.cupUp = 0), sound.note("wood", 57, { loud: 0.16 })));
  noises.yes();
  ufo.wish.set(foot.x, foot.y + HIGH, foot.z);
  ufo.pull = 9;
  ufo.drag = 4.4;
  flyTo("tower", 5);
  await wait(1.0);
  void film.during(0.5, (k) => (jonas.point = 1 - smooth(k)));
  await lift(lines);
}
/** The beam is not very exact. It takes the stick and the crab along; the crab likes it up there. */
async function ride() {
  const [x, z, sx, sz] = [crab.x, crab.z, stick.x, stick.z];
  crab.isHeld = true;
  crab.go = undefined;
  noises.scuttle(0);
  void film.during(2.2, (k) => {
    stick.x = mix(sx, foot.x, smooth(k)) + Math.sin(k * 9) * 0.4 * Math.sin(k * 3.14);
    stick.z = mix(sz, foot.z, smooth(k)) + Math.cos(k * 9) * 0.4 * Math.sin(k * 3.14);
    stick.down = -k * k * (HIGH + 0.4);
    stick.lean = 0.42 + k * 5;
    stick.one.scale.setScalar(1 - smooth(k * 1.6 - 0.6));
  }).then(() => (stick.one.visible = false));
  await film.during(3.0, (k) => {
    const a = k * 7 + 0.5;
    const r = Math.sin(k * Math.PI) * 1.1;
    const e = smooth(k);
    const to = brim();
    crab.x = mix(x, to.x, e) + Math.sin(a) * r * (1 - k);
    crab.z = mix(z, to.z, e) + Math.cos(a) * r * (1 - k);
    crab.y = mix(bedAt(x, z), to.y, k * k * (3 - 2 * k));
    crab.speed = 1;
    crab.walked += 0.03;
  });
  crab.speed = 0;
  crab.isUp = true;
  crab.waves = true;
  later(2.4, () => (crab.waves = false));
}
const seatOnBrim = new THREE.Vector3();
function brim() {
  return seatOnBrim.set(Math.sin(act.brim ?? 0.62) * 1.42, 0.66, Math.cos(act.brim ?? 0.62) * 1.42).applyEuler(new THREE.Euler(ufo.all.rotation.x, 0, ufo.all.rotation.z)).add(ufo.all.position);
}
function later(seconds, fn) {
  void film.wait(seconds).then(fn);
}
let beam;
function beamOn(power, size, at) {
  beam = { power, size, at, k: 0 };
  tower.show(true);
  tower.solid.value = 0;
  ufo.own.belly.value = 1;
  sound.note("whistle", 81, { loud: 0.05, long: 1.4 });
}
async function beamOff(seconds) {
  const one = beam;
  await film.during(seconds, (k) => (one.k = 1 - k, one.isLeaving = true));
  if (beam === one) (beam = undefined), tower.show(false);
}
/** The beam goes from the belly of the ship down to where it looks. */
act.step = (dt) => {
  if (beam) {
    if (!beam.isLeaving) beam.k = Math.min(1, beam.k + dt * 3.5);
    const to = beam.at();
    tower.head.value.copy(ufo.all.position).add({ x: 0, y: 0.02, z: 0 });
    if (beam.isTower) tower.head.value.lerp(new THREE.Vector3(foot.x, foot.y + HIGH, foot.z), beam.isTower);
    tower.foot.value.set(to.x, bedAt(to.x, to.z) - 0.02, to.z);
    tower.wide.value.set(mix(0.86 * beam.size + 0.3, WIDE[0], beam.isTower ?? 0) * outCubic(beam.k), mix(0.6 * Math.min(1, beam.size + 0.3), WIDE[1], beam.isTower ?? 0));
    tower.light.value = beam.k * beam.power;
    world.pool.value.set(to.x, to.z, tower.wide.value.x, beam.k * 0.55 * beam.power);
  } else world.pool.value.w = follow(world.pool.value.w, 0, dt, 8);
  world.lampAt.value.copy(ufo.lampAt);
  if (crab.isUp) Object.assign(crab, { x: brim().x, y: brim().y, z: brim().z });
  if (rays.all.visible) {
    rays.all.position.copy(ufo.lampAt);
    rays.all.rotation.y = rays.turn.value;
    world.beams.value.set(rays.turn.value + Math.PI / 2, rays.power.value);
  }
  tower.scroll.value -= dt * (act.climb ?? 0);
};

/** 4. It winds the words around its light, and the light becomes a tower. */
async function lift(lines) {
  grains.fill(lines);
  tower.door.value = 0.1;
  tower.wound.value = 0;
  tower.scroll.value = 0;
  beamOn(1, 1.6, () => foot);
  beam.isTower = 0;
  sound.mood("hope", { loud: 0.35, open: 900 });
  void film.during(1.4, (k) => (beam.isTower = smooth(k)));
  sea.tower.value.set(foot.x, foot.z, WIDE[0], 1);
  void film.during(8, (k) => (act.hour = mix(0.42, 0.78, smooth(k))));
  await wait(0.5);
  // Out of the sand, grain by grain. The furrows close behind them.
  grains.points.visible = true;
  void film.during(6.4, (k, t) => (grains.own.t.value = t)).then(() => (grains.points.visible = false));
  void film.during(1.6, (k) => {
    for (let i = 0; i < 26; i++) {
      const line = lines[Math.floor(Math.random() * lines.length)];
      const [x, z] = line[Math.floor(Math.random() * line.length)];
      mark(x, z, x + 0.01, z, { radius: 0.03, depth: 0.0001, rim: 0.02 });
    }
  });
  void ride();
  await wait(0.7);
  // Jonas whistles. It is the tune of the whole valley.
  const seconds = sound.theme("whistle", { beat: 0.55, loud: 0.3, pan: 0.35 });
  jonas.nod = 0;
  void film.during(5.0, (k) => (tower.wound.value = k * 1.05)).then(() => (act.climb = 0.12));
  void film.during(4.2, (k) => (tower.solid.value = smooth(k)));
  await wait(Math.min(4.6, seconds ?? 4.6));
  // And now the wave.
  noises.quiet = 1;
  noises.crash();
  tide.pace = 5;
  tide.wish = 1.0;
  sea.crest.value = 0.16;
  sea.wild.value = 1;
  await wait(0.85);
  spray.points.visible = true;
  void film.during(3.6, (k, t) => (spray.own.t.value = t)).then(() => (spray.points.visible = false));
  sound.thump({ note: 33, loud: 0.8 });
  sound.mood("dark", { loud: 0.4, open: 500, seconds: 0.3 });
  void film.during(1.3, (k) => (act.shake = (1 - k) * 0.06));
  await wait(1.0);
  tide.wish = 0.62;
  void film.during(3, (k) => (sea.wild.value = 1 - k));
  await wait(2.6);
  tide.pace = 0.8;
  tide.wish = 0.3;
  sea.crest.value = 0.05;
  sound.hush(0.9);
  noises.quiet = 0.3;
  // Nobody says anything. Somebody drinks his tea.
  await wait(0.9);
  await film.during(0.35, (k) => (jonas.sip = smooth(k)));
  noises.slurp(0.4);
  await wait(0.45);
  await film.during(0.4, (k) => (jonas.sip = 1 - smooth(k)));
  await wait(1.7);
  await light();
}
/** 5. The lantern. */
async function light() {
  act.name = "light";
  sound.thump({ note: 38, loud: 0.95, seconds: 2.4 });
  sound.mood("home", { loud: 0.62, open: 1500, seconds: 0.25 });
  [62, 69, 74, 78, 81, 86].forEach((note, i) => sound.note("bell", note, { loud: 0.17, late: i * 0.045, pan: (i % 2 ? 1 : -1) * 0.3 }));
  sound.air({ from: 400, to: 5000, seconds: 1.4, loud: 0.2, q: 0.4 });
  rays.all.visible = true;
  noises.quiet = 0.8;
  ufo.wobble = 0.35;
  void film.during(isCalm ? 1.6 : 0.5, (k) => {
    ufo.own.warm.value = mix(0.25, 1, outCubic(k));
    world.lamp.value = outCubic(k);
    rays.power.value = outBack(k, 1.2);
    tower.flare.value = Math.sin(k * Math.PI);
    act.hour = mix(0.78, 1, k);
  });
  void film.during(26, (k, t) => (rays.turn.value = isCalm ? 0 : Math.sin(t * 0.32) * 0.34));
  void film.during(1.2, (k) => (jonas.look = -0.75 * (1 - k)));
  await wait(3.6);
  await holding();
}
/** 6. Now pull. */
async function holding() {
  act.name = "hold";
  crab.waves = true;
  flyTo("flood", 3.2);
  await wait(1.2);
  rules.canPull = true;
  rules.most = 0.98;
  void words.say("hold", { seconds: 6, at: film.isTall ? "high" : undefined });
  let high = 0;
  film.idle = Math.min(film.idle, 2);
  const isPulled = await film.until(() => (tide.front > 0.5 && (tide.isHeld || tide.byKey !== undefined) ? (high += 1 / 60) : 0, high > 1.4), 8);
  if (!isPulled && !tide.isHeld) {
    noises.wave(0.4);
    tide.pace = 1.7;
    tide.wish = 0.9;
  }
  if (!isPulled) await film.until(() => tide.front > 0.68, 5);
  sound.mood("lift", { loud: 0.5, open: 1200 });
  await wait(isPulled ? 0.6 : 2.4);
  crab.waves = false;
  void words.say("still", { seconds: 3.2, at: film.isTall ? "high" : undefined });
  // Who plays may go on.
  await film.until(() => !tide.isHeld && film.idle > 3.4, 30);
  tide.pace = 0.8;
  tide.wish = 0.34;
  await wait(0.4);
  await coast();
}
/** 7. Others answer. */
async function coast() {
  act.name = "coast";
  rules.canPull = false;
  others.lay(ufo.lampAt.clone());
  others.show(true);
  others.own.called.value = -1;
  others.strip.t.value = -1;
  others.strip.bright.value = 0;
  others.strip.follow = undefined;
  flyTo("coast", 7);
  sound.mood("home", { loud: 0.5, open: 1100 });
  await wait(2.2);
  act.sent = -10;
  act.touch = () => {
    if (film.time - (act.lastSent ?? -9) < 0.5) return true;
    act.lastSent = film.time;
    act.sent = -0.5;
    sound.note("bell", 74, { loud: 0.2 });
    [62, 69, 71, 66].forEach((note, i) => sound.note("glass", note + 12, { loud: 0.07, late: 0.12 + i * 0.13 }));
    return true;
  };
  let heard = -1;
  const from = film.time;
  const old = act.step;
  act.step = (dt, time) => {
    old(dt, time);
    act.sent += dt * 8;
    others.own.sent.value = act.sent;
    const t = time - from;
    // Slowly, then all at once.
    const called = t * 1.35 + Math.max(0, t - 3) ** 1.6 * 0.8;
    others.own.called.value = Math.min(16, called);
    others.strip.t.value = Math.max(0, others.own.called.value - 0.4);
    others.strip.bright.value = smooth(t / 1.5) * (act.threads ?? 1);
    while (heard < Math.min(12, Math.floor(called - 0.75))) {
      heard++;
      const note = [62, 69, 71, 66, 67, 69, 64, 62][heard % 8] + (heard < 8 ? 12 : 24);
      for (const side of [-1, 1]) sound.note(heard < 8 ? "bell" : "glass", note, { loud: 0.15 / (1 + heard * 0.13), pan: side * Math.min(0.9, 0.3 + heard * 0.05), late: side > 0 ? 0.06 : 0, wet: 0.9 });
    }
  };
  await wait(5.4);
  await words.say("beacon", { seconds: 3.6, at: "high" });
  await words.say("house", { seconds: 3.4, at: "high" });
  await film.until(() => film.idle > 1.5, 12);
  await fallBack();
}
/** 8. Something looks down from the sky, and then one sees where all this stands. */
async function fallBack() {
  act.name = "eyes";
  act.touch = undefined;
  sound.hush(1.2);
  noises.quiet = 0.2;
  room.showEyes(true);
  room.own.eyes.value = 0.0;
  flyTo("eyes", 4.6);
  gulls.forEach((gull) => (gull.isAway = true));
  void film.during(3, (k) => ((act.threads = 1 - 0.9 * smooth(k)), (rays.power.value = mix(1, 0.22, smooth(k)))));
  await wait(3.9);
  // Two moons go up that are none.
  noises.purr(0.10, 5);
  jonas.up = 0;
  await film.during(isCalm ? 2 : 1.5, (k) => (room.own.eyes.value = outCubic(k) * 0.62));
  void film.during(0.8, (k) => (jonas.up = smooth(k) * 0.9));
  await wait(0.9);
  await film.during(0.22, (k) => (room.own.eyes.value = 0.62 * (1 - k)));
  await film.during(0.4, (k) => (room.own.eyes.value = outBack(k) * 0.98));
  ufo.wobble = 1.2;
  noises.oh();
  await wait(1.5);
  // Jonas knows that one.
  await film.during(0.4, (k) => ((jonas.up = 0.9 * (1 - smooth(k))), (jonas.sip = smooth(k))));
  noises.slurp(0.3);
  await wait(0.5);
  void film.during(0.5, (k) => (jonas.sip = 1 - smooth(k)));
  // The sky goes out, the room comes on.
  tide.wish = 0.02;
  await film.during(1.6, (k) => (world.boxed.value = smooth(k)));
  world.boxed.value = 1;
  others.show(false);
  gulls.forEach((gull) => (gull.all.visible = false));
  outer.visible = false;
  sky.visible = false;
  world.shadowed = false;
  room.show(true);
  phone.visible = !film.isTall;
  room.own.eyes.value = 0.74;
  act.name = "room";
  sound.mood("warm", { loud: 0.5, open: 800, seconds: 3 });
  noises.quiet = 0.12;
  ufo.wobble = 0.35;
  void film.during(3.2, (k) => (room.own.on.value = smooth(k)));
  void film.during(6, (k) => (rays.power.value = mix(0.22, 0.8, k)));
  flyTo("room", 7.5);
  act.touch = (x, y) => {
    const at = pointAt(room.AT.x, room.AT.y, room.AT.z + 6);
    const near = Math.hypot(x - at.x, y - at.y) / Math.min(film.W, film.H);
    if (near > 0.42 && x !== film.W / 2) return false;
    room.stroke((x - at.x) / (film.W * 0.06));
    noises.purr(0.22, 2.6);
    return true;
  };
  canvas.classList.add("sea");
  sound.theme("glass", { beat: 0.8, loud: 0.12, late: 2.2 });
  await wait(4.4);
  void film.during(5, (k) => (room.own.eyes.value = 0.74 * (1 - smooth(k))));
  void words.say("shelf", { seconds: 4.4 });
  later(1.6, () => (void film.during(0.7, (k) => (room.own.screen.value = smooth(k))), sound.note("glass", 93, { loud: 0.07, pan: 0.5, wet: 0.8 })));
  noises.purr(0.13, 6);
  await wait(6.8);
  await film.until(() => film.idle > 3 && !room.isStroked, 25);
  await wait(1.2);
  act.touch = undefined;
  await words.end({ from: () => ({ ...pointAt(...ufo.lampAt.toArray()), size: 34 }) });
}

async function story(from = "open") {
  film.start();
  let named;
  void film.during(Infinity, () => {
    const now = [document.documentElement.lang, act.name, rules.canWrite, rules.canPull, !act.touch].join();
    if (now !== named) name(), (named = now);
  });
  others_();
  sea.crest.value = 0.09;
  const steps = {
    async open() { await arrive(); await writing(false); await pulling(); await writing(true); await visit(); },
    async keys() { quick("play"); await writing(false); await pulling(); },
    async word() { quick("play"); await writing(true); await visit(); },
    async turn() { quick("play"); await visit(); },
    async light() { quick("tower"); await afterLift(); await light(); },
    async coast() { quick("flood"); await afterLift(); isLit(); await coast(); },
    async room() { quick("coast"); await afterLift(); isLit(); others.lay(ufo.lampAt.clone()); others.show(true); others.own.called.value = 16; others.strip.t.value = 16; others.strip.bright.value = 1; await fallBack(); },
  };
  await steps[from]();
}
function quick(name) {
  document.querySelector("#together-night").style.opacity = 0;
  document.querySelector("#together-star").style.visibility = "hidden";
  act.hour = 0;
  jumpTo(name);
}
/** For the tour: as if the words were already up there. */
async function afterLift() {
  const lines = text("again_");
  written.lines = [];
  act.keeps = true;
  paper.copy(lines);
  foot.set(film.isTall ? -0.7 : 0, 0, 0.7);
  foot.y = bedAt(foot.x, foot.z) - 0.02;
  ufo.all.visible = true;
  ufo.hum = 1;
  ufo.at.set(foot.x, foot.y + HIGH, foot.z);
  ufo.wish.copy(ufo.at);
  ufo.step(0.016, 0);
  tower.solid.value = 1;
  tower.wound.value = 1.05;
  act.climb = 0.12;
  crab.isHeld = crab.isUp = true;
  stick.one.visible = false;
  beamOn(1, 1.6, () => foot);
  beam.isTower = beam.k = 1;
  tower.solid.value = 1;
  sea.tower.value.set(foot.x, foot.z, WIDE[0], 1);
  act.hour = 0.78;
  tide.wish = 0.3;
  await wait(1.5);
}
function isLit() {
  rays.all.visible = true;
  ufo.wobble = 0.35;
  ufo.own.warm.value = world.lamp.value = rays.power.value = 1;
  act.hour = 1;
}
globalThis.film = Object.assign(film, { act, tide, hand, written, crab, laid, words, view: camera, pointAt, groundOf, levelAt, edgeOf, story, flyTo, jumpTo, sea, ufo });
// Somebody may open the film at one of its places.
let spot;
globalThis.ascent?.onSpot((name) => (spot ??= ["keys", "word", "turn", "light", "coast", "room"].includes(name) ? name : undefined));
setTimeout(() => void story(spot), globalThis.ascent ? 60 : 0);
