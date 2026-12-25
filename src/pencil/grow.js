// Tens of thousands of people on all the land there is, and each of them tied to somebody nearer to the pencil. Runs in a worker.
export function grow({ nodes, land, size, half, globe: GLOBE, top: north, many: MANY }) {
  const isLand = (x, z) => land[Math.floor((z / half + 1) * size * 0.5) * size + Math.floor((x / half + 1) * size * 0.5)] > 127;
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cloud = (() => {
    const grid = Float32Array.from({ length: 64 * 64 }, random);
    const at = (i, j) => grid[((j & 63) << 6) + (i & 63)];
    return (x, y) => {
      const [i, j] = [Math.floor(x), Math.floor(y)];
      const [a, b] = [x - i, y - j].map((f) => f * f * (3 - 2 * f));
      return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
    };
  })();
  const top = (north * Math.PI) / 180;
  const all = nodes.map(({ x, z }) => ({ x, z, r: Math.hypot(x, z), isNode: true }));
  while (all.length < MANY + nodes.length) {
    const angle = Math.acos(1 - 2 * random());
    const way = random() * Math.PI * 2;
    const [x, z] = [Math.cos(way) * angle * GLOBE, Math.sin(way) * angle * GLOBE];
    const lat = Math.asin(Math.cos(angle) * Math.sin(top) - Math.sin(angle) * Math.cos(top) * Math.sin(way));
    if (lat < -1 || !isLand(x, z)) continue;
    // Many live together, few live far out.
    const lively = 0.65 * cloud(x * 0.021 + 9, z * 0.021) + 0.35 * cloud(x * 0.07, z * 0.07 + 5);
    if (random() > 0.05 + 1.6 * Math.max(0, lively - 0.3) ** 1.35 * (1 - 0.6 * Math.max(0, Math.abs(lat) - 0.9))) continue;
    all.push({ x, z, r: angle * GLOBE });
  }
  // Each looks for the next one on the way to the middle: near by, and not on a long detour (a balanced spanning tree).
  const place = ({ x, z, r }) => { const a = r / GLOBE; const s = Math.sin(a) / (r || 1); return [x * s * GLOBE, Math.cos(a) * GLOBE, z * s * GLOBE]; };
  all.sort((a, b) => a.r - b.r);
  const cells = new Map();
  const CELL = 9;
  const key = (i, j, k) => (i + 200) * 1e6 + (j + 200) * 1e3 + k + 200;
  for (const [i, one] of all.entries()) {
    one.i = i;
    one.flow = 1;
    one.p = place(one);
    one.long = one.r;
    const [a, b, c] = one.p.map((v) => Math.floor(v / CELL));
    if (!one.isNode) {
      let best;
      let cost = Infinity;
      for (let ring = 1; ring < 60 && (!best || ring < 3); ring = ring < 3 ? ring + 1 : ring * 2) {
        for (let u = a - ring; u <= a + ring; u++) for (let v = b - ring; v <= b + ring; v++) for (let w = c - ring; w <= c + ring; w++) {
          for (const other of cells.get(key(u, v, w)) ?? []) {
            const d = Math.hypot(one.p[0] - other.p[0], one.p[1] - other.p[1], one.p[2] - other.p[2]);
            const now = d + 0.32 * (other.long - other.r) + 0.55 * other.r;
            if (now < cost) [best, cost] = [other, now];
          }
        }
      }
      one.to = best;
      if (best) one.long = best.long + Math.hypot(one.p[0] - best.p[0], one.p[1] - best.p[1], one.p[2] - best.p[2]);
    }
    const k = key(a, b, c);
    if (!cells.has(k)) cells.set(k, []);
    cells.get(k).push(one);
  }
  for (let i = all.length - 1; i >= 0; i--) if (all[i].to) all[i].to.flow += all[i].flow;


  const tied = all.filter(({ to }) => to);
  const [ends, line] = [new Float32Array(tied.length * 4), new Float32Array(tied.length * 4)];
  tied.forEach((one, i) => {
    ends.set([one.to.x, one.to.z, one.x, one.z], i * 4);
    line.set([(random() - 0.5) * 0.24, 0.045 + 0.034 * Math.min(1400, one.flow) ** 0.5, random(), 2], i * 4);
  });
  const free = all.filter(({ isNode, x, z, r }) => !isNode && (r > 230 || nodes.every((node) => (node.x - x) ** 2 + (node.z - z) ** 2 > (node.room + 0.8) ** 2)));
  const people = new Float32Array(free.length * 3);
  free.forEach(({ x, z }, i) => people.set([x, z, random()], i * 3));
  return { ends, line, people };
}
