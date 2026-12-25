// One Switch: a valley that hangs on one lamp, the hand that ends it, and the light that nobody can end any more.
import { clamp, createFilm, follow, isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { SCALE, sound } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { createWords } from "../../shared/together/words.js";
import { createValley, heightAt, makeMeadow, meadowAt, paths, people, PLACES, seatAt, THREE, walk, WALL } from "../../shared/together/valley.js";
import { makeCast } from "./cast.js";
import { createCord } from "./cord.js";
import { makeGather } from "./gather.js";
import { laugh, sing, voices } from "./voices.js";
import { WORDS } from "./words.js";

const $ = (id) => document.getElementById(id);
const valley = await createValley({ canvas: $("valley") });
const { camera, spread } = valley;
valley.scene.add(makeMeadow());

const state = { act: "begin", pulls: 0, clicks: 0, given: 0, strokes: 0, isLit: false, isOver: false };
const film = createFilm({ step, draw: (dt) => valley.draw(dt), resize, highest: 1.5 });
const cast = makeCast(valley, film.isTall);
// On a small picture the glow of one lamp would lie over all of it.
if (Math.min(innerWidth, innerHeight) < 500) valley.lens.bloom = 0.19;
const cord = createCord({ onClick: click, onCreak: (k) => voices.creak(k) });
valley.scene.add(cord.group);
const gather = makeGather(valley, isCalm);
const words = createWords(film, sound, WORDS, () => name());

// ------------------------------------------------------------------------------------------------ camera

const hill = PLACES.hill;
/** eye, where it looks, how wide. The second row is for a phone held upright. */
const SHOTS = {
  evening: [[21, 101.6, 685, 6, 110, 0, 38], [20.4, 102.4, 688, 6, 112, 0, 52]],
  leaning: [[20.6, 101.2, 681, 6, 112, 0, 36.5], [20.2, 102, 684, 6, 114, 0, 50]],
  sky: [[21, 101.6, 685, 0, 236, 0, 64], [20.4, 102.4, 688, 10, 262, 0, 80]],
  meadow: [[21.4, 96.15, 673.6, 19.4, 96.65, 660, 42], [20.6, 96.2, 674.2, 20.3, 96.5, 660, 50]],
  close: [[20.6, 95.9, 670.4, 19.7, 95.95, 660, 40], [20.3, 96.0, 671.8, 20.1, 95.9, 660, 46]],
  hands: [[18.6, 96.35, 670.3, 16.4, 95.95, 660, 40], [17.7, 96.6, 671.9, 15.8, 96.1, 660, 52]],
  handsOn: [[11.6, 96.55, 670.6, 9.9, 96.0, 660, 40], [10.4, 96.8, 672.2, 9.0, 96.1, 660, 52]],
  trail: [[50, 111, 697, -258, 58, 437, 52], [46, 117, 702, -235, 52, 470, 70]],
  west: [[10, 116, 610, -150, 62, 0, 42], [0, 122, 640, -140, 70, 0, 58]],
  east: [[-10, 78, 500, 70, 66, -60, 42], [0, 90, 560, 84, 76, -60, 60]],
  whole: [[21.6, 98.5, 681, 8, 110, 0, 47], [20.8, 98.8, 682, 8, 114, 0, 62]],
  last: [[21.7, 97.3, 677, 12, 156, 0, 56], [20.9, 97.5, 678, 10, 166, 0, 74]],
};
const p3 = new THREE.Vector3();
const eye = new THREE.Vector3();
const to = new THREE.Vector3();
const view = [...SHOTS.evening[0]];
let flying = 0;
const parallax = { x: 0, y: 0, wx: 0, wy: 0 };
let shake = 0;
const shotOf = (name) => SHOTS[name][film.isTall ? 1 : 0];
let shot = "evening";
function cutTo(name) {
  shot = name;
  flying++;
  shotOf(name).forEach((n, i) => (view[i] = n));
}
async function fly(name, seconds, ease = smoother) {
  if (isCalm) {
    await film.during(0.7, (k) => (valley.lens.dark = Math.max(valley.lens.dark, k)));
    cutTo(name);
    await film.during(0.9, (k) => (valley.lens.dark = 1 - k));
    return;
  }
  const mine = ++flying;
  const from = [...view];
  shot = name;
  await film.during(seconds, (k) => {
    if (mine !== flying) return;
    const e = ease(k);
    shotOf(name).forEach((n, i) => (view[i] = mix(from[i], n, e)));
  });
}
function look(dt, time) {
  parallax.x = follow(parallax.x, parallax.wx, dt, 2);
  parallax.y = follow(parallax.y, parallax.wy, dt, 2);
  shake *= Math.exp(-dt * 7);
  const far = Math.hypot(view[0] - view[3], view[2] - view[5]);
  const calm = isCalm ? 0 : 1;
  const breath = calm * Math.min(1, far / 300);
  eye.set(view[0] + (parallax.x * 0.9 + Math.sin(time * 0.21) * 0.5) * calm * mix(0.25, 1, breath), view[1] + (Math.sin(time * 0.17 + 1) * 0.3 - parallax.y * 0.35) * calm * mix(0.12, 1, breath), view[2]);
  to.set(view[3] + parallax.x * far * 0.022 * calm, view[4] - parallax.y * far * 0.012 * calm + Math.sin(time * 57) * shake * far * 0.004, view[5]);
  let wide = view[6];
  if (go.track > 0) {
    // Beside the boat, low over the water
    const { x, z } = cast.boat.position;
    const k = go.track;
    const [ax, ay, az, bx, by, bz, f] = film.isTall ? [-7.4, 2.7, 5.4, 7.9, 2.2, -3.1, 58] : [-5.5, 2.15, 4.5, 9, 0.95, -6.6, 49];
    eye.lerp(p3.set(x + ax, ay, z + az), k);
    to.lerp(p3.set(x + bx, by, z + bz), k);
    wide = mix(wide, f, k);
  }
  camera.position.copy(eye);
  camera.lookAt(to);
  camera.fov = wide;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}

// ------------------------------------------------------------------------------------------------ world

/** What is on its way to its value by itself. */
const go = { cord: 0, track: 0, hour: 21.15, sky: 15.2, lamp: 1, stars: 1, exposure: 1, night: 0, breath: 0, evening: 1 };
let clockRuns = false;
let joyful; // the ring of joy: { x, z, far, strong, speed }
let counted = 0;
let rung = 0;
const route = walk(paths.water, 1);
let rowed = 0;

function step(dt, time) {
  valley.step(dt);
  valley.setHour(go.hour);
  valley.setSky(go.sky);
  valley.stars = go.stars;
  valley.lens.exposure = go.exposure;
  valley.lamp = go.lamp * (go.lamp > 0.05 ? 1 + Math.sin(time * 31) * 0.012 : 1);
  if (clockRuns) valley.now += dt;
  if (joyful) {
    joyful.far += joyful.speed * dt;
    joyful.strong = joyful.far > joyful.end ? joyful.strong * Math.exp(-dt * 1.1) : joyful.strong;
    valley.joy(joyful.x, joyful.z, joyful.far, joyful.strong);
    if (joyful.strong < 0.01) joyful = undefined;
  }
  look(dt, time);
  cord.light.set(0.25, 0.15, 0.072).multiplyScalar(go.cord);
  valley.world.cable.value = 1 - 0.75 * go.night;
  cast.step(dt, go.breath);
  cord.step(dt, camera);
  voices.step(dt, go.night);
  // One glass note for each light, as long as one can still tell them apart
  const now = clockRuns ? spread.count() : 0;
  if (now > counted) {
    rung += dt;
    if (time - state.lastNote > (counted < 40 ? 0.05 : 0.085) || !state.lastNote) {
      state.lastNote = time;
      const high = Math.min(1, now / 2600);
      const note = SCALE[Math.min(SCALE.length - 1, Math.floor(6 + high * 11 + Math.random() * 4))];
      sound.note("glass", note, { loud: mix(0.10, 0.035, Math.min(1, now / 700)), pan: Math.random() * 1.4 - 0.7, wet: 0.9 });
    }
    counted = now;
  }
  handles();
}
function resize(size) {
  valley.resize(size);
  if (!cord) return;
  cord.fit(size.W, size.H);
  shotOf(shot).forEach((n, i) => (view[i] = n));
}

// ------------------------------------------------------------------------------------------------ hands

const buttons = { cord: $("cord"), lantern: $("lantern") };
function name() {
  if (!buttons?.cord) return;
  buttons.cord.setAttribute("aria-label", words.of("cord"));
  buttons.lantern.setAttribute("aria-label", words.of(state.act === "light" ? "lantern" : state.act === "row" ? "row" : "pass"));
}
const lanternOf = (one) => {
  one.lantern.position(p3);
  return valley.project(p3.x, p3.y, p3.z);
};
/** Lays the invisible buttons over what they stand for. */
function handles() {
  const put = (button, at, size, isThere) => {
    if (button.hidden === isThere) {
      button.hidden = !isThere;
      name();
    }
    if (!isThere) return;
    button.style.transform = `translate(${at.x - size / 2}px, ${at.y - size / 2}px)`;
    button.style.width = button.style.height = `${size}px`;
  };
  const bead = cord.where(camera, film.W, film.H);
  put(buttons.cord, bead, Math.max(56, bead.size * 2.6), state.canPull);
  const isLantern = state.act === "light" || state.act === "give" || state.act === "row";
  if (!isLantern) return put(buttons.lantern, { x: 0, y: 0 }, 0, false);
  if (state.act === "row") {
    cast.boat.getWorldPosition(p3);
    put(buttons.lantern, valley.project(p3.x, 1, p3.z), 120, true);
  } else put(buttons.lantern, lanternOf(cast.nora), Math.max(72, film.H * 0.11), true);
}

const hand = { isDown: false, x: 0, y: 0, moved: 0 };
const ray = new THREE.Vector3();
/** Where on the ground a pixel lies, or nothing for the sky. */
function groundAt(x, y) {
  ray.set((x / film.W) * 2 - 1, 1 - (y / film.H) * 2, 0.5).unproject(camera).sub(camera.position).normalize();
  let last = 0;
  for (let t = 12; t < 2600; t *= 1.035) {
    const [px, py, pz] = [camera.position.x + ray.x * t, camera.position.y + ray.y * t, camera.position.z + ray.z * t];
    if (py > 700) return undefined;
    if (py < Math.max(0, heightAt(px, pz))) return { x: camera.position.x + ray.x * (t + last) * 0.5, z: camera.position.z + ray.z * (t + last) * 0.5, far: t };
    last = t;
  }
  return undefined;
}
/** The spark under the hand hangs in the air where the people stand. */
function sparkTo(x, y) {
  const { group } = cast.nora;
  p3.copy(group.position).applyMatrix4(camera.matrixWorldInverse);
  const deep = -p3.z;
  ray.set((x / film.W) * 2 - 1, 1 - (y / film.H) * 2, 0.5).unproject(camera).applyMatrix4(camera.matrixWorldInverse);
  cast.spark.at.copy(ray.multiplyScalar(deep / -ray.z).applyMatrix4(camera.matrixWorld));
}

addEventListener("pointermove", (event) => {
  parallax.wx = (event.clientX / innerWidth) * 2 - 1;
  parallax.wy = (event.clientY / innerHeight) * 2 - 1;
  hand.moved += Math.hypot(event.clientX - hand.x, event.clientY - hand.y);
  [hand.x, hand.y] = [event.clientX, event.clientY];
  if (cord.isHeld && hand.isDown) cord.grab({ x: hand.x + hand.offX, y: hand.y + hand.offY }, film.W, film.H);
  if (state.act === "spread" && (hand.isDown || event.pointerType === "mouse")) paint_();
  if (canCarry() && state.isCarrying) carry();
});
addEventListener("pointerdown", (event) => {
  if (event.target.closest?.("#together-sound, #together-end, #together-truth")) return;
  Object.assign(hand, { isDown: true, x: event.clientX, y: event.clientY, moved: 0 });
  const bead = cord.where(camera, film.W, film.H);
  const isAtRope = Math.abs(event.clientX - bead.x) < Math.max(34, bead.size * 0.8) && event.clientY < bead.y + bead.size * 1.5;
  if (state.canPull && isAtRope && !cord.isUp) {
    const y = Math.max(event.clientY, bead.y - bead.size);
    Object.assign(hand, { offX: bead.x - event.clientX, offY: bead.y - event.clientY, clicks: state.clicks, isPull: true });
    cord.grab({ x: event.clientX + hand.offX, y: event.clientY + hand.offY }, film.W, film.H);
    return;
  }
  if (state.act === "light") return void lightUp();
  if (canCarry()) {
    const all = cast.each.filter((one) => one.wanted);
    const from = all.map((one) => ({ one, at: lanternOf(one) })).sort((a, b) => Math.hypot(a.at.x - hand.x, a.at.y - hand.y) - Math.hypot(b.at.x - hand.x, b.at.y - hand.y))[0];
    if (!from) return;
    state.isCarrying = true;
    cast.spark.wanted = 1;
    sparkTo(hand.x, hand.y);
    return;
  }
  if (state.act === "row") return stroke();
  if (state.act === "spread") paint_();
});
for (const kind of ["pointerup", "pointercancel"]) addEventListener(kind, () => {
  hand.isDown = false;
  if (hand.isPull) {
    hand.isPull = false;
    cord.grab();
    // Somebody who only taps wants to pull as well.
    if (state.clicks === hand.clicks && hand.moved < 12 && state.canPull) void cord.pull(film);
  }
  if (state.isCarrying) {
    state.isCarrying = false;
    cast.spark.wanted = 0;
    if (hand.moved < 10 && state.act === "give" && !cast.amara.wanted) state.wantsGift = true;
  }
});
buttons.cord.onclick = (event) => event.detail === 0 && state.canPull && void cord.pull(film);
buttons.lantern.onclick = (event) => {
  if (event.detail !== 0) return;
  if (state.act === "light") lightUp();
  else if (state.act === "give") state.wantsGift = true;
  else if (state.act === "row") stroke();
};
const canCarry = () => state.act === "give" || state.act === "hands";
function lightUp() {
  if (state.isLit) return;
  state.isLit = true;
  cast.light(cast.nora);
  voices.match();
  sound.note("glass", 74, { loud: 0.3, late: 0.12 });
  sound.note("glass", 81, { loud: 0.12, late: 0.2 });
}
function gift(one) {
  cast.light(one);
  state.given++;
  const note = [69, 71, 66, 78, 81, 83, 86, 88][state.given - 1] ?? 90;
  voices.match();
  sound.note("glass", note, { loud: 0.3, pan: 0.2, late: 0.05 });
  sound.note("glass", note - 12, { loud: 0.14, late: 0.05 });
}
function carry() {
  sparkTo(hand.x, hand.y);
  for (const one of cast.each) {
    if (one.wanted || !one.group.visible) continue;
    const at = lanternOf(one);
    if (Math.hypot(at.x - hand.x, at.y - hand.y) < Math.max(38, film.H * 0.055)) gift(one);
  }
}
let painted = 0;
function paint_() {
  if (film.time - painted < 0.09) return;
  const at = groundAt(hand.x, hand.y);
  if (!at) return;
  const many = spread.touch(at.x, at.z, clamp(at.far * 0.03, 9, 26));
  if (many) {
    painted = film.time;
    state.painted = (state.painted ?? 0) + many;
    sound.note("glass", SCALE[9 + Math.floor(Math.random() * 9)], { loud: 0.12, pan: parallax.wx * 0.7 });
  }
}
function stroke() {
  state.strokes++;
  state.push = 1;
  voices.oar(parallax.wx * 0.3);
}

// ------------------------------------------------------------------------------------------------ the switch

function click() {
  state.clicks++;
  cord.nudge(0.004);
  shake = isCalm ? 0 : 1;
  if (state.act === "evening") {
    voices.clack(true);
    voices.relays();
    state.broken = voices.broken;
    voices.evening(false);
    sound.hush(0.02);
    void dark();
  } else voices.clack(false);
}
async function dark() {
  state.act = "dark";
  state.canPull = false;
  // The thread in the glass glows on for a moment. The dark needs one second to the last window.
  void film.during(0.09, (k) => (go.lamp = 1 - k));
  void film.during(2.6, (k) => (valley.world.lampWarmth.value = mix(1.6, 0.0, k ** 0.5)));
  await film.during(isCalm ? 1.6 : 1.15, (k) => (valley.wave = 1 + 940 * k ** 1.35));
  valley.wave = 9999;
  state.isDark = true;
}

// ------------------------------------------------------------------------------------------------ the film

async function story() {
  cutTo("evening");
  cord.now(true);
  sound.mood("open", { loud: 0.22, open: 420 });
  voices.sea(0.8);
  voices.evening(true);
  void film.during(24, (k) => !state.isDark && (go.hour = mix(21.0, 21.32, k)));
  const lamp = () => ({ ...valley.project(PLACES.mast.x, PLACES.mast.lamp, PLACES.mast.z), size: 62 });
  await opening(film, { to: lamp, hold: 0.45, seconds: 1.5 });
  state.act = "evening";
  state.canPull = true;
  void fly("leaning", 16, smooth);
  await film.wait(2.5);
  if (!state.isDark && state.act === "evening") cord.nudge(0.006);
  if (!(await film.until(() => state.act !== "evening", 8.5))) await cord.pull(film);
  await film.until(() => state.isDark);

  // Black. Then the eye gets used to it.
  flying++;
  cord.show(false);
  go.exposure = 0.2;
  go.stars = 0;
  cast.amara.pose("stand", 1, { seconds: 0.4 });
  await film.wait(1.3);
  void words.say("oneHand", { seconds: 2.6 });
  const dusk = go.hour;
  void film.during(9, (k) => (go.hour = mix(dusk, 24, smooth(k))));
  await film.wait(3.6);
  sound.mood("night", { loud: 0.4, open: 260, seconds: 5 });
  void film.during(8, (k) => (go.night = k));
  void film.during(9.5, (k) => {
    go.stars = 0.95 * smooth(k) ** 1.6;
    go.exposure = mix(0.2, 1.2, smooth(k));
  });
  void film.during(isCalm ? 3 : 15, (k) => (go.sky = mix(15.2, 17.7, smooth(k) ** 0.8)));
  void fly("sky", 11);
  await film.wait(5.5);
  sound.mood("open", { loud: 0.6, open: 700, seconds: 4 });
  await film.wait(3.5);
  cast.nora.pose("stand", 1, { seconds: 0.5 });
  await words.say("sky", { seconds: 4 });
  await film.wait(1.2);

  // Down to the two of them
  stand();
  await fly("meadow", 7);
  state.act = "light";
  if (!(await film.until(() => state.isLit, 3.5))) {
    void words.say("light", { seconds: 3.4 });
    if (!(await film.until(() => state.isLit, 4.2))) lightUp();
  }
  words.hush();
  go.exposure = 1;
  sound.mood("warm", { loud: 0.4, open: 620, seconds: 2 });
  cast.amara.lookAt(cast.nora.group);
  cast.nora.lookAt(cast.amara.group);
  await film.wait(1.8);
  state.act = "give";
  cast.amara.pose("reach", 0.5);
  void words.say("give", { seconds: 4.5 });
  if (!(await film.until(() => cast.amara.wanted || state.wantsGift, 7))) state.wantsGift = true;
  if (!cast.amara.wanted) await hand2(cast.nora, cast.amara);
  void fly("close", 5, smooth);
  cast.nora.pose("lift", 0.35);
  await film.wait(1.1);
  cast.nora.lookAt(null);
  await words.say("look", { seconds: 3.6 });

  // Two, four, eight
  cast.amara.lookAt(cast.jonas.group);
  void hand2(cast.amara, cast.jonas);
  await film.wait(0.7);
  void hand2(cast.nora, cast.child);
  await film.wait(1.2);
  void hand2(cast.jonas, cast.ida);
  await film.wait(0.4);

  // Along the wall, from hand to hand
  state.act = "hands";
  const [one, two, small, four] = cast.row;
  void fly("hands", 2.2);
  one.lookAt(cast.nora.group);
  await film.wait(1.0);
  const chain = [cast.nora, one, two, small, four];
  for (let i = 1; i < chain.length; i++) {
    const [giver, taker] = [chain[i - 1], chain[i]];
    if (i === 2) void fly("handsOn", 4.6, smooth);
    giver.lookAt(taker.group);
    taker.lookAt(giver.group);
    for (const [who, other] of [[giver, taker], [taker, giver]]) {
      if (who === small) who.over("reach", 0.8);
      else who.pose("reach", 0.7, { seconds: 0.45 });
      who.reachFor(other.lantern.position(new THREE.Vector3()));
    }
    await film.wait(0.42);
    await hand2(giver, taker, 0.62);
    giver.reachFor(null);
    if (giver === small) giver.over("lift", 0.5);
    else giver.pose("lift", 0.45);
    giver.lookAt(null);
  }
  state.act = "spread";
  state.isCarrying = false;
  cast.spark.wanted = 0;
  valley.now = 0;
  clockRuns = true;
  Object.assign(spread.pace, { from: 0.4, speed: 11, double: 2.5, most: 110 });
  const [first, second] = cast.near;
  spread.give(first.i, 0.4);
  spread.give(second.i, 0.9);
  sound.mood("lift", { loud: 0.45, open: 800, seconds: 4 });
  for (const one of cast.all) one.lookAt(null);
  void fly("trail", 6.8);
  await film.wait(1.2);
  four.reachFor(null);
  four.lookAt(null);
  four.pose("lift", 0.6);
  await film.wait(5.6);
  void fly("west", 9);
  sound.mood("hope", { loud: 0.6, open: 1100, seconds: 5 });
  const west = people.filter((one) => one.side < 0).length;
  await film.until(() => spread.count() > west * 0.93, 16);

  // The gorge. No way over it. One light goes on the water.
  void words.say("bridge", { seconds: 4.4 });
  sound.mood("night", { loud: 0.4, open: 420, seconds: 2.5 });
  const { boat } = cast;
  boat.visible = true;
  boat.userData.light = 0;
  void film.during(1.2, (k) => (boat.userData.light = k));
  rowed = 132;
  placeBoat(0);
  await film.during(isCalm ? 0.1 : 5, (k) => (go.track = smoother(k)));
  state.act = "row";
  state.push = 0;
  let speed = 5;
  let beat = 0.4;
  const landing = route.length - 8;
  const leave = 292;
  void film.until(() => {
    if (rowed >= landing) return true;
    beat -= film.time - (state.beatAt ?? film.time);
    state.beatAt = film.time;
    if (beat < 0) {
      beat = 1.9;
      state.push = Math.max(state.push, 0.75);
      voices.oar(clamp((rowed / landing) * 1.6 - 1, -0.8, 0.8));
    }
    return false;
  });
  void film.until(() => {
    const dt = Math.min(0.1, film.time - (state.rowedAt ?? film.time));
    state.rowedAt = film.time;
    speed += state.push * 34 * dt;
    state.push = Math.max(0, state.push - dt * 2);
    speed = follow(speed, state.act === "row" ? 13 : 34, dt, 0.7);
    rowed = Math.min(landing, rowed + speed * dt);
    placeBoat(speed);
    return rowed >= landing;
  });
  await film.until(() => rowed > leave, 40);

  // And over there it is the same.
  state.act = "landing";
  cutTo("east");
  void film.during(isCalm ? 0.1 : 6.5, (k) => (go.track = 1 - smoother(k)));
  await film.until(() => rowed >= landing, 12);
  state.act = "spread";
  spread.pace.from = valley.now;
  spread.pace.speed = 12;
  spread.pace.double = 2.2;
  spread.give(spread.nearest(PLACES.landing.x, PLACES.landing.z, 1), valley.now + 0.2);
  void film.during(2.5, (k) => (boat.userData.light = mix(1, 0.7, k)));
  sound.mood("hope", { loud: 0.65, open: 1300, seconds: 3 });
  await film.wait(3.2);
  void fly("whole", 8);
  await film.wait(2.5);
  await words.say("nobody", { seconds: 3.6 });
  await film.until(() => valley.now > spread.done - 1, 8);
  // On both sides of the gorge they lift their lanterns to each other.
  joyful = { x: -20, z: -260, far: -40, strong: 0.9, speed: 60, end: 110 };
  sound.mood("home", { loud: 0.6, open: 1300, seconds: 2 });
  await film.wait(3);

  // The cord, once more
  cord.show(true);
  void film.during(2, (k) => (go.cord = k));
  await film.wait(2);
  state.act = "again";
  state.canPull = true;
  let clicks = state.clicks;
  void words.say("cordAgain", { seconds: 4.2 });
  if (!(await film.until(() => state.clicks > clicks, 9))) await cord.pull(film);
  words.hush();
  sound.hush(0.03);
  state.isStill = true;
  // Nothing goes out.
  await film.wait(2.3);
  clicks = state.clicks;
  void words.say("harder", { seconds: 2.2 });
  if (!(await film.until(() => state.clicks > clicks, 5))) await cord.pull(film);
  await film.wait(0.35);
  cord.cut();
  state.canPull = false;
  await film.wait(0.8);
  laugh({ loud: 0.3, pan: -0.25, base: 285, many: 7 });
  laugh({ loud: 0.18, pan: 0.5, base: 170, late: 0.75, many: 5 });
  await film.wait(1.7);

  // She goes on where it broke off, and then they all sing.
  state.act = "song";
  cast.amara.pose("sing");
  const rest = sing({ to: undefined, from: state.broken || 5, beat: 0.8, loud: 0.17 });
  await film.wait(Math.max(1.6, rest * 0.82));
  sound.thump({ note: 38, loud: 0.5, seconds: 2 });
  joyful = { x: hill.x, z: hill.z, far: 0, strong: 0.8, speed: isCalm ? 900 : 430, end: 2100 };
  sound.mood("home", { loud: 0.95, open: 2200, seconds: 1.2 });
  const song = voices.choir();
  for (const one of cast.each) one.over("lift", 1);
  void film.during(1.6, (k) => (go.breath = smooth(k)));
  void film.during(9, (k) => (go.sky = mix(17.7, 18.1, smooth(k))));
  void film.during(5, (k) => (go.exposure = mix(1, 1.16, smooth(k))));
  await fly("last", 8);
  void words.say("owns", { seconds: 4 });
  await film.wait(5.2);
  joyful = { x: hill.x, z: hill.z, far: 0, strong: 0.35, speed: 500, end: 1800 };
  await words.say("name", { seconds: 4 });
  await film.wait(Math.max(0.5, song - 19));
  state.isOver = true;
  // What was counted goes into the last page, in place, because the words already hold on to these lists.
  for (const [language, one] of Object.entries(WORDS)) one.truth_.forEach((text, i, all) => {
    if (typeof text === "function") all[i] = text({ many: (spread.count() + cast.each.length).toLocaleString(language), hands: spread.longest + 5 });
  });
  words.hush();
  await intoTheStar();
  await words.end({ from: () => ({ ...star(), size: star().size * 0.42 }) });
  state.act = "end";
}

/** Where the star stands at the end: 50 % and 42 %. */
const star = () => ({ x: film.W / 2, y: film.H * 0.42, size: Math.min(film.W, film.H) * 0.3 });
/** All lights leave the valley and become the star that every film of the series ends and begins with. */
async function intoTheStar() {
  const seconds = isCalm ? 2.4 : 4.6;
  const long = isCalm ? 1.2 : 2.3;
  clockRuns = false;
  const near = [...cast.each.map((one) => one.lantern.position(new THREE.Vector3())).reverse()];
  const clockAt = gather.begin(spread.at, near, seconds, long);
  const bright = go.exposure;
  sound.mood("home", { loud: 0.55, open: 900, seconds: 4 });
  let rung = 0;
  await film.during(seconds + long * 0.72, (k, t) => {
    gather.step(t, film.W, film.H, star().x, star().y);
    valley.now = Math.min(valley.now, t < seconds * 0.92 ? clockAt(t) : -1);
    const dim = smooth(clamp(t / seconds));
    gather.heart.value = (smooth(clamp((t - long * 0.6) / seconds)) * 1.5) / mix(1, 0.10, dim);
    go.exposure = bright * mix(1, 0.10, dim);
    go.stars = 0.95 * mix(1, 0.35, dim);
    gather.strong.value = (0.85 / mix(1, 0.10, dim)) * mix(1, 0.5, dim);
    if (t > seconds * 0.8) cast.each.forEach((one, i) => t > seconds * (0.86 + (cast.each.length - 1 - i) * 0.016) && (one.wanted = 0));
    // Up the scale, higher and closer together
    const step_ = Math.floor((t / (seconds + long * 0.7)) ** 1.5 * 22);
    if (step_ > rung) {
      rung = step_;
      sound.note("glass", SCALE[Math.min(SCALE.length - 1, 3 + Math.floor(rung * 0.72))], { loud: 0.07 + rung * 0.004, pan: rung % 2 ? 0.4 : -0.4, wet: 1 });
    }
  });
}

/** They get up from the wall and stand there with lanterns that are out. */
function stand() {
  const { nora, amara } = cast;
  const [a, b] = film.isTall ? [19.35, 21.15] : [18.9, 21.5];
  nora.group.position.set(a, meadowAt(a, 663.9), 663.9);
  amara.group.position.set(b, meadowAt(b, 663.3), 663.3);
  nora.group.rotation.y = 0.75;
  amara.group.rotation.y = -0.9;
  // The small one sits on the wall
  const { row } = cast;
  const seat = seatAt((12.5 - WALL.from.x) / (WALL.to.x - WALL.from.x));
  row[2].group.position.set(seat.x, meadowAt(seat.x, seat.z), seat.z);
  row[2].pose("sit", 1, { seat: WALL.high, seconds: 0.01 });
  nora.pose("stand", 1, { seconds: 0.01 });
  amara.pose("stand", 1, { seconds: 0.01 });
  cast.jonas.group.position.set(film.isTall ? 22.4 : 24.4, meadowAt(24.4, 661), 661);
  cast.take();
}
/** One lights the lantern of the other. */
async function hand2(from, one, seconds = 0.95) {
  if (one.wanted) return;
  const { spark } = cast;
  const [a, b] = [new THREE.Vector3(), new THREE.Vector3()];
  from.lantern.position(a);
  spark.at.copy(a);
  spark.light = spark.wanted = 1;
  await film.during(seconds, (k) => {
    if (one.wanted) return;
    one.lantern.position(b);
    spark.at.lerpVectors(a, b, smoother(k));
    spark.at.y += Math.sin(k * Math.PI) * 0.22;
  });
  spark.wanted = 0;
  if (!one.wanted) gift(one);
}
function placeBoat(speed) {
  const { boat } = cast;
  const i = clamp(rowed, 0, route.length - 2);
  const [a, b] = [route[Math.floor(i)], route[Math.floor(i) + 1]];
  const f = i - Math.floor(i);
  const time = film.time;
  boat.position.set(mix(a[0], b[0], f), 0.12 + Math.sin(time * 1.3) * 0.05, mix(a[1], b[1], f));
  const turn = Math.atan2(-(b[0] - a[0]), -(b[1] - a[1]));
  boat.rotation.set(Math.sin(time * 1.1) * 0.02 + (state.push ?? 0) * 0.03, turn, Math.sin(time * 0.9) * 0.03);
  const swing = Math.sin(time * 3.3);
  boat.userData.rower.group.rotation.x = -0.06 - swing * 0.17;
  boat.userData.oars.forEach((oar, k) => oar.rotation.set(0, (k ? -1 : 1) * swing * 0.42, (k ? 1 : -1) * Math.max(0, Math.cos(time * 3.3)) * 0.22));
  valley.water.rings.value[0].set(boat.position.x, boat.position.z, 1.5 + ((time * 3) % 9), clamp(speed / 14) * (1 - ((time * 3) % 9) / 9) * 1.6);
}

globalThis.film = film;
globalThis.stage = { state, valley, cast, cord, go, view, SHOTS, bead: () => cord.where(camera, film.W, film.H), lantern: (who) => lanternOf(cast[who]), cutTo, words, sound, gather };
film.start();
void story();
