// What is built here is put together from simple bodies and painted point by point, and becomes one mesh.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { dress } from "../../../shared/together/people.js";

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export function dice(seed) {
  let a = (seed * 7919) ^ 0x9e3779b9;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** The paint of everything that is built. `rim` is how strongly the light catches an edge from behind. */
export const paint = (options = {}) => dress(new THREE.MeshLambertMaterial({ vertexColors: true, ...options.material }), { rim: 1.3, carve: 0.15, wrap: 0.25, ...options });

const tint = new THREE.Color();
const [p, n] = [V(), V()];
export class Clay {
  parts = [];
  frame = new THREE.Matrix4();
  /** Everything added inside fn stands at this place. */
  at(x, y, z, turn, fn, size = 1) {
    const before = this.frame;
    this.frame = before.clone().multiply(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), turn), V(size, size, size)));
    fn(this);
    this.frame = before;
    return this;
  }
  /** color: a colour, or a function of (place, normal) in the body's own space that gives one. */
  add(geometry, color, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1 } = {}) {
    const one = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    const { position, normal } = one.attributes;
    const colors = new Float32Array(position.count * 3);
    for (let i = 0; i < position.count; i++) {
      if (typeof color === "function") tint.set(color(p.fromBufferAttribute(position, i), n.fromBufferAttribute(normal, i), i));
      else tint.set(color);
      colors.set([tint.r, tint.g, tint.b], i * 3);
    }
    for (const name of Object.keys(one.attributes)) if (name !== "position" && name !== "normal") one.deleteAttribute(name);
    one.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const size = Array.isArray(s) ? V(...s) : V(s, s, s);
    one.applyMatrix4(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), size)).applyMatrix4(this.frame);
    this.parts.push(one);
    return this;
  }
  box(w, h, d, color, at = {}) {
    // Stands on its place instead of hanging in it.
    return this.add(new THREE.BoxGeometry(w, h, d), color, { ...at, y: (at.y ?? 0) + (at.rx || at.rz ? 0 : h / 2) });
  }
  pole(r0, r1, h, color, at = {}, sides = 10) {
    return this.add(new THREE.CylinderGeometry(r1, r0, h, sides), color, { ...at, y: (at.y ?? 0) + (at.rx || at.rz ? 0 : h / 2) });
  }
  /** points: [[radius, height], ...] from bottom to top. */
  turned(points, sides, color, at) {
    const body = new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(Math.max(0.0001, r), y)), sides);
    return this.add(body, color, at);
  }
  /** A roof with two slopes over w times d, h high, thick enough for snow. */
  gable(w, h, d, color, at = {}) {
    const shape = new THREE.Shape([[-w / 2, 0], [w / 2, 0], [0, h]].map(([x, y]) => new THREE.Vector2(x, y)));
    return this.add(new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2), color, at);
  }
  geometry() {
    const whole = mergeGeometries(this.parts);
    for (const part of this.parts) part.dispose();
    return whole;
  }
  mesh(material = paint()) {
    return new THREE.Mesh(this.geometry(), material);
  }
}
