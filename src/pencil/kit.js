// A small carpenter's box: rounded blocks, turned pieces, bent wire. A thing is put together from them and becomes one piece of geometry
// that carries its own colours and materials.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** What a surface is made of: [roughness, metal, pattern]. */
export const M = {
  plain: [0.72, 0, 0], wood: [0.66, 0, 1], leaf: [0.8, 0, 2], cloth: [0.92, 0, 3], brick: [0.88, 0, 4], paint: [0.42, 0, 7], gloss: [0.24, 0, 7],
  steel: [0.34, 1, 0], brass: [0.26, 1, 0], iron: [0.55, 0.85, 0], glass: [0.06, 0, 5], glow: [0.5, 0, 6], rough: [0.95, 0, 8], fur: [0.95, 0, 9],
};
const color = new THREE.Color();
const spin = new THREE.Matrix4();
const place = new THREE.Matrix4();
const angles = new THREE.Euler();

export function build(make) {
  const [at, normal, tone, surf] = [[], [], [], []];
  const v = new THREE.Vector3();
  function add(geometry, hue, made, x, y, z, { r = [0, 0, 0], s = 1, tint = 0, shade = 0 } = {}) {
    const flat = geometry.index ? geometry.toNonIndexed() : geometry;
    const scale = Array.isArray(s) ? s : [s, s, s];
    place.makeTranslation(x, y, z).multiply(spin.makeRotationFromEuler(angles.set(...r))).scale(v.set(...scale));
    const normals = new THREE.Matrix3().getNormalMatrix(place);
    const [p, n] = [flat.attributes.position, flat.attributes.normal];
    color.setStyle(hue);
    flat.computeBoundingBox();
    const [low, high] = [flat.boundingBox.min.y, flat.boundingBox.max.y];
    for (let i = 0; i < p.count; i++) {
      // A little darker towards the foot of each piece, as if light came from above.
      const k = 1 - shade * (1 - (p.getY(i) - low) / (high - low || 1));
      v.fromBufferAttribute(p, i).applyMatrix4(place);
      at.push(v.x, v.y, v.z);
      v.fromBufferAttribute(n, i).applyMatrix3(normals).normalize();
      normal.push(v.x, v.y, v.z);
      tone.push(color.r * k, color.g * k, color.b * k);
      surf.push(...made, tint);
    }
    geometry.dispose();
  }
  const kit = {
    add,
    /** A block standing on y. */
    box: (hue, made, w, h, d, x = 0, y = 0, z = 0, { round = Math.min(w, h, d) * 0.12, ...o } = {}) => add(new RoundedBoxGeometry(w, h, d, 2, round).translate(0, h / 2, 0), hue, made, x, y, z, o),
    /** A turned piece from below to above: radius below, radius above, height. */
    rod: (hue, made, a, b, h, x = 0, y = 0, z = 0, { around = 20, open = false, ...o } = {}) => add(new THREE.CylinderGeometry(b, a, h, around, 1, open).translate(0, h / 2, 0), hue, made, x, y, z, o),
    ball: (hue, made, r, x = 0, y = 0, z = 0, { fine = 16, ...o } = {}) => add(new THREE.SphereGeometry(r, fine, Math.ceil(fine * 0.7)), hue, made, x, y, z, o),
    /** Turned on the lathe: [radius, height] from below. */
    lathe: (hue, made, points, x = 0, y = 0, z = 0, { around = 28, ...o } = {}) => add(new THREE.LatheGeometry(points.map(([r, h]) => new THREE.Vector2(r, h)), around), hue, made, x, y, z, o),
    ring: (hue, made, wide, thick, x = 0, y = 0, z = 0, { arc = Math.PI * 2, around = 28, ...o } = {}) => add(new THREE.TorusGeometry(wide, thick, 8, around, arc), hue, made, x, y, z, o),
    /** A wire or a branch through points. */
    wire: (hue, made, points, thick, { steps = 20, around = 7, ...o } = {}) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), steps, thick, around), hue, made, 0, 0, 0, o),
    /** A flat piece cut from a sheet: points [x, y], thickness. */
    cut: (hue, made, points, thick, x = 0, y = 0, z = 0, { edge = 0.02, ...o } = {}) =>
      add(new THREE.ExtrudeGeometry(new THREE.Shape(points.map(([a, b]) => new THREE.Vector2(a, b))), { depth: thick, bevelEnabled: edge > 0, bevelSize: edge, bevelThickness: edge, bevelSegments: 1, curveSegments: 8 }).translate(0, 0, -thick / 2), hue, made, x, y, z, o),
    /** A stone or a bush: a ball that is not round. */
    lump: (hue, made, r, x = 0, y = 0, z = 0, { seed = 1, bumps = 0.25, fine = 2, flat = false, ...o } = {}) => {
      const g = new THREE.IcosahedronGeometry(r, fine);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const k = 1 + bumps * Math.sin(v.x * (3.1 / r) + seed * 5) * Math.sin(v.y * (2.7 / r) + seed * 3) * Math.cos(v.z * (3.3 / r) + seed);
        p.setXYZ(i, v.x * k, v.y * k, v.z * k);
      }
      if (flat) g.computeVertexNormals();
      else {
        for (let i = 0; i < p.count; i++) g.attributes.normal.setXYZ(i, ...v.fromBufferAttribute(p, i).normalize().toArray());
      }
      add(g, hue, made, x, y, z, o);
    },
  };
  make(kit);
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  geometry.setAttribute("tone", new THREE.Float32BufferAttribute(tone, 3));
  geometry.setAttribute("surf", new THREE.Float32BufferAttribute(surf, 4));
  return geometry;
}
