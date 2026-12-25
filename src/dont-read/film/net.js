// A net of triangles over scattered points, as even as they allow (Delaunay): a point is put into the triangle it lies in, then
// edges are turned until no circle around a triangle holds a fourth point. A row of points on a ridge becomes an edge of its own.
export function netOf(xy) {
  const many = xy.length / 2;
  const at = new Float64Array(2 * many + 6);
  at.set(xy);
  at.set([-4e3, -3e3, 4e3, -3e3, 0, 5e3], 2 * many);
  const corner = new Int32Array(6 * many + 9);
  const twin = new Int32Array(6 * many + 9).fill(-1);
  const next = (e) => (e % 3 === 2 ? e - 2 : e + 1);
  const back = (e) => (e % 3 === 0 ? e + 2 : e - 1);
  const pair = (a, b) => {
    if (a >= 0) twin[a] = b;
    if (b >= 0) twin[b] = a;
  };
  const side = (a, b, p) => (at[2 * b] - at[2 * a]) * (at[2 * p + 1] - at[2 * a + 1]) - (at[2 * b + 1] - at[2 * a + 1]) * (at[2 * p] - at[2 * a]);
  const holds = (a, b, c, d) => {
    const [px, py] = [at[2 * d], at[2 * d + 1]];
    const [ax, ay, bx, by, cx, cy] = [at[2 * a] - px, at[2 * a + 1] - py, at[2 * b] - px, at[2 * b + 1] - py, at[2 * c] - px, at[2 * c + 1] - py];
    return (ax * ax + ay * ay) * (bx * cy - cx * by) - (bx * bx + by * by) * (ax * cy - cx * ay) + (cx * cx + cy * cy) * (ax * by - bx * ay) > 1e-12;
  };
  corner.set([many, many + 1, many + 2]);
  let used = 1;
  let here = 0;
  const turned = [];
  // Neighbours one after the other, so that the way to the next triangle is short.
  const cell = (i) => {
    const [x, y] = [Math.floor(at[2 * i] * 2) + 200, Math.floor(at[2 * i + 1] * 2) + 200];
    return x * 1000 + (x % 2 ? 999 - y : y);
  };
  const order = Array.from({ length: many }, (_, i) => [cell(i), i]).sort((a, b) => a[0] - b[0]);
  for (const [, p] of order) {
    for (let steps = 0, isIn = false; !isIn && steps < 1e5; steps++) {
      isIn = true;
      for (let e = 3 * here; e < 3 * here + 3; e++) {
        if (side(corner[e], corner[next(e)], p) < 0) {
          here = Math.floor(twin[e] / 3);
          isIn = false;
          break;
        }
      }
    }
    const t = 3 * here;
    const [u, v] = [3 * used, 3 * used + 3];
    used += 2;
    const [a, b, c, bc, ca] = [corner[t], corner[t + 1], corner[t + 2], twin[t + 1], twin[t + 2]];
    corner[t + 2] = p;
    corner.set([b, c, p, c, a, p], u);
    pair(u, bc);
    pair(v, ca);
    pair(t + 1, u + 2);
    pair(u + 1, v + 2);
    pair(v + 1, t + 2);
    turned.push(t, u, v);
    while (turned.length > 0) {
      const e = turned.pop();
      const f = twin[e];
      if (f < 0 || !holds(corner[e], corner[next(e)], corner[back(e)], corner[back(f)])) continue;
      const [top, far] = [corner[back(e)], corner[back(f)]];
      const [one, two, three] = [twin[next(f)], twin[back(f)], twin[next(e)]];
      const end = corner[next(e)];
      corner[next(e)] = far;
      corner[f] = far;
      corner[next(f)] = end;
      corner[back(f)] = top;
      pair(e, one);
      pair(f, two);
      pair(next(f), three);
      pair(next(e), back(f));
      turned.push(e, f);
    }
  }
  const index = [];
  for (let t = 0; t < 3 * used; t += 3) if (corner[t] < many && corner[t + 1] < many && corner[t + 2] < many) index.push(corner[t], corner[t + 1], corner[t + 2]);
  return index;
}
