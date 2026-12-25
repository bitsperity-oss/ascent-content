// How light runs past a mass that does not turn (Schwarzschild). u = 1 / r along the angle: u'' = -u + 3/2 rs u².
// The shader marches every pixel through the same law. Here some two hundred rays are followed from the eye, and turned round into a
// table: under which angle does one see a thing at distance r and angle phi? With it lanterns, trails and pictures stand where the bent light shows them.
import * as THREE from "three";

export const WIDE = 128;
export const DEEP = 64;
export const NEAREST = 0.8;
export const FARTHEST = 60;
const INSIDE = 34;
const OUTSIDE = 130;
const RAYS = INSIDE + OUTSIDE;
const FINE = 3;

const data = new Float32Array(WIDE * DEEP);
export const table = new THREE.DataTexture(data, WIDE, DEEP, THREE.RedFormat, THREE.FloatType);
table.minFilter = table.magFilter = THREE.NearestFilter;

const seen = new Float32Array(RAYS * WIDE);
const angles = new Float32Array(RAYS);
const radii = Float32Array.from({ length: DEEP }, (_, k) => NEAREST * (FARTHEST / NEAREST) ** (k / (DEEP - 1)));
let [oldFar, oldHeavy] = [0, -1];

export function bend(far, mass) {
  // Without any mass the angles below have nothing to hold on to; a thousandth bends nothing one could see.
  const heavy = Math.max(mass, 0.001);
  if (Math.abs(far - oldFar) < 1e-3 && Math.abs(heavy - oldHeavy) < 1e-4) return;
  [oldFar, oldHeavy] = [far, heavy];
  const slow = Math.sqrt(1 - heavy / far);
  const edge = Math.asin(Math.min(1, (2.598 * heavy * slow) / far));
  const step = (2 * Math.PI) / (WIDE - 1) / FINE;
  for (let i = 0; i < RAYS; i++) {
    const angle = i < INSIDE ? edge * (0.002 + (0.9985 * i) / INSIDE) : edge + 2e-5 * ((Math.PI - edge - 0.01) / 2e-5) ** ((i - INSIDE) / (OUTSIDE - 1));
    angles[i] = angle;
    let u = 1 / far;
    let w = (u * slow) / Math.tan(angle);
    let r = far;
    for (let j = 0; j < WIDE; j++) {
      seen[i * WIDE + j] = r;
      if (r === 0 || r === Infinity) continue;
      for (let n = 0; n < FINE; n++) {
        const h = step;
        const f = (x) => -x + 1.5 * heavy * x * x;
        const [a, ka] = [w, f(u)];
        const [b, kb] = [w + (h / 2) * ka, f(u + (h / 2) * a)];
        const [c, kc] = [w + (h / 2) * kb, f(u + (h / 2) * b)];
        const [d, kd] = [w + h * kc, f(u + h * c)];
        u += (h / 6) * (a + 2 * b + 2 * c + d);
        w += (h / 6) * (ka + 2 * kb + 2 * kc + kd);
        if (u <= 0.0005) {
          r = Infinity;
          break;
        }
        if (u * heavy > 1 || u > 40) {
          r = 0;
          break;
        }
        r = 1 / u;
      }
    }
  }
  // Turned round. Up to half a turn only the difference to a straight line is kept: it is small and smooth.
  for (let j = 0; j < WIDE; j++) {
    const phi = (j / (WIDE - 1)) * 2 * Math.PI;
    const isDirect = phi <= Math.PI;
    const value = (i, r) => angles[i] - (isDirect ? (r === Infinity ? Math.PI - phi : Math.atan2(r * Math.sin(phi), far - r * Math.cos(phi))) : 0);
    let i = 0;
    for (let k = 0; k < DEEP; k++) {
      if (j === 0) {
        data[k * WIDE] = 0;
        continue;
      }
      const r = radii[k];
      while (i < RAYS - 2 && seen[(i + 1) * WIDE + j] < r) i++;
      const [near, next] = [seen[i * WIDE + j], seen[(i + 1) * WIDE + j]];
      const t = next === Infinity ? (near > 0 ? 1 - near / r : 1) : next > near ? (r - near) / (next - near) : 0;
      data[k * WIDE + j] = near === 0 && isDirect ? value(i + 1, next) : value(i, near) + (value(i + 1, next) - value(i, near)) * Math.min(1, Math.max(0, t));
    }
  }
  table.needsUpdate = true;
}

/** What every shader of the space knows. */
export const space = {
  time: { value: 0 },
  /** The radius of the horizon: grows with the mass that has come. */
  heavy: { value: 0 },
  eye: { value: new THREE.Vector3(0, 10, 16) },
  table: { value: table },
  screen: { value: new THREE.Vector2(1280, 800) },
};

/** see(p, isSecond, angle): where the light of p comes from, as a direction from the eye. */
export const LENS = `
uniform sampler2D table; uniform vec3 eye; uniform float heavy;
float look(float phi, float r){
  float x = clamp(phi / 6.2831853, 0., 1.) * ${WIDE - 1}., y = clamp(log(r / ${NEAREST}) / ${Math.log(FARTHEST / NEAREST).toFixed(6)}, 0., 1.) * ${DEEP - 1}.;
  ivec2 i = ivec2(min(floor(x), ${WIDE - 2}.), min(floor(y), ${DEEP - 2}.)); vec2 f = vec2(x, y) - vec2(i);
  float a = texelFetch(table, i, 0).r, b = texelFetch(table, i + ivec2(1, 0), 0).r, c = texelFetch(table, i + ivec2(0, 1), 0).r, d = texelFetch(table, i + 1, 0).r;
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float under(float phi, float r, float far){
  float straight = atan(r * sin(phi), far - r * cos(phi));
  return phi <= 3.14159 ? look(phi, r) + straight : look(phi, r);
}
vec3 see(vec3 p, float second, out float angle, out vec3 axis, out float phi){
  float far = length(eye), r = max(length(p), ${NEAREST}); vec3 c = eye / far, n = p / max(length(p), 1e-4);
  float along = clamp(dot(n, c), -.99999, .99999);
  phi = acos(along); vec3 e = normalize(n - c * along); axis = cross(c, e);
  if (second > .5) { phi = 6.2831853 - phi; e = -e; }
  angle = under(phi, r, far);
  return normalize(-c * cos(angle) + e * sin(angle));
}`;

const [out, side_] = [new THREE.Vector3(), new THREE.Vector3()];
/** The same for one point, for words and hands: the direction from the eye under which p is seen. */
export function apparent(p, eye = space.eye.value) {
  const far = eye.length();
  const r = Math.max(NEAREST, p.length());
  const c = out.copy(eye).divideScalar(far);
  const along = Math.min(0.99999, Math.max(-0.99999, p.dot(c) / Math.max(1e-4, p.length())));
  const phi = Math.acos(along);
  const x = Math.min(WIDE - 1.001, (phi / 2 / Math.PI) * (WIDE - 1));
  const y = Math.min(DEEP - 1.001, Math.max(0, (Math.log(r / NEAREST) / Math.log(FARTHEST / NEAREST)) * (DEEP - 1)));
  const [i, j] = [Math.floor(x), Math.floor(y)];
  const [a, b] = [x - i, y - j];
  const at = (n, m) => data[(j + m) * WIDE + i + n];
  const angle = (at(0, 0) * (1 - a) + at(1, 0) * a) * (1 - b) + (at(0, 1) * (1 - a) + at(1, 1) * a) * b + Math.atan2(r * Math.sin(phi), far - r * Math.cos(phi));
  const e = side_.copy(p).divideScalar(Math.max(1e-4, p.length())).addScaledVector(c, -along).normalize();
  return new THREE.Vector3().addScaledVector(c, -Math.cos(angle)).addScaledVector(e, Math.sin(angle));
}
