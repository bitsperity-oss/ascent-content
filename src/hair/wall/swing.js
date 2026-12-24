// Two arms of one metre and two equal weights. No friction, and no chance anywhere.
const G = 9.81;

/** Moves one pendulum on by h seconds. `s` holds the two angles from straight down and how fast they turn. */
export function advance(s, at, h) {
  const [a, b, u, v] = [s[at], s[at + 1], s[at + 2], s[at + 3]];
  let [ka, kb, ku, kv] = [0, 0, 0, 0];
  let [pa, pb, pu, pv] = [a, b, u, v];
  for (let i = 0; i < 4; i++) {
    const d = pa - pb;
    const [sin, cos] = [Math.sin(d), Math.cos(d)];
    const under = 3 - Math.cos(2 * d);
    const fu = (-3 * G * Math.sin(pa) - G * Math.sin(pa - 2 * pb) - 2 * sin * (pv * pv + pu * pu * cos)) / under;
    const fv = (2 * sin * (2 * pu * pu + 2 * G * Math.cos(pa) + pv * pv * cos)) / under;
    const weight = i === 0 || i === 3 ? 1 : 2;
    ka += pu * weight;
    kb += pv * weight;
    ku += fu * weight;
    kv += fv * weight;
    if (i === 3) break;
    const step = i === 2 ? h : h / 2;
    [pa, pb, pu, pv] = [a + step * pu, b + step * pv, u + step * fu, v + step * fv];
  }
  s[at] = a + (h / 6) * ka;
  s[at + 1] = b + (h / 6) * kb;
  s[at + 2] = u + (h / 6) * ku;
  s[at + 3] = v + (h / 6) * kv;
}

/** Many pendulums let go at once, each a hair further than the one before, and the whole way they take. */
export class Swing {
  /** `rate` is how often in a second the lights are noted, `fine` how many steps the sum takes in between. */
  constructor(first, second, { many, apart, seconds, rate, fine }) {
    Object.assign(this, { many, rate, fine });
    this.steps = Math.round(seconds * rate);
    this.done = 0;
    this.state = new Float64Array(many * 4);
    this.way = new Float32Array((this.steps + 1) * many * 2);
    this.joints = new Float32Array((this.steps + 1) * many * 2);
    for (let i = 0; i < many; i++) this.state.set([first, second + (i - (many - 1) / 2) * apart, 0, 0], i * 4);
    this.note(0);
  }
  note(step) {
    for (let i = 0; i < this.many; i++) {
      const [a, b] = [this.state[i * 4], this.state[i * 4 + 1]];
      const at = (step * this.many + i) * 2;
      this.joints[at] = Math.sin(a);
      this.joints[at + 1] = -Math.cos(a);
      this.way[at] = Math.sin(a) + Math.sin(b);
      this.way[at + 1] = -Math.cos(a) - Math.cos(b);
    }
  }
  /** Works ahead as far as `step`. */
  until(step) {
    const to = Math.min(this.steps, step);
    while (this.done < to) {
      for (let i = 0; i < this.many; i++) for (let k = 0; k < this.fine; k++) advance(this.state, i * 4, 1 / this.rate / this.fine);
      this.note(++this.done);
    }
  }
  /** How far apart the first and the last light are after a step. */
  apart(step) {
    const [a, b] = [step * this.many * 2, (step * this.many + this.many - 1) * 2];
    return Math.hypot(this.way[a] - this.way[b], this.way[a + 1] - this.way[b + 1]);
  }
}

/** The two angles that bring the outer weight to a place, as the hand would bend the arms. */
export function reach(x, y, side) {
  const far = Math.min(1.9999, Math.max(0.05, Math.hypot(x, y)));
  const way = Math.atan2(x, -y);
  const bend = Math.acos(far / 2);
  return [way + side * bend, way - side * bend];
}
