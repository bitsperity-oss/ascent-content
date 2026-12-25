// The ground of the valley as numbers: how high it is, where the water stands, where houses, lanes and people are.
// Metres. x goes to the right, y up, z towards the one who looks. The sea lies at y = 0. No picture is made here.
import { clamp, mix, smooth } from "../film.js";

export function randomOf(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TABLE = new Uint8Array(512);
{
  const random = randomOf(41);
  const all = Uint8Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const k = Math.floor(random() * (i + 1));
    [all[i], all[k]] = [all[k], all[i]];
  }
  TABLE.set(all);
  TABLE.set(all, 256);
}
const GX = Float32Array.from({ length: 256 }, (_, i) => Math.cos(i * 2.399963));
const GY = Float32Array.from({ length: 256 }, (_, i) => Math.sin(i * 2.399963));
/** Gradient noise, about -0.7 to 0.7. */
export function noise(x, y) {
  const fx = Math.floor(x);
  const fy = Math.floor(y);
  const u = x - fx;
  const v = y - fy;
  const i = fx & 255;
  const j = fy & 255;
  const near = TABLE[i] + j;
  const next = TABLE[i + 1] + j;
  const a = TABLE[near];
  const b = TABLE[next];
  const c = TABLE[near + 1];
  const d = TABLE[next + 1];
  const s = u * u * u * (u * (u * 6 - 15) + 10);
  const t = v * v * v * (v * (v * 6 - 15) + 10);
  const low = (GX[a] * u + GY[a] * v) * (1 - s) + (GX[b] * (u - 1) + GY[b] * v) * s;
  const high = (GX[c] * u + GY[c] * (v - 1)) * (1 - s) + (GX[d] * (u - 1) + GY[d] * (v - 1)) * s;
  return low * (1 - t) + high * t;
}
function fbm(x, y, octaves) {
  let sum = 0;
  for (let i = 0, a = 1; i < octaves; i++, a *= 0.5) {
    sum += noise(x, y) * a;
    const over = x * 1.62 + y * 1.18 + 3.1;
    y = y * 1.62 - x * 1.18 + 7.7;
    x = over;
  }
  return sum;
}
/** Sharp edges like the ridges of rock, about 0 to 1.6. */
function ridged(x, y, octaves) {
  let sum = 0;
  let weight = 1;
  for (let i = 0, a = 1; i < octaves; i++, a *= 0.5) {
    let n = 1 - Math.abs(noise(x, y)) * 2.1;
    n = n > 0 ? n * n : 0;
    sum += n * a * weight;
    weight = Math.min(1, n * 1.7);
    const over = x * 1.62 + y * 1.18 + 5.3;
    y = y * 1.62 - x * 1.18 + 1.9;
    x = over;
  }
  return sum;
}
const step = (a, b, x) => smooth((x - a) / (b - a));
/** The larger of two, with a round seam. */
const larger = (a, b, k) => {
  const h = clamp(0.5 + (0.5 * (a - b)) / k);
  return mix(b, a, h) + k * h * (1 - h);
};

/** The middle of the gorge at a depth. It begins at the bay and ends under the waterfall at z = -1240. */
export const gorgeAt = (z) => 26 * Math.sin(z * 0.0047) + 34 * Math.sin(z * 0.0019) * smooth(-z / 500) + 6 * Math.sin(z * 0.021);
export const GORGE_END = -1240;
/** Half as wide as the gorge is at its rim. */
export const gorgeWide = (z) => mix(34, 17, step(0, 260, -z)) + 9 * step(30, -110, -z) + 5 * noise(z * 0.021, 4.4) + mix(0, 26, step(-1050, -1230, z));
/** How high the river runs. */
const riverAt = (z) => Math.max(-3, -z * 0.052 - 2.5);

const PEAKS = [
  // x, z, high, wide, how many ridges, how they are turned
  [-330, -2380, 800, 1080, 3, 0.55],
  [-1080, -2300, 400, 900, 4, 0.2],
  [-1850, -2600, 560, 1200, 3, 1.2],
  [980, -2950, 430, 1050, 4, 0.8],
  [1640, -2350, 520, 1000, 3, 0.1],
  [290, -3700, 200, 900, 3, 0.3],
];
const HILL = [[-660, 330], [-420, 610], [40, 706]];
const HILL_WIDE = 150;
/** The arm of land that closes the bay towards us: how far one is on it (in metres from its edge), and how far along. */
let hillAlong = 0;
function onHill(x, z) {
  let best = -1e9;
  for (let i = 0; i < 2; i++) {
    const ax = HILL[i][0];
    const az = HILL[i][1];
    const bx = HILL[i + 1][0] - ax;
    const bz = HILL[i + 1][1] - az;
    const t = clamp(((x - ax) * bx + (z - az) * bz) / (bx * bx + bz * bz));
    const px = x - ax - bx * t;
    const pz = z - az - bz * t;
    const d = HILL_WIDE - Math.sqrt(px * px + pz * pz);
    if (d > best) {
      best = d;
      hillAlong = (i + t) / 2;
    }
  }
  return best;
}
export const LAKE = { x: -20, z: -1395, y: 262, wide: 105 };
export const PASTURE = { x: 560, z: -1330, y: 372, wide: 150 };
const isVillage = (x, z, off) => step(520, 360, Math.abs(off)) * step(-660, -520, z) * step(8, 22, Math.abs(off) - 14);

/** How high the ground is. */
export function heightAt(x, z) {
  const off = x - gorgeAt(z);
  const side = Math.abs(x);
  const coast = noise(x * 0.006, 3.3) * 34 + noise(x * 0.021, 8.1) * 9;
  // Metres from the shore of the bay, which bends towards us on both sides
  const inland = -z + (x < 0 ? 0.00125 : 0.00082) * x * x + coast - 6;
  const arm = x < 320 && z > 60 ? onHill(x, z) : -999;
  const along = hillAlong;
  let h;
  if (inland < 0) h = Math.max(-14, inland * 0.16);
  else {
    // Beach, then the slope that carries the houses, then pasture
    h = 2.4 * step(0, 24, inland) + 168 * (1 - Math.exp(-Math.max(0, inland - 16) / 455)) + Math.max(0, inland - 700) * 0.07;
    h += step(380, 1000, side) * step(20, 520, inland) * (80 + 100 * fbm(x * 0.0022, z * 0.0022, 3));
    h += (noise(x * 0.0052 + 3, z * 0.0052) * 46 + noise(x * 0.013, z * 0.013) * 13 + noise(x * 0.031, z * 0.031) * 3) * step(20, 160, inland);
  }
  if (arm > -90) {
    const top = mix(70, 97, along) + noise(x * 0.012, z * 0.012) * 9 * step(60, 90, arm);
    const hill = arm < 0 ? arm * 0.16 : top * step(-6, 118, arm) ** 1.15 + noise(x * 0.03, z * 0.03) * 7 * step(4, 40, arm) * step(125, 80, arm);
    h = larger(h, hill, 9);
  }
  // The mountains
  if (z < -520 || side > 620) {
    const wx = x + 90 * noise(x * 0.0021, z * 0.0021);
    const wz = z + 90 * noise(x * 0.0021 + 9, z * 0.0021);
    let rock = 0;
    for (let i = 0; i < PEAKS.length; i++) {
      const peak = PEAKS[i];
      const dx = wx - peak[0];
      const dz = wz - peak[1];
      const r = Math.sqrt(dx * dx + dz * dz);
      const wide = peak[3];
      if (r > wide * 1.35) continue;
      const d = (r / wide) * (1 + 0.24 * Math.cos(peak[4] * (Math.atan2(dz, dx) + peak[5])) * Math.min(1, r / 200));
      if (d >= 1) continue;
      const high = peak[2] * (1 - d) ** 1.34;
      rock = larger(rock, high, Math.min(50, high, rock + 0.001));
    }
    if (rock > 0) {
      const rough = ridged(x * 0.0036 + 2.2, z * 0.0036, 6);
      h += rock * (0.8 + 0.2 * rough) * step(-480, -1250, z + (side > 620 ? (620 - side) * 1.3 : 0)) + fbm(x * 0.011, z * 0.011, 4) * 14 * step(60, 300, rock);
    }
  }
  // A lake in a hollow, and a meadow that lies almost flat
  const lake = Math.hypot((x - LAKE.x) * 0.82, z - LAKE.z) + noise(x * 0.012, z * 0.012) * 26;
  h = mix(LAKE.y - 7 * step(LAKE.wide, LAKE.wide * 0.6, lake), h, step(LAKE.wide * 0.86, LAKE.wide * 2.3, lake));
  if (lake > LAKE.wide * 0.8 && lake < LAKE.wide * 1.5) h = Math.max(h, LAKE.y + 2.5 * step(LAKE.wide * 0.86, LAKE.wide * 1.1, lake) - 6 * step(26, 10, Math.abs(off)) * step(LAKE.z, LAKE.z + 60, z));
  const pasture = Math.hypot(x - PASTURE.x, (z - PASTURE.z) * 1.25);
  h = mix(PASTURE.y + (z - PASTURE.z) * -0.13 + noise(x * 0.013, z * 0.013) * 8, h, step(PASTURE.wide * 0.6, PASTURE.wide * 1.7, pasture));
  // Shelves for the houses
  const village = inland > 26 && z > -700 && z < 260 ? isVillage(x, z, off) : 0;
  if (village > 0 && h > 6) {
    const k = h / SHELF;
    const f = k - Math.floor(k);
    h = mix(h, (Math.floor(k) + step(0.42, 0.98, f)) * SHELF, 0.72 * village);
  }
  // The gorge cuts through all of it.
  if (z > GORGE_END - 60 && z < 150 && Math.abs(off) < 120) {
    const wide = gorgeWide(z);
    const rough = noise(x * 0.05, z * 0.05) * 9 + noise(x * 0.13, z * 0.13) * 3.4;
    const wall = step(wide * 0.42, wide + 3, Math.abs(off) + rough * 0.7) ** 1.5;
    const end = step(GORGE_END - 14, GORGE_END + 16, z + rough);
    const floor = riverAt(z) + Math.abs(off) * 0.16;
    h = mix(h, Math.min(h, mix(floor, h, wall)), end * step(60, -20, z + Math.max(0, Math.abs(off) - 30)));
  }
  return h;
}
export const SHELF = 9;
/** Which way is up there. */
export function slopeAt(x, z, reach = 4) {
  const [dx, dz] = [(heightAt(x + reach, z) - heightAt(x - reach, z)) / (2 * reach), (heightAt(x, z + reach) - heightAt(x, z - reach)) / (2 * reach)];
  return { dx, dz, steep: Math.hypot(dx, dz) };
}
const ground = (x, z, up = 0) => ({ x, y: Math.max(0, heightAt(x, z)) + up, z });

/** Named places. y is the ground. */
export const PLACES = {
  /** The rock in the bay and the lamp on it. */
  mast: { x: 6, y: 0, z: 92, lamp: 104 },
  /** Where we stand: the end of the hill in front of the bay. */
  hill: ground(20, 662),
  westRim: ground(gorgeAt(-250) - gorgeWide(-250) - 5, -250),
  eastRim: ground(gorgeAt(-250) + gorgeWide(-250) + 5, -250),
  jetty: ground(-128, 4),
  landing: ground(176, 10),
  /** A wide sandy beach on the right side, with room for a lighthouse on its spit. */
  beach: ground(330, 78),
  market: ground(-176, -128),
  /** A ledge high on the left. */
  ledge: ground(-430, -330),
  hut: ground(PASTURE.x - 20, PASTURE.z + 24),
  lake: { x: LAKE.x, y: LAKE.y, z: LAKE.z },
  waterfall: { x: gorgeAt(GORGE_END), y: LAKE.y - 3, z: GORGE_END + 6, foot: riverAt(GORGE_END) },
  summit: ground(-250, -2250),
};

/** On a level line: the z at which the slope of the village has this height. */
function levelAt(x, y, near) {
  let [front, back] = [near, -760];
  if (heightAt(x, front) > y) return undefined;
  for (let z = front; z > back; z -= 9) {
    if (heightAt(x, z) >= y) {
      front = z + 9;
      back = z;
      break;
    }
  }
  if (back === -760) return undefined;
  for (let i = 0; i < 7; i++) {
    const z = (front + back) / 2;
    if (heightAt(x, z) >= y) back = z;
    else front = z;
  }
  return back;
}

/** Lanes run level through both villages, one above the other. */
export const lanes = [];
export const houses = [];
{
  const random = randomOf(5);
  for (const side of [-1, 1]) {
    for (let row = 0; row < 17; row++) {
      const y = 6.5 + row * SHELF;
      let lane = [];
      const long = 520 - 9 * row + 40 * Math.sin(row * 1.7 + side);
      for (let r = 20; r < long; r += 6) {
        const guess = gorgeAt(-y * 2.6);
        const x = guess + side * (r + 14);
        const z = levelAt(x, y, 0.0013 * x * x + 24);
        const isHere = z !== undefined && z > -520 + 260 * noise(x * 0.008, 7.7) - 60 * Math.cos(x * 0.011) && Math.abs(x - gorgeAt(z)) > gorgeWide(z) + 9;
        const last = lane.at(-1);
        if (!isHere || (last && Math.abs(last.z - z) > 26)) {
          if (lane.length > 4) lanes.push({ side, row, points: lane });
          lane = [];
          if (!isHere) continue;
        }
        lane.push({ x, y, z });
      }
      if (lane.length > 4) lanes.push({ side, row, points: lane });
    }
  }
  const taken = [];
  const isFree = (x, z, r) => taken.every(([a, b, q]) => (a - x) ** 2 + (b - z) ** 2 > (r + q) ** 2);
  const put = (x, z, size, turn, more = {}) => {
    // It stands on the highest corner and has a foot of stone below.
    const [c, s] = [Math.cos(turn), Math.sin(turn)];
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => heightAt(x + (a * size[0] * c + b * size[2] * s) / 2, z + (-a * size[0] * s + b * size[2] * c) / 2));
    const y = Math.max(...corners) - 0.6;
    const seed = random();
    const house = { x, y, z, turn, size, foot: y - Math.min(...corners) + 1, seed, kind: "house", ...more };
    // No two are alike: some are low under a steep roof, some stretch. The rows of windows stay whole.
    if (house.kind === "house") {
      house.roof *= 0.72 + ((seed * 17) % 1) * 0.75;
      house.size = [size[0], size[1] + (((seed * 41) % 1) - 0.35) * 0.9, size[2]];
    }
    houses.push(house);
    taken.push([x, z, Math.max(size[0], size[2]) * 0.5]);
  };
  // The town hall with its clock tower first, then the rest find their place around it.
  {
    const { x, z } = PLACES.market;
    put(x - 34, z - 30, [9, 15, 9], 0.12, { roof: 4.5, hip: 1, kind: "tower" });
    put(x - 47, z - 31, [18, 8.5, 11], 0.12, { roof: 7, kind: "hall" });
    taken.push([x, z, 17]);
  }
  for (const { side, row, points } of lanes) {
    let next = 2 + random() * 8;
    for (let i = 1; i < points.length - 1; i++) {
      const [a, b, c] = [points[i - 1], points[i], points[i + 1]];
      next -= Math.hypot(b.x - a.x, b.z - a.z);
      if (next > 0) continue;
      const off = Math.abs(b.x - gorgeAt(b.z));
      const crowd = Math.exp(-(((off - 130) / 250) ** 2)) * mix(1.1, 0.7, row / 17) + 0.95 * noise(b.x * 0.0135 + side * 5, b.z * 0.0135 + 2.2) + 0.25 * noise(b.x * 0.04, b.z * 0.04);
      const wide = 7 + random() * 4.5;
      next = wide + mix(30, 1.2, clamp(crowd * 1.2)) * (0.5 + random());
      if (crowd < 0.16) continue;
      const turn = Math.atan2(-(c.z - a.z), c.x - a.x); // along the lane
      const back = 5.2 + random() * 2;
      const [nx, nz] = [Math.sin(turn), Math.cos(turn)]; // down, towards the bay
      const [x, z] = [b.x - nx * back, b.z - nz * back];
      if (z > 170 || Math.abs(x - gorgeAt(z)) < gorgeWide(z) + 9 || !isFree(x, z, wide * 0.44)) continue;
      const floors = random() < 0.24 ? 3 : random() < 0.75 ? 2 : 1;
      const isAcross = random() < 0.38;
      put(x, z, [wide, 1.4 + floors * 2.7, 6.4 + random() * 2.2], turn + (random() - 0.5) * 0.16 + (isAcross ? Math.PI / 2 : 0), { roof: 2.9 + random() * 1.5 });
    }
  }
  // Farms further out, the hut on the pasture
  for (let i = 0; i < 420 && houses.length < 1400; i++) {
    const [x, z] = [(random() - 0.5) * 1500, 160 - random() * 960];
    const y = heightAt(x, z);
    if (y < 12 || y > 260 || Math.abs(x - gorgeAt(z)) < 60 || slopeAt(x, z, 8).steep > 0.42 || !isFree(x, z, 20)) continue;
    const { dx, dz } = slopeAt(x, z, 8);
    const turn = Math.atan2(-dx, -dz);
    if (houses.filter((one) => one.kind === "farm").length > 62) break;
    put(x, z, [10 + random() * 4, 5.2, 8], turn, { roof: 4, kind: "farm" });
  }
  const { hut } = PLACES;
  put(hut.x, hut.z, [9, 3.2, 7], 0.35, { roof: 3.6, kind: "hut" });
}

const walk = (points, every) => {
  const out = [];
  let left = 0;
  for (let i = 1; i < points.length; i++) {
    const [[ax, az], [bx, bz]] = [points[i - 1], points[i]];
    const long = Math.hypot(bx - ax, bz - az);
    let at = left;
    for (; at < long; at += every) out.push([mix(ax, bx, at / long), mix(az, bz, at / long)]);
    left = at - long;
  }
  return out;
};
/** Through these points and round at the corners. */
function curve(points, times = 3) {
  for (let k = 0; k < times; k++) {
    points = points.flatMap((p, i) => {
      const next = points[i + 1];
      if (!next) return [p];
      const [a, b] = [0.25, 0.75].map((t) => [mix(p[0], next[0], t), mix(p[1], next[1], t)]);
      return i === 0 ? [p, b] : i === points.length - 2 ? [a, next] : [a, b];
    });
  }
  return points;
}
/** Ways one can walk, as lists of [x, z]. */
export const paths = {
  /** From where we stand along the hill and round the bay to the first houses. */
  hill: curve([[26, 664], [-60, 668], [-170, 650], [-290, 622], [-400, 580], [-500, 505], [-575, 410], [-585, 320], [-540, 235], [-450, 160], [-350, 95], [-262, 42], [-190, 12], [-128, 0]]),
  west: curve([[-128, 0], [-150, -60], [-118, -110], [-176, -150], [-130, -205], [-196, -255], [-140, -310], [-215, -370], [-170, -440], [-260, -520], [-215, -600]]),
  east: curve([[176, 6], [150, -50], [196, -100], [140, -160], [205, -215], [150, -270], [220, -330], [175, -400], [250, -470], [215, -560], [280, -640]]),
  /** Up to the snowy pasture with the hut, on the right. */
  pasture: curve([[280, -640], [360, -720], [300, -800], [420, -860], [350, -940], [480, -1000], [410, -1080], [540, -1130], [480, -1210], [560, -1270], [540, -1306]]),
  /** Up to the lake over the waterfall, on the left. */
  lake: curve([[-215, -600], [-300, -680], [-220, -760], [-330, -840], [-240, -920], [-330, -1000], [-220, -1080], [-270, -1160], [-160, -1220], [-150, -1300], [-120, -1350]]),
  beach: curve([[176, 10], [250, 44], [330, 82], [420, 140], [500, 205], [580, 290]]),
  /** Over the water, from one side to the other: by boat. */
  water: curve([[-122, 16], [-90, 70], [-40, 150], [40, 168], [110, 110], [170, 20]]),
};
export { walk };

/** Everybody who could hold a light: { x, y, z, side, kind }. side is -1 on the left, 1 on the right of the gorge. */
export const people = [];
{
  const random = randomOf(23);
  const add = (x, z, kind) => {
    // The end of the hill is left free for those who are seen from close by.
    if (Math.hypot(x - PLACES.hill.x, z - PLACES.hill.z) < 24) return;
    const y = heightAt(x, z);
    const off = x - gorgeAt(z);
    if (y < 0.8 || (z > GORGE_END - 20 && z < 40 && Math.abs(off) < gorgeWide(z) + 1.2)) return;
    people.push({ x, y, z, side: x < gorgeAt(z) ? -1 : 1, kind });
  };
  for (const [x, z] of walk(paths.hill, 5.4)) add(x + (random() - 0.5) * 3, z + (random() - 0.5) * 3, "hill");
  for (const way of [paths.west, paths.east, paths.beach]) for (const [x, z] of walk(way, 4.2)) add(x + (random() - 0.5) * 4, z + (random() - 0.5) * 4, "way");
  for (const way of [paths.pasture, paths.lake]) for (const [x, z] of walk(way, 9)) add(x + (random() - 0.5) * 3, z + (random() - 0.5) * 3, "mountain");
  // On both sides of the gorge they stand at the edge.
  for (const side of [-1, 1]) for (let z = -14; z > -560; z -= 2.5 + random() * 2.5) add(gorgeAt(z) + side * (gorgeWide(z) + 3.2 + random() ** 2 * 8), z + random(), "edge");
  for (const { points } of lanes) {
    for (let i = 1; i < points.length; i++) {
      const [a, b] = [points[i - 1], points[i]];
      // In knots, as people stand, not like beads on a string
      const crowd = noise(a.x * 0.045 + 9, a.z * 0.045) + 0.42;
      for (let k = 0; k < 3; k++) if (random() < crowd) add(mix(a.x, b.x, random()) + (random() - 0.5) * 5, mix(a.z, b.z, random()) + (random() - 0.4) * 11, "lane");
    }
  }
  for (const { x, z, turn, size, kind } of houses) if (random() < 0.9) add(x + Math.sin(turn) * (size[2] / 2 + 2) + (random() - 0.5) * 5, z + Math.cos(turn) * (size[2] / 2 + 2), kind === "house" ? "door" : "far");
  const { market } = PLACES;
  for (let i = 0; i < 34; i++) {
    const [a, r] = [random() * 6.28, 16 * Math.sqrt(random())];
    add(market.x + Math.cos(a) * r, market.z + Math.sin(a) * r, "market");
  }
}
