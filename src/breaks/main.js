// How Money Breaks. A swing carousel that flies on loans and falls when they stop, and a standing stone that is hollowed out until it cracks.
import { clamp, createFilm, isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { sound } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import { dice, V } from "./fair/clay.js";
import { createCoin, createCoins } from "./fair/coin.js";
import { createEye } from "./fair/eye.js";
import { createFolk, createStatues, put } from "./fair/folk.js";
import { createLabels } from "./fair/labels.js";
import { Halos, heightAt, HILL, MEADOW, nearLamp, resize, RISE, setGlow, setHour, Shades, world } from "./fair/land.js";
import { createMoney } from "./fair/money.js";
import { BULBS, createRide, USUAL } from "./fair/ride.js";
import { camera, draw, fit, lens, renderer, scene } from "./fair/stage.js";
import { createPebble, createStone, TALL } from "./fair/stone.js";
import { createBank, createCounter, createCrash, createStalls, STRING } from "./fair/town.js";
import { ear, murmur, organ, voice, whirl, wind_ } from "./fair/voice.js";
import times from "./voice.json";
import { LINES } from "./words.js";

const { sin, cos, PI, max, min, hypot, abs, floor, atan2 } = Math;
const luck = dice(2008);

// ---------------------------------------------------------------- what is there
const ride = createRide();
const bank = createBank();
const central = createBank(true);
central.group.position.set(RISE.x, heightAt(RISE.x, RISE.z) - 0.1, RISE.z);
central.group.rotation.y = 0.62;
central.on = 0;
const stalls = createStalls();
const [shop] = stalls.all;
const counter = createCounter(shop);
const crash = createCrash();
const stone = createStone();
const pebble = createPebble();
pebble.mesh.position.set(MEADOW.x, heightAt(MEADOW.x, MEADOW.z), MEADOW.z);
pebble.mesh.scale.setScalar(1.55);
const extra = createPebble();
extra.mesh.scale.setScalar(0.34);
const coin = createCoin();
const coins = createCoins(90);
const money = createMoney();
const folk = createFolk(scene);
const halos = new Halos(420);
const shades = new Shades(60);
const lookers = createStatues(Array.from({ length: 15 }, (_, i) => { const a = [2.2, 2.45, 2.62, 3.05, 3.3, 3.75, 3.95, 4.12, 1.5, 1.32, -1.5, -1.68, 0.95, -1.1, 4.4][i]; const r = 9.3 + luck() * 1.7; return [sin(a) * r, cos(a) * r, a + PI + (luck() - 0.5) * 0.5, 0.95 + luck() * 0.1]; }), "look");
const askers = createStatues([[-7.4, 5.4, 2.2], [-8.4, 3.4, 1.95], [-9, 0.6, 1.6], [7.9, 4.6, 4.1], [8.8, 2.2, 4.4], [-6.3, -6.6, 0.75], [6.2, -7.2, 5.6]], "reach", { seed: 300, kinds: 5 });
const RING = 2.05;
const checkers = createStatues(Array.from({ length: 26 }, (_, i) => { const row = i % 2; const a = 0.62 + (i / 26) * (PI * 2 - 1.24); const r = 5.6 + row * 2.3 + luck() * 0.7; return [MEADOW.x + sin(a) * r, MEADOW.z + cos(a) * r, a + PI, 0.96 + luck() * 0.1]; }), "stand", { seed: 400, kinds: 6, lanterns: true });
/** Lights far out on the slopes: many more who keep the same rule. */
const far = new Halos(700);
{
  let i = 0;
  while (i < 700) {
    const [x, z] = [MEADOW.x + (luck() - 0.5) * 190, MEADOW.z - 14 - luck() ** 1.4 * 120];
    if (hypot(x - HILL.x, z - HILL.z) < 16) continue;
    const w = 0.35 + luck() * 0.7;
    far.set(i++, x, heightAt(x, z) + 1, z, 0.75, w * 0.9, w * 0.5, w * 0.18);
  }
  far.send();
}
scene.add(ride.group, bank.group, central.group, stalls.group, crash.group, stone.group, pebble.mesh, extra.mesh, coin.mesh, coins.mesh, money.mesh, halos.mesh, shades.mesh, lookers.group, askers.group, checkers.group, far.mesh);

// ---------------------------------------------------------------- the state of the picture
let act = "";
let isSeated = false;
/** How quickly loans come and go, how hard each pushes, and how many lamps there may be. */
const flow = { lend: 0, repay: 0, push: 0.11, most: USUAL, until: 0, lent: 0, paid: 0, pass: 0, hopped: 0, from: bank };
const claimed = new Set();
const show = { lookers: 0, askers: 0, checkers: 0, far: 0, lanterns: 1, loaves: 5, stringOn: STRING };
/** The one light that is set for each picture: where, how strong, which colour. */
const key = { at: V(), light: 0, color: [1, 0.62, 0.3] };
const film = createFilm({
  step(dt, time) {
    world.time.value = lens.time.value = time;
    step(dt, time);
    eye.step(dt, time);
    labels.lay();
    layButton();
  },
  // While a tour looks for a moment nobody watches.
  draw: () => film.isBlind || draw(),
  resize(size) {
    fit(size);
    resize(size);
    // On a phone the bank stands in front of the carousel and not beside it.
    const [x, z, turn] = size.W < size.H * 0.95 ? [-4.7, 10.6, 0.35] : [-12, 2.6, 0.8];
    bank.group.position.set(x, heightAt(x, z), z);
    bank.group.rotation.y = turn;
    bank.group.updateMatrixWorld(true);
  },
});
const words = createWords(film, sound, LINES);
const teller = createTeller(film, sound, words, times);
const { tell } = teller;
const steps = (n) => teller.steps(["s1", "s2", "s3"], n);
const STONE = V(HILL.x, heightAt(HILL.x, HILL.z), HILL.z);

/** [desktop, phone, phone on its side]: whatever is missing is taken from the desktop. */
const shot = (wide, tall = {}, low = {}) => ({ isTall, H }) => ({ ...wide, ...(isTall ? tall : H < 500 ? low : {}) });
const eye = createEye(film, {
  crash: shot({ at: [2.2, 2.75, 6.6], yaw: 13, pitch: 3, wide: 17, high: 7.3 }, { at: [4.6, 3, 6.4], yaw: 14, pitch: 4, wide: 10.4, high: 8 }),
  hungry: shot({ at: [3.4, 1.7, 7.2], yaw: 24, pitch: 2, wide: 12, high: 5.2 }, { at: [5.2, 2.2, 6.8], yaw: 26, pitch: 3, wide: 7.4, high: 6 }),
  dark: shot({ at: [0, 5.6, 0], yaw: 16, pitch: -3, wide: 14, high: 10 }, { wide: 11.5, high: 11 }),
  both: shot({ at: [-3.6, 5, 0], yaw: 4, pitch: 6, wide: 23.5, high: 11 }, { at: [-0.6, 4.7, 3], yaw: 6, pitch: 14, wide: 14.5, high: 14 }),
  bank: shot({ at: [-7.6, 3.4, 1.6], yaw: 20, pitch: 3, wide: 15, high: 7.6 }, { at: [-2.4, 4.4, 5], yaw: 14, pitch: 10, wide: 11.5, high: 12 }),
  fly: shot({ at: [0, 4.9, 0], yaw: 24, pitch: -4, wide: 19, high: 9.8 }, { pitch: 3, wide: 16, high: 12 }),
  wide: shot({ at: [-1.8, 4.9, 0], yaw: 2, pitch: 8, wide: 25, high: 11 }, { at: [0, 4.4, 3], yaw: 5, pitch: 15, wide: 16.5, high: 15 }),
  sink: shot({ at: [0.9, 3.95, 0], yaw: 14, pitch: 0, wide: 14.5, high: 8.1 }, { at: [0, 4.2, 0], wide: 11.2, high: 11 }),
  still: shot({ at: [0, 3.4, 0], yaw: 10, pitch: -2, wide: 13, high: 7.4 }, { wide: 9.6, high: 10 }),
  hands: shot({ at: [0.4, 1.95, 2.4], yaw: 13, pitch: 2, wide: 7, high: 3.05 }, { at: [0.54, 2.3, 2.34], wide: 4.7, high: 4.6 }),
  shop: shot({ at: [11, 1.75, 5.2], yaw: -22, pitch: 5, wide: 7.4, high: 3.7 }, { wide: 4.6, high: 4.6 }),
  central: shot({ at: [-8.6, 4.9, -6], yaw: 15, pitch: 7, wide: 29, high: 15 }, { at: [-6.2, 5.6, -5], yaw: 9, pitch: 15, wide: 18.5, high: 20 }),
  counter: shot({ at: [10.2, 2.05, 5], yaw: -4, pitch: 4, wide: 8, high: 3.9 }, { at: [11, 1.8, 5.2], yaw: -20, wide: 4.4, high: 4.4 }),
  stone: shot({ at: [STONE.x - 0.6, STONE.y + 2.35, STONE.z], yaw: -10, pitch: -5, wide: 11, high: 6 }, { at: [STONE.x, STONE.y + 2.4, STONE.z], wide: 5.6, high: 6.6 }),
  behind: shot({ at: [STONE.x - 2.5, STONE.y + 1.9, STONE.z + 1.4], yaw: 128, pitch: 6, wide: 15, high: 7.4 }, { at: [STONE.x - 0.6, STONE.y + 2, STONE.z + 0.6], yaw: 124, pitch: 9, wide: 7.6, high: 9 }),
  cut: shot({ at: [STONE.x - 1.75, STONE.y + 2.2, STONE.z], yaw: 0, pitch: -4, wide: 9.4, high: 5.9 }, { at: [STONE.x - 0.3, STONE.y + 3.2, STONE.z], wide: 4.6, high: 8 }),
  trust: shot({ at: [STONE.x, STONE.y + 2, STONE.z + 0.4], yaw: 14, pitch: -1, wide: 11.5, high: 6 }, { at: [STONE.x, STONE.y + 2.2, STONE.z + 0.4], wide: 6.4, high: 7 }),
  ring: shot({ at: [MEADOW.x, heightAt(MEADOW.x, MEADOW.z) + 1.35, MEADOW.z], yaw: -8, pitch: 7, wide: 9.5, high: 4.4 }, { wide: 5.6, high: 5.4 }),
  many: shot({ at: [MEADOW.x, heightAt(MEADOW.x, MEADOW.z) + 2.2, MEADOW.z - 3], yaw: 6, pitch: 10, wide: 24, high: 9 }, { wide: 11.5, high: 11, pitch: 14 }),
  alone: shot({ at: [MEADOW.x + 0.5, heightAt(MEADOW.x, MEADOW.z) + 1.05, MEADOW.z + 0.5], yaw: 3, pitch: 3, wide: 6, high: 3.1 }, { wide: 3.6, high: 3.6 }),
  take: shot({ at: [21.4, STONE.y + 1.35, -11.2], yaw: 99, pitch: 3, wide: 10.4, high: 5.8 }, { at: [21, STONE.y + 1.5, -12], yaw: 113, pitch: 12, wide: 5.4, high: 9 }),
  next: shot({ at: [11.4, 1.7, 5.6], yaw: -12, pitch: 3, wide: 6.6, high: 3.5 }, { wide: 4.3, high: 4.3 }),
});
const labels = createLabels(film, eye);
const { at, spot, isLow } = labels;
const text = (name, more = {}) => () => ({ b: words.of(name), ...more });
const small = (name, under) => () => ({ b: words.of(name), small: words.of(under) });

// ---------------------------------------------------------------- money that comes and goes
const near = V();
const free = (many) => {
  const found = [];
  for (let i = 0; i < min(BULBS, flow.most) && found.length < many; i++) if (ride.lit[i] === 0 && !claimed.has(i)) found.push(i);
  return found;
};
/** A loan: a note leaves the bank, becomes a lamp, and the wheel gets a push from it. */
function lend(many = 2, from = flow.from) {
  const mine = free(many);
  const target = mine[0] ?? floor(luck() * USUAL);
  mine.forEach((i) => claimed.add(i));
  voice.loan();
  return money.fly({
    from: (v) => from.door(v), to: (v) => ride.bulb(target, v), long: from === central ? 1.4 : 1.25, arc: from === central ? 2.6 : 1.6, size: from === central ? 1.5 : 1,
    done() {
      for (const i of mine) (ride.lit[i] = 1), (ride.flash[i] = 1), claimed.delete(i);
      ride.push(flow.push);
      voice.lampOn();
    },
  });
}
/** Paid back: the lamps above a seat go out, the note goes to the bank, and there it is gone. */
function repay(many = 2, isHeard = true) {
  const mine = [];
  for (let i = BULBS - 1; i >= 0 && mine.length < many; i--) if (ride.lit[i] > 0) mine.push(i);
  if (!mine.length) return;
  for (const i of mine) ride.lit[i] = 0;
  const seat = ride.seats[ride.under(mine[0])];
  if (isHeard) voice.lampOut(6 - (ride.money / USUAL) * 6), voice.back();
  ride.push(-0.02);
  return money.fly({ from: (v) => v.copy(seat.at).setY(seat.at.y + 0.6), to: (v) => bank.door(v), long: 1.5, arc: 1.3, fades: true, warm: 0.8, done: () => isHeard && voice.gone() });
}
/** People pay each other: a note hops from seat to seat. */
function pass() {
  const a = floor(luck() * 12);
  const [one, two] = [ride.seats[a], ride.seats[(a + 1 + floor(luck() * 2)) % 12]];
  money.fly({ from: (v) => v.copy(one.at).setY(one.at.y + 0.5), to: (v) => v.copy(two.at).setY(two.at.y + 0.5), long: 0.8, arc: 0.7, size: 0.75 });
}

// ---------------------------------------------------------------- one step of the world
let still = 0;
function step(dt, time) {
  ear.isShut = Boolean(film.isBlind);
  for (const [name, count, act_] of [["lend", "lent", () => lend()], ["repay", "paid", () => repay()], ["pass", "hopped", pass]]) {
    if (!flow[name]) { flow[count] = 0; continue; }
    flow[count] += dt * flow[name];
    while (flow[count] >= 1) (flow[count] -= 1), act_();
  }
  // Loans that come while all lamps burn replace others that are paid back.
  if (flow.lend && !flow.repay && ride.money >= min(BULBS, flow.most) - 1 && luck() < dt * flow.lend) repay(2, false);
  ride.step(dt, time);
  for (const hard of ride.knocks.slice(0, 1)) if (ride.speed < 0.5) voice.chairs(hard);
  for (const one of [bank, central]) one.step(dt);
  stalls.step();
  crash.step(time);
  stone.step(dt);
  pebble.step(dt);
  coins.step(dt);
  if (coins.landed) voice.snow();
  for (const hard of stone.landed) voice.lump(hard), eye.shake(hard * 0.8);
  for (const one of folk.all) if (one.group.visible) one.update(dt);
  folk.baker.update(dt);
  counter.set([0, 1, 2, 3, 4].map((i) => clamp(show.loaves - i)));
  if (coin.mesh.visible) coin.mesh.rotation.y = 0.32 + sin(time * 0.6) * (isCalm ? 0 : 0.24);

  // Lights
  let h = 0;
  for (let i = 0; i < BULBS; i++, h++) {
    const on = ride.lit[i] * 0.62 + ride.flash[i] * 1.2;
    if (on < 0.01) { halos.off(h); continue; }
    ride.bulb(i, near);
    halos.set(h, near.x, near.y, near.z, 0.95 + ride.flash[i] * 1.4, on * 0.62, on * 0.31, on * 0.1);
  }
  for (let i = 0; i < STRING; i++, h++) {
    const on = crash.group.visible ? crash.on[i] : 0;
    const p = crash.bulbs[i];
    halos.set(h, p.x, p.y, p.z, 1.1, on * 0.45, on * 0.33, on * 0.17);
  }
  stalls.all.forEach((one, i) => {
    one.lamp(near);
    const on = one.on * (1 - one.shut);
    halos.set(h++, near.x, near.y, near.z, 1.7, on * 0.7, on * 0.36, on * 0.12);
    if (i < 3) world.lamps.value[i + 1].set(near.x, near.y, near.z, on * 3.4);
  });
  const lampOn = show.checkers * show.lanterns;
  checkers.lamps.forEach((p, i) => halos.set(h++, p.x, p.y, p.z, 1.3, lampOn * (0.85 + 0.15 * sin(time * 5 + i * 2)), lampOn * 0.5, lampOn * 0.17));
  money.step(dt, halos, h);
  halos.send();
  bank.door(near);
  world.lamps.value[0].set(near.x, near.y + 0.3, near.z + 0.6, bank.on * (1 - bank.shut) * 5);
  central.door(near);
  world.lamps.value[4].set(near.x + 1, near.y, near.z + 1.4, central.on * 16);
  world.lamps.value[5].set(key.at.x, key.at.y, key.at.z, key.ground ?? key.light * 0.16);
  nearLamp.position.copy(key.at);
  nearLamp.color.setRGB(...key.color);
  nearLamp.intensity = key.light;
  lookers.group.visible = show.lookers > 0;
  // Those who watch are glad with those who fly.
  lookers.group.position.y = isCalm ? 0 : abs(sin(time * 4.6)) * 0.05 * smooth((ride.speed - 0.7) * 2);
  askers.group.visible = show.askers > 0;
  checkers.group.visible = show.checkers > 0;
  far.mesh.visible = show.far > 0;
  if (far.mesh.visible) far.mesh.material.uniforms.dim.value = show.far * show.lanterns;

  // What stands on the snow has a dark spot under it.
  let s = 0;
  const foot = (x, z, wide, deep) => s < 60 && shades.set(s++, x, z, wide, deep);
  if (!isSeated) for (const { group, small: k } of folk.all) if (group.visible) foot(group.position.x, group.position.z, 1.05 * k);
  for (const list of [lookers, askers]) if (list.group.visible) for (const [x, z] of list.places) foot(x, z, 1);
  foot(HILL.x, HILL.z, 3.6, 3);
  foot(MEADOW.x, MEADOW.z, 2.5, 2.3);
  while (s < 60) shades.set(s++, 0, 0, 0);

  // Sound follows the wheel
  const quick = ride.speed / 1.3;
  still = ride.speed < 0.05 ? still + dt : 0;
  organ.step(dt, quick, time);
  whirl.set({ loud: act === "crash" ? 0 : 0.05 * clamp(quick) ** 1.5, frequency: 220 + 340 * clamp(quick) }, 0.2);
}

// ---------------------------------------------------------------- helpers of the film
const cut = async (change, { out = 0.4, back = 0.6 } = {}) => {
  await film.during(out, (k) => (lens.dark.value = max(lens.dark.value, smoother(k))));
  labels.clear();
  change();
  void film.during(back, (k) => (lens.dark.value = 1 - smoother(k)));
};
/** Waits until the narrator comes to a word of the line. `since` is when the line began. */
const cue = (line, name, lead = 0.15) => {
  const text_ = words.of(line);
  const index = text_.indexOf(words.of("cues")[line][name]);
  if (index < 0) throw new Error(`${line} has no word for ${name}`);
  const when = began + (index / text_.length) * (times[words.language][line] - 0.6) - lead;
  return film.wait(max(0, when - film.time));
};
let began = 0;
/** Says a line; cue() counts from here. */
const say = (line, options) => {
  // The words of the last line first leave the picture.
  began = film.time + (document.getElementById("together-line").classList.contains("shown") ? 0.7 : 0);
  return tell(line, options);
};
const hour = (from, to, seconds) => film.during(seconds, (k) => setHour(from, to, smooth(k)));
const ease = (target, name, to, seconds) => { const from = target[name]; return film.during(seconds, (k) => (target[name] = mix(from, to, smooth(k)))); };
const light = (place, strong, color = [1, 0.62, 0.3], ground) => Object.assign(key, { light: strong, color, ground }).at.copy(place);
function seat() {
  isSeated = true;
  folk.all.forEach((one, i) => { one.group.visible = true; ride.seats[i].rider = one; one.speed = 0; one.over(null).lookAt(null).reachFor(null).pose("sit", 1, { seat: 0.46 * one.small, seconds: 0.01 }); });
}
function rise() {
  isSeated = false;
  folk.all.forEach((one, i) => { ride.seats[i].rider = undefined; one.speed = undefined; one.hold(null); one.over(null).lookAt(null).reachFor(null).pose("stand", 1, { seconds: 0.01 }); one.group.visible = false; });
}
const stand = (person, x, z, turn, pose) => { put(person, x, z, turn, pose).group.visible = true; return person; };

// ---------------------------------------------------------------- the button
const button = Object.assign(document.createElement("button"), { type: "button", className: "press", hidden: true });
document.body.append(button);
let isPressed = false;
let isTouched = false;
button.onclick = () => { isTouched = isPressed = true; };
function layButton() {
  if (button.hidden) return;
  const p = eye.on(bank.door(near));
  const w = button.offsetWidth / 2 + 12;
  const unit = min(film.W, film.H) / 800;
  button.style.transform = `translate(${clamp(p.x, w, film.W - w)}px, ${min(p.y + (film.isTall ? 120 : 175) * unit, film.H * (film.isTall ? 0.66 : 0.72))}px) translate(-50%, -50%)`;
}

// ---------------------------------------------------------------- the film
/** 1929. The lamps over the street are the money, and a third of them goes out. */
async function america() {
  act = "crash";
  setHour("old");
  lens.old.value = 0.94;
  central.group.visible = false;
  lens.exposure.value = 1.05;
  ride.settle(0, 0.2);
  ride.fill(0);
  bank.on = 0;
  bank.shut = 1;
  crash.group.visible = true;
  coin.mesh.visible = extra.mesh.visible = stone.group.visible = false;
  stalls.all.forEach((one, i) => { one.on = i ? 0 : 0.7; one.shut = i ? 1 : 0; });
  rise();
  folk.all.forEach((one, i) => { stand(one, 5.4 - i * 1.02 + (luck() - 0.5) * 0.3, 7.6 + (luck() - 0.5) * 0.5, PI / 2 + (luck() - 0.5) * 0.5).speed = 0; });
  put(folk.baker, 11.35, 4.75, -0.5).lookAt(folk.all[0]);
  light(V(4, 5.2, 9.5), 16, [1, 0.93, 0.82], 1.4);
  eye.look("crash");
  eye.step(0, 0);
  teller.ready("crash", "how", "idea");
  wind_.set({ loud: 0.05 }, 1);
  sound.mood("dark", { loud: 0.34, open: 420, seconds: 1.5 });
  await opening(film, { to: () => eye.on(crash.bulbs[15], min(film.W, film.H) * 0.06), hold: 0.45, seconds: 1.15 });
  let year = 1929;
  const said = say("crash", { rest: 0.7 });
  labels.add(spot(film.isTall ? 0.5 : 0.1, film.isTall ? 0.08 : isLow() ? 0.16 : 0.1), () => ({ b: String(year), small: words.of("year") }), "year");
  // The line moves up by a step now and then, and nobody gets anything.
  void film.during(9, (_, t) => folk.all.forEach((one, i) => { const k = smooth((t - 1.6 - i * 0.16) / 0.8); one.speed = k > 0.02 && k < 0.98 ? 0.8 : 0; one.pose(k > 0.02 && k < 0.98 ? "walk" : "stand", 1, { seconds: 0.25 }); one.group.position.x = 5.4 - i * 1.02 + k * 0.7; }));
  await cue("crash", "wheat");
  const wheat = labels.add(at(V(8.6, 2.2, 7.3), film.isTall ? 60 : 30, 0), text("wheat"), "money");
  await cue("crash", "works");
  const works = labels.add(at(V(film.isTall ? -9 : -20, film.isTall ? 9 : 10, -38), 0, 0), text("works"));
  await cue("crash", "gone");
  labels.drop(wheat, works);
  const all = labels.add(at(V(film.isTall ? 4.6 : 3.6, 4.55, 6.4), 0, 44), () => ({ b: words.of(show.stringOn > 20.5 ? "allMoney" : "third"), bar: show.stringOn / STRING }), "money");
  let heardOut = STRING;
  void film.during(2.6, (k) => {
    show.stringOn = STRING - 10 * k;
    year = 1929 + min(4, floor(k * 4.3));
    for (let i = 0; i < STRING; i++) crash.on[i] = clamp(show.stringOn - i);
    if (Math.ceil(show.stringOn) < heardOut) voice.lampOut((STRING - (heardOut = Math.ceil(show.stringOn))));
  });
  await cue("crash", "hungry", 0.5);
  void eye.look("hungry", 3.2);
  folk.children.forEach((one) => one.over("reach", 0.9, { seconds: 1.2 }));
  await said;
  labels.drop(all);
}

/** The carousel stands in the dark. Its first lamps come on. */
async function dark() {
  await cut(() => {
    act = "how";
    crash.group.visible = false;
    central.group.visible = true;
    setHour("fair");
    lens.old.value = 0;
    lens.exposure.value = 1;
    seat();
    show.lookers = 1;
    bank.shut = 0;
    bank.on = 0.25;
    stalls.all.forEach((one) => Object.assign(one, { on: 1, shut: 0 }));
    light(V(6, 3, 12), 5, [0.5, 0.75, 0.9], 0);
    eye.look("dark");
  });
  sound.mood("night", { loud: 0.32, open: 620, seconds: 1.5 });
  murmur.set({ loud: 0.012 }, 1.5);
  const said = say("how", { rest: 0.35 });
  teller.ready("stepOne", "stepTwo");
  await cue("how", "holds", 0.4);
  void eye.look("both", 4.2);
  for (let i = 0; i < 8; i++) {
    ride.lit[i] = 1;
    ride.flash[i] = 0.7;
    voice.lampOn();
    await film.wait(0.2);
  }
  await said;
}

/** A loan is a push, and it is money. */
async function loans() {
  act = "idea";
  sound.mood("open", { loud: 0.34, open: 800, seconds: 1.5 });
  void eye.look("bank", 1.6);
  void ease(bank, "on", 1, 0.8);
  const said = say("idea", { rest: 0.4 });
  await film.wait(0.5);
  const bankName = labels.add(at(() => near.copy(bank.group.position).setY(bank.high + 0.5), 0, film.isTall ? -4 : -10), text("bank"));
  flow.push = 0.05;
  const first = lend(2);
  const loan = labels.add(at(() => first.at, film.isTall ? 10 : 0, -52), text("loan"), "money");
  await film.wait(1.25);
  labels.drop(loan);
  const ours = labels.add(at(V(0, 7.6, 0), film.isTall ? 40 : 0, film.isTall ? -150 : -112), text("ourMoney"), "money");
  lend(2);
  await cue("idea", "back", 0.2);
  const home = repay(2);
  const back = labels.add(at(() => (home.is ? home.at : bank.door(near)), film.isTall ? 40 : 0, -52), text("paidBack"), "debt");
  await cue("idea", "like");
  labels.drop(back, bankName);
  void eye.look("both", 1.8);
  organ.loud = 0.8;
  organ.play();
  Object.assign(flow, { lend: 2.4, push: 0.115, most: 26 });
  await cue("idea", "turns");
  murmur.set({ loud: 0.03 }, 2);
  await said;
  labels.drop(ours);
}

/** Everybody flies. */
async function flying() {
  act = "stepOne";
  steps(1);
  Object.assign(flow, { lend: 2.6, most: 40, pass: 1.6 });
  sound.mood("warm", { loud: 0.3, open: 1000, seconds: 2 });
  void eye.look("fly", 2.6);
  const said = say("stepOne", { rest: 0.3 });
  await cue("stepOne", "paid");
  flow.pass = 3;
  await cue("stepOne", "owe", 0.5);
  const heavy = nearest();
  const debt = labels.add(at(() => near.copy(heavy.at).addScaledVector(heavy.up, -1.2), 0, 34), text("debt"), "debt");
  await cue("stepOne", "more", 0.2);
  labels.drop(debt);
  Object.assign(flow, { lend: 3.2, most: USUAL, pass: 1 });
  murmur.set({ loud: 0.05 }, 2);
  folk.all.forEach((one, i) => void film.wait(0.4 + (i % 5) * 0.4).then(() => act === "stepOne" && one.over("lift", 0.9)));
  void eye.look("wide", 2.4);
  await film.wait(0.9);
  // The one thing to do in this film
  Object.assign(button, { hidden: false, textContent: words.of("stop") });
  requestAnimationFrame(() => button.classList.add("shown"));
  film.waits = "stop";
  void film.until(() => isPressed, 6.2).then(stop);
  await said;
  await film.until(() => film.waits !== "stop");
}
/** The seat that is closest to the eye. */
const nearest = () => ride.seats.reduce((best, one) => (one.at.distanceTo(camera.position) < best.at.distanceTo(camera.position) ? one : best));

/** No new loans: the shutter falls, and nothing pushes any more. */
function stop() {
  film.waits = undefined;
  isPressed = true;
  button.classList.remove("shown");
  void film.wait(0.4).then(() => (button.hidden = true));
  Object.assign(flow, { lend: 0, pass: 0 });
  voice.shutter();
  void film.during(0.6, (k) => (bank.shut = k * k));
}
async function falling() {
  act = "stepTwo";
  steps(2);
  sound.mood("tense", { loud: 0.3, open: 620, seconds: 3 });
  folk.all.forEach((one) => one.over(null).lookAt(bank.door(V())));
  const said = say("stepTwo", { rest: 0.2 });
  const amount = () => ride.money / USUAL;
  await cue("stepTwo", "bank");
  murmur.set({ loud: 0.02 }, 3);
  await cue("stepTwo", "old", 0.4);
  flow.repay = 2.9;
  void eye.look("sink", 5);
  void film.until(() => ride.money <= 3.5 || act !== "stepTwo").then(() => (flow.repay = 0));
  await cue("stepTwo", "less", 0.3);
  const ours = labels.add(spot(film.isTall ? 0.27 : 0.85, film.isTall ? 0.71 : isLow() ? 0.24 : 0.2), () => ({ b: words.of("ourMoney"), bar: amount() }), "money");
  await cue("stepTwo", "debts", 0.2);
  const theirs = labels.add(spot(film.isTall ? 0.73 : 0.85, film.isTall ? 0.71 : isLow() ? 0.52 : 0.55), () => ({ b: words.of("debts"), bar: 1 }), "debt");
  ride.air = 0.3;
  sound.mood("dark", { loud: 0.22, open: 420, seconds: 3 });
  await said;
  await film.until(() => ride.money <= 3.5, 4);
  flow.repay = 0;
  labels.drop(ours, theirs);
}

/** It stands. Everybody holds out a hand. */
async function silence() {
  act = "crunch";
  teller.ready("crunch", "push");
  void eye.look("still", 2.4);
  ride.brake = 0.35;
  ride.air = 0.75;
  for (let i = 0; i < 3; i++) void film.wait(0.3 + i * 0.9).then(() => voice.creak(0.09 - i * 0.022, 1 - i * 0.12));
  ride.firm = 1;
  // One after the other the chairs turn round, and their chains wind.
  await film.until(() => ride.speed < 0.12, 6);
  for (const [i, one] of ride.seats.entries()) {
    // In the end they look past whoever is watching, half to the left and half to the right.
    const a = one.a + ride.angle;
    const way = 0.23 + (cos(a - 0.23) > 0 ? 1 : -1) * (0.62 + one.luck * 0.45);
    const [x, z] = [sin(way), cos(way)];
    one.goal = atan2(cos(a) * x + sin(a) * z, -sin(a) * x + cos(a) * z) + (i % 5 === 2 ? PI * 2 : 0);
  }
  await film.until(() => ride.speed < 0.01, 6);
  organ.isPlaying = false;
  murmur.set({ loud: 0 }, 0.6);
  sound.mood("alone", { loud: 0, open: 200, seconds: 0.5 });
  wind_.set({ loud: 0.075, frequency: 360 }, 1);
  ride.air = 1.5;
  folk.all.forEach((one) => one.lookAt(null));
  // The great moment: a wheel that stands, wind, and nobody says a word.
  await film.wait(1.5);
  voice.creak(0.045, 0.8);
  show.lookers = 0;
  show.askers = 1;
  void eye.look("hands", 3.4);
  void film.during(2.5, (k) => light(V(3.4, 3.3, 10.5), mix(5, 21, smooth(k)), [0.66, 0.82, 0.95], 0));
  await film.wait(0.9);
  voice.hands();
  folk.all.forEach((one, i) => one.reachFor(ride.seats[i].at.clone().add(V().setFromMatrixColumn(ride.seats[i].basis, 2).multiplyScalar(0.95)).setY(ride.seats[i].at.y + 0.62 * one.small)).over("reach", 1, { seconds: 0.7 }));
  await film.wait(1.7);
  sound.mood("dark", { loud: 0.2, open: 380, seconds: 2 });
  const said = say("crunch", { rest: 1.7 });
  await cue("crunch", "called");
  const name = labels.add(spot(0.5, film.isTall ? 0.2 : isLow() ? 0.2 : 0.17), small("crunchName", "crunchIs"));
  await cue("crunch", "shops", 0.5);
  labels.drop(name);
  // The baker has bread, and nobody has money.
  put(folk.baker, 11.35, 4.75, -0.5).lookAt(V(3, 1.6, 9));
  show.loaves = 5;
  light(V(10.4, 2.6, 8.6), 9, [1, 0.72, 0.42], 0.4);
  void eye.look("shop", 1.7);
  await film.wait(1.9);
  stalls.all.forEach((one, i) => void film.wait(i ? 0.9 + i * 0.3 : 0.35).then(async () => { await film.during(0.45, (k) => (one.shut = k * k)); voice.board(); }));
  await film.wait(1);
  const closed = labels.add(at(() => shop.at(0, 1.75, 1.1), 0, 0), text("closed"), "no");
  void film.during(1, (k) => (key.light = mix(9, 4, k)));
  await said;
  labels.drop(closed);
}

/** The central bank gives it a push. The organ gets its breath back and plays the tune of the whole series. */
async function pushed() {
  act = "push";
  const said_ = cut(() => {
    Object.assign(ride, { brake: 0, air: 0.16, firm: 0 });
    for (const one of ride.seats) one.goal = 0;
    show.askers = 0;
    show.lookers = 1;
    light(film.isTall ? V(1, 5, 13) : V(-6, 4, 10), 8, [0.6, 0.8, 0.95], 0);
    eye.look("central");
    folk.all.forEach((one) => one.over(null).reachFor(null).lookAt(central.door(V())));
  }, { out: 0.35, back: 0.7 });
  await said_;
  const said = say("push", { rest: 0.8 });
  await cue("push", "bank", 0.5);
  void ease(central, "on", 1, 0.7);
  voice.bell();
  const name = labels.add(at(() => near.copy(central.group.position).setY(central.group.position.y - 0.6), 0, 22), text("central"));
  await cue("push", "money", 0.5);
  sound.mood("lift", { loud: 0.3, open: 800, seconds: 2 });
  organ.own = 0.15;
  organ.loud = 0.72;
  void film.wait(0.4).then(() => organ.theme(0.56));
  void film.during(3.4, (k) => (organ.own = mix(0.15, 1, smooth(k))));
  Object.assign(flow, { from: central, lend: 9, push: 0.13, most: USUAL });
  let year = 2008;
  const fresh = labels.add(at(() => { const a = central.door(near); return near.set(mix(a.x, 0, 0.42), mix(a.y, 6.6, 0.42) + 4.7, mix(a.z, 0, 0.42)); }, film.isTall ? 30 : 0, isLow() ? 8 : -14), () => ({ b: words.of("newMoney"), small: String(year) }), "money");
  folk.all.forEach((one) => one.lookAt(null));
  await film.wait(1.5);
  flow.lend = 1;
  await cue("push", "two", 0.25);
  year = 2020;
  Object.assign(flow, { lend: 17, push: 0.09, most: BULBS });
  void film.wait(2.4).then(() => Object.assign(flow, { lend: 3, push: 0.1 }));
  await cue("push", "turns", 0.1);
  labels.drop(name, fresh);
  murmur.set({ loud: 0.03 }, 1.5);
  wind_.set({ loud: 0.03, frequency: 420 }, 2);
  void eye.look("wide", 0.95);
  void film.wait(1.6).then(() => { organ.own = undefined; organ.play(); organ.loud = 0.6; });
  await cue("push", "but", 0.15);
  // More lamps than ever, and one old note.
  labels.clear();
  stalls.all.forEach((one) => void film.during(0.5, (k) => (one.shut = 1 - smooth(k))));
  show.loaves = 5;
  light(V(10.6, 2.9, 8.4), 11, [1, 0.72, 0.42], 0.5);
  folk.baker.lookAt(V(9, 1.6, 9));
  void eye.look("counter", 1.5);
  await film.wait(0.5);
  const buys = labels.add(at(() => shop.at(0.5, 1.1, 0.95), film.isTall ? 0 : 0, film.isTall ? 90 : 74), () => ({ b: words.of("loaves")(Math.ceil(show.loaves - 0.3)), small: words.of("oneNote") }), "money");
  await cue("push", "less", 0.3);
  await film.wait(1); // long enough to count five of them
  for (let i = 0; i < 2; i++) {
    voice.lampOut(8);
    await ease(show, "loaves", 4 - i, 0.5);
    await film.wait(0.35);
  }
  await said;
  await film.wait(0.8);
  labels.drop(buys);
}

/** The other kind of money: it stands by itself. */
async function standing() {
  teller.ready("stone", "stepThree", "trust");
  await cut(() => {
    act = "stone";
    teller.noSteps();
    setHour("night");
    stone.group.visible = true;
    Object.assign(flow, { from: bank, lend: 0 });
    show.lookers = 1;
    central.on = 0;
    rise();
    stand(folk.nora, STONE.x - 1.62, STONE.z + 0.35, 1.35);
    stand(folk.ida, STONE.x - 3, STONE.z + 0.9, 1.2);
    stand(folk.yuki, STONE.x + 2.5, STONE.z + 0.7, -1.1);
    light(V(STONE.x - 2.6, STONE.y + 3.4, STONE.z + 4.4), 18, [1, 0.84, 0.6], 5);
    eye.look("stone");
  }, { out: 0.5, back: 1 });
  organ.loud = 0.16;
  murmur.set({ loud: 0.006 }, 1);
  sound.mood("night", { loud: 0.34, open: 560, seconds: 2 });
  wind_.set({ loud: 0.035, frequency: 420 }, 1);
  const said = say("stone", { rest: 0.7 });
  // Somebody knocks: it is full.
  folk.nora.pose("reach").reachFor(V(STONE.x - 0.86, STONE.y + 1.25, STONE.z + 0.3));
  await cue("stone", "gold", 0.5);
  await knocks(voice.full, 0.5);
  const gold = labels.add(at(V(STONE.x + 0.1, STONE.y + TALL - 0.1, STONE.z), 0, -34), text("gold"), "money");
  await cue("stone", "nobody", 0.1);
  folk.nora.reachFor(null).pose("stand");
  await cue("stone", "lends", 1);
  labels.drop(gold);
  // From behind the hill: down there the carousel loses its lamps, up here nothing happens.
  void eye.look("behind", 2.4);
  bank.shut = 1;
  organ.loud = 0.3;
  flow.repay = 11;
  ride.brake = 0.22;
  await said;
  await film.until(() => ride.money < 1, 3);
  flow.repay = 0;
  organ.isPlaying = false;
}
async function knocks(how, strong) {
  for (let i = 0; i < 3; i++) {
    how();
    stone.hit(-0.9, 1.6, strong);
    await film.wait(how === voice.hollow ? 0.42 : 0.3);
  }
}

/** Outside nothing changes. Inside it gets empty, and the coin gets red. */
async function hollowing() {
  await cut(() => {
    act = "stepThree";
    steps(3);
    rise();
    show.lookers = 0;
    ride.fill(0);
    ride.settle(0);
    ride.brake = 0;
    eye.look("cut");
    coin.mesh.visible = true;
    coin.silver.value = 0.97;
    coin.on.value = 0;
    coin.mesh.position.set(...(film.isTall ? [STONE.x - 0.35, STONE.y + 6, STONE.z + 0.6] : [STONE.x - 4.1, STONE.y + 2.9, STONE.z + 0.8]));
    coin.mesh.scale.setScalar(film.isTall ? 0.78 : 1.12);
    light(V(STONE.x - 3, STONE.y + 3.4, STONE.z + 7), 8, [0.7, 0.85, 0.95], 0);
  });
  const { open, hollow } = stone.uniforms;
  sound.mood("open", { loud: 0.3, open: 720, seconds: 2 });
  const said = say("stepThree", { rest: 0.5 });
  await film.wait(0.3);
  sound.note("bowl", 50, { loud: 0.2, wet: 0.9 });
  void film.during(1.6, (k) => (open.value = smooth(k)));
  await cue("stepThree", "more", 0.2);
  const inside = at(V(STONE.x + 0.15, STONE.y + 1.4, STONE.z), film.isTall ? 0 : 175, 0);
  let whole = labels.add(inside, text("whole"), "money");
  await cue("stepThree", "rome", 0.5);
  void film.during(0.8, (k) => (coin.on.value = smooth(k)));
  let share = [97, "under"];
  const c = coin.mesh.position;
  labels.add(at(V(c.x, c.y - coin.mesh.scale.y, c.z), film.isTall ? 0 : 0, film.isTall ? 34 : 46), () => ({ b: words.of("silver")(share[0]), small: words.of(share[1]) }), "copper");
  await cue("stepThree", "copper", 0.3);
  // What is taken out becomes more and more coins.
  let coined = 0;
  const strike = (until) => {
    while (coined < until && coined < 78) {
      const a = luck() * PI * 2;
      const side = luck() < 0.5 ? -1 : 1;
      const [x, z] = [STONE.x + side * (1.05 + luck() * 0.85), STONE.z + 0.9 + sin(a) * 0.5];
      coins.throw(coined++, V(STONE.x + (luck() - 0.5) * 0.5, STONE.y + 2 + luck() * 1.4, STONE.z + 0.15), V((x - STONE.x) * 1.15, 1.4 + luck(), (z - STONE.z) * 1.1), heightAt(x, z) + 0.02 + luck() * 0.12, coin.silver.value);
      if (coined % 2) voice.coin(0.8 + coin.silver.value * 0.25);
    }
  };
  const wear = (to, silver, seconds, many) => {
    const [h, s, n] = [hollow.value, coin.silver.value, coined];
    return film.during(seconds, (k) => { hollow.value = mix(h, to, smooth(k)); coin.silver.value = mix(s, silver, smooth(k)); strike(n + (many - n) * k); });
  };
  const until = (name) => { const t = words.of("stepThree"); return max(1.2, ((t.indexOf(words.of("cues").stepThree[name]) / t.length) * (times[words.language].stepThree - 0.6)) - (film.time - began)); };
  labels.drop(whole);
  void film.wait(1.3).then(() => (share = [50, "in215"]));
  await wear(0.52, 0.5, until("late") - 0.2, 34);
  void film.wait(0.9).then(() => { share = [5, "in268"]; whole = labels.add(inside, text("hollow"), "copper"); });
  sound.mood("dark", { loud: 0.46, open: 560, seconds: 2 });
  await wear(0.87, 0.05, 2, 78);
  await said;
  labels.drop(whole);
  // It closes again, and from outside it is the same stone.
  await film.during(1.1, (k) => (open.value = 1 - smooth(k)));
  await film.wait(0.3);
}

/** A knock, and it sounds hollow. Nobody wants to be the last to hold it. */
async function letting() {
  const PLACES = [["nora", -1.62, 0.35, 1.35], ["ida", -3.1, 1.3, 1.15], ["jonas", 2.35, 0.7, -1.25], ["yuki", 3.3, 1.7, -1.05], ["elif", -4.3, 0.2, 1.4], ["amara", 1.5, 2.6, -2.5]];
  const crowd = PLACES.map(([name]) => folk[name]);
  await cut(() => {
    act = "trust";
    coin.mesh.visible = false;
    crowd.forEach((one, i) => { const [, x, z, turn] = PLACES[i]; stand(one, STONE.x + x, STONE.z + z, turn); if (i) one.pose("reach", 0.8, { seconds: 0.01 }); });
    crowd.forEach((one) => { for (let i = 0; i < 10; i++) one.update(0.1); });
    light(V(STONE.x - 3, STONE.y + 3.6, STONE.z + 7), 13, [0.75, 0.85, 0.95], 0);
    eye.look("trust");
  }, { out: 0.35, back: 0.6 });
  /** Everybody has one of the coins in the hand. */
  let isHeld = true;
  const palm = V();
  void film.until(() => {
    if (isHeld) crowd.forEach((one, i) => i && coins.lay(80 + i, one.hand(one.rig?.giving > 0 ? "left" : "right", palm).setY(palm.y + 0.05), 0.05));
    return !isHeld;
  });
  folk.nora.pose("reach").reachFor(V(STONE.x - 0.86, STONE.y + 1.25, STONE.z + 0.3));
  await film.wait(1);
  await knocks(voice.hollow, 1);
  crowd.forEach((one, i) => i && one.lookAt(V(STONE.x, STONE.y + 1.6, STONE.z)));
  const hollow = labels.add(at(V(STONE.x + 0.1, STONE.y + 3.9, STONE.z), film.isTall ? 72 : 128, 0), text("hollow"), "copper");
  await film.wait(0.8);
  sound.mood("tense", { loud: 0.26, open: 520, seconds: 2 });
  const said = say("trust", { rest: 0 });
  crowd.forEach((one, i) => i && one.lookAt(coins.all[80 + i].at));
  folk.nora.reachFor(null).pose("stand");
  await cue("trust", "rid", 0.9);
  labels.drop(hollow);
  isHeld = false;
  crowd.forEach((one, i) => {
    if (!i) return;
    void film.wait(i * 0.16).then(() => {
      const from = coins.all[80 + i].at;
      const x = from.x + (STONE.x - from.x) * 0.25;
      coins.throw(80 + i, from.clone(), V((x - from.x) * 1.6, 1.3, 0.5), heightAt(x, from.z + 0.35) + 0.03, 0.05);
      voice.coin(0.8);
      one.pose("stand", 1, { seconds: 0.35 });
    });
  });
  void film.during(2, (k) => (stone.uniforms.crack.value = 0.35 * smooth(k)));
  voice.crack(0.35);
  await film.wait(0.7);
  // They step back.
  crowd.forEach((one, i) => { const [, x, z] = PLACES[i]; const { position, rotation } = one.group; const [a, b, turn] = [position.x, position.z, rotation.y]; const far = 1.35 + (i ? 0 : 0.7); const d = hypot(x, z); one.lookAt(V(STONE.x, STONE.y + 2.4, STONE.z)); void film.during(1.6, (k) => { position.x = a + (x / d) * far * smooth(k); position.z = b + (z / d) * far * smooth(k); position.y = heightAt(position.x, position.z); rotation.y = turn; one.speed = k < 1 ? 0.9 : undefined; one.pose(k < 0.96 ? "walk" : "stand", 1, { seconds: 0.3 }); }); });
  await cue("trust", "worth", 0.1);
  voice.crack(0.6);
  eye.shake(0.4);
  void film.during(1.2, (k) => (stone.uniforms.crack.value = mix(0.35, 1, k)));
  await said;
  voice.crack(1);
  voice.rumble();
  eye.shake(1);
  sound.mood("dark", { loud: 0.32, open: 460, seconds: 1 });
  stone.fall();
  await film.wait(3.1);
}

/** Small and quiet: a stone that many hands keep checking. */
async function small21() {
  const ringOf = [folk.elif, folk.all[3], folk.amara, folk.all[5], folk.jonas, folk.all[9], folk.yuki, folk.all[11], folk.nora];
  const top = V(MEADOW.x, heightAt(MEADOW.x, MEADOW.z) + 1.36, MEADOW.z);
  const touchAt = (a) => V(MEADOW.x + sin(a) * 0.48, top.y - 0.5, MEADOW.z + cos(a) * 0.46);
  const angles = ringOf.map((_, i) => 0.95 + (i / (ringOf.length - 1)) * (PI * 2 - 1.9));
  teller.ready("bitcoin", "honest", "take", "next");
  await cut(() => {
    act = "bitcoin";
    teller.noSteps();
    rise();
    coins.clear();
    show.checkers = show.far = 1;
    ringOf.forEach((one, i) => { const a = angles[i]; stand(one, MEADOW.x + sin(a) * RING * 0.62, MEADOW.z + cos(a) * RING * 0.62, a + PI); });
    light(V(MEADOW.x + 1.4, top.y + 1.5, MEADOW.z + 2.6), 7, [1, 0.72, 0.42], 1.1);
    eye.look("ring");
  }, { out: 0.7, back: 0.9 });
  sound.mood("hope", { loud: 0.34, open: 760, seconds: 2.5 });
  wind_.set({ loud: 0.025, frequency: 420 }, 2);
  // One hand after the other, round and round
  let turn = 0;
  let isChecking = true;
  void (async () => {
    while (isChecking) {
      const i = (turn * 4) % ringOf.length;
      const one = ringOf[i];
      const place = touchAt(angles[i]);
      one.reachFor(place).pose("reach", 1, { seconds: 0.45 });
      await film.wait(0.42);
      if (!isChecking) break;
      pebble.touch(place, 0.9);
      voice.touch(i);
      await film.wait(0.16);
      one.reachFor(null).pose("stand", 1, { seconds: 0.6 });
      turn++;
    }
  })();
  const said = say("bitcoin", { rest: 0.7 });
  await cue("bitcoin", "rule", 0.3);
  const rule = labels.add(at(top, 0, film.isTall ? -130 : isLow() ? -120 : -118), small("million", "never"), "money big");
  await cue("bitcoin", "law", 0.2);
  void eye.look("many", 3);
  await cue("bitcoin", "holds", 0);
  labels.drop(rule);
  const lamp = checkers.lamps.reduce((best, one) => { const p = eye.on(one); return abs(p.x - film.W * 0.72) < abs(eye.on(best).x - film.W * 0.72) ? one : best; });
  const checks = labels.add(at(lamp, 0, -64), text("checks"));
  await cue("bitcoin", "refuse", 0.9);
  // One more is laid on top, and nobody lets it count.
  labels.drop(checks);
  void eye.look("ring", 1.6);
  isChecking = false;
  extra.mesh.visible = true;
  ringOf.forEach((one) => one.reachFor(null).lookAt(extra.mesh).pose("stand"));
  await film.during(0.55, (k) => extra.mesh.position.set(top.x, top.y + 0.1 + 1.6 * (1 - k * k), top.z));
  voice.full();
  let word = "oneMore";
  const more = labels.add(at(() => extra.mesh.position, 0, -78), () => ({ b: words.of(word) }), "no");
  await film.wait(0.7);
  word = "refused";
  voice.refuse();
  for (let i = 0; i < 8; i++) pebble.touch(touchAt(angles[i]), 0.8);
  void film.during(0.9, (k) => (show.lanterns = 1 + 0.9 * sin(k * PI)));
  const down = V(top.x + 0.95, heightAt(top.x + 0.95, top.z + 1.1) - 0.02, top.z + 1.1);
  await film.during(0.75, (k) => { extra.mesh.position.set(mix(top.x, down.x, k), mix(top.y + 0.1, down.y, k ** 2.2), mix(top.z, down.z, k)); extra.mesh.rotation.set(k * 5, 0, -k * 4); });
  voice.lump(0.3);
  await said;
  labels.drop(more);
}

/** What the rule costs. */
async function price() {
  act = "honest";
  const top = V(MEADOW.x, heightAt(MEADOW.x, MEADOW.z) + 0.95, MEADOW.z);
  await cut(() => {
    rise();
    extra.mesh.visible = false;
    stand(folk.ida, MEADOW.x + 1.15, MEADOW.z + 0.75, -2.15 + PI * 0.13);
    stand(folk.children[1], MEADOW.x + 1.75, MEADOW.z + 0.55, -2);
    stand(folk.all[3], MEADOW.x - 1.75, MEADOW.z - 0.7, 1.1);
    stand(folk.jonas, MEADOW.x - 1.35, MEADOW.z - 1.5, 0.75);
    light(V(MEADOW.x + 2.2, top.y + 1.6, MEADOW.z + 3), 12, [0.66, 0.82, 0.95], 0);
    eye.look("alone");
  }, { out: 0.45, back: 0.8 });
  sound.mood("alone", { loud: 0.3, open: 420, seconds: 2 });
  wind_.set({ loud: 0.07, frequency: 360 }, 1.5);
  void ease(show, "lanterns", 0.35, 3);
  const said = say("honest", { rest: 1.2 });
  await film.wait(0.9);
  // She holds out her hand to the stone, and the stone gives nothing.
  folk.ida.lookAt(top).reachFor(V(MEADOW.x + 0.35, top.y + 0.12, MEADOW.z + 0.2)).pose("reach", 1, { seconds: 1.1 });
  voice.hands();
  await cue("honest", "rescue", 0.1);
  labels.add(at(top, film.isTall ? 0 : -20, film.isTall ? -190 : -165), text("noHelp"), "no");
  folk.jonas.lookAt(folk.ida);
  folk.all[3].lookAt(folk.ida);
  await said;
}

/** Both pictures side by side, at first light. */
async function takeHome() {
  await cut(() => {
    act = "take";
    setHour("dawn");
    // They are seen from behind the hill, and there the day comes up.
    setGlow(-0.98, 0.1, -0.75, -0.7);
    rise();
    show.checkers = show.far = show.lookers = 0;
    show.lanterns = 1;
    ride.settle(0, 0.9);
    for (const [i, one] of ride.seats.entries()) (one.goal = one.twist = i % 4 === 1 ? 5 : (one.luck - 0.5) * 2), (one.spin = 0.4 * (one.luck - 0.5));
    ride.fill(3);
    bank.shut = 1;
    ride.air = 0.05;
    for (const seat_ of ride.seats) seat_.was.x -= 0.0016;
    stalls.all.forEach((one) => Object.assign(one, { shut: 1 }));
    light(V(STONE.x + 5, STONE.y + 3.6, STONE.z + 5), 16, [1, 0.78, 0.58], 0);
    eye.look("take");
  }, { out: 0.8, back: 1.6 });
  sound.mood("warm", { loud: 0.4, open: 820, seconds: 3 });
  wind_.set({ loud: 0.03, frequency: 420 }, 2);
  const said = say("take", { rest: 1.3 });
  await film.wait(0.9);
  const little = labels.add(at(V(0, 10.9, 0), film.isTall ? -10 : 0, film.isTall ? -8 : -20), small("tooLittle", "ofDebt"), "money end");
  await cue("take", "stone", 0.1);
  const much = labels.add(at(V(STONE.x, STONE.y + 2.5, STONE.z), 0, film.isTall ? -44 : -52), small("tooMuch", "thatKeeps"), "copper end");
  await said;
  await film.wait(0.5);
  labels.drop(little, much);
}

/** Somebody is hungry and has to wait. */
async function waiting() {
  await cut(() => {
    act = "next";
    setGlow();
    shop.shut = 0;
    show.loaves = 5;
    stand(folk.ida, 10.35, 7.55, 2.85);
    folk.ida.lookAt(folk.baker);
    put(folk.baker, 11.35, 4.75, -0.35).lookAt(folk.ida);
    light(V(9.6, 2.8, 8.9), 9, [1, 0.72, 0.42], 0.6);
    eye.look("next");
  });
  const said = say("next", { rest: 1.4 });
  await film.wait(1.2);
  const wait = labels.add(at(() => folk.ida.head(near), film.isTall ? 0 : -20, -64), text("minutes"), "money");
  folk.baker.pose("stand").over("reach", 0.8);
  await said;
  labels.drop(wait);
  await words.end({ from: () => eye.on(shop.lamp(near), min(film.W, film.H) * 0.08) });
  act = "over";
}

document.fonts?.load?.("400 24px Fraunces").catch(() => {});
await film.start(renderer);
globalThis.film = Object.assign(film, {
  /** For the tour: runs until something is so. */
  async to(test, most = 240) {
    film.isBlind = true;
    let isFound = false;
    for (let t = 0; t < most && !(isFound = Boolean(test())); t += 0.05) await film.run(0.05, 0.05);
    film.isBlind = false;
    return isFound;
  },
  words, ride, bank, central, stalls, stone, coin, coins, money, flow, show, folk, eye, lens, labels, setHour, key, world, organ,
});
Object.defineProperties(film, { act: { get: () => act }, line: { get: () => document.getElementById("together-line").classList.contains("shown") ? document.getElementById("together-line").textContent : "" }, isTouched: { get: () => isTouched } });
await america();
await dark();
await loans();
await flying();
await falling();
await silence();
await pushed();
await standing();
await hollowing();
await letting();
await small21();
await price();
await takeHome();
await waiting();
