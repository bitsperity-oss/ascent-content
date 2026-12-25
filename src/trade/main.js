// Nothing Was Added. A square of ten wooden people, ten things, and one rule: it is swapped if both want to.
import * as THREE from "three";
import { clamp, createFilm, follow, isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { sound } from "../../shared/together/sound.js";
import { opening, skip } from "../../shared/together/star.js";
import { createWords } from "../../shared/together/words.js";
import { buildCrowd, LOOK, spots, uniforms as crowdKnows } from "./crowd.js";
import { createDays, createSquare, EVENING, GOODS, GRAMS, KEEPS, nextHand, PEOPLE, SHELL } from "./model.js";
import { createMusic } from "./music.js";
import { lines } from "./lines.js";
import { buildHand, buildPeople, buildScale, buildTown, fly, folk, handsOf, items, knock, rings, scale, stepItems, stepPeople, stepScale } from "./square.js";
import { audience, camera, canvas, draw, fit, lens, paint, print, scene, sunSpot, warm, world } from "./stage.js";
import { loadToys } from "./toys.js";

const { sin, cos, PI, hypot } = Math;
const CHILD = PEOPLE.indexOf("child"), AMARA = PEOPLE.indexOf("amara"), FARMER = PEOPLE.indexOf("farmer");
const orders = EVENING.orders.map((order) => [...order]);
const square = createSquare({ orders, caution: EVENING.caution });
const music = createMusic();
let crowd, hand, days, clouds = [];
let act = "star", isReady = false;

// ---------------------------------------------------------------- the eye

/** A shot: what it looks at, from which side and how steep, how much of the world has to fit in, and how the lens is set. */
const SHOTS = {
  jug: () => ({ at: [-1.6, 1.5, 3.4], yaw: -0.18, pitch: 0.36, size: film.isTall ? [3.8, 5] : [7, 4.5], open: 2.0, tilt: 0.55, band: 0.5 }),
  pair: () => ({ at: [-0.9, 1.3, 2.7], yaw: -0.10, pitch: 0.52, size: film.isTall ? [5.4, 7] : [9, 6.2], open: 1.8, tilt: 0.7, band: 0.48 }),
  square: () => ({ at: film.isTall ? [0, 0.4, 0.2] : [0, 0.5, 0.15], yaw: 0, pitch: film.isTall ? 0.86 : 0.62, size: film.isTall ? [10.6, 14] : [13, 10.4], open: 0.8, tilt: 0.75, band: film.isTall ? 0.5 : 0.42 }),
  // On a phone held sideways the square stands lower, so that the line is in the sky and not on the heads.
  scale: () => ({ at: film.isTall ? [0, -0.6, 0] : film.H < 500 ? [0, 0.55, 0] : [0, -0.35, 0], yaw: 0.16, pitch: 0.08, size: film.isTall ? [9.4, 13.5] : [16, film.H < 500 ? 11.8 : 10.2], open: 0.62, tilt: 0.06, band: 0.42 }),
  wishes: () => ({ ...SHOTS.square(), at: [0, 1.15, 0.1], pitch: film.isTall ? 0.8 : 0.54, open: 0.5, tilt: 0.3, band: 0.5 }),
  three: () => ({ at: [0, 1.55, 1.0], yaw: 0, pitch: 0.4, size: film.isTall ? [6.0, 8] : [9.4, 6.2], open: 1.0, tilt: 0.4, band: 0.5 }),
  child: () => ({ at: [1.9, 1.35, 3.3], yaw: 0.22, pitch: 0.38, size: film.isTall ? [4.3, 6.2] : [8.4, 5], open: 2.4, tilt: 0.6, band: 0.5 }),
  over: () => ({ at: [0, 0, 0], yaw: 0, pitch: 0.62, size: film.isTall ? [15, 24] : [25, 17], open: 1.4, tilt: 1.0, band: 0.48 }),
};
const shotOf = (name) => (typeof name === "string" ? SHOTS[name]() : name);
const eye = { from: null, to: "jug", k: 1, now: null, sway: 1, fov: 24, holds: 0, was: 0, thing: 20 };
const ahead = new THREE.Vector3(), spot = new THREE.Vector3();
function poseOf(shot) {
  const fov = ((shot.fov ?? 24) * PI) / 180, tall = 2 * Math.tan(fov / 2);
  const far = shot.far ?? Math.max(shot.size[1] / tall, shot.size[0] / (tall * (film.W / film.H)));
  const at = new THREE.Vector3(...shot.at);
  const from = new THREE.Vector3(sin(shot.yaw) * cos(shot.pitch), sin(shot.pitch), cos(shot.yaw) * cos(shot.pitch)).multiplyScalar(far).add(at);
  return { at, from, far, fov: shot.fov ?? 24, open: shot.open, tilt: shot.tilt, band: shot.band, yaw: shot.yaw, pitch: shot.pitch };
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
  // What one holds in the hand stays sharp.
  eye.holds = follow(eye.holds, handOn ? 1 : 0, clamp(t - eye.was, 0, 0.1), 6);
  eye.was = t;
  if (handOn) eye.thing = spot.copy(handOn.mesh.position).sub(camera.position).dot(camera.getWorldDirection(ahead));
  lens.focus.value = mix(camera.position.distanceTo(a.at), eye.thing, eye.holds * 0.7);
  lens.open.value = a.open * (1 - eye.holds * 0.4);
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
let swaps = 0, noes = 0, isOpen = false, handOn = null, target = -1, target2 = -1, picked = false, hasPlayed = false, handed = 0;
let gladOf = (i) => square.glad(i);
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
    folk[who].glad = gladOf(who);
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
  label();
  return fast * 1.06;
}
/** Somebody sees what they would rather have: they look, lean over, and it comes to their mind. */
async function long(i, good, seconds, isWished = true) {
  const p = folk[i];
  p.gaze = items[good].mesh.position;
  p.gazeUntil = film.time + seconds;
  p.longing = 1;
  p.hopping = 1.9;
  p.hop = 0.001;
  if (isWished) think(i, seconds, good);
  music.wants(i, pan(p));
  await film.wait(seconds);
  p.longing = 0;
}
/** Nobody has to: who does not want to shakes their head, and the thing goes home. */
function refuse(i, j) {
  const who = asleep(i) || asleep(j) ? null : square.agrees(j, i) ? folk[i] : folk[j];
  if (who) who.no = 1;
  if (who && who.i === j && !square.agrees(i, j)) folk[i].no = 0.8;
  noes++;
  music.no(pan(folk[j]));
}
const asleep = (i) => folk[i].skin.head.uniforms.asleep.value > 0.5;
const fits = (i, j) => !asleep(i) && !asleep(j) && square.fits(i, j);

function letGo() {
  if (!handOn) return;
  const one = handOn;
  handOn = null;
  target = -1;
  picked = false;
  canvas.classList.remove("holds");
  if (one.held) fly(one, 0.34, () => knock(0.4), { high: 0.25, bend: 0, spins: 0 });
  for (const p of folk) (p.offer = p.eager = 0);
}
function lift(one, isHand = true) {
  if (handOn) letGo();
  handOn = one;
  one.held = true;
  one.flight = null;
  one.at.copy(one.mesh.position);
  picked = false;
  if (isHand) hasPlayed = true;
  canvas.classList.add("holds");
  music.lift(pan(folk[one.holder]));
  folk[one.holder].say = 1;
  let k = 0;
  // Whoever would rather have it than what they hold shows it at once.
  for (const p of folk) if (p.i !== one.holder && !asleep(p.i) && !asleep(one.holder) && square.agrees(p.i, one.holder)) {
    const mine = k++;
    void film.wait(0.05 + mine * 0.07).then(() => handOn === one && (music.wants(mine, pan(p)), (p.hopping = 1.9), (p.hop = 0.001)));
  }
}
function putInto(j) {
  const one = handOn, i = one.holder;
  handOn = null;
  target = -1;
  picked = false;
  canvas.classList.remove("holds");
  for (const p of folk) (p.offer = p.eager = 0);
  one.held = false;
  if (fits(i, j)) return trade(i, j);
  refuse(i, j);
  fly(one, 0.42, () => knock(0.4), { high: 0.4, bend: 0, spins: 0 });
  return false;
}
const near = (point, places, reach) => {
  let best = -1, least = reach;
  places.forEach((place, i) => {
    const far = place ? hypot(place.x - point.x, place.y - point.y) : Infinity;
    if (far < least) [best, least] = [i, far];
  });
  return best;
};
const reachOf = () => clamp(film.H / eye.now.far / 0.42 * 1.2, 40, 120);

// ---------------------------------------------------------------- the hand

const pointer = { x: 0, y: 0, from: null, isTouch: false };
const plane = new THREE.Plane(), ray = new THREE.Raycaster(), away = new THREE.Vector3();
function carry(one, x, y) {
  const p = middle(one.holder);
  camera.getWorldDirection(away);
  plane.setFromNormalAndCoplanarPoint(away, p.addScaledVector(away, -2.0).add(new THREE.Vector3(0, 0.4, 0)));
  ray.setFromCamera(new THREE.Vector2((x / film.W) * 2 - 1, 1 - (y / film.H) * 2), camera);
  ray.ray.intersectPlane(plane, one.at);
}
const people = () => folk.map((p) => (p.i === handOn?.holder ? null : onScreen(spot.copy(p.at).setY(1.15 * p.look.small))));
canvas.addEventListener("pointerdown", (event) => {
  if (!isReady) return;
  Object.assign(pointer, { x: event.clientX, y: event.clientY, from: { x: event.clientX, y: event.clientY }, isTouch: event.pointerType !== "mouse" });
  canvas.setPointerCapture(event.pointerId);
  if (act === "clock" || act === "horizon") return void push(event.clientX);
  const point = { x: event.clientX, y: event.clientY };
  if (picked && handOn) {
    const j = near(point, people(), reachOf());
    if (j >= 0) return void (isOpen ? putInto(j) : letGo());
    return letGo();
  }
  const things = items.map((one) => (one.flight ? null : onScreen(one.mesh.position)));
  let k = near(point, things, reachOf() * 0.8);
  if (k < 0) {
    const i = near(point, folk.map((p) => onScreen(spot.copy(p.at).setY(1.5 * p.look.small))), reachOf());
    if (i < 0) return;
    k = square.holds[i];
  }
  const owner = items[k].holder;
  if (!isOpen || asleep(owner)) {
    if (asleep(owner)) (folk[owner].squashing -= 2.4), music.no(pan(folk[owner]));
    else cheer(owner, 0.5);
    if (isOpen) noes += 0.5;
    return;
  }
  lift(items[k]);
  carry(items[k], point.x, point.y - (pointer.isTouch ? 34 : 0));
});
canvas.addEventListener("pointermove", (event) => {
  pointer.x = event.clientX;
  pointer.y = event.clientY;
  if ((act === "clock" || act === "horizon") && pointer.from) return void push(event.clientX);
  if (handOn && !handOn.auto && (pointer.from || picked)) carry(handOn, event.clientX, event.clientY - (pointer.isTouch ? 34 : 0));
});
const up = (event) => {
  if (handOn && !handOn.auto && pointer.from && !picked) {
    const moved = hypot(event.clientX - pointer.from.x, event.clientY - pointer.from.y);
    if (moved < 9) {
      // Only touched: it stays in the air until the next touch says for whom it is.
      picked = true;
      const p = middle(handOn.holder);
      handOn.at.copy(p).add(new THREE.Vector3(0, 1.0, 0.5));
      think(handOn.holder, 2.6);
    } else if (target >= 0) putInto(target);
    else letGo();
  }
  pointer.from = null;
};
canvas.addEventListener("pointerup", up);
canvas.addEventListener("pointercancel", () => ((pointer.from = null), handOn && !handOn.auto && letGo()));

/** Turning the rings by hand, when they turn. */
let spin = 0;
function push(x) {
  if (pointer.last !== undefined && pointer.from) spin = clamp(spin + Math.abs(x - pointer.last) / film.W * 2.2, 0, 1.4);
  pointer.last = x;
}

/** The film does it itself: takes the thing of i, carries it over to j and lets go. */
async function show(i, j, seconds = 1.15) {
  const one = itemOf(i);
  if (handOn) return false;
  lift(one, false);
  one.auto = true;
  const from = middle(i);
  await film.during(seconds, (k) => {
    if (handOn !== one) return;
    const e = smoother(k);
    one.at.lerpVectors(from, middle(j).add(spot.set(0, 0.75, 0.25)), e).add(spot.set(0, 0.55 + sin(k * PI) * 0.9, 0.3));
    target = k > 0.45 ? j : -1;
  });
  if (handOn !== one) return ((one.auto = false), false);
  await film.wait(0.2);
  one.auto = false;
  return handOn === one ? putInto(j) : false;
}

// ---------------------------------------------------------------- what somebody has in mind: a little cloud with the thing in it

function buildClouds(toys) {
  clouds = folk.map((p) => {
    const group = new THREE.Group(), skin = { defines: { LIVELY: "" } };
    const back = new THREE.Mesh(toys.cloud, paint({ glad: 1, isGhost: 1, lift: 0.12 }, skin));
    const drops = [[0.02, -0.56, 0.1], [0.0, -0.76, 0.065]].map(([x, y, r]) => {
      const drop = new THREE.Mesh(toys.salt, back.material);
      drop.position.set(x, y, 0);
      drop.scale.setScalar(r * 3.4);
      return drop;
    });
    const wish = new THREE.Mesh(toys.jug, paint({ glad: 1, lift: 0.25 }, skin));
    wish.position.set(0, -0.02, 0.22);
    group.add(back, wish, ...drops);
    group.visible = false;
    scene.add(group);
    return { group, wish, person: p, size: 0, until: -1, good: 0 };
  });
  for (const cloud of clouds) cloud.toys = toys;
}
function think(i, seconds, good = square.wish(i)) {
  Object.assign(clouds[i], { until: film.time + seconds, good });
}
function stepClouds(dt) {
  for (const cloud of clouds) {
    const isShown = film.time < cloud.until;
    cloud.size = follow(cloud.size, isShown ? 1 : 0, dt, isShown ? 9 : 12);
    cloud.group.visible = cloud.size > 0.02;
    if (!cloud.group.visible) continue;
    if (isShown) cloud.wish.geometry = cloud.toys[GOODS[cloud.good]];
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
function lookAround() {
  for (const p of folk) {
    if (handOn && !asleep(p.i)) {
      p.gaze = p.i === handOn.holder && target >= 0 ? itemOf(target).mesh.position : handOn.mesh.position;
      continue;
    }
    if (film.time < (p.gazeUntil ?? 0) || asleep(p.i)) continue;
    p.gazeUntil = film.time + 1.2 + ((p.phase * 31 + film.time * 7) % 2.6);
    const wish = items[square.wish(p.i)];
    const r = (p.phase * 13 + film.time * 3.7) % 1;
    p.gaze = p.glad < 0.95 && r < 0.62 ? wish.mesh.position : r < 0.8 ? itemOf(p.i).mesh.position : folk[(p.i * 3 + Math.floor(film.time)) % 10].at.clone().setY(1.5);
  }
}
let turning = 0, ringSpeed = 0;
function step(dt, time) {
  if (!crowd) return;
  world.time.value = time;
  // Who wants what is in the hand, and who would give something for it.
  if (handOn) {
    const i = handOn.holder;
    if (!handOn.auto) target = near(pointerOf(), people(), reachOf() * 1.05);
    for (const p of folk) {
      const j = p.i;
      if (j === i || asleep(j) || asleep(i)) continue;
      const isIt = target === j;
      p.eager = follow(p.eager, square.agrees(j, i) ? (isIt ? 1 : 0.7) : 0, dt, 8);
      p.offer = square.agrees(j, i) && square.agrees(i, j) ? (isIt ? 1 : 0.45) : 0;
      if (p.eager > 0.5 && p.hop <= 0 && !isCalm && (time * 1.3 + p.phase) % 1 < dt * 1.4) (p.hopping = 1.35), (p.hop = 0.001);
    }
    if (target !== target2) {
      if (target >= 0 && !asleep(target)) {
        const p = folk[target];
        if (fits(i, target)) music.wants(target, pan(p));
        else if (!square.agrees(target, i)) p.no = Math.max(p.no, 0.55);
      }
      target2 = target;
    }
    folk[i].offering = follow(folk[i].offering, 0.4, dt, 5);
  } else target2 = -1;
  for (const p of folk) itemOf(p.i).lift = follow(itemOf(p.i).lift, handOn ? p.offer : p.reach * 0.5, dt, 9);
  if (time > gazeAt) ((gazeAt = time + 0.12), lookAround());

  // The rings turn one place with every beat, as a clock does.
  if (act === "clock" || act === "horizon") {
    spin = Math.max(0, spin - dt * 0.35);
    ringSpeed = follow(ringSpeed, turning, dt, 1.2);
    clockAt += dt * (1 + spin * 1.6);
  }
  stepPeople(dt, time);
  stepItems(dt, time);
  stepScale(dt, square.grams() - onAir());
  stepClouds(dt);
  stepDust(dt);
  stepTrail(dt);
  if (crowd.isOn) {
    beatAt += dt * (3.1 + spin * 3);
    while (beatAt >= 1) ((beatAt -= 1), crowd.beat());
    crowd.update(dt);
  }
  music.glad = folk.map((p) => p.shown);
  music.step(dt * (1 + spin * 0.5));
  if (eye.path) eye.path(dt);
  if (hand.group.visible) stepHand(dt);
}
let beatAt = 0, clockAt = 0;
const pointerOf = () => ({ x: pointer.x, y: pointer.y - (pointer.isTouch ? 34 : 0) });

/** One beat of the days after: the rings go on by one place, and whoever fits swaps. */
let days_ = 0;
async function clockwork(until) {
  while (!until()) {
    const beat = 60 / music.pace / (1 + spin * 0.6);
    const [a0, b0] = [rings[1].userData.turn, rings[2].userData.turn];
    days_++;
    sound.note("wood", days_ % 2 ? 90 : 83, { loud: 0.1, wet: 0.2 });
    const pairs = days.step();
    pairs.forEach(([i, j], k) => void film.wait(beat * (0.05 + k * 0.12)).then(() => run(i, j, beat * 0.9)));
    folk.forEach((p) => (p.glad = days.glad(p.i)));
    await film.during(beat * 1.0, (k) => {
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

// ---------------------------------------------------------------- for the keyboard and for screen readers

const holder = document.querySelector("#hands");
const buttons = PEOPLE.map((name, i) => {
  const button = Object.assign(document.createElement("button"), { type: "button" });
  button.onclick = () => {
    if (!isReady) return;
    sound.wake();
    if (!isOpen) return cheer(i, 0.5);
    if (handOn && handOn.holder !== i) return void putInto(i);
    if (handOn) return letGo();
    if (asleep(i)) return refuse(i, (i + 1) % 10);
    lift(itemOf(i));
    picked = true;
    handOn.at.copy(middle(i)).add(new THREE.Vector3(0, 1.0, 0.5));
    think(i, 2.6);
    label();
  };
  button.onfocus = () => isReady && think(i, 2.2);
  holder.append(button);
  return button;
});
addEventListener("keydown", (event) => {
  if (event.key === "Escape" && handOn) (event.preventDefault(), letGo());
  if ((act === "clock" || act === "horizon") && ["ArrowRight", "ArrowLeft", " "].includes(event.key)) spin = Math.min(1.4, spin + 0.35);
});
function label() {
  if (!words) return;
  buttons.forEach((button, i) => {
    button.setAttribute("aria-label", words.of("name")(PEOPLE[i], GOODS[square.holds[i]], asleep(i) ? "asleep" : folk[i].glad > 0.7 ? "glad" : folk[i].glad > 0.3 ? "better" : "not", GOODS[square.wish(i)]));
    button.disabled = act !== "swap" && act !== "stuck" && act !== "shell";
  });
}
let placed = 0;
function placeButtons() {
  if (film.time - placed < 0.2) return;
  placed = film.time;
  folk.forEach((p, i) => {
    const { x, y } = onScreen(spot.copy(p.at).setY(1.1));
    buttons[i].style.transform = `translate(${x.toFixed(0)}px, ${y.toFixed(0)}px)`;
  });
}

// ---------------------------------------------------------------- the last looks

const sunHome = world.sunTo.value.clone(), sunLate = new THREE.Vector3(-0.762, 0.10, 0.64).normalize();
function setEvening(k) {
  world.evening.value = k;
  world.sunTo.value.copy(sunHome).lerp(sunLate, k).normalize();
  world.sunIs.value.setRGB(mix(3.5, 5.0, k), mix(2.42, 2.5, k), mix(1.36, 0.92, k));
  world.skyIs.value.setRGB(mix(0.27, 0.34, k), mix(0.37, 0.28, k), mix(0.56, 0.34, k));
  print.warmth.value = k;
}
const handAt = { up: 0, wanted: 0 };
function stepHand(dt) {
  handAt.up = follow(handAt.up, handAt.wanted, dt, 1.7);
  const { group } = hand;
  group.position.set(...HAND_AT).add(spot.set(0, (handAt.up - 1) * 5.2 + sin(film.time * 0.9) * 0.03, 0));
  group.rotation.set(0.3 + (1 - handAt.up) * 0.5, HAND_TURN + sin(film.time * 0.5) * 0.02, 0.05);
}
const HAND_AT = [LOOK.x * -20, 3.4, LOOK.z * -20];
const HAND_TURN = Math.atan2(-LOOK.x, -LOOK.z) + 0.95;
const AWAY = Math.atan2(-LOOK.x, -LOOK.z); // the side from which one looks at the sun
/** A square close by that has found something else than ours, with nothing in front of it. */
let neighbour = { x: LOOK.x * 24, z: LOOK.z * 24 };
function findNeighbour() {
  const list = spots.map((one, m) => ({ ...one, m, kind: crowd.found[m] })).filter((one) => one.kind > 0 && one.far < 62 && (one.x * LOOK.x + one.z * LOOK.z) / one.far > 0.55);
  list.sort((a, b) => a.far - b.far);
  neighbour = list[0] ?? neighbour;
  const other = list.find((one) => one.kind !== neighbour.kind);
  // The one behind it on the right is close enough to be looked at too.
  const beside = spots.map((one, m) => ({ m, right: (one.x - neighbour.x) * cos(AWAY) - (one.z - neighbour.z) * sin(AWAY), far: hypot(one.x - neighbour.x, one.z - neighbour.z), deep: (one.x - neighbour.x) * LOOK.x + (one.z - neighbour.z) * LOOK.z }));
  beside.sort((a, b) => a.far - b.far);
  if (neighbour.m !== undefined) crowd.carve(neighbour.m, beside.find((one) => one.far > 1 && one.right > 6 && one.deep > -4)?.m ?? neighbour.m);
  return { a: KEEPS[neighbour.kind ?? 1], b: KEEPS[other?.kind ?? 2] };
}
Object.assign(SHOTS, {
  low: () => ({ at: [neighbour.x, 0.3, neighbour.z], yaw: AWAY + 0.25, pitch: 0.42, size: film.isTall ? [15, 26] : [30, 18], open: 1.1, tilt: 0.55, band: 0.48, fov: 28 }),
  horizon: () => ({ at: [LOOK.x * 62, 0, LOOK.z * 62], yaw: AWAY - (film.isTall ? 0.13 : 0.17), pitch: film.isTall ? 0.20 : 0.165, size: [1, 1], far: film.isTall ? 108 : 97, open: 0.07, tilt: 0.16, band: 0.42, fov: film.isTall ? 44 : 34 }),
  hand: () => ({ at: [HAND_AT[0], HAND_AT[1] + (film.isTall ? 0.15 : 0.08), HAND_AT[2]], yaw: AWAY - 0.1, pitch: 0.50, size: film.isTall ? [2.9, 4.8] : [5.6, 3.1], open: 1.1, tilt: 0.05, band: 0.5, fov: 28 }),
});

// ---------------------------------------------------------------- the film

const film = createFilm({
  step,
  draw(dt) {
    look();
    const wide = act === "clock" ? 13 + eye.k * 6 : 11.5;
    const far = act === "horizon" || act === "hand";
    sunSpot.reach = follow(sunSpot.reach, far && eye.k > 0.05 ? (act === "hand" && eye.k > 0.9 ? 30 : 78) : wide, 1, 30);
    if (far) sunSpot.at.copy(camera.position).setY(0).addScaledVector(LOOK, act === "hand" && eye.k > 0.9 ? 12 : 62);
    else sunSpot.at.set(0, -0.5, 0);
    dust.material.uniforms.high.value = film.H * film.ratio;
    placeButtons();
    draw(dt);
  },
  resize: fit,
  lowest: 0.5,
});
const words = createWords(film, sound, lines, () => label?.());

const autos = { swap: [["potter", "baker"], ["fisher", "ida"], ["nora", "beekeeper"], ["fisher", "cobbler"]] };
/** Swaps without the shell that would happen now. */
const barter = () => square.open().filter(([a, b]) => ![square.holds[a], square.holds[b]].includes(SHELL) && !asleep(a) && !asleep(b));
const nextBarter = () => {
  const open = barter();
  for (const pair of autos.swap) {
    const [i, j] = pair.map((name) => PEOPLE.indexOf(name));
    if (open.some(([a, b]) => (a === i && b === j) || (a === j && b === i))) return [i, j];
  }
  return open[0];
};
const HE = new Set(["baker", "fisher", "cobbler"]);
const settle = () => film.until(() => !items.some((one) => one.flight) && !handOn, 6);

const scenes = {
  async swap() {
    act = "swap";
    setAsleep(1);
    sound.mood("open", { loud: 0.16, open: 520 });
    music.loud = 0.9;
    isOpen = true;
    label();
    void goTo("pair", 4.2);
    // Each of the two has what the other would like. They notice before we are told anything.
    const [potter, baker] = [PEOPLE.indexOf("potter"), PEOPLE.indexOf("baker")], [jug, loaf] = [GOODS.indexOf("jug"), GOODS.indexOf("loaf")];
    await film.wait(0.5);
    void long(potter, loaf, 3.0);
    await film.wait(1.4);
    void long(baker, jug, 3.0);
    await film.wait(1.9);
    void words.say("swap", { seconds: Infinity });
    void (async () => {
      for (let n = 0; swaps === 0 && act === "swap"; n++) {
        await film.wait(1.3);
        if (swaps === 0 && !handOn) await (n % 2 ? long(baker, jug, 1.7) : long(potter, loaf, 1.7));
      }
    })();
    let isFirst = true, saidNo = false, saidLoaf = false;
    while (barter().length > 0) {
      const had = swaps;
      // Who only watches sees it go on by itself. Who plays gets time.
      const patience = isFirst ? 5.6 : hasPlayed ? 11 : 1.5;
      const isDone = await film.until(() => swaps > had || (noes >= 1 && !saidNo), patience);
      if (noes >= 1 && !saidNo && swaps === had) {
        saidNo = true;
        await film.wait(0.5);
        void words.say("no");
        continue;
      }
      if (!isDone && !handOn && swaps === had) {
        const pair = nextBarter();
        if (pair) await show(...pair, isFirst ? 1.5 : 1.0);
      }
      if (swaps > had && isFirst) {
        isFirst = false;
        words.hush();
        void goTo("square", 5.5);
      }
      if (swaps > had && !saidLoaf && square.holder(GOODS.indexOf("loaf")) !== PEOPLE.indexOf("baker")) {
        saidLoaf = true;
        await settle();
        await film.wait(0.7);
        void words.say("loaf");
        if (!hasPlayed) await film.wait(2.2);
      }
      if (handOn) await film.until(() => !handOn, 9);
    }
    await settle();
    words.hush();
    await film.wait(1.4);
  },
  async scale() {
    act = "scale";
    isOpen = false;
    letGo();
    label();
    music.drum = 0.25;
    await goTo("scale", 4.2);
    // A knock on the table: the needle trembles and comes to rest on the mark where it stood before.
    knock(2.2);
    sound.thump({ note: 40, loud: 0.4, seconds: 0.5 });
    await film.wait(1.3);
    await words.say("nothing", { seconds: 5.4, at: "high" });
    await film.wait(0.3);
    // One after the other, so that they can be counted: they skip, and the three without a swap stand there as before.
    void film.wait(0.5).then(async () => {
      let n = 0;
      for (const p of folk.filter((p) => p.glad > 0.2).sort((a, b) => a.at.x - b.at.x)) {
        cheer(p.i, 1.15);
        p.dance = 3.4;
        spark(middle(p.i), 10);
        sound.note("wood", [62, 66, 69, 71, 74, 78, 81][n], { loud: 0.3, pan: pan(p), wet: 0.4 });
        sound.note("glass", [62, 66, 69, 71, 74, 78, 81][n++] + 12, { loud: 0.05, pan: pan(p), wet: 0.8 });
        knock(0.5);
        await film.wait(0.36);
      }
    });
    await words.say("richer", { seconds: 5, at: "high" });
  },
  async stuck() {
    act = "stuck";
    music.drum = 0;
    void goTo("three", 3.0);
    await film.wait(2.3);
    void film.during(8, (k) => ((music.loud = mix(0.9, 0.0, smooth(k))), (world.cloud.value = smooth(k) * 0.75)));
    // Three who cannot come together: each wants what the next one has, and nobody wants it back.
    const chain = [["nora", "baker"], ["baker", "ida"], ["ida", "farmer"]].map((pair) => pair.map((name) => PEOPLE.indexOf(name)));
    const isWaiting = ([i, j]) => square.wish(i) === square.holds[j];
    for (const [n, [i, j]] of chain.entries()) {
      if (!isWaiting([i, j])) continue;
      void long(i, square.wish(i), 9 - n * 2.2);
      await film.wait(0.8);
      if (n === 2) break;
      await show(i, j, 0.85);
      await film.wait(0.75);
    }
    await film.wait(0.9);
    // And then one sees that it is the same with all of them.
    sound.mood("tense", { loud: 0.2, open: 420, seconds: 2.5 });
    void goTo("wishes", 3.2);
    await film.wait(0.9);
    for (let n = 0, i = chain[2][1]; n < 10; n++) {
      if (asleep(i) || square.wish(i) === square.holds[i]) break;
      think(i, 7.5 - n * 0.2);
      folk[i].gaze = items[square.wish(i)].mesh.position;
      folk[i].gazeUntil = film.time + 5;
      sound.note("wood", 69 - n, { loud: 0.13, pan: pan(folk[i]), wet: 0.3 });
      i = square.holder(square.wish(i));
      await film.wait(0.2);
    }
    isOpen = true;
    label();
    void words.say("stuck", { seconds: 4 });
    const more = noes;
    await film.until(() => noes >= more + 2, hasPlayed ? 7 : 3.6);
    await film.until(() => !handOn, 5);
    isOpen = false;
    label();
    sound.hush(0.8);
    music.loud = 0;
    for (const cloud of clouds) cloud.until = 0;
    await film.wait(1.6);
  },
  async shell() {
    act = "shell";
    // It is so quiet now that the hen can be heard, and somebody wakes up.
    void goTo("child", 3.2);
    await film.wait(1.7);
    folk[FARMER].squashing -= 2;
    music.cluck();
    items[GOODS.indexOf("hen")].shine = 1;
    await film.wait(1.0);
    setAsleep(0);
    folk[CHILD].hopping = 2.2;
    folk[CHILD].hop = 0.001;
    folk[CHILD].gaze = items[GOODS.indexOf("hen")].mesh.position;
    folk[CHILD].gazeUntil = film.time + 4;
    sound.note("glass", 86, { loud: 0.06, wet: 1 });
    await film.wait(0.5);
    think(CHILD, 3.2);
    await film.wait(1.8);
    items[SHELL].shine = 1.2;
    sound.mood("night", { loud: 0.14, open: 480, seconds: 3 });
    await words.say("shell", { seconds: 2.9 });
    void goTo("square", 3.4);
    await film.wait(1.6);
    isOpen = true;
    label();
    trail.much = 1;
    think(AMARA, 6, SHELL);
    // The first one: she has no use for it. But she sees who has.
    let had = swaps;
    await film.until(() => square.holder() !== CHILD, hasPlayed ? 10 : 2.6);
    while (square.holder() === CHILD) {
      await film.until(() => !handOn, 5);
      if (square.holder() === CHILD) await show(CHILD, nextHand(square).to, 1.5);
      if (square.holder() === CHILD && swaps === had) await film.wait(0.8);
    }
    await settle();
    think(square.holder(), 4.2, GOODS.indexOf("fiddle"));
    think(AMARA, 4.6, SHELL);
    folk[FARMER].gaze = folk[AMARA].at;
    folk[FARMER].gazeUntil = film.time + 4;
    if (square.holder() !== AMARA) await words.say("knows", { seconds: 3.9, fill: { he: HE.has(PEOPLE[square.holder()]) } });
    // The second one: she has always liked them.
    while (square.takers.size < 2) {
      await film.until(() => square.takers.size >= 2, hasPlayed ? 6 : 0.5);
      await film.until(() => !handOn, 5);
      if (square.takers.size < 2) await show(FARMER, AMARA, 1.1);
    }
    await settle();
    await film.wait(0.5);
    // The third one takes it for no other reason than that he saw two others do it.
    while (square.takers.size < 3) {
      await film.until(() => square.takers.size >= 3, hasPlayed ? 6 : 0.4);
      await film.until(() => !handOn, 5);
      const { from, to } = nextHand(square);
      if (square.takers.size < 3 && to >= 0) await show(from, to, 1.0);
    }
    await settle();
    if (!folk.some((p) => square.longs(p.i))) void words.say("because", { seconds: 3.1, fill: { he: HE.has(PEOPLE[square.holder()]) } });
    await film.wait(2.6);
    isOpen = false;
    letGo();
    label();
    // From here on nobody has to help any more.
    crowd.isOn = true;
    void film.during(5, (k) => (world.cloud.value = 0.75 * (1 - smooth(k))));
    let wait = 0.62;
    for (let n = 0; n < 24; n++) {
      const { from, to } = nextHand(square);
      if (to < 0) break;
      folk[from].gaze = folk[to].at;
      trade(from, to, { seconds: wait * 0.92, quiet: true, run: true });
      await film.wait(wait);
      wait = Math.max(0.3, wait * 0.86);
    }
    await settle();
  },
  async clock() {
    act = "clock";
    label();
    sound.hush(0.1);
    music.loud = 0;
    trail.much = 0;
    for (const p of folk) (p.gaze = items[SHELL].mesh.position), (p.gazeUntil = film.time + 2);
    // One breath in which nothing moves.
    await film.wait(1.7);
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
    music.theme(60 / 112 * 1.0);
    void clockwork(() => act === "hand" || act === "end");
    await film.wait(2.2);
    await goTo("over", 7.5);
  },
  async horizon() {
    act = "horizon";
    crowd.isOn = true;
    days ??= (setAsleep(0), createDays(square, orders));
    const notes = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86];
    let rung = 0;
    crowd.onFound = (m) => {
      const far = hypot(spots[m].x, spots[m].z);
      if (film.time - rung < 0.05) return;
      rung = film.time;
      music.far(notes[Math.floor(far / 9 + m) % notes.length], clamp((spots[m].x * LOOK.z - spots[m].z * LOOK.x) / 60, -0.9, 0.9), clamp(0.3 - far * 0.0016, 0.05, 0.3));
    };
    void film.during(15, (k) => setEvening(smoother(k)));
    const kinds = findNeighbour();
    void film.during(8, (k) => {
      crowdKnows.facing.value = smoother(k) * AWAY;
      for (const p of folk) p.facing = smoother(k) * (AWAY > PI ? AWAY - 2 * PI : AWAY);
    });
    void goTo("low", 8.5);
    await film.wait(5.6);
    void words.say("others", { seconds: 4, fill: kinds });
    await film.wait(3.2);
    await goTo("horizon", 9);
    await film.wait(0.4);
    await words.say("nobody", { seconds: 3.4, at: "high" });
    await film.wait(0.3);
    await words.say("found", { seconds: 3.6, at: "high" });
    await film.wait(1.6);
  },
  async hand() {
    act = "hand";
    setEvening(1);
    void film.during(3, (k) => ((music.loud = 1 - smooth(k) * 0.8), (music.drum = 1 - smooth(k))));
    sound.mood("home", { loud: 0.3, open: 700, seconds: 3 });
    hand.group.visible = true;
    handAt.up = 0;
    handAt.wanted = 1;
    await goTo("hand", 5.2);
    await film.wait(1.5);
    sound.note("glass", 86, { loud: 0.1, wet: 1 });
    music.loud = 0;
    await film.wait(1.1);
  },
  async end() {
    act = "end";
    const glint = () => ({ ...onScreen(spot.copy(hand.shell.position).add(new THREE.Vector3(-0.08, 0.16, 0.06)).applyMatrix4(hand.group.matrixWorld)), size: 34 });
    await words.end({ from: glint });
  },
};
const ORDER = ["swap", "scale", "stuck", "shell", "clock", "horizon", "hand", "end"];
let playing = 0;
async function playFrom(name) {
  const mine = ++playing;
  for (const one of ORDER.slice(ORDER.indexOf(name))) {
    if (mine !== playing) return;
    globalThis.ascent?.bookmark(one).catch(() => {});
    await scenes[one]();
  }
}
function setAsleep(k) {
  folk[CHILD].skin.head.uniforms.asleep.value = k;
  if (k) folk[CHILD].gaze = null;
}

/** Brings the square to where it stands at the beginning of an act, by the rules and without showing it. */
function arrive(name) {
  const at = ORDER.indexOf(name);
  setAsleep(at < 3 ? 1 : 0);
  if (at > 0) while (true) {
    const pair = nextBarter();
    if (!pair) break;
    square.swap(...pair);
  }
  if (at === 1 || at === 2 || at === 3) setAsleep(1);
  if (at > 3) for (let n = 0; n < 30; n++) {
    const { from, to } = nextHand(square);
    if (to < 0) break;
    square.swap(from, to);
  }
  if (at > 4) {
    crowd.isOn = true;
    for (let n = 0; n < 24; n++) (crowd.beat(), crowd.update(0.3));
  }
  items.forEach((one) => (one.holder = square.holder(one.i)));
  folk.forEach((p) => (p.shown = p.glad = at > 4 ? 1 : square.glad(p.i)));
  eye.to = { swap: "jug", scale: "square", stuck: "scale", shell: "square", clock: "square", horizon: "over", hand: "horizon", end: "hand" }[name];
  eye.k = 1;
  if (at >= 6) setEvening(1);
  if (at === 7) (hand.group.visible = true), (handAt.up = handAt.wanted = 1);
}

// The star comes at once. It breathes in the dark until everything behind it is ready, however long this machine takes.
let isAt = false, before = performance.now();
/** Lets the next picture through, if the last one is a while ago. */
const rest = (isDue) => (isDue || performance.now() - before > 6) && new Promise((go) => requestAnimationFrame(() => setTimeout(() => ((before = performance.now()), go()))));
let ready;
const isPrepared = new Promise((go) => (ready = go));
/** A clock for the star until then: the film counts its pictures from the first one it draws, and takes away pixels if they are slow. */
const patient = {
  acts: 0,
  play: (seconds, fn) => new Promise((done) => {
    let t = 0, last;
    const go = (now) => {
      t += Math.min(50, now - (last ?? now)) / 1000;
      last = now;
      if (!isAt) fn(clamp(t / seconds));
      if (t < seconds) requestAnimationFrame(go);
      else done();
    };
    requestAnimationFrame(go);
  }),
  async during(seconds, fn) {
    if (patient.acts++ > 1) return film.during(seconds, (k) => !isAt && fn(k));
    await patient.play(seconds, fn);
    if (patient.acts === 2) while (!isReady) await patient.play(1.6, fn);
  },
};
globalThis.ascent?.onSpot((name) => {
  if (!ORDER.includes(name) || name === "end" || name === "swap") return;
  void isPrepared.then(() => {
    isAt = true;
    skip();
    film.go(name);
  });
});
const isBare = location.hash.includes("bare");
const opened = isBare ? undefined : opening(patient, { to: () => ({ ...onScreen(spot.copy(items[0].mesh.position).add(new THREE.Vector3(-0.17, 0.02, 0.2))), size: 42 }), bend: 0.35 });

const toys = await loadToys(rest);
for (const build of [buildTown, buildPeople, buildScale, (toys) => ((crowd = buildCrowd(toys)), (audience.gather = crowd.gather)), (toys) => (hand = buildHand(toys)), buildClouds]) {
  build(toys);
  await rest(true);
}
folk.forEach((p) => (p.glad = square.glad(p.i)));
setAsleep(1);
fit({ W: innerWidth, H: innerHeight, ratio: Math.min(devicePixelRatio || 1, 2) });
for (let i = 0; i < 30; i++) step(1 / 30, i / 30);
look();
await warm(rest);
globalThis.film = Object.assign(film, {
  /** For the tour: where things are, what is so, and the beginning of every act. */
  go(name) {
    arrive(name);
    void playFrom(name);
  },
  shot: (name) => ((eye.to = name), (eye.k = 1), (eye.from = null)),
  setEvening, SHOTS, square, folk, items, scale, crowd, hand, handAt, world, lens, sunSpot, clouds, think,
  at: (name) => onScreen(folk[PEOPLE.indexOf(name)].at.clone().setY(1.1)),
  thing: (name) => onScreen(items[GOODS.indexOf(name)].mesh.position),
  setAct: (name) => (act = name),
  barter: () => barter().length,
  meet: () => (findNeighbour(), (crowdKnows.facing.value = AWAY)),
});
Object.defineProperty(film, "now", {
  get() {
    return { act, swaps, noes, handed, takers: square.takers.size, holds: Object.fromEntries(PEOPLE.map((name, i) => [name, GOODS[square.holds[i]]])), glad: folk.map((p) => +p.shown.toFixed(2)), grams: square.grams(), needle: +(scale.angle - scale.base).toFixed(4), found: crowd.glad, isOver: Boolean(words.isOver), spin };
  },
});
isReady = true;
film.start();
ready();
await opened;
if (!isAt && !isBare && act === "star") void playFrom("swap");
