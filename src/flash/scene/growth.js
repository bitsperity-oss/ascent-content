// How a flash finds its way: dielectric breakdown. The air gives way at one point after another, sooner where the field is
// strong. The field of a channel that carries charge pushes away from itself, so it is strongest at the tips, and it pulls towards
// what the channel is drawn to. After Niemeyer, Pietronero and Wiesmann (1984), reckoned with charges as Kim, Sewall, Sud and Lin did (2007).
import { dice } from "./dice.js";

const AROUND = [];
for (let z = -1; z <= 1; z++) for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) if (x || y || z) AROUND.push([x, y, z]);

export class Growth {
  /** from and to are { x, y, z }, cell is how long one step is. pull: how straight it goes. sharp: how much the strongest place wins. */
  constructor({ from, to, cell, seed = 1, pull = 0.5, sharp = 2.2, most = 2000 }) {
    Object.assign(this, { from, to: { ...to }, cell, pull, sharp, most });
    this.random = dice(seed);
    this.sites = [];
    this.taken = new Set();
    this.edge = new Map();
    this.nearest = 0;
    this.add(0, 0, 0, -1);
  }
  distance(p) {
    return Math.hypot(p.x - this.to.x, p.y - this.to.y, p.z - this.to.z);
  }
  add(i, j, k, parent) {
    const { cell, from, sites, random } = this;
    const loose = parent < 0 ? 0 : cell * 0.92;
    const site = {
      i, j, k, parent,
      x: from.x + i * cell + (random() - 0.5) * loose,
      y: from.y + j * cell + (random() - 0.5) * loose,
      z: from.z + k * cell + (random() - 0.5) * loose,
      depth: parent < 0 ? 0 : sites[parent].depth + 1,
    };
    const index = sites.push(site) - 1;
    const key = `${i},${j},${k}`;
    this.taken.add(key);
    this.edge.delete(key);
    for (const one of this.edge.values()) one.field += 1 - 0.5 / Math.hypot(one.i - i, one.j - j, one.k - k);
    for (const [a, b, c] of AROUND) {
      const [p, q, r] = [i + a, j + b, k + c];
      const name = `${p},${q},${r}`;
      if (this.taken.has(name)) continue;
      const known = this.edge.get(name);
      if (known) {
        if (random() < 0.4) known.parent = index;
        continue;
      }
      let field = 0;
      for (const s of sites) field += 1 - 0.5 / Math.hypot(s.i - p, s.j - q, s.k - r);
      this.edge.set(name, { i: p, j: q, k: r, name, field, parent: index, weak: Math.exp((random() - 0.5) * 2.6), x: from.x + p * cell, y: from.y + q * cell, z: from.z + r * cell });
    }
    if (this.distance(site) < this.distance(sites[this.nearest])) this.nearest = index;
    return index;
  }
  /** One step. Gives back the new site, or nothing when it cannot go on. */
  step() {
    if (this.sites.length >= this.most) return;
    let low = Infinity, high = -Infinity, closest = Infinity;
    for (const one of this.edge.values()) {
      low = Math.min(low, one.field);
      high = Math.max(high, one.field);
      one.far = this.distance(one);
      closest = Math.min(closest, one.far);
    }
    const span = high - low || 1;
    let sum = 0;
    for (const one of this.edge.values()) {
      const behind = (one.far - closest) / this.cell;
      one.chance = behind > 26 ? 0 : (0.02 + (one.field - low) / span) ** this.sharp * one.weak * Math.exp(-behind * this.pull) * (one.far > this.distance(this.sites[one.parent]) ? 0.10 : 1);
      sum += one.chance;
    }
    let left = this.random() * sum;
    for (const one of this.edge.values()) {
      left -= one.chance;
      if (left <= 0 && one.chance > 0) return this.sites[this.add(one.i, one.j, one.k, one.parent)];
    }
  }
  /** Grows until it touches. */
  reach(within = 1.6) {
    while (this.distance(this.sites[this.nearest]) > this.cell * within && this.step());
    return this;
  }
  /** From the site nearest to the target back to the beginning. */
  chain(end = this.nearest) {
    const out = [];
    for (let i = end; i >= 0; i = this.sites[i].parent) out.push(i);
    return out;
  }
}

/** Bends a straight piece again and again, as real channels do on every scale. Calls draw(a, b, ka, kb) for every small piece. */
export function crinkle(a, b, times, loose, random, draw, ka = 0, kb = 1) {
  if (times === 0) return draw(a, b, ka, kb);
  const long = Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z) * loose;
  const m = { x: (a.x + b.x) / 2 + (random() - 0.5) * long, y: (a.y + b.y) / 2 + (random() - 0.5) * long, z: (a.z + b.z) / 2 + (random() - 0.5) * long };
  const km = (ka + kb) / 2;
  crinkle(a, m, times - 1, loose, random, draw, ka, km);
  crinkle(m, b, times - 1, loose, random, draw, km, kb);
}
