// What everything in the valley knows when it is drawn: the hour, the sky, the sun, the lamp and the light on the ground.
import * as THREE from "three";
import { randomOf } from "./land.js";

/** The part of the valley that has maps (height, shade, lanes, light), in metres. */
export const MAP = { left: -1600, back: -2760, wide: 3200, deep: 3520 };

const cloudy = (() => {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  const random = randomOf(7);
  for (let k = 0; k < 4; k++) {
    const sum = new Float32Array(size * size);
    for (let cells = 8, weight = 1; cells <= 128; cells *= 2, weight *= 0.52) {
      const grid = Float32Array.from({ length: cells * cells }, random);
      const ease = Float32Array.from({ length: size }, (_, x) => ((f) => f * f * (3 - 2 * f))(((x / size) * cells) % 1));
      for (let y = 0; y < size; y++) {
        const j = Math.floor((y / size) * cells);
        const [low, high] = [j * cells, ((j + 1) % cells) * cells];
        for (let x = 0; x < size; x++) {
          const i = Math.floor((x / size) * cells);
          const n = (i + 1) % cells;
          const [a, b] = [ease[x], ease[y]];
          sum[y * size + x] += weight * ((grid[low + i] * (1 - a) + grid[low + n] * a) * (1 - b) + (grid[high + i] * (1 - a) + grid[high + n] * a) * b);
        }
      }
    }
    let [low, high] = [9, -9];
    for (const v of sum) [low, high] = [Math.min(low, v), Math.max(high, v)];
    for (let i = 0; i < sum.length; i++) data[i * 4 + k] = (255 * (sum[i] - low)) / (high - low);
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

export const NEAR = 8;
const colour = () => ({ value: new THREE.Vector3() });
/** Shared by every material. */
export const world = {
  time: { value: 0 },
  noise: { value: cloudy },
  // The sky
  zenith: colour(),
  horizon: colour(),
  glow: colour(),
  band: colour(),
  glowTo: { value: new THREE.Vector3(0.2, 0, -1).normalize() },
  sunTo: { value: new THREE.Vector3(0, 1, 0) },
  sunIs: colour(),
  skyUp: colour(),
  skyLow: colour(),
  clouds: { value: 0.5 },
  /** How far the eye is open at this hour. */
  iris: { value: 1 },
  starry: { value: 0 },
  // The ground
  heights: { value: null },
  maps: { value: null },
  shades: { value: null },
  shadow: { value: null },
  pools: { value: null },
  // The great lamp
  lampAt: { value: new THREE.Vector3(6, 104, 92) },
  lamp: { value: 1 },
  /** How far the dark has come from the lamp, in metres. */
  wave: { value: 0 },
  /** The clock of the lanterns. */
  now: { value: -1 },
  /** Lights that are near enough to be seen one by one: x, y, z and how bright. */
  nearAt: { value: Array.from({ length: NEAR }, () => new THREE.Vector4(0, -999, 0, 0)) },
  mirrored: { value: 0 },
  mist: { value: 1 },
  haze: { value: 1 / 4200 },
};

export const GLSL = `
#define PI 3.14159265
uniform float time, clouds, starry, lamp, wave, now, mirrored, mist, haze;
uniform sampler2D noise, heights, maps, shades, shadow, pools;
uniform vec3 zenith, horizon, glow, band, glowTo, sunTo, sunIs, skyUp, skyLow, lampAt;
uniform vec4 nearAt[${NEAR}];
const vec3 LAMP = vec3(1., .74, .42);
const vec3 FLAME = vec3(1., .54, .19);
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n2(vec2 p){ return texture2D(noise, p).r; }
vec2 onMap(vec3 p){ return vec2((p.x - (${MAP.left}.)) / ${MAP.wide}., 1. - (p.z - (${MAP.back}.)) / ${MAP.deep}.); }
/** The air above, without stars and clouds. */
vec3 air(vec3 d){
  float y = max(d.y, 0.);
  float to = dot(normalize(d.xz + 1e-5), glowTo.xz) * .5 + .5;
  vec3 c = mix(horizon, zenith, 1. - exp(-y * 5.2));
  c += band * exp(-y * 8.5) * mix(.35, 1., to * to);
  c += glow * exp(-y * mix(46., 17., pow(to, 6.))) * pow(to, 3.);
  float s = max(dot(d, sunTo), 0.);
  c += sunIs * (pow(s, 6.) * .05 + pow(s, 48.) * .13 + pow(s, 420.) * .5);
  return c;
}
/** The colour that distance gives to things: bluer than the sky above it, and only a breath of the red. */
vec3 distant(vec3 d){
  float to = dot(normalize(d.xz + 1e-5), glowTo.xz) * .5 + .5; float s = max(dot(d, sunTo), 0.);
  return horizon * .85 + zenith * .5 + band * .16 * to * to + glow * .035 * pow(to, 9.) + sunIs * (pow(s, 6.) * .035 + pow(s, 40.) * .06);
}
vec3 lampOn(vec3 p, vec3 n){
  vec3 v = lampAt - p; float d = dot(v, v);
  return LAMP * lamp * (.16 + .84 * max(dot(n, v / sqrt(d)), 0.)) * 3400. / (3600. + d);
}
vec3 nearOn(vec3 p, vec3 n){
  vec3 c = vec3(0.); vec3 off = p - cameraPosition; if (dot(off, off) > 20000.) return c;
  for (int i = 0; i < ${NEAR}; i++) {
    if (nearAt[i].w <= 0.) continue;
    vec3 v = nearAt[i].xyz - p; float d = dot(v, v);
    c += FLAME * nearAt[i].w * (.10 + .90 * max(dot(n, v / sqrt(d + .0001)), 0.)) / (.35 + d);
  }
  return c;
}
/** 1 where the sun gets to. */
float sunny(vec3 p){
  if (sunIs.x < .001) return 0.;
  return smoothstep(-6., 5., p.y - texture2D(shadow, onMap(p)).r);
}
vec3 poolOn(vec3 p, float soft){ return textureLod(pools, onMap(p), soft).rgb; }
/** All the light that falls on something. open: how much of the sky it sees. */
vec3 lit(vec3 p, vec3 n, float open){
  vec3 c = mix(skyLow, skyUp, n.y * .5 + .5) * open;
  vec3 g = glowTo; g.y = .12;
  c += (glow * .035 + band * .10) * max(dot(n, normalize(g)) + .25, 0.) * open;
  if (sunIs.x > .001) c += sunIs * max(dot(n, sunTo), 0.) * sunny(p);
  return c + lampOn(p, n) + nearOn(p, n);
}`;

/** A material that knows the world. Everything is drawn twice: once for the eye and once for the mirror of the water. */
export function paint({ vertex, fragment, uniforms = {}, head = "", ...more }) {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { ...world, ...uniforms },
    vertexShader: `${GLSL}\nvarying vec3 at;\n${head}\n${vertex}`,
    fragmentShader: `${GLSL}\nvarying vec3 at;\n${head.replace(/attribute[^;]*;/g, "")}\n${fragment}`,
    ...more,
  });
}

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
export const FLAT = "void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }";
/** Draws a material over all of a target. */
export function pass(renderer, material, to) {
  quad.material = material;
  renderer.setRenderTarget(to);
  renderer.render(quad, flat);
}
export const target = (w, h, options) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, ...options });
