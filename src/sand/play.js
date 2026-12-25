// Written in Sand. The world the film plays in: the eye, the stick, the tide and who lies where.
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, smoother } from "../../shared/together/film.js";
import { sound, SCALE } from "../../shared/together/sound.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import { camera, canvas, draw, fit, glass, lens, setHour, world } from "./stage.js";
import { bedAt, coastAt, flowOn, look, mark, sea, weave } from "./beach.js";
import { crab, grains, gulls, HIGH, jonas, others, paper, rays, scatter, stick, tower, ufo, WIDE } from "./crew.js";
import { layLabels } from "./labels.js";
import { DRAWN, lettering, widthOf } from "./letters.js";
import { SPOKEN } from "./spoken.js";
import { noises } from "./noises.js";
import { room } from "./room.js";
import times from "./voice.json";

// ------------------------------------------------------------------------------------------------------------------ the eye
const VIEWS = {
  low: { wide: { eye: [1.2, 1.5, 3.4], at: [-1.2, 0.75, -6], fov: 44 }, tall: { eye: [0.4, 1.7, 4.6], at: [-0.7, 1.0, -6], fov: 60 } },
  play: { wide: { eye: [0, 6.3, 7.3], at: [0, 0, -1.5], fov: 46 }, tall: { eye: [0, 7.6, 7.2], at: [0, 0, -0.9], fov: 62 } },
  tower: { wide: { eye: [-0.2, 2.6, 14.4], at: [0.1, 3.5, -2], fov: 44 }, tall: { eye: [0, 3.2, 18], at: [0, 2.2, -2], fov: 58 } },
  post: { wide: { eye: [0.5, 8, 17], at: [0.5, 2.5, -0.5], fov: 40 }, tall: { eye: [0, 9.4, 20.5], at: [0, 0.2, -0.5], fov: 54 } },
  flood: { wide: { eye: [0.4, 5.6, 15.4], at: [0.6, 2.6, -2], fov: 44 }, tall: { eye: [0, 7.6, 18.5], at: [0, 1.2, -2], fov: 56 } },
  coast: { wide: { eye: [0, 11.5, 27], at: [0, 5.6, -30], fov: 48 }, tall: { eye: [0, 11, 27], at: [0, 2.2, -30], fov: 64 } },
  room: { wide: { eye: [-7, 18, 63], at: [6, 1.6, -8], fov: 40 }, tall: { eye: [-3, 24, 84], at: [3.5, -4, -8], fov: 50 } },
  care: { wide: { eye: [1, 19, 56], at: [0.5, -2.5, 0], fov: 40 }, tall: { eye: [1, 28, 92], at: [0.5, -10, 0], fov: 44 } },
  calm: { wide: { eye: [-4, 12, 50], at: [4, 0.6, -8], fov: 38 }, tall: { eye: [-3, 18, 68], at: [2.5, -5, -8], fov: 48 } },
};
const view = { eye: new THREE.Vector3(), at: new THREE.Vector3(), fov: 46, name: "low" };
/** A phone that lies on its side. */
const isLow = () => film.H < 500 && !film.isTall;
const viewOf = (name) => {
  const it = VIEWS[name][film.isTall ? "tall" : "wide"];
  // Very wide and low, as on a phone that lies on its side: everything has to fit in height.
  return { eye: new THREE.Vector3(...it.eye), at: new THREE.Vector3(...it.at).setY(it.at[1] + (isLow() && ["flood", "post"].includes(name) ? 1.1 : 0)), fov: film.W / film.H > 1.9 && !["tower", "flood", "post"].includes(name) ? it.fov * 0.86 : it.fov * (isLow() ? 1.18 : film.W / film.H > 1.9 ? 1.06 : 1) };
};
let flight;
function jumpTo(name) {
  Object.assign(view, viewOf(name), { name });
  flight = undefined;
}
/** The eye goes to another place, and goes on standing there when the window changes. */
function flyTo(name, seconds, ease = smoother) {
  flight = { from: { eye: view.eye.clone(), at: view.at.clone(), fov: view.fov }, name, seconds: isCalm ? 0.01 : seconds, t: 0, ease };
  view.name = name;
  if (isCalm) void film.during(0.8, (k) => (lens.dark.value = Math.max(0, 1 - k)));
}

// ------------------------------------------------------------------------------------------------------------------ the hand
const hand = { isDown: false, x: 0, z: 0, speed: 0 };
const written = { lines: [], long: 0, idle: 0, isGone: false, under: 0, byHand: false };
const rules = { canWrite: false };
const tide = { wish: 0, now: 0, front: 0 };
const ray = new THREE.Raycaster();
/** The place on the sand under a point of the window. */
function groundAt(px, py) {
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  ray.setFromCamera(new THREE.Vector2((px / film.W) * 2 - 1, 1 - (py / film.H) * 2), camera);
  const { origin: o, direction: d } = ray.ray;
  let [x, z] = [o.x, -30];
  let y = 0.2;
  if (d.y < -0.01) for (let i = 0; i < 4; i++) {
    const t = (y - o.y) / d.y;
    [x, z] = [o.x + d.x * t, o.z + d.z * t];
    y = Math.max(bedAt(x, z), tide.front);
  }
  return { x, z };
}
function pointAt(x, y, z) {
  const p = new THREE.Vector3(x, y, z).project(camera);
  return { x: (p.x * 0.5 + 0.5) * film.W, y: (0.5 - p.y * 0.5) * film.H };
}
const SLOPE = 0.052;
/** Up to where the water comes at a height of the sea. */
const edgeOf = (level) => coastAt(0) + level / SLOPE;

let isNewLine = true;
let sung = 0;
let note = 9;
/** The stick goes on to a place in the sand and leaves its line. */
function write(x, z) {
  const dx = x - stick.x;
  const dz = z - stick.z;
  const l = Math.hypot(dx, dz);
  if (isNewLine) {
    [stick.x, stick.z] = [x, z];
    written.lines.push([[x, z]]);
    mark(x, z, x + 0.001, z, { radius: 0.075, depth: 0.055, rim: 0.03 });
    noises.dip();
    isNewLine = false;
    return;
  }
  if (l < 0.012) return;
  mark(stick.x, stick.z, x, z, { radius: 0.07 + Math.min(0.012, l * 0.03), depth: 0.058, rim: 0.062 });
  stick.vx += dx * 6;
  stick.vz += dz * 6;
  [stick.x, stick.z] = [x, z];
  written.lines.at(-1).push([x, z]);
  written.long += l;
  written.idle = 0;
  hand.speed = Math.max(hand.speed, l * 28);
  // Every hand's breadth a tone, up when it goes up, down when it goes down.
  sung += l;
  if (sung > 0.46) {
    sung = 0;
    note = clamp(note + (Math.abs(dz) > Math.abs(dx) * 0.6 ? (dz < 0 ? 1 : -1) : dx > 0 ? (Math.random() < 0.6 ? 1 : -1) : -1), 6, 17);
    sound.note("grain", SCALE[note], { loud: 0.17, pan: x * 0.14, wet: 0.7 });
    if (Math.random() < 0.35) sound.note("glass", SCALE[note] + 12, { loud: 0.035, pan: x * 0.14, late: 0.07, wet: 0.9 });
  }
}
/** Writes by itself, in so many seconds. A hand that comes takes the stick away from it. */
const ghost = { lines: [], wait: 0, isOn: false };
function ghostWrite(lines, seconds) {
  const long = lines.reduce((sum, line) => sum + line.reduce((l, [x, z], i) => l + (i ? Math.hypot(x - line[i - 1][0], z - line[i - 1][1]) : 0), 0), 0);
  Object.assign(ghost, { lines: lines.map((line) => [...line]), wait: 0.25, isOn: true, pen: Math.min(0.2, (seconds * 0.3) / lines.length), speed: long / (seconds * 0.7) });
  isNewLine = true;
}
function ghostStep(dt) {
  if (!ghost.isOn) return;
  if ((ghost.wait -= dt) > 0) {
    const next = ghost.lines[0]?.[0];
    if (next && isNewLine) {
      stick.down = -0.16;
      stick.x = follow(stick.x, next[0], dt, 16);
      stick.z = follow(stick.z, next[1], dt, 16);
    }
    return;
  }
  stick.down = 0.05;
  let run = dt * ghost.speed;
  while (run > 0 && ghost.lines.length) {
    const [line] = ghost.lines;
    const next = line.shift();
    if (!next) {
      ghost.lines.shift();
      isNewLine = true;
      ghost.wait = ghost.pen;
      break;
    }
    run -= isNewLine ? 0 : Math.hypot(next[0] - stick.x, next[1] - stick.z);
    write(next[0], next[1]);
  }
  if (!ghost.lines.length) ghost.isOn = false;
}

// A finger writes. Nothing else on the beach wants to be touched.
canvas.addEventListener("pointerdown", (event) => {
  if (hand.isDown || !rules.canWrite) return;
  canvas.setPointerCapture(event.pointerId);
  const at = groundAt(event.clientX, event.clientY);
  Object.assign(hand, { isDown: true, id: event.pointerId, x: at.x, z: at.z });
  // What the stick had begun is no longer meant. What counts is what the hand writes.
  if (!written.byHand) (written.lines = []), (written.long = 0);
  ghost.isOn = false;
  written.byHand = true;
  stick.down = 0.05;
  isNewLine = true;
  write(at.x, at.z);
});
canvas.addEventListener("pointermove", (event) => {
  if (!hand.isDown || event.pointerId !== hand.id) return;
  const steps = event.getCoalescedEvents?.() ?? [];
  for (const one of steps.length ? steps : [event]) {
    const at = groundAt(one.clientX, one.clientY);
    [hand.x, hand.z] = [at.x, at.z];
    if (rules.canWrite) write(at.x, at.z);
  }
});
for (const kind of ["pointerup", "pointercancel"]) canvas.addEventListener(kind, (event) => {
  if (event.pointerId !== hand.id) return;
  hand.isDown = false;
  isNewLine = true;
});

// ------------------------------------------------------------------------------------------------------------------ the world
const act = { name: "open", hour: 0, beat: 0 };
const film = createFilm({
  step(dt, time) {
    world.time.value = time;
    hand.speed = follow(hand.speed, 0, dt, 9);
    written.idle += dt;
    ghostStep(dt);
    stepTide(dt);
    // On the shelf the sea is as big as a hand. There every fourth picture is enough.
    if (world.boxed.value < 1 || ++act.beat % 4 === 0) flowOn(dt, isSlow());
    const water = tide.front + 0.02;
    jonas.step(dt, time, water);
    let flying = 0;
    for (const gull of gulls) {
      const [hx, hz] = gull.home;
      if (!gull.isAway && (water > bedAt(hx, hz) + 0.16 || (hand.isDown && Math.hypot(hand.x - hx, hand.z - hz) < 0.8)) && gull.scare()) noises.gull(hx * 0.12);
      if (gull.isAway && gull.t > 7 && water < bedAt(hx, hz) + 0.02 && !act.keepsGulls) gull.isAway = false;
      gull.step(dt, time, water);
      flying += gull.flight;
    }
    stepCrab(dt, time);
    stick.step(dt, time);
    ufo.step(dt, time);
    noises.step(dt, { speed: hand.speed, x: stick.x, level: tide.front, rush: tide.rush, night: world.night.value, flying });
    act.step?.(dt, time);
    room.step(dt, time);
    if (flight) {
      flight.t += dt;
      const k = flight.ease(clamp(flight.t / flight.seconds));
      const to = viewOf(flight.name);
      view.eye.lerpVectors(flight.from.eye, to.eye, k);
      view.at.lerpVectors(flight.from.at, to.at, k);
      view.fov = mix(flight.from.fov, to.fov, k);
      if (flight.t >= flight.seconds) flight = undefined;
    }
  },
  draw(dt) {
    if (film.isBlind) return;
    const t = isCalm ? 0 : film.time;
    camera.position.copy(view.eye).add({ x: Math.sin(t * 0.21) * 0.05, y: Math.sin(t * 0.27) * 0.035, z: 0 });
    camera.fov = view.fov;
    camera.up.set(0, 1, 0);
    camera.lookAt(view.at);
    setHour(act.hour);
    // Around the foot of the tower the water makes a sharp edge.
    weave(view.eye.z > 40 ? 4 : sea.tower.value.w > 0 ? 2 : view.eye.z > 7 || isSlow() ? 4 : 2);
    glass.y = Math.max(tide.front, 0) + 0.02;
    lens.warm.value = 0;
    const [x, , z] = jonas.all.position.toArray();
    look.under.value[0].set(x, z + 0.05, 0.85, 0.55 * (1 - jonas.float));
    look.under.value[1].set(crab.x, crab.z, 0.24, crab.isHeld ? 0 : 0.65);
    gulls.forEach((gull, i) => look.under.value[2 + i].set(gull.home[0], gull.home[1], 0.22, 0.6 * (1 - Math.min(1, gull.flight * 3))));
    look.under.value[6].set(stick.x, stick.z, 0.1, 0.4);
    grains.own.px.value = (film.H * film.ratio) / Math.tan((view.fov * Math.PI) / 360) / 2;
    if (others.strip.follow) others.strip.follow();
    act.draw?.(dt);
    if (act.shake && !isCalm) camera.position.add({ x: (Math.random() - 0.5) * act.shake, y: (Math.random() - 0.5) * act.shake, z: 0 });
    draw(dt, act.atScene);
    layLabels(film);
  },
  resize(size) {
    fit(size);
    // In a low window the spoken line takes a third of the height. The picture moves up out of its way.
    if (isLow()) camera.setViewOffset(size.W, size.H, 0, size.H * 0.1, size.W, size.H);
    else camera.clearViewOffset();
    look.screen.value.set(1 / (size.W * size.ratio), 1 / (size.H * size.ratio));
    if (!flight) jumpTo(view.name);
    if (!isLaid || isLaid !== (film.isTall ? "tall" : "wide")) layOut();
  },
});

function stepTide(dt) {
  const before = tide.now;
  tide.now = follow(tide.now, tide.wish, dt, tide.pace ?? 1.5);
  // The water needs its time to come up and to run off.
  const last = tide.front;
  tide.front = follow(tide.front, tide.now, dt, tide.now > tide.front ? 1.7 : 1.5);
  tide.rush = follow(tide.rush ?? 0, (Math.abs(tide.front - last) + Math.abs(tide.now - before) * 0.3) / Math.max(dt, 0.001), dt, 5);
  sea.level.value = tide.now;
  sea.soaked.value = Math.max(tide.front - 0.02, sea.soaked.value - dt * 0.004, 0);
  sea.front.value = tide.now > 0.04 ? edgeOf(tide.now) - 0.5 : -20;
  // Gone is what was under water long enough.
  if (written.lines.length) {
    const low = Math.max(...written.lines.flat().map(([, z]) => z));
    written.under = edgeOf(tide.front) > low - 0.1 ? written.under + dt : 0;
    if (written.under > 1.1) {
      written.isGone = true;
      written.lines = [];
      written.long = 0;
      written.under = 0;
    }
  }
}

/** A machine that already had to give up pixels. */
const isSlow = () => film.ratio < Math.min(devicePixelRatio || 1, 2) * 0.8;
let steps = 0;
/** Where the crab may go: it does not walk through the spoken line. */
function way(x, z) {
  const { x: wide, z: top } = act.line;
  const side = Math.sign(crab.x) || 1;
  if (z <= top && crab.z <= top) return [x, z];
  if (Math.abs(crab.x) >= wide) return Math.abs(x) >= wide && x * side > 0 ? [x, z] : crab.z > top ? [crab.x, top - 0.2] : [side * (wide + 0.4), z];
  return [side * (wide + 0.4), Math.min(crab.z, top)];
}
/** What stands written in the sand or is about to, with room for a crab around it. */
function taken() {
  let [left, right, top, low] = [Infinity, -Infinity, Infinity, -Infinity];
  for (const lines of [written.lines, ghost.lines]) for (const line of lines) for (const [x, z] of line) {
    left = Math.min(left, x - 0.5);
    right = Math.max(right, x + 0.5);
    top = Math.min(top, z - 0.35);
    low = Math.max(low, z + 0.4);
  }
  return low > top ? { left, right, top, low } : undefined;
}
/** It does not walk over what somebody wrote either. Before, behind and beside it there is room enough. */
function around(x, z) {
  const it = taken();
  if (!it) return way(x, z);
  if (isUnder(it)) {
    const ways = [[crab.x, it.low + 0.05], [it.right + 0.05, crab.z], [it.left - 0.05, crab.z], [crab.x, it.top - 0.05]];
    const far = ([a, b]) => Math.hypot(a - crab.x, b - crab.z) + (Math.abs(a) > act.wide + 0.6 || b > act.line.z ? 9 : 0);
    return ways.sort((a, b) => far(a) - far(b))[0];
  }
  if (crab.z >= it.low) return way(x, Math.max(z, it.low));
  if (crab.x >= it.right) return way(Math.max(x, it.right), z);
  if (crab.x <= it.left) return way(Math.min(x, it.left), z);
  return z <= it.top ? way(x, z) : [crab.x > (it.left + it.right) / 2 ? it.right + 0.05 : it.left - 0.05, Math.min(crab.z, it.top)];
}
const isUnder = (it) => crab.x > it.left && crab.x < it.right && crab.z > it.top && crab.z < it.low;
function stepCrab(dt, time) {
  if (!crab.isHeld) {
    // It does not like sticks, hands and water.
    const foe = hand.isDown ? hand : ghost.isOn ? stick : undefined;
    const edge = edgeOf(tide.front) + 0.5;
    act.wide ??= 3;
    const it = taken();
    if (it && isUnder(it)) {
      crab.go = around();
      crab.haste = 3;
    } else if (foe && Math.hypot(foe.x - crab.x, foe.z - crab.z) < 1 && !crab.isBusy) {
      const away = Math.sign(crab.x - foe.x) || 1;
      let x = crab.x + away * 2.1;
      if (Math.abs(x) > act.wide) x = crab.x - away * 3;
      crab.go = around(clamp(x, -act.wide, act.wide), clamp(crab.z + (Math.random() - 0.5) * 1.6, -1.5, act.line.z));
      crab.haste = 3;
      crab.isBusy = 1;
      noises.scuttle(crab.x * 0.14);
    } else if (edge > crab.z && crab.z < 5) {
      crab.go = around(crab.x + 0.4 * Math.sign(crab.x), Math.min(5.6, edge + 1));
      crab.haste = 2.6;
    } else if (!crab.go && (crab.rest -= dt) < 0) {
      crab.rest = 3 + Math.random() * 4;
      crab.haste = 0.55;
      crab.go = around(clamp(crab.x + (Math.random() - 0.5) * 3, -act.wide, act.wide), clamp(crab.z + (Math.random() - 0.5) * 0.9, -1.6, act.line.z));
    }
    crab.isBusy = Math.max(0, (crab.isBusy ?? 0) - dt * 1.6);
    if (crab.walked - steps > 0.13) {
      steps = crab.walked;
      for (const k of [-0.17, 0.17]) mark(crab.x + k, crab.z - 0.05, crab.x + k + 0.02, crab.z + 0.05, { radius: 0.022, depth: 0.014, rim: 0.002 });
    }
  }
  crab.wave = follow(crab.wave, crab.waves ? 1 : 0, dt, 6);
  crab.step(dt, time);
}

// ------------------------------------------------------------------------------------------------------------------ what lies there
let isLaid;
/** Puts everybody in their place, by what the window shows. */
function layOut() {
  const isFirst = !isLaid;
  isLaid = film.isTall ? "tall" : "wide";
  const keep = { eye: view.eye.clone(), at: view.at.clone(), fov: view.fov };
  Object.assign(view, viewOf("play"));
  camera.position.copy(view.eye);
  camera.fov = view.fov;
  camera.aspect = film.W / film.H;
  camera.lookAt(view.at);
  const on = (u, v) => groundAt(film.W * u, film.H * v);
  const tall = film.isTall;
  act.wide = Math.abs(on(tall ? 0.88 : 0.8, 0.6).x);
  // What the spoken line covers.
  act.line = { x: Math.abs(on(tall ? 0.97 : 0.71, 0.86).x), z: on(0.5, 0.79).z };
  const seat = tall ? on(0.8, 0.40) : on(0.845, 0.435);
  jonas.at = [seat.x, seat.z];
  jonas.turn = tall ? -0.55 : -0.7;
  (tall ? [[0.16, 0.335], [0.30, 0.325], [0.43, 0.345], [0.56, 0.33]] : [[0.24, 0.33], [0.33, 0.315], [0.375, 0.345], [0.62, 0.32]]).forEach(([u, v], i) => {
    const { x, z } = on(u, v);
    gulls[i].home = [x, z];
    gulls[i].turn = [0.6, -0.4, 2.2, -1.1][i];
  });
  if (!isFirst) {
    Object.assign(view, keep);
    return;
  }
  const free = on(tall ? 0.5 : 0.7, tall ? 0.74 : 0.66);
  Object.assign(crab, { x: free.x, z: free.z });
  const pen = on(tall ? 0.3 : 0.4, 0.55);
  Object.assign(stick, { x: pen.x, z: pen.z });
  const old = { radius: 0.05, depth: 0.036, rim: 0.034 };
  const draw = (lines, how) => {
    for (const line of lines) for (let i = 1; i < line.length; i++) mark(...line[i - 1], ...line[i], how);
  };
  {
    const a = tall ? on(0.27, 0.455) : on(0.165, 0.50);
    const size = tall ? 0.19 : 0.25;
    act.other = { x: a.x, z: a.z, size, how: old };
    const h = tall ? on(0.13, 0.415) : on(0.12, 0.425);
    draw(DRAWN.heart(h.x, h.z, tall ? 0.26 : 0.34), old);
    const d = tall ? on(0.27, 0.79) : on(0.16, 0.85);
    draw(DRAWN.dino(d.x, d.z, tall ? 0.34 : 0.52), { ...old, radius: 0.045 });
    const g = tall ? on(0.8, 0.775) : on(0.86, 0.81);
    draw(DRAWN.game(g.x, g.z, tall ? 0.34 : 0.52), { ...old, radius: 0.04 });
  }
  // Somebody went to the water, and came back in a hurry.
  const walk = (from, to, step, seed, isRun) => {
    const [dx, dz] = [to.x - from.x, to.z - from.z];
    const l = Math.hypot(dx, dz);
    const [ux, uz] = [dx / l, dz / l];
    for (let s = 0, k = 0; s < l; s += step, k++) {
      const side = k % 2 ? 1 : -1;
      const bend = Math.sin(s * 0.7 + seed) * 0.25;
      const [x, z] = [from.x + ux * s - uz * (side * 0.12 + bend), from.z + uz * s + ux * (side * 0.12 + bend)];
      mark(x - ux * 0.075, z - uz * 0.075, x - ux * 0.06, z - uz * 0.06, { radius: 0.043, depth: 0.028, rim: 0.008, rough: 0.4 });
      mark(x + ux * 0.03, z + uz * 0.03, x + ux * 0.055 + uz * side * 0.012, z + uz * 0.055 - ux * side * 0.012, { radius: 0.05, depth: isRun ? 0.036 : 0.026, rim: 0.010, rough: 0.4 });
      for (let t = 0; t < 5; t++) {
        const o = (t - 1.6) * 0.021 * side;
        const f = 0.128 - Math.abs(t - 1) * 0.008;
        mark(x + ux * f - uz * o, z + uz * f + ux * o, x + ux * (f + 0.004) - uz * o, z + uz * (f + 0.004) + ux * o, { radius: t === 0 ? 0.016 : 0.0115, depth: 0.02, rim: 0, rough: 0 });
      }
    }
  };
  walk(on(tall ? 0.62 : 0.3, 1.02), on(tall ? 0.72 : 0.44, 0.24), 0.46, 1, false);
  walk(on(tall ? 0.66 : 0.52, 0.25), on(tall ? 0.95 : 0.70, 1.04), 0.68, 2.4, true);
  // Three-toed feet at the edge of the water.
  for (let i = 0; i < 26; i++) {
    const { x, z } = on(0.12 + i * 0.022 + Math.sin(i) * 0.012, (tall ? 0.36 : 0.36) + Math.sin(i * 0.9) * 0.018);
    for (const a of [-0.55, 0, 0.55]) mark(x, z, x + Math.sin(a + 1.2) * 0.075, z - Math.cos(a + 1.2) * 0.075, { radius: 0.012, depth: 0.012, rim: 0.002, rough: 0 });
  }
  const middle = on(0.5, 0.62);
  scatter((x, z) => Math.hypot((x - middle.x) / (tall ? 1.8 : 3.4), (z - middle.z) / 1.7) > 1 && Math.hypot(x - seat.x, z - seat.z) > 0.9);
  act.middle = middle;
  Object.assign(view, keep);
}

const words = createWords(film, sound, SPOKEN);
const teller = createTeller(film, sound, words, times);
/** How long a line is spoken, for what has to happen at one of its words. */
const long = (key) => times[words.language][key];
/** The first line that the film writes by itself, in the language of the person. */
function laid(line) {
  const { x, z } = act.middle;
  const room = Math.abs(groundOf(0.5, 0.62).x - groundOf(film.isTall ? 0.95 : 0.80, 0.62).x) * 2;
  return lettering(line, x, z, Math.min(0.62, room / (widthOf(line) + 0.6)), { deep: film.isTall ? 1.3 : 1.45 });
}
/** Where the tower stands, and beside it, or on a phone in front of it, the place for a post. `deep`: how flat one sees the sand there. */
const TOWER = () => (film.isTall ? [0, -1.4] : [-2.6, -0.5]);
const POST = () => (film.isTall ? { x: 0, z: 3.2, wide: 6, high: 2.6, deep: 2.1 } : { x: 2.9, z: isLow() ? 0.5 : 0.9, wide: 5, high: 2.4, deep: 2.2 });
/** The same writing at the place for a post. */
function posted(lines) {
  const to = POST();
  const all = lines.flat();
  const [left, right, top, low] = [Math.min(...all.map(([x]) => x)), Math.max(...all.map(([x]) => x)), Math.min(...all.map(([, z]) => z)), Math.max(...all.map(([, z]) => z))];
  const tilt = to.deep / 1.45;
  const size = Math.min(to.wide / Math.max(0.5, right - left), to.high / Math.max(0.5, (low - top) * tilt), 1.6);
  return lines.map((line) => line.map(([x, z]) => [to.x + (x - (left + right) / 2) * size, to.z + (z - (top + low) / 2) * size * tilt]));
}
/** Like groundAt, but always as seen from the place where one writes. */
function groundOf(u, v) {
  const keep = [camera.position.clone(), camera.quaternion.clone(), camera.fov];
  const it = viewOf("play");
  camera.position.copy(it.eye);
  camera.fov = it.fov;
  camera.lookAt(it.at);
  const at = groundAt(film.W * u, film.H * v);
  camera.position.copy(keep[0]);
  camera.quaternion.copy(keep[1]);
  camera.fov = keep[2];
  return at;
}

export { act, crab, film, flyTo, ghost, ghostWrite, gulls, hand, isLow, jonas, laid, jumpTo, long, others, paper, pointAt, POST, posted, rays, rules, stick, teller, tide, TOWER, tower, ufo, words, written, grains, HIGH, WIDE };

