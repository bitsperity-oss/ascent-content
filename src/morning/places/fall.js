// The end of the gorge: the water of The Last Drop, the mark that it never goes beyond, and people who all keep the same book (The Stone at the Bottom of the Sea).
import { pause } from "../slowly.js";
import { PLACES, THREE } from "../../../shared/together/valley.js";
import { box, CLOTH, piece, plot, rod, SHINY, thing } from "../kit.js";
import { folk } from "./common.js";

const RIM = { x: -31, z: -1062 };
const EYE = { x: -36.2, z: -1057.6 };

/** An open book. The same lines on the same page, whoever holds it. */
function book() {
  const page = ([x, y, z], [, , at]) => {
    const line = Math.floor((at + 0.13) / 0.026);
    if (line === 4) return "#e8b93a";
    return Math.abs((at + 0.13) / 0.026 - line - 0.5) < 0.16 && Math.abs(x) < 0.075 ? "#6d655a" : "#f6efdf";
  };
  return [-1, 1].flatMap((s) => [
    piece(box(0.2, 0.014, 0.27), "#24507a", { at: [s * 0.1, -0.012 + 0.018, 0], turn: [0, 0, s * 0.2], kind: CLOTH }),
    piece(new THREE.PlaneGeometry(0.185, 0.25, 1, 60).rotateX(-Math.PI / 2), page, { at: [s * 0.099, 0.036, 0], turn: [0, 0, s * 0.2], glow: 0.35 }),
  ]);
}

export async function makeFall() {
  const group = new THREE.Group();
  const ground = plot({ x: -48, z: -1058, wide: 46, deep: 40, cell: 0.6, up: 0.4, tufts: 6000, seed: 52, level: { x: RIM.x - 5, z: RIM.z + 3, r: 5, y: 199.5, soft: 7 } });
  await pause(4);
  group.add(ground.group);
  const { waterfall } = PLACES;
  // The measure: 21 parts, and the last of them is almost full.
  const all = [];
  const [mx, mz, low, high] = [waterfall.x + 35, waterfall.z + 24, 92, 256];
  const part = (high - low) / 21;
  all.push(piece(rod(2.5, part * 20, 2.5, 20), "#cfe4f2", { at: [mx, low, mz], kind: SHINY, glow: 0.5 }), piece(new THREE.CylinderGeometry(3.4, 3.4, 2.6, 24), "#ffc65a", { at: [mx, high, mz], glow: 1.6 }));
  for (let i = 0; i <= 21; i++) all.push(piece(new THREE.TorusGeometry(2.9, 0.22, 6, 26).rotateX(Math.PI / 2), i % 7 ? "#8794a8" : "#ffd58c", { at: [mx, low + i * part, mz], glow: i % 7 ? 0.1 : 0.7 }));
  for (let i = 0; i < 4; i++) all.push(piece(rod(0.2, high - low, 0.2, 6), "#7f8ba0", { at: [mx + Math.cos(i * 1.57 + 0.4) * 2.9, low, mz + Math.sin(i * 1.57 + 0.4) * 2.9] }));
  group.add(thing(all, { near: false }));

  const persons = [];
  const books = [];
  // They stand before the water and hold them out: whoever compares them finds the same.
  const isTall = innerWidth < innerHeight * 0.95;
  const stand = isTall ? [[-0.8, 4.5, 0.12, { who: "ida" }], [0.9, 5.0, -0.2, { seed: 72 }]] : [[-1.95, 4.3, 0.35, { seed: 60 }], [-0.95, 4.9, 0.18, { who: "ida" }], [2.1, 4.3, -0.3, { seed: 72 }]];
  for (const [aside, far, turn, who] of stand) {
    const [x, z] = [EYE.x + 0.124 * far + 0.992 * aside, EYE.z - 0.992 * far + 0.124 * aside];
    const one = await folk(group, who, x, ground.at(x, z), z, turn);
    one.pose("stand", 1, { seconds: 0.01 });
    const open = thing(book());
    open.rotation.x = 1.2;
    open.position.set(0, 0.1, 0.08);
    open.scale.setScalar(1.55);
    const held = new THREE.Group();
    held.add(open);
    one.hold(held, "both");
    persons.push(one);
    books.push(one);
  }
  const y = ground.at(-35.4, -1058.4);
  return {
    name: "fall", group, crowd: [],
    shots: [[EYE.x, y + 1.5, -1057.6, -14, 212, -1234, 48], [EYE.x, y + 1.5, -1057.6, -15, 206, -1234, 62], [EYE.x, y + 1.5, -1057.6, -14, 203, -1234, 52]],
    drift: [0.4, 0.15, -0.5],
    sun: { az: 2.25, el: 0.42 },
    focus: { x: -10, z: -1150, y: 170, wide: 170, deep: 900 },
    mist: 0.45, tone: 1.6,
    persons,
    /** The top of the measure, the middle of the water, a book. */
    mark: (v) => v.set(mx, high + 4, mz),
    water: (v) => v.set(waterfall.x, 236, waterfall.z + 8),
    book: (v) => books[1].head(v),
  };
}
