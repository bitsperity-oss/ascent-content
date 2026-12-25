// The gorge, twice: the table where Nora has drawn for eleven years, with her idea that pulls people in (Give It Gravity), and the bridge that came of it.
import { pause } from "../slowly.js";
import { paint, randomOf, THREE } from "../../../shared/together/valley.js";
import { BEAMS, deckAt, HALF, WIDTH } from "../../gravity/bridge/model.js";
import { createBridge } from "../../gravity/bridge/wood.js";
import { box, CLOTH, lump, piece, plot, rgb, rod, SHINY, stick, thing, WOOD } from "../kit.js";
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

const AMBER = "vec3(1., .56, .19)";
/** Lights that come from everywhere and circle round the idea, closer and closer: somebody each. */
function pull(many) {
  const random = randomOf(19);
  const own = Array.from({ length: many * 4 }, () => random());
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(many * 3), 3));
  g.setAttribute("own", new THREE.Float32BufferAttribute(own, 4));
  const uniforms = { come: { value: 0 }, dots: { value: 800 } };
  const mesh = new THREE.Points(g, paint({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    head: "attribute vec4 own; uniform float come, dots; varying float hot;",
    vertex: `void main(){ float k = smoothstep(own.x * .55, own.x * .55 + .45, come); float r = mix(9. + own.y * 8., .92 + own.y * own.y * 1.15, k); float turn = own.z * 6.283 + time * (.35 + 1.0 / (.5 + r)) + (1. - k) * 2.6;
      vec3 p = vec3(cos(turn) * r, (own.w - .5) * .16 * r * (1. - .55 * k), sin(turn) * r); p.xy = mat2(.96, .28, -.28, .96) * p.xy; p.yz = mat2(.86, .5, -.5, .86) * p.yz; vec4 w = modelMatrix * vec4(p, 1.); at = w.xyz; vec4 q = viewMatrix * w; hot = smoothstep(0., .12, k) * (.35 + .65 * own.y) * (.8 + .2 * sin(time * 5. + own.w * 50.)); gl_Position = projectionMatrix * q; gl_PointSize = clamp(dots * projectionMatrix[1][1] * (.035 + .05 * own.w) / -q.z, 2., 60.); if (hot < .01) gl_Position = vec4(9., 9., 9., 1.); }`,
    fragment: `void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard; gl_FragColor = vec4(mix(${AMBER}, vec3(1., .86, .6), exp(-r * 9.)) * (exp(-r * 8.) * .95 + (1. - r) * .06) * hot, 1.); }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 6;
  mesh.layers.set(1);
  return { mesh, ...uniforms };
}
/** What they bring: a basket of bread, a coil of rope, a plank. */
const GIFTS = {
  bread: () => [piece(new THREE.CylinderGeometry(0.24, 0.17, 0.2, 16, 1, true), "#a97b45", { kind: WOOD }), piece(new THREE.CircleGeometry(0.17, 16).rotateX(-Math.PI / 2), "#7d5a32", { at: [0, -0.08, 0] }), ...Array.from({ length: 7 }, (_, i) => piece(lump(0.085, 0.12, i, 2, 0.65), ["#c98036", "#b96f2b", "#d69a50"][i % 3], { at: [Math.cos(i * 2.4) * (i ? 0.12 : 0), 0.1 + (i % 2) * 0.03, Math.sin(i * 2.4) * (i ? 0.12 : 0)], size: [1.4, 1, 1], turn: [0, i, 0] }))],
  rope: () => Array.from({ length: 6 }, (_, i) => piece(new THREE.TorusGeometry(0.19 + (i % 3) * 0.018, 0.026, 7, 26).rotateX(Math.PI / 2), ["#d8bd86", "#c4a56c"][i % 2], { at: [0.01 * i, -0.06 + i * 0.03, 0], turn: [0.06 * (i % 2), 0, 0.05], kind: CLOTH })),
  wood: () => [0, 1, 2].map((i) => piece(box(1.7, 0.05, 0.16), ["#cf9f62", "#b9874d", "#dcb27a"][i], { at: [0.03 * i, 0.055 * i - 0.04, 0.01 * i], turn: [0, 0.03 * i, 0], kind: WOOD })),
};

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
  const lies = new THREE.Vector3(-0.2, 0, -0.08).applyAxisAngle(new THREE.Vector3(0, 1, 0), tt).add(new THREE.Vector3(tx, ty + 0.887, tz));
  const flies = new THREE.Vector3(tx, ty + 2.62, tz - 0.9);
  /** The drawing gets up from the table and stands in the air, so that everybody can see it. */
  const raise = (k) => {
    paper.position.lerpVectors(lies, flies, k).y += Math.sin(k * Math.PI) * 0.2;
    paper.rotation.set(1.45 * k, tt - 0.06 - (tt - 0.02) * k, 0, "YXZ");
    paper.scale.setScalar(1 + 0.75 * k);
  };
  raise(0);
  const ring = pull(isSmall ? 900 : 1700);
  ring.mesh.position.copy(flies);
  paper.layers.set(1);
  await pause(4);
  group.add(paper, ring.mesh, thing(all));

  // A lantern in the middle, where they met, still hangs there.
  const lamp = thing([
    piece(rod(0.1, 0.24, 0.1, 6), "#ffd08a", { at: [0, -0.32, 0], glow: 2.4 }),
    piece(new THREE.ConeGeometry(0.16, 0.12, 6), "#4b3527", { at: [0, -0.02, 0] }),
    piece(rod(0.13, 0.03, 0.13, 6), "#4b3527", { at: [0, -0.36, 0] }),
  ]);
  lamp.position.set(0, deckAt(0) + 0.96, WIDTH + 0.3);
  const elif = await folk(group, { who: "elif" }, 0, 0, 0, 0);
  const nora = await folk(group, { who: "nora" }, 0, 0, 0, 0);
  // Others come behind them, each with something. Nobody has sent for them.
  const bring = [["bread", { who: "tomas" }], ["rope", { who: "jonas", props: false }], ["wood", { seed: 58 }], ["song", { who: "amara" }]];
  const others = [];
  for (const [what, who] of bring) {
    const one = await folk(group, who, 0, 0, 0, 0);
    if (GIFTS[what]) one.hold(thing(GIFTS[what]()), "both");
    others.push(Object.assign(one, { brings: what }));
  }
  const whole = new THREE.Group();
  whole.add(span, lamp);
  whole.position.set(AT.x, AT.y, AT.z);
  whole.rotation.y = -TURN;
  group.add(whole);

  /** From the space of the bridge into that of the valley: along it to the east, up from the deck in the middle, towards the bay. */
  const from = (x, y, z) => [AT.x + Math.cos(TURN) * x - Math.sin(TURN) * z, AT.y + deckAt(0) + y, AT.z + Math.sin(TURN) * x + Math.cos(TURN) * z];
  const look = (eye, goal, fov) => [...from(...eye), ...from(...goal), fov];
  const put = (one, along_, aside, turn) => {
    const at = deck(0.5 + along_ / LONG, aside);
    one.group.position.set(at.x, at.y, at.z);
    one.group.rotation.y = turn - TURN;
  };
  const beside = (one, x, z, turn) => {
    one.group.position.set(tx + x, bank.at(tx + x, tz + z), tz + z);
    one.group.rotation.y = turn;
  };
  const eyeY = ty + 1.72;
  return [{
    name: "table", group, crowd: [],
    shots: [[tx + 0.75, eyeY + 0.25, tz + 5.1, tx - 0.15, ty + 1.72, tz - 1, 44], [tx + 0.55, eyeY + 0.3, tz + 6.6, tx + 0.05, ty + 1.45, tz - 1, 50], [tx + 0.75, eyeY + 0.25, tz + 5.6, tx - 0.15, ty + 1.3, tz - 1, 46]],
    drift: [-0.25, 0.05, -0.3],
    sun: { az: 0.9, el: 0.2 },
    focus: { x: tx, z: tz, y: ty + 1, wide: 24, deep: 900 },
    mist: 0.6, tone: 1.85,
    persons: [nora, elif],
    ring, raise,
    idea: (v) => v.copy(paper.position),
    heads: [nora, elif],
    enter() {
      whole.visible = false;
      for (const one of others) one.group.visible = false;
      paper.visible = ring.mesh.visible = true;
      ring.come.value = 0;
      raise(0);
      beside(nora, -1.05, -0.95, 0.5);
      beside(elif, 5.4, -2.3, -1.4);
      nora.pose("look", 0.5, { seconds: 0.01 });
      elif.pose("stand", 1, { seconds: 0.01 });
      nora.lookAt(paper);
      elif.lookAt(paper);
    },
    step() {
      const { position } = elif.group;
      position.y = bank.at(position.x, position.z);
    },
    /** She has heard of it and comes to the table. */
    come: () => elif.go(tx + 0.95, tz - 0.95, 1.9),
    agree() {
      nora.lookAt(elif);
      elif.lookAt(nora);
      nora.pose("reach", 0.7);
      elif.pose("reach", 0.7);
      nora.reachFor(null);
    },
  }, {
    name: "bridge", group, far: true, crowd: [],
    /** Those who go over it: from both sides at once. */
    walkers: Array.from({ length: 22 }, (_, i) => ({ t: ((i * 0.618) % 1) * 1.3 - 0.15, way: i % 2 ? 1 : -1, speed: 0.95 + ((i * 7) % 5) * 0.09, side: i % 2 ? 0.42 : -0.42 })),
    shots: [[-50, 104.5, -376, -55, 95, -442, 50], [-50, 107, -366, -55, 94, -442, 62], [-50, 104.5, -376, -55, 88, -442, 50]],
    nearer: [],
    close: [look([1.9, 2.3, 5.9], [0.55, 1.1, 0], 44), look([1.1, 2.3, 7.4], [0.35, 1.0, 0], 48), look([1.9, 2.3, 6.4], [0.55, 0.7, 0], 46)],
    row: [look([5.2, 2.7, 9.2], [3.6, 0.95, 0], 46), look([5.2, 3.0, 15], [5.0, 0.7, 0], 50), look([5.2, 2.7, 9.6], [3.6, 0.5, 0], 48)],
    drift: [-0.5, 0.1, -0.5],
    sun: { az: 1.5, el: 0.5 },
    focus: { x: -52, z: -440, y: 90, wide: 75, deep: 900 },
    mist: 0.5, tone: 2.6, exposure: 0.92,
    persons: [nora, elif, ...others], nora, elif, others,
    enter() {
      whole.visible = true;
      paper.visible = ring.mesh.visible = false;
      put(nora, -0.45, 0.15, 0.75);
      put(elif, 0.6, 0.1, -0.75);
      for (const one of [nora, elif]) one.reachFor(null).over(null).pose("stand", 1, { seconds: 0.01 });
      nora.lookAt(elif);
      elif.lookAt(nora);
      others.forEach((one, i) => {
        one.group.visible = false;
        put(one, 11 + i * 2.2, 0.3, -Math.PI / 2);
      });
    },
    /** The next look goes to somebody who is at t by then. */
    aim(t) {
      const x = (t - 0.5) * LONG;
      this.nearer = [look([x + 5, 3.4, 15], [x - 3, 0.4, 0], 44), look([x + 2.5, 3.2, 12], [x - 0.5, 0.4, 0], 52), look([x + 5, 3.4, 15], [x - 3, -0.6, 0], 46)];
    },
    /** They come over the bridge towards the two. */
    arrive() {
      others.forEach((one, i) => {
        one.group.visible = true;
        const goal = deck(0.5 + (2.35 + i * 1.75) / LONG, 0.3);
        void one.go(goal.x, goal.z, 1.75).then(() => {
          if (one.brings === "song") one.pose("sing", 1);
          one.lookAt(i % 2 ? elif : nora);
        });
      });
    },
    step() {
      for (const { group: { position } } of others) position.y = AT.y + deckAt(Math.min(HALF, Math.hypot(position.x - AT.x, position.z - AT.z)));
    },
    /** The bridge is there, or it is not yet. */
    stand: (is) => (whole.visible = is),
  }].map((place) => ({ ...place, again: drawn.again }));
}
