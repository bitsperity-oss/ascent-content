// The shape of the bottle and the ground in it. Everything that grows asks here where the glass is.
export const TAU = Math.PI * 2;
export const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));
export const mix = (a, b, t) => a + (b - a) * t;
export const ease = (x) => ((x = clamp(x)), x * x * (3 - 2 * x));
export const lerpTo = (dt, seconds) => 1 - Math.exp(-dt / seconds);

/** Always the same row of chances for the same seed, so a plant grows the same way every time. */
export function chance(seed) {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Half width and height of the outside of the glass, from the foot to the lip. */
const PROFILE = [
  [0, 0], [0.72, 0], [0.9, 0.03], [1.0, 0.13], [1.06, 0.4], [1.09, 0.8], [1.08, 1.15], [1.01, 1.5], [0.86, 1.8], [0.64, 2.03],
  [0.45, 2.17], [0.345, 2.29], [0.315, 2.42], [0.312, 2.6], [0.325, 2.64], [0.385, 2.66], [0.395, 2.71], [0.375, 2.755], [0.3, 2.765],
];
function smooth(points, steps) {
  const out = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]];
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)));
    }
  }
  out.push(points.at(-1));
  return out.map(([r, y]) => [Math.max(0, r), Math.max(0, y)]);
}
export const OUTSIDE = smooth(PROFILE, 7);
export const CORK = 2.62;

/** How far the inner side of the glass is from the middle at a height. */
export function wallAt(y) {
  if (y <= 0.02) return 0.7;
  for (let i = 1; i < OUTSIDE.length; i++) {
    const [r1, y1] = OUTSIDE[i];
    if (y1 >= y && y1 > 0.01) {
      const [r0, y0] = OUTSIDE[i - 1];
      return mix(r0, r1, (y - y0) / Math.max(1e-6, y1 - y0)) - 0.045;
    }
  }
  return 0.27;
}

const wobble = (x, z) => Math.sin(x * 3.1 + 1.3) * Math.cos(z * 2.7 - 0.6) * 0.5 + Math.sin(x * 7.3 - z * 5.1) * 0.2 + Math.sin(x * 13.7 + z * 11.9 + 2) * 0.08;
/** The height of the soil. A hill on one side, so that there is a front and a back. */
export const groundAt = (x, z) => 0.5 + 0.2 * Math.exp(-((x + 0.3) ** 2 + (z + 0.25) ** 2) * 3.2) + 0.055 * wobble(x, z);
