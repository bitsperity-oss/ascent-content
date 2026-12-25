// The huts, what stands in front of them, and the ones who live there.
import * as THREE from "three";
import { GLSL, world } from "./world.js";

/** Collects flat faces with a kind each: 0 wall, 1 roof, 2 window, 3 dark wood, 4 stone, 5 brass. */
class Faces {
  position = [];
  kind = [];
  quad(a, b, c, d, kind) {
    this.position.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (let i = 0; i < 6; i++) this.kind.push(kind);
  }
  triangle(a, b, c, kind) {
    this.position.push(...a, ...b, ...c);
    for (let i = 0; i < 3; i++) this.kind.push(kind);
  }
  box([x0, y0, z0], [x1, y1, z1], kind) {
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], kind);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], kind);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], kind);
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], kind);
    this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], kind);
    this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], kind);
  }
  geometry() {
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(this.position, 3));
    geometry.setAttribute("kind", new THREE.Float32BufferAttribute(this.kind, 1));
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

const BODY = `varying vec3 p, n, o; varying float k, on; flat varying float luck;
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
    c = mix(vec3(1.2,.48,.13), vec3(2.0,1.02,.38), smoothstep(-.4, 1., a.r * 1.2 + (o.y - 2.6) * -.25)) * on * flame * 1.1;
    col = vec3(.02,.022,.03); wetness = .8;
  } else if (k < 3.5) { col = mix(vec3(.050,.034,.024), vec3(.125,.083,.055), b.g); wetness = .12; }
  else if (k < 4.5) { col = mix(vec3(.07,.07,.08), vec3(.19,.185,.19), a.r * a.g * 2.); wetness = .16; }
  else if (k < 5.5) { col = vec3(.44,.29,.10); wetness = .6; }
  c += col * fallsOn(p, N, .1) * 1.5 + shines(p, N, 40.) * wetness * .28;
  if (k < 1.5 || k > 2.5) c += col * vec3(1.,.52,.19) * on * max(.35 + .65 * dot(N, vec3(0., -.35, .9)), 0.) * exp(-length(o - vec3(0., 2.6, 5.4)) * .30) * 3.4;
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
    fragmentShader: BODY,
  }));
  mesh.frustumCulled = false;
  return { mesh, light: (i, on) => ((look.array[i * 4 + 2] = on), (look.needsUpdate = true)) };
}

const adds = { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor };
const disc = () => {
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.instanceCount = 0;
  return geometry;
};

/** Light that hangs in the wet air around windows and lanterns: soft discs that always face the eye. */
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

/** One small figure before every hut. It hops when something good has come. */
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
  homes.forEach(({ x, y, z, size, luck, isBoat }, i) => {
    if (isBoat) return spot.array.set([x - 0.5, y + 0.5, z + 0.2, size * 0.78], i * 4), look.array.set([luck, 0, 1, 0], i * 4);
    spot.array.set([x - (1.1 + luck * 1.2) * size, y + 0.3 * size, z + 5.1 * size, size * (0.72 + luck * 0.22)], i * 4);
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
