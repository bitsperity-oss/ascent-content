// What happens around the hand while somebody holds: the seasons, the two who gave you the coin, the runners, the trees and the bridge.
import { clamp, follow, isCalm, mix, smooth } from "../../../shared/together/film.js";
import { footAt, palmAt, pond, snowAt } from "./hand.js";
import { crowd, folk } from "./people.js";
import { THREE, world } from "./stage.js";
import { air, ARCHES, BENCH, bridgeYaw, buildBridge, buildMarket, DECK, drops, onBridge, STALLS, works } from "./things.js";
import { buildTree, seasons } from "./tree.js";

const chance = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const bump = (a, b, c, d, x) => smooth((x - a) / (b - a)) * (1 - smooth((x - c) / (d - c)));

export const life = {
  /** Years that somebody has held the ice, and years that somebody has held what stays. */
  ice: 0,
  kept: 0,
  isKept: false,
  /** 0 nobody hurries, 1 everybody does. */
  hurry: 0,
  /** How many of the runners have come. */
  runners: 0,
  hose: 0,
  /** The two at the hand: there or not, and the way of the grown one onto the palm, from 0 to 1. */
  pair: 1,
  visit: 0,
  ida: 1,
  saw: 0,
  /** The hole is open, and how large the pond is. */
  open: 0,
  pond: 0,
  sawing: 0,
  time: 0,
  /** How fast the world goes. 0 stands still: nothing is lost. */
  flow: 1,
};

/** When the winters are. Four until the one in which Ida does not come back, then three, and at last a spring. */
export const roundOf = (y) => (y < 21.4 ? (y / 21.4) * 4 : 4 + ((y - 21.4) / 13.6) * 3.24);
const TREE = [3.75, -5.0];
let big;
let grove;
const grovePlaces = [];
{
  const next = chance(5);
  const spots = [];
  while (spots.length < 64) {
    const [x, z] = [next() * 44 - 22, -7.5 - next() * 44];
    if (Math.abs(z + 19 + 1.6 * Math.sin(x * 0.12)) < 4.6 + Math.abs(x) * 0.02) continue;
    if (Math.hypot(x - TREE[0], z - TREE[1]) < 5.4 || (Math.abs(x) < 3.4 && z > -9.5)) continue;
    // Not on the bridge and not where it begins.
    const [dx, dz] = [25.3, -20.1];
    const t = ((x + 11.8) * dx + (z + 10.4) * dz) / (dx * dx + dz * dz);
    if (t > -0.12 && t < 1.12 && Math.hypot(x + 11.8 - dx * t, z + 10.4 - dz * t) < 2.6) continue;
    if (spots.some((s) => Math.hypot(s[0] - x, s[1] - z) < 2.5)) continue;
    spots.push([x, z]);
  }
  spots.sort((a, b) => b[1] - a[1]);
  spots.forEach(([x, z], i) => grovePlaces.push({ x, z, from: 2.5 + (i / 64) * 17 + next() * 4, high: 3.0 + next() * 1.5 }));
}

const RUN = 46;
const runners = [];
function meetRunners() {
  const next = chance(21);
  const spot = () => {
    if (next() < 0.55) {
      const [x, z, yaw] = STALLS[Math.floor(next() * STALLS.length)];
      return [x + Math.sin(yaw) * 0.95 + (next() - 0.5) * 1.3, z + Math.cos(yaw) * 0.95 + next() * 0.35];
    }
    return [next() * 19 - 9.5, -7.2 - next() * 6];
  };
  for (let i = 0; i < RUN; i++) {
    const [x, z] = [next() * 22 - 11, -7.4 - next() * 7];
    const tone = next();
    const home = i % 3 === 0 ? grovePlaces[i] : { x: next() * 16 - 9, z: -7.4 - next() * 4.6 };
    runners.push({
      x, z, yaw: next() * 6, to: spot(), spot, phase: next() * 6, wait: next() * 2, fallen: 0, quick: 0.8 + next() * 0.5, coin: next() < 0.6 ? 1 : 0,
      look: { tone, height: 0.68 + next() * 0.1, skin: next() * 0.9, skirt: next() < 0.45 ? 0.6 : 0, hair: next() < 0.5 ? -1 : next() < 0.6 ? 1 : 0, grey: next() < 0.12 ? 0.8 : 0 },
      rest: [home.x + (next() - 0.5) * 1.3, home.z + 0.75 + next() * 0.5], sits: next() < 0.3 ? 1 : 0, stride: 0, sit: 0, far: next() * 6.28, next,
    });
  }
}

const petals = [];
const flakes = [];
function meetAir() {
  const next = chance(9);
  for (let i = 0; i < 340; i++) petals.push([next() * 13 - 5, next(), next() * 14 - 10, next() * 6, 0.7 + next() * 0.6]);
  for (let i = 0; i < 300; i++) flakes.push([next() * 22 - 11, next() * 8, next() * 24 - 17, next() * 6, 0.6 + next() * 0.8]);
}

export function buildLife() {
  big = buildTree({ seed: 1234, lights: 1150, step: 0.024, reach: 0.3, take: 0.04, high: 0.66, trees: 1, sides: 7, leaves: 9500, size: 0.023 });
  grove = buildTree({ seed: 77, lights: 120, step: 0.05, reach: 0.4, take: 0.09, high: 0.64, trees: grovePlaces.length, sides: 4, leaves: 560, size: 0.058 });
  buildBridge();
  buildMarket();
  meetRunners();
  meetAir();
}

/** Where the grown one goes: from the bench over the snow, up at the edge of the hand, to the coin. */
const WAY = [[2.75, -2.6], [2.65, -1.3], [2.15, -0.35], [1.42, -0.22]];
export function onWay(t) {
  const at = clamp(t) * (WAY.length - 1);
  const i = Math.min(WAY.length - 2, Math.floor(at));
  const k = at - i;
  const [a, b, c, d] = [WAY[Math.max(0, i - 1)], WAY[i], WAY[i + 1], WAY[Math.min(WAY.length - 1, i + 2)]];
  return [0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * k + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * k * k + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * k ** 3));
}

export const ages = [];
const tall = (age) => (age < 17 ? mix(0.23, 0.655, clamp(age / 17) ** 0.72) : 0.655);
const childish = (age) => clamp((15 - age) / 11);

function two() {
  ages.length = 0;
  const y = life.isKept ? life.kept : life.ice;
  if (life.pair < 0.01) return;
  const t = life.time;
  // The girl
  const age = 7 + y;
  const high = tall(age);
  const grown = clamp((age - 7) / 12);
  let [x, z] = life.isKept ? [mix(3.05, 2.98, grown), mix(-3.9, -2.75, grown)] : [mix(2.44, 2.5, grown), mix(-0.05, -0.12, grown)];
  let yaw = life.isKept ? mix(0.75, -1.15, smooth((y - 1.5) / 3)) : -1.25;
  let [stride, phase, stoop, nod, sit] = [0, 0, 0, 0.12, 0];
  let rest = 0;
  if (life.isKept) {
    // Plants the tree on her knees, then plays around it, then stands beside it.
    const plant = bump(0.05, 0.5, 1.3, 2, y);
    stoop = plant * 0.75;
    sit = plant * 0.5;
    const play = bump(2, 3, 7.5, 9.5, y);
    if (play > 0.01) {
      const a = t * 1.5 + 1;
      const [px, pz] = [TREE[0] + Math.cos(a) * 1.0, TREE[1] + 0.5 + Math.sin(a) * 0.9];
      [x, z] = [mix(x, px, play), mix(z, pz, play)];
      yaw = mix(yaw, Math.atan2(-Math.sin(a), Math.cos(a) * 0.9), play);
      stride = play * 0.75 * life.flow;
      phase = t * 9;
    }
    if (y < 2) [x, z] = [mix(TREE[0] - 0.42, x, smooth((y - 1.4) / 0.8)), mix(TREE[1] + 0.42, z, smooth((y - 1.4) / 0.8))];
    const alone = smooth((y - 21) / 0.8);
    [x, z] = [mix(x, 2.86, alone), mix(z, -2.9, alone)];
    nod = mix(nod, 0.45, bump(20.8, 21.2, 23, 24, y));
    // Then she sits down where the old one sat.
    rest = smooth((y - 21.24) / 0.22) * (1 - smooth(life.visit * 12));
    [x, z] = [mix(x, BENCH[0] + 0.06, rest), mix(z, BENCH[1] + 0.02, rest)];
    yaw = mix(yaw, BENCH[2], rest);
    stride = Math.max(stride, bump(0, 0.2, 0.7, 0.95, rest) * 0.35);
    if (rest > 0.02 && rest < 0.98) phase = rest * 9;
    sit = Math.max(sit, smooth((rest - 0.6) / 0.4));
    stoop = Math.max(stoop, rest * 0.08);
  }
  if (life.visit > 0) {
    const v = life.visit;
    const [ax, az] = onWay(v);
    const [bx, bz] = onWay(Math.min(1, v + 0.02));
    const k = smooth(v * 6);
    const from = [x, z];
    [x, z] = [mix(from[0], ax, k), mix(from[1], az, k)];
    if (v < 0.995) {
      yaw = Math.atan2(bx - ax, bz - az);
      stride = 0.42 * life.flow * smooth((1 - v) * 9);
      phase = v * 46;
    } else yaw = -Math.PI / 2 - 0.1;
    stoop = 0.34 * smooth((v - 0.93) / 0.07);
    nod = mix(nod, 0.24, smooth((v - 0.8) / 0.2));
  }
  const ground = footAt(x, z);
  const given = life.isKept ? smooth((y - 33) / 0.4) : 0;
  crowd.add(x, ground + sit * rest * 0.075, z, yaw, { height: high, child: childish(age), tone: 0.42, skin: 0.12, scarf: 1 - given, skirt: 0.75, hair: 1, stoop, nod, stride, phase, sit, left: life.isKept ? 0 : 0.1, dyed: 0.9 });
  ages.push({ key: "girl", at: new THREE.Vector3(x, ground + high * (1.05 + 0.12 * childish(age)) + 0.10 - rest * 0.1, z), age: Math.floor(age), show: life.pair * (1 - smooth(life.visit * 3 - 2) * (life.isKept ? 1 : 0)) });

  // Ida
  const old = 68 + y;
  const here = life.ida * (1 - clamp((y - 20.7) / 0.45));
  if (here > 0.01) {
    const bent = clamp((old - 70) / 18);
    const sits = life.isKept ? smooth((y - 9) / 1.5) : 0;
    const [ix, iz] = life.isKept ? [mix(2.7, BENCH[0] + 0.06, sits), mix(-4.0, BENCH[1] + 0.02, sits)] : [3.3, -0.55];
    const g = footAt(ix, iz);
    // She gets light, like breath in the cold, and is gone.
    crowd.add(ix, g + sits * 0.075, iz, life.isKept ? mix(0.5, BENCH[2], sits) : -1.1, { height: 0.6 * mix(1, 0.94, bent), gone: 1 - here, stoop: 0.1 + bent * (sits > 0.5 ? 0.16 : 0.42), grey: 1, skin: 0.1, tone: 0.72, skirt: 1.15, hair: 2, nod: 0.05, sit: sits, dyed: 0.8 });
    ages.push({ key: "ida", at: new THREE.Vector3(ix, g + 0.60 - sits * 0.08 - bent * 0.05 + 0.14, iz), age: Math.floor(old), show: life.pair * here });
  }
  // The next one: comes in spring, learns to walk beside the bench, and wears the scarf.
  if (life.isKept && y > 28) {
    const small = y - 28;
    const h = tall(small);
    let [cx, cz] = [mix(2.2, 2.02, clamp(small / 7)), mix(-2.75, -2.6, clamp(small / 7))];
    let cy = -0.9;
    let [cs, cp] = [0, 0];
    if (small > 2 && small < 6.4) {
      const a = t * 1.7;
      const k = bump(2, 2.8, 5.6, 6.4, small);
      [cx, cz] = [mix(cx, 2.4 + Math.cos(a) * 0.55, k), mix(cz, -2.3 + Math.sin(a) * 0.45, k)];
      cy = Math.atan2(-Math.sin(a), Math.cos(a) * 0.8);
      [cs, cp] = [k * 0.7 * life.flow, t * 10];
    }
    if (life.visit > 0) {
      const v = clamp(life.visit * 1.08 - 0.06);
      const [ax, az] = onWay(v);
      const [bx, bz] = onWay(Math.min(1, v + 0.02));
      const k = smooth(v * 6);
      [cx, cz] = [mix(cx, ax - 0.1, k), mix(cz, az + 0.42, k)];
      cy = v < 0.99 ? Math.atan2(bx - ax, bz - az) : -Math.PI / 2 + 0.25;
      [cs, cp] = [0.5 * life.flow * smooth((1 - v) * 9), v * 66];
    }
    const g2 = footAt(cx, cz);
    crowd.add(cx, g2, cz, cy, { height: h * smooth(small * 4 + 0.05), child: childish(small), tone: 0.2, skin: 0.3, scarf: given, skirt: 0.5, hair: 1, stride: cs, phase: cp, nod: 0.25 * smooth((life.visit - 0.9) * 10), left: life.visit > 0.98 ? 0.9 : 0, right: life.visit > 0.98 ? 0.9 : 0, dyed: 1 });
    ages.push({ key: "small", at: new THREE.Vector3(cx, g2 + h * 1.17 + 0.10, cz), age: Math.floor(small + 1e-6), show: life.pair });
  }
}

function crowdStep(dt) {
  const y = life.kept;
  const still = life.isKept;
  const many = Math.round(life.runners * RUN);
  const fast = still ? 0 : life.hurry;
  runners.forEach((one, i) => {
    if (i >= many) return;
    const calm = still ? 1 : 0;
    const goal = calm && y > 0.6 + (i % 9) * 0.25 ? one.rest : one.to;
    const [dx, dz] = [goal[0] - one.x, goal[1] - one.z];
    const far = Math.hypot(dx, dz);
    let speed = calm ? (y > 0.6 ? 0.8 : 0) : (0.7 + fast * 3.1) * one.quick;
    if (one.fallen > 0) {
      one.fallen -= dt;
      speed = 0;
    }
    if (far < 0.22) {
      speed = 0;
      if (!calm) {
        one.wait -= dt * (1 + fast * 2);
        if (one.wait < 0) {
          one.to = one.spot();
          one.wait = 0.25 + one.next() * 0.5;
          one.coin = one.coin ? 0 : 1;
          if (one.next() < 0.10 * fast && !isCalm) one.fallen = 0.9;
        }
      }
    }
    if (speed > 0) {
      const wanted = Math.atan2(dx, dz);
      let turn = ((wanted - one.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      if (turn < -Math.PI) turn += Math.PI * 2;
      one.yaw += turn * Math.min(1, dt * (3 + speed * 3));
      const s = Math.min(speed * dt, far);
      one.x += Math.sin(one.yaw) * s;
      one.z += Math.cos(one.yaw) * s;
      one.phase += s * 7.2;
    } else if (calm) one.yaw = follow(one.yaw, Math.atan2(1.5 - one.x, -2 - one.z), dt, 1.2);
    one.stride = follow(one.stride, speed > 0 ? Math.min(1.05, 0.28 + speed * 0.26) : 0, dt, 9);
    one.sit = follow(one.sit, one.fallen > 0 || (calm && one.sits && far < 0.3) ? 1 : 0, dt, one.fallen > 0 ? 14 : 2.5);
  });
}
function crowdDraw() {
  const y = life.kept;
  const many = Math.round(life.runners * RUN);
  runners.forEach((one, i) => {
    if (i >= many) return;
    const g = footAt(one.x, one.z);
    const up = one.coin && !life.isKept && one.fallen <= 0 ? 2.5 : one.fallen > 0 ? 2.2 : 0;
    // Look up at first, when it gets quiet.
    const wonder = life.isKept ? bump(0, 0.2, 2.2, 4, y) : 0;
    crowd.add(one.x, g, one.z, one.yaw, { ...one.look, stride: one.stride, phase: one.phase, sit: one.sit, skirt: one.look.skirt * (1 - one.sit), left: up, right: up, nod: -0.45 * wonder, stoop: one.sit * 0.1 });
    if (up > 2.3 && life.ice >= 0) drops.add(one.x + Math.sin(one.yaw) * (0.06 + one.stride * 0.1), g + one.look.height * 1.2 + Math.abs(Math.cos(one.phase)) * one.stride * 0.03, one.z + Math.cos(one.yaw) * (0.06 + one.stride * 0.1), 0.115, [1, 0.3, 1], 1);
  });
}

/** The friendly one with the hose, those who stand near him, and the arc of water. */
const HOSE = [-7.4, -6.7];
function hose() {
  if (life.hose < 0.01) return;
  const t = life.time;
  const [x, z] = HOSE;
  const g = snowAt(x, z);
  const yaw = 0.95 + Math.sin(t * 0.6) * 0.35;
  crowd.add(x, g, z, yaw, { height: 0.7 * smooth(life.hose * 4), tone: 0.55, skin: 0.15, hair: -1, left: 1.35, right: 1.2 + 0.9 * bump(0.55, 0.65, 0.85, 0.95, (t * 0.23) % 1), stoop: -0.06 });
  const n = Math.round(260 * life.hose);
  for (let i = 0; i < n; i++) {
    const k = (i * 0.61803 + t * (0.85 + ((i * 0.37) % 0.13))) % 1;
    const s = k * 1.05;
    const wide = ((i * 0.7548) % 1) - 0.5;
    const a = yaw - 0.1 + wide * 0.26 * (0.3 + k);
    const d = 0.35 + s * 3.0;
    const h = g + 0.55 + s * (1.75 + 0.5 * (((i * 0.5698) % 1) - 0.5) * k) - s * s * 2.35;
    if (h < g) continue;
    air.add(2, x + Math.sin(a) * d, h, z + Math.cos(a) * d, 0.035 + 0.04 * ((i * 0.31) % 1), 0, i);
  }
  [[0.7, 0.5], [0.1, 1.05], [-0.7, 0.75], [1.05, -0.35]].forEach(([dx, dz], i) => {
    const hop = Math.abs(Math.sin(t * 3 + i)) * 0.05;
    const y = snowAt(x + dx, z + dz) + hop;
    crowd.add(x + dx, y, z + dz, Math.atan2(-dx, -dz), { height: 0.62 * smooth(life.hose * 4 - 0.4 * i), tone: 0.1 + i * 0.22, skin: i * 0.25, skirt: i % 2 ? 0.6 : 0, hair: i % 2 ? 1 : -1, left: 2.6, right: 2.6 });
    drops.add(x + dx, y + 0.85, z + dz, 0.24 * smooth(life.hose * 4 - 0.4 * i), [1, 0.25, 1], 1);
  });
}

/** Whoever works for a coin: walks around it with the saw. */
export const HOLE = [-3.75, -5.1];
function cutter() {
  if (life.sawing < 0.01) return;
  const a = -1.9 + life.saw * Math.PI * 2;
  const r = 1.02;
  const [x, z] = [HOLE[0] + Math.cos(a) * r, HOLE[1] + Math.sin(a) * r];
  const pull = Math.sin(life.time * 11) * life.flow;
  const yaw = Math.atan2(-Math.cos(a) * 0.5 - Math.sin(a), -Math.sin(a) * 0.5 + Math.cos(a));
  const g = snowAt(x, z);
  crowd.add(x, g, z, yaw, { height: 0.66 * smooth(life.sawing * 3), tone: 0.3, skin: 0.45, hair: -1, stoop: 0.62 + pull * 0.08, left: 0.45 + pull * 0.3, right: 0.45 + pull * 0.3, stride: 0.16, phase: life.time * 2 });
  for (let i = 0; i < 22 * life.flow; i++) {
    const k = (life.time * 1.9 + i / 22) % 1;
    const b = i * 2.4 + Math.floor(life.time * 1.9 + i / 22);
    air.add(3, HOLE[0] + Math.cos(a + 0.25) * 0.74 + Math.cos(b) * k * 0.4, g + 0.1 + k * 0.75 - k * k * 1.1, HOLE[1] + Math.sin(a + 0.25) * 0.74 + Math.sin(b) * k * 0.4, 0.045 * (1 - k * 0.6), 0, i);
  }
}

export function stepLife(dt) {
  life.time += dt * life.flow;
  const slow = dt * life.flow;
  pond.hole.value.set(...HOLE, life.saw, life.open);
  pond.much.value = life.isKept ? 0 : life.pond;
  works.pace.value = life.isKept ? 14 : 400;
  crowdStep(slow);
  const y = life.kept;
  let [snow, green, gold, open, bloom, leaf, white] = [1, 0, 0, 0, 0, 0, 1];
  if (life.isKept) {
    const u = ((roundOf(y) % 1) + 1) % 1;
    snow = 1 - bump(0.07, 0.17, 0.86, 0.97, u);
    green = smooth((y - 0.3) / 0.8);
    gold = bump(0.62, 0.76, 0.98, 1, u);
    open = 1 - snow;
    bloom = bump(0.13, 0.21, 0.29, 0.4, u);
    leaf = bump(0.27, 0.42, 0.78, 0.93, u);
    white = snow;
    // The last spring is long.
    if (y > 34) bloom = Math.max(bloom, smooth((u - 0.13) / 0.08));
    if (y > 34) leaf *= 0.12;
  }
  world.land.value.set(snow, green, gold, open);
  seasons.crown.value.set(bloom, leaf, gold, white);
  seasons.wind.value = 0.5 + 0.5 * life.flow;
  folk.colour.value = life.isKept ? smooth((y - 1) / 14) * 0.95 : 0;
  works.bridge.value = life.isKept ? 1.42 + (ARCHES - 1.42 + 0.02) * smooth((y - 2) / 32.6) * 1 + (y >= 34.9 ? 0.1 : 0) : 1.42;
  works.market.value = life.isKept ? (y < 1 ? 0.99 : 1.0 + clamp((y - 6) / 3) * 0.3) : life.runners > 0 ? 0.02 + life.runners * 0.9 : 0;
  big.set(0, TREE[0], snowAt(...TREE) - 0.08, TREE[1], 7.4, life.isKept ? smooth((y - 0.9) / 0.5) * 0.03 + 0.97 * clamp((y - 1) / 33.5) ** 0.72 : 0, 0.6);
  grovePlaces.forEach((one, i) => grove.set(i, one.x, snowAt(one.x, one.z) - 0.06, one.z, one.high, life.isKept ? clamp((y - one.from) / 13) ** 0.7 : 0));
  // The sun: it goes from left to right over the years, and at the end it stands low and warm.
  life.season = { snow, bloom, leaf, gold };
}

export function drawLife() {
  crowd.begin();
  air.begin();
  two();
  crowdDraw();
  hose();
  cutter();
  const y = life.kept;
  const t = life.time;
  if (life.isKept) {
    // Over the bridge, as soon as it carries.
    const done = clamp((works.bridge.value - 1) / (ARCHES - 1));
    for (let i = 0; i < 15; i++) {
      if (y < 9 + i * 1.6) break;
      const back = i % 2 ? 1 : -1;
      let k = (i * 0.137 + t * (0.010 + (i % 3) * 0.002)) % 1;
      if (back > 0) k = 1 - k;
      const end = done >= 0.995 ? 1 : (Math.floor(done * (ARCHES - 1)) + 0.9) / ARCHES;
      if (k > end) continue;
      const p = onBridge(k, back * 0.32);
      crowd.add(p.x, DECK + 0.09, p.z, bridgeYaw + (back > 0 ? Math.PI : 0), { height: i % 5 === 4 ? 0.42 : 0.62, child: i % 5 === 4 ? 0.8 : 0, tone: (i * 0.37) % 1, skin: (i * 0.29) % 1, stride: 0.4, phase: t * 5 + i, skirt: i % 2 ? 0.6 : 0, hair: i % 3 ? 1 : -1 });
    }
    // Builders where the next stone goes.
    if (y > 2 && done < 0.995) for (let i = 0; i < 4; i++) {
      const k = clamp((Math.floor(works.bridge.value + 0.1) - 0.12 - i * 0.17) / ARCHES);
      const p = onBridge(k, i % 2 ? 0.35 : -0.35);
      crowd.add(p.x, DECK + 0.09, p.z, bridgeYaw + Math.sin(t + i) * 0.7, { height: 0.63, tone: 0.2 + i * 0.2, skin: i * 0.3, hair: -1, stoop: 0.3 + 0.25 * Math.sin(t * 3 + i * 2), left: 0.9 + 0.6 * Math.sin(t * 3 + i * 2), right: 0.9 + 0.6 * Math.sin(t * 3 + i * 2) });
    }
    const { bloom, gold, snow } = life.season;
    const grown = clamp((y - 4) / 20);
    const falling = Math.max(bump(0.2, 0.5, 0.95, 1.01, bloom), y > 34 ? bloom : 0) * grown;
    const late = gold * bump(0, 0.2, 0.8, 1, gold) * grown * (1 - snow);
    petals.forEach(([px, k0, pz, seed, quick], i) => {
      const isLeaf = i / petals.length < late * 0.8;
      if (!isLeaf && i / petals.length > falling) return;
      const k = (k0 + t * 0.055 * quick) % 1;
      const drift = Math.sin(t * 0.7 + seed) * 0.5;
      const [ax, az] = [px + 3 - k * 3.4 + drift, pz + Math.cos(t * 0.5 + seed) * 0.4 + k * 1.2];
      const ground = footAt(ax, az);
      const h = ground + 0.015 + (6.5 * grown + 0.8) * Math.max(0, 1 - k * 1.25);
      air.add(isLeaf ? 4 : 0, ax, h, az, isLeaf ? 0.10 : 0.082, k < 0.8 ? t * (1.6 + quick) + seed : seed, seed);
    });
    const storm = 0.4 * (1 - smooth((y - 0.05) / 0.5)) + smooth(snow) * bump(20, 21, 23.5, 24.2, y) + 0.45 * bump(0.2, 0.6, 0.9, 1.0, snow) * (y > 1 ? 1 : 0);
    flakes.forEach(([fx, fh, fz, seed, quick], i) => {
      if (i / flakes.length > storm) return;
      const h = (((fh - t * 0.75 * quick) % 8) + 8) % 8;
      air.add(1, fx + Math.sin(t * 0.8 + seed) * 0.4, h - 0.8, fz, 0.05 + 0.03 * quick);
    });
  }
  crowd.end();
  air.end();
}
export { palmAt };
