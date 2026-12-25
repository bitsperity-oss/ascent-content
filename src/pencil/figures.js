// The people at the ends of the threads. The figures of the series, each dressed for a job, with a tool in the hand, caught in two moments of the
// work: between the two they move. So a figure is one piece of geometry, and hundreds of them can work at once.
import * as THREE from "three";
import { createPerson } from "../../shared/together/people.js";
import { M, build } from "./kit.js";

const HEADS = { helmet: { head: "beanie", hair: "none" }, cap: { head: "cap", hair: "short" }, straw: { head: "hat", hair: "bob" }, wool: { head: "beanie", hair: "bob", scarf: true }, scarf: { head: "scarf", hair: "none" }, chef: { head: "toque", hair: "none", apron: true }, captain: { head: "cap", hair: "bob", buttons: true, piping: true }, long: { head: "none", hair: "long" }, bun: { head: "none", hair: "bun", apron: true }, "-": { head: "none", hair: "short", glasses: true, apron: true } };
const HATS = { helmet: "#e8a41c", cap: "#4a4238", straw: "#dcb768", wool: "#b8432e", scarf: "#c9713f", chef: "#f6efe0", captain: "#23374f", long: "#c9a05a", bun: "#c9a05a", "-": "#c9a05a" };
/** arms: what the arms do in both moments. tool: how far the tool leans forward in both. */
const ACTS = {
  strike: [{ pose: "stand", over: "lift", k: 0.62, lean: -0.5 }, { pose: "bow", k0: 0.32, over: "reach", k: 0.75, lean: 1.75 }],
  stir: [{ pose: "stand", over: "write", k: 1, lean: 0.3 }, { pose: "stand", over: "write", k: 1, lean: 0.55, later: 0.45 }],
  look: [{ pose: "look", lean: 0 }, { pose: "stand", lean: 0.05 }],
  wave: [{ pose: "sing", over: "wave", k: 1, lean: 0 }, { pose: "sing", over: "wave", k: 1, lean: 0, later: 0.22 }],
  walk: [{ pose: "walk", lean: 0, later: 1.0 }, { pose: "walk", lean: 0, later: 1.52 }],
  idle: [{ pose: "stand", over: "reach", k: 0.45, lean: 0.1 }, { pose: "stand", over: "reach", k: 0.55, lean: 0.18, later: 1 }],
};
// Tools: the hand holds them at 0, 0, 0, they point up.
const [OAK, STEEL, INK, RED] = ["#b98a50", "#b9bcc0", "#2d2b2c", "#b8432e"];
const TOOLS = {
  hammer: (k) => (k.rod(OAK, M.wood, 0.018, 0.018, 0.42, 0, -0.1, 0, { around: 8 }), k.box("#55585d", M.iron, 0.07, 0.08, 0.2, 0, 0.28, 0)),
  axe: (k) => (k.rod(OAK, M.wood, 0.02, 0.02, 0.72, 0, -0.2, 0, { around: 8 }), k.cut(STEEL, M.steel, [[0, 0], [0.2, -0.05], [0.23, 0.13], [0, 0.09]], 0.03, 0, 0.38, 0, { r: [0, -Math.PI / 2, 0], edge: 0.01 })),
  pick: (k) => (k.rod(OAK, M.wood, 0.02, 0.02, 0.76, 0, -0.2, 0, { around: 8 }), k.wire("#55585d", M.iron, [[0, 0.44, -0.3], [0, 0.54, 0], [0, 0.44, 0.3]], 0.026)),
  spade: (k) => (k.rod(OAK, M.wood, 0.018, 0.018, 0.95, 0, -0.42, 0, { around: 8 }), k.cut("#767b80", M.iron, [[-0.1, 0], [0.1, 0], [0.09, 0.24], [0, 0.3], [-0.09, 0.24]], 0.015, 0, 0.5, 0, { edge: 0.006 })),
  stick: (k) => k.rod(OAK, M.wood, 0.018, 0.022, 1.35, 0, -0.72, 0, { around: 8 }),
  wrench: (k) => (k.box(STEEL, M.steel, 0.045, 0.34, 0.02, 0, -0.06, 0), k.ring(STEEL, M.steel, 0.05, 0.02, 0, 0.32, 0, { arc: 4.6, r: [0, 0, 0.6] })),
  basket: (k) => (k.lathe("#b98a50", M.cloth, [[0, 0], [0.13, 0], [0.18, 0.17], [0.16, 0.17], [0.12, 0.03]], 0, -0.28, 0.04), k.ring("#8a6236", M.wood, 0.15, 0.012, 0, -0.11, 0.04, { arc: Math.PI }), [0, 1, 2, 3, 4, 5, 6].forEach((i) => k.ball(["#b8432e", "#e8a41c"][i % 2], M.gloss, 0.045, Math.cos(i * 2.4) * 0.08, -0.12, 0.04 + Math.sin(i * 2.4) * 0.08, { fine: 8 }))),
  cup: (k) => (k.lathe("#f6efe0", M.gloss, [[0, 0], [0.04, 0], [0.055, 0.1], [0.048, 0.1], [0.035, 0.015]], 0, -0.02, 0.03), k.rod("#3a1f10", M.gloss, 0.046, 0.046, 0.006, 0, 0.055, 0.03)),
  ladle: (k) => (k.rod(STEEL, M.steel, 0.01, 0.01, 0.4, 0, -0.32, 0, { around: 7 }), k.ball(STEEL, M.steel, 0.06, 0, -0.34, 0.04, { fine: 10 })),
  lantern: (k) => (k.ring(INK, M.iron, 0.05, 0.008, 0, -0.02, 0), k.rod(INK, M.iron, 0.05, 0.06, 0.03, 0, -0.09, 0), k.rod("#ffd98c", M.glow, 0.045, 0.045, 0.11, 0, -0.2, 0, { around: 10 }), k.rod(INK, M.iron, 0.06, 0.06, 0.025, 0, -0.22, 0)),
  book: (k) => (k.box(RED, M.cloth, 0.2, 0.015, 0.26, 0, 0, 0.08), k.box("#f6efe0", M.plain, 0.185, 0.03, 0.245, 0, 0.015, 0.08, { round: 0.003 })),
  brush: (k) => (k.rod(OAK, M.wood, 0.01, 0.014, 0.24, 0, -0.04, 0, { around: 7 }), k.rod(STEEL, M.steel, 0.02, 0.022, 0.05, 0, 0.2, 0), k.lump("#e8a41c", M.gloss, 0.03, 0, 0.28, 0, { s: [1, 1.6, 0.6], fine: 1 })),
  sack: (k) => k.lump("#c9ab78", M.cloth, 0.2, 0.12, 0.18, -0.12, { s: [1.5, 0.8, 0.9], r: [0, 0.5, 0], bumps: 0.12 }),
  case: (k) => (k.box("#7a4a2c", M.gloss, 0.1, 0.24, 0.34, 0, -0.3, 0), k.ring("#7a4a2c", M.gloss, 0.05, 0.01, 0, -0.06, 0, { r: [0, Math.PI / 2, 0], arc: Math.PI })),
  jar: (k) => (k.rod("#e0a83a", M.glass, 0.06, 0.06, 0.12, 0, -0.04, 0.05), k.rod("#f6efe0", M.cloth, 0.066, 0.066, 0.025, 0, 0.08, 0.05)),
  pencil: (k) => (k.rod("#e8a41c", M.gloss, 0.014, 0.014, 0.3, 0, -0.08, 0, { around: 6 }), k.rod("#e2b98a", M.wood, 0.0, 0.014, 0.05, 0, -0.13, 0, { around: 6 }), k.rod(RED, M.plain, 0.014, 0.014, 0.03, 0, 0.22, 0)),
  knife: (k) => (k.rod(INK, M.wood, 0.016, 0.016, 0.12, 0, -0.05, 0, { around: 8 }), k.cut(STEEL, M.steel, [[-0.018, 0], [0.018, 0], [0.018, 0.18], [-0.018, 0.24]], 0.006, 0, 0.07, 0, { edge: 0.002 })),
  trowel: (k) => (k.rod(OAK, M.wood, 0.016, 0.016, 0.12, 0, -0.05, 0, { around: 8 }), k.cut(STEEL, M.steel, [[-0.08, 0], [0.08, 0], [0, 0.22]], 0.008, 0, 0.1, 0, { edge: 0.002 })),
};
const tools = {};
const toolOf = (name) => TOOLS[name] && (tools[name] ??= build((k) => void TOOLS[name](k)));
const quiet = new THREE.MeshBasicMaterial();
const v = new THREE.Vector3();
const hand = new THREE.Vector3();
const lean = new THREE.Matrix4();
const bone = new THREE.Matrix4();

/** One figure as geometry, in both moments: position and position2. */
export function figure({ id, hat, tool, act, hue }, detail) {
  const seed = [...id].reduce((sum, letter) => sum * 31 + letter.charCodeAt(0), 7) % 9973;
  const person = createPerson({
    seed, detail, material: quiet,
    look: { satchel: false, stick: false, cup: false, roll: false, shawl: false, hunch: 0.08, garment: act === "strike" ? "jacket" : seed % 3 ? "coat" : "dress", hem: act === "strike" ? 0.74 : 0.5, ...HEADS[hat] },
    colors: { coat: hue, accent: HATS[hat], trim: "#d9a441" },
  });
  const { mesh, group } = person;
  const source = mesh.geometry;
  const count = source.attributes.position.count;
  const extra = toolOf(tool);
  const more = extra?.attributes.position.count ?? 0;
  const all = count + more;
  const [one, two, normal, tone, surf] = [new Float32Array(all * 3), new Float32Array(all * 3), new Float32Array(all * 3), new Float32Array(all * 3), new Float32Array(all * 4)];
  const [at, turned, index, weight] = [source.attributes.position, source.attributes.normal, source.attributes.skinIndex, source.attributes.skinWeight];
  ACTS[act].forEach((moment, m) => {
    const out = m ? two : one;
    person.pose(moment.pose, moment.k0 ?? 1, { seconds: 0.01 });
    person.over(moment.over ?? null, moment.k ?? 1, { seconds: 0.01 });
    person.speed = 1.2;
    for (let t = 0; t < 1.2 + (moment.later ?? 0); t += 1 / 20) person.update(1 / 20);
    group.updateMatrixWorld(true);
    const { bones, boneInverses } = mesh.skeleton;
    const matrices = bones.map((b, i) => bone.multiplyMatrices(b.matrixWorld, boneInverses[i]).toArray());
    for (let i = 0; i < count; i++) {
      const [x, y, z] = [at.getX(i), at.getY(i), at.getZ(i)];
      const [a, b, c] = [turned.getX(i), turned.getY(i), turned.getZ(i)];
      for (let j = 0; j < 4; j++) {
        const w = weight.getComponent(i, j);
        if (w < 0.004) continue;
        const e = matrices[index.getComponent(i, j)];
        for (let r = 0; r < 3; r++) {
          out[i * 3 + r] += w * (e[r] * x + e[4 + r] * y + e[8 + r] * z + e[12 + r]);
          if (!m) normal[i * 3 + r] += w * (e[r] * a + e[4 + r] * b + e[8 + r] * c);
        }
      }
    }
    if (more) {
      person.hand("right", hand);
      lean.makeRotationX(moment.lean).setPosition(hand);
      for (let i = 0; i < more; i++) {
        v.fromBufferAttribute(extra.attributes.position, i).applyMatrix4(lean).toArray(out, (count + i) * 3);
        if (!m) v.fromBufferAttribute(extra.attributes.normal, i).transformDirection(lean).toArray(normal, (count + i) * 3);
      }
    }
  });
  for (let i = 0; i < count; i++) {
    tone.set([source.attributes.color.getX(i), source.attributes.color.getY(i), source.attributes.color.getZ(i)], i * 3);
    surf.set([0.82, 0, 10, 0], i * 4);
  }
  if (more) {
    tone.set(extra.attributes.tone.array, count * 3);
    surf.set(extra.attributes.surf.array, count * 4);
  }
  // Without the lantern, which is the last piece of the figure.
  const list = Array.from(source.index.array).slice(0, source.drawRange.count === Infinity ? undefined : source.drawRange.count);
  for (let i = 0; i < more; i++) list.push(count + i);
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setIndex(list);
  geometry.setAttribute("position", new THREE.BufferAttribute(one, 3));
  geometry.setAttribute("position2", new THREE.BufferAttribute(two, 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(normal, 3));
  geometry.setAttribute("tone", new THREE.BufferAttribute(tone, 3));
  geometry.setAttribute("surf", new THREE.BufferAttribute(surf, 4));
  person.dispose();
  return geometry;
}
