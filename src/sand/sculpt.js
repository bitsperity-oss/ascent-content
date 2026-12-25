// Small figures, kneaded out of round shapes: a field of distances, and a skin laid around it (surface nets).
import * as THREE from "three";
import { GLSL, MIRRORED, SHADOW, world } from "./stage.js";

const hypot = (x, y, z) => Math.sqrt(x * x + y * y + z * z);
export const ball = (x, y, z, r) => (px, py, pz) => hypot(px - x, py - y, pz - z) - r;
export const egg = (x, y, z, a, b, c) => (px, py, pz) => {
  const [dx, dy, dz] = [(px - x) / a, (py - y) / b, (pz - z) / c];
  const k = hypot(dx, dy, dz);
  return ((k - 1) * k) / (hypot(dx / a, dy / b, dz / c) || 1e-6);
};
/** A limb from one point to another, with its own thickness at both ends. */
export const limb = ([ax, ay, az], [bx, by, bz], ra, rb = ra) => {
  const [dx, dy, dz] = [bx - ax, by - ay, bz - az];
  const l = dx * dx + dy * dy + dz * dz;
  return (px, py, pz) => {
    const t = Math.min(1, Math.max(0, ((px - ax) * dx + (py - ay) * dy + (pz - az) * dz) / l));
    return hypot(px - ax - dx * t, py - ay - dy * t, pz - az - dz * t) - ra - (rb - ra) * t;
  };
};
export const box = (x, y, z, a, b, c, r = 0.02) => (px, py, pz) => {
  const [qx, qy, qz] = [Math.abs(px - x) - a + r, Math.abs(py - y) - b + r, Math.abs(pz - z) - c + r];
  return hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r;
};

/** parts: [distance, colour, how softly it grows into the ones before]. Gives a shape with colours. */
export function sculpt(parts, low, high, cell) {
  const n = [0, 1, 2].map((a) => Math.ceil((high[a] - low[a]) / cell) + 1);
  const field = (x, y, z) => {
    let d = 1e3;
    for (const [f, , k] of parts) {
      const e = f(x, y, z);
      if (!k) d = Math.min(d, e);
      else {
        const h = Math.max(k - Math.abs(d - e), 0) / k;
        d = Math.min(d, e) - h * h * k * 0.25;
      }
    }
    return d;
  };
  const [nx, ny, nz] = n;
  const value = new Float32Array(nx * ny * nz);
  for (let k = 0, i = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let l = 0; l < nx; l++, i++) value[i] = field(low[0] + l * cell, low[1] + j * cell, low[2] + k * cell);
  const at = (l, j, k) => k * nx * ny + j * nx + l;
  const names = new Int32Array(value.length).fill(-1);
  const position = [];
  const index = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let l = 0; l < nx - 1; l++) {
    let inside = 0;
    const corner = [];
    for (let c = 0; c < 8; c++) {
      const v = value[at(l + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))];
      corner.push(v);
      if (v < 0) inside++;
    }
    if (inside === 0 || inside === 8) continue;
    const sum = [0, 0, 0];
    let crossed = 0;
    for (let c = 0; c < 8; c++) for (const bit of [1, 2, 4]) {
      if (c & bit) continue;
      const [a, b] = [corner[c], corner[c | bit]];
      if (a < 0 === b < 0) continue;
      const t = a / (a - b);
      sum[0] += (c & 1) + (bit === 1 ? t : 0);
      sum[1] += ((c >> 1) & 1) + (bit === 2 ? t : 0);
      sum[2] += (c >> 2) + (bit === 4 ? t : 0);
      crossed++;
    }
    names[at(l, j, k)] = position.length / 3;
    position.push(low[0] + (l + sum[0] / crossed) * cell, low[1] + (j + sum[1] / crossed) * cell, low[2] + (k + sum[2] / crossed) * cell);
  }
  const quad = (a, b, c, d, isFlipped) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (isFlipped) index.push(a, c, b, a, d, c);
    else index.push(a, b, c, a, c, d);
  };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let l = 1; l < nx - 1; l++) {
    const v = value[at(l, j, k)] < 0;
    if (v !== value[at(l + 1, j, k)] < 0) quad(names[at(l, j - 1, k - 1)], names[at(l, j, k - 1)], names[at(l, j, k)], names[at(l, j - 1, k)], !v);
    if (v !== value[at(l, j + 1, k)] < 0) quad(names[at(l - 1, j, k - 1)], names[at(l - 1, j, k)], names[at(l, j, k)], names[at(l, j, k - 1)], !v);
    if (v !== value[at(l, j, k + 1)] < 0) quad(names[at(l - 1, j - 1, k)], names[at(l, j - 1, k)], names[at(l, j, k)], names[at(l - 1, j, k)], !v);
  }
  const normal = new Float32Array(position.length);
  const color = new Float32Array(position.length);
  const e = cell * 0.3;
  for (let i = 0; i < position.length; i += 3) {
    let [x, y, z] = [position[i], position[i + 1], position[i + 2]];
    const d = field(x, y, z);
    const g = [field(x + e, y, z) - field(x - e, y, z), field(x, y + e, z) - field(x, y - e, z), field(x, y, z + e) - field(x, y, z - e)];
    const l = hypot(...g) || 1;
    for (let a = 0; a < 3; a++) (normal[i + a] = g[a] / l), (position[i + a] -= (g[a] / l) * d);
    [x, y, z] = [position[i], position[i + 1], position[i + 2]];
    let nearest = 1e3;
    for (const [f, c] of parts) {
      const o = f(x, y, z);
      if (o <= nearest + 1e-4) (nearest = o), color.set(typeof c === "function" ? c(x, y, z) : c, i);
    }
  }
  const shape = new THREE.BufferGeometry();
  shape.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  shape.setAttribute("normal", new THREE.BufferAttribute(normal, 3));
  shape.setAttribute("color", new THREE.BufferAttribute(color, 3));
  shape.setIndex(index);
  return shape;
}

/** Gives a ready shape of three.js one colour. */
export function paint(shape, color) {
  const n = shape.attributes.position.count;
  const all = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) all.set(typeof color === "function" ? color(shape.attributes.position.getX(i), shape.attributes.position.getY(i), shape.attributes.position.getZ(i)) : color, i * 3);
  shape.setAttribute("color", new THREE.BufferAttribute(all, 3));
  return shape;
}
/** What the figures are made of: something between painted wood and wool. gloss: how much it shines. */
export const matter = ({ gloss = 0.12, glows = 0, side = THREE.FrontSide } = {}) => new THREE.ShaderMaterial({
  side,
  uniforms: { ...world, gloss: { value: gloss }, glows: { value: glows } },
  vertexShader: "attribute vec3 color; varying vec3 at, n, c; void main(){ vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = mat3(modelMatrix) * normal; c = color; gl_Position = projectionMatrix * viewMatrix * p; }",
  fragmentShader: `varying vec3 at, n, c; uniform float gloss, glows; ${GLSL}
void main(){
  vec3 m = normalize(n) * (gl_FrontFacing ? 1. : -1.), to = normalize(eye - at);
  float lit = sunOn(at + m * .05), nl = dot(m, sunDir);
  vec3 light = sunCol * (lit * max(nl * .85 + .15, 0.)) + softLight(at, m);
  { vec3 v = lampAt - at; float l = length(v); light += vec3(1.,.66,.34) * lamp * .30 * (dot(m, v / l) * .5 + .5) / (1. + l * l * .012) * (1. - boxed); }
  float edge = pow(max(1. - max(dot(m, to), 0.), 0.), 3.);
  float grain = .94 + .12 * rand(floor(at.xy * 220.) + floor(at.z * 220.));
  vec3 o = c * light * grain + c * glows;
  o += skyAt(reflect(-to, m)) * edge * (.18 + gloss) + sunCol * lit * edge * max(-dot(to, sunDir) + .2, 0.) * .5;
  o += sunCol * lit * pow(max(dot(normalize(to + sunDir), m), 0.), 40.) * gloss * 1.6;
  gl_FragColor = vec4(haze(o, at), 1.);
}`,
});
/** Seen by the sun and by the mirror of the wet sand. */
export function seen(object, { hasShadow = true, isMirrored = true } = {}) {
  object.traverse((one) => {
    if (hasShadow) one.layers.enable(SHADOW);
    if (isMirrored) one.layers.enable(MIRRORED);
  });
  return object;
}
