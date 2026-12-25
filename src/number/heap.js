// The sand: grains with weight that push, rub, roll and come to rest. One unit is one grain. It lies in a hollow that is part of a ball.
export const HOLLOW = 56.25;
const PULL = 150; // much less than real grains of this size would feel, so that the eye can follow
const RUB = 0.16;
const CELL = 1.16;
const WIDE = 64;
const TALL = 40;
const FLOOR = -2;
const NEAR = 0.3; // so far apart two grains are still watched between one sorting and the next

/** `seed` makes the same heap on every machine. */
export function randomFrom(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createHeap(count) {
  const at = new Float32Array(count * 3), before = new Float32Array(count * 3), speed = new Float32Array(count * 3);
  const turn = new Float32Array(count * 4), size = new Float32Array(count), open = new Float32Array(count).fill(1);
  const still = new Uint8Array(count).fill(99), isIn = new Uint8Array(count), isHeld = new Uint8Array(count);
  const head = new Int32Array(WIDE * WIDE * TALL), next = new Int32Array(count);
  const random = randomFrom(5);
  for (let i = 0; i < count; i++) {
    size[i] = 0.4 + 0.16 * random();
    const q = [0, 1, 2, 3].map(() => random() - 0.5), l = Math.hypot(...q) || 1;
    q.forEach((v, k) => (turn[i * 4 + k] = v / l));
  }
  let moving = [];
  let pairs = new Int32Array(1 << 16);
  const cellOf = (x, y, z) => {
    const i = Math.min(WIDE - 1, Math.max(0, Math.floor(x / CELL + WIDE / 2)));
    const j = Math.min(TALL - 1, Math.max(0, Math.floor((y - FLOOR) / CELL)));
    const k = Math.min(WIDE - 1, Math.max(0, Math.floor(z / CELL + WIDE / 2)));
    return i + WIDE * (j + TALL * k);
  };
  function sort() {
    head.fill(-1);
    for (let i = 0; i < count; i++) {
      if (!isIn[i]) continue;
      const c = cellOf(at[i * 3], at[i * 3 + 1], at[i * 3 + 2]);
      next[i] = head[c];
      head[c] = i;
    }
  }
  /** Who could touch whom in the next moment, two after two, and where the partners of each moving grain end. */
  const ends = new Int32Array(count);
  function meet() {
    let n = 0;
    for (let m = 0; m < moving.length; m++) {
      const i = moving[m], o = i * 3, x = at[o], y = at[o + 1], z = at[o + 2], r = size[i] + NEAR;
      const a = Math.floor(x / CELL + WIDE / 2), b = Math.floor((y - FLOOR) / CELL), c = Math.floor(z / CELL + WIDE / 2);
      const [a0, a1, b0, b1, c0, c1] = [Math.max(0, a - 1), Math.min(WIDE - 1, a + 1), Math.max(0, b - 1), Math.min(TALL - 1, b + 1), Math.max(0, c - 1), Math.min(WIDE - 1, c + 1)];
      for (let k = c0; k <= c1; k++) for (let j = b0; j <= b1; j++) for (let l = a0; l <= a1; l++) {
        for (let e = head[l + WIDE * (j + TALL * k)]; e >= 0; e = next[e]) {
          if (e === i || isHeld[e] || (e < i && still[e] < 14)) continue;
          const dx = x - at[e * 3], dy = y - at[e * 3 + 1], dz = z - at[e * 3 + 2], touch = r + size[e];
          if (dx * dx + dy * dy + dz * dz >= touch * touch) continue;
          if (n === pairs.length) {
            const more = new Int32Array(n * 2);
            more.set(pairs);
            pairs = more;
          }
          pairs[n++] = e;
        }
      }
      ends[m] = n;
    }
  }
  const heap = {
    at, turn, size, open, still, isIn, isHeld, count,
    /** The hand: a ball that pushes. */
    hand: { x: 0, y: 0, z: 0, r: 0 },
    /** How much moved and knocked in the last step, for the sound. */
    knocks: 0,
    energy: 0,
    changed: [],
    get moving() {
      return moving.length;
    },
    put(i, x, y, z, vx = 0, vy = 0, vz = 0) {
      isIn[i] = 1;
      at[i * 3] = x; at[i * 3 + 1] = y; at[i * 3 + 2] = z;
      speed[i * 3] = vx; speed[i * 3 + 1] = vy; speed[i * 3 + 2] = vz;
      still[i] = 0;
    },
    lay(i, x, y, z) {
      heap.put(i, x, y, z);
      still[i] = 99;
    },
    wake(i) {
      if (isIn[i] && !isHeld[i]) still[i] = Math.min(still[i], 4);
    },
    /** What lies above a place, and how high the sand is there. */
    top(x, z, wide = 0.9) {
      let best = -1, high = (x * x + z * z) / (2 * HOLLOW);
      for (let i = 0; i < count; i++) {
        if (!isIn[i] || isHeld[i]) continue;
        const d = Math.hypot(at[i * 3] - x, at[i * 3 + 2] - z);
        if (d < wide && at[i * 3 + 1] + size[i] > high) (high = at[i * 3 + 1] + size[i]), (best = i);
      }
      return { grain: best, y: high };
    },
    /** How much sky every grain sees. */
    openUp(list) {
      for (const i of list) {
        const [x, y, z] = [at[i * 3], at[i * 3 + 1], at[i * 3 + 2]];
        let hidden = 0;
        const [a, b, c] = [Math.floor(x / CELL + WIDE / 2), Math.floor((y - FLOOR) / CELL), Math.floor(z / CELL + WIDE / 2)];
        for (let k = c - 1; k <= c + 1; k++) for (let j = b; j <= b + 1; j++) for (let l = a - 1; l <= a + 1; l++) {
          if (l < 0 || j < 0 || k < 0 || l >= WIDE || j >= TALL || k >= WIDE) continue;
          for (let o = head[l + WIDE * (j + TALL * k)]; o >= 0; o = next[o]) {
            if (o === i) continue;
            const dx = at[o * 3] - x, dy = at[o * 3 + 1] - y, dz = at[o * 3 + 2] - z, d2 = dx * dx + dy * dy + dz * dz;
            if (dy <= 0 || d2 >= 2.89) continue;
            const d = Math.sqrt(d2);
            hidden += (dy / d) * (1.7 - d);
          }
        }
        open[i] = 1 / (1 + hidden * 0.85);
      }
    },
    step(dt) {
      const hand = heap.hand;
      heap.knocks = heap.energy = 0;
      sort();
      if (hand.r > 0) {
        for (let i = 0; i < count; i++) if (isIn[i] && still[i] > 4 && Math.hypot(at[i * 3] - hand.x, at[i * 3 + 1] - hand.y, at[i * 3 + 2] - hand.z) < hand.r + 0.6) heap.wake(i);
      }
      moving = [];
      for (let i = 0; i < count; i++) if (isIn[i] && !isHeld[i] && still[i] < 14) moving.push(i);
      heap.changed = moving;
      if (!moving.length) return;
      const parts = 2, h = dt / parts;
      for (let part = 0; part < parts; part++) {
        if (part) sort();
        for (const i of moving) {
          const o = i * 3;
          speed[o + 1] -= PULL * h;
          for (let k = 0; k < 3; k++) {
            before[o + k] = at[o + k];
            at[o + k] += speed[o + k] * h;
          }
        }
        meet();
        for (let round = 0; round < 3; round++) {
          for (let m = 0, p = 0; m < moving.length; m++) {
            const i = moving[m], o = i * 3, r = size[i];
            for (; p < ends[m]; p++) {
              const e = pairs[p];
            const isLoose = still[e] < 14;
            const w = e * 3;
            const dx = at[o] - at[w], dy = at[o + 1] - at[w + 1], dz = at[o + 2] - at[w + 2];
            const far2 = dx * dx + dy * dy + dz * dz, touch = r + size[e];
            if (far2 >= touch * touch || far2 < 1e-9) continue;
            const far = Math.sqrt(far2), deep = touch - far;
            const nx = dx / far, ny = dy / far, nz = dz / far;
            const mine = isLoose ? 0.5 : 1;
            // Rubbing: takes back a part of the sliding.
            let tx = at[o] - before[o], ty = at[o + 1] - before[o + 1], tz = at[o + 2] - before[o + 2];
            if (isLoose) (tx -= at[w] - before[w]), (ty -= at[w + 1] - before[w + 1]), (tz -= at[w + 2] - before[w + 2]);
            const along = tx * nx + ty * ny + tz * nz;
            tx -= along * nx; ty -= along * ny; tz -= along * nz;
            const slides = Math.sqrt(tx * tx + ty * ty + tz * tz);
            const back = slides > 1e-6 ? Math.min(1, (RUB * deep) / slides) : 0;
            at[o] += (nx * deep - tx * back) * mine;
            at[o + 1] += (ny * deep - ty * back) * mine;
            at[o + 2] += (nz * deep - tz * back) * mine;
            if (isLoose) {
              at[w] -= (nx * deep - tx * back) * 0.5;
              at[w + 1] -= (ny * deep - ty * back) * 0.5;
              at[w + 2] -= (nz * deep - tz * back) * 0.5;
            } else if (deep > 0.09) still[e] = 6;
              if (round === 0 && deep > 0.05) heap.knocks++;
            }
            // The floor.
            const x = at[o], z = at[o + 2], low = (x * x + z * z) / (2 * HOLLOW) + r * 0.93;
            if (at[o + 1] < low) {
              const deep = low - at[o + 1], l = Math.hypot(x / HOLLOW, 1, z / HOLLOW);
              const tx = at[o] - before[o], tz = at[o + 2] - before[o + 2], slides = Math.hypot(tx, tz);
              const back = slides > 1e-6 ? Math.min(1, (0.75 * deep) / slides) : 0;
              at[o] += (-x / HOLLOW / l) * deep - tx * back;
              at[o + 1] += deep;
              at[o + 2] += (-z / HOLLOW / l) * deep - tz * back;
            }
            if (hand.r > 0) {
              const dx = at[o] - hand.x, dy = at[o + 1] - hand.y, dz = at[o + 2] - hand.z, far = Math.hypot(dx, dy, dz), touch = hand.r + r;
              if (far < touch && far > 1e-4) {
                const deep = Math.min(0.5, touch - far) / far;
                at[o] += dx * deep; at[o + 1] += Math.abs(dy) * deep * 0.8; at[o + 2] += dz * deep;
              }
            }
          }
        }
        for (const i of moving) {
          const o = i * 3, r = size[i];
          let fast = 0;
          for (let k = 0; k < 3; k++) {
            const v = ((at[o + k] - before[o + k]) / h) * 0.992;
            speed[o + k] = Math.max(-60, Math.min(60, v));
            fast += speed[o + k] ** 2;
          }
          fast = Math.sqrt(fast);
          heap.energy += Math.min(20, fast);
          if (fast < 1.0) {
            if (part) still[i]++;
            speed[o] *= 0.8; speed[o + 2] *= 0.8;
          } else still[i] = 0;
          // It rolls where it goes.
          const [vx, vz] = [speed[o], speed[o + 2]], flat = Math.hypot(vx, vz);
          if (flat > 0.6) {
            const angle = Math.min(0.5, (flat * h * 0.55) / r) / 2, s = Math.sin(angle), w = Math.cos(angle);
            const [ax, az] = [(vz / flat) * s, (-vx / flat) * s], q = i * 4;
            const [bx, by, bz, bw] = [turn[q], turn[q + 1], turn[q + 2], turn[q + 3]];
            turn[q] = w * bx + ax * bw - az * by;
            turn[q + 1] = w * by + az * bx - ax * bz;
            turn[q + 2] = w * bz + az * bw + ax * by;
            turn[q + 3] = w * bw - ax * bx - az * bz;
          }
        }
      }
      heap.openUp(moving);
    },
  };
  return heap;
}
