// High on the left she sings. In the paper house next door one window was open the whole night. (Silence Her)
import { pause } from "../slowly.js";
import { THREE } from "../../../shared/together/valley.js";
import { ball, box, CLOTH, lump, piece, plot, stick, thing } from "../kit.js";
import { folk } from "./common.js";

const LILAC = "#cdb6ea";
const CORAL = "#f0664a";
export async function makeLedge() {
  const group = new THREE.Group();
  const AT = { x: -430, z: -315 };
  const ground = plot({ x: -421, z: -315, wide: 46, deep: 34, cell: 0.5, tufts: 9000, seed: 21, level: { x: AT.x, z: AT.z, r: 1.7, y: 99.9, soft: 3.2 } });
  await pause(4);
  group.add(ground.group);
  const amara = await folk(group, { who: "amara", detail: 1.4 }, AT.x, ground.at(AT.x, AT.z) + 0.02, AT.z, -0.2);
  amara.pose("sing", 1, { seconds: 0.01 });

  // The house of the one window: lilac, coral shutters, a gable, as it was cut out of paper
  const all = [];
  const [hx, hz] = [-413.4, -321];
  const hy = ground.at(hx, hz) - 0.4;
  const turn = -0.95; // it looks towards her
  const house = [
    piece(box(5.2, 4.6, 4.6), LILAC, { at: [0, 2.3, 0] }),
    piece(new THREE.CylinderGeometry(3.05, 3.05, 5.2, 3, 1).rotateZ(Math.PI / 2).rotateX(-Math.PI / 6 + Math.PI / 3), LILAC, { at: [0, 5.3, 0], size: [0.99, 0.72, 0.87] }),
    ...[-1, 1].map((s) => piece(box(5.9, 0.16, 3.9), CORAL, { at: [0, 6.06, s * 1.42], turn: [s * 0.79, 0, 0] })),
    piece(box(0.55, 1.6, 0.55), "#7c5aa8", { at: [1.5, 7.2, -0.7] }),
    // The window towards her, open and warm
    piece(box(1.9, 1.7, 0.1), "#c9682c", { at: [-0.4, 2.75, 2.31], glow: 0.8 }), piece(box(1.9, 0.5, 0.11), "#ffb45e", { at: [-0.4, 3.35, 2.315], glow: 0.9 }),
    ...[-1, 1].map((s) => piece(box(0.95, 1.8, 0.07), CORAL, { at: [-0.4 + s * 1.4, 2.75, 2.55], turn: [0, s * -0.5, 0] })),
    piece(box(2.3, 0.12, 0.5), "#f6e6d2", { at: [-0.4, 1.82, 2.5] }),
    ...[[-0.95, 0], [0.95, 0]].map(([x]) => piece(box(0.12, 1.9, 0.16), "#f6e6d2", { at: [-0.4 + x, 2.75, 2.36] })),
    piece(box(2.1, 0.12, 0.16), "#f6e6d2", { at: [-0.4, 3.66, 2.36] }),
    ...Array.from({ length: 7 }, (_, i) => piece(lump(0.16, 0.5, i, 1), i % 3 ? "#e8536a" : "#f7d06a", { at: [-1.35 + i * 0.32, 2.02, 2.62] })),
    piece(box(1.0, 2.1, 0.1), "#6b3f86", { at: [1.75, 1.05, 2.32] }),
  ];
  for (const one of house) one.rotateY(turn).translate(hx, hy, hz);
  all.push(...house);
  // Somebody small sings back
  const child = await folk(group, { seed: 12, child: true }, hx + Math.sin(turn) * 1.75 - Math.cos(turn) * 0.4, hy + 1.72, hz + Math.cos(turn) * 1.75 + Math.sin(turn) * 0.4, turn);
  child.pose("sing", 1, { seconds: 0.01 });

  // Paper flags from her pole to the house
  const [px, pz] = [-427.4, -322.4];
  const pole = [px, ground.at(px, pz), pz];
  all.push(stick([pole[0], pole[1] - 0.3, pole[2]], [pole[0], pole[1] + 4.4, pole[2]], 0.05, "#6d4b34"), piece(ball(0.1, 1), "#f0b13c", { at: [pole[0], pole[1] + 4.45, pole[2]] }));
  const from = [pole[0], pole[1] + 4.3, pole[2]];
  const to = [hx - 2.6, hy + 5.0, hz + 0.6];
  const flag = new THREE.BufferGeometry();
  flag.setAttribute("position", new THREE.Float32BufferAttribute([-0.24, 0, 0, 0.24, 0, 0, 0, -0.62, 0], 3));
  let last;
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    const next = [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t - Math.sin(t * Math.PI) * 1.5, from[2] + (to[2] - from[2]) * t];
    if (last) {
      all.push(stick(last, next, 0.012, "#d8cbb8"));
      all.push(piece(flag, [CORAL, "#f7c65a", LILAC, "#f79a9a", "#7c5aa8"][i % 5], { at: next, turn: [0, -Math.atan2(to[2] - from[2], to[0] - from[0]), 0], kind: CLOTH, swing: ([, y]) => -y * 0.16 }));
    }
    last = next;
  }
  // The rock she stands on
  all.push(piece(lump(2.5, 0.35, 4, 4, 0.55), "#6f6862", { at: [AT.x + 0.5, ground.at(AT.x, AT.z) - 1.42, AT.z + 0.3] }), piece(lump(1.1, 0.4, 9, 3, 0.6), "#7d746b", { at: [AT.x + 2.6, ground.at(AT.x + 2.6, AT.z + 1.6) - 0.1, AT.z + 1.6] }));
  await pause(4);
  group.add(thing(all));
  // Those who sing with her, further down
  const crowd = [[-422.6, -317.2, -1.7], [-421.4, -318.6, -1.75], [-420.2, -316.4, -1.7], [-419.0, -318.2, -1.7], [-423.2, -315.6, -1.7], [-418.2, -315.4, -1.8]].map(([x, z, turn_]) => ({ x, y: ground.at(x, z), z, turn: turn_ }));
  return {
    name: "ledge", group, crowd,
    shots: [[-436.6, 101.5, -316.7, -424.5, 102.0, -316.9, 40], [-437.4, 101.7, -316.4, -426.6, 102.3, -315.3, 58]],
    drift: [0.8, -0.1, 0.9],
    sun: { az: 1.18, el: 0.24 },
    focus: { x: -385, z: -315, y: 95, wide: 130, deep: 900 },
    spots: [{ id: "silence", at: (v) => amara.head(v), size: 1, isOver: true }],
    persons: [amara, child],
    amara,
  };
}
