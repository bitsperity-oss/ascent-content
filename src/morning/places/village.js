// The village from an upstairs window: the stone on the sill (Moonstone), below it the market where both went home richer (Two Shells).
import { pause } from "../slowly.js";
import { paint, randomOf, THREE } from "../../../shared/together/valley.js";
import { ball, box, CLOTH, lathe, lump, piece, plot, rod, SHINY, stick, thing, WOOD } from "../kit.js";
import { folk } from "./common.js";

const SQUARE = { x: -157, z: -112, r: 15.4 };
const EYE = [-166.5, 0, -92.5];

/** A stall with a striped roof. It opens towards +z. */
function stall(tint, goods, random) {
  const all = [];
  const [W, D] = [2.9, 1.7];
  for (const x of [-W / 2, W / 2]) for (const z of [-D / 2, D / 2]) all.push(stick([x, 0, z], [x, z > 0 ? 2.25 : 2.75, z], 0.045, "#7d5a3c"));
  const roof = new THREE.PlaneGeometry(W + 0.5, D + 1.1, 11, 5);
  const at = roof.attributes.position;
  for (let i = 0; i < at.count; i++) {
    const t = at.getY(i) / (D + 1.1) + 0.5;
    at.setXYZ(i, at.getX(i), 2.86 - (1 - t) * 0.86 - Math.sin(t * Math.PI) * 0.09, (0.5 - t) * (D + 1.1) + 0.2);
  }
  roof.computeVertexNormals();
  const stripe = ([x]) => (Math.floor((x + (W + 0.5) / 2) / ((W + 0.5) / 11)) % 2 ? "#f6ecd8" : tint);
  all.push(piece(roof, stripe, { kind: CLOTH, swing: 0.012 }));
  // The edge that hangs down in tongues
  const tongue = new THREE.Shape([new THREE.Vector2(-0.5, 0), new THREE.Vector2(0.5, 0), new THREE.Vector2(0.5, -0.6), new THREE.Vector2(0.3, -0.9), new THREE.Vector2(0, -1), new THREE.Vector2(-0.3, -0.9), new THREE.Vector2(-0.5, -0.6)]);
  const one = (W + 0.5) / 11;
  for (let i = 0; i < 11; i++) all.push(piece(new THREE.ShapeGeometry(tongue), i % 2 ? "#f6ecd8" : tint, { size: [one, 0.27, 1], at: [-(W + 0.5) / 2 + (i + 0.5) * one, 2.0, (D + 1.1) / 2 + 0.2], kind: CLOTH, swing: 0.02 }));
  all.push(piece(box(W, 0.07, D * 0.75), "#a3764a", { at: [0, 0.92, 0.12], kind: WOOD }), piece(box(W - 0.1, 0.8, 0.05), "#8a6240", { at: [0, 0.5, 0.7], kind: WOOD }));
  all.push(...goods(random));
  return all;
}
const bread = (random) => Array.from({ length: 30 }, (_, i) => piece(lump(0.11 + random() * 0.045, 0.12, i, 2, 0.62), ["#c07a35", "#b0682a", "#d29147"][i % 3], { at: [-1.25 + (i % 10) * 0.27 + random() * 0.05, 1.02 + (i > 19 ? 0.1 : 0), -0.25 + Math.floor(i / 10) * 0.3 + random() * 0.05], turn: [0, random() * 3, 0], size: [1.4, 1, 0.9] }));
const jugs = (random) => Array.from({ length: 13 }, (_, i) => piece(lathe([[0.001, 0], [0.08, 0], [0.13, 0.1], [0.125, 0.2], [0.06, 0.29], [0.075, 0.34], [0.06, 0.335], [0.001, 0.2]], 16), ["#2f6d8a", "#c9b18a", "#a5472c", "#4e7a55"][i % 4], { at: [-1.2 + (i % 7) * 0.4, 0.96, i < 7 ? -0.2 : 0.32], size: 0.8 + random() * 0.5, kind: SHINY }));
const fruit = (random) => [0, 1, 2, 3].flatMap((k) => [piece(box(0.6, 0.16, 0.7), "#9a7146", { at: [-1.05 + k * 0.7, 1.02, 0.16], turn: [0.2, 0, 0], kind: WOOD }), ...Array.from({ length: 24 }, (_, i) => piece(ball(0.055 + random() * 0.012, 1), [["#d8432c", "#e0602f"], ["#e8a92e", "#f0c04a"], ["#5c8a34", "#86a944"], ["#7c3a63", "#94476f"]][k][i % 2], { at: [-1.27 + k * 0.7 + (i % 5) * 0.108, 1.15 - Math.floor(i / 5) * 0.022 + random() * 0.02, -0.1 + Math.floor(i / 5) * 0.12] }))]);

/** The stone: milky, and a blue light swims in it under the surface. */
function moonstone(size) {
  const g = new THREE.SphereGeometry(1, 48, 32);
  const at = g.attributes.position;
  for (let i = 0; i < at.count; i++) at.setXYZ(i, at.getX(i) * 0.8, Math.max(at.getY(i), -0.16) * 0.56, at.getZ(i));
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, paint({
    uniforms: { strong: { value: 1 } },
    head: "varying vec3 up, rest; uniform float strong;",
    vertex: "void main(){ rest = position; vec4 w = modelMatrix * vec4(position, 1.); at = w.xyz; up = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",
    fragment: `void main(){ vec3 n = normalize(up), to = normalize(cameraPosition - at); vec3 r = reflect(-to, n); float shade = sunny(at + n * .03); float face = max(dot(n, to), 0.);
      vec3 body = vec3(.42, .52, .68) * lit(at, n, 1.) * .34; float cloud = texture2D(noise, rest.xz * .55 + rest.y * .3 + to.xz * .22).g; float swim = exp(-pow(length(rest.xz - to.xz * vec2(-.62, -.62) - vec2(.08, .06)) * 1.75, 2.));
      vec3 c = body + vec3(.12, .42, 1.7) * (swim * (.55 + .8 * cloud) + .13) * (.42 + .9 * strong); c += vec3(.55, .75, 1.) * pow(1. - face, 2.5) * .35 * (skyUp.b * 2. + .2);
      vec3 q = r; float pane = smoothstep(.055, .035, abs(q.x - .30)) + smoothstep(.055, .035, abs(q.z + .16)); float window_ = smoothstep(.02, .06, q.y - .52) * step(abs(q.x - .30), .34) * step(abs(q.z + .16), .30) * (1. - clamp(pane, 0., 1.)); c += air(r) * (.06 + .5 * pow(1. - face, 4.)) + vec3(.9, .95, 1.) * window_ * (.25 + skyUp.b) * .9;
      c += sunIs * (shade * .8 + .2) * pow(max(dot(r, sunTo), 0.), 260.) * 3.; gl_FragColor = vec4(c, 1.); }`,
  }));
  mesh.scale.setScalar(size * 1.15);
  mesh.layers.set(1);
  return mesh;
}

export async function makeVillage() {
  const group = new THREE.Group();
  const random = randomOf(14);
  const ground = plot({ x: SQUARE.x, z: SQUARE.z, wide: 46, deep: 44, cell: 0.55, kind: "cobbles", up: 0.22, level: { x: SQUARE.x, z: SQUARE.z, r: SQUARE.r, y: 37.75, soft: 5 }, tufts: 3600, seed: 41 });
  group.add(ground.group);
  await pause(4);
  const Y = 37.75;
  const all = [];
  const put = (list, x, z, turn) => {
    for (const one of list) one.rotateY(turn).translate(x, Y, z);
    all.push(...list);
  };
  put(stall("#c8342a", bread, random), -159.6, -118.6, 0.0);
  put(stall("#1f8f8a", jugs, random), -152.7, -117.0, -0.42);
  put(stall("#d9952c", fruit, random), -165.6, -115.6, 0.5);
  put(stall("#7a4a8c", jugs, random), -148.6, -111.6, -1.05);
  await pause(4);
  // The well in the middle, with a roof of shingles
  put([
    piece(new THREE.CylinderGeometry(1.05, 1.12, 0.8, 22, 1, true), "#8d857a", { at: [0, 0.4, 0] }), piece(new THREE.TorusGeometry(1.06, 0.12, 8, 26).rotateX(Math.PI / 2), "#a39a8c", { at: [0, 0.8, 0], size: [1, 0.8, 1] }),
    piece(new THREE.CircleGeometry(1, 22).rotateX(-Math.PI / 2), "#0b1a20", { at: [0, 0.5, 0], kind: SHINY }),
    stick([-1, 0.7, 0], [-1, 2.5, 0], 0.06), stick([1, 0.7, 0], [1, 2.5, 0], 0.06), stick([-1.05, 2.0, 0], [1.05, 2.0, 0], 0.05),
    ...[-1, 1].map((s) => piece(box(2.6, 0.07, 1.05), "#7c4a35", { at: [0, 2.62, s * 0.4], turn: [s * 0.62, 0, 0], kind: WOOD })),
    piece(rod(0.14, 0.24, 0.11, 12), "#9c7a50", { at: [0.8, 0.88, 0.5], kind: WOOD }),
  ], -156.6, -109.4, 0.3);
  // Crates, sacks, a barrow
  put([piece(box(0.7, 0.45, 0.5), "#a27a4e", { at: [0, 0.22, 0], kind: WOOD }), piece(box(0.6, 0.4, 0.5), "#8d6a45", { at: [0.1, 0.65, 0], turn: [0, 0.3, 0], kind: WOOD }), piece(lump(0.34, 0.2, 3, 2, 1.1), "#cdb88f", { at: [0.8, 0.3, 0.1] }), piece(lump(0.32, 0.2, 7, 2, 1.1), "#bfa77c", { at: [1.2, 0.27, 0.4] })], -162.8, -117.4, 0.2);

  await pause(4);
  // Those who trade: one gives bread, one gives a striped shell. Each wanted what the other had.
  const tomas = await folk(group, { who: "tomas" }, -160.4, Y, -119.1, 0.06);
  const buyer = await folk(group, { seed: 47, props: false, colors: { coat: "#2c6f86", accent: "#e7b04c" } }, -160.1, Y, -116.35, Math.PI + 0.12);
  tomas.pose("reach", 0.75, { seconds: 0.01 });
  buyer.pose("reach", 0.85, { seconds: 0.01 });
  tomas.lookAt(buyer);
  buyer.lookAt(tomas);
  const shell = thing([
    piece((() => { const line = []; for (let i = 0; i <= 14; i++) line.push([0.075 * Math.sin((i / 14) ** 0.8 * Math.PI * 0.97) * (1 - (i / 14) * 0.5) + 0.001, (i / 14) * 0.17]); return lathe(line, 22); })(), ([, y]) => (Math.floor(y / 0.022) % 2 ? "#f5e3cf" : "#c6402e"), { kind: SHINY, at: [0, -0.07, 0] }),
  ]);
  buyer.hold(shell, "right");
  const loaf = thing([piece(lump(0.13, 0.1, 5, 2, 0.6), "#c98036", { size: [1.7, 1, 1] })]);
  tomas.hold(loaf, "right");
  const others = [
    await folk(group, { seed: 91, child: true }, -158.6, Y, -115.7, 2.7),
    await folk(group, { seed: 60 }, -153.9, Y, -114.6, 2.2),
    await folk(group, { seed: 72 }, -152.6, Y, -115.2, -2.4),
  ];
  others[1].lookAt(others[2]);
  others[2].lookAt(others[1]);

  // Washing over the square, from house to house
  const cloths = [];
  const line = (a, b, seed) => {
    const pieces = randomOf(seed);
    const at_ = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * 0.7, a[2] + (b[2] - a[2]) * t];
    for (let i = 0; i < 16; i++) cloths.push(stick(at_(i / 16), at_((i + 1) / 16), 0.014, "#d6cbb7"));
    const long = Math.hypot(b[0] - a[0], b[2] - a[2]);
    const turn = -Math.atan2(b[2] - a[2], b[0] - a[0]);
    for (let d = 1.1; d < long - 1; ) {
      const wide = 0.5 + pieces() * 0.9;
      const high = 0.6 + pieces() * 0.75;
      const g = new THREE.PlaneGeometry(wide, high, 5, 6).translate(0, -high / 2, 0);
      const tint = ["#f4ecdc", "#f7f2ea", "#e2694b", "#6fa3b4", "#edc465", "#e7dcc6", "#9d79b5"][Math.floor(pieces() * 7)];
      cloths.push(piece(g, tint, { at: at_((d + wide / 2) / long), turn: [0, turn, 0], kind: CLOTH, swing: ([, y]) => -y * 0.17 }));
      d += wide + 0.12 + pieces() * 0.5;
    }
  };
  const poles = [[[-175.2, 44.4, -122.5], [-141.8, 45.6, -113.5], 5]];
  for (const [a, b, seed] of poles) {
    line(a, b, seed);
    for (const p of [a, b]) all.push(stick([p[0], ground.at(p[0], p[2]) - 0.4, p[2]], [p[0], p[1] + 0.2, p[2]], 0.075, "#6d4f38", { thin: 0.05 }));
  }

  // The window we look out of
  const sill = new THREE.Group();
  const room = [
    piece(box(2.2, 0.07, 0.42), "#6b4a30", { at: [0, 0, 0], kind: WOOD }),
    piece(box(2.3, 0.1, 0.08), "#e9dfcc", { at: [0, -0.07, -0.2] }),
    piece(new THREE.CylinderGeometry(0.17, 0.17, 0.012, 30), "#232a4a", { at: [0.02, 0.042, 0.0], kind: CLOTH }),
    ...[-1.12, 1.12].flatMap((x) => [piece(box(0.12, 2.2, 0.16), "#e9dfcc", { at: [x, 1.0, 0.02] }), piece(box(0.62, 1.9, 0.05), "#2f6a5c", { at: [x * 1.36, 0.95, -0.36], turn: [0, x > 0 ? 0.75 : -0.75, 0], kind: WOOD })]),
    // A pot with a red flower
    piece(lathe([[0.001, 0], [0.07, 0], [0.1, 0.16], [0.112, 0.16], [0.112, 0.19], [0.09, 0.19], [0.085, 0.16], [0.001, 0.16]], 22), "#b5562f", { at: [-0.53, 0.035, -0.02] }),
    ...Array.from({ length: 46 }, () => { const [a, r] = [random() * 6.28, 0.03 + random() * 0.17]; return piece(new THREE.CircleGeometry(0.045, 7), ["#4f7a34", "#3d6530", "#6b9440"][Math.floor(random() * 3)], { at: [-0.53 + Math.cos(a) * r, 0.24 + random() * 0.2 - r * 0.4, -0.02 + Math.sin(a) * r], turn: [-1 + random(), random() * 6, 0], kind: CLOTH, swing: 0.003 }); }),
    ...Array.from({ length: 6 }, (_, k) => [random() * 0.24 - 0.12, 0.44 + random() * 0.1, random() * 0.2 - 0.1, k]).flatMap(([x, y, z]) => [stick([-0.53 + x * 0.4, 0.2, z * 0.4 - 0.02], [-0.53 + x, y, z - 0.02], 0.004, "#5d8a3c"), ...Array.from({ length: 9 }, (_, i) => piece(ball(0.022, 1), i % 2 ? "#e2382e" : "#f0563f", { at: [-0.53 + x + Math.cos(i * 0.8) * 0.028, y + (i % 3) * 0.014, z - 0.02 + Math.sin(i * 0.8) * 0.028] }))]),
  ];
  sill.add(thing(room));
  const stone = moonstone(0.088);
  stone.position.set(0.02, 0.066, 0);
  stone.rotation.y = 0.5;
  sill.add(stone);
  sill.position.set(EYE[0], 44.35, EYE[2]);
  sill.rotation.y = -0.42;
  await pause(4);
  group.add(sill, thing(cloths), thing(all, { near: false }));

  const spots = [];
  for (let i = 0; i < 15; i++) {
    const [a, r] = [i * 2.4, 4.2 + ((i * 5) % 9)];
    const [x, z] = [SQUARE.x + Math.cos(a) * r, SQUARE.z + 2 + Math.sin(a) * r * 0.8];
    if (Math.hypot(x + 156.6, z + 109.4) < 1.8 || (z < -114 && x < -147)) continue;
    spots.push({ x, y: Y, z, turn: a * 1.7, walk: i % 3 === 0 });
  }
  return {
    name: "village", group, crowd: spots,
    shots: [[-166.8, 44.86, -91.72, -160.9, 40.9, -107.4, 50], [-166.85, 44.98, -91.5, -161.7, 40.9, -106.6, 64]],
    drift: [0.2, 0.05, -0.1],
    sun: { az: 0.85, el: 0.5 },
    focus: { x: -158, z: -108, y: 40, wide: 60, deep: 700 },
    mist: 0.5,
    spots: [
      { id: "moonstone", at: (v) => stone.getWorldPosition(v), size: 0.14 },
      { id: "trade", at: (v) => v.set(-160.2, Y + 1.35, -117.6), size: 3, isOver: true },
    ],
    persons: [tomas, buyer, ...others],
    step(dt, time, k) {
      stone.material.uniforms.strong.value = 1 - 0.35 * k + Math.sin(time * 0.8) * 0.15;
    },
  };
}
