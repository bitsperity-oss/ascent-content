// What everything in the storm knows: the time, the lights of the flashes and how they fall on things.
import * as THREE from "three";
import { dice } from "./dice.js";

export const LAMPS = 10;
const BAY = { x: -1000, z: -440, wide: 2000, deep: 1160, nx: 128, nz: 80 };

/** A noise that repeats without a seam, four of them in one picture. */
const flat = (() => {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  const random = dice(11);
  for (let k = 0; k < 4; k++) {
    const sum = new Float32Array(size * size);
    for (let cells = 8, part = 1; cells <= 128; cells *= 2, part *= 0.55) {
      const grid = Float32Array.from({ length: cells * cells }, random);
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const [u, v] = [(x / size) * cells, (y / size) * cells];
          const [i, j] = [Math.floor(u), Math.floor(v)];
          const [a, b] = [u - i, v - j].map((f) => f * f * (3 - 2 * f));
          const at = (p, q) => grid[(q % cells) * cells + (p % cells)];
          sum[y * size + x] += part * ((at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b);
        }
      }
    }
    let low = 9, high = -9;
    for (const v of sum) (low = Math.min(low, v)), (high = Math.max(high, v));
    sum.forEach((v, i) => (data[i * 4 + k] = (255 * (v - low)) / (high - low)));
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
})();

export const world = {
  /** The time of the storm. It nearly stands still while a flash is looked at. */
  time: { value: 0 },
  noise: { value: flat },
  eye: { value: new THREE.Vector3() },
  /** xyz and how large the light is, then its colour times its strength. */
  lampAt: { value: Array.from({ length: LAMPS }, () => new THREE.Vector4(0, 700, 0, 40)) },
  lampIs: { value: Array.from({ length: LAMPS }, () => new THREE.Vector3()) },
  /** So many of them are lit, the strongest first. */
  lampCount: { value: 0 },
  /** What the lit clouds throw down on everything. */
  glow: { value: new THREE.Vector3() },
  /** Rain and mist, from 0 to 1. */
  wet: { value: 1 },
  /** The bay from above: how brightly the flashes between the huts shine on every place of it. */
  laid: { value: undefined },
};

/** What the flashes throw on the hills and on the water: every lit way is drawn into a small map of the bay. */
const sum = new Float32Array(BAY.nx * BAY.nz);
const map = new THREE.DataTexture(new Uint8Array(BAY.nx * BAY.nz * 4), BAY.nx, BAY.nz);
map.magFilter = map.minFilter = THREE.LinearFilter;
world.laid.value = map;
export const laid = {
  begin: () => sum.fill(0),
  put({ x, z }, strong) {
    const u = ((x - BAY.x) / BAY.wide) * BAY.nx - 0.5, v = ((z - BAY.z) / BAY.deep) * BAY.nz - 0.5;
    const [i, j] = [Math.round(u), Math.round(v)];
    for (let b = Math.max(0, j - 3); b <= Math.min(BAY.nz - 1, j + 3); b++) for (let a = Math.max(0, i - 3); a <= Math.min(BAY.nx - 1, i + 3); a++) {
      const d2 = (a - u) ** 2 + (b - v) ** 2;
      sum[b * BAY.nx + a] += strong * Math.exp(-d2 * 0.42);
    }
  },
  end() {
    const { data } = map.image;
    for (let i = 0; i < sum.length; i++) data[i * 4] = 255 * Math.sqrt(Math.min(1, sum[i] / 3));
    map.needsUpdate = true;
  },
};

export const GLSL = `
uniform float time, wet;
uniform sampler2D noise;
uniform vec3 eye, glow;
uniform int lampCount;
uniform vec4 lampAt[${LAMPS}];
uniform vec3 lampIs[${LAMPS}];
uniform sampler2D laid;
const vec3 VIOLET = vec3(.50, .36, 1.);
vec3 fallsOn(vec3 p, vec3 n, float wrap){
  vec3 c = mix(vec3(.009,.011,.024), vec3(.030,.038,.070), n.y * .5 + .5);
  c += glow * (.30 + .70 * max(n.y * .6 + .4, 0.));
  for (int i = 0; i < ${LAMPS}; i++) {
    if (i >= lampCount) break;
    vec3 v = lampAt[i].xyz - p; float d2 = dot(v, v) + lampAt[i].w * lampAt[i].w;
    c += lampIs[i] * max((dot(n, v) / sqrt(d2) + wrap) / (1. + wrap), 0.) * 19000. / d2;
  }
  float l = texture2D(laid, (p.xz - vec2(${BAY.x}., ${BAY.z}.)) / vec2(${BAY.wide}., ${BAY.deep}.)).r;
  c += vec3(.74,.62,1.) * l * l * 2.6 * (.45 + .55 * max(n.y, 0.));
  return c;
}
/** The wet shine. */
vec3 shines(vec3 p, vec3 n, float sharp){
  vec3 to = normalize(eye - p), c = vec3(0.);
  for (int i = 0; i < ${LAMPS}; i++) {
    if (i >= lampCount) break;
    vec3 v = lampAt[i].xyz - p; float d2 = dot(v, v) + lampAt[i].w * lampAt[i].w;
    vec3 half_ = normalize(normalize(v) + to);
    c += lampIs[i] * pow(max(dot(n, half_), 0.), sharp) * 10000. / d2;
  }
  return c;
}`;
