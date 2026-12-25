// Boxes, tubes and roofs in one geometry. `kind` tells the shader what a part is made of.
import * as THREE from "three";

export function builder() {
  const places = [];
  const normals = [];
  const kinds = [];
  const add = (geometry, kind) => {
    const flat = geometry.index ? geometry.toNonIndexed() : geometry;
    places.push(...flat.attributes.position.array);
    normals.push(...flat.attributes.normal.array);
    for (let i = 0; i < flat.attributes.position.count; i++) kinds.push(kind);
  };
  return {
    /** x and z are the middle, y is where it stands. */
    box: (kind, x, y, z, w, h, d) => add(new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z), kind),
    tube: (kind, x, y, z, low, high, h, sides = 20) => add(new THREE.CylinderGeometry(high, low, h, sides).translate(x, y + h / 2, z), kind),
    /** A gable that looks to the south. */
    gable(kind, x, y, z, w, h, d) {
      const shape = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
      add(new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false }).translate(x, y, z - d / 2), kind);
    },
    add,
    done() {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(places, 3));
      geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
      geometry.setAttribute("kind", new THREE.Float32BufferAttribute(kinds, 1));
      return geometry;
    },
  };
}
