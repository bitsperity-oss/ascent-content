// Everything solid: tower, village, boats, rocks and people, each made from a few shapes with colours in their corners.
import * as THREE from "three";
import { mergeGeometries, toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { GLSL, scene, world } from "./stage.js";

let seed = 11;
export const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const between = (a, b) => a + (b - a) * random();

/** One shader for all things. `shine` in a corner makes it glow by itself, times how much its `power` says. */
function skin({ rough = 0.35, crease = 0 } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { ...world, power: { value: 1 }, rough: { value: rough }, crease: { value: crease } },
    side: THREE.DoubleSide,
    vertexShader: `attribute vec3 color; attribute float shine; varying vec3 at, face, tint; varying float glow; uniform vec3 eye;
void main(){ vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; face = mat3(modelMatrix) * normal; tint = color; glow = shine; gl_Position = projectionMatrix * viewMatrix * p; }`,
    fragmentShader: `varying vec3 at, face, tint; varying float glow; uniform float power, rough, crease;
${GLSL}
void main(){
  vec3 n = normalize(face); if (!gl_FrontFacing) n = -n;
  if (crease > 0.) n = normalize(mix(n, normalize(cross(dFdx(at), dFdy(at))), crease));
  vec3 q = abs(n); vec2 s = q.y > .6 ? at.xz : q.x > q.z ? at.zy : at.xy;
  float grain = n2(s * .11) * .6 + n2(s * .47) * .4;
  n = normalize(n + (vec3(n2(s * .31), n2(s * .31 + 7.), n2(s * .31 + 3.)) - .5) * rough);
  vec3 albedo = tint * (.45 + .95 * grain);
  vec3 c = albedo * lit(at, n);
  vec3 r = reflect(normalize(at - eye), n);
  c += pow(max(1. - max(dot(n, normalize(eye - at)), 0.), 0.), 4.) * skyAt(r) * .35;
  if (crease > 0.) { c *= mix(.45, 1., smoothstep(-.4, 1.4, at.y)); }
  c += tint * glow * power;
  gl_FragColor = vec4(c, 1.);
}`,
  });
}

/** A shape with one colour, moved to its place. */
function part(shape, colour, { at = [0, 0, 0], turn = [0, 0, 0], size = 1, shine = 0 } = {}) {
  const geometry = shape.index ? shape.toNonIndexed() : shape.clone();
  const tint = new THREE.Color(colour);
  const count = geometry.attributes.position.count;
  geometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(count * 3).map((_, i) => [tint.r, tint.g, tint.b][i % 3]), 3));
  geometry.setAttribute("shine", new THREE.BufferAttribute(new Float32Array(count).fill(shine), 1));
  geometry.deleteAttribute("uv");
  const scale = Array.isArray(size) ? size : [size, size, size];
  geometry.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)), new THREE.Vector3(...scale)));
  return geometry;
}
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const tube = (a, b, h, n = 10) => new THREE.CylinderGeometry(a, b, h, n);
const ball = (r, n = 12) => new THREE.SphereGeometry(r, n, Math.ceil(n * 0.7));
const rod = (from, to, r, colour) => {
  const [a, b] = [new THREE.Vector3(...from), new THREE.Vector3(...to)];
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  const e = new THREE.Euler().setFromQuaternion(q);
  return part(tube(r, r, a.distanceTo(b), 6), colour, { at: a.add(b).multiplyScalar(0.5).toArray(), turn: [e.x, e.y, e.z] });
};
const mesh = (parts, options) => new THREE.Mesh(mergeGeometries(parts), skin(options));

// ---------------------------------------------------------------- the land

const hill = (x, z, cx, cz, r, h) => h * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (r * r));
export const TOWER = { x: -15, z: 2, foot: 3.4, lamp: 26.4 };
export function landAt(x, z) {
  const coast = 13 + Math.sin(x * 0.21) * 1.6 + Math.sin(x * 0.083 + 2) * 3;
  const slope = (z - coast) * 0.32;
  const wavy = Math.sin(x * 0.9 + z * 0.3) * 0.18 + Math.sin(z * 1.1 - x * 0.35) * 0.16;
  return Math.max(-3, Math.min(slope, 3 + slope * 0.32)) + wavy + hill(x, z, TOWER.x, TOWER.z + 3, 7.5, 7.2) + hill(x, z, -27, 12, 10, 4);
}
function land() {
  const shape = new THREE.PlaneGeometry(150, 60, 170, 90).rotateX(-Math.PI / 2).translate(0, 0, 22);
  const { position } = shape.attributes;
  for (let i = 0; i < position.count; i++) {
    const [x, z] = [position.getX(i), position.getZ(i)];
    const isCrag = Math.hypot(x - TOWER.x, z - TOWER.z) < 12;
    position.setY(i, landAt(x, z) + (isCrag ? (Math.sin(x * 2.1) * Math.cos(z * 1.7) + Math.sin(x * 4.3 + z * 3.1) * 0.4) * 0.45 : 0));
  }
  shape.computeVertexNormals();
  scene.add(mesh([part(shape, 0x3b4038)], { rough: 0.7, crease: 0.55 }));
}

// ---------------------------------------------------------------- the tower

export const lampRoom = { glass: undefined };
export const bell = new THREE.Group();
function tower() {
  const { x, z, foot, lamp } = TOWER;
  const parts = [];
  const high = lamp - 1.7 - foot;
  const radius = (k) => 2.55 - 1.0 * k ** 0.8;
  const bands = [0, 0.2, 0.42, 0.62, 0.82, 1];
  for (let i = 0; i < 5; i++) {
    const [a, b] = [bands[i], bands[i + 1]];
    parts.push(part(tube(radius(b), radius(a), (b - a) * high, 40), i % 2 ? 0x9c1f12 : 0xd9d2c2, { at: [0, foot + ((a + b) / 2) * high, 0] }));
  }
  for (const [k, turn] of [[0.12, 0.5], [0.34, 0.15], [0.55, 0.65], [0.76, 0.3]]) {
    const r = radius(k);
    parts.push(part(box(0.95, 1.5, 0.3), 0x2c2620, { at: [Math.sin(turn) * r, foot + k * high, Math.cos(turn) * r], turn: [0, turn, 0] }));
  }
  const deck = foot + high;
  parts.push(part(tube(2.5, 1.7, 0.5, 32), 0x25282b, { at: [0, deck, 0] }), part(tube(2.6, 2.6, 0.16, 32), 0x33373a, { at: [0, deck + 0.33, 0] }));
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    parts.push(part(tube(0.035, 0.035, 1.1, 5), 0x1b1d20, { at: [Math.cos(a) * 2.45, deck + 0.95, Math.sin(a) * 2.45] }));
  }
  for (const y of [1.0, 1.5]) parts.push(part(new THREE.TorusGeometry(2.45, 0.045, 6, 44), 0x1b1d20, { at: [0, deck + y, 0], turn: [Math.PI / 2, 0, 0] }));
  parts.push(part(tube(1.35, 1.35, 0.7, 24), 0xb9b2a2, { at: [0, deck + 0.7, 0] }));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    parts.push(part(tube(0.05, 0.05, 2, 5), 0x1b1d20, { at: [Math.cos(a) * 1.3, deck + 2, Math.sin(a) * 1.3] }));
  }
  parts.push(part(tube(1.55, 1.55, 0.18, 24), 0x7c190f, { at: [0, deck + 3.05, 0] }), part(new THREE.SphereGeometry(1.5, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0x8e1d11, { at: [0, deck + 3.1, 0], size: [1, 0.8, 1] }));
  parts.push(part(ball(0.24), 0x3a3428, { at: [0, deck + 4.45, 0] }), part(tube(0.03, 0.05, 1.5, 5), 0x3a3428, { at: [0, deck + 5.2, 0] }));
  // The arm the bell hangs from, toward the sea and the village.
  parts.push(rod([1.6, deck + 0.2, 0.9], [4.4, deck + 0.2, 1.5], 0.09, 0x1b1d20), rod([1.7, deck - 1.3, 0.9], [3.6, deck + 0.15, 1.35], 0.06, 0x1b1d20));
  const body = mesh(parts, { rough: 0.22 });
  body.position.set(x, 0, z);
  scene.add(body);

  const windows = mesh([[0.12, 0.5], [0.34, 0.15], [0.55, 0.65], [0.76, 0.3]].map(([k, turn]) => part(box(0.62, 1.1, 0.34), 0xffb347, { at: [Math.sin(turn) * (radius(k) + 0.02), foot + k * high, Math.cos(turn) * (radius(k) + 0.02)], turn: [0, turn, 0], shine: 1 })));
  windows.position.copy(body.position);
  scene.add(windows);
  lampRoom.windows = windows.material.uniforms.power;
  windows.material.uniforms.power.value = 0;

  const lens = mesh([part(ball(0.62, 18), 0xffd9a0, { at: [0, lamp, 0], size: [1, 1.35, 1], shine: 1 }), part(tube(0.5, 0.6, 0.6, 16), 0x5a4a30, { at: [0, lamp - 1, 0] })]);
  lens.position.copy(body.position);
  scene.add(lens);
  lampRoom.glass = lens.material.uniforms.power;

  // The keeper stands at the rail.
  const keeper = person(0x1d2733, 0xc99b72, false);
  keeper.position.set(x + 1.75, deck + 0.4, z + 1.0);
  keeper.rotation.y = 0.9;
  keeper.scale.setScalar(1.15);
  scene.add(keeper);
  world.lampAt.value.set(x, lamp, z);

  const profile = [[0, 0], [0.24, -0.02], [0.4, -0.2], [0.47, -0.7], [0.62, -1.2], [0.92, -1.55], [0.98, -1.62], [0.9, -1.62], [0.55, -1.15], [0.4, -0.6], [0, -0.3]].map(([r, y]) => new THREE.Vector2(r, y));
  const shell = mesh([part(new THREE.LatheGeometry(profile, 30), 0xb5752a), part(ball(0.18), 0x4a3318, { at: [0, -1.72, 0] }), part(new THREE.TorusGeometry(0.16, 0.05, 6, 14), 0x4a3318, { at: [0, 0.1, 0] }), rod([0, -1.8, 0], [0, -4.6, 0], 0.035, 0xb8a37c), part(ball(0.11), 0xb8a37c, { at: [0, -4.65, 0] })], { rough: 0.12 });
  bell.add(shell);
  bell.position.set(x + 4.3, deck + 0.05, z + 1.48);
  bell.scale.setScalar(1.12);
  scene.add(bell);
  bell.glow = shell.material.uniforms.power;
}

// ---------------------------------------------------------------- the village

/** Somebody in a long coat, with a lantern or without. */
function person(coat, face, hasLantern) {
  const parts = [part(tube(0.17, 0.34, 1.15, 9), coat, { at: [0, 0.6, 0] }), part(ball(0.19), face, { at: [0, 1.36, 0] }), part(tube(0.12, 0.24, 0.16, 9), 0x15181c, { at: [0, 1.52, 0] }), rod([0.12, 1.05, 0], [0.42, 0.78, 0.18], 0.065, coat)];
  if (hasLantern) parts.push(part(box(0.16, 0.24, 0.16), 0xffa63d, { at: [0.45, 0.55, 0.2], shine: 5 }));
  return mesh(parts);
}

export const houses = [];
export const folk = [];
export const PIER = { x: 11, from: 18.4, to: 1.5 };
function village() {
  const colours = [0x7a2a1a, 0xa9a08c, 0x35506a, 0x8a5a2a, 0xb3a58a, 0x5d2f28, 0x476052, 0x9c7b52];
  const places = [[-28, 17, 0.3], [-20.5, 20.5, 0.15], [-13, 18.5, 0.1], [-6, 21, -0.05], [-0.5, 18.2, 0.12], [4.5, 20.3, -0.08], [9.2, 18.4, 0.1], [14.4, 19.2, -0.14], [19.5, 18, 0.06], [25, 19.6, -0.2], [31, 17.6, -0.25], [37, 19, -0.3], [1.8, 24.6, 0.1], [12, 24.2, -0.06], [22, 24, -0.1], [-10, 25, 0.1]];
  for (const [i, [x, z, turn]] of places.entries()) {
    const [w, d, h] = [between(3.3, 4.2), between(3.4, 4.4), between(2.1, 2.9)];
    const wall = colours[i % colours.length];
    const gable = new THREE.Shape([[-d / 2, 0], [d / 2, 0], [d / 2, h], [0, h + d * 0.52], [-d / 2, h]].map(([a, b]) => new THREE.Vector2(a, b)));
    const parts = [part(new THREE.ExtrudeGeometry(gable, { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2).rotateY(Math.PI / 2), wall)];
    const run = Math.hypot(d / 2, d * 0.52) + 0.35;
    const steep = Math.atan2(d * 0.52, d / 2);
    for (const side of [-1, 1]) parts.push(part(box(w + 0.5, 0.16, run), 0x15171b, { at: [0, h + d * 0.26 + 0.04, side * (d / 4 + 0.05)], turn: [side * steep, 0, 0] }));
    parts.push(part(box(0.55, 1.7, 0.55), 0x3a211a, { at: [w * 0.27, h + d * 0.48, -d * 0.12] }), part(box(0.7, 0.14, 0.7), 0x1c1512, { at: [w * 0.27, h + d * 0.48 + 0.9, -d * 0.12] }));
    const panes = [];
    const pane = (px, py, pz, wide, tall, turned) => {
      parts.push(part(box(wide + 0.2, tall + 0.2, 0.08), 0xcfc4a8, { at: [px, py, pz], turn: [0, turned, 0] }));
      const out = turned ? [Math.sign(px) * 0.04, 0] : [0, Math.sign(pz) * 0.04];
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        const slide = (a * wide) / 4;
        panes.push(part(box(wide / 2 - 0.05, tall / 2 - 0.05, 0.08), 0xff9d2e, { at: [px + out[0] + (turned ? 0 : slide), py + (b * tall) / 4, pz + out[1] + (turned ? slide : 0)], turn: [0, turned, 0], shine: 1 }));
      }
    };
    for (const face of [-1, 1]) {
      pane(-w * 0.26, h * 0.52, (face * d) / 2, 0.75, 0.95, 0);
      pane(w * 0.26, h * 0.52, (face * d) / 2, 0.75, 0.95, 0);
      pane((face * w) / 2, h * 0.5, 0, 0.75, 0.95, Math.PI / 2);
      pane((face * w) / 2, h + d * 0.16, 0, 0.6, 0.7, Math.PI / 2);
    }
    const house = new THREE.Group();
    const lights = mesh(panes);
    house.add(mesh(parts, { rough: 0.3 }), lights);
    house.position.set(x, landAt(x, z) - 0.35, z);
    house.rotation.y = turn;
    house.scale.setScalar(z > 23 ? 1.1 : 1);
    lights.material.uniforms.power.value = 0;
    scene.add(house);
    houses.push({ group: house, power: lights.material.uniforms.power, x, z, at: house.position, isLit: false });
  }

  const planks = [];
  const { x, from, to } = PIER;
  for (let z = to; z < from; z += 0.52) planks.push(part(box(2.5 + random() * 0.18, 0.12, 0.44), 0x5b4b39, { at: [between(-0.05, 0.05), 1.32, z], turn: [0, between(-0.02, 0.02), 0] }));
  for (let z = to + 0.4; z < from; z += 2.9) for (const side of [-1, 1]) planks.push(part(tube(0.16, 0.19, 4.4, 8), 0x33291f, { at: [side * 1.2, 0.2, z] }));
  const pier = mesh(planks, { rough: 0.3 });
  PIER.mesh = pier;
  scene.add(pier);
  const coats = [0x5a2018, 0x27384a, 0x4a3a26, 0x33483c, 0x6a5230, 0x22262e, 0x5b2f3a];
  for (let i = 0; i < 9; i++) {
    const one = person(coats[i % coats.length], [0xc99b72, 0xe0b48c, 0x8a5d40][i % 3], i % 2 === 0);
    one.goal = { x: x + (i % 2 ? 0.55 : -0.55) + between(-0.2, 0.2), z: to + 0.6 + i * 1.15 };
    one.home = { x: x + between(-7, 9), z: between(19.5, 20.5) };
    one.scale.setScalar(i === 3 || i === 6 ? 0.72 : between(0.98, 1.12));
    one.visible = false;
    one.walk = 0;
    scene.add(one);
    folk.push(one);
  }
}

// ---------------------------------------------------------------- the boats

function hull(long, wide, high, colour, line) {
  const rows = 26;
  const cols = 14;
  const point = (i, j) => {
    const u = i / rows; // stern to bow
    const v = (j / cols) * 2 - 1; // side to side, under the keel
    const breadth = wide * (u < 0.55 ? 0.80 + 0.2 * Math.sin((u / 0.55) * Math.PI * 0.5) : Math.cos(((u - 0.55) / 0.45) * Math.PI * 0.5) ** 0.72);
    const deep = 0.75 * high * (1 - 0.5 * Math.max(0, u - 0.6) ** 1.2);
    const sheer = high * (0.62 + 1.05 * Math.max(0, u - 0.35) ** 2 + 0.25 * Math.max(0, 0.3 - u));
    const a = Math.abs(v) ** 0.75;
    const x = Math.sign(v) * breadth * Math.sin((a * Math.PI) / 2) ** 0.85;
    const y = -deep + (sheer + deep) * (1 - Math.cos((a * Math.PI) / 2));
    return [x, y, (u - 0.5) * long + Math.max(0, y) * 0.28 * Math.max(0, u - 0.7) * 3];
  };
  const positions = [];
  const colours = [];
  const [paint, stripe, keel] = [colour, line, 0x2a1712].map((c) => new THREE.Color(c));
  const push = (...points) => {
    for (const [x, y, z, share] of points) {
      positions.push(x, y, z);
      const c = share > 0.86 ? stripe : y < 0.08 ? keel : paint;
      colours.push(c.r, c.g, c.b);
    }
  };
  const p = (i, j) => [...point(i, j), Math.abs((j / cols) * 2 - 1)];
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) push(p(i, j), p(i + 1, j), p(i, j + 1), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1));
  for (let j = 0; j < cols; j++) push(p(0, j), p(0, j + 1), [0, point(0, 0)[1], point(0, 0)[2], 0.5]);
  let shape = new THREE.BufferGeometry();
  shape.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  shape = toCreasedNormals(shape, 0.6);
  shape.setAttribute("color", new THREE.Float32BufferAttribute(colours, 3));
  shape.setAttribute("shine", new THREE.BufferAttribute(new Float32Array(positions.length / 3), 1));
  const deck = [];
  for (let i = 0; i < rows; i++) {
    const [a, b, c, d] = [point(i, 0), point(i + 1, 0), point(i, cols), point(i + 1, cols)].map(([x, y, z]) => [x * 0.96, y - 0.16, z]);
    deck.push(...a, ...c, ...b, ...b, ...c, ...d);
  }
  const floor = new THREE.BufferGeometry();
  floor.setAttribute("position", new THREE.Float32BufferAttribute(deck, 3));
  floor.computeVertexNormals();
  const rails = [];
  for (const j of [0, cols]) for (let i = 0; i < rows; i++) rails.push(rod(point(i, j), point(i + 1, j), 0.055, 0xd9cfb8));
  return [shape, part(floor, 0x6b553c), ...rails];
}

export const boats = [];
function boat(colour, line, sail, isLast) {
  const parts = hull(5.4, 1.12, 1.15, colour, line);
  parts.push(part(box(1.25, 1.15, 1.45), 0xe6dcc6, { at: [0, 1.2, -0.75] }), part(box(1.5, 0.12, 1.8), colour, { at: [0, 1.83, -0.72] }));
  parts.push(part(tube(0.12, 0.14, 0.7, 8), 0x23211f, { at: [0.35, 2.1, -1.15] }));
  parts.push(rod([0, 0.6, 0.5], [0, 4.9, 0.35], 0.065, 0x7b5a35), rod([0, 1.75, 0.45], [0, 2.1, -2.35], 0.045, 0x7b5a35), rod([0, 4.7, 0.36], [0, 1.45, 2.75], 0.014, 0x2a2622), rod([0, 4.7, 0.36], [0, 1.0, -2.6], 0.014, 0x2a2622));
  const cloth = new THREE.BufferGeometry();
  const corner = [[0, 4.55, 0.3], [0, 1.95, 0.35], [0, 2.2, -2.2]];
  const flat = [];
  const steps = 7;
  const at = (a, b) => {
    const c = 1 - a - b;
    const point = [0, 1, 2].map((k) => corner[0][k] * a + corner[1][k] * b + corner[2][k] * c);
    point[0] = 5.5 * a * b * c + 0.9 * c * b;
    return point;
  };
  for (let i = 0; i < steps; i++) for (let j = 0; j < steps - i; j++) {
    flat.push(...at(i / steps, j / steps), ...at((i + 1) / steps, j / steps), ...at(i / steps, (j + 1) / steps));
    if (i + j < steps - 1) flat.push(...at((i + 1) / steps, j / steps), ...at((i + 1) / steps, (j + 1) / steps), ...at(i / steps, (j + 1) / steps));
  }
  cloth.setAttribute("position", new THREE.Float32BufferAttribute(flat, 3));
  cloth.computeVertexNormals();
  parts.push(part(cloth, sail));
  for (const [x, z, c] of [[-0.45, 1.05, 0x8a6a3c], [0.35, 1.25, 0x6d7f84]]) parts.push(part(box(0.55, 0.4, 0.6), c, { at: [x, 0.85, z], turn: [0, x, 0] }));
  for (const [x, z] of [[-1.05, 0.3], [1.08, -0.4], [-1.02, -1.5]]) parts.push(part(ball(0.2, 9), 0xc8551f, { at: [x, 0.52, z] }));
  parts.push(part(tube(0.17, 0.3, 1.0, 8), 0xc79a2b, { at: [0.15, 1.05, -1.95] }), part(ball(0.17, 9), 0xd2a27a, { at: [0.15, 1.72, -1.95] }), part(tube(0.1, 0.27, 0.18, 9), 0xc79a2b, { at: [0.15, 1.86, -1.95] }));
  const glows = [part(ball(0.2), 0xffb04a, { at: [0, 4.95, 0.38], shine: 9 })];
  for (const [x, z, turn] of [[0, -0.01, 0], [0.64, -0.75, Math.PI / 2], [-0.64, -0.75, Math.PI / 2], [0, -1.5, 0]]) glows.push(part(box(0.7, 0.42, 0.04), 0xffa23a, { at: [x, 1.38, z], turn: [0, turn, 0], shine: 1.6 }));
  const group = new THREE.Group();
  const lights = mesh(glows);
  group.add(mesh(parts, { rough: 0.14 }), lights);
  group.scale.setScalar(isLast ? 1.75 : 1.2);
  scene.add(group);
  boats.push({ group, power: lights.material.uniforms.power, x: 0, z: 0, turn: 0, speed: 0, on: isLast ? 1 : 0, isLast, phase: random() * 9, mast: 5 * (isLast ? 1.75 : 1.2) });
}

// ---------------------------------------------------------------- the rocks

export const rocks = [];
function rock({ x, z, r, h }) {
  const shape = new THREE.IcosahedronGeometry(1, 14);
  const { position } = shape.attributes;
  const p = new THREE.Vector3();
  const off = random() * 40;
  for (let i = 0; i < position.count; i++) {
    p.fromBufferAttribute(position, i);
    // Cut by planes that lean, so that it breaks like slate and does not swell like dough.
    let cut = 1.25;
    for (let k = 0; k < 26; k++) {
      const [a, b] = [off * 3 + k * 2.4, -0.1 + ((k * 0.37 + off) % 1) * 1.1];
      const facing = p.x * Math.cos(a) * Math.cos(b) + p.y * Math.sin(b) + p.z * Math.sin(a) * Math.cos(b);
      if (facing > 0.05) cut = Math.min(cut, (0.62 + ((k * 0.61 + off * 1.7) % 1) * 0.42) / facing);
    }
    const layers = Math.abs(Math.sin(p.y * 8 + p.x * 5 + off)) * 0.07 + Math.abs(Math.sin(p.x * 9 + p.z * 7 + off)) * 0.06;
    const peak = 1 + 0.55 * Math.max(0, Math.sin(p.x * 2.4 + off) * Math.cos(p.z * 2.2 + off));
    p.multiplyScalar(cut + layers);
    position.setXYZ(i, p.x * r, (p.y > 0 ? p.y * peak * 0.8 : p.y * 0.4) * h, p.z * r * 0.8);
  }
  shape.computeVertexNormals();
  const one = mesh([part(shape, 0x6b6760)], { rough: 0.8, crease: 0.85 });
  one.position.set(x, -0.3, z);
  one.rotation.y = 0;
  scene.add(one);
  return one;
}
/** Three walls of rock with one gap each: the gaps lie left, right and left again. */
export const GATES = [{ z: -74, x: 2 }, { z: -52, x: 20 }, { z: -30, x: 3 }];
function reef() {
  const list = [
    [-22, -76, 5, 4], [-11.5, -73, 5.4, 6.2], [12.5, -75, 5, 4.2], [22, -72, 5.6, 6.5], [33, -75, 5, 4],
    [-16, -51, 5.2, 4.6], [-4.5, -53, 5.2, 6], [6, -51, 5.4, 4], [31, -52, 5.6, 6.4], [41, -50, 5, 4],
    [-8.5, -30, 4.4, 4.6], [13.5, -30, 4.6, 5], [23, -28.5, 4.6, 3.6], [32, -31, 5, 5.6],
  ];
  for (const [x, z, r, h] of list) rocks.push({ x, z, r, home: x, mesh: rock({ x, z, r, h }) });
}

land();
tower();
village();
reef();
boat(0xa82313, 0xf0e4c8, 0xa83a1c, true);
for (const [colour, sail] of [[0x27506b, 0x8d4a24], [0x2f5a45, 0x9a4a2a], [0x7d6a2c, 0x7d2f20], [0x3b3f63, 0x94532c], [0x6b2f22, 0x8a5a36]]) boat(colour, 0xe9dcc0, sail, false);
