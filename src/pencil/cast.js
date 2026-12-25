// The one case that is told from close by: the few people in it, the mines, the graphite on its way between them, and the light each stands in.
import { NODES } from "./graph.js";
import { hire } from "./crew.js";
import { clamp, isCalm, mix, smooth } from "../../shared/together/film.js";
import { isSmall, world } from "./stage.js";
import { threads } from "./threads.js";

const GRAPHITE = "#3a3a3e";
const pile = { model: "pile", hue: GRAPHITE };
const mine = NODES.get("graphite");
const person = (id, turn) => ({ ...NODES.get(id), turn, full: 2.15 });
/** Everybody in the case, by a short name. */
export const cast = {
  miner: person("miner", 0.5),
  feller: person("feller", 0.35),
  gluemaker: person("gluemaker", -0.3),
  farmer: person("farmer", 0.1),
  pencilmaker: person("pencilmaker", -0.5),
  finder: person("finder", -0.4),
  mine: { ...mine, turn: 0.35, full: 1.75 },
  farMine: { ...mine, turn: -0.3, full: 1.75 },
  heap: { ...pile, turn: 0.3, full: 1.9 },
  hers: { ...pile, turn: 1.3, full: 0.95 },
};
const all = Object.values(cast);
all.forEach((one, i) => Object.assign(one, { x: 0, z: 0, p: 0, v: 0, goal: 0, wait: 0, hot: 0, seed: (i * 0.618 + 0.3) % 1, share: 1, shown: 1 }));

/** The ways of the graphite: from a mine to the heap, from the heap to her who needs it. */
const LUMPS = isSmall ? 4 : 6;
const way = (bend, seed) => ({ bend, seed, from: undefined, to: undefined, drawn: 0, goal: 0, hot: 0, flow: 0, lumps: Array.from({ length: LUMPS }, () => ({ ...pile, on: 0 })) });
export const ways = { near: way(0.16, 0.31), hers: way(0.14, 0.62), far: way(-0.12, 0.87) };
const routes = Object.values(ways);
/** What crew.js has to make for all this. */
export const wanted = [...all, ...routes.flatMap(({ lumps }) => lumps)];
let lines;
export function hireCast() {
  for (const one of all) one.set = hire(one, one.seed);
  for (const { lumps } of routes) lumps.forEach((one, i) => (one.set = hire(one, i / LUMPS)));
  lines = threads(routes.length, 40);
}

export function come(one, wait = 0) {
  Object.assign(one, { goal: 1, wait });
}
export const leave = (one, wait = 0) => Object.assign(one, { goal: 0, wait });

/** A pool of light on the paper around somebody. */
const pools = world.pools.value.map(() => undefined);
export function light(one, { wide = 4.2, dx = 0, dz = 0, to = 1 } = {}) {
  let i = pools.findIndex((pool) => pool?.one === one);
  if (i < 0) i = pools.findIndex((pool) => !pool || (pool.to === 0 && pool.k < 0.01));
  if (i < 0) throw new Error("There are not enough pools of light");
  pools[i] = { one, wide, dx, dz, to, k: pools[i]?.one === one ? pools[i].k : 0 };
}
export function dark(one, to = 0) {
  const pool = pools.find((each) => each?.one === one);
  if (pool) pool.to = to;
}

/** The point at t of a way, from the heap out, exactly where its thread is drawn. */
function along({ from: a, to: b, bend, seed }, t) {
  const arc = t * (1 - t) * 4;
  const off = bend * arc + 0.035 * Math.sin(t * 7.5 + seed * 60) * arc;
  const [dx, dz] = [b.x - a.x, b.z - a.z];
  return [mix(a.x, b.x, t) - dz * off, mix(a.z, b.z, t) + dx * off];
}

export function stepCast(dt, time) {
  for (const one of all) {
    if (one.wait > 0) one.wait -= dt;
    else {
      const [stiff, loose] = isCalm ? [40, 13] : [80, 11];
      one.v += ((one.goal - one.p) * stiff - one.v * loose) * dt;
      one.p += one.v * dt;
      if (Math.abs(one.p - one.goal) < 0.0004 && Math.abs(one.v) < 0.002) [one.p, one.v] = [one.goal, 0];
    }
    one.shown += (one.share - one.shown) * (1 - Math.exp(-dt * 3));
    one.hot = Math.max(0, one.hot - dt * 0.5);
    const p = Math.max(0, one.p);
    const hop = Math.sin(clamp(p) * Math.PI) * 1.6 + one.hot * one.hot * 0.4 * Math.abs(Math.sin(one.hot * 9));
    one.set(one.x, hop, one.z, one.turn + (1 - p) * 1.6, p > 0.02 ? p ** 0.7 * one.full * one.shown : 0, clamp(1 + one.v * 0.045, 0.7, 1.35), one.hot);
  }
  routes.forEach((route, r) => {
    route.drawn += (route.goal - route.drawn) * (1 - Math.exp(-dt * 3.2));
    route.hot = Math.max(0, route.hot - dt * 0.45);
    if (!route.from) return;
    lines.ends.setXYZW(r, route.from.x, route.from.z, route.to.x, route.to.z);
    lines.line.setXYZW(r, route.bend, 0.2, route.seed, route.drawn < 0.01 ? 0 : clamp(route.drawn * 1.02));
    lines.hot.array[r] = smooth(route.hot);
    lines.ends.needsUpdate = lines.line.needsUpdate = lines.hot.needsUpdate = true;
    route.lumps.forEach((one, i) => {
      const before = one.t ?? 0;
      one.t = (time * (isCalm ? 0.06 : 0.17) + i / LUMPS) % 1;
      // A lump that is under way arrives. Whether another one follows is decided where it starts.
      if (one.t < before) one.on = i / LUMPS < route.flow ? 1 : 0;
      if (route.drawn < 0.5) one.on = 0;
      const [x, z] = along(route, route === ways.hers ? mix(0.14, 0.86, one.t) : mix(0.88, 0.14, one.t));
      one.set(x, 0.06, z, i * 2, one.on * 0.4 * Math.min(1, Math.sin(one.t * Math.PI) * 3), 1);
    });
  });
  world.pools.value.forEach((value, i) => {
    const pool = pools[i];
    if (!pool) return;
    pool.k += (pool.to - pool.k) * (1 - Math.exp(-dt * 4.5));
    value.set(pool.one.x + pool.dx, pool.one.z + pool.dz, pool.wide, pool.k);
  });
}
