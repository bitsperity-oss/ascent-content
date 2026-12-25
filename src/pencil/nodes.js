// The world that comes out of the pencil: who is there, how they come apart, where they stand, and what they pay each other.
import { clamp, mix, smooth } from "../../shared/together/film.js";
import { layout, unroll } from "./graph.js";
import { labels } from "./labels.js";
import { isSmall, view, world } from "./stage.js";
import { threads } from "./threads.js";

export const nodes = layout(unroll(isSmall ? 330 : 480));
export const parts = nodes.filter(({ depth }) => depth === 1);
const seedOf = (i) => (i * 0.61803 + 0.13) % 1;
const names = labels(nodes.length);
const lines = threads(nodes.length);
nodes.forEach((one, i) => {
  one.seed = seedOf(i);
  one.p = 0; // how much of it is there
  one.v = 0;
  one.goal = 0;
  one.up = 0;
  one.hot = 0;
  one.shown = 0;
  one.turn = one.isPerson ? -0.5 + one.seed : -0.62 + one.seed * 0.7;
  one.size = (one.isPerson ? 1.3 : 0.94) * (one.depth < 9 ? 1.42 : 1.2) * (one.isTold && one.isPerson ? 1.35 : 1);
  one.px = one.x;
  one.pz = one.z;
  lines.line.setXYZW(i, (one.seed - 0.5) * 0.3, one.depth === 1 ? 0.3 : 0.24 - one.depth * 0.018, one.seed, 0);
});

/** Lets one of them spring out of the one it belongs to. */
export function bring(one, wait = 0) {
  if (one.goal === 1) return;
  Object.assign(one, { goal: 1, v: one.v + 2, wait });
}

export function language(name) {
  names.clear();
  nodes.forEach((one, i) => names.say(i, one[name]));
}
export const state = { names: 1 };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
export function stepNodes(dt) {
  const gather = world.gather.value;
  const near = smooth(1 - (view.far - (isSmall ? 100 : 74)) / 34) * state.names * (gather > 0 ? 0 : 1);
  names.look(view.round, isSmall, view.down);
  let [linesMoved, namesMoved] = [false, false];
  for (const one of nodes) {
    if (one.wait > 0) {
      one.wait -= dt;
      continue;
    }
    // A spring with a little too much joy.
    if (one.p === one.goal && one.v === 0 && one.hot === 0 && !one.parent?.isMoving && one.wasSet && Math.abs(one.shown - (one.p > 0.75 ? near : 0)) < 0.004) {
      one.isMoving = false;
      continue;
    }
    one.isMoving = true;
    one.wasSet = true;
    const before = one.p;
    const { goal } = one;
    const [stiff, loose] = calm ? [40, 13] : [95, 11.5];
    one.v += ((goal - one.p) * stiff - one.v * loose) * dt;
    one.p += one.v * dt;
    if (Math.abs(one.p - goal) < 0.0004 && Math.abs(one.v) < 0.002) [one.p, one.v] = [goal, 0];
    one.hot = Math.max(0, one.hot - dt * (one.cools ?? 0.55));
    const p = one.p;
    const from = one.parent;
    const [ax, az] = from ? [from.px, from.pz] : [0, 0];
    one.px = mix(ax, one.x, p);
    one.pz = mix(az, one.z, p);
    const hop = Math.sin(clamp(p) * Math.PI) * 2.6;
    one.up = hop + one.hot * one.hot * 0.35 * Math.abs(Math.sin(one.hot * 9));
    if (one.set && (p !== before || p > 0.001)) {
      const squash = clamp(1 + one.v * 0.045, 0.7, 1.35);
      one.set(one.px, one.up, one.pz, one.turn + (1 - p) * 2.4 * (one.seed - 0.5), p > 0.02 ? Math.min(1.25, p ** 0.7) * one.size : 0, squash, one.hot);
    }
    if (p > 0.001 || before > 0.001) {
      lines.ends.setXYZW(one.i, ax, az, one.px, one.pz);
      lines.line.array[one.i * 4 + 3] = clamp(p * 1.02);
      lines.hot.array[one.i] = one.hot;
      linesMoved = true;
    }
    const wanted = (p > 0.75 ? 1 : 0) * near * (one.nameless ? 0 : 1);
    one.shown += (wanted - one.shown) * (1 - Math.exp(-dt * 7));
    if (one.shown > 0.004 || one.wasShown) {
      names.set(one.i, one.px, one.pz, one.depth === 1 ? one.gap : one.isPerson ? 0.5 : 1.8, Math.min(0.99, one.shown));
      one.wasShown = one.shown > 0.004;
      namesMoved = true;
    }
  }
  if (linesMoved) lines.ends.needsUpdate = lines.line.needsUpdate = lines.hot.needsUpdate = true;
  return namesMoved;
}
