// The night: a lamp that turns with the hand, a boat that trusts it, and what a bell can do when the lamp is gone.
import * as THREE from "three";
import { sea, seaAt, swell } from "./sea.js";
import { sound } from "./sound.js";
import { H, W, camera, canvas, draw, fit, haze, isCalm, lens, measure, scene, sharpen, world } from "./stage.js";
import { GATES, PIER, TOWER, bell, boats, folk, houses, lampRoom, landAt, rocks } from "./things.js";
import { speak, words } from "./words.js";

const line = document.querySelector("p");
const rope = document.querySelector("#bell");
const speaker = document.querySelector("#sound");
const ease = (t) => (t = Math.min(1, Math.max(0, t))) * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;
const follow = (from, to, dt, speed) => from + (to - from) * (1 - Math.exp(-dt * speed));
const [last, ...fleet] = boats;

// ---------------------------------------------------------------- the place

/** On a tall screen the sea is as deep as ever, but narrower. */
let place;
function arrange() {
  const isTall = innerWidth / innerHeight < 0.95;
  const before = place;
  place = {
    isTall,
    x: (x) => (isTall ? (x - 11) * 0.6 + 1.5 : x),
    pier: isTall ? 0.4 : PIER.x,
    eye: isTall ? [-5.4, 31, 70] : [4, 25, 62],
    look: isTall ? [-5.2, 9, -18] : [6, 9, -20],
    fov: isTall ? 45 : 35,
  };
  if (before?.isTall === isTall) return;
  rocks.forEach((rock, i) => {
    rock.mesh.position.x = rock.x = place.x(rock.home);
    rock.size = rock.r * (isTall ? 0.72 : 1);
    rock.mesh.scale.set(isTall ? 0.72 : 1, isTall ? 0.86 : 1, isTall ? 0.8 : 1);
    sea.uniforms.rocks.value[i].set(rock.x, rock.z, rock.size, 0);
  });
  PIER.mesh.position.x = place.pier;
  // Nobody builds in front of the pier.
  for (const house of houses) house.group.visible = Math.abs(house.x - place.pier - 0.6) > (house.z < 23 ? 5.4 : 3.4);
  if (before) {
    const shift = (x) => place.x((x - before.x(0)) / (before.x(1) - before.x(0)));
    for (const boat of boats) boat.x = shift(boat.x);
    spot.x = shift(spot.x);
    aim.x = shift(aim.x);
  } else {
    [last.x, last.z] = [place.x(25), -98];
    last.turn = -0.3;
  }
  if (lane) lane = laneFrom(lane.start);
}
const MOORED = [[-6.4, 6.5, 0.9], [-3.6, 2.2, 0.3], [4.2, 7.0, -0.5], [6.8, 3.6, -0.9], [10.2, 7.2, -0.4]];
const moor = (i) => ({ x: place.pier + MOORED[i][0] * (place.isTall ? 0.86 : 1), z: MOORED[i][1], turn: MOORED[i][2] });

// ---------------------------------------------------------------- the story

let time = 0;
let act = "seek";
let since = 0; // seconds in this act
let idle = 0; // seconds without a hand
const spot = { x: 2, z: -40 }; // where the light lies
const aim = { x: 2, z: -40 }; // where the hand wants it
let lampPower = 0;
let hasFound = false;
let rings = 0;
let lane;
let dawn = 0;
let isFinished = false;
let homeAt = 0;
const swing = { angle: 0, speed: 0, pull: 0 };

const told = new Set();
let until = 0;
function tell(name, seconds = 5.5) {
  if (told.has(name)) return;
  told.add(name);
  line.dataset.name = name;
  line.textContent = words[name];
  line.classList.add("shown");
  until = time + seconds;
}
const pass = (next) => {
  act = next;
  since = 0;
  idle = 0;
};
const panOf = (x) => ((x - camera.position.x) / 34);

/** How the lamp leads by itself: in front of each gate, then through it. */
const COURSE = GATES.flatMap(({ x, z }) => [{ x, z: z - 9 }, { x, z: z + 5 }]);
function seek(dt) {
  // Whoever does nothing sees the lamp find the boat and lead it.
  if (idle > 9) {
    const next = COURSE.find(({ z }) => last.z < z) ?? COURSE.at(-1);
    const isNear = Math.hypot(spot.x - last.x, spot.z - last.z) < 14;
    const goal = !hasFound || !isNear ? last : { x: place.x(next.x), z: next.z + 1.5 };
    const way = Math.hypot(goal.x - last.x, goal.z - last.z) || 1;
    const lead = hasFound && isNear ? Math.min(8.5, way) : 0;
    aim.x = follow(aim.x, last.x + ((goal.x - last.x) / way) * lead, dt, 1.1);
    aim.z = follow(aim.z, last.z + ((goal.z - last.z) / way) * lead, dt, 1.1);
  }
  const [dx, dz] = [spot.x - last.x, spot.z - last.z];
  const away = Math.hypot(dx, dz);
  if (!hasFound && away < 8) {
    hasFound = true;
    sound.horn(45, panOf(last.x), 0.1);
    sound.mood("found");
    until = Math.min(until, time);
  }
  if (hasFound && since > 1 && !line.classList.contains("shown") && !told.has("follows")) tell("follows");
  const sees = hasFound && away < 60;
  const want = sees ? 6.4 * Math.min(1, Math.max(0, away - 1.2) / 5) : 0;
  last.speed = follow(last.speed, want, dt, 0.9);
  if (sees && away > 1.5) {
    const turn = Math.atan2(Math.sin(Math.atan2(dx, dz) - last.turn), Math.cos(Math.atan2(dx, dz) - last.turn));
    last.turn += Math.max(-1, Math.min(1, turn * 1.8)) * dt * 1.35;
  }
  last.x += Math.sin(last.turn) * last.speed * dt;
  last.z += Math.cos(last.turn) * last.speed * dt;
  last.z = Math.max(-108, last.z);
  for (const rock of rocks) {
    const [ox, oz] = [last.x - rock.x, (last.z - rock.z) / 0.85];
    const off = Math.hypot(ox, oz);
    const near = rock.size + 1.5;
    if (off >= near) continue;
    last.x = rock.x + (ox / off) * near;
    last.z = rock.z + (oz / off) * near * 0.85;
    if (last.speed > 2.4 && !(last.jolt > 0.05)) {
      sound.hit(210, 0.5, 0.5, panOf(last.x));
      sound.horn(41, panOf(last.x), 0.05, 0.2);
      last.jolt = 1;
    }
    // It scrapes along the stone and does not stick to it.
    last.speed *= Math.exp(-dt * 1.6);
  }
  if (last.z > GATES[1].z + 9.5) pass("dying");
}

function dying(dt) {
  last.speed = follow(last.speed, 0.7, dt, 0.6);
  if (since > 2.1) {
    sound.hit(2600, 0.35, 0.5, -0.4);
    sound.mood("dark");
    pass("dark");
  }
}

let ringAt = 0;
function strike() {
  if (time - ringAt < 0.75) return;
  ringAt = time;
  swing.speed += 5.2;
  world.ring.value.set(TOWER.x + 4, TOWER.z + 1.5, 0, 1);
  if (act === "dark" && since > 0.6) rings++;
  sound.bell(act === "home" ? rings++ : rings);
  if (act === "home") fleet.concat(last).forEach((boat, i) => sound.horn([50, 57, 54, 62, 57, 50][i], panOf(boat.x), 0.035, 0.7 + i * 0.13));
  rope.classList.add("rung");
}

function dark(dt) {
  if (since > 1.3) tell("dark", 5);
  // The wind rings it once, and after that the keeper does, for hands that do nothing.
  if (idle > (rings === 0 ? 10 : 5.5) && time - ringAt > 5) strike();
  last.speed = follow(last.speed, 0, dt, 0.4);
  last.x = follow(last.x, place.x(12), dt, 0.12);
  last.z = follow(last.z, -41.5, dt, 0.15);
  last.turn = follow(last.turn, 0.35, dt, 0.2);
  if (rings >= 1 && houses.some(({ isLit }) => isLit)) tell("heard", 5.5);
  if (rings >= 4 && world.ring.value.z > 34) {
    sound.mood("lane");
    lane = laneFrom({ x: last.x, z: last.z });
    pass("lane");
  }
}

/** The way home, from the boat through the last gate to the pier. */
function laneFrom(start) {
  const curve = new THREE.CatmullRomCurve3([[start.x, start.z], [place.x(6.5), -35], [place.x(3), -29], [place.x(3.4), -20], [mix(place.x(4), place.pier, 0.5) - 1, -9], [place.pier - 2.5, 2.2], [place.pier - 2.55, 6.5]].map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal");
  return { start, curve, long: curve.getLength() };
}
const LANE = [0.83, 0.66, 0.49, 0.33, 0.17]; // where on the way home each boat of the village waits
const onLane = (u, side) => {
  const at = lane.curve.getPointAt(Math.min(1, Math.max(0, u)));
  const way = lane.curve.getTangentAt(Math.min(1, Math.max(0, u)));
  return { x: at.x - way.z * side, z: at.z + way.x * side, turn: Math.atan2(way.x, way.z) };
};

/** The boats of the village put out one by one, as soon as somebody has rung for them. */
function fleetMoves(dt) {
  fleet.forEach((boat, i) => {
    if (!boat.on) {
      const home = moor(i);
      Object.assign(boat, home, { u: undefined });
      boat.speed = 0;
      return;
    }
    if (!lane) return;
    boat.out = Math.min(1, (boat.out ?? -i * 0.16) + dt / 7.5);
    if (boat.isBack) {
      boat.back = Math.min(1, (boat.back ?? 0) + dt / 11);
      const home = moor(i);
      const from = boat.left;
      const k = ease(boat.back);
      const to = { x: mix(from.x, home.x, k), z: mix(from.z, home.z, k) };
      const speed = Math.hypot(to.x - boat.x, to.z - boat.z) / Math.max(dt, 0.001);
      if (speed > 0.2) turnTo(boat, k > 0.8 ? home.turn : Math.atan2(to.x - boat.x, to.z - boat.z), dt, 1.6);
      Object.assign(boat, to, { speed: Math.min(5, speed) });
      return;
    }
    if (boat.out <= 0) return;
    const k = ease(boat.out);
    const home = moor(i);
    const side = (i % 2 ? 1 : -1) * (place.isTall ? 2.5 : 3.1);
    const goal = onLane(mix(1, LANE[i], k), side);
    const near = ease(boat.out * 3);
    const to = { x: mix(home.x, goal.x, near), z: mix(home.z, goal.z, near) };
    const speed = Math.hypot(to.x - boat.x, to.z - boat.z) / Math.max(dt, 0.001);
    turnTo(boat, boat.out > 0.86 ? goal.turn : Math.atan2(to.x - boat.x, to.z - boat.z), dt, boat.out > 0.86 ? 1 : 2.4);
    Object.assign(boat, to, { speed: Math.min(5, speed) });
  });
}
function turnTo(boat, turn, dt, speed) {
  boat.turn += Math.atan2(Math.sin(turn - boat.turn), Math.cos(turn - boat.turn)) * (1 - Math.exp(-dt * speed));
}

let along = 0;
function sailHome(dt) {
  const isReady = fleet.filter(({ out }) => out >= 1).length;
  if (isReady < 3) return void (last.speed = follow(last.speed, 0, dt, 1));
  const left = (1 - along) * lane.long;
  last.speed = follow(last.speed, Math.min(5.2, 0.35 + left * 0.42), dt, 0.6);
  along = Math.min(1, along + (last.speed * dt) / lane.long);
  const at = onLane(along, 0);
  turnTo(last, at.turn, dt, 1.4);
  last.x = follow(last.x, at.x, dt, 3);
  last.z = follow(last.z, at.z, dt, 3);
  fleet.forEach((boat, i) => {
    if (boat.isBack || along < 1 - LANE[i] * 0 - (1 - LANE[i]) + 0.05) return;
    boat.isBack = true;
    boat.left = { x: boat.x, z: boat.z };
    sound.horn([57, 53, 60, 57, 65][i], panOf(boat.x), 0.045);
  });
  if (along > 0.42) dawn = Math.min(1, dawn + dt / 15);
  if (along > 0.985 && act === "lane") {
    sound.mood("home");
    for (const boat of fleet) boat.isBack = true, (boat.left ??= { x: boat.x, z: boat.z });
    homeAt = time;
    pass("home");
  }
}

function home(dt) {
  sailHome(dt);
  if (dawn > 0.8) tell("home", 1e9);
  if (dawn >= 1 && since > 13 && !isFinished) {
    isFinished = true;
    globalThis.ascent?.finished().catch((error) => console.warn(error.message));
  }
}

// ---------------------------------------------------------------- the hands

const ray = new THREE.Raycaster();
const water = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const hit = new THREE.Vector3();
function point(x, y) {
  idle = 0;
  const top = camera.position.y;
  ray.setFromCamera(new THREE.Vector2((x / W) * 2 - 1, 1 - (y / H) * 2), camera);
  const isSea = ray.ray.intersectPlane(water, hit) && hit.distanceTo(camera.position) < 260;
  if (!isSea) hit.copy(camera.position).addScaledVector(ray.ray.direction.setY(0).normalize(), 60 + top * 4);
  aim.x = Math.max(-45, Math.min(60, hit.x));
  aim.z = Math.max(-106, Math.min(4, hit.z));
}
canvas.onpointerdown = (event) => {
  sound.wake();
  canvas.setPointerCapture(event.pointerId);
  if (act === "seek") point(event.clientX, event.clientY - (event.pointerType === "touch" ? 34 : 0));
  if (act === "home") strike();
};
canvas.onpointermove = (event) => {
  if (act === "seek" && (event.pointerType !== "touch" || event.buttons)) point(event.clientX, event.clientY - (event.pointerType === "touch" ? 34 : 0));
};
canvas.onpointerup = () => sound.wake();

let pulling;
rope.onpointerdown = (event) => {
  sound.wake();
  rope.setPointerCapture(event.pointerId);
  pulling = event.clientY;
  idle = 0;
  swing.pull = 0.25;
};
rope.onpointermove = (event) => {
  if (pulling !== undefined) swing.pull = Math.min(1, 0.25 + Math.max(0, event.clientY - pulling) / 60);
};
rope.onpointerup = rope.onpointercancel = () => {
  sound.wake();
  if (pulling === undefined) return;
  pulling = undefined;
  swing.pull = 0;
  strike();
};
rope.onclick = (event) => event.detail === 0 && (sound.wake(), (idle = 0), strike());

const keys = new Set();
addEventListener("keydown", (event) => {
  if (event.key.startsWith("Arrow")) {
    event.preventDefault();
    keys.add(event.key);
    sound.wake();
  } else if ((event.key === "Enter" || event.key === " ") && event.target.localName !== "button" && !event.repeat) {
    event.preventDefault();
    sound.wake();
    idle = 0;
    if (act === "dark" || act === "home" || act === "lane") strike();
  }
});
addEventListener("keyup", (event) => keys.delete(event.key));
addEventListener("blur", () => keys.clear());

speaker.onclick = () => {
  sound.wake();
  isLoud = sound.toggle();
  label();
};
let isLoud = true;
function label() {
  document.title = document.documentElement.lang === "de" ? "Das letzte Boot" : "The Last Boat";
  speaker.textContent = isLoud ? words.soundOff : words.soundOn;
  rope.setAttribute("aria-label", words.bell);
  canvas.setAttribute("aria-label", words.sea);
  if (line.dataset.name) line.textContent = words[line.dataset.name];
}

// ---------------------------------------------------------------- the picture

const birds = new THREE.InstancedMesh(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0.3, 0.8, 0.4, 0.1, 0.8, 0.4, -0.25, 0.8, 0.4, 0.1, 0.8, 0.4, -0.25, 2, 0.1, -0.5, 0, 0, 0.3, 0, 0, -0.3, 0.8, 0.4, -0.25, 0, 0, 0.3, -0.8, 0.4, 0.1, -0.8, 0.4, -0.25, -0.8, 0.4, 0.1, -0.8, 0.4, -0.25, -2, 0.1, -0.5, 0, 0, 0.3, 0, 0, -0.3, -0.8, 0.4, -0.25], 3)), new THREE.MeshBasicMaterial({ color: 0x241a20, side: THREE.DoubleSide }), 22);
birds.frustumCulled = false;
scene.add(birds);
const matrix = new THREE.Matrix4();
function gulls() {
  birds.visible = dawn > 0.45;
  if (!birds.visible) return;
  for (let i = 0; i < birds.count; i++) {
    const a = time * (0.10 + (i % 5) * 0.012) * (i % 2 ? 1 : -1) + i * 2.4;
    const wide = 14 + ((i * 37) % 30);
    const flap = Math.sin(time * (5 + (i % 3)) + i) * 0.5 * (0.4 + 0.6 * Math.sin(time * 0.7 + i * 2)) + 0.25;
    const size = 0.5 + (i % 4) * 0.07;
    matrix.compose(new THREE.Vector3(6 + Math.cos(a) * wide, 14 + ((i * 13) % 15) + (1 - dawn) * 30 + Math.sin(a * 3) * 1.5, -34 + Math.sin(a) * wide * 0.8), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -a + (i % 2 ? Math.PI : 0), 0.3)), new THREE.Vector3(size, size * flap * 3, size));
    birds.setMatrixAt(i, matrix);
  }
  birds.instanceMatrix.needsUpdate = true;
}

const pose = { x: 0, y: 0, z: 0, lx: 0, ly: 0, lz: 0, fov: 40, isSet: false };
function film(dt) {
  const [ex, ey, ez] = place.eye;
  const [lx, ly, lz] = place.look;
  const goal = { x: ex, y: ey, z: ez, lx, ly, lz, fov: place.fov };
  const T = TOWER;
  if (act === "dark") {
    const k = place.isTall ? 0.1 : 0.16;
    Object.assign(goal, { x: mix(ex, 1, k), y: mix(ey, 19, k), z: mix(ez, 26, k) });
  } else if (act === "lane") Object.assign(goal, { y: ey - 1.5, z: ez - (place.isTall ? 4 : 5), lx: lx + 1 });
  else if (act === "home") Object.assign(goal, place.isTall ? { y: 24, z: 64, ly: 11 } : { y: 17.5, z: 57, ly: 10.5, lx: 6.5 });
  if (!pose.isSet) Object.assign(pose, goal, isCalm ? {} : { x: T.x + (place.isTall ? 3 : 6), y: T.lamp + 1.5, z: T.z + (place.isTall ? 21 : 17), lx: T.x + (place.isTall ? 0.9 : 3), ly: T.lamp - 1, lz: T.z - 20, fov: 34 }, { isSet: true });
  const speed = act === "seek" ? Math.min(1.1, Math.max(0, time - 1.5) * 0.45) : 0.32;
  for (const key of Object.keys(goal)) pose[key] = follow(pose[key], goal[key], dt, speed);
  const drift = isCalm ? 0 : 1;
  camera.fov = pose.fov;
  camera.position.set(pose.x + Math.sin(time * 0.21) * 0.35 * drift, pose.y + Math.sin(time * 0.33) * 0.22 * drift, pose.z);
  camera.lookAt(pose.lx, pose.ly, pose.lz);
}

const tilt = new THREE.Euler();
function show(dt) {
  // The lamp warms up, and dies as an old flame does.
  const wish = act === "seek" ? 1 : act === "dying" ? Math.max(0, 1 - since / 2.1) * (isCalm ? 1 : 0.55 + 0.45 * Math.sign(Math.sin(since * 21) + Math.sin(since * 13.7) + 0.35)) : act === "home" ? 0 : 0;
  lampPower = act === "dying" ? follow(lampPower, wish, dt, 26) : follow(lampPower, wish, dt, act === "seek" ? 0.9 : 5);
  world.lamp.value = lampPower * (1 + Math.sin(time * 13) * 0.012);
  lampRoom.glass.value = 0.02 + lampPower * 7;
  lampRoom.windows.value = follow(lampRoom.windows.value, rings > 0 && act !== "seek" ? mix(1.7, 0.7, ease(dawn)) : 0, dt, 1.2);
  world.lampTo.value.set(spot.x, 0, spot.z).sub(world.lampAt.value).normalize();
  haze.glare.value = lampPower * Math.max(0, world.lampTo.value.dot(camera.position.clone().sub(world.lampAt.value).normalize())) ** 6;

  const at = world.lightAt.value;
  const is = world.lightIs.value;
  boats.forEach((boat, i) => {
    boat.power.value = follow(boat.power.value === 1 && !boat.on ? 0 : boat.power.value, boat.on ? 1 + Math.sin(time * 9 + i * 3) * 0.06 : 0, dt, 2.5);
    const y = seaAt(boat.x, boat.z, time);
    const e = 1.6;
    const [s, c] = [Math.sin(boat.turn), Math.cos(boat.turn)];
    const pitch = (seaAt(boat.x + s * e, boat.z + c * e, time) - seaAt(boat.x - s * e, boat.z - c * e, time)) / (2 * e);
    const roll = (seaAt(boat.x + c, boat.z - s, time) - seaAt(boat.x - c, boat.z + s, time)) / 2;
    boat.jolt = (boat.jolt ?? 0) * Math.exp(-dt * 2.5);
    tilt.set(-pitch * 0.8 - boat.speed * 0.012, boat.turn, -roll * 0.9 + Math.sin(time * 1.3 + boat.phase) * 0.05 + Math.sin(time * 19) * boat.jolt * 0.16 * (isCalm ? 0 : 1), "YXZ");
    boat.group.rotation.copy(tilt);
    boat.group.position.set(boat.x, y - 0.12, boat.z);
    at[i].set(0, boat.mast, 0.4).applyEuler(tilt).add(boat.group.position);
    is[i].set(1, 0.56, 0.2).multiplyScalar(boat.power.value * (i === 0 ? 5.4 : 4.6));
    sea.uniforms.wake.value[i].set(boat.x, boat.z, boat.turn, Math.min(1, boat.speed / 4));
  });
  let warmth = [0, 0];
  for (const house of houses) {
    house.power.value = follow(house.power.value, house.isLit ? mix(2.3, 0.75, ease(dawn)) : 0, dt, 3);
    warmth[house.x < 8 ? 0 : 1] += house.group.visible ? house.power.value : 0;
  }
  at[7].set(1, 7.5, 14);
  at[8].set(19, 7.5, 13.5);
  for (const i of [0, 1]) is[7 + i].set(1, 0.5, 0.17).multiplyScalar(warmth[i] * 0.42);
  let lanterns = 0;
  for (const [i, one] of folk.entries()) {
    one.visible = one.walk > 0;
    if (rings >= 2) one.walk = Math.min(1, one.walk + dt / (7 + i * 1.1));
    const goal = { x: place.pier + one.goal.x - PIER.x, z: one.goal.z };
    const start = { x: place.pier + one.home.x - PIER.x, z: one.home.z };
    const mid = { x: place.pier + (one.goal.x - PIER.x), z: PIER.from - 0.2 };
    const k = one.walk;
    const [a, b, t] = k < 0.4 ? [start, mid, k / 0.4] : [mid, goal, (k - 0.4) / 0.6];
    const [x, z] = [mix(a.x, b.x, t), mix(a.z, b.z, t)];
    const ground = z < PIER.from ? 1.38 : Math.max(1.38, landAt(x, z));
    const isWalking = k > 0 && k < 1;
    one.position.set(x, ground + (isWalking ? Math.abs(Math.sin(time * 6 + i)) * 0.08 : act === "home" ? Math.max(0, Math.sin(time * 5 + i * 1.7)) * 0.12 * (isCalm ? 0 : 1) : 0), z);
    one.rotation.y = isWalking ? Math.atan2(b.x - a.x, b.z - a.z) : Math.PI + Math.sin(i * 5) * 0.5;
    if (one.walk > 0.02 && i % 2 === 0) lanterns++;
  }
  at[6].set(place.pier, 3.2, mix(PIER.from, 5, ease((folk[0].walk - 0.4) * 1.6)));
  is[6].set(1, 0.55, 0.2).multiplyScalar(lanterns * 0.75);
  at[9].copy(bell.position).add(new THREE.Vector3(0.6, -2.2, 1.6));
  is[9].set(1, 0.6, 0.25).multiplyScalar(act === "dark" ? 1.2 * ease(since - 1) * (0.75 + 0.25 * Math.sin(time * 2.4)) : 0.12);

  // The bell is heavy: it swings on after every pull.
  swing.speed += (-swing.angle * 26 - swing.speed * 1.1) * dt;
  swing.angle += swing.speed * dt;
  if (act === "dark" && rings === 0 && since > 2) swing.angle += Math.sin(time * 4.2) * dt * 0.35;
  bell.rotation.z = swing.angle * 0.5 * (isCalm ? 0.4 : 1) + swing.pull * 0.35;
  bell.glow.value = 1;

  dressBell();
  const ring = world.ring.value;
  if (ring.w > 0) {
    ring.z += dt * 27;
    ring.w = Math.max(0, 1 - ring.z / 125) ** 1.3;
    if (act !== "seek" && act !== "home") {
      const awake = Math.ceil((houses.length * Math.min(rings, 4)) / 4);
      for (const [i, house] of byEar.entries()) {
        if (house.isLit || i >= awake || house.far > ring.z) continue;
        house.isLit = true;
        sound.chime([62, 65, 69, 72, 74, 77][i % 6], panOf(house.x), 0.045);
      }
      for (const [i, boat] of fleet.entries()) {
        if (boat.on || rings < 2 + Math.floor(i / 2) || Math.hypot(boat.x - ring.x, boat.z - ring.y) > ring.z) continue;
        boat.on = 1;
        sound.chime([50, 57, 62, 65, 69][i], panOf(boat.x), 0.09);
      }
    }
  }
  world.dawn.value = ease(dawn);
  haze.thick.value = follow(haze.thick.value, act === "dark" ? 1.0 : act === "dying" ? 1.0 : mix(act === "lane" ? 0.8 : 0.92, 0.10, ease(dawn)), dt, 0.6);
  swell.value = mix(1, 0.42, ease(dawn));
  lens.dark.value = Math.max(0, 1 - time / 1.6);
}
const byEar = houses.map((house) => Object.assign(house, { far: Math.hypot(house.x - TOWER.x - 4, house.z - TOWER.z) })).sort((a, b) => a.far - b.far);

const onScreen = new THREE.Vector3();
const seen = (x, y, z) => {
  onScreen.set(x, y, z).project(camera);
  return { x: ((onScreen.x + 1) / 2) * W, y: ((1 - onScreen.y) / 2) * H };
};
/** The button lies over the bell and its rope, never smaller than a finger. */
function dressBell() {
  const isThere = act === "dark" || act === "lane" || act === "home";
  if (rope.hidden === isThere) rope.hidden = !isThere;
  if (!isThere) return;
  const top = seen(bell.position.x, bell.position.y + 0.4, bell.position.z);
  const low = seen(bell.position.x, bell.position.y - 5.6, bell.position.z);
  const size = Math.max(64, low.y - top.y);
  Object.assign(rope.style, { width: `${size}px`, height: `${size}px`, transform: `translate(${(top.x + low.x) / 2 - size / 2}px, ${(top.y + low.y) / 2 - size / 2}px)` });
}

function step(dt) {
  time += dt;
  since += dt;
  idle += dt;
  world.time.value = time;
  const reach = Math.max(14, Math.hypot(spot.x - camera.position.x, spot.z - camera.position.z) * 0.45) * dt;
  if (keys.size > 0 && act === "seek") {
    idle = 0;
    aim.x = Math.max(-45, Math.min(60, aim.x + ((keys.has("ArrowRight") ? 1 : 0) - (keys.has("ArrowLeft") ? 1 : 0)) * reach));
    aim.z = Math.max(-106, Math.min(4, aim.z + ((keys.has("ArrowDown") ? 1 : 0) - (keys.has("ArrowUp") ? 1 : 0)) * reach * 1.2));
  }
  // The great lens is heavy and comes a little late.
  spot.x = follow(spot.x, aim.x, dt, 5);
  spot.z = follow(spot.z, aim.z, dt, 5);
  if (time > 2.2) tell("begin", 6);
  ({ seek, dying, dark, lane: sailHome, home })[act](dt);
  fleetMoves(dt);
  if (time > until) line.classList.remove("shown");
  sound.engine(last.speed, panOf(last.x));
  film(dt);
  show(dt);
  gulls();
}

let before = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - before) / 1000);
  if (now > before) measure((now - before) / 1000);
  before = now;
  step(dt);
  draw(dt);
  requestAnimationFrame(frame);
}

addEventListener("resize", () => {
  arrange();
  fit();
});
arrange();
fit();
if (globalThis.ascent) ascent.onLanguages((languages) => (speak(languages), label()));
else {
  speak(navigator.languages);
  label();
}
/** For the tour: where things are on the screen, and how far the night has come. */
globalThis.night = {
  run(seconds) {
    for (let t = 0; t < seconds; t += 1 / 30) step(1 / 30);
  },
  jump(to) {
    act = to;
    since = 0;
    hasFound = true;
    [last.x, last.z] = [place.x(14), -42];
  },
  strike,
  sharpen,
  get now() {
    return { act, rings, dawn, z: last.z, gate: GATES.findIndex(({ z }) => last.z < z + 2), lit: houses.filter(({ isLit }) => isLit).length, isFinished };
  },
  boat: () => seen(last.x, 0, last.z),
  gate: (i) => seen(place.x(GATES[i].x), 0, GATES[i].z + 5),
  bell: () => seen(bell.position.x, bell.position.y - 2, bell.position.z),
};
requestAnimationFrame(frame);
