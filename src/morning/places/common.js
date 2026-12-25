// What several places need: people, a boat, a house of logs, a writing on a surface.
import { createPerson } from "../../../shared/together/people.js";
import { THREE, tube } from "../../../shared/together/valley.js";
import { pause } from "../slowly.js";
import { box, lathe, piece, stick, WOOD } from "../kit.js";

const v = new THREE.Vector3();
/** Somebody at a spot. Everything of people belongs to the eye close by. */
export async function folk(group, options, x, y, z, turn) {
  await pause(4);
  const one = createPerson({ detail: 1.1, ...options });
  one.group.position.set(x, y, z);
  one.group.rotation.y = turn;
  one.group.traverse((o) => o.layers.set(1));
  group.add(one.group);
  return one;
}
export const headOf = (one) => () => one.head(v);

/** A sheet to write or draw on. */
export function sheet(w, h, draw) {
  const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.NoColorSpace;
  texture.anisotropy = 8;
  const again = () => {
    const pen = canvas.getContext("2d");
    pen.clearRect(0, 0, w, h);
    draw(pen, w, h);
    texture.needsUpdate = true;
  };
  again();
  return { texture, again };
}

/** A rowing boat, 5.4 metres long, its bow towards -z. */
export function boat(tint = "#8a5a34") {
  const [LONG, rows] = [2.7, []];
  for (let i = 0; i <= 20; i++) {
    const t = (i / 20) * 2 - 1;
    const wide = 0.72 * (1 - Math.abs(t) ** 2.6) ** 0.7 + 0.02;
    const rise = 0.46 + 0.34 * t * t * (t < 0 ? 1.4 : 1);
    rows.push(Array.from({ length: 9 }, (_, k) => {
      const a = (k / 8) * 2 - 1;
      return [Math.sign(a) * wide * Math.abs(a) ** 0.6, -0.18 + 0.24 * t * t + (rise + 0.18 - 0.24 * t * t) * Math.abs(a) ** 2, t * LONG];
    }));
  }
  const index = [];
  for (let i = 0; i < 20; i++) for (let k = 0; k < 8; k++) index.push(i * 9 + k, i * 9 + k + 9, i * 9 + k + 1, i * 9 + k + 1, i * 9 + k + 9, i * 9 + k + 10);
  const hull = new THREE.BufferGeometry();
  hull.setAttribute("position", new THREE.Float32BufferAttribute(rows.flat(2), 3));
  hull.setIndex(index);
  hull.computeVertexNormals();
  return [
    piece(hull, tint, { kind: WOOD }),
    piece(box(1.2, 0.05, 0.28), "#b98a55", { at: [0, 0.2, 0.3], kind: WOOD }),
    piece(box(0.9, 0.05, 0.28), "#b98a55", { at: [0, 0.24, -1.2], kind: WOOD }),
    ...[0, 8].map((k) => piece(tube(rows.map((row) => row[k]), 0.04, 0.04, 6), "#d9b98a", { kind: WOOD })),
    ...[-1, 1].map((k) => stick([k * 0.3, 0.3, -1.4], [k * 0.45, 0.34, 1.3], 0.03, "#c9a06a")),
  ];
}
export const pot = (line, tint, more) => piece(lathe(line, 18), tint, more);
