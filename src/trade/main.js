// Nothing Was Added. A square of ten wooden people, ten things, and one rule: it is swapped if both want to.
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { sound } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import { buildCrowd, LOOK, spots, uniforms as crowdKnows } from "./crowd.js";
import { createDays, createSquare, EVENING, GOODS, GRAMS, nextHand, PEOPLE, SHELL, SWAPS } from "./model.js";
import { createMusic } from "./music.js";
import { lastLoaf, pricebook } from "./pricebook.js";
import { lines } from "./lines.js";
import { buildHand, buildPeople, buildScale, buildTown, fly, folk, handsOf, items, knock, PILE, rings, scale, stepItems, stepPeople, stepScale } from "./square.js";
import { audience, camera, canvas, draw, fit, lens, paint, print, scene, sunSpot, warm, world } from "./stage.js";
import { loadToys } from "./toys.js";
import times from "./voice.json";

const { sin, cos, PI, hypot } = Math;
const [POTTER, BAKER, FISHER, YOU, COBBLER, BEEKEEPER, IDA, AMARA, FARMER, CHILD] = PEOPLE.map((_, i) => i);
const good = Object.fromEntries(GOODS.map((name, i) => [name, i]));
const orders = EVENING.orders.map((order) => [...order]);
const square = createSquare({ orders, caution: EVENING.caution });
const music = createMusic();
let crowd, hand, days, clouds = [];
let act = "star", isReady = false;

// ---------------------------------------------------------------- the eye

/** A phone held sideways: the steps on top and the line below leave little in between. */
const isLow = () => !film.isTall && film.H < 500;
/**
 * A shot: what it looks at, from which side and how steep, how much of the world has to fit in, and how the lens is set. `up` lifts what it looks
 * at by so much of the height of the picture, because the narrator's line stands at the bottom.
 */
const SHOTS = {
  you: () => ({ at: [-2.5, 1.95, 3.05], yaw: -0.7, pitch: 0.3, size: film.isTall ? [5.3, 8] : [8.2, 6.6], up: film.isTall ? 0.18 : 0.13, open: 2.0, tilt: 0.5 }),
  pair: () => ({ at: [2.5, 1.85, 3.05], yaw: 0.7, pitch: 0.32, size: film.isTall ? [5.3, 8] : [8.4, 6.8], up: film.isTall ? 0.18 : 0.14, open: 2.0, tilt: 0.5 }),
  loaves: () => ({ at: [3.5, 1.1, 2.8], yaw: 0.66, pitch: 0.4, size: film.isTall ? [6.6, 8] : [9, 6], up: film.isTall ? 0.16 : 0.15, open: 1.8, tilt: 0.5 }),
  square: () => ({ at: [0, 0.6, 0.2], yaw: 0, pitch: film.isTall ? 0.86 : 0.62, size: film.isTall ? [10.6, 14] : [13, isLow() ? 12.6 : 11.4], up: film.isTall ? 0.12 : isLow() ? 0.02 : 0.1, open: 0.8, tilt: 0.6 }),
  scale: () => ({ at: [0, 0, 0], yaw: 0.16, pitch: 0.08, size: film.isTall ? [10.4, 13.5] : [16, 12.4], up: film.isTall ? 0.15 : 0.15, open: 0.62, tilt: 0.06 }),
  wishes: () => ({ ...SHOTS.square(), at: [0, 1.5, 0.1], pitch: film.isTall ? 0.78 : 0.56, open: 0.5, tilt: 0.3 }),
  child: () => ({ at: [1.2, 1.7, 0.9], yaw: 0.25, pitch: 0.6, size: film.isTall ? [5.8, 7.6] : [10, isLow() ? 9.2 : 7.4], up: film.isTall ? 0.15 : isLow() ? 0.02 : 0.09, open: 1.6, tilt: 0.5 }),
  over: () => ({ at: [0, 0, 0], yaw: 0, pitch: 0.62, size: film.isTall ? [15, 24] : [25, 17], up: film.isTall ? 0.1 : 0.08, open: 1.4, tilt: 0.9 }),
};

const shotOf = (name) => (typeof name === "string" ? SHOTS[name]() : name);
const eye = { from: null, to: "you", k: 1, now: null, sway: 1 };
const spot = new THREE.Vector3();

function poseOf(shot) {
  const fov = ((shot.fov ?? 24) * PI) / 180, tall = 2 * Math.tan(fov / 2);
  const far = shot.far ?? Math.max(shot.size[1] / tall, shot.size[0] / (tall * (film.W / film.H)));
  const at = new THREE.Vector3(...shot.at), high = -(shot.up ?? 0) * tall * far;
  at.add(spot.set(-sin(shot.yaw) * sin(shot.pitch), cos(shot.pitch), -cos(shot.yaw) * sin(shot.pitch)).multiplyScalar(high));
  const from = new THREE.Vector3(sin(shot.yaw) * cos(shot.pitch), sin(shot.pitch), cos(shot.yaw) * cos(shot.pitch)).multiplyScalar(far).add(at);
  return { at, from, far, fov: shot.fov ?? 24, open: shot.open, tilt: shot.tilt, band: shot.band ?? 0.48 + (shot.up ?? 0), yaw: shot.yaw, pitch: shot.pitch };
}
function look() {
  const a = poseOf(shotOf(eye.to));
  if (eye.from && eye.k < 1) {
    const b = poseOf(shotOf(eye.from)), k = smoother(eye.k), far = b.far * (a.far / b.far) ** k;
    const at = b.at.clone().lerp(a.at, k), yaw = mix(b.yaw, a.yaw, k), pitch = mix(b.pitch, a.pitch, k);
    a.from.set(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)).multiplyScalar(far).add(at);
    for (const name of ["fov", "open", "tilt", "band"]) a[name] = mix(b[name], a[name], k);
    Object.assign(a, { at, far, yaw, pitch });
  }
  const t = film.time, s = isCalm ? 0 : eye.sway * a.far * 0.0035;
  camera.position.copy(a.from).add(new THREE.Vector3(sin(t * 0.31) * s, sin(t * 0.23 + 1) * s * 0.6, sin(t * 0.19 + 2) * s));
  camera.lookAt(a.at);
  camera.fov = a.fov;
  camera.near = Math.max(0.4, a.far * 0.03);
  camera.far = 1600;
  lens.focus.value = a.far;
  lens.open.value = a.open;
  lens.tilt.value = a.tilt;
  lens.band.value = a.band;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  eye.now = a;
}

async function goTo(shot, seconds) {
  eye.from = eye.k < 1 ? frozen() : eye.to;
  eye.to = shot;
  eye.k = 0;
  if (isCalm) {
    await film.during(0.5, (k) => (print.light.value = 1 - smooth(k)));
    eye.k = 1;
    return film.during(0.6, (k) => (print.light.value = smooth(k)));
  }
  const mine = (eye.turn = (eye.turn ?? 0) + 1);
  return film.during(seconds, (k) => mine === eye.turn && (eye.k = k));
}
const frozen = () => {
  const { at, yaw, pitch, far, fov, open, tilt, band } = eye.now;
  return { at: at.toArray(), yaw, pitch, far, size: [1, 1], fov, open, tilt, band };
};
const onScreen = (v) => (spot.copy(v).project(camera), { x: (spot.x * 0.5 + 0.5) * film.W, y: (0.5 - spot.y * 0.5) * film.H });

// ---------------------------------------------------------------- swapping

const pan = (person) => clamp(person.at.x / 5, -0.8, 0.8);
const middle = (i) => handsOf(folk[i], new THREE.Vector3());
const itemOf = (i) => items[square.holds[i]];
let swaps = 0, noes = 0, handed = 0;
const onAir = () => items.reduce((sum, one) => sum + (one.held || one.flight ? GRAMS[one.name] * (one.flight ? Math.sin(clamp(one.flight.t) * PI) : 1) : 0), 0);

function cheer(i, much = 1) {
  const p = folk[i];
  p.hopping = 3.4 * much;
  p.hop = 0.001;
  p.yes = 1;
}
/** Both let go, both things fly, both are caught. Gives back the time until they land. */
function trade(i, j, { seconds = 0.62, quiet = false, run = false } = {}) {
  const [a, b] = [itemOf(i), itemOf(j)];
  if (!square.swap(i, j)) return false;
  swaps++;
  a.holder = j;
  b.holder = i;
  const fast = isCalm ? seconds * 1.4 : seconds;
  const land = (one, who) => () => {
    folk[who].glad = square.glad(who);
    cheer(who, run ? 0.8 : 1);
    one.shine = 1;
    knock(run ? 0.4 : 1);
    spark(middle(who), 9 + folk[who].glad * 8);
  };
  const long = middle(i).distanceTo(middle(j));
  fly(a, fast * 0.94, land(a, j), { high: 0.9 + long * 0.16, bend: 0.55 });
  fly(b, fast * 1.06, land(b, i), { high: 1.25 + long * 0.2, bend: -0.55 });
  music.whoosh(pan(folk[i]), fast);
  if (!quiet) void film.wait(fast).then(() => music.fits((pan(folk[i]) + pan(folk[j])) / 2));
  const isShell = a.i === SHELL || b.i === SHELL;
  if (isShell) (handed++, void film.wait(fast * 0.95).then(() => music.hand(handed - 1, pan(folk[a.i === SHELL ? j : i]))));
  return fast * 1.06;
}

/** Somebody sees what they would rather have: they look and lean over, and it comes to their mind. */
function long(i, what, seconds) {
  const p = folk[i];
  // A little towards us as well, or one would only see the back of the head.
  p.gaze = items[what].mesh.position.clone().lerp(camera.position, 0.11);
  p.gazeUntil = film.time + seconds;
  p.longing = 1;
  hop(i, 1.9);
  think(i, seconds, what);
  music.wants(i, pan(p));
  void film.wait(seconds).then(() => (p.longing = 0));
}
function hop(i, much = 2.2) {
  folk[i].hopping = much;
  folk[i].hop = 0.001;
}
function watch(i, thing, seconds) {
  folk[i].gaze = thing.mesh?.position ?? thing.at;
  folk[i].gazeUntil = film.time + seconds;
}
/** i holds out to j what they have. Nobody has to: who does not want it shakes their head, and the thing goes home. */
async function offer(i, j, seconds = 0.85) {
  const one = itemOf(i), from = middle(i);
  one.held = true;
  one.at.copy(one.mesh.position);
  music.lift(pan(folk[i]));
  for (const k of [i, j]) watch(k, one, seconds + 1);
  await film.during(seconds, (k) => {
    one.at.lerpVectors(from, middle(j).add(spot.set(0, 0.6, 0.3)), smoother(k) * 0.72).add(spot.set(0, 0.35 + sin(k * PI) * 0.7, 0.3));
  });
  await film.wait(0.15);
  one.held = false;
  if (square.fits(i, j)) return trade(i, j);
  if (!square.agrees(j, i)) folk[j].no = 1;
  else folk[i].no = 1;
  noes++;
  music.no(pan(folk[j]));
  fly(one, 0.5, () => knock(0.4), { high: 0.4, bend: 0, spins: 0 });
}

// ---------------------------------------------------------------- what somebody has in mind: a little cloud with the thing in it

function buildClouds(toys) {
  clouds = folk.map((p) => {
    const group = new THREE.Group(), skin = { defines: { LIVELY: "" } };
    const back = new THREE.Mesh(toys.cloud, paint({ glad: 1, isGhost: 1, lift: 0.12 }, skin));
    const drops = [[0.02, -0.56, 0.1], [0.0, -0.76, 0.065]].map(([x, y, r]) => {
      const drop = new THREE.Mesh(toys.cloud, back.material);
      drop.position.set(x, y, 0);
      drop.scale.setScalar(r * 1.7);
      return drop;
    });
    const wish = new THREE.Mesh(toys.jug, paint({ glad: 1, lift: 0.25 }, skin));
    wish.position.set(0, -0.02, 0.22);
    // What they do not want has a brush stroke through it.
    const cross = new THREE.Group();
    for (const turn of [-1, 1]) {
      const stroke = new THREE.Mesh(toys.salt, paint({ glad: 1, lift: 0.5 }, { ground: { head: "", body: "c = vec3(.62,.035,.02); rough = .7; coat = .1; shade = 1.; life = 1.;" } }));
      stroke.scale.set(2.7, 0.3, 0.3);
      stroke.rotation.z = turn * 0.72;
      cross.add(stroke);
    }
    cross.position.set(0, -0.04, 0.62);
    group.add(back, wish, cross, ...drops);
    group.visible = false;
    scene.add(group);
    return { group, wish, cross, person: p, size: 0, until: -1, good: 0 };
  });
  for (const cloud of clouds) cloud.toys = toys;
}
function think(i, seconds, good = square.wish(i), isWanted = true) {
  Object.assign(clouds[i], { until: film.time + seconds, good, isWanted });
}
function stepClouds(dt) {
  for (const cloud of clouds) {
    const isShown = film.time < cloud.until;
    cloud.size = follow(cloud.size, isShown ? 1 : 0, dt, isShown ? 9 : 12);
    cloud.group.visible = cloud.size > 0.02;
    if (!cloud.group.visible) continue;
    if (isShown) (cloud.wish.geometry = cloud.toys[GOODS[cloud.good]]), (cloud.cross.visible = !cloud.isWanted);
    const p = cloud.person;
    cloud.group.position.set(p.at.x + 0.02, (3.3 + (["baker", "potter", "amara"].includes(p.name) ? 0.24 : 0)) * p.look.small + sin(film.time * 1.4 + p.phase) * 0.04, p.at.z);
    cloud.group.quaternion.copy(camera.quaternion);
    cloud.group.scale.setScalar(cloud.size * (0.92 + 0.34 * clamp((eye.now.far - 16) / 10)));
    cloud.wish.rotation.set(0.1, sin(film.time * 0.9 + p.phase) * 0.45 + 0.2, 0);
    cloud.wish.scale.setScalar(1.12);
  }
}

// ---------------------------------------------------------------- dust of gold, and the path of the shell

const DUST = 700;
const dust = (() => {
  const geometry = new THREE.BufferGeometry();
  const at = new Float32Array(DUST * 3), life = new Float32Array(DUST * 2), way = new Float32Array(DUST * 3);
  geometry.setAttribute("position", new THREE.BufferAttribute(at, 3));
  geometry.setAttribute("life", new THREE.BufferAttribute(life, 2));
  const material = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { high: { value: 800 } },
    vertexShader: "attribute vec2 life; varying float k; uniform float high; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); k = life.x; gl_Position = projectionMatrix * p; gl_PointSize = life.x > 0. ? max(1.2, life.y * high * projectionMatrix[1][1] / -p.z) : 0.; }",
    fragmentShader: "varying float k; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(3.4, 1.9, .62) * smoothstep(1., .1, r) * min(1., k * 2.2), 1.); }",
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);
  return { geometry, at, life, way, next: 0, material };
})();
function spark(from, count) {
  for (let n = 0; n < count; n++) {
    const i = (dust.next = (dust.next + 1) % DUST), a = Math.random() * 6.28, r = 0.4 + Math.random() * 1.2;
    dust.at.set([from.x, from.y + 0.1, from.z], i * 3);
    dust.way.set([cos(a) * r, 1 + Math.random() * 1.9, sin(a) * r], i * 3);
    dust.life.set([0.8 + Math.random() * 0.9, 0.009 + Math.random() * 0.012], i * 2);
  }
}
function stepDust(dt) {
  for (let i = 0; i < DUST; i++) {
    if (dust.life[i * 2] <= 0) continue;
    dust.life[i * 2] -= dt;
    dust.way[i * 3 + 1] -= dt * 2.3;
    for (let m = 0; m < 3; m++) (dust.way[i * 3 + m] *= Math.exp(-dt * 1.3)), (dust.at[i * 3 + m] += dust.way[i * 3 + m] * dt);
  }
  dust.geometry.attributes.position.needsUpdate = dust.geometry.attributes.life.needsUpdate = true;
}
const TRAIL = 220;
const trail = (() => {
  const geometry = new THREE.BufferGeometry(), at = new Float32Array(TRAIL * 6), side = new Float32Array(TRAIL * 4), index = [];
  for (let i = 0; i < TRAIL - 1; i++) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  geometry.setAttribute("position", new THREE.BufferAttribute(at, 3));
  geometry.setAttribute("side", new THREE.BufferAttribute(side, 2));
  geometry.setIndex(index);
  const material = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { much: { value: 0 } },
    vertexShader: "attribute vec2 side; varying vec2 s; void main(){ s = side; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
    fragmentShader: "varying vec2 s; uniform float much; void main(){ float e = 1. - s.x * s.x; gl_FragColor = vec4(vec3(2.6, 1.35, .42) * e * e * s.y * s.y * much, 1.); }",
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  return { geometry, at, side, material, points: [], much: 0 };
})();
function stepTrail(dt) {
  trail.material.uniforms.much.value = follow(trail.material.uniforms.much.value, trail.much, dt, 2.5);
  const here = items[SHELL].mesh.position, last = trail.points.at(-1);
  if (trail.much > 0 && (!last || last.at.distanceTo(here) > 0.07)) trail.points.push({ at: here.clone(), age: 0 });
  for (const point of trail.points) point.age += dt;
  while (trail.points.length > TRAIL || trail.points[0]?.age > 4.2) trail.points.shift();
  const { points } = trail, way = new THREE.Vector3(), to = new THREE.Vector3();
  for (let i = 0; i < TRAIL; i++) {
    const point = points[Math.min(i, points.length - 1)];
    if (!point) continue;
    const next = points[Math.min(i + 1, points.length - 1)];
    way.subVectors(next.at, point.at);
    to.subVectors(camera.position, point.at).cross(way).normalize().multiplyScalar(0.075 * (0.3 + 0.7 * clamp(1 - point.age / 4.2)));
    if (!Number.isFinite(to.x)) to.set(0, 0, 0);
    trail.at.set([point.at.x + to.x, point.at.y + to.y, point.at.z + to.z, point.at.x - to.x, point.at.y - to.y, point.at.z - to.z], i * 6);
    const k = i < points.length ? clamp(1 - point.age / 4.2) : 0;
    trail.side.set([-1, k, 1, k], i * 4);
  }
  trail.geometry.attributes.position.needsUpdate = trail.geometry.attributes.side.needsUpdate = true;
}

// ---------------------------------------------------------------- every step

let gazeAt = 0;
const asleep = (i) => folk[i].skin.head.uniforms.asleep.value > 0.5;
function lookAround() {
  for (const p of folk) {
    if (film.time < (p.gazeUntil ?? 0) || asleep(p.i)) continue;
    p.gazeUntil = film.time + 1.2 + ((p.phase * 31 + film.time * 7) % 2.6);
    const r = (p.phase * 13 + film.time * 3.7) % 1;
    p.gaze = p.glad < 0.95 && r < 0.62 ? items[square.wish(p.i)].mesh.position : r < 0.8 ? itemOf(p.i).mesh.position : folk[(p.i * 3 + Math.floor(film.time)) % 10].at.clone().setY(1.5);
  }
}
let beatAt = 0;
function step(dt, time) {
  if (!crowd) return;
  world.time.value = time;
  for (const p of folk) itemOf(p.i).lift = follow(itemOf(p.i).lift, p.reach * 0.5, dt, 9);
  if (time > gazeAt) ((gazeAt = time + 0.12), lookAround());
  stepPeople(dt, time);
  stepItems(dt, time);
  stepScale(dt, square.grams() - onAir());
  stepClouds(dt);
  stepDust(dt);
  stepTrail(dt);
  if (crowd.isOn) {
    beatAt += dt * 3.1;
    while (beatAt >= 1) ((beatAt -= 1), crowd.beat());
    crowd.update(dt);
  }
  music.glad = folk.map((p) => p.shown);
  music.step(dt);
  if (hand.group.visible) stepHand(dt);
}

/** One beat of the days after: the rings go on by one place, as a clock does, and whoever fits swaps. */
async function clockwork(until) {
  for (let n = 1; !until(); n++) {
    const beat = 60 / music.pace;
    const [a0, b0] = [rings[1].userData.turn, rings[2].userData.turn];
    if (act === "clock") sound.note("wood", n % 2 ? 90 : 83, { loud: 0.1, wet: 0.2 });
    const pairs = days.step();
    pairs.forEach(([i, j], k) => void film.wait(beat * (0.05 + k * 0.12)).then(() => run(i, j, beat * 0.9)));
    folk.forEach((p) => (p.glad = days.glad(p.i)));
    await film.during(beat, (k) => {
      const e = isCalm ? k : smoother(clamp(k * 1.7));
      rings[1].userData.turn = a0 - e * (PI / 8);
      rings[2].userData.turn = b0 + e * (PI / 12);
      rings[1].rotation.y = rings[1].userData.turn;
      rings[2].rotation.y = rings[2].userData.turn;
    });
  }
}

/** The things of a swap that the model has already made. */
function run(i, j, seconds) {
  for (const who of [i, j]) {
    const one = items[square.holds[who]];
    if (one.holder === who) continue;
    one.holder = who;
    fly(one, seconds, () => ((one.shine = 1), cheer(who, 0.75), spark(middle(who), 6)), { high: 1.5 + (who === i ? 0.5 : 0), bend: who === i ? 0.8 : -0.8 });
  }
  if (act === "clock") {
    const c = music.chord();
    sound.note("wood", c[4 + (i % 4)], { loud: 0.2, pan: pan(folk[i]), wet: 0.4 });
    sound.note("pluck", c[3 + (j % 4)] + 12, { loud: 0.13, pan: pan(folk[j]), late: 0.05, wet: 0.5 });
  }
}

// ---------------------------------------------------------------- what stands in the picture

/** Words that belong to a thing in the picture: `put` says where the thing is, `lines` what stands there, read again when the language changes. */
const labels = [];
function label(put, lines, className = "") {
  const box = Object.assign(document.createElement("p"), { className: `tag ${className}` });
  document.body.append(box);
  const one = { box, put, lines };
  labels.push(one);
  fill(one);
  layLabels();
  requestAnimationFrame(() => requestAnimationFrame(() => one.isGone || box.classList.add("shown")));
  return one;
}
function fill({ box, lines }) {
  box.replaceChildren(...lines().map((text, i) => Object.assign(document.createElement(i ? "small" : "b"), { textContent: text })));
}
function quiet(...all) {
  for (const one of all) {
    if (!one || one.isGone) continue;
    one.isGone = true;
    one.box.classList.remove("shown");
    setTimeout(() => (one.box.remove(), labels.splice(labels.indexOf(one), 1)), 700);
  }
}
function layLabels() {
  for (const { box, put } of labels) {
    const { x, y } = put(), half = box.offsetWidth / 2 + 10;
    box.style.transform = `translate(${clamp(x, half, Math.max(half, film.W - half)).toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
  }

}
/** In front of somebody's feet, a little lower than they are. */
const atFeet = (i) => () => {
  const { x, y } = onScreen(spot.copy(folk[i].at).setY(-0.1));
  return { x, y: y + Math.min(34, film.H * 0.045) };
};

// ---------------------------------------------------------------- the last looks

const sunHome = world.sunTo.value.clone(), sunLate = new THREE.Vector3(-0.762, 0.10, 0.64).normalize();
/** `much`: how bright the sun is. In front of our square it shines straight onto the hand, and full light would bleach it. */
function setEvening(k, much = 1) {
  world.evening.value = k;
  world.sunTo.value.copy(sunHome).lerp(sunLate, k).normalize();
  world.sunIs.value.setRGB(mix(3.5, 5.0, k), mix(2.42, 2.5, k), mix(1.36, 0.92, k)).multiplyScalar(much);
  world.skyIs.value.setRGB(mix(0.27, 0.34, k), mix(0.37, 0.28, k), mix(0.56, 0.34, k));
  print.warmth.value = k;
}
const sideways = new THREE.Quaternion();
const handAt = { up: 0, wanted: 0 };
function stepHand(dt) {
  handAt.up = follow(handAt.up, handAt.wanted, dt, 1.7);
  const { group } = hand;
  group.position.set(...hand.place.at).add(spot.set(0, (handAt.up - 1) * 5.2 + sin(film.time * 0.9) * 0.03, 0));
  // Seen from the camera it is held out in the same way at both places.
  group.rotation.set(0.3 + (1 - handAt.up) * 0.5, AWAY + 0.95 + sin(film.time * 0.5) * 0.02, 0.05);
  group.quaternion.premultiply(sideways.setFromAxisAngle(camera.up, hand.place.yaw - LATER.yaw));
}
const AWAY = Math.atan2(-LOOK.x, -LOOK.z); // the side from which one looks at the sun
/** The hand comes up twice: in front of our square, and later in front of all the others. */
const EARLIER = { at: [3.1, 3.4, 19.7], yaw: 0.06, behind: new THREE.Vector3(-0.16, 0, -0.99) };
const LATER = { at: [LOOK.x * -20, 3.4, LOOK.z * -20], yaw: AWAY - 0.1, behind: LOOK };
function show(place) {
  hand.place = place;
  hand.group.visible = true;
  handAt.up = 0;
  handAt.wanted = 1;
}

/** The square in the front of the last look. Its people are carved as ours are. */
function findNeighbour() {
  const list = spots.map((one, m) => ({ ...one, m })).filter((one) => one.far < 62 && (one.x * LOOK.x + one.z * LOOK.z) / one.far > 0.55).sort((a, b) => a.far - b.far);
  const [near] = list, right = (one) => (one.x - near.x) * cos(AWAY) - (one.z - near.z) * sin(AWAY);
  const beside = list.filter((one) => right(one) > 6).sort((a, b) => hypot(a.x - near.x, a.z - near.z) - hypot(b.x - near.x, b.z - near.z))[0] ?? near;
  crowd.carve(near.m, beside.m);
}

Object.assign(SHOTS, {
  horizon: () => ({ at: [LOOK.x * 62, 0, LOOK.z * 62], yaw: AWAY - (film.isTall ? 0.13 : 0.17), pitch: film.isTall ? 0.20 : 0.165, size: [1, 1], far: film.isTall ? 108 : 97, open: 0.07, tilt: 0.16, band: 0.42, fov: film.isTall ? 44 : 34 }),
  hand: () => ({ at: [hand.place.at[0], hand.place.at[1] + 0.4, hand.place.at[2]], yaw: hand.place.yaw, pitch: 0.50, size: film.isTall ? [3.4, 5.6] : [5.8, 3.9], up: film.isTall ? 0.14 : 0.13, open: 1.1, tilt: 0.05, band: 0.5, fov: 28 }),
});

// ---------------------------------------------------------------- the film

const film = createFilm({
  step,
  draw(dt) {
    look();
    // The sun only looks at what is in the picture, so that its shadows are sharp there.
    const isHand = eye.to === "hand" && eye.k > 0.5, isFar = !isHand && (eye.to === "horizon" || eye.from === "horizon" || (eye.to === "hand" && hand.place === LATER));
    sunSpot.reach = isHand ? 26 : isFar ? 78 : eye.to === "over" ? 13 + eye.k * 6 : 11.5;
    if (isHand) sunSpot.at.set(hand.place.at[0], 0, hand.place.at[2]).addScaledVector(hand.place.behind, 12);
    else if (isFar) sunSpot.at.copy(camera.position).setY(0).addScaledVector(LOOK, 62);
    else sunSpot.at.set(0, -0.5, 0);
    layLabels();
    if (film.isBlind) return;
    dust.material.uniforms.high.value = film.H * film.ratio;
    draw(dt);
  },
  resize: fit,
  lowest: 0.5,
});
const words = createWords(film, sound, lines, () => queueMicrotask(name));
const teller = createTeller(film, sound, words, times);
const { tell } = teller;
function name() {
  if (!words.of) return;
  labels.forEach(fill);
}
/** Kept when the narrator has said so much of a line. */
const said = (key, part) => film.wait(times[words.language][key] * part);
const STEPS = ["s1", "s2", "s3"];
const settle = () => film.until(() => !items.some((one) => one.flight), 4);
const shows = (key) => () => [].concat(words.of(key));

/** Somebody has bread and needs shoes, and the shoemaker is not hungry. */
async function shoes() {
  act = "shoes";
  teller.ready("shoes", "swap", "richer");
  setAsleep(1);
  sound.mood("open", { loud: 0.16, open: 520 });
  for (const [a, b] of [[YOU, COBBLER], [COBBLER, YOU]]) watch(a, { at: folk[b].at.clone().setY(1.5).lerp(camera.position, 0.1) }, 3);
  const line = tell("shoes", { rest: 0.7 });
  const tags = [label(atFeet(YOU), shows("you"))];
  itemOf(YOU).shine = 1.2;
  hop(YOU, 1.9);
  await said("shoes", 0.2);
  long(YOU, good.boots, 7);
  await said("shoes", 0.17);
  tags.push(label(atFeet(COBBLER), shows("shoemaker")));
  itemOf(COBBLER).shine = 1.2;
  await said("shoes", 0.2);
  // Bread is held out to him, and he shakes his head.
  think(COBBLER, 4.6, good.bread, false);
  void offer(YOU, COBBLER);
  await line;
  quiet(...tags);
  for (const i of [YOU, COBBLER]) clouds[i].until = 0;
}
/** They exchange glances before they exchange goods. */
async function swap() {
  act = "swap";
  sound.mood("warm", { loud: 0.2, open: 620, seconds: 2 });
  void goTo("pair", 2.6);
  await film.wait(0.9);
  const line = tell("swap", { rest: 0.5 });
  long(POTTER, good.loaf, 2.6);
  await film.wait(0.9);
  long(BAKER, good.jug, 2.6);
  await film.wait(0.4);
  think(POTTER, 3, good.loaf);
  think(BAKER, 3, good.jug);
  await film.wait(Math.max(0.45, teller.at("swap", words.language === "de" ? "Beide" : "They look") - 1.3));
  for (const i of [POTTER, BAKER]) (folk[i].longing = 0), (clouds[i].until = 0);
  trade(POTTER, BAKER, { seconds: 1.05 });
  music.loud = 0.9;
  await settle();
  for (const i of [POTTER, BAKER]) (folk[i].dance = 2.6), watch(i, { at: camera.position }, 2.6);
  spark(middle(POTTER), 16);
  spark(middle(BAKER), 16);
  await line;
  await film.wait(0.5);
}
/** The scale under the square shows what it has shown before. */
async function richer() {
  act = "richer";
  teller.ready("why", "edge", "stepOne", "stepTwo");
  const seen = goTo("scale", 2.6);
  await film.wait(1.7);
  const line = tell("richer", { rest: 0.7 });
  void film.wait(0.7).then(() => (knock(2.2), sound.thump({ note: 40, loud: 0.4, seconds: 0.5 })));
  const tag = label(() => {
    const { x, y } = onScreen(spot.set(0, film.isTall ? -5.1 : -3, 0.7)), far = onScreen(spot.set(1.5, -3, 0.7)).x - onScreen(spot.set(0, -3, 0.7)).x;
    return film.isTall ? { x, y } : { x: x + far + 118, y };
  }, shows("weighs"));
  await seen;
  await said("richer", 0.18);
  for (const [n, i] of [POTTER, BAKER].entries()) {
    cheer(i, 1.15);
    folk[i].dance = 3.4;
    watch(i, { at: camera.position }, 4);
    spark(middle(i), 14);
    sound.note("wood", [69, 74][n], { loud: 0.3, pan: pan(folk[i]), wet: 0.4 });
    sound.note("glass", [81, 86][n], { loud: 0.05, pan: pan(folk[i]), wet: 0.8 });
    knock(0.5);
    await film.wait(0.4);
  }
  await line;
  quiet(tag);
}
/** Twenty loaves on one side, one loaf on the other. */
async function why() {
  act = "why";
  void goTo("loaves", 2.6);
  await film.wait(1.3);
  const line = tell("why", { rest: 0.6 });
  await said("why", 0.36);
  const tags = [label(atFeet(BAKER), shows("baker"))];
  watch(BAKER, { at: PILE }, 5);
  await said("why", 0.08);
  tags.push(label(() => onScreen(spot.copy(PILE).setY(1.75)), shows("twenty")));
  await said("why", 0.18);
  tags.push(label(atFeet(POTTER), shows("hungry")));
  watch(POTTER, itemOf(POTTER), 5);
  folk[POTTER].longing = 1;
  itemOf(POTTER).shine = 1.6;
  hop(POTTER, 2.4);
  sound.note("glass", 81, { loud: 0.08, wet: 0.9, pan: 0.2 });
  await said("why", 0.2);
  itemOf(POTTER).shine = 1.2;
  spark(middle(POTTER), 14);
  await line;
  folk[POTTER].longing = 0;
  quiet(...tags);
}
async function both() {
  act = "both";
  teller.steps(STEPS, 1);
  void goTo("square", 2.8);
  await film.wait(0.7);
  const line = tell("stepOne", { rest: 0.5 }), [, [a, b]] = SWAPS;
  long(a, square.holds[b], 2.2);
  long(b, square.holds[a], 2.2);
  await film.wait(1.7);
  trade(a, b, { seconds: 0.9 });
  await line;
  await settle();
}
/** Everybody else wants what somebody has who wants something else. */
async function stuck() {
  act = "stuck";
  teller.ready("stepThree", "money");
  teller.steps(STEPS, 2);
  void goTo("wishes", 2.6);
  void film.during(6, (k) => ((music.loud = mix(0.9, 0, smooth(k))), (world.cloud.value = smooth(k) * 0.75)));
  sound.mood("tense", { loud: 0.2, open: 420, seconds: 2.5 });
  const line = tell("stepTwo", { rest: 0.6 });
  // Four who go round in a ring, and nobody can begin.
  for (const [n, i] of [YOU, COBBLER, AMARA, FARMER, BEEKEEPER].entries()) {
    think(i, 11 - n * 0.3);
    folk[i].longing = 0;
    watch(i, items[square.wish(i)], 3);
    sound.note("wood", 69 - n * 2, { loud: 0.13, pan: pan(folk[i]), wet: 0.3 });
    await film.wait(0.22);
  }
  await said("stepTwo", 0.2);
  await offer(YOU, COBBLER, 0.8);
  void offer(FARMER, BEEKEEPER, 0.8);
  await film.wait(0.8);
  await offer(COBBLER, AMARA, 0.8);
  await line;
  // Nothing moves any more.
  sound.hush(0.8);
  music.loud = 0;
  await film.wait(1.1);
  for (const cloud of clouds) cloud.until = 0;
}
/** The shell goes on to whoever takes it and has what its owner would like best. Nobody but the rules in model.js says who that is. */
const pass = (how) => {
  const { from, to } = nextHand(square);
  return trade(from, to, how);
};
/** The child wakes up and has a shell. */
async function shell() {
  act = "shell";
  void goTo("child", 2.4);
  await film.wait(0.8);
  folk[FARMER].squashing -= 2;
  music.cluck();
  await film.wait(0.7);
  setAsleep(0);
  hop(CHILD);
  watch(CHILD, items[good.hen], 4);
  think(CHILD, 2.4, good.hen);
  sound.note("glass", 86, { loud: 0.06, wet: 1 });
  sound.mood("night", { loud: 0.14, open: 480, seconds: 3 });
  const tag = label(() => { const { x, y } = onScreen(items[SHELL].mesh.position); return { x, y: y + film.H * (film.isTall ? 0.055 : 0.085) }; }, shows("shell"));
  items[SHELL].shine = 1.4;
  await film.wait(0.9);
  teller.steps(STEPS, 3);
  const line = tell("stepThree", { rest: 0.4 });
  await said("stepThree", 0.09);
  trail.much = 1;
  clouds[CHILD].until = 0;
  await film.wait(pass({ seconds: 1.1 }));
  await said("stepThree", 0.08);
  // She has no use for it. But she sees who has what she would like.
  think(FARMER, times[words.language].stepThree * 0.24, SHELL, false);
  watch(FARMER, items[SHELL], 1.5);
  folk[FARMER].no = 1;
  await said("stepThree", 0.27);
  watch(FARMER, items[good.honey], 3);
  long(BEEKEEPER, SHELL, 2);
  void goTo("square", 2.6);
  await said("stepThree", 0.12);
  pass({ seconds: 0.95, run: true });
  think(YOU, 2, SHELL);
  await film.wait(1.35);
  quiet(tag);
  pass({ seconds: 1.1, run: true });
  await line;
  await settle();
  // And now the shoemaker takes what is held out to him.
  teller.noSteps();
  void goTo("you", 1.7);
  think(YOU, 2.2, good.boots);
  await film.wait(1.4);
  watch(COBBLER, items[SHELL], 2);
  pass({ seconds: 1.15 });
  await settle();
  folk[YOU].dance = 3;
  spark(middle(YOU), 26);
  const mine = label(atFeet(YOU), shows("mine"));
  crowd.isOn = true;
  void film.during(4, (k) => (world.cloud.value = 0.75 * (1 - smooth(k))));
  await film.wait(2.1);
  quiet(mine);
  void goTo("square", 2);
  await film.wait(0.9);
  pass({ seconds: 0.9, run: true });
  await settle();
}
/** The whole square starts to move. */
async function money() {
  act = "clock";
  teller.ready("money", "pairs", "prices", "good", "take", "next");
  sound.hush(0.1);
  for (const p of folk) watch(p.i, items[SHELL], 2);
  // One breath in which nothing moves.
  await film.wait(1.2);
  days = createDays(square, orders);
  folk.forEach((p) => ((p.glad = 1), cheer(p.i, 1.35)));
  sound.thump({ note: 38, loud: 0.95, seconds: 1.6 });
  sound.air({ from: 300, to: 5200, seconds: 1.5, loud: 0.12, wet: 0.8, attack: 0.3 });
  folk.forEach((p) => spark(p.at.clone().setY(1), 22));
  print.light.value = 1.35;
  void film.during(1.6, (k) => (print.light.value = mix(1.35, 1, smooth(k))));
  sound.mood("home", { loud: 0.5, open: 1500, seconds: 0.4 });
  music.pace = 112;
  music.loud = 1;
  music.drum = 1;
  music.theme(60 / 112);
  void clockwork(() => act === "end");
  await film.wait(3.2);
  const tag = label(() => { const { x, y } = onScreen(items[SHELL].mesh.position); return { x, y: y - film.H * 0.055 }; }, shows("coin"), "gold");
  const line = tell("money", { rest: 0.9 });
  await film.wait(1.6);
  void goTo("over", 6.5);
  void sound.cue("pairs");
  await line;
  quiet(tag);
}

/** One loaf less can change the decision. */
async function margin() {
  act = "margin";
  const shot = lastLoaf(film, words);
  await shot.fade(1);
  const cue = teller.at("edge", words.language === "de" ? "letztes" : "last loaf");
  const line = tell("edge", { rest: 0.9 });
  void sound.cue("crust", { late: cue, level: 0.75 });
  await film.during(Math.max(1.75, cue + 0.84), (k) => (shot.state.gone = k));
  await film.during(1.45, (k) => (shot.state.focus = smooth(k)));
  await line;
  await shot.fade(0);
  shot.remove();
}

async function quotes() {
  act = "pairs";
  void film.during(1.5, (k) => ((music.loud = 1 - smooth(k) * 0.84), (music.drum = 1 - smooth(k))));
  const shot = pricebook(film, words);
  film.comparisons = shot.example;
  const { state } = shot;
  await shot.fade(1);
  const at = (key, de, en) => teller.at(key, words.language === "de" ? de : en);
  const pairs = tell("pairs", { rest: 0.92 });
  await film.wait(0.45);
  await film.during(Math.max(1.2, at("pairs", "fünfundvierzig", "forty-five") - 0.36), (k) => (state.threads = k));
  void sound.cue("wood", { level: 0.43 });
  await pairs;
  act = "prices";
  const prices = tell("prices", { rest: 1.45 });
  const a = at("prices", "Zwei Muscheln", "Two shells");
  const b = at("prices", "sechs", "six");
  const d = at("prices", "Also drei", "That’s three");
  await film.during(a, (k) => (state.quotes = smooth(k * 1.74)));
  void film.during(0.43, (k) => (state.bread = smooth(k)));
  await film.wait(b - a);
  void film.during(0.43, (k) => (state.jug = smooth(k)));
  await film.wait(d - b);
  void sound.cue("wood", { level: 0.6 });
  await film.during(0.86, (k) => (state.equal = smooth(k)));
  await prices;
  await shot.fade(0);
  shot.remove();
}
/** The shell in a hand: what makes it good for this. */
async function keeps() {
  act = "good";
  void film.during(4.5, (k) => setEvening(0.85 * smoother(k), mix(1, 0.62, smoother(k))));
  void film.during(2, (k) => (music.loud = 0.16 + smooth(k) * 0.14));
  sound.mood("open", { loud: 0.35, open: 800, seconds: 2 });
  show(EARLIER);
  void goTo("hand", 3);
  await film.wait(1.7);
  const line = tell("good", { rest: 0.8 });
  const at = (x, y) => () => { const { x: a, y: b } = onScreen(hand.shell.getWorldPosition(spot)), high = film.isTall ? film.W * 0.72 : film.H; return { x: a + x * high, y: b + y * high }; };
  const tags = [];
  let elapsed = 0;
  const cues = [["haltbar", "should last", "lasts", -0.37, -0.16], ["schwer", "hard to make", "nobody", 0, -0.29], ["selten", "rare", "rare", 0.37, -0.16]];
  for (const [n, [de, en, key, x, y]] of cues.entries()) {
    const mark = teller.at("good", words.language === "de" ? de : en);
    await film.wait(Math.max(0, mark - elapsed));
    elapsed = mark;
    tags.push(label(film.isTall ? at(0, -0.66 + n * 0.155) : at(x, y), shows(key)));
    sound.note("glass", [74, 78, 81][n], { loud: 0.09, wet: 0.9 });
  }
  await line;
  quiet(...tags);
}
/** Many squares, and people who have never seen each other. */
async function strangers() {
  act = "take";
  findNeighbour();
  void film.during(7, (k) => setEvening(mix(0.85, 1, smoother(k)), mix(0.62, 1, smoother(k))));
  void film.during(6, (k) => {
    crowdKnows.facing.value = smoother(k) * AWAY;
    for (const p of folk) p.facing = smoother(k) * (AWAY > PI ? AWAY - 2 * PI : AWAY);
  });
  sound.mood("home", { loud: 0.4, open: 1100, seconds: 3 });
  void film.during(4, (k) => (music.loud = 0.3 + 0.5 * smooth(k)));
  handAt.wanted = -0.4;
  void goTo("horizon", 6.5);
  await film.wait(3.4);
  await tell("take", { rest: 1.8 });
}
/** And if somebody simply makes more of them? */
async function next() {
  act = "next";
  void film.during(3, (k) => (music.loud = 0.8 * (1 - smooth(k))));
  show(LATER);
  void goTo("hand", 3.4);
  await film.wait(2);
  const line = tell("next", { rest: 1.2 });
  await said("next", 0.35);
  for (const [i, one] of hand.more.entries()) {
    one.mesh.visible = true;
    void film.during(0.5, (k) => (one.mesh.position.y = one.y + 3.4 * (1 - k * k))).then(() => {
      sound.note("wood", 62 - i, { loud: 0.3, wet: 0.4 });
      handAt.up -= 0.012;
    });
    // The more there are, the less each of them shines.
    void film.during(0.8, (k) => { for (const { material } of [hand.shell, ...hand.more.map((one) => one.mesh)]) material.uniforms.glad.value = Math.min(material.uniforms.glad.value, 1 - (i + k) * 0.13); });
    await film.wait(0.42);
  }
  await line;
  act = "end";
  const glint = () => ({ ...onScreen(spot.copy(hand.shell.position).add(new THREE.Vector3(-0.08, 0.16, 0.06)).applyMatrix4(hand.group.matrixWorld)), size: 34 });
  await words.end({ from: glint });
}
function setAsleep(k) {
  folk[CHILD].skin.head.uniforms.asleep.value = k;
  if (k) folk[CHILD].gaze = null;
}

// The star comes at once. It breathes in the dark until everything behind it is ready, however long this machine takes.
let before = performance.now();
/** Lets the next picture through, if the last one is a while ago. */
const rest = (isDue) => (isDue || performance.now() - before > 6) && new Promise((go) => requestAnimationFrame(() => setTimeout(() => ((before = performance.now()), go()))));
/** A clock for the star until then: the film counts its pictures from the first one it draws, and takes away pixels if they are slow. */
const patient = {
  acts: 0,
  play: (seconds, fn) => new Promise((done) => {
    let t = 0, last;
    const go = (now) => {
      t += Math.min(50, now - (last ?? now)) / 1000;
      last = now;
      fn(clamp(t / seconds));
      if (t < seconds) requestAnimationFrame(go);
      else done();
    };
    requestAnimationFrame(go);
  }),
  async during(seconds, fn) {
    if (patient.acts++ > 1) return film.during(seconds, fn);
    await patient.play(seconds, fn);
    if (patient.acts === 2) while (!isReady) await patient.play(0.8, fn);
  },
};
const opened = opening(patient, { to: () => ({ ...onScreen(spot.copy(items[good.bread].mesh.position).add(new THREE.Vector3(-0.1, 0.02, 0.2))), size: 42 }), bend: 0.35 });

const toys = await loadToys(rest);
toys.bread = toys.loaf;
for (const build of [buildTown, buildPeople, buildScale, (toys) => ((crowd = buildCrowd(toys)), (audience.gather = crowd.gather)), (toys) => (hand = Object.assign(buildHand(toys), { place: EARLIER })), buildClouds]) {
  build(toys);
  await rest(true);
}
setAsleep(1);
fit({ W: innerWidth, H: innerHeight, ratio: Math.min(devicePixelRatio || 1, 2) });
for (let i = 0; i < 30; i++) step(1 / 30, i / 30);
look();
await warm(rest);
globalThis.film = Object.assign(film, {
  /** For the tour: runs until something is so, without drawing. */
  async to(test, most = 240) {
    film.isBlind = true;
    let isFound = false;
    for (let t = 0; t < most && !(isFound = Boolean(test())); t += 0.05) await film.run(0.05, 0.05);
    film.isBlind = false;
    return isFound;
  },
  shot: (name) => ((eye.to = name), (eye.k = 1), (eye.from = null)),
  SHOTS, eye, square, folk, items, scale, crowd, hand, handAt, world, lens, clouds, words, GOODS, PEOPLE,
  grams: square.grams(),
  at: (i) => onScreen(spot.copy(folk[i].at).setY(1.3)),
});
Object.defineProperties(film, {
  act: { get: () => act },
  line: { get: () => document.getElementById("together-line").textContent },
  now: { get: () => ({ act, swaps, noes, handed, holds: Object.fromEntries(PEOPLE.map((name, i) => [name, GOODS[square.holds[i]]])), glad: folk.map((p) => +p.shown.toFixed(2)), grams: square.grams(), needle: +(scale.angle - scale.base).toFixed(4), found: crowd.glad }) },
});
isReady = true;
film.start();
await opened;
for (const scene of [shoes, swap, richer, why, margin, both, stuck, shell, money, quotes, keeps, strangers, next]) await scene();
