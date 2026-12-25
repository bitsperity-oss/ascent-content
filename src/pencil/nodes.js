// The world that comes out of the pencil: who is there, how they come apart, where they stand, and what they pay each other.
import { clamp, mix, smooth } from "../../shared/together/film.js";
import { isMade } from "./crew.js";
import { layout, unroll } from "./graph.js";
import { labels } from "./labels.js";
import { isSmall, onScreen, view, world } from "./stage.js";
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
  one.lift = 0;
  one.up = 0;
  one.tug = { x: 0, z: 0 };
  one.isOpen = false;
  one.hot = 0;
  one.cut = 0;
  one.shown = 0;
  one.turn = one.isPerson ? -0.5 + one.seed : -0.62 + one.seed * 0.7;
  one.size = (one.isPerson ? 1.3 : 0.94) * (one.depth < 9 ? 1.42 : 1.2);
  one.px = one.x;
  one.pz = one.z;
  lines.line.setXYZW(i, (one.seed - 0.5) * 0.3, one.depth === 1 ? 0.3 : 0.24 - one.depth * 0.018, one.seed, 0);
});

/** Which of them can be pulled apart now. */
export const isRipe = (one) => !one.isOpen && one.p > 0.6 && one.children.length > 0 && one.children.every((child) => child.depth === 1 || isMade(child));
export function open(one) {
  if (one.isOpen) return false;
  one.isOpen = true;
  one.children.forEach((child, i) => {
    child.goal = 1;
    child.v += 2 + i * 0.3;
    child.wait = i * 0.055;
  });
  return true;
}
/** Pulls at one without letting it come apart yet: k from 0 to 1. */
export function tug(one, k, x, z) {
  one.pulled = k;
  one.tug.x = x;
  one.tug.z = z;
}

export function language(name) {
  names.clear();
  nodes.forEach((one, i) => names.say(i, one[name]));
}
export const rename = (one, text) => names.say(one.i, text);

export const state = { names: 1, rise: 0 };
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
    if (one.p === one.goal && one.v === 0 && one.lift < 0.001 && !one.isHeld && !one.isOver && one.hot === 0 && !(one.isCut && one.cut < 0.99) && !one.pulled && !one.parent?.pulled && !one.parent?.isMoving && one.wasSet && Math.abs(one.shown - (one.p > 0.75 ? near : 0)) < 0.004) {
      one.isMoving = false;
      continue;
    }
    one.isMoving = true;
    one.wasSet = true;
    const before = one.p;
    const goal = Math.max(one.goal, one.goal ? 0 : (one.parent?.pulled ?? 0) * 0.34);
    const [stiff, loose] = calm ? [40, 13] : [95, 11.5];
    one.v += ((goal - one.p) * stiff - one.v * loose) * dt;
    one.p += one.v * dt;
    if (Math.abs(one.p - goal) < 0.0004 && Math.abs(one.v) < 0.002) [one.p, one.v] = [goal, 0];
    one.lift += ((one.isHeld ? 1 : one.isOver ? 0.35 : 0) - one.lift) * (1 - Math.exp(-dt * 11));
    one.hot = Math.max(0, one.hot - dt * (one.cools ?? 0.55));
    const pull = one.pulled ?? 0;
    const p = one.p;
    const from = one.parent;
    const [ax, az] = from ? [from.px, from.pz] : [0, 0];
    one.px = mix(ax, one.x, p) + one.tug.x;
    one.pz = mix(az, one.z, p) + one.tug.z;
    if (!one.pulled) {
      one.tug.x *= Math.exp(-dt * 9);
      one.tug.z *= Math.exp(-dt * 9);
    }
    const hop = Math.sin(clamp(p) * Math.PI) * 2.6;
    one.up = hop + one.lift * 0.55 + one.hot * one.hot * 0.35 * Math.abs(Math.sin(one.hot * 9));
    if (one.set && (p !== before || p > 0.001)) {
      const squash = clamp(1 + one.v * 0.045, 0.7, 1.35) * (1 + pull * 0.22);
      one.set(one.px, one.up, one.pz, one.turn + (1 - p) * 2.4 * (one.seed - 0.5) + pull * Math.sin(world.time.value * 34) * 0.03, p > 0.02 ? Math.min(1.25, p ** 0.7) * one.size : 0, squash, one.hot);
    }
    if (p > 0.001 || before > 0.001) {
      lines.ends.setXYZW(one.i, ax, az, one.px, one.pz);
      one.cut += ((one.isCut ? 1 : 0) - one.cut) * (1 - Math.exp(-dt * 2.2));
      lines.line.array[one.i * 4 + 3] = clamp(p * 1.02) * (1 - one.cut);
      lines.hot.array[one.i] = one.hot;
      linesMoved = true;
    }
    const wanted = (p > 0.75 ? 1 : 0) * near * (one.nameless ? 0 : 1);
    one.shown += (wanted - one.shown) * (1 - Math.exp(-dt * 7));
    if (one.shown > 0.004 || one.wasShown) {
      names.set(one.i, one.px, one.pz, one.depth === 1 ? one.gap : one.isPerson ? 0.5 : 1.8, Math.min(0.99, one.shown) + (one.isRenamed ? 2 : 0));
      one.wasShown = one.shown > 0.004;
      namesMoved = true;
    }
  }
  if (linesMoved) lines.ends.needsUpdate = lines.line.needsUpdate = lines.hot.needsUpdate = true;
  return namesMoved;
}

/** The one under a finger: what is nearest on the screen, with a generous hand. */
export function under(x, y, test = () => true, reach = isSmall ? 54 : 44) {
  let best;
  let cost = Infinity;
  for (const one of nodes) {
    if (one.p < 0.6 || !test(one)) continue;
    const high = one.depth === 1 ? 0.6 : one.isPerson ? 1.6 : 1.4;
    const at = onScreen(one.px, one.up + high, one.pz);
    let d = Math.hypot(at.x - x, at.y - y) - at.unit * (one.depth === 1 ? 1.1 : one.isPerson ? 1.1 : 1.8);
    if (one.depth === 1 && one.long) {
      const [a, b] = [onScreen(one.px - one.long, one.up + 0.5, one.pz), onScreen(one.px + one.long, one.up + 0.5, one.pz)];
      const [dx, dy] = [b.x - a.x, b.y - a.y];
      const t = clamp(((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1));
      d = Math.min(d, Math.hypot(a.x + dx * t - x, a.y + dy * t - y) - at.unit * 0.7);
    }
    if (d < cost) [best, cost] = [one, d];
  }
  return cost < reach ? best : undefined;
}
