// Shapes that are grown and not put together: a distance to a body, and a skin laid around it (surface nets).
import * as THREE from "three";

let seed = 5;
export const reseed = (to) => (seed = to);
export const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
export const between = (a, b) => a + (b - a) * random();

const lattice = Float32Array.from({ length: 4096 }, random);
const at = (x, y, z) => lattice[((x & 15) << 8) | ((y & 15) << 4) | (z & 15)];
export function noise3(x, y, z) {
  const [i, j, k] = [Math.floor(x), Math.floor(y), Math.floor(z)];
  let [a, b, c] = [x - i, y - j, z - k];
  a *= a * (3 - 2 * a);
  b *= b * (3 - 2 * b);
  c *= c * (3 - 2 * c);
  const row = (jj, kk) => at(i, jj, kk) * (1 - a) + at(i + 1, jj, kk) * a;
  const lower = row(j, k) * (1 - b) + row(j + 1, k) * b;
  return (lower * (1 - c) + (row(j, k + 1) * (1 - b) + row(j + 1, k + 1) * b) * c) * 2 - 1;
}
export const rough = (x, y, z, octaves = 4) => {
  let sum = 0;
  for (let o = 0, w = 0.55; o < octaves; o++, w *= 0.5) sum += w * noise3(x * 2 ** o + o * 7.3, y * 2 ** o + o * 3.1, z * 2 ** o + o * 5.7);
  return sum;
};

export const blend = (a, b, k) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
export const ball = (x, y, z, r) => Math.hypot(x, y, z) - r;
/** A limb from a to b with a radius at each end. */
export function limb(x, y, z, ax, ay, az, bx, by, bz, ra, rb) {
  const [px, py, pz, dx, dy, dz] = [x - ax, y - ay, z - az, bx - ax, by - ay, bz - az];
  const t = Math.min(1, Math.max(0, (px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz)));
  return Math.hypot(px - dx * t, py - dy * t, pz - dz * t) - (ra + (rb - ra) * t);
}
export const egg = (x, y, z, a, b, c) => {
  const k = Math.hypot(x / a, y / b, z / c);
  const g = Math.hypot(x / (a * a), y / (b * b), z / (c * c));
  return g < 1e-6 ? -Math.min(a, b, c) : (k * (k - 1)) / g;
};

/** The skin of a body: far(x, y, z) is the distance to it, tone(x, y, z) gives its colour there. */
export function skin(far, [x0, y0, z0], [x1, y1, z1], cell, tone = () => [1, 1, 1]) {
  const [nx, ny, nz] = [x1 - x0, y1 - y0, z1 - z0].map((v) => Math.ceil(v / cell) + 1);
  const field = new Float32Array(nx * ny * nz);
  for (let k = 0, n = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) field[n++] = far(x0 + i * cell, y0 + j * cell, z0 + k * cell);
  const own = new Int32Array(field.length).fill(-1);
  const points = [];
  const faces = [];
  const step = [1, nx, nx * ny];
  for (let k = 0; k < nz - 1; k++) {
    for (let j = 0; j < ny - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        const n = i + j * nx + k * nx * ny;
        let [sx, sy, sz, count] = [0, 0, 0, 0];
        for (let axis = 0; axis < 3; axis++) {
          for (let c = 0; c < 4; c++) {
            const [u, v] = [c & 1, c >> 1];
            const a = n + u * step[(axis + 1) % 3] + v * step[(axis + 2) % 3];
            const [p, q] = [field[a], field[a + step[axis]]];
            if (p < 0 === q < 0) continue;
            const t = p / (p - q);
            const spot = [0, 0, 0];
            spot[axis] = t;
            spot[(axis + 1) % 3] = u;
            spot[(axis + 2) % 3] = v;
            sx += spot[0];
            sy += spot[1];
            sz += spot[2];
            count++;
          }
        }
        if (!count) continue;
        own[n] = points.length / 3;
        points.push(x0 + (i + sx / count) * cell, y0 + (j + sy / count) * cell, z0 + (k + sz / count) * cell);
      }
    }
  }
  for (let k = 1; k < nz - 1; k++) {
    for (let j = 1; j < ny - 1; j++) {
      for (let i = 1; i < nx - 1; i++) {
        const n = i + j * nx + k * nx * ny;
        for (let axis = 0; axis < 3; axis++) {
          const [p, q] = [field[n], field[n + step[axis]]];
          if (p < 0 === q < 0) continue;
          const [u, v] = [step[(axis + 1) % 3], step[(axis + 2) % 3]];
          const [a, b, c, d] = [own[n], own[n - u], own[n - u - v], own[n - v]];
          if (p < 0) faces.push(a, b, c, a, c, d);
          else faces.push(a, c, b, a, d, c);
        }
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  const normals = new Float32Array(points.length);
  const colors = new Float32Array(points.length);
  const e = cell * 0.6;
  for (let i = 0; i < points.length; i += 3) {
    const [x, y, z] = [points[i], points[i + 1], points[i + 2]];
    const g = [far(x + e, y, z) - far(x - e, y, z), far(x, y + e, z) - far(x, y - e, z), far(x, y, z + e) - far(x, y, z - e)];
    const long = Math.hypot(...g) || 1;
    normals.set(g.map((v) => v / long), i);
    colors.set(tone(x, y, z), i);
  }
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(points), 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.setIndex(faces);
  return geometry;
}

/** One geometry of many. Each needs position and normal; a color fills what is missing. Other attributes named in `more` are kept. */
export function join(parts, more = {}) {
  const all = parts.map(({ geometry, matrix, color, set = {} }) => {
    const g = geometry.clone();
    if (matrix) g.applyMatrix4(matrix);
    return { g, color, set };
  });
  const count = all.reduce((sum, { g }) => sum + g.getAttribute("position").count, 0);
  const out = { position: new Float32Array(count * 3), normal: new Float32Array(count * 3), color: new Float32Array(count * 3) };
  for (const [name, size] of Object.entries(more)) out[name] = new Float32Array(count * size);
  const index = [];
  let start = 0;
  for (const { g, color, set } of all) {
    const n = g.getAttribute("position").count;
    out.position.set(g.getAttribute("position").array, start * 3);
    out.normal.set(g.getAttribute("normal").array, start * 3);
    const own = g.getAttribute("color");
    for (let i = 0; i < n; i++) out.color.set(color ?? [own.array[i * 3], own.array[i * 3 + 1], own.array[i * 3 + 2]], (start + i) * 3);
    for (const [name, size] of Object.entries(more)) {
      const has = g.getAttribute(name);
      for (let i = 0; i < n * size; i++) out[name][start * size + i] = has ? has.array[i] : [set[name] ?? 0].flat()[i % size] ?? 0;
    }
    for (let i = 0; i < (g.index ? g.index.count : n); i++) index.push(start + (g.index ? g.index.array[i] : i));
    start += n;
  }
  const geometry = new THREE.BufferGeometry();
  for (const [name, array] of Object.entries(out)) geometry.setAttribute(name, new THREE.BufferAttribute(array, more[name] ?? 3));
  geometry.setIndex(index);
  return geometry;
}
export const place = (x, y, z, { turn = 0, tilt = 0, roll = 0, size = 1 } = {}) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt, turn, roll, "YXZ")), Array.isArray(size) ? new THREE.Vector3(...size) : new THREE.Vector3(size, size, size));
/** The same thing at many places. */
export function many(geometry, material, matrices, attributes = {}) {
  const g = geometry.clone();
  for (const [name, { size, data }] of Object.entries(attributes)) g.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(data), size));
  const mesh = new THREE.InstancedMesh(g, material, matrices.length);
  matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
  mesh.frustumCulled = false;
  return mesh;
}
