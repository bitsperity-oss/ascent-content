// Sums with points, shapes and maps. y points up.
export const lerp = (a, b, t) => a + (b - a) * t,
  clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = (t) => ((t = clamp(t)), t * t * (3 - 2 * t)),
  mix = (p, q, t) => p.map((v, i) => lerp(v, q[i], t));
export const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
// A shape lives over the line from (0,0) to (1,0). side() lays it on the outside of the side from P to Q.
export const side = (P, Q) => {
  const dx = Q[0] - P[0],
    dy = Q[1] - P[1];
  return [dx, dy, dy, -dx, P[0], P[1]];
};
export const map = (M, [x, y]) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]];
export const area = (p) =>
  Math.abs(
    p.reduce((s, a, i) => {
      const b = p[(i + 1) % p.length];
      return s + a[0] * b[1] - b[0] * a[1];
    }, 0),
  ) / 2;
export const foot = (A, B, C) => {
  const d = [B[0] - A[0], B[1] - A[1]],
    t = ((C[0] - A[0]) * d[0] + (C[1] - A[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2);
  return [A[0] + t * d[0], A[1] + t * d[1]];
};
export const inside = (p, x, y) => {
  let r = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const a = p[i],
      b = p[j];
    if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) r = !r;
  }
  return r;
};
// The same line with n points at equal distances.
export function resample(p, n = 160) {
  const L = [0];
  for (let i = 1; i < p.length; i++) L.push(L[i - 1] + dist(p[i - 1], p[i]));
  const T = L[L.length - 1],
    out = [];
  let j = 0;
  for (let i = 0; i < n; i++) {
    const s = (T * i) / (n - 1);
    while (j < L.length - 2 && L[j + 1] < s) j++;
    const u = (s - L[j]) / (L[j + 1] - L[j] || 1);
    out.push(mix(p[j], p[j + 1], clamp(u)));
  }
  return out;
}
export const SHAPES = {
  square: [
    [0, 0],
    [0, 1],
    [1, 1],
    [1, 0],
  ],
};
SHAPES.heart = Array.from({ length: 81 }, (_, i) => {
  const t = Math.PI * (1 - i / 40);
  return [16 * Math.sin(t) ** 3, 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)];
})
  .map(([x, y]) => [0.5 + x / 34, 0.5 - y / 34])
  .filter((p) => p[1] >= 0.02);
