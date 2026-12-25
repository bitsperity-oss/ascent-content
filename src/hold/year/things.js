// What people build and carry: stones and timber that come one after the other, petals and flakes in the air, and drops of water.
import { snowAt } from "./hand.js";
import { clear, GLSL, scene, screen, solid, THREE, world } from "./stage.js";

const box = new THREE.BoxGeometry(1, 1, 1);
/** Blocks that are there between two moments. kind: 0 stone, 1 wood, 2 striped cloth, 3 dark. */
export function blocks(list, built) {
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setIndex(box.index);
  geometry.setAttribute("position", box.attributes.position);
  geometry.setAttribute("facing", box.attributes.normal);
  const [at, size, turn, when] = [[], [], [], []];
  const q = new THREE.Quaternion();
  for (const one of list) {
    at.push(...one.at, one.kind ?? 0);
    size.push(...one.size, Math.random());
    (one.turn ?? q).toArray(turn, turn.length);
    when.push(one.from ?? -1, one.to ?? 99);
  }
  geometry.setAttribute("i_at", new THREE.InstancedBufferAttribute(new Float32Array(at), 4));
  geometry.setAttribute("i_size", new THREE.InstancedBufferAttribute(new Float32Array(size), 4));
  geometry.setAttribute("i_turn", new THREE.InstancedBufferAttribute(new Float32Array(turn), 4));
  geometry.setAttribute("i_when", new THREE.InstancedBufferAttribute(new Float32Array(when), 2));
  const mesh = new THREE.Mesh(geometry, solid(
    `attribute vec3 facing; attribute vec4 i_at, i_size, i_turn; attribute vec2 i_when; uniform float built, pace; varying vec3 p, n, own; varying vec4 what;
vec3 spin(vec3 v, vec4 q){ return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void main(){
  float come = clamp((built - i_when.x) * pace, 0., 1.), go = clamp((built - i_when.y) * 9., 0., 1.);
  float e = 1. - pow(1. - come, 3.), is = step(.001, come) * (1. - go);
  own = position; what = vec4(i_size.xyz, i_at.w + i_size.w * .5);
  p = spin(position * i_size.xyz * mix(.4, 1., e) * is, i_turn) + i_at.xyz + vec3(0., (1. - e) * 1.6 - go * .6, 0.);
  n = spin(facing, i_turn); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,
    `varying vec3 p, n, own; varying vec4 what;
void main(){
  float kind = floor(what.w + .01), r = fract(what.w + .01) * 2.;
  vec3 m = normalize(n), q = (.5 - abs(own)) * what.xyz;
  // Worn edges.
  vec3 a = abs(own); float near = a.x > .499 ? min(q.y, q.z) : a.y > .499 ? min(q.x, q.z) : min(q.x, q.y);
  float edge = smoothstep(.045, .0, near);
  float far = length(p - eye);
  vec2 u = a.x > .499 ? p.zy : a.y > .499 ? p.xz : p.xy;
  float g = texture2D(noise, u * .33 + r).a * .55 + texture2D(noise, u * 1.3 + r * 3.).b * .45;
  vec3 col = mix(vec3(.62, .54, .43), vec3(.90, .82, .69), g * .7 + r * .3) * (1. - .36 * edge);
  if (kind > .5) col = mix(vec3(.17, .105, .06), vec3(.36, .25, .15), g * .6 + r * .4) * (1. - .3 * edge);
  if (kind > 1.5) col = mix(vec3(.93, .92, .88), vec3(.035, .045, .055), smoothstep(-.02, .02, sin(own.x * 31.4)));
  if (kind > 2.5) col = vec3(.03, .035, .04);
  m = normalize(m + (g - .5) * .35 * vec3(.5, 1., .5));
  vec3 snowy = vec3(.93, .95, .98);
  col = mix(col, snowy, smoothstep(.75, .95, n.y) * smoothstep(.30, .55, land.x + (g - .5) * .3) * step(kind, 2.5) * .92);
  float s = sunAt(p, normalize(n)), c = max(dot(m, sun), 0.);
  vec3 c_ = col * (sunIs * s * c * 1.15 + skyOn(m) * mix(.72, 1., smoothstep(-1., .8, p.y)));
  c_ += col * skyOn(vec3(0., -1., 0.)) * .22 * max(-m.y, 0.);
  gl_FragColor = vec4(mist(c_, p), 1.);
}`,
    { built, pace: works.pace },
  ));
  mesh.frustumCulled = false;
  scene.add(mesh);
  return mesh;
}

export const works = { bridge: { value: 1.4 }, pace: { value: 14 }, market: { value: 0 } };
export const ARCHES = 6;
const A = new THREE.Vector3(-11.8, 0, -10.4);
const B = new THREE.Vector3(13.5, 0, -30.5);
const way = B.clone().sub(A);
const SPAN = way.length() / ARCHES;
way.normalize();
const yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(-way.z, way.x));
const across = new THREE.Vector3(-way.z, 0, way.x);
const BASE = -0.35;
const HOLE = (SPAN - 1.1) / 2;
export const DECK = BASE + HOLE + 0.62;
/** A place on the bridge: how far along from 0 to 1, how far to the side. */
export const onBridge = (t, side = 0) => A.clone().addScaledVector(way, t * SPAN * ARCHES).addScaledVector(across, side).setY(DECK + 0.1);
export const bridgeYaw = Math.atan2(way.x, way.z);

export function buildBridge() {
  const list = [];
  const put = (s, y, side, size, from, { roll = 0, kind = 0, to } = {}) => {
    const at = A.clone().addScaledVector(way, s).addScaledVector(across, side);
    const turn = yaw.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), roll));
    list.push({ at: [at.x, y, at.z], size, turn, from, to, kind });
  };
  const RING = 17;
  for (let i = 0; i <= ARCHES; i++) for (let k = 0; k < 4; k++) put(i * SPAN, BASE - 1.25 + k * 0.36, 0, [1.18 - k * 0.03, 0.35, 1.66 - k * 0.04], Math.max(0, i - 0.78 + k * 0.05));
  for (let i = 0; i < ARCHES; i++) {
    const middle = (i + 0.5) * SPAN;
    const r = HOLE + 0.22;
    for (let k = 0; k < RING; k++) {
      const t = ((k + 0.5) / RING) * Math.PI;
      const fromEdge = Math.min(k, RING - 1 - k) / ((RING - 1) / 2);
      const isKey = k === (RING - 1) / 2;
      put(middle - Math.cos(t) * r, BASE + Math.sin(t) * r, 0, [((Math.PI * r) / RING) * 1.02, 0.44, 1.4], i + 0.28 + (isKey ? 0.33 : fromEdge * 0.28), { roll: Math.PI / 2 - t });
    }
    for (let row = 0; row < 7; row++) {
      const course = (DECK - 0.085 - BASE - 0.14) / 7;
      const y = BASE + 0.14 + (row + 0.5) * course;
      const half = SPAN / 2;
      const open = Math.sqrt(Math.max(0, (HOLE + 0.4) ** 2 - (y - BASE) ** 2));
      for (const s of [-1, 1]) {
        const long = half - open;
        if (long < 0.16) continue;
        const pieces = Math.max(1, Math.round(long / 0.62));
        for (let k = 0; k < pieces; k++) put(middle + s * (open + ((k + 0.5) * long) / pieces), y, 0, [long / pieces - 0.02, course - 0.015, 1.28], i + 0.64 + row * 0.03 + k * 0.01);
      }
    }
    for (let k = 0; k < 8; k++) {
      const s = i * SPAN + ((k + 0.5) / 8) * SPAN;
      put(s, DECK - 0.03, 0, [SPAN / 8 - 0.02, 0.23, 1.6], i + 0.86 + k * 0.008);
      for (const side of [-0.72, 0.72]) put(s, DECK + 0.22, side, [SPAN / 8 - 0.03, 0.27, 0.15], i + 0.92 + k * 0.008);
    }
    // The timber that carries the arch until its last stone sits.
    const wood = { kind: 1, to: i + 0.72 };
    for (const side of [-0.62, 0.62]) {
      for (let k = 1; k < 8; k++) {
        const x = -HOLE + (k / 8) * HOLE * 2;
        const top = Math.sqrt(Math.max(0.05, (HOLE - 0.08) ** 2 - x * x));
        put(middle + x, BASE - 1.1 + (top + 1.1) / 2, side, [0.075, top + 1.1, 0.075], i + 0.05 + k * 0.02, wood);
      }
      for (const y of [0.35, 1.05]) put(middle, BASE + y, side * 1.06, [Math.sqrt(Math.max(0, HOLE ** 2 - y * y)) * 2, 0.09, 0.05], i + 0.2, wood);
      for (let k = 0; k < 10; k++) {
        const t = ((k + 0.5) / 10) * Math.PI;
        put(middle - Math.cos(t) * (HOLE - 0.05), BASE + Math.sin(t) * (HOLE - 0.05), side, [((Math.PI * HOLE) / 10) * 1.02, 0.09, 0.09], i + 0.22, { ...wood, roll: Math.PI / 2 - t });
      }
      for (const s of [-1, 1]) put(middle + s * HOLE * 0.45, BASE + 0.15, side * 1.1, [2.2, 0.06, 0.05], i + 0.24, { ...wood, roll: s * 0.75 });
    }
  }
  return blocks(list, works.bridge);
}

/** Five stalls with striped cloth, a bench, and the block the ice is cut on. */
export const STALLS = [[-6.4, -8.6, 0.5], [-3.0, -10.4, 0.15], [1.2, -10.9, -0.1], [6.4, -9.4, -0.5], [8.6, -6.3, -0.9]];
export const BENCH = [2.62, -3.35, -0.42];
export function buildMarket() {
  const list = [];
  const turned = (x, z, yaw) => {
    const spin = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
    const y = snowAt(x, z);
    return (dx, dy, dz, size, kind, more = {}) => {
      const p = new THREE.Vector3(dx, dy, dz).applyQuaternion(spin);
      const turn = more.tilt ? spin.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), more.tilt)) : spin;
      list.push({ at: [x + p.x, y + p.y, z + p.z], size, turn, kind, from: more.from ?? 0, to: more.to ?? 1 });
    };
  };
  STALLS.forEach(([x, z, yaw], i) => {
    const put = turned(x, z, yaw);
    const from = i * 0.02;
    for (const sx of [-0.72, 0.72]) for (const sz of [-0.36, 0.36]) put(sx, 0.5, sz, [0.05, sz < 0 ? 1.12 : 0.92, 0.05], 1, { from });
    put(0, 0.36, 0.1, [1.5, 0.07, 0.6], 1, { from });
    put(0, 0.18, 0.36, [1.44, 0.3, 0.04], 1, { from });
    put(0, 1.02, 0.12, [1.68, 0.035, 1.05], 2, { tilt: 0.24, from });
    for (let k = 0; k < 6; k++) put(-0.58 + k * 0.23, 0.45 + (k % 2) * 0.02, 0.1 + ((k * 7) % 3) * 0.08, [0.16, 0.12 + (k % 3) * 0.05, 0.16], (k + i) % 3 ? 1 : 0, { from });
  });
  const put = turned(...BENCH);
  for (const s of [-0.42, 0.42]) put(s, 0.09, 0, [0.06, 0.2, 0.22], 1, { from: 1.1, to: 9 });
  put(0, 0.2, 0, [1.1, 0.045, 0.27], 1, { from: 1.12, to: 9 });
  put(0, 0.36, -0.13, [1.1, 0.12, 0.035], 1, { from: 1.14, to: 9 });
  for (const s of [-0.42, 0.42]) put(s, 0.28, -0.135, [0.045, 0.24, 0.04], 1, { from: 1.12, to: 9 });
  return blocks(list, works.market);
}

/** Small things in the air. kind: 0 petal, 1 flake, 2 drop of the hose, 3 chip of ice, 4 leaf */
const MOST = 700;
const quad = new THREE.PlaneGeometry(1, 1);
const airy = new THREE.InstancedBufferGeometry();
airy.setIndex(quad.index);
airy.setAttribute("position", quad.attributes.position);
const [airAt, airIs] = [0, 1].map(() => new THREE.InstancedBufferAttribute(new Float32Array(MOST * 4), 4).setUsage(THREE.DynamicDrawUsage));
airy.setAttribute("i_at", airAt);
airy.setAttribute("i_is", airIs);
const floating = new THREE.Mesh(airy, new THREE.ShaderMaterial({
  uniforms: { ...world },
  side: THREE.DoubleSide,
  alphaToCoverage: true,
  vertexShader: `attribute vec4 i_at, i_is; varying vec2 u; varying vec3 p, n; varying float kind;
vec3 about(vec3 v, vec3 a, float t){ return v * cos(t) + cross(a, v) * sin(t) + a * dot(a, v) * (1. - cos(t)); }
void main(){ u = position.xy * 2.; kind = i_is.x; vec3 v = position * i_at.w; n = vec3(0., 0., 1.);
  if (kind < .5 || kind > 3.5) { vec3 a = normalize(vec3(sin(i_is.z * 5.), 1., cos(i_is.z * 7.))); v = about(v, a, i_is.y); n = about(n, a, i_is.y); p = i_at.xyz + v; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }
  else { p = i_at.xyz; vec4 q = viewMatrix * vec4(p, 1.); q.xy += v.xy * vec2(1., kind > 1.5 && kind < 2.5 ? 1.7 : 1.); gl_Position = projectionMatrix * q; } }`,
  fragmentShader: `${GLSL} varying vec2 u; varying vec3 p, n; varying float kind;
void main(){
  float r = length(u), a; vec3 c, v = normalize(p - eye); float thru = pow(max(dot(v, sun) * .5 + .5, 0.), 2.), s = 1.;
  if (kind < .5) { a = smoothstep(1., .9, length(u * vec2(1.35, 1.)) + .25 * smoothstep(.5, 1., u.y) * (1. - abs(u.x) * 3.)); c = mix(vec3(1., .80, .80), vec3(1., .94, .92), r) * (sunIs * (abs(dot(n, sun)) * .5 + .25 + thru * .55) + skyOn(vec3(0., 1., 0.)) * .8); }
  else if (kind < 1.5) { a = smoothstep(1., .2, r) * .95; c = vec3(1.25, 1.3, 1.36); }
  else if (kind < 2.5) { a = smoothstep(1., .6, r); c = mix(vec3(.45, .66, .78), vec3(1.8, 1.9, 2.), smoothstep(.55, .0, length(u - vec2(-.2, .35)))) ; }
  else if (kind < 3.5) { a = smoothstep(1., .85, max(abs(u.x) + abs(u.y) * .6, abs(u.y))); c = mix(vec3(.30, .62, .76), vec3(1.5, 1.65, 1.75), step(.1, u.x + u.y * .4)); }
  else { a = smoothstep(1., .9, length(u * vec2(1.9, 1.))); c = vec3(.86, .52, .08) * (sunIs * (abs(dot(n, sun)) * .5 + .3 + thru * .6) + skyOn(vec3(0., 1., 0.)) * .8); }
  if (a < .05) discard; gl_FragColor = vec4(mist(c, p), a);
}`,
}));
floating.frustumCulled = false;
floating.userData.noShadow = true;
scene.add(floating);
let much = 0;
export const air = {
  begin: () => (much = 0),
  add(kind, x, y, z, size, spin = 0, seed = 0) {
    if (much >= MOST) return;
    airAt.array.set([x, y, z, size], much * 4);
    airIs.array.set([kind, spin, seed, 0], much++ * 4);
  },
  end() {
    airy.instanceCount = much;
    airAt.needsUpdate = airIs.needsUpdate = true;
  },
};

/** Drops with a skin: what lies behind stands on its head in them, the sun gathers on the far side. Small coins of ice are the same, but flat. */
const WET = 150;
const round = new THREE.IcosahedronGeometry(1, 3);
const beads = new THREE.InstancedBufferGeometry();
beads.setAttribute("position", round.attributes.position);
const [wetAt, wetIs] = [0, 1].map(() => new THREE.InstancedBufferAttribute(new Float32Array(WET * 4), 4).setUsage(THREE.DynamicDrawUsage));
beads.setAttribute("i_at", wetAt);
beads.setAttribute("i_is", wetIs);
const wet = new THREE.Mesh(beads, new THREE.ShaderMaterial({
  uniforms: { ...world, ...screen },
  vertexShader: `attribute vec4 i_at, i_is; varying vec3 p, n; varying float flat_, mid;
void main(){ vec3 v = position; mid = length(position.xz); vec3 s = i_is.xyz * i_at.w; flat_ = i_is.w; n = normalize(v / i_is.xyz);
  if (i_is.w > .5) { float r = length(v.xz); v.xz *= mix(1., 1. / max(max(r, abs(v.y)), .3), .8); v.y = clamp(v.y * 2.5, -1., 1.); n = normalize(vec3(position.x, position.y * 4., position.z)); }
  p = i_at.xyz + v * s; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
  fragmentShader: `${GLSL} varying vec3 p, n; varying float flat_, mid; uniform sampler2D behind; uniform mat4 view; uniform vec2 size;
void main(){
  vec3 m = normalize(n), v = normalize(p - eye); float c = max(dot(m, -v), 0.), f = .03 + .97 * edgeOn(c);
  vec4 a = view * vec4(p - m * .001, 1.); vec2 u = a.xy / a.w * .5 + .5; float far = length(p - eye);
  vec3 side = m - v * dot(m, v); vec4 b = view * vec4(p - side * .20 / (1. + flat_ * 2.), 1.); vec2 w = b.xy / b.w * .5 + .5;
  vec3 col = texture2D(behind, w).rgb * mix(vec3(.93, .97, .98), vec3(.50, .80, .92), flat_);
  // A coin has a rim, and a milky heart.
  if (flat_ > .5) { float rim = smoothstep(.10, .0, abs(mid - .80)); col = mix(col, vec3(.50, .80, .92), .34 + .16 * texture2D(noise, p.xz * .5).b); col += vec3(.55, .68, .72) * rim * .55; col *= 1. - .30 * smoothstep(.08, .0, abs(mid - .68)); }
  col *= mix(1., .30, smoothstep(.55, .08, c));
  // The far side glows.
  float g = max(dot(normalize(side + vec3(0., -.35, 0.)), -normalize(sun - v * dot(sun, v))), 0.);
  col += sunIs * smoothstep(.55, 1., g) * smoothstep(.95, .5, c) * .85;
  col = mix(col, skyAt(reflect(v, m)), f);
  col += sunIs * pow(max(dot(reflect(v, m), sun), 0.), 260.) * 9.;
  gl_FragColor = vec4(mist(col, p), 1.);
}`,
}));
wet.frustumCulled = false;
clear.add(wet);
let wetter = 0;
export const drops = {
  begin: () => (wetter = 0),
  add(x, y, z, size, [sx, sy, sz] = [1, 0.7, 1], isCoin = 0) {
    if (wetter >= WET || size < 0.002) return;
    wetAt.array.set([x, y, z, size], wetter * 4);
    wetIs.array.set([sx, sy, sz, isCoin], wetter++ * 4);
  },
  end() {
    beads.instanceCount = wetter;
    wetAt.needsUpdate = wetIs.needsUpdate = true;
  },
};
