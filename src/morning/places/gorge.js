// The gorge: Nora's table with the drawing and the pencil (Nobody Can Make This), the bridge that came of it (Give It Gravity), the thread of water (The Last Drop).
import { pause } from "../slowly.js";
import { paint, PLACES, randomOf, THREE } from "../../../shared/together/valley.js";
import { BEAMS, deckAt, HALF, WIDTH } from "../../gravity/bridge/model.js";
import { createBridge } from "../../gravity/bridge/wood.js";
import { box, lump, piece, plot, rgb, rod, SHINY, stick, thing, WOOD } from "../kit.js";
import { folk, sheet } from "./common.js";

/** Where it stands: the middle, turned a little so that both ends meet the rock at the same height. */
const AT = { x: -55, y: 92.05, z: -442 };
const TURN = -0.35;
export const LONG = HALF * 2;
/** A place on the way over it. t from 0 in the west to 1 in the east, aside in metres. */
export function deck(t, aside = 0) {
  const along = (t - 0.5) * LONG;
  return { x: AT.x + Math.cos(TURN) * along - Math.sin(TURN) * aside, y: AT.y + deckAt(Math.min(HALF, Math.abs(along))), z: AT.z + Math.sin(TURN) * along + Math.cos(TURN) * aside };
}
/** Which way somebody looks who walks east (1) or west (-1). */
export const along = (way) => (way * Math.PI) / 2 - TURN;

/** Nora's bridge as it was drawn in `gravity`, in the light of the valley. Its grain runs along every beam. */
function bridge() {
  const wood = createBridge({ time: { value: 0 }, noise: { value: null } }).geometry.toNonIndexed();
  const { grain, piece: which } = wood.attributes;
  const LARCH = ["#bf9468", "#ac8158", "#c9a277", "#9b7350"];
  const one = piece(wood, "#c98f55", { kind: WOOD });
  const { rest, tint } = one.attributes;
  for (let i = 0; i < rest.count; i++) {
    const key = which.getX(i);
    rest.setXYZ(i, grain.getY(i) + key * 9, grain.getX(i) + key * 31, grain.getZ(i));
    const [r, g, b] = rgb(LARCH[Math.floor(key * 3.99)]);
    tint.setXYZ(i, r, g, b);
  }
  const all = [one];
  // It stands on stone on both sides.
  const random = randomOf(6);
  for (const side of [-1, 1]) for (let i = 0; i < 9; i++) all.push(piece(lump(1 + random() * 0.6, 0.3, 5 + side * 3 + i, 2, 0.75), ["#77706a", "#8a8178", "#655f5b"][i % 3], { at: [side * (HALF + 0.9 + random()), -4.3 + Math.floor(i / 3) * 0.85, ((i % 3) - 1) * 1.25] }));
  return all;
}

/** The pencil: six sides of blue lacquer, a ring of brass, cedar and a point. 1 long. */
function pencil() {
  const six = (r, long, low = r) => new THREE.CylinderGeometry(low, r, long, 6);
  return [
    piece(six(0.032, 0.7), "#1f4f9e", { at: [0, 0.1, 0], kind: SHINY }),
    piece(new THREE.CylinderGeometry(0.034, 0.034, 0.075, 18), "#e0b04a", { at: [0, -0.285, 0], kind: SHINY }),
    piece(new THREE.CylinderGeometry(0.03, 0.03, 0.075, 18), "#d9695a", { at: [0, -0.36, 0] }),
    piece(new THREE.CylinderGeometry(0.0085, 0.032, 0.12, 14), "#d9a56c", { at: [0, 0.51, 0], kind: WOOD }),
    piece(new THREE.CylinderGeometry(0.0008, 0.0085, 0.038, 10), "#26262c", { at: [0, 0.589, 0], kind: SHINY }),
  ];
}

export async function makeGorge(words) {
  const group = new THREE.Group();
  const isSmall = Math.min(innerWidth, innerHeight) < 500;
  const wood = bridge();
  await pause(4);
  const span = thing(wood, { near: isSmall });
  await pause(4);
  const bank = plot({ x: -26, z: -366, wide: 24, deep: 26, cell: 0.42, up: 0.35, tufts: 7000, seed: 31, bare: (x) => x < -31.6, rise: (x, z, y) => (x < -31.4 ? y - (-31.4 - x) * 0.5 : y) });
  group.add(bank.group);

  await pause(4);

  // The table where it was drawn, for eleven years
  const [tx, tz, tt] = [-27.1, -368.2, 0.25];
  const ty = bank.at(tx, tz);
  const all = [];
  const table = [
    ...[-0.36, -0.12, 0.12, 0.36].map((z, i) => piece(box(2.0, 0.045, 0.225), ["#a87d52", "#b98c5e", "#9a7048", "#b08457"][i], { at: [0, 0.86, z], kind: WOOD })),
    ...[-0.75, 0.75].flatMap((x) => [stick([x, 0.84, -0.3], [x - 0.12, -0.1, -0.44], 0.04, "#6d4b34"), stick([x, 0.84, 0.3], [x + 0.12, -0.1, 0.44], 0.04, "#6d4b34"), stick([x, 0.4, -0.38], [x, 0.4, 0.38], 0.03, "#6d4b34")]),
    // A mug, shavings, a folding rule
    piece(new THREE.CylinderGeometry(0.055, 0.05, 0.12, 18), "#d9d2c2", { at: [0.78, 0.945, 0.2] }),
    ...Array.from({ length: 12 }, (_, i) => piece(new THREE.TorusGeometry(0.018 + (i % 3) * 0.006, 0.005, 4, 9, 4), "#e3b87e", { at: [0.32 + Math.sin(i * 5) * 0.2, 0.89, 0.3 + Math.cos(i * 3) * 0.1], turn: [1.2, i, 0] })),
    ...pencil().map((one) => one.rotateZ(-Math.PI / 2).rotateY(0.62).scale(0.86, 0.86, 0.86).translate(-0.06, 0.918, 0.16)),
  ];
  for (const one of table) one.rotateY(tt).translate(tx, ty, tz);
  all.push(...table);
  const drawn = sheet(1024, 640, (pen, w, h) => {
    pen.fillStyle = "#ece2c8";
    pen.fillRect(0, 0, w, h);
    pen.strokeStyle = "#3a3431";
    pen.lineCap = "round";
    const random = randomOf(3);
    const line = (a, b, wide = 3) => {
      for (let k = 0; k < 2; k++) {
        pen.lineWidth = wide * (0.5 + random() * 0.4);
        pen.beginPath();
        pen.moveTo(a[0] + random() * 3 - 1.5, a[1] + random() * 3 - 1.5);
        pen.quadraticCurveTo((a[0] + b[0]) / 2 + random() * 5 - 2.5, (a[1] + b[1]) / 2 + random() * 5 - 2.5, b[0] + random() * 3 - 1.5, b[1] + random() * 3 - 1.5);
        pen.stroke();
      }
    };
    // The same beams as in the valley: the whole of it, and two bays of it large.
    const side = BEAMS.filter((beam) => beam.kind !== "cross" && beam.a[2] > 0);
    const show = (x, y, size, thick, beams) => {
      for (const { a, b, high, kind } of beams) line([x + a[0] * size, y - a[1] * size], [x + b[0] * size, y - b[1] * size], Math.max(1.6, high * thick) * (kind === "arch" ? 1.3 : 1));
    };
    show(w / 2, 150, 9.5, 9, side);
    show(700, 520, 62, 42, side.filter(({ a, b }) => Math.min(a[0], b[0]) > -3.1 && Math.max(a[0], b[0]) < 3.1 && a[1] > -0.1));
    let last = [16, 158];
    for (const [x, y] of [[74, 172], [104, 232], [92, 330], [122, 420], [108, 640]]) line(last, (last = [x, y]), 3);
    last = [w - 16, 158];
    for (const [x, y] of [[w - 74, 172], [w - 100, 240], [w - 86, 320], [w - 98, 372]]) line(last, (last = [x, y]), 3);
    pen.fillStyle = "#3a3431";
    pen.font = "italic 500 40px Fraunces, Georgia, serif";
    pen.fillText(words.of("drawing"), 170, 560);
  });
  const sheetOf = new THREE.PlaneGeometry(1.18, 0.74, 16, 8).rotateX(-Math.PI / 2);
  {
    const at = sheetOf.attributes.position;
    for (let i = 0; i < at.count; i++) at.setY(i, 0.006 + Math.max(0, Math.abs(at.getX(i)) - 0.44) ** 2 * 5);
    sheetOf.computeVertexNormals();
  }
  const paper = new THREE.Mesh(sheetOf, paint({
    uniforms: { drawn: { value: drawn.texture } },
    head: "varying vec2 uv_; varying vec3 up; uniform sampler2D drawn;",
    vertex: "void main(){ uv_ = uv; vec4 w = modelMatrix * vec4(position, 1.); at = w.xyz; up = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragment: "void main(){ vec3 n = normalize(up); vec3 k = texture2D(drawn, uv_).rgb; k *= k * .92; gl_FragColor = vec4(k * lit(at + n * .06, n, 1.), 1.); }",
  }));
  paper.position.set(tx, ty + 0.887, tz).add(new THREE.Vector3(-0.2, 0, -0.08).applyAxisAngle(new THREE.Vector3(0, 1, 0), tt));
  paper.rotation.y = tt - 0.06;
  paper.layers.set(1);
  await pause(4);
  group.add(paper, thing(all));

  // A lantern in the middle, where they met, still hangs there.
  const middle = deck(0.5);
  const lamp = thing([
    piece(rod(0.1, 0.24, 0.1, 6), "#ffd08a", { at: [0, -0.32, 0], glow: 2.4 }),
    piece(new THREE.ConeGeometry(0.16, 0.12, 6), "#4b3527", { at: [0, -0.02, 0] }),
    piece(rod(0.13, 0.03, 0.13, 6), "#4b3527", { at: [0, -0.36, 0] }),
  ]);
  lamp.position.set(0, deckAt(0) + 0.96, WIDTH + 0.3);
  const on = (who, t, aside, turn) => folk(group, who, deck(t, aside).x, deck(t).y, deck(t, aside).z, turn - TURN);
  const elif = await on({ who: "elif" }, 0.516, 0.35, 0.1);
  const other = await on({ seed: 44 }, 0.504, 0.1, 1.3);
  elif.lookAt(other);
  other.lookAt(elif);
  const old = await on({ who: "ida", props: false, colors: { coat: "#5d6b3a", accent: "#d08a22", hair: "#e9e2d6" } }, 0.467, -0.1, 1.5);
  const whole = new THREE.Group();
  whole.add(span, lamp);
  whole.position.set(AT.x, AT.y, AT.z);
  whole.rotation.y = -TURN;
  group.add(whole);

  return {
    name: "gorge", group, far: true,
    crowd: [],
    /** Those who go over it: from both sides at once. */
    walkers: Array.from({ length: 30 }, (_, i) => ({ t: ((i * 0.618) % 1) * 1.3 - 0.15, way: i % 2 ? 1 : -1, speed: 0.95 + ((i * 7) % 5) * 0.09, side: i % 2 ? 0.42 : -0.42 })),
    old,
    shots: [[-26, 98.8, -362, -52, 92.6, -440, 46], [-24.9, 98.9, -362.3, -55, 90.5, -442, 62]],
    drift: [-0.7, 0.2, -0.7],
    sun: { az: 0.36, el: 0.16 },
    focus: { x: -46, z: -405, y: 90, wide: 120, deep: 900 },
    mist: 0.7,
    spots: [
      { id: "pencil", at: (v) => v.set(tx, ty + 0.95, tz), size: 0.55 },
      { id: "gravity", at: (v) => v.set(middle.x, middle.y + 0.6, middle.z), size: 6 },
      { id: "drop", at: (v) => v.set(PLACES.waterfall.x, PLACES.waterfall.y - 55, PLACES.waterfall.z + 14), size: 48 },
    ],
    persons: [elif, other, old],
    again: drawn.again,
  };
}
