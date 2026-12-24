// Glowing lines, as wide on every screen.
import * as THREE from "three";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { add, mats, phone } from "./stage.js";

export function wire(c, w = 3) {
  const m = new LineMaterial({ color: c, linewidth: w * (phone ? 0.7 : 1), side: THREE.DoubleSide, ...add, opacity: 1 });
  mats.push(m);
  const l = new LineSegments2(new LineSegmentsGeometry(), m);
  l.frustumCulled = false;
  l.set = (P) => {
    l.geometry.dispose();
    l.geometry = new LineSegmentsGeometry();
    l.geometry.setPositions(P);
    return l;
  };
  l.loop = (Q, z = 0, close = true) => {
    const o = [];
    for (let i = 0; i < Q.length - (close ? 0 : 1); i++) {
      const a = Q[i],
        b = Q[(i + 1) % Q.length];
      o.push(a[0], a[1], a[2] ?? z, b[0], b[1], b[2] ?? z);
    }
    return l.set(o);
  };
  return l;
}
