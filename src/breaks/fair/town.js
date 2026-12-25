// What stands round the carousel: the bank, the central bank, the stalls, and what belongs to 1929.
import * as THREE from "three";
import { mix, smooth } from "../../../shared/together/film.js";
import { Clay, dice, paint, V } from "./clay.js";
import { heightAt, RISE } from "./land.js";

const { sin, cos, PI, abs, hypot, max } = Math;
const STONE = "#c9c3b4";
const SNOW = "#e6eef4";
const pane = (color) => new THREE.MeshBasicMaterial({ color });

/** A small house with columns. `on` 0 to 1: how bright it is inside. `shut` 0 to 1: how far the shutter is down. */
export function createBank(big = false) {
  const group = new THREE.Group();
  const clay = new Clay();
  const [w, h, d, n] = big ? [8.2, 4.4, 4.2, 6] : [3.5, 2.5, 2.2, 4];
  const wall = big ? "#b9b6ac" : STONE;
  for (let i = 0; i < 3; i++) clay.box(w + 1 - i * 0.36, 0.16, d + 1 - i * 0.36, i === 2 ? "#d8d8d2" : wall, { y: i * 0.16 });
  const y = 0.48;
  // The wall behind the columns, with a door of light in it
  const [gw, gh] = [w * (big ? 0.2 : 0.42), h * 0.78];
  clay.box((w - gw) / 2 - 0.12, h, d * 0.72, wall, { x: -(w + gw) / 4 + 0.06, y, z: -d * 0.1 }).box((w - gw) / 2 - 0.12, h, d * 0.72, wall, { x: (w + gw) / 4 - 0.06, y, z: -d * 0.1 });
  clay.box(gw + 0.2, h - gh, d * 0.72, wall, { y: y + gh, z: -d * 0.1 }).box(gw + 0.2, h, 0.1, "#40301f", { y, z: -d * 0.42 });
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * (w - 0.1) * 1.02 + (big ? 0 : (i < n / 2 ? -0.1 : 0.1));
    clay.pole(0.055 * h, 0.046 * h, h, "#dcd6c6", { x, y, z: d * 0.42 }, 14).box(0.15 * h, 0.05 * h, 0.15 * h, "#e2dccb", { x, y, z: d * 0.42 }).box(0.15 * h, 0.05 * h, 0.15 * h, "#e2dccb", { x, y: y + h * 0.95, z: d * 0.42 });
  }
  clay.box(w + 0.35, 0.09 * h, d + 0.35, "#dcd6c6", { y: y + h }).gable(w + 0.5, h * 0.3, d + 0.45, "#cfc8b7", { y: y + h * 1.09 });
  const slope = Math.atan2(h * 0.3, (w + 0.5) / 2);
  for (const s of [-1, 1]) clay.add(new THREE.BoxGeometry(hypot(h * 0.3, (w + 0.5) / 2) + 0.12, 0.13, d + 0.6), SNOW, { x: (s * (w + 0.5)) / 4, y: y + h * 1.24 + 0.06, rz: -s * slope });
  const door = new THREE.Mesh(new THREE.PlaneGeometry(gw, gh), pane("#000"));
  door.position.set(0, y + gh / 2, -d * 0.36);
  const blind = new Clay();
  const slats = big ? 12 : 9;
  for (let i = 0; i < slats; i++) blind.box(gw + 0.06, (gh / slats) * 0.9, 0.07, i % 2 ? "#5d676e" : "#6d787f", { y: (i * gh) / slats });
  const shutter = blind.mesh();
  shutter.position.set(0, y, d * 0.28);
  group.add(clay.mesh(), door, shutter);
  const bank = {
    group, on: 1, shut: 0, high: y + h * 1.5,
    /** Where the notes come out and go in. */
    door: (to = V()) => group.localToWorld(to.set(0, y + gh * 0.62, d * 0.42)),
    step() {
      const light = bank.on * (1 - bank.shut * 0.94);
      door.material.color.setRGB(0.05 + 2.6 * light, 0.03 + 1.45 * light, 0.02 + 0.55 * light);
      shutter.scale.y = Math.max(0.001, bank.shut);
      shutter.position.y = y + gh * (1 - bank.shut);
      shutter.visible = bank.shut > 0.002;
      return light;
    },
  };
  return bank;
}

const loafShape = () => new THREE.SphereGeometry(0.2, 12, 8).scale(1.35, 0.72, 0.85);
/** A stall: a counter, a striped roof, a lamp, a board that falls shut. `goods` puts something on the counter. */
function stall(clay, cloth, goods) {
  const [w, d] = [3, 1.9];
  for (const x of [-1, 1]) for (const z of [-1, 1]) clay.box(0.11, z > 0 ? 2.35 : 2.75, 0.11, "#5a3a26", { x: (x * w) / 2, z: (z * d) / 2 });
  for (let i = 0; i < 7; i++) clay.box(w / 7 - 0.02, 0.92, 0.06, i % 2 ? "#7a4e30" : "#8a5a38", { x: ((i + 0.5) / 7 - 0.5) * w, z: d / 2 - 0.12 });
  clay.box(w + 0.2, 0.07, 0.72, "#b98a5a", { y: 0.92, z: d / 2 - 0.34 });
  for (let i = 0; i < 6; i++) clay.box(w, 0.36, 0.05, i % 2 ? "#5d3b27" : "#6a452e", { y: i * 0.38, z: -d / 2 });
  for (const x of [-1, 1]) for (let i = 0; i < 3; i++) clay.box(0.05, 0.38, d, "#6a452e", { x: (x * w) / 2, y: i * 0.4 });
  // The cloth falls in scallops at the front
  const n = 10;
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * (w + 0.5);
    const long = hypot(d + 0.7, 0.55);
    clay.add(new THREE.BoxGeometry((w + 0.5) / n + 0.005, 0.04, long), i % 2 ? "#f0e4c8" : cloth, { x, y: 2.62, z: 0.22, rx: Math.atan2(0.55, d + 0.7) });
    clay.add(new THREE.CircleGeometry((w + 0.5) / n / 2, 10, PI, PI), i % 2 ? "#f0e4c8" : cloth, { x, y: 2.34, z: 0.22 + (d + 0.7) / 2 + 0.01 }).box((w + 0.5) / n, 0.13, 0.02, i % 2 ? "#f0e4c8" : cloth, { x, y: 2.33, z: 0.22 + (d + 0.7) / 2 });
  }
  clay.add(new THREE.BoxGeometry(w + 0.6, 0.12, d * 0.72), SNOW, { y: 2.78, z: -0.2, rx: Math.atan2(0.55, d + 0.7) });
  goods?.(clay, w, d);
}
export const STALLS = [
  { x: 11.2, z: 5.2, turn: -0.5, cloth: "#2f6b5a" },
  { x: 14.2, z: -2.5, turn: -1.05, cloth: "#b3241f" },
  { x: -13.5, z: -7, turn: 0.95, cloth: "#c98a2b" },
  { x: -8.6, z: -12.2, turn: 0.5, cloth: "#2b5f7a" },
  { x: 4.5, z: -14.4, turn: -0.2, cloth: "#8a3357" },
];
const swing = V();
export function createStalls() {
  const clay = new Clay();
  const r = dice(9);
  for (const [i, { x, z, turn, cloth }] of STALLS.entries()) clay.at(x, heightAt(x, z), z, turn, () => stall(clay, cloth, (c, w) => {
    if (i === 0) {
      for (let row = 0; row < 3; row++) { c.box(w - 0.3, 0.05, 0.4, "#b98a5a", { y: 1.18 + row * 0.42, z: -0.68 }); for (let k = 0; k < 6; k++) c.add(loafShape(), (p) => (p.y > 0.08 ? "#c98238" : "#a35a22"), { x: (k - 2.5) * 0.43, y: 1.36 + row * 0.42, z: -0.66, ry: r() * 0.4, s: 0.92 }); }
    } else for (let k = 0; k < 7; k++) c.add(k % 2 ? new THREE.SphereGeometry(0.13, 9, 7) : new THREE.CylinderGeometry(0.11, 0.13, 0.26, 9), ["#c4452f", "#d99a35", "#e9dcc0", "#4f8a6a"][Math.floor(r() * 4)], { x: (k - 3) * 0.38, y: 1.13, z: 0.5 + r() * 0.2 });
  }));
  const boards = new Clay();
  for (let i = 0; i < 5; i++) boards.box(3.02, 0.27, 0.05, i % 2 ? "#6d4a30" : "#7d5638", { y: -(i + 1) * 0.275 });
  boards.box(0.08, 1.36, 0.03, "#4a3222", { x: -1.2, y: -1.375, z: 0.03 }).box(0.08, 1.36, 0.03, "#4a3222", { x: 1.2, y: -1.375, z: 0.03 });
  const flapShape = boards.geometry();
  const wood = paint();
  const group = new THREE.Group();
  group.add(clay.mesh());
  const all = STALLS.map(({ x, z, turn }) => {
    const base = new THREE.Group();
    base.position.set(x, heightAt(x, z), z);
    base.rotation.y = turn;
    const flap = new THREE.Mesh(flapShape, wood);
    flap.position.set(0, 2.36, 0.98);
    base.add(flap);
    group.add(base);
    const one = { base, flap, shut: 0, on: 1, lamp: (to = V()) => base.localToWorld(to.set(0, 2.14, 0.35)), at: (x_, y_, z_, to = V()) => base.localToWorld(to.set(x_, y_, z_)) };
    return one;
  });
  return { group, all, step() { for (const one of all) { one.flap.scale.y = max(0.001, one.shut); one.flap.visible = one.shut > 0.01; } } };
}

/** The counter of the baker: loaves that can be counted, and one old note. */
export function createCounter(stall_) {
  const loaves = new THREE.InstancedMesh(new Clay().add(loafShape(), (p) => (p.y > 0.1 && abs(((p.x * 9) % 1) + (p.x < 0 ? 1 : 0) - 0.5) < 0.16 ? "#f0c98a" : p.y > 0.02 ? "#cd8436" : "#9c541f")).geometry(), paint(), 5);
  loaves.frustumCulled = false;
  stall_.base.add(loaves);
  const m = new THREE.Matrix4();
  return {
    loaves,
    /** How much of every loaf is there. */
    set(shares) {
      shares.forEach((k, i) => loaves.setMatrixAt(i, m.makeScale(k || 0.0001, k || 0.0001, k || 0.0001).setPosition(-0.28 + i * 0.4, 1.12 + (1 - k) * 0.5, 0.7)));
      loaves.instanceMatrix.needsUpdate = true;
    },
  };
}

/** 1929: sacks of wheat, factories that still stand, a string of lamps over a street. Goes when the colour comes. */
export const STRING = 30;
export function createCrash() {
  const group = new THREE.Group();
  const clay = new Clay();
  const r = dice(31);
  const sack = (x, y, z, turn, open) => {
    clay.turned([[0, 0], [0.3, 0.02], [0.37, 0.18], [0.36, 0.5], [0.27, 0.72], [open ? 0.31 : 0.09, 0.8], [open ? 0.33 : 0.13, 0.9]], 12, (p) => (p.y > 0.77 ? "#cdb98f" : "#b9a47a"), { x, y, z, ry: turn, s: [1.15, 1, 0.95] });
    if (open) clay.add(new THREE.SphereGeometry(0.3, 14, 7, 0, PI * 2, 0, PI / 2), () => (r() > 0.4 ? "#e2ac45" : "#c78d2c"), { x, y: y + 0.8, z, s: [1.05, 0.6, 0.95] });
  };
  const ground = (x, z) => heightAt(x, z);
  for (const [x, y, z, open] of [[8.2, 0, 7.6, 1], [9, 0, 7.9, 0], [9.75, 0, 7.6, 1], [8.6, 0, 6.9, 0], [9.4, 0, 6.9, 0], [8.95, 0.8, 7.2, 0], [7.5, 0, 7.1, 0], [7.85, 0.78, 7, 0]]) sack(x, ground(x, z) + y, z, r() * 6, open);
  // Sheaves, bound in the middle
  for (const [x, z, lean] of [[6.45, 7.7, 0.1], [7, 6.7, -0.08], [10.6, 7.7, 0.05]]) {
    for (let i = 0; i < 60; i++) {
      const [a, out] = [r() * PI * 2, r() ** 0.5];
      const point = (wide, y, k = 0) => V(x + cos(a) * out * wide + lean * k, ground(x, z) + y, z + sin(a) * out * wide);
      const line = [point(0.3, 0), point(0.1, 0.5, 0.4), point(0.44 + r() * 0.08, 1.12 + r() * 0.16, 1)];
      for (const k of [0, 1]) {
        const [from, to] = [line[k], line[k + 1]];
        const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), swing.subVectors(to, from).normalize()));
        clay.add(new THREE.CylinderGeometry(0.013, 0.013, from.distanceTo(to), 3), "#d3a24a", { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2, z: (from.z + to.z) / 2, rx: e.x, ry: e.y, rz: e.z });
        if (k) clay.add(new THREE.SphereGeometry(0.05, 5, 4), "#e9b650", { x: to.x, y: to.y, z: to.z, rx: e.x, rz: e.z, s: [0.9, 2.7, 0.9] });
      }
    }
    clay.add(new THREE.TorusGeometry(0.12, 0.03, 5, 14), "#8a6a35", { x: x + lean * 0.4, y: ground(x, z) + 0.5, z, rx: PI / 2 });
  }
  // The street lamps hang on three posts
  const posts = [[-10.5, 6.4], [-1.5, 6.4], [7.5, 6.4]];
  for (const [x, z] of posts) clay.pole(0.09, 0.06, 4.9, "#4a3a2e", { x, y: ground(x, z), z }, 7);
  const bulbs = [];
  for (let i = 0; i < STRING; i++) {
    const t = (i + 0.5) / STRING * 2;
    const k = Math.min(1, Math.floor(t));
    const f = t - k;
    const [a, b] = [posts[k], posts[k + 1]];
    bulbs.push(V(mix(a[0], b[0], f), 4.75 - 4 * f * (1 - f) * 0.75, 6.4));
  }
  for (let k = 0; k < 2; k++) {
    const line = new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => { const f = i / 11; return V(mix(posts[k][0], posts[k + 1][0], f), 4.86 - 4 * f * (1 - f) * 0.75, 6.4); }));
    clay.add(new THREE.TubeGeometry(line, 24, 0.018, 4), "#1c1a19");
  }
  // Two works on the edge of the town. The chimneys give no smoke.
  const far = new Clay();
  for (const [x, z, s] of [[-21, -34, 1], [14, -46, 1.1]]) far.at(x, heightAt(x, z) - 1, z, 0.12, () => {
    for (let i = 0; i < 4; i++) far.box(4, 6, 9, "#5b5552", { x: (i - 1.5) * 4 }).add(new THREE.ExtrudeGeometry(new THREE.Shape([[-2, 0], [2, 0], [2, 2.2]].map(([a, b]) => new THREE.Vector2(a, b))), { depth: 9, bevelEnabled: false }), "#6b6562", { x: (i - 1.5) * 4, y: 6, z: -4.5 });
    for (let i = 0; i < 3; i++) far.pole(0.75, 0.5, 15 + i * 1.5, "#6a5f5a", { x: -5 + i * 4.4, z: -6 }, 14).pole(0.62, 0.62, 0.5, "#4a4340", { x: -5 + i * 4.4, y: 14.4 + i * 1.5, z: -6 }, 14);
    for (let i = 0; i < 8; i++) far.box(1.1, 1.8, 0.1, "#2c2c2f", { x: (i - 3.5) * 1.9, y: 2, z: 4.5 });
  }, s);
  const glow = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.1, 1), new THREE.MeshBasicMaterial(), STRING);
  glow.setColorAt(0, new THREE.Color());
  const m = new THREE.Matrix4();
  bulbs.forEach((at, i) => glow.setMatrixAt(i, m.makeTranslation(at)));
  group.add(clay.mesh(), far.mesh(), glow);
  const on = new Float32Array(STRING).fill(1);
  return { group, bulbs, on, step(time) { for (let i = 0; i < STRING; i++) { const v = on[i] * (0.95 + 0.05 * sin(time * 8 + i * 3)); glow.instanceColor.setXYZ(i, 0.06 + v * 3.2, 0.05 + v * 2.4, 0.045 + v * 1.4); } glow.instanceColor.needsUpdate = true; } };
}
export { RISE, smooth };
