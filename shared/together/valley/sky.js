// The sky over the valley from dusk to noon, with the real stars and the real Milky Way.
import * as THREE from "three";
import { COUNT, DATA, DRIFT } from "../../../src/canoe/voyage/stars.js";
import { paint, world } from "./paint.js";
import { MILKY } from "./milkyway.js";

const RAD = Math.PI / 180;
// One row per hour: how the colours of the sky go. Between them it is mixed.
const HOURS = [
  { at: 20.4, iris: 1.0, zenith: [0.03, 0.075, 0.23], horizon: [0.16, 0.2, 0.32], glow: [1.9, 0.62, 0.16], band: [0.5, 0.26, 0.2], up: [0.07, 0.115, 0.25], low: [0.05, 0.05, 0.075], clouds: 0.8, starry: 0, haze: 3800, mist: 0.9 },
  { at: 21.2, iris: 1.15, zenith: [0.0085, 0.026, 0.108], horizon: [0.036, 0.066, 0.155], glow: [1.15, 0.235, 0.05], band: [0.19, 0.07, 0.075], up: [0.021, 0.041, 0.108], low: [0.014, 0.018, 0.034], clouds: 0.8, starry: 0.02, haze: 4600, mist: 1 },
  { at: 22.2, iris: 1.3, zenith: [0.0034, 0.0098, 0.036], horizon: [0.0125, 0.025, 0.052], glow: [0.09, 0.024, 0.012], band: [0.01, 0.007, 0.012], up: [0.0125, 0.0235, 0.055], low: [0.005, 0.0075, 0.014], clouds: 0.5, starry: 0.3, haze: 5200, mist: 0.9 },
  { at: 24, iris: 1.35, zenith: [0.0014, 0.0033, 0.0098], horizon: [0.0078, 0.017, 0.029], glow: [0, 0, 0], band: [0.002, 0.0036, 0.003], up: [0.0125, 0.0235, 0.046], low: [0.006, 0.0105, 0.0175], clouds: 0.15, starry: 1, haze: 4200, mist: 1.5 },
  { at: 27.4, iris: 1.35, zenith: [0.0014, 0.0033, 0.0098], horizon: [0.0078, 0.017, 0.029], glow: [0, 0, 0], band: [0.002, 0.0036, 0.003], up: [0.0125, 0.0235, 0.046], low: [0.006, 0.0105, 0.0175], clouds: 0.3, starry: 1, haze: 4200, mist: 1.5 },
  { at: 28.6, iris: 1.15, zenith: [0.012, 0.034, 0.105], horizon: [0.07, 0.095, 0.17], glow: [0.75, 0.25, 0.12], band: [0.2, 0.1, 0.12], up: [0.03, 0.052, 0.11], low: [0.022, 0.026, 0.042], clouds: 1, starry: 0.12, haze: 4200, mist: 1.4 },
  { at: 29.3, iris: 0.8, zenith: [0.045, 0.11, 0.29], horizon: [0.3, 0.26, 0.33], glow: [2.1, 0.72, 0.24], band: [0.6, 0.27, 0.22], up: [0.1, 0.14, 0.27], low: [0.085, 0.075, 0.1], clouds: 1, starry: 0, haze: 4600, mist: 1.8 },
  { at: 30.0, iris: 0.5, zenith: [0.085, 0.19, 0.46], horizon: [0.56, 0.47, 0.47], glow: [2.2, 0.98, 0.36], band: [0.5, 0.3, 0.2], up: [0.16, 0.21, 0.35], low: [0.14, 0.12, 0.12], clouds: 1, starry: 0, haze: 5200, mist: 1.6 },
  { at: 31.5, iris: 0.4, zenith: [0.11, 0.26, 0.6], horizon: [0.58, 0.66, 0.76], glow: [0.7, 0.45, 0.22], band: [0.16, 0.12, 0.08], up: [0.22, 0.3, 0.44], low: [0.17, 0.16, 0.14], clouds: 0.9, starry: 0, haze: 7000, mist: 0.7 },
  { at: 36, iris: 0.15, zenith: [0.095, 0.26, 0.66], horizon: [0.5, 0.68, 0.88], glow: [0, 0, 0], band: [0, 0, 0], up: [0.27, 0.38, 0.55], low: [0.18, 0.18, 0.15], clouds: 0.7, starry: 0, haze: 11000, mist: 0.12 },
];
const KEYS = { zenith: "zenith", horizon: "horizon", glow: "glow", band: "band", up: "skyUp", low: "skyLow" };
/** Where the red of the evening and the sun of the morning stand, in radians to the right of the middle. */
export const DUSK = 0.3;
export const DAWN = 0.075;

/** Puts sky, sun and air to an hour: 21.2 is the last dusk, 24 midnight, 29.3 just before the sun, 30 long light, 36 noon. */
export function setHour(hour, { dusk = DUSK, dawn = DAWN } = {}) {
  let i = HOURS.findIndex((one) => one.at > hour);
  if (i < 1) i = i === 0 ? 1 : HOURS.length - 1;
  const [a, b] = [HOURS[i - 1], HOURS[i]];
  const k = Math.min(1, Math.max(0, (hour - a.at) / (b.at - a.at)));
  // The dark falls by ratio, not by difference.
  const between = (x, y) => (x > 0.0005 && y > 0.0005 ? x * (y / x) ** k : x + (y - x) * k);
  for (const [from, to] of Object.entries(KEYS)) world[to].value.set(...a[from].map((x, n) => between(x, b[from][n])));
  world.iris.value = between(a.iris, b.iris);
  world.clouds.value = a.clouds + (b.clouds - a.clouds) * k;
  world.starry.value = a.starry + (b.starry - a.starry) * k;
  world.haze.value = 1 / (a.haze + (b.haze - a.haze) * k);
  world.mist.value = a.mist + (b.mist - a.mist) * k;
  // From just below the edge up to high noon. It walks to the right while it climbs.
  const climb = Math.max(0, hour - 29.0);
  const high = (hour < 29 ? -0.02 - (29 - hour) * 0.1 : -0.02 + 0.118 * climb ** 1.12) * 1.0;
  const way = (hour < 26 ? dusk : dawn) + climb * 0.1 + Math.max(0, climb - 1.6) * 0.3;
  const e = Math.min(high, 1.05);
  world.sunTo.value.set(Math.sin(way) * Math.cos(e), Math.sin(e), -Math.cos(way) * Math.cos(e));
  world.glowTo.value.set(Math.sin(way), 0, -Math.cos(way));
  const shine = Math.max(0, Math.min(1, (high + 0.01) / 0.05));
  const red = Math.max(0, Math.min(1, high / 0.42)) ** 0.62;
  world.sunIs.value.set(3.6 + 1.0 * red, 1.35 + 2.9 * red, 0.42 + 3.5 * red).multiplyScalar(shine);
}

// The stars as they stand today
const bytes = Uint8Array.from(atob(DATA), (one) => one.charCodeAt(0));
const places = new Int16Array(bytes.buffer, 0, COUNT * 3);
const today = new Float32Array(COUNT * 3);
const look = new Float32Array(COUNT * 4);
{
  const back = new THREE.Matrix3().set(...DRIFT.flat()).transpose();
  const v = new THREE.Vector3();
  const [c, white, blue, orange] = [new THREE.Color(), new THREE.Color(1, 1, 1), new THREE.Color(0.6, 0.76, 1), new THREE.Color(1, 0.6, 0.3)];
  for (let i = 0; i < COUNT; i++) {
    v.set(places[i * 3], places[i * 3 + 1], places[i * 3 + 2]).normalize().applyMatrix3(back).toArray(today, i * 3);
    const [magnitude, bv] = [bytes[COUNT * 6 + i] / 30 - 1.5, bytes[COUNT * 7 + i] / 100 - 0.4];
    if (bv < 0.3) c.copy(blue).lerp(white, Math.max(0, (bv + 0.3) / 0.6));
    else c.copy(white).lerp(orange, Math.min(1, (bv - 0.3) / 1.3));
    look.set([c.r, c.g, c.b, magnitude], i * 4);
  }
}

export const heaven = {
  /** From the sky to the valley. */
  turned: { value: new THREE.Matrix3() },
  milky: { value: null },
  /** How bright a star is drawn, and how large a point is. */
  shine: { value: 1 },
  point: { value: 1 },
  cloudGlow: { value: 0 },
};
/** The sky over 45 degrees north, looking to the south, at a sidereal time in hours. 17.8: the heart of the Milky Way stands in the south. */
export function turnSky(hours, latitude = 45, aside = 0) {
  const [s, c, t, u] = [Math.sin(latitude * RAD), Math.cos(latitude * RAD), Math.sin(hours * 15 * RAD), Math.cos(hours * 15 * RAD)];
  // x east, y up, z south; the valley looks along -z, so it is turned by half a circle.
  const m = new THREE.Matrix3().set(t, -u, 0, u * c, t * c, s, -u * s, -t * s, c);
  const [a, b] = [Math.cos(aside), Math.sin(aside)];
  heaven.turned.value.copy(new THREE.Matrix3().set(a, 0, -b, 0, 1, 0, b, 0, a).multiply(m));
}
turnSky(17.9);

export async function makeSky(renderer) {
  const picture = await createImageBitmap(new Blob([Uint8Array.from(atob(MILKY), (one) => one.charCodeAt(0))], { type: "image/webp" }), { imageOrientation: "flipY" });
  const milky = new THREE.Texture(picture);
  milky.flipY = false;
  milky.colorSpace = THREE.NoColorSpace;
  milky.wrapS = THREE.RepeatWrapping;
  milky.generateMipmaps = true;
  milky.minFilter = THREE.LinearMipmapLinearFilter;
  milky.anisotropy = renderer.capabilities.getMaxAnisotropy();
  milky.needsUpdate = true;
  heaven.milky.value = milky;

  const dome = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    paint({
      uniforms: heaven,
      depthTest: false,
      depthWrite: false,
      head: "uniform mat3 turned; uniform sampler2D milky; uniform float shine; uniform float cloudGlow;",
      vertex: `void main(){
        vec3 e = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0], (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.);
        at = transpose(mat3(viewMatrix)) * e; gl_Position = vec4(position.xy, 1., 1.); }`,
      fragment: `
      vec3 galaxy(vec3 d){
        vec3 e = d * turned; float ra = atan(e.y, e.x), de = asin(clamp(e.z, -1., 1.));
        vec2 uv = vec2(.5 - ra / (2. * PI), .5 + de / PI);
        // Finer than the picture is: the dust gets frayed edges.
        vec2 q = uv * vec2(2., 1.);
        vec2 fray = (texture2D(noise, q * 23.).rg - .5) * .0020 + (texture2D(noise, q * 61.).ba - .5) * .0014;
        vec3 c = textureGrad(milky, uv + fray * vec2(.5, 1.), vec2(.0004, 0.), vec2(0., .0004)).rgb;
        float l = dot(c, vec3(.33));
        c = pow(c, vec3(2.35)) * 1.05;
        // Where it is bright it is made of stars too small to be told apart: a glitter.
        vec2 g = q * 1500.; vec2 cell = floor(g); float pick = hash(cell); vec2 o = fract(g) - .5 - (vec2(hash(cell + 7.), hash(cell + 19.)) - .5) * .6;
        float dust = exp(-dot(o, o) * 26.) * smoothstep(.80, 1., pick + l * .12); c *= .84; c += (c + .01) * dust * 3.4 * smoothstep(.06, .5, l);
        l = dot(c, vec3(.33));
        // The eye sees it colder at the edges and warm in the heart.
        return max(mix(vec3(l), c, 1.02), 0.) * mix(vec3(.60, .82, 1.32), vec3(1.10, .97, .90), smoothstep(.01, .50, l));
      }
      void main(){
        vec3 d = normalize(at); vec3 c = air(d); float up = max(d.y, 0.);
        if (starry > .003) c += galaxy(d) * starry * shine * .30 * (1. - exp(-up * 9.));
        // Clouds on a ceiling: thin streaks, lit from below by what is left of the sun
        if (clouds > .01 && up > .004) {
          vec2 p = d.xz / (up + .085);
          vec2 q = vec2(p.x * .052 + time * .0004, p.y * .135) + (texture2D(noise, p * .035).rg - .5) * .16;
          float f = n2(q) * .58 + texture2D(noise, q * 2.7 + .3).g * .28 + texture2D(noise, q * 7.1).b * .14;
          float cover = smoothstep(.50, .82, f + (clouds - .8) * .12) * clouds * smoothstep(.004, .06, up) * smoothstep(1.4, .25, up);
          float to = pow(dot(normalize(d.xz + 1e-5), glowTo.xz) * .5 + .5, 5.);
          vec3 below = (glow * .85 + band * .6) * mix(.10, 1., to) * exp(-up * 3.4) + sunIs * .16 * pow(max(dot(d, sunTo), 0.), 3.) * exp(-up * 1.6);
          vec3 body = mix(horizon, zenith, .45) * .62 + skyUp * .22;
          c = mix(c, body + below * (.45 + 1.1 * smoothstep(.5, .75, f)), cover * .82);
        }
        // The sun itself
        float s = dot(d, sunTo);
        c += sunIs * smoothstep(.99994, .99998, s) * 14.;
        gl_FragColor = vec4(c, 1.); }`,
    }),
  );
  dome.frustumCulled = false;
  dome.renderOrder = -10;

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(today, 3));
  g.setAttribute("look", new THREE.BufferAttribute(look, 4));
  const stars = new THREE.Points(g, paint({
    uniforms: heaven,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    head: "attribute vec4 look; uniform mat3 turned; uniform float shine, point; varying vec4 hue; varying float big;",
    vertex: `void main(){ vec3 d = turned * position; at = d; float up = d.y;
      float flux = pow(10., -.4 * (look.w - 1.));
      float seen = (1. - exp(-max(up, 0.) * 11.)) * smoothstep(.0, .5, starry * (1. + flux * .6)) * starry;
      seen *= 1. + (.5 * exp(-max(up, 0.) * 6.) + .12) * sin(time * (5. + hash(position.xy) * 7.) + hash(position.yz) * 40.);
      big = clamp(1.5 + 2.7 * pow(flux, .42), 1.6, 9.);
      hue = vec4(look.rgb, clamp(flux * seen * shine * 26. / (big * big), 0., 9.));
      gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * d, 1.)).xyww; gl_Position.z = gl_Position.w * .999999;
      gl_PointSize = big * point * 1.5; if (up < .0 || starry < .004) gl_Position = vec4(9., 9., 9., 1.); }`,
    fragment: `void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard;
      float core = exp(-r * 8.), halo = exp(-r * 2.6) * .10 * smoothstep(3., 7., big);
      gl_FragColor = vec4(mix(hue.rgb, vec3(1.), core * .4) * (core + halo * (1. - r)) * hue.a, 1.); }`,
  }));
  stars.frustumCulled = false;
  stars.renderOrder = -9;
  return [dome, stars];
}
