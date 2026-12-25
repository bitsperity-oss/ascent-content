// The Stone at the Bottom of the Sea: a stone that nobody can reach, a village that remembers it, and a village as large as the world.
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { sound } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { createWords } from "../../shared/together/words.js";
import { HOME, NODES, createHigh } from "./film/high.js";
import { lines } from "./film/lines.js";
import { LIE } from "./film/memory.js";
import { music } from "./film/music.js";
import { STONE, age, createDust, createReef, ground, wheel, STONE_LOOK } from "./film/reef.js";
import { createShore } from "./film/shore.js";
import { createRain, createShip, createSpray } from "./film/spray.js";
import * as stage from "./film/stage.js";
import { createQuarry, createVoyage } from "./film/voyage.js";
import { createWhale } from "./film/whale.js";

const { camera, world, lens, onPage, seaAt, setSun, shadeAround } = stage;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const between = (a, b) => a + (b - a) * Math.random();

// ---------------------------------------------------------------- the stage

const film = createFilm({
  step,
  draw: stage.draw,
  highest: stage.isSmall ? 1.5 : 2,
  lowest: 0.5,
  resize(size) {
    stage.resize(size);
    const pixel = (size.H * size.ratio) / 2;
    for (const one of [bubbles, sand, drops]) one.pixel.value = pixel * 1.7;
    dust.material.uniforms.pixel.value = shore.smoke.pixel.value = pixel * 1.7;
    high.houses.pixel.value = pixel * (size.W < size.H ? 0.95 : 1.9);
    stoneFrame();
  },
});
const isTall = film.isTall;
// Who jumps to another act leaves everything behind that still waits in the old one.
let era = 0;
for (const name of ["during", "until"]) {
  const own = film[name];
  film[name] = (first, second) => {
    const mine = era;
    const isAlive = () => mine === era;
    const wait = name === "during" ? own(first, second && ((k, t) => isAlive() && second(k, t))) : own(() => isAlive() && first(), second);
    return new Promise((done) => void wait.then((value) => isAlive() && done(value)));
  };
}
const reef = createReef();
const dust = createDust();
const shore = createShore(film);
const quarry = createQuarry();
const voyage = createVoyage();
const ship = createShip();
const whale = createWhale();
const high = createHigh();
const bubbles = createSpray("bubble", stage.isSmall ? 260 : 460);
const sand = createSpray("sand", 160);
const drops = createSpray("drop", 260);
const rain = createRain();
stage.unshaded.push(whale.mesh, reef.under, dust, rain.mesh, shore.pictures.mesh, shore.smoke.mesh);
const tell = reef.stone.material.uniforms.tell;

// Later stones, which came by ship
const later = [];
{
  const g = wheel(0.35);
  const spots = isTall ? [[-2.9, 1.06], [2.7, 1.1], [-4.6, 0.9], [4.5, 1.0]] : [[-7.6, 1.06], [-10.6, 0.95], [5.9, 1.12], [8.9, 1.0], [-4.9, 0.85]];
  for (const [x, size] of spots) {
    const mesh = new THREE.Mesh(g, stage.matter({ uniforms: { shake: { value: 0 } }, fragment: `${STONE_LOOK} c *= vec3(.80, .74, .64) * (.82 + .3 * big);` }));
    const z = -11.4 - Math.random() * 0.8;
    Object.assign(mesh.userData, { x, z, size: size * 1.12, from: isTall ? 9 : 16, in: 0, knock: 0 });
    mesh.visible = false;
    mesh.frustumCulled = false;
    stage.scene.add(mesh);
    later.push(mesh);
  }
}

/** What there is to see: one of the places, everything else is put away. */
function show(name) {
  const isLagoon = name === "lagoon" || name === "village";
  reef.land.visible = isLagoon;
  reef.under.visible = isLagoon;
  shore.group.visible = name === "village";
  quarry.group.visible = name === "quarry";
  voyage.group.visible = name === "voyage" || name === "village";
  voyage.isAtHome = name === "village";
  for (const one of [voyage.raft, voyage.line]) one.visible = name === "voyage";
  reef.stone.visible = name !== "quarry";
  rain.mesh.visible = name === "voyage";
  whale.mesh.visible = false;
  if (name === "quarry") world.stoneAt.value.set(0, -99, 0);
  high.show(name === "high");
  dust.visible = isLagoon || name === "voyage";
  world.shadeOn.value = name === "high" || (name === "lagoon" && stage.isSmall) ? 0 : 1;
  for (const one of [bubbles, sand, drops]) one.clear();
  world.still.value = 0;
  world.ring.value.y = 0;
  camera.far = name === "high" ? 4000 : 900;
}

// Where the stone rests on the sea floor
const REST = { x: 0, y: ground(0, 0) + STONE.R * 0.70, z: 0, turn: 0, tilt: -0.35, roll: 0.4 };
const rest = () => reef.lay(REST.x, REST.y, REST.z, REST.turn, REST.tilt, REST.roll);

// ---------------------------------------------------------------- the eye

const eye = { at: V(0, 0, 5), to: V(0, 0, 0), fov: 50, shot: undefined, since: 0, k: 1, seconds: 1, from: { at: V(), to: V(), fov: 50 }, shake: 0 };
const now = { at: V(), to: V(), fov: 50 };
/** Cuts to a shot, or goes over to it in so many seconds. A shot is a function (seconds, out). */
function look(shot, seconds = 0, ease = smoother) {
  eye.from.at.copy(eye.at);
  eye.from.to.copy(eye.to);
  eye.from.fov = eye.fov;
  Object.assign(eye, { shot, since: 0, seconds, k: seconds ? 0 : 1, ease });
  if (!seconds) aim(0);
}
function aim(dt) {
  if (!eye.shot) return;
  eye.since += dt;
  if (eye.k < 1) eye.k = Math.min(1, eye.k + dt / eye.seconds);
  eye.shot(eye.since, now);
  const e = eye.ease ? eye.ease(eye.k) : 1;
  eye.at.lerpVectors(eye.from.at, now.at, e);
  eye.to.lerpVectors(eye.from.to, now.to, e);
  eye.fov = mix(eye.from.fov, now.fov, e);
  if (eye.k >= 1) eye.at.copy(now.at), eye.to.copy(now.to), (eye.fov = now.fov);
  camera.position.copy(eye.at);
  camera.fov = eye.fov;
  camera.lookAt(eye.to);
  if (!isCalm) {
    const t = film.time;
    camera.rotation.x += 0.0035 * Math.sin(t * 0.63) + eye.shake * 0.022 * Math.sin(t * 17);
    camera.rotation.y += 0.0035 * Math.sin(t * 0.47 + 2) + eye.shake * 0.018 * Math.sin(t * 13.3 + 1);
    camera.rotation.z += eye.shake * 0.02 * Math.sin(t * 9.1);
  }
  eye.shake *= Math.exp(-dt * 3.4);
  camera.updateMatrixWorld();
}
const tall = (wide, narrow) => (film.isTall ? narrow : wide);

const shots = {
  /** On the sand under the stone, with the sun right in its hole. */
  hole(t, out) {
    const s = world.sunUnder.value;
    const far = 1.18;
    out.at.set(REST.x - s.x * far, REST.y - s.y * far, REST.z - s.z * far);
    out.to.set(REST.x, REST.y, REST.z);
    // The hole stands where the star stands: a little over the middle
    out.to.y -= 0.105;
    out.fov = tall(66, 78);
  },
  hero(t, out) {
    const a = isCalm ? 0 : Math.sin(t * 0.09) * 0.55;
    out.at.set(tall(1.75, 0.9) + a, -3.6 + 0.02 * t, tall(-4.7, -6.1));
    out.at.y = Math.max(out.at.y, ground(out.at.x, out.at.z) + 0.3);
    out.to.set(tall(-0.25, 0), tall(-1.75, -1.7), 0);
    out.fov = tall(62, 74);
  },
  quarry(t, out) {
    const h = quarry.block.position;
    const s = world.sun.value;
    const k = smoother(eye.done ?? 0);
    const far = tall(5.7, 5.9);
    out.at.set(mix(-1.5 + 0.05 * t, h.x - s.x * far, k), mix(7.7, h.y - s.y * far, k), mix(tall(4.6, 5.0), h.z - s.z * far, k));
    out.to.set(mix(0.25, h.x, k), mix(tall(8.2, 8.0), h.y + tall(0.3, 0.5), k), h.z);
    out.fov = tall(52, 74);
  },
  sail(t, out) {
    if (film.isTall) {
      // A narrow page looks along the rope, over the stone to the boat
      out.at.set(3.4 - 0.12 * t, 3.5 + 0.1 * t, voyage.way - 21.5 + 0.2 * t);
      out.to.set(0.2, 1.5, voyage.way - 6);
      out.fov = 60;
      return;
    }
    out.at.set(tall(9.5, 13) - 0.18 * t, 2.1 + 0.12 * t, voyage.way + 2.5 - 0.5 * t);
    out.to.set(0, 1.5, voyage.way - tall(5, 6.2));
    out.fov = tall(46, 66);
  },
  swell(t, out) {
    out.at.set(tall(-10, -13) + 0.3 * t, 1.6 + Math.max(0, seaAt(-10, voyage.way - 14) + 0.8), voyage.way - 17);
    out.to.set(0, 1.3, voyage.way - 6);
    out.fov = tall(38, 60);
  },
  rope(t, out) {
    voyage.canoe.localToWorld(out.at.set(tall(-0.85, -0.6), 1.62, -3.15));
    out.at.y = Math.max(out.at.y, seaAt(out.at.x, out.at.z) + 1.0, seaAt(out.at.x, out.at.z - 2.5) + 0.9);
    out.to.copy(voyage.raft.position).lerp(out.at, 0.2);
    out.to.y += tall(0.0, -0.35);
    out.to.x += tall(0.55, 0.1);
    out.fov = tall(58, 74);
  },
  split(t, out) {
    out.at.set(tall(0.35, 0), world.sea.value + 0.0035, tall(7.4, 7.6));
    out.to.set(0, tall(-0.76, -0.72), 0);
    out.fov = tall(48, 63);
  },
  /** Over the water, near enough to see who remembers what. */
  crowd(t, out) {
    out.at.set(tall(0.8, 0) + 0.5 * Math.sin(t * 0.13), 2.6 + 0.1 * Math.sin(t * 0.2), tall(1.2, 0.6));
    out.to.set(0, tall(2.75, 3.3), -18);
    out.fov = tall(43, 62);
  },
  dip(t, out) {
    out.at.set(tall(2.3, 1.2), -1.7, tall(4.9, 5.8));
    out.to.set(-0.1, tall(-2.25, -2.3), 0);
    out.fov = tall(58, 70);
  },
  rise(t, out) {
    const k = t / 6;
    const e = k * k * (1 + k);
    out.at.set(0.3 * (1 - k), 0.0035 + e * 34, 7.4 + 13 * e);
    out.to.set(0, -0.76 + e * 2.4, -6 * smooth(k));
    out.fov = mix(tall(48, 63), tall(56, 70), smooth(k));
  },
  world(t, out) {
    const k = smoother(clamp(t / 17));
    out.at.set(mix(HOME.x + 3.2, 0, k), mix(2.6, tall(84, 98), k ** 1.5), mix(HOME.z + 9.5, tall(98, 100), k ** 1.3));
    out.to.set(mix(HOME.x - 1.4, 0, k), 0, mix(HOME.z - 2, tall(-14, -8), k));
    const turn = eye.turn ?? 0;
    const [x, z] = [out.at.x - out.to.x, out.at.z - out.to.z];
    out.at.x = out.to.x + x * Math.cos(turn) + z * Math.sin(turn);
    out.at.z = out.to.z - x * Math.sin(turn) + z * Math.cos(turn);
    out.fov = tall(50, 66);
  },
  dive(t, out) {
    const k = clamp(t / 2.4);
    const e = k ** 3;
    out.at.set(0, mix(tall(84, 98), 0.4, 1 - (1 - e) ** 1.4), mix(tall(98, 100), 0.2, 1 - (1 - k) ** 2.2));
    out.to.set(0, 0, mix(tall(-14, -8), 0, smooth(k * 1.5)));
    out.fov = tall(50, 66);
  },
};
const sky = V();
/** Where the sun stands on the page, through the hole. */
function inHole() {
  const { x, y } = onPage(sky.x, sky.y, sky.z);
  return { x, y, size: Math.min(innerWidth, innerHeight) * 0.12 };
}
function stoneFrame() {
  sky.set(REST.x, REST.y, REST.z);
}

// ---------------------------------------------------------------- the hand

const hands = document.querySelector("#hands");
const button = Object.assign(document.createElement("button"), { type: "button", id: "hand", hidden: true });
const hint = Object.assign(document.createElement("div"), { id: "hint" });
hint.setAttribute("aria-hidden", "true");
hands.append(hint, button);
/** What a touch means at the moment: { name, at() a place on the page, touch(x, y), slide(x, y), press(), move(dx, dy) }. */
let act;
const handle = (next) => {
  act = next;
  button.hidden = !next;
  if (next) button.setAttribute("aria-label", words.of(next.name));
};
let isDown = false;
let last = { x: 0, y: 0 };
addEventListener("pointerdown", (event) => {
  if (event.target.closest?.("button:not(#hand), dialog")) return;
  isDown = true;
  last = { x: event.clientX, y: event.clientY };
  act?.touch?.(event.clientX, event.clientY);
});
addEventListener("pointermove", (event) => {
  if (!isDown) return;
  act?.slide?.(event.clientX, event.clientY, event.clientX - last.x, event.clientY - last.y);
  last = { x: event.clientX, y: event.clientY };
});
for (const kind of ["pointerup", "pointercancel"]) addEventListener(kind, () => (isDown = false));
button.addEventListener("click", (event) => event.detail === 0 && press());
const press = () => {
  if (!act) return;
  const { x, y } = act.at();
  if (act.press) act.press();
  else act.touch(x, y);
};
addEventListener("keydown", (event) => {
  if (document.querySelector("dialog[open]")) return;
  const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
  if (way && act?.move) {
    act.move(...way);
    event.preventDefault();
  } else if ((event.key === " " || event.key === "Enter") && !event.repeat && (document.activeElement === document.body || document.activeElement === button)) {
    press();
    event.preventDefault();
  }
});
function pointOut() {
  const spot = act?.at?.();
  if (!spot) return void (hint.style.opacity = 0);
  const size = spot.size ?? 74;
  hint.style.transform = button.style.transform = `translate(${spot.x}px, ${spot.y}px)`;
  hint.style.setProperty("--size", `${size}px`);
  hint.style.opacity = film.idle > (act.patience ?? 2.6) && !act.isQuiet ? 1 : 0;
}

// ---------------------------------------------------------------- the clock

const places = shore.places;
let isSinking = false;
const spin = { a: 0, b: 0, c: 0, wa: 0.25, wb: 0.9, wc: 0.3 };
let storm = 0;
let hour = 1;
let light = 1;
const state = { act: "start", isOver: false, blows: 0, strands: 0, given: 0, lies: 0, mostLies: 0, hasTipped: false, rounds: 0, reached: 0, steps: 0 };

function step(dt, time) {
  world.time.value = time;
  world.waves.value = time * (isCalm ? 0.6 : 1);
  if (voyage.group.visible) {
    if (voyage.isAtHome) {
      voyage.canoe.position.set(isTall ? 5.2 : 10.8, 0.42, -11.6);
      voyage.canoe.rotation.set(-0.1, -0.5, 0.05, "YXZ");
    } else {
      voyage.update(dt, time);
      if (!isSinking) {
        const s = voyage.stone;
        const slip = state.slip ?? 0;
        const v = voyage.raft.localToWorld(V(slip * slip * 3.4, 0.62 - Math.max(0, slip - 0.55) * 2.4, 0));
        reef.lay(slip ? v.x : s.x, slip ? v.y : s.y, slip ? v.z : s.z, voyage.raft.rotation.y, Math.PI / 2 + voyage.raft.rotation.x, voyage.raft.rotation.z);
      }
    }
  }
  state.step?.(dt, time);
  aim(dt);
  reef.update(time, dt);
  shore.update(dt, time);
  quarry.update(dt, time);
  for (const one of [bubbles, sand, drops]) one.update(dt, time);
  high.houses.now.value += dt;
  world.ring.value.x += dt * 7;
  world.ring.value.y *= Math.exp(-dt * 0.9);
  tell.value *= Math.exp(-dt * 1.1);
  lens.light.value = follow(lens.light.value, light, dt, 1.6);
  later.forEach((mesh) => {
    const u = mesh.userData;
    if (!mesh.visible) return;
    u.in = Math.min(1, u.in + dt / 1.5);
    u.knock *= Math.exp(-dt * 5);
    const e = outCubic(u.in);
    const x = mix(u.from, u.x, e);
    mesh.scale.setScalar(u.size);
    mesh.position.set(x, ground(x, u.z) + STONE.R * u.size * 0.93, u.z);
    mesh.rotation.set(-0.22 * smooth(u.in * 3 - 2) + 0.05 * u.knock * Math.sin(time * 40), 0.15 * Math.sin(u.x), -(x - u.x) / (STONE.R * u.size), "YXZ");
  });
  const show = Math.sin(time * 0.6) * 0.015;
  ship.position.y = show - 0.1;
  ship.rotation.z = show;
  const spoken = document.querySelector("#together-line");
  const isSaid = spoken?.classList.contains("shown") && !["high", "middle"].includes(spoken.dataset.at);
  lens.deep.value = follow(lens.deep.value, isSaid ? DEEP[state.act] ?? 0.7 : 0, dt, isSaid ? 2.6 : 1.8);
  pointOut();
}
/** How far the picture sinks into the depth behind a spoken line, act by act: bright water needs more of it than a night. */
const DEEP = { lying: 0.8, quarry: 0.7, rope: 0.35, tell: 1, village: 1, pay: 1, lie: 1, ships: 1, rise: 1, world: 0.65 };

/** A blow on the stone that runs through everything. */
function ring(at, loud = 1) {
  world.ringAt.value.copy(at);
  world.ring.value.set(0, isCalm ? loud * 0.5 : loud);
}
const veil = (from, to, seconds) => film.during(seconds, (k) => (lens.white.value = mix(from, to, smooth(k))));
const fade = (from, to, seconds) => film.during(seconds, (k) => (lens.dark.value = mix(from, to, smooth(k))));

// ---------------------------------------------------------------- the film

async function lying() {
  state.act = "lying";
  show("lagoon");
  world.sea.value = 0;
  world.swell.value = 0;
  world.storm.value = 0;
  world.chop.value = 1;
  world.shafts.value = 1.25;
  stage.bloom.strength = 0.32;
  age.value = 1;
  setSun(24, 6);
  shadeAround(0, -3, 0, 13);
  rest();
  light = lens.light.value = 1.12;
  look(shots.hole);
}
async function hook() {
  await lying();
  music.under(0.7);
  sound.mood("open", { loud: 0.4, open: 520 });
  await opening(film, { to: inHole, seconds: 1.8 });
  let touches = 0;
  const touch = () => {
    touches++;
    music.stone(0.55, touches % 2 ? 38 : 33);
    ring(world.stoneAt.value, 1);
    tell.value = 1.3;
    reef.fish.fear = 1;
    eye.shake = 0.5;
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * 6.283;
      sand.add(Math.cos(a) * between(0.5, 1.7), ground(0, 0) + 0.05, Math.sin(a) * 0.5, Math.cos(a) * 0.5, between(0.1, 0.5), Math.sin(a) * 0.5, between(0.1, 0.3), between(1.6, 3), 0.18, 0.22);
    }
    for (let i = 0; i < 14; i++) bubbles.add(between(-1.2, 1.2), REST.y + between(-0.6, 1.3), between(-0.3, 0.3), 0, 0.3, 0, between(0.012, 0.04), 4, 0.9);
  };
  handle({ name: "doTouch", at: () => ({ ...onPage(REST.x, REST.y + 0.75, REST.z), size: 110 }), touch, patience: 1.2 });
  await film.wait(0.9);
  look(shots.hero, 5.2);
  await film.wait(2.4);
  const said = words.say("rich", { seconds: 3.6 });
  await film.until(() => touches > 0, 7.5);
  if (!touches) touch();
  await said;
  await film.wait(0.5);
  await words.say("seen", { seconds: 3.4 });
  handle();
  await film.wait(0.4);
  // Into the sun, and out of it somewhere else
  look((t, out) => {
    shots.hero(0, out);
    const s = world.sunUnder.value;
    out.to.copy(out.at).addScaledVector(s, 5);
    out.at.addScaledVector(s, 0.4 * t);
    out.fov = tall(58, 70);
  }, 1.9);
  sound.air({ from: 300, to: 3000, seconds: 1.6, loud: 0.12, attack: 0.9, wet: 0.8 });
  await film.wait(0.7);
  await veil(0, 1, 0.9);
}

const BLOWS = 7;
async function cutting() {
  state.act = "quarry";
  state.blows = 0;
  show("quarry");
  world.sea.value = 0;
  world.chop.value = 1;
  stage.bloom.strength = 0.22;
  quarry.reset();
  setSun(13, 188);
  shadeAround(0, 7.4, -1, 8);
  light = lens.light.value = 0.88;
  eye.done = 0;
  look(shots.quarry);
  music.shore(0.8);
  sound.mood("warm", { loud: 0.34, open: 620 });
  const strike = () => {
    if (state.blows >= BLOWS) return;
    state.blows++;
    const isLast = state.blows === BLOWS;
    quarry.blow(state.blows / BLOWS, isLast);
    music.chisel(state.blows - 1, isLast);
    eye.shake = isLast ? 1 : 0.4;
    if (isLast) tell.value = 0;
  };
  handle({ name: "doCut", touch: strike, at: () => ({ ...onPage(quarry.block.position.x + 0.5, quarry.block.position.y + 0.5, quarry.block.position.z + 0.4), size: 120 }), patience: 1.6 });
  void veil(1, 0, 1.1);
  void film.wait(0.8).then(() => words.say("cut", { seconds: 5.2 }));
  state.step = (dt) => (eye.done = follow(eye.done, state.blows / BLOWS, dt, 0.9));
  await film.wait(1.2);
  while (state.blows < BLOWS) {
    const before = state.blows;
    await film.until(() => state.blows > before, before ? (film.idle > 5 ? 0.62 : 2.4) : 4.2);
    if (state.blows === before) strike();
    await film.wait(0.18);
  }
  handle();
  sound.mood("home", { loud: 0.5, open: 1100, seconds: 1.2 });
  await film.wait(isCalm ? 1.2 : 2.9);
  state.step = undefined;
  await veil(0, 1, 0.8);
}

async function sailing() {
  state.act = "sail";
  state.slip = 0;
  isSinking = false;
  show("voyage");
  age.value = 0;
  world.sea.value = 0;
  world.shafts.value = 0.8;
  world.take.value.set(0.13, 0.04, 0.022);
  world.give.value.set(0.0003, 0.0044, 0.0074);
  setSun(36, 62);
  stage.bloom.strength = 0.26;
  storm = 0;
  light = lens.light.value = 1.05;
  Object.assign(voyage, { way: 0, isCut: false, pull: 0, fear: 0, knife: 0, speed: 2.6 });
  voyage.rope.cut.value = voyage.rope.snap.value = voyage.rope.hum.value = 0;
  voyage.rope.sag.value = 0.45;
  wet.foamOn.value = 0.14;
  let wanted = 0;
  state.step = (dt) => {
    storm = follow(storm, wanted, dt, 0.62);
    world.storm.value = storm;
    world.swell.value = mix(0.34, 1.45, storm);
    world.chop.value = mix(1.1, 1.75, storm);
    rain.much.value = smooth(storm * 1.6 - 0.5);
    voyage.fear = smooth(storm * 1.4 - 0.3);
    if (!voyage.isCut) {
      voyage.pull = mix(0, 1, smooth(storm * 1.3 - 0.3)) * (0.85 + 0.15 * Math.sin(film.time * 2.1));
      voyage.rope.sag.value = mix(0.45, 0.08, storm);
    }
    shadeAround(0, 0, voyage.way - 6, 13);
    light = mix(1.05, 1.9, storm);
    music.sea(storm);
    if (storm > 0.4 && Math.random() < dt * 34) {
      const z = voyage.way + between(-5, 4.5);
      drops.add(between(-0.8, 0.8), seaAt(0, z) + 0.4, z, between(-1.4, 2.4), between(1.5, 4.6), between(-2, 1), between(0.01, 0.045), 1.1, 0.5);
    }
  };
  world.swell.value = 0.34;
  voyage.update(0, film.time);
  look(shots.sail);
  sound.mood("lift", { loud: 0.42, open: 900 });
  void veil(1, 0, 0.8);
  await film.wait(4.6);
  wanted = 1;
  sound.mood("tense", { loud: 0.5, open: 480, seconds: 2.5 });
  await film.wait(3.0);
  look(shots.swell);
  await film.wait(4.0);
  look(shots.rope);
  await rope();
}
async function rope() {
  state.act = "rope";
  state.strands = 0;
  void words.say("storm", { seconds: Infinity });
  const spot = V();
  const cutAt = () => spot.lerpVectors(voyage.rope.a.value, voyage.rope.b.value, 0.14);
  let isReady = true;
  const strike = () => {
    if (!isReady || state.strands >= 3) return;
    isReady = false;
    state.strands++;
    voyage.knife = 1;
    voyage.rope.cut.value = state.strands / 3;
    voyage.rope.hum.value = 1;
    music.strand(state.strands);
    eye.shake = 0.8;
    const p = cutAt();
    for (let i = 0; i < 16; i++) drops.add(p.x, p.y, p.z, between(-1.2, 1.2), between(0.4, 2.6), between(-1.2, 1.2), between(0.004, 0.012), 0.7, 0.8);
    void film.wait(0.32).then(() => (isReady = true));
  };
  const slideAt = (x, y, dx, dy) => {
    const p = cutAt();
    const at = onPage(p.x, p.y, p.z);
    if (Math.hypot(x - at.x, y - at.y) < 130 && Math.hypot(dx, dy) > 3) strike();
  };
  const step_ = state.step;
  state.step = (dt, time) => {
    step_(dt, time);
    voyage.knife = follow(voyage.knife, 0.15, dt, 5);
    voyage.rope.hum.value = Math.max(0.35, follow(voyage.rope.hum.value, 0.35, dt, 3));
  };
  handle({ name: "doRope", touch: strike, slide: slideAt, at: () => { const p = cutAt(); return { ...onPage(p.x, p.y, p.z), size: 96 }; }, patience: 1.4 });
  while (state.strands < 3) {
    const before = state.strands;
    await film.until(() => state.strands > before, before ? (film.idle > 6 ? 0.9 : 2.6) : 5.5);
    if (state.strands === before) strike();
    await film.wait(0.4);
  }
  handle();
  words.hush();
  voyage.isCut = true;
  music.snap();
  eye.shake = isCalm ? 0.4 : 2;
  const raft = voyage.raft;
  const z0 = voyage.way;
  const eyeAt = eye.at.clone();
  look((t, out) => {
    // The boat is free and jumps ahead; we stay and see what goes down
    out.at.set(eyeAt.x, eyeAt.y + 0.35 + 0.1 * t, eyeAt.z - 0.9 * smooth(t / 3) * 3);
    out.to.copy(raft.position);
    out.to.y += 0.3;
    out.at.y = Math.max(out.at.y, seaAt(out.at.x, out.at.z) + 0.9, seaAt(out.at.x, out.at.z - 3) + 0.8);
    out.fov = tall(50, 66);
  }, 1.0);
  sound.mood("dark", { loud: 0.3, open: 300, seconds: 0.8 });
  await film.during(isCalm ? 2.4 : 3.1, (k, t) => {
    voyage.rope.snap.value = clamp(t / 0.55);
    voyage.pull = follow(voyage.pull, -0.5, 0.03, 3);
    voyage.speed = 5;
    raft.position.y = seaAt(raft.position.x, raft.position.z) - 0.1 - 0.9 * k * k;
    raft.position.z = follow(raft.position.z, z0 - 13.6, 0.02, 1);
    raft.rotation.z = -1.15 * smooth(k * 1.25) ** 1.5;
    raft.rotation.x = 0.16 * Math.sin(t * 2);
    state.slip = smooth(k * 1.3 - 0.35);
    if (k > 0.55 && !state.splashed) {
      state.splashed = true;
      music.splash(0.9);
      for (let i = 0; i < 130; i++) {
        const a = Math.random() * 6.283;
        drops.add(raft.position.x + 1.6 + Math.cos(a) * 1.1, seaAt(1.6, raft.position.z), raft.position.z + Math.sin(a) * 1.3, Math.cos(a) * between(0.4, 2.8), between(2, 7.5), Math.sin(a) * between(0.4, 2.6), between(0.02, 0.09), 1.6, 0.8);
      }
    }
  });
}

async function sinking() {
  state.act = "sink";
  age.value = 0;
  isSinking = true;
  state.splashed = false;
  words.hush();
  const start = V(voyage.raft.position.x + 1.4, -0.9, voyage.raft.position.z);
  const at = start.clone();
  Object.assign(spin, { a: 0.5, b: 1.3, c: 0, wa: 0.3, wb: 0.85, wc: 0.24 });
  voyage.speed = 1.2;
  voyage.isCut = true;
  voyage.line.visible = false;
  for (const one of [bubbles, sand, drops]) one.clear();
  music.silence(0.12);
  music.under(1);
  sound.air({ from: 900, to: 140, seconds: 1.4, loud: 0.5, type: "lowpass", attack: 0.01, wet: 0.8 });
  sound.mood("alone", { loud: 0.4, open: 260, seconds: 2 });
  world.shafts.value = 2.0;
  world.take.value.set(0.12, 0.034, 0.021);
  world.give.value.set(0.0004, 0.0042, 0.0092);
  setSun(48, 40);
  stage.bloom.strength = 0.34;
  let fall = 0;
  let trail = 0;
  let isTrail = 1;
  state.step = (dt, time) => {
    fall = follow(fall, 1.75, dt, 0.8);
    at.y -= fall * dt;
    at.x += 0.22 * Math.sin(time * 0.7) * dt;
    at.z += 0.18 * Math.cos(time * 0.55) * dt;
    spin.a += spin.wa * dt;
    spin.b += spin.wb * dt;
    spin.c += spin.wc * dt;
    spin.wa = follow(spin.wa, 0.24, dt, 0.35);
    spin.wb = follow(spin.wb, 0.62, dt, 0.35);
    reef.lay(at.x, at.y, at.z, spin.a, spin.b, spin.c);
    storm = follow(storm, 0.12, dt, 0.32);
    world.storm.value = storm;
    world.swell.value = 1.1;
    rain.much.value = 0;
    trail += dt * 90 * isTrail;
    for (; trail > 1; trail--) {
      const [a, r] = [Math.random() * 6.283, between(0.4, 1.4)];
      const v = V(Math.cos(a) * r, Math.sin(a) * r, 0).applyEuler(reef.stone.rotation);
      bubbles.add(at.x + v.x, at.y + v.y, at.z + v.z, 0, 0.2, 0, 0.014 + 0.075 * Math.random() ** 3, between(2.5, 5.5), 1);
      if (Math.random() < 0.05) music.bubble();
    }
    isTrail = follow(isTrail, 0.22, dt, 0.25);
    shadeAround(at.x, at.y, at.z, 6);
  };
  handle({
    name: "doSpin", isQuiet: true,
    at: () => ({ ...onPage(at.x, at.y, at.z), size: 120 }),
    touch() {
      spin.wb += 0.9;
      isTrail = 1;
      music.stone(0.16, 26);
      ring(at, 0.6);
    },
    slide(x, y, dx, dy) {
      spin.wa = clamp(spin.wa + dx * 0.012, -4, 4);
      spin.wb = clamp(spin.wb + dy * 0.012, -4, 4);
    },
  });
  light = lens.light.value = 1.5;
  look((t, out) => {
    out.at.set(start.x + tall(2.3, 1.4), start.y - 9.4 - 0.25 * t, start.z + tall(3.4, 3.8));
    out.to.copy(at);
    out.fov = tall(56, 72);
  });
  await film.wait(6.0);
  light = 1.7;
  look((t, out) => {
    const a = 2.3 + t * 0.10;
    const far = tall(6.2, 9.5) + t * 0.25;
    out.at.set(at.x + Math.cos(a) * far, at.y - 1.5, at.z + Math.sin(a) * far);
    out.to.copy(at);
    out.to.y += tall(1.1, 1.8);
    out.fov = tall(52, 66);
  }, 2.6);
  sound.mood("dark", { loud: 0.4, open: 300, seconds: 3 });
  // Somebody else comes past and looks at it
  const side = 2.7;
  const [ax, az] = [Math.cos(side), Math.sin(side)];
  whale.mesh.visible = true;
  const swim = (k, t) => {
    const s = mix(-15, 13, k);
    const out = tall(13, 12) + 3 * (2 * k - 1) ** 2;
    const place = whale.mesh.position;
    const before = place.clone();
    place.set(at.x - ax * out - az * s, at.y + mix(-1.6, 4.4, k), at.z - az * out + ax * s);
    whale.uniforms.beat.value = t * (isCalm ? 0.8 : 1.25);
    if (k > 0.01) whale.mesh.lookAt(place.clone().multiplyScalar(2).sub(before).setY(place.y + (place.y - before.y) * 0.35 + 0.04));
    whale.mesh.rotateZ(-0.22 + 0.1 * Math.sin(t * 0.5));
  };
  void film.during(10.5, swim).then(() => (whale.mesh.visible = false));
  void film.wait(1.2).then(music.whale);
  await film.wait(8.8);
  // From above: how it goes where nobody can follow
  const left_ = at.y + 5.2;
  look((t, out) => {
    out.at.set(at.x + 0.9, left_ - 0.5 * t, at.z + 1.6);
    out.to.copy(at);
    out.fov = tall(54, 68);
  }, 1.6);
  void film.during(5.2, (k) => {
    light = mix(1.7, 0.85, k);
  });
  await film.wait(4.9);
  handle();
  await fade(0, 1, 0.7);
  await landing();
}
async function landing() {
  state.act = "land";
  show("lagoon");
  age.value = 0;
  world.sea.value = 24;
  world.swell.value = 0;
  world.storm.value = 0;
  world.shafts.value = 3.4;
  setSun(52, 10);
  world.take.value.set(0.11, 0.032, 0.021);
  world.give.value.set(0.0005, 0.0058, 0.0105);
  shadeAround(0, -3, 0, 13);
  reef.under.visible = true;
  reef.fish.visible = false;
  light = lens.light.value = 2.1;
  let y = REST.y + 11;
  let speed = 1.9;
  let rock = 0;
  let isDown_ = false;
  const from = { turn: 1.4, tilt: -1.0, roll: -1.4 };
  look((t, out) => {
    out.at.set(tall(-2.7, -1.2), -3.35, tall(-5.6, -6.8));
    out.at.y = Math.max(out.at.y, ground(out.at.x, out.at.z) + 0.4);
    out.to.set(0, mix(y, -2.4, 0.42), 0);
    out.fov = tall(60, 74);
  });
  state.step = (dt, time) => {
    if (!isDown_) {
      y -= speed * dt;
      const k = smooth(1 - (y - REST.y) / 11);
      reef.lay(REST.x + 0.3 * Math.sin(y), y, REST.z, mix(from.turn, REST.turn, k), mix(from.tilt, REST.tilt + 0.42, k), mix(from.roll, REST.roll, k));
      if (Math.random() < dt * 12) bubbles.add(between(-1, 1), y + 1, between(-0.3, 0.3), 0, 0.3, 0, between(0.01, 0.03), 4, 0.8);
      if (y <= REST.y) {
        isDown_ = true;
        state.hasLanded = true;
        music.land();
        eye.shake = isCalm ? 0.4 : 2.2;
        for (let i = 0; i < 150; i++) {
          // It is pushed away along the floor and rolls up at the edge
          const a = Math.random() * 6.283;
          const v = between(0.9, 3.6);
          sand.add(Math.cos(a) * between(0.5, 1.5), ground(0, 0) + between(0, 0.15), Math.sin(a) * 0.45, Math.cos(a) * v, between(0.05, 0.3) + 0.22 * v * Math.random(), Math.sin(a) * v, between(0.07, 0.24), between(3, 7), 0.42, 0.13);
        }
      }
    } else {
      rock += dt;
      reef.lay(REST.x, REST.y, REST.z, REST.turn, REST.tilt + 0.42 * Math.exp(-rock * 1.7) * Math.cos(rock * 3.4), REST.roll);
    }
  };
  void fade(1, 0, 0.9);
  await film.until(() => isDown_, 9);
  sound.mood("alone", { loud: 0.12, open: 220, seconds: 0.6 });
  await film.wait(4.6);
  await fade(0, 1, 1.3);
  await film.wait(0.7);
  reef.fish.visible = true;
}

// ---------------------------------------------------------------- the village

const wet = stage.wet.uniforms;
const hair = (p) => onPage(p.x, p.y + p.chest, p.z);
function nearest(x, y, test = () => true) {
  let best;
  let least = Infinity;
  places.forEach((p, i) => {
    if (!shore.memory.heads[i].isHere || !test(p)) return;
    const at = hair(p);
    const top = onPage(p.x, shore.top(p), p.z);
    const far = Math.min(Math.hypot(at.x - x, at.y - y), Math.hypot(top.x - x, top.y - y));
    if (far < least) [best, least] = [p, far];
  });
  return least < 62 ? best : undefined;
}
let chosen;
const moveChosen = (test) => (dx, dy) => {
  const from = hair(chosen);
  let best;
  let least = Infinity;
  places.forEach((p, i) => {
    if (p === chosen || !shore.memory.heads[i].isHere || !test(p)) return;
    const at = hair(p);
    const [a, b] = [(at.x - from.x) * dx + (at.y - from.y) * dy, Math.abs((at.x - from.x) * dy) + Math.abs((at.y - from.y) * dx)];
    if (a > 6 && a + b * 2.2 < least) [best, least] = [p, a + b * 2.2];
  });
  if (best) chosen = best;
};
const here = () => places.filter((p, i) => shore.memory.heads[i].isHere);
/** The stone does not go to children, and the baskets do not go into the fire. */
const canOwn = (p) => p.role !== "child" && !p.byFire;
const any = (test = () => true) => {
  const all = here().filter(test);
  return all[Math.floor(Math.random() * all.length)];
};
shore.onChange = (p, picture) => {
  const at = hair(p);
  const isLie = picture?.owner === LIE;
  music.head(film.time, clamp((at.x / innerWidth) * 1.6 - 0.8, -0.9, 0.9), isLie, state.act === "lie" && !isLie);
};

async function village() {
  state.act = "village";
  show("village");
  reef.fish.visible = true;
  age.value = 1;
  rest();
  world.sea.value = 0;
  world.swell.value = 0;
  world.storm.value = 0;
  world.still.value = 1;
  world.chop.value = 0.9;
  world.shafts.value = 0.9;
  world.take.value.set(0.11, 0.03, 0.021);
  world.give.value.set(0.0004, 0.0052, 0.0082);
  wet.foamOn.value = 1;
  setSun(30, 56);
  shadeAround(0, 4, -20, tall(27, 25));
  stage.bloom.strength = 0.18;
  light = lens.light.value = 0.92;
  state.step = undefined;
  look(shots.split);
  music.shore(1);
  sound.mood("warm", { loud: 0.36, open: 760 });
}
async function telling() {
  await village();
  const first = places.filter(({ isFirst }) => isFirst).reduce((a, b) => (Math.hypot(b.x, b.z + 13.5) < Math.hypot(a.x, a.z + 13.5) ? b : a));
  const owner = places.filter((p) => p.isFirst && canOwn(p)).reduce((a, b) => (Math.abs(b.x - tall(4.2, 1.8)) + Math.abs(b.z + 16) < Math.abs(a.x - tall(4.2, 1.8)) + Math.abs(a.z + 16) ? b : a));
  let isTold = false;
  // Somebody who is still on the way, and hears it last
  const last_ = here().filter((p) => p !== first && p.i !== owner.i && p.role === "adult" && !p.sits).sort((a, b) => Math.abs(b.x) - Math.abs(a.x))[0];
  shore.late(last_.i);
  look(shots.crowd);
  void fade(1, 0, 1.2);
  const said = words.say("home", { seconds: 4.2 });
  const begin = () => {
    if (isTold) return;
    isTold = true;
    music.start();
    shore.memory.say(shore.memory.heads[first.i], owner.i);
    shore.truth = shore.memory.heads[first.i].picture;
    first.arms = 1;
    void film.wait(0.5).then(() => shore.hurry(last_.i));
  };
  await film.wait(1.4);
  handle({ name: "doTell", touch: begin, at: () => ({ ...hair(first), size: 84 }), patience: 1.2 });
  await film.until(() => isTold, 4.6);
  begin();
  handle();
  await film.until(() => shore.memory.heads[last_.i].isHere && shore.memory.share(owner.i) >= 1, 9);
  await film.wait(0.25);
  agreed(0.24);
  await said;
  // Down to the water: there they stand, and there it lies
  look(shots.split, 3);
  await film.wait(0.5);
  await words.say("counts", { seconds: 3.6 });
}
/** Whoever has the stone gives it to somebody, for food. */
function give(to) {
  const heads = shore.memory.heads;
  const from = places[shore.truth.owner];
  if (!to || to === from || !same(heads[from.i].picture, shore.truth)) return false;
  music.start();
  shore.memory.say(heads[from.i], to.i);
  shore.truth = heads[from.i].picture;
  from.arms = to.arms = 1;
  shore.pay(to, from);
  for (let i = 0; i < 12; i++) void film.wait(0.8 + i * 0.16).then(() => music.basket(clamp(from.x / 14, -0.8, 0.8)));
  state.given++;
  state.lastGift = film.time;
  return true;
}
const same = (a, b) => a?.owner === b?.owner && a?.turn === b?.turn;
/** They are of one mind, and one sees it from far away. */
const agreed = (loud) => {
  music.agreed(loud);
  shore.agree();
};
const isAgreed = () => shore.memory.share(shore.truth.owner) >= 1;

async function paying() {
  state.act = "pay";
  sound.mood("open", { loud: 0.36, open: 900 });
  const isOther = (p) => p.i !== shore.truth.owner && canOwn(p);
  const next = () => {
    const from = places[shore.truth.owner];
    // Far enough away for a walk through the whole village
    chosen = here().filter(isOther).sort((a, b) => Math.hypot(b.x - from.x, b.z - from.z) - Math.hypot(a.x - from.x, a.z - from.z))[Math.floor(Math.random() * 6)];
  };
  next();
  handle({
    name: "doPay", patience: 1.8,
    at: () => ({ ...hair(chosen), size: 70 }),
    touch: (x, y) => give(nearest(x, y, isOther)) && next(),
    press: () => give(chosen) && next(),
    move: moveChosen(isOther),
  });
  const said = words.say("pay", { seconds: 5.4 });
  await film.until(() => state.given > 0, 5);
  if (!state.given) give(chosen), next();
  await film.until(isAgreed, 7);
  agreed(0.2);
  await said;
  // Look down: it lies as it lay
  const before = state.given;
  look(shots.dip, 1.7);
  music.under(0.6);
  await film.wait(1.5);
  music.stone(0.4);
  tell.value = 0.8;
  await words.say("still", { seconds: 2.6 });
  look(shots.split, 1.6);
  music.shore(1);
  // And on and on, as fast as one likes
  const until_ = film.time + 11;
  while (film.time < until_ && state.given < before + 6) {
    const n = state.given;
    await film.until(() => state.given > n, film.idle > 5 ? 2.3 : 4.5);
    if (state.given === n) await film.until(isAgreed, 3), give(chosen), next();
  }
  await film.until(isAgreed, 6);
  agreed(0.2);
  handle();
  await film.wait(0.8);
}

async function lying_() {
  state.act = "lie";
  state.lies = state.mostLies = 0;
  sound.mood("tense", { loud: 0.3, open: 520, seconds: 2 });
  const memory = shore.memory;
  const isTrue = (p) => memory.heads[p.i].picture?.owner !== LIE;
  let ready = 0;
  const lie = (p) => {
    // One mouth can only say so much
    if (!p || film.time < ready || !isTrue(p)) return;
    ready = film.time + 0.27;
    memory.lie(memory.heads[p.i]);
    state.lies++;
  };
  look(shots.crowd, 2.4);
  state.step = () => (state.mostLies = Math.max(state.mostLies, memory.share(LIE)));
  chosen = any();
  handle({
    name: "doLie", patience: 1.6,
    at: () => ({ ...hair(chosen), size: 70 }),
    touch: (x, y) => lie(nearest(x, y)),
    slide: (x, y) => lie(nearest(x, y, isTrue)),
    press: () => (lie(chosen), (chosen = near(chosen))),
    move: moveChosen(() => true),
  });
  const near = (p) => here().filter((q) => q !== p && isTrue(q)).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0] ?? p;
  /** The film tries it itself: one, then three at once, then as many as it can. */
  const tryIt = async (count) => {
    let p = any();
    for (let i = 0; i < count && film.idle > 4; i++) {
      lie(p);
      p = near(p);
      await film.wait(0.3);
    }
  };
  void words.say("lie", { seconds: 4.2 });
  await film.until(() => state.lies > 0, 4.6);
  const end = film.time + 13;
  const tipped = () => memory.share(LIE) >= 0.97;
  for (const count of [1, 3, 10]) {
    if (film.time > end || tipped()) break;
    if (film.idle > 4) await tryIt(count);
    await film.until(tipped, film.idle > 4 ? 2.6 : Math.max(0.1, Math.min(4.5, end - film.time)));
  }
  if (tipped()) {
    // It can be done, among few
    state.hasTipped = true;
    handle();
    music.silence(0.3);
    music.doubt();
    await film.wait(2.4);
    music.shore(1);
  }
  // More heads
  void words.say("others", { seconds: 3.8 });
  sound.mood("warm", { loud: 0.36, open: 800, seconds: 1.4 });
  shore.come();
  await film.until(() => memory.heads.every(({ isHere }) => isHere), 6);
  await film.until(() => memory.share(LIE) < 0.02, 9);
  agreed(0.2);
  ready = 0;
  state.lies = 0;
  state.mostLies = 0;
  handle({
    name: "doLie", patience: 1.2,
    at: () => ({ ...hair(chosen), size: 60 }),
    touch: (x, y) => lie(nearest(x, y)),
    slide: (x, y) => lie(nearest(x, y, isTrue)),
    press: () => (lie(chosen), (chosen = near(chosen))),
    move: moveChosen(() => true),
  });
  const last_ = film.time + 11;
  await film.until(() => state.lies > 0, 1.6);
  if (film.idle > 4) await tryIt(18);
  await film.until(() => state.lies === 0 || film.time > last_, Math.max(0.1, film.idle > 4 ? 1.5 : last_ - film.time));
  state.peak = state.mostLies;
  handle();
  await words.say("half", { seconds: 3.8 });
  await film.until(() => memory.share(LIE) === 0, 6);
  state.isHealed = memory.share(LIE) === 0 && memory.share(shore.truth.owner) >= 0.99;
  agreed(0.22);
  state.step = undefined;
}

async function ships() {
  state.act = "ships";
  sound.mood("lift", { loud: 0.3, open: 700 });
  ship.visible = true;
  look(shots.split, 2.4);
  const [from, to] = tall([34, 14.6], [24, 12.4]);
  ship.rotation.set(0, -Math.PI / 2 + 0.12, 0);
  ship.position.z = -5.2;
  void film.during(6, (k) => (ship.position.x = mix(from, to, outCubic(k))));
  sound.note("horn", 45, { loud: 0.1, long: 1.4, pan: 0.8, wet: 0.8 });
  await film.wait(1.6);
  void words.say("ships", { seconds: 6.4 });
  later.forEach((mesh, i) => void film.wait(i * 0.55).then(() => {
    mesh.visible = true;
    mesh.userData.in = 0;
    return film.wait(1.2);
  }).then(() => music.dull(clamp(mesh.userData.x / 10, -0.8, 0.8))));
  await film.wait(3.6);
  state.knocks = 0;
  let isOld = false;
  const knock = (mesh) => {
    state.knocks++;
    mesh.userData.knock = 1;
    music.dull(clamp(mesh.userData.x / 10, -0.8, 0.8));
  };
  const old = () => {
    isOld = true;
    music.stone(0.6);
    tell.value = 1.4;
    ring(world.stoneAt.value, 1.1);
    reef.fish.fear = 0.7;
    for (const p of here()) void film.wait(Math.hypot(p.x, p.z) * 0.035 - 0.3).then(() => ((p.glow = 0.85), (p.nod = 1)));
  };
  let at = 0;
  const all = [...later, reef.stone];
  handle({
    name: "doKnock", patience: 1.6,
    at: () => ({ ...onPage(all[at].position.x, all[at].position.y, all[at].position.z), size: 90 }),
    touch(x, y) {
      const hit = all.map((mesh) => ({ mesh, ...onPage(mesh.position.x, mesh.position.y, mesh.position.z) })).find((one) => Math.hypot(one.x - x, one.y - y) < one.metre * 1.7);
      if (!hit) return;
      if (hit.mesh === reef.stone) old();
      else knock(hit.mesh);
      at = all.length - 1;
    },
    press: () => (all[at] === reef.stone ? old() : knock(all[at])),
    move: (dx) => (at = (at + dx + all.length) % all.length),
  });
  await film.until(() => state.knocks > 0 || isOld, 2.2);
  if (!state.knocks && !isOld) knock(later[0]);
  await film.wait(0.9);
  if (state.knocks < 2 && !isOld) knock(later[1]);
  at = all.length - 1;
  await film.until(() => isOld, 3.2);
  if (!isOld) old();
  await film.wait(2.8);
  handle();
}

async function rising() {
  state.act = "rise";
  sound.mood("night", { loud: 0.2, open: 420, seconds: 1.5 });
  await words.say("strangers", { seconds: 3.4 });
  music.silence(0.5);
  await film.wait(1.9);
  look(shots.rise);
  world.still.value = 1;
  void film.during(2, (k) => (world.still.value = 1 - k));
  sound.air({ from: 200, to: 2400, seconds: 4.6, loud: 0.2, attack: 3.4, wet: 0.8 });
  await film.wait(4.4);
  await veil(0, 1, 1.0);
}

function setHour(k) {
  hour = k;
  high.look.hour.value = k;
  setSun(mix(2.5, 13, k), 196);
}
async function everywhere() {
  state.act = "world";
  show("high");
  ship.visible = false;
  for (const mesh of later) mesh.visible = false;
  stage.bloom.strength = tall(0.42, 0.3);
  light = lens.light.value = 1;
  setHour(1);
  eye.turn = 0;
  look(shots.world);
  music.high();
  music.theme();
  sound.mood("home", { loud: 0.6, open: 1500, seconds: 1.5 });
  void veil(1, 0, 1.3);
  const round = (isNear) => {
    const { steps, reached, last: long } = high.tell(isNear);
    state.rounds++;
    Object.assign(state, { steps: steps || state.steps, reached });
    lastRound = film.time;
    if (!isNear) music.round(state.rounds);
    return long;
  };
  let lastRound = film.time;
  state.step = () => setHour(mix(0, 1, 1 - smooth((eye.since - 6) / 12)));
  await film.wait(0.7);
  round(true);
  handle({
    name: "doRound", isQuiet: true,
    at: () => ({ x: innerWidth / 2, y: innerHeight * 0.5, size: 120 }),
    touch: () => film.time > lastRound + 0.9 && round(),
    slide: (x, y, dx) => (eye.turn = clamp(eye.turn - dx * 0.0012, -0.5, 0.5)),
  });
  await film.wait(6.8);
  void words.say("minutes", { seconds: 4.4 });
  const beat = async (count) => {
    for (let i = 0; i < count; i++) {
      if (film.time > lastRound + 1.2) round();
      await film.wait(2.35);
    }
  };
  await beat(3);
  await film.wait(0.4);
  const said = words.say("name", { seconds: 3.6 });
  await beat(2);
  await said;
  void words.say("last", { seconds: 5.0 });
  await beat(3);
  handle();
  state.step = undefined;
}

async function back() {
  state.act = "end";
  words.hush();
  sound.mood("open", { loud: 0.4, open: 700, seconds: 1.5 });
  look(shots.dive);
  void film.during(2.3, (k) => setHour(mix(hour, 1, k)));
  sound.air({ from: 400, to: 2600, seconds: 2.1, loud: 0.2, attack: 1.7, wet: 0.6 });
  await film.wait(1.75);
  await veil(0, 1, 0.55);
  music.splash(0.6);
  await lying();
  state.act = "end";
  lens.white.value = 1;
  music.under(0.9);
  for (let i = 0; i < 90; i++) bubbles.add(between(-1.6, 1.6), between(-3.4, -0.6), between(-3, -0.6), between(-0.5, 0.5), between(-0.4, 0.4), 0, between(0.01, 0.06), between(1.5, 4), 1);
  look((t, out) => {
    shots.hole(t, out);
    const k = 1 - smoother(clamp(t / 3.4));
    out.at.x += 0.9 * k;
    out.at.y += 1.5 * k;
    out.at.z -= 2.6 * k;
    out.fov += 4 * k;
  });
  void veil(1, 0, 0.9);
  await film.wait(3.9);
  music.stone(0.4);
  tell.value = 0.9;
  await film.wait(1.6);
  state.isOver = true;
  await words.end({ from: inHole });
}

// The last page is longer than a phone and opens at its button: begin at the top instead.
document.addEventListener("click", (event) => event.target.id === "together-ask" && document.querySelector("#together-truth")?.scrollTo(0, 0));

const acts = { hook, quarry: cutting, sail: sailing, sink: sinking, tell: telling, pay: paying, lie: lying_, ships, rise: rising, world: everywhere, end: back };
const order = Object.keys(acts);
let run = 0;
async function play(from = "hook") {
  const mine = ++run;
  for (const name of order.slice(order.indexOf(from))) {
    if (mine !== run) return new Promise(() => {});
    if (name !== "hook") globalThis.ascent?.bookmark(name).catch(() => {});
    await acts[name]();
  }
}

const words = createWords(film, sound, lines, () => act && button.setAttribute("aria-label", words.of(act.name)));

/** What has to be true before an act when the film does not come to it by itself. */
async function prepare(name) {
  const i = order.indexOf(name);
  const { skip } = await import("../../shared/together/star.js");
  skip();
  Object.assign(lens.white, { value: 0 });
  lens.dark.value = 0;
  if (name === "sink") {
    show("voyage");
    voyage.update(0, 0);
    voyage.isCut = true;
    storm = 1;
  }
  if (i > order.indexOf("tell") && i <= order.indexOf("rise")) {
    await village();
    const a = places.find((p) => p.isFirst && canOwn(p));
    shore.truth = { owner: a.i, turn: 1 };
    for (const head of shore.memory.heads) if (head.isHere || i > order.indexOf("lie")) (head.isHere = true), (head.picture = { ...shore.truth });
    shore.memory.near();
  }
}
const spots = new Set(order.slice(1));
let isStarted = false;
globalThis.ascent?.onSpot?.((spot) => {
  if (!spots.has(spot) || isStarted) return;
  isStarted = true;
  void prepare(spot).then(() => play(spot));
});

film.start();
globalThis.film = Object.assign(film, {
  state, spin, stage, world, shore, reef, quarry, voyage, high, eye, shots, NODES, LIE, look, inHole, later, words, setHour,
  give: () => give(any((p) => p.i !== shore.truth.owner)),
  at: () => act?.at?.(),
  person: (i) => hair(places[i]),
  async go(name) {
    run++;
    era++;
    state.step = undefined;
    words.hush();
    handle();
    isStarted = true;
    await prepare(name);
    void play(name);
  },
});
if (!isStarted) {
  isStarted = true;
  await play();
}
