// The ice as a field: how far it reaches up and down from its middle at each of 240 x 240 places, and how warm the palm is under it.
// Every place loses ice by the warmth that reaches it. Edges get it from two sides, what stands out loses first, and under the
// middle the palm itself gets cold. How much melts in all is set from outside: so much a year. Where it melts is found here.
const N = 240;
export const SIZE = N;
export const HALF = 1.5;
const CELL = (HALF * 2) / N;
const RADIUS = 1.15;
export const THICK = 0.235;

function soften(field, times, r) {
  const a = field;
  const b = new Float32Array(N * N);
  for (let n = 0; n < times; n++) for (const step of [1, N]) {
    b.set(a);
    for (let i = 0; i < N * N; i++) {
      let sum = 0;
      for (let k = -r; k <= r; k++) sum += b[Math.min(N * N - 1, Math.max(0, i + k * step))];
      a[i] = sum / (r * 2 + 1);
    }
  }
  return a;
}
const random = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/** The face on the coin: a child from the side, drawn once and then swollen like a relief. */
function face() {
  const canvas = Object.assign(document.createElement("canvas"), { width: N, height: N });
  const c = canvas.getContext("2d", { willReadFrequently: true });
  const read = () => Float32Array.from({ length: N * N }, ((data) => (_, i) => data[i * 4] / 255)(c.getImageData(0, 0, N, N).data));
  const unit = N / (HALF * 2);
  const layer = (paint) => {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = "#000";
    c.fillRect(0, 0, N, N);
    c.setTransform(unit, 0, 0, unit, N / 2, N / 2);
    c.fillStyle = c.strokeStyle = "#fff";
    c.lineCap = c.lineJoin = "round";
    paint();
    return read();
  };
  const curve = (points, isClosed) => {
    c.beginPath();
    const at = (i) => (isClosed ? points[(i + points.length) % points.length] : points[Math.min(points.length - 1, Math.max(0, i))]);
    c.moveTo(...at(0));
    for (let i = 0; i < points.length - (isClosed ? 0 : 1); i++) {
      const [a, b, d, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]);
    }
  };
  const S = 0.98;
  const put = (list) => list.map(([x, y]) => [(x + 0.06) * S, (y - 0.05) * S]);
  const HEAD = put([[0.2, 0.86], [0.15, 0.66], [0.16, 0.54], [0.31, 0.51], [0.375, 0.44], [0.365, 0.365], [0.395, 0.325], [0.372, 0.285], [0.408, 0.235], [0.392, 0.185], [0.405, 0.155], [0.482, 0.115], [0.455, 0.045], [0.4, -0.06], [0.408, -0.16], [0.4, -0.32], [0.31, -0.49], [0.12, -0.61], [-0.12, -0.63], [-0.34, -0.52], [-0.46, -0.32], [-0.47, -0.1], [-0.4, 0.12], [-0.3, 0.3], [-0.26, 0.5], [-0.3, 0.7], [-0.42, 0.88]]);
  const HAIR = put([[0.33, -0.47], [0.12, -0.61], [-0.12, -0.63], [-0.34, -0.52], [-0.46, -0.32], [-0.48, -0.1], [-0.42, 0.1], [-0.28, 0.2], [-0.14, 0.12], [-0.1, -0.06], [0.02, -0.18], [0.2, -0.26], [0.32, -0.36]]);
  const TAIL = put([[-0.44, -0.22], [-0.6, -0.26], [-0.76, -0.12], [-0.84, 0.12], [-0.8, 0.36], [-0.66, 0.52], [-0.7, 0.34], [-0.64, 0.16], [-0.54, 0.0], [-0.44, -0.08]]);
  const fill = (points) => (curve(points, true), c.fill());
  const line = (points, wide) => ((c.lineWidth = wide), curve(put(points)), c.stroke());
  const swell = (mask, wide) => {
    const [near, far] = [soften(mask.slice(), 2, 1), soften(mask.slice(), 3, wide)];
    return mask.map((_, i) => near[i] * (0.35 + 0.65 * Math.min(1, Math.max(0, (far[i] - 0.45) / 0.5))));
  };
  const head = swell(layer(() => fill(HEAD)), 9);
  const hair = swell(layer(() => (fill(HAIR), fill(TAIL))), 5);
  const strands = soften(layer(() => {
    for (let i = 0; i < 9; i++) {
      const t = i / 8;
      line([[0.3 - t * 0.1, -0.44 + t * 0.12], [0.02 - t * 0.12, -0.55 + t * 0.34], [-0.28 - t * 0.02, -0.42 + t * 0.34], [-0.46, -0.2 + t * 0.1]], 0.011);
    }
    for (let i = 0; i < 5; i++) line([[-0.48, -0.17], [-0.64 - i * 0.03 + 0.05, -0.17 + i * 0.03], [-0.74 + i * 0.02, 0.1 + i * 0.02], [-0.72 + i * 0.02, 0.4]], 0.011);
  }), 1, 1);
  const lines = soften(layer(() => {
    line([[0.2, -0.02], [0.27, -0.045], [0.34, -0.02]], 0.022);
    line([[0.19, -0.105], [0.28, -0.14], [0.36, -0.11]], 0.018);
    line([[0.372, 0.285], [0.3, 0.29], [0.26, 0.275]], 0.016);
  }), 1, 1);
  const bumps = swell(layer(() => {
    c.beginPath(), c.ellipse(-0.08 * S, 0.03 * S, 0.07, 0.115, -0.15, 0, 7), c.fill();
    c.beginPath(), c.ellipse(0.33 * S, -0.02 * S, 0.045, 0.028, 0, 0, 7), c.fill();
    // A scarf, wound twice.
    line([[-0.36, 0.63], [-0.1, 0.73], [0.24, 0.66]], 0.1);
    line([[-0.38, 0.76], [-0.1, 0.86], [0.26, 0.8]], 0.1);
  }), 3);
  const ring = soften(layer(() => {
    c.lineWidth = 0.075;
    c.beginPath(), c.arc(0, 0, 1.045, 0, 7), c.stroke();
    for (let i = 0; i < 60; i++) c.beginPath(), c.arc(Math.cos((i / 60) * Math.PI * 2) * 0.95, Math.sin((i / 60) * Math.PI * 2) * 0.95, 0.024, 0, 7), c.fill();
  }), 1, 1);
  return head.map((v, i) => 0.072 * v + 0.034 * hair[i] - 0.024 * strands[i] - 0.03 * lines[i] + 0.034 * bumps[i] + 0.03 * ring[i]);
}

export function createIce() {
  const relief = face();
  const [top, bot, tops, bots, warm, one] = Array.from({ length: 6 }, () => new Float32Array(N * N));
  const speed = [new Float32Array(N * N), new Float32Array(N * N)];
  const next = random(77);
  const grain = [0, 1].map(() => {
    const wide = soften(Float32Array.from({ length: N * N }, next), 3, 9);
    const fine = soften(Float32Array.from({ length: N * N }, next), 2, 3);
    const even = (a) => {
      const mean = a.reduce((s, v) => s + v, 0) / a.length;
      const size = Math.sqrt(a.reduce((s, v) => s + (v - mean) ** 2, 0) / a.length);
      return a.map((v) => (v - mean) / size);
    };
    const [a, b] = [even(wide), even(fine)];
    return a.map((v, i) => Math.max(0.25, 1 + v * 0.15 + b[i] * 0.03));
  });
  const branch = soften(Float32Array.from({ length: N * N }, next), 2, 2).map((v, i, all) => (v - 0.5) * 6);
  let whole = 1;
  let amount = 0;
  const ice = {
    top,
    bot,
    changed: 0,
    /** The part that is still there, from 1 to 0, measured on the field. */
    get left() {
      return amount / whole;
    },
    get low() {
      let most = 0.02;
      for (let i = 0; i < N * N; i += 3) if (top[i] + bot[i] > 0 && bot[i] > most) most = bot[i];
      return most;
    },
    /** A new one, as it came out of the form. */
    fresh() {
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const i = y * N + x;
        const [u, v] = [(x + 0.5) * CELL - HALF, (y + 0.5) * CELL - HALF];
        const r = Math.hypot(u, v) / RADIUS;
        const edge = r < 1 ? (1 - r ** 10) ** 0.5 : -(r - 1) * 9;
        top[i] = Math.max(-0.35, THICK * edge + (r < 1 ? relief[i] * Math.min(1, (1 - r) * 14) : 0));
        bot[i] = Math.max(-0.35, THICK * edge);
      }
      warm.fill(1);
      tops.set(top);
      bots.set(bot);
      amount = whole = ice.measure();
      ice.changed++;
    },
    measure() {
      let sum = 0;
      for (let i = 0; i < N * N; i++) sum += Math.max(0, top[i] + bot[i]);
      return sum;
    },
    /** Lets it freeze from the middle: the light has four points first, then it closes to a circle. g from 0 to 1. */
    freeze(g) {
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const i = y * N + x;
        const [u, v] = [Math.abs((x + 0.5) * CELL - HALF) / RADIUS, Math.abs((y + 0.5) * CELL - HALF) / RADIUS];
        const star = (Math.sqrt(u) + Math.sqrt(v)) ** 2;
        const far = star * (1 - g) + Math.hypot(u, v) * g;
        const open = Math.min(1, (g * 1.32 - far - branch[i] * 0.10 * (1 - g * 0.8)) * 5);
        top[i] = Math.min(tops[i], open * 0.3);
        bot[i] = Math.min(bots[i], open * 0.3);
      }
      ice.changed++;
    },
    /** Melts until only `share` of the whole is left. */
    melt(share) {
      const wanted = whole * Math.max(0, share);
      for (let n = 0; n < 5 && amount > wanted + whole * 0.0004; n++) {
        // The palm warms the ice and gets cold by it, and warmth flows in from the side.
        one.set(warm);
        for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
          const i = y * N + x;
          const isOn = top[i] + bot[i] > 0 ? 1 : 0;
          warm[i] = one[i] + 0.22 * (one[i - 1] + one[i + 1] + one[i - N] + one[i + N] - 4 * one[i]) + 0.012 * (1 - one[i]) - 0.02 * isOn * one[i];
        }
        let sum = 0;
        for (const [k, h] of [[0, top], [1, bot]]) {
          const f = speed[k];
          for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
            const i = y * N + x;
            const v = h[i];
            const [a, b, c, d] = [Math.max(0, v - h[i - 1]), Math.max(0, v - h[i + 1]), Math.max(0, v - h[i - N]), Math.max(0, v - h[i + N])];
            const g2 = (a * a + b * b + c * c + d * d) / (CELL * CELL);
            const lap = (h[i - 1] + h[i + 1] + h[i - N] + h[i + N] - 4 * v) / (CELL * CELL);
            const edge = g2 / (1 + g2);
            const heat = (k ? 0.35 + 1.0 * warm[i] : 0.55) * grain[k][i] * (1 + 2.6 * edge);
            // What stands out is round and loses more: that is what takes the face away.
            const out = Math.min(1.6, Math.max(-0.4, (-lap * 0.011) / (1 + g2 * 0.6)));
            f[i] = Math.max(0, heat * Math.sqrt(1 + g2) * (1 + out));
            if (top[i] + bot[i] > 0) sum += f[i];
          }
        }
        const by = Math.min(0.0045, (amount - wanted) / Math.max(1e-6, sum));
        for (let i = 0; i < N * N; i++) {
          top[i] = Math.max(-0.35, top[i] - speed[0][i] * by);
          bot[i] = Math.max(-0.35, bot[i] - speed[1][i] * by);
        }
        // The skin of water on it pulls every corner round.
        for (const h of [top, bot]) {
          one.set(h);
          for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
            const i = y * N + x;
            const thick = top[i] + bot[i];
            if (thick > -0.25 && thick < 0.24) h[i] += 0.10 * (1 - Math.abs(thick) / 0.25) * (one[i - 1] + one[i + 1] + one[i - N] + one[i + N] - 4 * one[i]);
          }
        }
        amount = ice.measure();
        ice.changed++;
      }
      return amount / whole;
    },
  };
  ice.fresh();
  return ice;
}
