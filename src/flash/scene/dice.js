// The same storm every time: numbers that look random and noise made of them.
export function dice(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const hash = (x, y) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);
export function noise(x, y) {
  const [i, j] = [Math.floor(x), Math.floor(y)];
  const [u, v] = [ease(x - i), ease(y - j)];
  return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v;
}
export function hills(x, y, octaves = 5) {
  let sum = 0, part = 0.5;
  for (let i = 0; i < octaves; i++) {
    sum += part * noise(x, y);
    [x, y] = [x * 1.62 + y * 1.17 + 5.2, y * 1.62 - x * 1.17 + 1.3];
    part *= 0.5;
  }
  return sum;
}
/** Sharp crests, soft valleys. */
export function crests(x, y, octaves = 5) {
  let sum = 0, part = 0.5, before = 1;
  for (let i = 0; i < octaves; i++) {
    const n = 1 - Math.abs(noise(x, y) * 2 - 1);
    sum += part * n * n * before;
    before = n;
    [x, y] = [x * 1.62 + y * 1.17 + 5.2, y * 1.62 - x * 1.17 + 1.3];
    part *= 0.5;
  }
  return sum;
}
