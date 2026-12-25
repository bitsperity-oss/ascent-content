// The huts, what stands in front of them, and the ones who live there.
import * as THREE from "three";
import { GLSL, LANTERNS, world } from "./world.js";

/** Collects flat faces with a kind each: 0 wall, 1 roof, 2 window, 3 dark wood, 4 stone, 5 brass, 6 the light in a box. */
class Faces {
  position = [];
  kind = [];
  hinge = [];
  quad(a, b, c, d, kind, hinge = 0) {
    this.position.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (let i = 0; i < 6; i++) this.kind.push(kind), this.hinge.push(hinge);
  }
  triangle(a, b, c, kind, hinge = 0) {
    this.position.push(...a, ...b, ...c);
    for (let i = 0; i < 3; i++) this.kind.push(kind), this.hinge.push(hinge);
  }
  box([x0, y0, z0], [x1, y1, z1], kind, hinge = 0) {
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], kind, hinge);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], kind, hinge);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], kind, hinge);
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], kind, hinge);
    this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], kind, hinge);
    this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], kind, hinge);
  }
  geometry() {
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(this.position, 3));
    geometry.setAttribute("kind", new THREE.Float32BufferAttribute(this.kind, 1));
    geometry.setAttribute("hinge", new THREE.Float32BufferAttribute(this.hinge, 1));
    geometry.computeVertexNormals();
    return geometry;
  }
}

function hutFaces() {
  const f = new Faces();
  f.box([-4.3, -9, -3.4], [4.3, 0.7, 3.4], 4);
  f.box([-4, 0.7, -3.1], [4, 5.2, 3.1], 0);
  f.triangle([-4, 5.2, 3.1], [4, 5.2, 3.1], [0, 8.6, 3.1], 0);
  f.triangle([4, 5.2, -3.1], [-4, 5.2, -3.1], [0, 8.6, -3.1], 0);
  for (const s of [-1, 1]) {
    const up = 0.5;
    const line = (z) => [[s * 5, 4.45, z], [0, 8.95, z], [0, 8.95 + up, z], [s * 5, 4.45 + up * 0.8, z]];
    const [a, b] = [line(4.1), line(-4.1)];
    const facing = (p, q, r, t, kind) => (s > 0 ? f.quad(p, q, r, t, kind) : f.quad(t, r, q, p, kind));
    facing(a[3], b[3], b[2], a[2], 1);
    facing(b[0], a[0], a[1], b[1], 3);
    facing(a[0], a[3], a[2], a[1], 3);
    facing(b[3], b[0], b[1], b[2], 3);
    facing(a[0], b[0], b[3], a[3], 3);
  }
  f.box([1.9, 6, -1.8], [3.1, 10.2, -0.6], 4);
  // A door, two windows with crosses, a small one in the gable, one on each side.
  f.box([-0.75, 0.7, 3.05], [0.75, 3.7, 3.22], 3);
  const window = (x, y, w, h, z = 3.16) => {
    f.quad([x - w, y - h, z], [x + w, y - h, z], [x + w, y + h, z], [x - w, y + h, z], 2);
    f.box([x - w - 0.14, y - h - 0.14, z - 0.1], [x - w, y + h + 0.14, z + 0.1], 3);
    f.box([x + w, y - h - 0.14, z - 0.1], [x + w + 0.14, y + h + 0.14, z + 0.1], 3);
    f.box([x - w, y + h, z - 0.1], [x + w, y + h + 0.14, z + 0.1], 3);
    f.box([x - w - 0.1, y - h - 0.16, z - 0.1], [x + w + 0.1, y - h, z + 0.26], 3);
    f.box([x - 0.05, y - h, z - 0.05], [x + 0.05, y + h, z + 0.06], 3);
    f.box([x - w, y - 0.05, z - 0.05], [x + w, y + 0.05, z + 0.06], 3);
  };
  window(-2.35, 2.75, 0.78, 0.82);
  window(2.35, 2.75, 0.78, 0.82);
  window(0, 6.3, 0.5, 0.5);
  for (const s of [-1, 1]) {
    const x = s * 4.04;
    const q = [[x, 2, 0.8], [x, 2, -0.8], [x, 3.6, -0.8], [x, 3.6, 0.8]];
    f.quad(...(s > 0 ? q : q.reverse()), 2);
  }
  // Steps, a bench, stacked wood.
  f.box([-1.2, -9, 3.2], [1.2, 0.5, 4.6], 4);
  f.box([-3.8, 0.2, 3.3], [-1.7, 0.95, 4], 3);
  for (let i = 0; i < 3; i++) f.box([-4.9, 0.3 + i * 0.75, -2.6], [-4.05, 0.95 + i * 0.75, 1.6 - i * 0.4], 3);
  return f.geometry();
}

/** A chest with a lid that turns on its hinge. */
function chestFaces() {
  const f = new Faces();
  f.box([-1.15, 0, -0.75], [1.15, 1.02, 0.75], 3);
  for (const x of [-0.78, 0.62]) f.box([x, -0.02, -0.79], [x + 0.16, 1.05, 0.79], 5);
  f.quad([-1.05, 1.03, 0.65], [1.05, 1.03, 0.65], [1.05, 1.03, -0.65], [-1.05, 1.03, -0.65], 6);
  const n = 6;
  for (let i = 0; i < n; i++) {
    const at = (k, r = 0.78) => [Math.cos((k / n) * Math.PI) * r, 1.05 + Math.sin((k / n) * Math.PI) * r * 0.72];
    const [[z0, y0], [z1, y1]] = [at(i), at(i + 1)];
    f.quad([-1.18, y0, z0], [1.18, y0, z0], [1.18, y1, z1], [-1.18, y1, z1], 3, 1);
    f.triangle([1.18, 1.05, 0], [1.18, y1, z1], [1.18, y0, z0], 3, 1);
    f.triangle([-1.18, 1.05, 0], [-1.18, y0, z0], [-1.18, y1, z1], 3, 1);
    for (const x of [-0.78, 0.62]) {
      const [[a0, b0], [a1, b1]] = [at(i, 0.83), at(i + 1, 0.83)];
      f.quad([x, b0, a0], [x + 0.16, b0, a0], [x + 0.16, b1, a1], [x, b1, a1], 5, 1);
    }
  }
  return f.geometry();
}

const BODY = (own, extra) => `varying vec3 p, n, o; varying float k, on; flat varying float luck;
${GLSL}
void main(){
  vec3 N = normalize(n);
  vec4 a = texture2D(noise, vec2(o.x + o.z * 1.3, o.y) * .035 + luck), b = texture2D(noise, vec2(o.x - o.z, o.y * 7.) * .06 + luck * 3.);
  vec3 c = vec3(0.), col = vec3(.1); float wetness = .06;
  if (k < .5) {
    float board = abs(fract(o.x * .9 + o.z * .9) - .5);
    col = mix(vec3(.115,.085,.062), vec3(.24,.19,.145), b.r) * (.55 + .5 * a.g) * smoothstep(.0, .06, board);
  } else if (k < 1.5) {
    float row = abs(o.x) * 1.5;
    float gap = abs(fract(o.z * 1.15 + floor(row) * .5) - .5);
    float one = fract(sin(floor(row) * 7.1 + floor(o.z * 1.15 + floor(row) * .5) * 3.7) * 43.7);
    col = mix(vec3(.060,.062,.078), vec3(.135,.13,.15), a.r * .6 + one * .4) * (.45 + .55 * smoothstep(0., .22, fract(row))) * (.6 + .4 * smoothstep(.02, .08, gap));
    N = normalize(N + (vec3(a.g, a.b, a.r) - .5) * .35 + (one - .5) * .1); wetness = .55;
  } else if (k < 2.5) {
    float flame = .86 + .14 * sin(time * 7. + luck * 40.) * sin(time * 3.1 + luck * 9.);
    c = mix(vec3(1.2,.48,.13), vec3(2.0,1.02,.38), smoothstep(-.4, 1., a.r * 1.2 + (o.y - 2.6) * -.25)) * on * flame * (1.1 - .55 * close);
    col = vec3(.02,.022,.03); wetness = .8;
  } else if (k < 3.5) { col = mix(vec3(.050,.034,.024), vec3(.125,.083,.055), b.g); wetness = .12; }
  else if (k < 4.5) { col = mix(vec3(.07,.07,.08), vec3(.19,.185,.19), a.r * a.g * 2.); wetness = .16; }
  else if (k < 5.5) { col = vec3(.44,.29,.10); wetness = .6; }
  else if (k > 6.5 && k < 7.5) {
    // Boards in the rain. They show what stands behind them, upside down.
    float row = floor(o.x * 1.6), gap = abs(fract(o.x * 1.6) - .5), luck_ = fract(sin(row * 12.7) * 437.5);
    vec4 grain = texture2D(noise, vec2(o.x * .35 + luck_, o.z * .035 + luck_ * 3.));
    col = mix(vec3(.030,.021,.017), vec3(.105,.070,.048), grain.r * .7 + luck_ * .3) * smoothstep(.5, .455, gap);
    float pool = smoothstep(.42, .62, texture2D(noise, o.xz * .045 + .3).g + (grain.g - .5) * .2) * smoothstep(.5, .47, gap);
    vec2 beat = texture2D(noise, o.xz * .42 + vec2(floor(time * 11.) * .37, floor(time * 11.) * .61)).rg - .5;
    vec3 W = normalize(vec3((grain.b - .5) * .10 * (1. - pool) + beat.x * .07 * wet, 1., (grain.a - .5) * .16 * (1. - pool) + beat.y * .22 * wet));
    vec3 ray = normalize(p - eye), R = reflect(ray, W); R.y = abs(R.y);
    float fresnel = mix(.05, .10, pool) + .9 * pow(1. - clamp(dot(-ray, W), 0., 1.), 4.);
    vec3 seen = vec3(.020,.026,.055) + glow * .6;
    if (R.z < -.02) {
      vec2 h = (o + R * (3.2 - o.z) / R.z).xy;
      float wall = smoothstep(4.5, 3.4, abs(h.x)) * step(h.y, 8.6 - .85 * abs(h.x)) * step(0., h.y);
      vec2 a = abs(vec2(abs(h.x) - 2.35, h.y - 2.75)), b = abs(vec2(h.x, h.y - 6.3));
      float pane = max(smoothstep(1.0, .55, a.x) * smoothstep(1.25, .35, a.y) * smoothstep(-.02, .10, a.x), smoothstep(.65, .35, b.x) * smoothstep(.8, .2, b.y));
      seen = mix(seen, vec3(.10,.055,.030), wall) + vec3(1.7,.84,.29) * pane * on;
    }
    for (int i = 0; i < ${LANTERNS}; i++) {
      if (lanternAt[i].w < .01) continue;
      vec3 v = lanternAt[i].xyz - p; if (dot(v, v) > 2500.) continue;
      seen *= passes(p, p + R * 40., feet[i], head[i]) * .85 + .15;
      seen += lanternIs[i] * lanternAt[i].w * .10 * pow(max(dot(normalize(v), R), 0.), 420.);
    }
    c += seen * fresnel * mix(.55, 1., pool) * smoothstep(.5, .44, gap);
    N = normalize(vec3(0., 1., 0.) + (grain.rgb - .5) * .25); wetness = .25;
  } else if (k > 7.5 && k < 8.5) {
    // Crust, with flour on it.
    col = mix(vec3(.95,.50,.19), vec3(.42,.16,.055), smoothstep(.25, .75, b.r * .5 + a.b * .5));
    col = mix(col, vec3(.72,.62,.48), smoothstep(.55, .75, a.r) * max(N.y, 0.) * .7); wetness = .03;
  } else if (k > 8.5) { c = vec3(3.4,1.95,.80) * on * (.9 + .1 * sin(time * 9.)); col = vec3(0.); }
  ${extra}
  c += col * fallsOn(p, N, .1) * 1.5 + shines(p, N, 40.) * wetness * .28;
  c += col * lanterns(p, N, .08, k > 8.5 ? 1. : 0.) + glints(p, normalize(N + (vec3(b.r, b.b, a.g) - .5) * .5), 46.) * wetness * .55;
  if (k < 1.5 || (k > 2.5 && k < 6.5)) c += col * vec3(1.,.52,.19) * on * (1. - .90 * close) * max(.35 + .65 * dot(N, vec3(0., -.35, .9)), 0.) * exp(-length(o - vec3(0., 2.6, 5.4)) * .30) * ${own};
  gl_FragColor = vec4(c, 1.);
}`;

const instanced = (count, dynamic = true) => {
  const attribute = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4);
  return dynamic ? attribute.setUsage(THREE.DynamicDrawUsage) : attribute;
};

/** An open boat with a mast, and a lantern on it. */
function boatFaces() {
  const f = new Faces();
  const n = 8;
  const rib = (i) => {
    const x = (i / n) * 9 - 4.5, k = Math.abs(x) / 4.5;
    return { x: x * (1 + 0.04 * k), wide: 1.55 * (1 - k ** 2.6) + 0.03, top: 0.95 + 0.75 * k ** 2.4, low: -0.7 + 0.5 * k ** 3 };
  };
  for (let i = 0; i < n; i++) {
    const [a, b] = [rib(i), rib(i + 1)];
    for (const s of [1, -1]) {
      const [low, high] = [[[a.x, a.low, s * a.wide * 0.55], [b.x, b.low, s * b.wide * 0.55]], [[a.x, a.top, s * a.wide], [b.x, b.top, s * b.wide]]];
      const inner = [[a.x, a.top, s * a.wide * 0.86], [b.x, b.top, s * b.wide * 0.86]];
      const floor = [[a.x, 0.25, s * a.wide * 0.6], [b.x, 0.25, s * b.wide * 0.6]];
      const side = (p, q, r, t, kind) => (s > 0 ? f.quad(p, q, r, t, kind) : f.quad(t, r, q, p, kind));
      side(low[0], low[1], high[1], high[0], 0);
      side(high[0], high[1], inner[1], inner[0], 3);
      side(inner[0], inner[1], floor[1], floor[0], 3);
      side(floor[0], floor[1], [b.x, 0.25, 0], [a.x, 0.25, 0], 3);
    }
  }
  f.box([-1.6, 0.75, -1.1], [-1, 0.9, 1.1], 3);
  f.box([1.5, 0.75, -1.05], [2.1, 0.9, 1.05], 3);
  f.box([1.72, 0.3, -0.09], [1.9, 6.4, 0.09], 3);
  f.box([1.1, 5.6, -0.06], [1.75, 5.72, 0.06], 3);
  f.box([0.86, 4.75, -0.22], [1.3, 5.4, 0.22], 2);
  f.box([0.82, 5.4, -0.26], [1.34, 5.52, 0.26], 5);
  return f.geometry();
}

/** What lies in front of the two whom the film knows: wet boards, posts, and at the baker's a table with bread. All in the measure of a hut. */
function porchFaces(isBaker) {
  const f = new Faces();
  f.quad([-5.4, 0.30, 9.4], [5.4, 0.30, 9.4], [5.4, 0.30, 3.15], [-5.4, 0.30, 3.15], 7);
  f.box([-5.4, -4, 9.25], [5.4, 0.285, 9.42], 3);
  for (const x of [-5.4, 5.22]) f.box([x, -4, 3.2], [x + 0.18, 0.285, 9.4], 3);
  const s = isBaker ? 1 : -1;
  // A rail on the side where it goes down.
  for (const z of [3.6, 6.4, 9.2]) f.box([s * 5.2 - 0.12, 0.3, z - 0.12], [s * 5.2 + 0.12, 2.15, z + 0.12], 3);
  f.box([s * 5.2 - 0.09, 1.95, 3.5], [s * 5.2 + 0.09, 2.11, 9.3], 3);
  f.box([s * 5.2 - 0.05, 1.2, 3.5], [s * 5.2 + 0.05, 1.3, 9.3], 3);
  /** A loaf: a flat ball with three cuts in it. */
  const loaf = (x, y, z, long, wide, turn) => {
    const [n, m] = [26, 10];
    const at = (i, j) => {
      const a = (i / n) * Math.PI * 2, b = (j / m) * Math.PI * 0.5;
      const cut = Math.max(0, Math.cos(Math.cos(a) * Math.cos(b) * 7.5)) ** 8 * 0.10 * Math.sin(b);
      const [u, v] = [Math.cos(a) * Math.cos(b) * long, Math.sin(a) * Math.cos(b) * wide];
      return [x + u * Math.cos(turn) - v * Math.sin(turn), y + (Math.sin(b) * 0.92 - cut) * wide, z + u * Math.sin(turn) + v * Math.cos(turn)];
    };
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) f.quad(at(i + 1, j), at(i, j), at(i, j + 1), at(i + 1, j + 1), 8);
  };
  const basket = (x, y, z) => {
    for (let i = 0; i < 12; i++) {
      const at = (k, r) => [x + Math.cos((k / 12) * Math.PI * 2) * r * 1.25, z + Math.sin((k / 12) * Math.PI * 2) * r];
      const [[a, b], [c, d], [e, g], [h, l]] = [at(i, 0.42), at(i + 1, 0.42), at(i + 1, 0.55), at(i, 0.55)];
      f.quad([c, y, d], [a, y, b], [h, y + 0.5, l], [e, y + 0.5, g], 0);
      f.quad([a, y, b], [c, y, d], [e, y + 0.5, g], [h, y + 0.5, l], 0);
    }
  };
  /** A lantern: a light behind glass in a cage. */
  const lantern = (x, y, z, k = 1) => {
    f.box([x - 0.12 * k, y + 0.06 * k, z - 0.12 * k], [x + 0.12 * k, y + 0.46 * k, z + 0.12 * k], 9);
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) f.box([x + a * 0.17 * k - 0.02, y, z + b * 0.17 * k - 0.02], [x + a * 0.17 * k + 0.02, y + 0.54 * k, z + b * 0.17 * k + 0.02], 5);
    f.box([x - 0.2 * k, y, z - 0.2 * k], [x + 0.2 * k, y + 0.05 * k, z + 0.2 * k], 5);
    f.box([x - 0.21 * k, y + 0.52 * k, z - 0.21 * k], [x + 0.21 * k, y + 0.6 * k, z + 0.21 * k], 5);
    f.box([x - 0.09 * k, y + 0.6 * k, z - 0.09 * k], [x + 0.09 * k, y + 0.72 * k, z + 0.09 * k], 5);
  };
  if (isBaker) {
    f.box([-4.1, 1.42, 4.9], [-1.5, 1.56, 6.5], 3);
    for (const [x, z] of [[-4, 5], [-1.75, 5], [-4, 6.25], [-1.75, 6.25]]) f.box([x, 0.3, z], [x + 0.15, 1.42, z + 0.15], 3);
    loaf(-3.55, 1.56, 5.7, 0.52, 0.27, 0.35);
    loaf(-2.7, 1.56, 5.75, 0.50, 0.26, -0.25);
    loaf(-3.1, 1.56, 5.25, 0.55, 0.28, 0.1);
    loaf(-3.10, 1.79, 5.52, 0.48, 0.25, 0.6);
    lantern(-1.8, 1.56, 6.15, 1.1);
    basket(-4.35, 0.32, 7.5);
    loaf(-4.45, 0.66, 7.45, 0.42, 0.22, 0.9);
    loaf(-4.2, 0.68, 7.6, 0.42, 0.22, 0.2);
  } else {
    // The one in her hand.
    lantern(0.75, 1.54, 6.63, 0.95);
    // Hers is empty.
    basket(1.9, 0.32, 5.3);
    f.box([2.9, 0.3, 3.4], [4.0, 1.25, 4.3], 3);
  }
  return f.geometry();
}
const IS_BAKER = (home, i) => i === 1;
export const buildPorches = (homes) => [false, true].map((isBaker) => buildMany(homes.slice(0, 2), porchFaces(isBaker), (home, i) => IS_BAKER(home, i) === isBaker));

/** Steam over warm bread. { x, y, z } in the world, and how strong it is. */
export function buildSteam() {
  const uniforms = { ...world, at: { value: new THREE.Vector4() }, strong: { value: 0 } };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), new THREE.ShaderMaterial({
    uniforms, ...adds, depthWrite: false,
    vertexShader: "varying vec2 u; varying vec3 p; uniform vec4 at; void main(){ u = vec2(position.x + .5, position.y); vec4 o = viewMatrix * vec4(at.xyz, 1.); o.xy += position.xy * vec2(5.2, 8.5); p = at.xyz + vec3(position.x * 5.2, position.y * 8.5, 0.); gl_Position = projectionMatrix * o; }",
    fragmentShader: `varying vec2 u; varying vec3 p; uniform float strong; uniform sampler2D noise; uniform float time; uniform vec3 glow;
void main(){
  float bend = (texture2D(noise, vec2(.2, u.y * .10 - time * .035)).r - .5) * .55 * u.y;
  float x = (u.x - .5 + bend) / (.13 + .26 * u.y);
  vec2 q = vec2(x * .10, u.y * .17 - time * .055);
  float a = texture2D(noise, q + texture2D(noise, q * .7 + .4).rg * .10).r, b = texture2D(noise, q * 2.6 + .3).g;
  float wisp = smoothstep(.44, .78, a * .72 + b * .28) * exp(-x * x * 2.) * smoothstep(0., .10, u.y) * pow(max(1. - u.y, 0.), 1.4);
  gl_FragColor = vec4((mix(vec3(1., .66, .36), vec3(.42,.46,.66), smoothstep(.1, .8, u.y)) * .55 + glow) * wisp * strong, 0.);
}`,
  }));
  mesh.frustumCulled = false;
  return { mesh, set: ({ x, y, z }, strong) => (uniforms.at.value.set(x, y, z, 0), (uniforms.strong.value = strong), (mesh.visible = strong > 0.01)) };
}

export const buildHuts = (homes) => buildMany(homes, hutFaces(), ({ isBoat }) => !isBoat);
export const buildBoats = (homes) => buildMany(homes, boatFaces(), ({ isBoat }) => isBoat, "float a = sin(time * .8 + spot.x) * .05; q.xy = vec2(q.x * cos(a) - q.y * sin(a), q.x * sin(a) + q.y * cos(a)); q.y += sin(time * 1.1 + spot.z) * .16;");
function buildMany(homes, geometry, isOne, moves = "") {
  const count = homes.length;
  const [spot, look] = [instanced(count, false), instanced(count)];
  homes.forEach((home, i) => {
    spot.array.set([home.x, home.y, home.z, isOne(home, i) ? home.size : 0], i * 4);
    look.array.set([home.turn, home.luck, 1, 0.9 + home.luck * 0.25], i * 4);
  });
  geometry.setAttribute("spot", spot);
  geometry.setAttribute("look", look);
  geometry.instanceCount = count;
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    uniforms: { ...world },
    vertexShader: `attribute float kind; attribute vec4 spot, look; varying vec3 p, n, o; varying float k, on; flat varying float luck; uniform float time;
void main(){
  float c = cos(look.x), s = sin(look.x); mat2 m = mat2(c, -s, s, c);
  o = position; k = kind; luck = look.y; on = look.z; n = normal; vec3 q = position * vec3(1., look.w, 1.); ${moves}
  q.xz = m * q.xz; n.xz = m * n.xz; p = q * spot.w + spot.xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,
    fragmentShader: BODY("3.4", ""),
  }));
  mesh.frustumCulled = false;
  return { mesh, light: (i, on) => ((look.array[i * 4 + 2] = on), (look.needsUpdate = true)) };
}

/** The boxes: { x, y, z, size, turn, open 0..1, shown 0..1, lit }. */
export function buildChests(most) {
  const geometry = chestFaces();
  const [spot, look] = [instanced(most), instanced(most)];
  geometry.setAttribute("spot", spot);
  geometry.setAttribute("look", look);
  geometry.instanceCount = 0;
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    uniforms: { ...world },
    side: THREE.DoubleSide,
    vertexShader: `attribute float kind, hinge; attribute vec4 spot, look; varying vec3 p, n, o; varying float k, on; flat varying float luck;
void main(){
  o = position; k = kind; luck = fract(spot.x * .37); on = look.w; n = normal; vec3 q = position;
  if (hinge > .5) {
    float a = look.y * 1.95, c = cos(a), s = sin(a); vec2 h = vec2(1.05, -.75), r = q.yz - h;
    q.yz = vec2(c * r.x + s * r.y, -s * r.x + c * r.y) + h; n.yz = vec2(c * n.y + s * n.z, -s * n.y + c * n.z);
  }
  float c = cos(look.x), s = sin(look.x); mat2 m = mat2(c, -s, s, c);
  q.xz = m * q.xz; n.xz = m * n.xz; p = q * spot.w * look.z + spot.xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,
    fragmentShader: BODY("0.", "if (k > 5.5) c = vec3(3.4, 2., .8) * on; else c += col * vec3(1.,.72,.42) * on * .9 * smoothstep(1.7, .9, o.y);"),
  }));
  mesh.frustumCulled = false;
  return {
    mesh,
    show(chests) {
      chests.forEach((one, i) => {
        spot.array.set([one.x, one.y, one.z, one.size], i * 4);
        look.array.set([one.turn ?? 0, one.open, one.shown, one.lit], i * 4);
      });
      geometry.instanceCount = chests.length;
      spot.needsUpdate = look.needsUpdate = true;
    },
  };
}

/** Light is added, and it covers nothing. */
const adds = { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor };
const disc = () => {
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.instanceCount = 0;
  return geometry;
};

/** Light that hangs in the wet air around windows, boxes and lanterns: soft discs that always face the eye. */
export function buildHalos(most) {
  const geometry = disc();
  const [spot, tint] = [instanced(most), instanced(most)];
  geometry.setAttribute("spot", spot);
  geometry.setAttribute("tint", tint);
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    ...adds, depthWrite: false,
    vertexShader: `attribute vec4 spot, tint; varying vec2 u; varying vec3 c;
void main(){ u = position.xy; c = tint.rgb; vec4 q = viewMatrix * vec4(spot.xyz, 1.); q.xy += position.xy * spot.w; q.z += spot.w * 1.; gl_Position = projectionMatrix * q; if (tint.r + tint.b < .002) gl_Position = vec4(2.); }`,
    fragmentShader: "varying vec2 u; varying vec3 c; void main(){ float r = length(u); if (r > 1.) discard; float g = pow(1. - r, 2.6) + .5 * exp(-r * r * 90.); gl_FragColor = vec4(c * g, 0.); }",
  }));
  mesh.frustumCulled = false;
  let count = 0;
  return {
    mesh,
    begin: () => (count = 0),
    put(x, y, z, size, r, g, b) {
      if (count >= most) return;
      spot.array.set([x, y, z, size], count * 4);
      tint.array.set([r, g, b, 0], count * 4);
      count++;
    },
    end() {
      geometry.instanceCount = count;
      spot.needsUpdate = tint.needsUpdate = true;
    },
  };
}

/**
 * The lock over a box is a ring with 32 teeth, one for every byte of the SHA-256 the box is locked with. What somebody tries comes as a second ring
 * from outside, with the teeth of ITS SHA-256. Only the right one closes the gaps.
 * { x, y, z, size, shown, near: 0 far 1 in, open 0..1, shake }
 */
export function buildLocks(most) {
  const geometry = disc();
  const [spot, look] = [instanced(most), instanced(most)];
  geometry.setAttribute("spot", spot);
  geometry.setAttribute("look", look);
  const uniforms = { ...world, lock: { value: new Float32Array(32) }, tried: { value: new Float32Array(32) }, clock: { value: 0 }, caught: { value: -1 }, heat: { value: 0 }, click: { value: 0 } };
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    uniforms, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, depthWrite: false, depthTest: false,
    vertexShader: `attribute vec4 spot, look; varying vec2 u; varying vec4 l; varying vec3 middle;
void main(){ u = position.xy * 1.7; l = look; middle = spot.xyz; vec4 q = viewMatrix * vec4(spot.xyz, 1.); q.xy += position.xy * spot.w * 1.7; gl_Position = projectionMatrix * q; if (look.x < .004) gl_Position = vec4(2.); }`,
    fragmentShader: `varying vec2 u; varying vec4 l; varying vec3 middle; uniform float lock[32], tried[32], clock, caught, heat, click; ${GLSL}
const float TAU = 6.2831853;
/** How deep a place lies inside the metal, and in x and y which way its nearest edge looks. which: 0 the lock, 1 what is tried. */
float metal(vec2 v, float which, out vec2 out_, out float tooth){
  float r = length(v), open = l.z, q = r / (1. + open * .45);
  float shake = l.w * .010 * sin(clock * 60.);
  float turn = which < .5 ? shake + click / 32. : -shake * .5 + click / 32. + (1. - smoothstep(0., .62, l.y)) * .16;
  float f = fract(atan(v.x, v.y) / TAU + .5 + turn) * 32.; int i = int(f); tooth = floor(f);
  float off = which < .5 ? 0. : (1. - l.y) * .40;
  float low = which < .5 ? .54 : .672 + .18 * tried[i] + off, high = which < .5 ? .66 + .18 * lock[i] : 1.02 + off;
  vec2 way = v / max(r, .001), side = vec2(way.y, -way.x);
  float body = which < .5 ? .60 - q : q - (.93 + off); // the closed band that carries the teeth
  float s = (.5 - abs(fract(f) - .5)) * q * TAU / 32. - .006;
  s = max(s, body);
  float a = q - low, b = high - q, d = min(min(a, b), s);
  out_ = d == s ? side * sign(fract(f) - .5) * step(body, s - 1e-5) : d == a ? -way : way;
  return d;
}
/** What wet metal sees of a stormy night: a bright strip of sky, the dark sea, a warm window. */
vec3 storm(vec3 n, vec3 tint, float rough){
  float strip = exp(-pow((n.y - .42 + n.x * .25) * (4.5 - rough * 2.), 2.)), low = exp(-pow((n.y + .55 - n.x * .3) * 4., 2.));
  return tint * (vec3(.05,.055,.095) + vec3(.62,.58,1.05) * strip * 1.25 + vec3(1.05,.50,.17) * low * .75 + glow * 3. * max(n.y, 0.));
}
void main(){
  float r = length(u), w = fwidth(r) * 1.1, near = smoothstep(.030, .010, w);
  vec4 c = vec4(0.);
  // A shadow on what lies behind.
  c.a = near * .62 * smoothstep(.95, .62, r) * smoothstep(.30, .56, r) * l.x;
  vec2 lean = vec2(.20 + .05 * sin(clock * .5), -.34) * .055;
  for (int which = 1; which >= 0; which--) {
    float there = which == 0 ? 1. : smoothstep(0., .2, l.y);
    if (there < .01) continue;
    vec3 brass = vec3(1., .70, .34), steel = vec3(.70, .66, 1.);
    vec3 tint = which == 0 ? steel : brass;
    vec2 e; float tooth, d = metal(u, float(which), e, tooth), solid = smoothstep(-w, w, d);
    float isHot = which == 1 && abs(tooth - caught) < .5 ? heat : 0.;
    if (near > .02) {
      // Its side, going back into the picture.
      for (int k = 16; k >= 1; k--) {
        vec2 e2; float t2, d2 = metal(u - lean * float(k) * .375, float(which), e2, t2), s2 = smoothstep(-w, w, d2) * near * there;
        vec3 wall = storm(normalize(vec3(e2, .25)), tint, .9) * (.62 - .026 * float(k));
        c = mix(c, vec4(wall, 1.), s2);
      }
    }
    float bevel = clamp(d / .017, 0., 1.);
    vec2 way = u / max(r, .001);
    float brushed = texture2D(noise, vec2(r * 2.3, atan(u.x, u.y) * .06 + float(which) * .3)).r - .5, pit = texture2D(noise, u * .9 + tooth * .13).g - .5;
    vec3 n = normalize(vec3(e * (1. - bevel) * 1.5 + way * brushed * .55 + pit * .16, 1.));
    n.xy += lean * 3. + .10 * vec2(sin(clock * .37), cos(clock * .29));
    vec3 face = storm(normalize(n), tint, .3) * (.85 + brushed * .7);
    // A groove on every tooth.
    float g = abs(d - .034); face *= .62 + .38 * smoothstep(.0, .006, g);
    face += tint * smoothstep(.004, .0, abs(d - .006)) * .55;
    vec3 far = (which == 0 ? vec3(.62,.55,1.) : vec3(1.,.72,.32)) * .95;
    vec3 lit = mix(far, face * 1.25, near) + vec3(1., .80, .5) * l.z * mix(2.2, .8, near);
    lit += vec3(1.6,.50,.12) * isHot * (1.2 + 2.5 * smoothstep(.05, .0, d));
    float a = solid * there;
    c = vec4(mix(c.rgb, lit, a), mix(c.a, 1., a * mix(.0, 1., near)));
    // The tooth that will not go in.
    if (which == 1 && caught >= 0. && heat > .01) {
      float at = ((caught + .5) / 32. - .5) * TAU; vec2 point = vec2(sin(at), cos(at)) * (.66 + .18 * lock[int(caught)]);
      vec2 x = u - point; float far_ = length(x), ray = pow(abs(cos(atan(x.x, x.y) * 4. + caught)), 24.);
      c.rgb += vec3(1.8,.72,.20) * heat * (exp(-far_ * 26.) * 1.6 + ray * exp(-far_ * 13.) * .8);
    }
  }
  // The seam lights up when every tooth has found its gap.
  c.rgb += vec3(1.,.86,.60) * smoothstep(.93, 1., l.y) * near * exp(-pow((r - .76) * 9., 2.)) * (.10 + .9 * sin(min(click, 1.) * 3.1416));
  c.rgb += vec3(.4, .34, .9) * exp(-abs(r - .8) * 7.) * .08 * (1. - near);
  gl_FragColor = c * l.x * (1. - l.z * l.z);
}`,
  }));
  mesh.frustumCulled = false;
  return {
    mesh, uniforms,
    set({ lock, tried }) {
      if (lock) uniforms.lock.value = Float32Array.from(lock, (byte) => byte / 255);
      if (tried) uniforms.tried.value = Float32Array.from(tried, (byte) => byte / 255);
    },
    /** How far the tried ring goes in, 1 is all the way, and the tooth that stops it: the first long tooth that meets no gap. */
    stops() {
      let most = 0, tooth = -1;
      uniforms.lock.value.forEach((byte, i) => {
        const over = byte - uniforms.tried.value[i];
        if (over > most) [most, tooth] = [over, i];
      });
      const off = 0.18 * most - 0.012;
      return off > 0 ? { near: 1 - off / 0.4, tooth } : { near: 1, tooth: -1 };
    },
    show(locks) {
      locks.forEach((one, i) => {
        spot.array.set([one.x, one.y, one.z, one.size], i * 4);
        look.array.set([one.shown, one.near, one.open, one.shake], i * 4);
      });
      geometry.instanceCount = locks.length;
      spot.needsUpdate = look.needsUpdate = true;
    },
  };
}

/** Everybody else: one small figure before every hut. It hops when something good has come. */
export function buildFolk(homes) {
  const parts = [
    new THREE.LatheGeometry([[0.02, 0], [0.6, 0], [0.62, 0.15], [0.5, 0.9], [0.42, 1.5], [0.38, 1.95], [0.28, 2.26], [0, 2.42]].map(([x, y]) => new THREE.Vector2(x, y)), 12),
    new THREE.SphereGeometry(0.34, 12, 9).translate(0, 2.72, 0.04),
    new THREE.SphereGeometry(0.39, 12, 8, 0, Math.PI * 2, 0, 1.5).rotateX(-0.35).translate(0, 2.78, -0.02),
  ].map((part) => part.toNonIndexed());
  const geometry = new THREE.InstancedBufferGeometry();
  for (const [name, size] of [["position", 3], ["normal", 3]]) geometry.setAttribute(name, new THREE.Float32BufferAttribute(parts.flatMap((part) => [...part.attributes[name].array]), size));
  geometry.setAttribute("kind", new THREE.Float32BufferAttribute(parts.flatMap((part, i) => Array(part.attributes.position.count).fill(i)), 1));
  const [spot, look] = [instanced(homes.length), instanced(homes.length)];
  homes.forEach(({ x, y, z, size, luck, isEmpty, isBoat }, i) => {
    if (isBoat) return spot.array.set([x - 0.5, y + 0.5, z + 0.2, size * 0.78], i * 4), look.array.set([luck, 0, 1, 0], i * 4);
    spot.array.set([x - (1.1 + luck * 1.2) * size, y + 0.3 * size, z + 5.1 * size, isEmpty ? 0 : size * (0.72 + luck * 0.22)], i * 4);
    look.array.set([luck, 0, 1, 0], i * 4);
  });
  geometry.setAttribute("spot", spot);
  geometry.setAttribute("look", look);
  geometry.instanceCount = homes.length;
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    uniforms: { ...world },
    side: THREE.DoubleSide,
    vertexShader: `attribute float kind; attribute vec4 spot, look; varying vec3 p, n, o; varying vec4 l; varying float k; uniform float time;
void main(){ o = position; k = kind; l = look; n = normal; vec3 q = position; q.x += q.y * .03 * sin(time * .8 + look.x * 50.); q.y += look.y; p = q * spot.w + spot.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: `varying vec3 p, n, o; varying vec4 l; varying float k; ${GLSL}
void main(){
  vec3 N = normalize(n), to = normalize(eye - p); if (dot(N, to) < 0.) N = -N;
  vec3 h = fract(l.x * vec3(7.3, 13.7, 29.1));
  vec3 col = k < .5 ? mix(vec3(.10,.07,.07), vec3(.34,.24,.20), h) : k < 1.5 ? mix(vec3(.52,.36,.28), vec3(.24,.14,.10), h.x) : mix(vec3(.07,.06,.06), vec3(.36,.33,.30), h.y);
  vec3 c = col * fallsOn(p, N, .3) * 1.5 + pow(1. - clamp(dot(N, to), 0., 1.), 3.) * fallsOn(p, normalize(N + vec3(0., .6, -.4)), .5) * .22;
  c += col * vec3(1.,.55,.21) * l.z * (.30 + .70 * max(dot(N, normalize(vec3(.55, .35, .75))), 0.)) * .55;
  gl_FragColor = vec4(c, 1.);
}`,
  }));
  mesh.frustumCulled = false;
  return {
    mesh,
    set(i, hop, light) {
      look.array[i * 4 + 1] = hop;
      look.array[i * 4 + 2] = light;
      look.needsUpdate = true;
    },
  };
}

/** Small figures out of turned shapes: a round body in a coat, a head, a hat or a shawl, two arms. */
export function buildPeople(list) {
  const group = new THREE.Group();
  const material = (color) => new THREE.ShaderMaterial({
    uniforms: { ...world, color: { value: new THREE.Color(...color) }, warm: { value: new THREE.Vector4() } },
    side: THREE.DoubleSide,
    vertexShader: "varying vec3 p, n, o; void main(){ o = position; vec4 q = modelMatrix * vec4(position, 1.); p = q.xyz; n = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * q; }",
    fragmentShader: `varying vec3 p, n, o; uniform vec3 color; uniform vec4 warm; ${GLSL}
void main(){
  vec3 N = normalize(n), to = normalize(eye - p); if (dot(N, to) < 0.) N = -N;
  float cloth = .75 + .5 * texture2D(noise, vec2(o.x + o.z, o.y * .3) * .9).r;
  vec3 v = warm.xyz - p; float d2 = dot(v, v);
  vec3 c = color * cloth * fallsOn(p, N, .3) * 1.5 + shines(p, N, 18.) * .05;
  c += color * cloth * vec3(1.,.56,.22) * warm.w * max(dot(N, v / sqrt(d2)) * .8 + .2, 0.) * 14. / (d2 + 5.);
  c += color * cloth * lanterns(p, N, .25, 1.) + glints(p, N, 22.) * .06;
  // The window behind draws a line of light around them.
  c += vec3(1., .55, .2) * pow(1. - clamp(dot(N, to), 0., 1.), 2.6) * smoothstep(.1, -.7, N.z) * .22 * close;
  // The edge of a wet coat catches what light there is.
  c += pow(1. - clamp(dot(N, to), 0., 1.), 3.) * fallsOn(p, normalize(N + vec3(0., .6, -.4)), .5) * .22;
  gl_FragColor = vec4(c, 1.);
}`,
  });
  const lathe = (points, n = 20) => new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), n);
  const people = list.map((one) => {
    const body = new THREE.Group();
    const add = (geometry, color, at = [0, 0, 0], turn = [0, 0, 0], to = body) => {
      const mesh = new THREE.Mesh(geometry, material(color));
      mesh.position.set(...at);
      mesh.rotation.set(...turn);
      mesh.frustumCulled = false;
      to.add(mesh);
      return mesh;
    };
    const { coat, second, skin, round = 1 } = one;
    add(lathe([[0.02, 0], [0.62 * round, 0], [0.64 * round, 0.15], [0.52 * round, 0.9], [0.43 * round, 1.55], [0.4 * round, 1.95], [0.3, 2.28], [0.15, 2.42], [0, 2.44]]), coat);
    const head = new THREE.Group();
    head.position.set(0, 2.72, 0.04);
    body.add(head);
    add(new THREE.SphereGeometry(0.33, 18, 14), skin, [0, 0, 0], [0, 0, 0], head);
    if (one.hat === "shawl") {
      add(new THREE.SphereGeometry(0.4, 18, 14, 0, Math.PI * 2, 0, 1.75), second, [0, 0.03, -0.07], [-0.5, 0, 0], head);
      add(lathe([[0.6 * round, -0.62], [0.5 * round, -0.2], [0.22, 0.06]]), second, [0, 2.38, 0]);
    } else if (one.hat === "baker") {
      add(new THREE.CylinderGeometry(0.31, 0.29, 0.26, 16), second, [0, 0.36, -0.02], [-0.12, 0, 0], head);
      add(new THREE.SphereGeometry(0.41, 16, 12).scale(1, 0.62, 1), second, [0, 0.58, -0.05], [0, 0, 0], head);
      add(new THREE.LatheGeometry([[0.74, 0.14], [0.65, 0.9], [0.535, 1.55], [0.50, 1.9]].map(([x, y]) => new THREE.Vector2(x, y)), 14, -0.85, 1.7), second);
    } else if (one.hat === "brim") {
      add(lathe([[0.62, -0.05], [0.36, 0.05], [0.33, 0.26], [0.24, 0.4], [0, 0.42]]), second, [0, 0.12, 0], [-0.1, 0, 0.05], head);
    } else add(lathe([[0.36, -0.08], [0.37, 0.1], [0.28, 0.33], [0.1, 0.44], [0, 0.45]]), second, [0, 0.03, -0.03], [-0.15, 0, 0], head);
    const arms = [-1, 1].map((side) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.36, 2.05, 0);
      body.add(shoulder);
      add(new THREE.CapsuleGeometry(0.135, 0.82, 4, 10), coat, [0, -0.45, 0], [0, 0, 0], shoulder);
      add(new THREE.SphereGeometry(0.13, 10, 8), skin, [0, -0.98, 0], [0, 0, 0], shoulder);
      shoulder.rotation.set(-0.25, 0, side * 0.2);
      return shoulder;
    });
    body.scale.setScalar(one.size);
    body.position.set(one.x, one.y, one.z);
    body.rotation.y = one.turn ?? 0;
    group.add(body);
    return {
      ...one, body, head, arms,
      /** The warm light that falls on this one: a place in the world and how strong. */
      lit(x, y, z, strong) {
        body.traverse((part) => part.isMesh && part.material.uniforms.warm.value.set(x, y, z, strong));
      },
    };
  });
  return { group, people };
}
