// Amara Diallo, who sings, and the child who listens. Both are glued together from some dozens of pieces of card.
import { circle, cut, glue } from "./cut.js";
import { paper, plainPaper, scene, THREE } from "./stage.js";
import { strip, tree } from "./valley.js";

/** How much of Amara can be seen: 1 all of her, near 0 only a dark shape. */
const seen = { value: 1 };
const herPaper = paper({
  uniforms: { seen },
  vertex: `attribute vec3 tint; attribute vec4 extra; uniform float seen;
void main(){
  vec4 at = modelMatrix * vec4(position, 1.);
  P = at.xyz; N = mat3(modelMatrix) * normal; A = tint * seen; E = extra; L = uv;
  gl_Position = projectionMatrix * viewMatrix * at;
}`,
});
const mesh = (pieces, to, material = plainPaper) => {
  const one = new THREE.Mesh(glue(pieces), material);
  one.frustumCulled = false;
  to?.add(one);
  return one;
};
const box = (x0, y0, x1, y1) => `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${y1} L ${x0} ${y1} Z`;
/** A finger or an arm: a line with a round end. */
const limb = (x0, y0, x1, y1, r0, r1) => {
  const a = Math.atan2(y1 - y0, x1 - x0);
  const [c, s] = [Math.cos(a + Math.PI / 2), Math.sin(a + Math.PI / 2)];
  const shape = new THREE.Shape();
  shape.moveTo(x0 + c * r0, y0 + s * r0);
  shape.absarc(x0, y0, r0, a + Math.PI / 2, a + Math.PI * 1.5, false);
  shape.lineTo(x1 - c * r1, y1 - s * r1);
  shape.absarc(x1, y1, r1, a - Math.PI / 2, a + Math.PI / 2, false);
  return shape;
};
const SKIN = "#7a4229", SHADE = "#5d2f20", GLOW = "#9a5a36", GOLD = "#e0a132", DEEP = "#b9761f", PALE = "#f2c56a", RED = "#d8402f";

/** Ten units tall, feet at 0, looking to the left. */
export function createAmara() {
  const whole = new THREE.Group();
  const E = { edge: 0.035, thick: 0.1, white: 0.12 };
  const back = new THREE.Group();
  const front = new THREE.Group();
  const head = new THREE.Group();

  const arm = (z, isBack) => {
    const skin = isBack ? SHADE : SKIN;
    const pieces = [cut(limb(-1.1, 0.35, -2.55, 1.25, 0.24, 0.17), skin, { z: z + 0.02, ...E })];
    pieces.push(cut(limb(-2.5, 1.22, -2.95, 1.62, 0.18, 0.24), skin, { z: z + 0.04, ...E }));
    for (const [x, y, r] of [[-3.62, 1.72, 0.075], [-3.56, 1.98, 0.08], [-3.4, 2.2, 0.08], [-3.14, 2.32, 0.075]]) pieces.push(cut(limb(-2.98, 1.66, x, y, 0.1, r), skin, { z: z + 0.05, edge: 0.02, thick: 0.08, fine: 5 }));
    pieces.push(cut(limb(-2.9, 1.5, -3.2, 1.24, 0.11, 0.08), isBack ? skin : GLOW, { z: z + 0.1, edge: 0.02, thick: 0.06, fine: 5 }));
    for (const [k, ink] of [[0, PALE], [1, "coral"], [2, PALE]]) pieces.push(cut(limb(-2.2 - k * 0.12, 0.72 + k * 0.075, -2.34 - k * 0.12, 1.36 + k * 0.05 - 0.02, 0.055, 0.055), ink, { z: z + 0.12, edge: 0.015, thick: 0.06, fine: 4 }));
    const sleeve = "M .3 .42 C -.5 .62 -1.2 .72 -1.85 1.08 C -2.05 .3 -1.95 -.7 -1.6 -1.55 C -1.2 -1.05 -.5 -.85 .1 -.85 C .85 -.7 .95 .35 .3 .42 Z";
    pieces.push(cut(sleeve, isBack ? DEEP : GOLD, { z: z + 0.18, ...E }));
    pieces.push(cut("M -1.72 1.0 C -1.95 .3 -1.86 -.65 -1.56 -1.36 L -1.38 -1.14 C -1.62 -.5 -1.68 .3 -1.5 .9 Z", isBack ? "wine" : "ember", { z: z + 0.22, edge: 0.02, thick: 0.05 }));
    return pieces;
  };
  mesh(arm(-0.55, true), back, herPaper);
  back.position.set(0.55, 6.75, 0);
  whole.add(back);

  const dress = [
    cut("M -.95 7.05 C -1.2 6.2 -.72 5.8 -.85 5.2 C -1.2 3.6 -2.5 1.6 -3.1 -.6 L 4.0 -.6 C 3.0 1.6 1.4 3.6 .95 5.2 C .8 5.9 1.3 6.4 1.15 7.0 Q .1 7.6 -.95 7.05 Z", GOLD, { z: 0, ...E }),
    cut("M .35 5.2 C .9 3.4 1.5 1.6 1.7 -.6 L 4.0 -.6 C 3.0 1.6 1.4 3.6 .95 5.2 Z", DEEP, { z: 0.09, ...E }),
    cut("M -.55 5.2 C -.7 3.6 -1.3 1.6 -1.6 -.6 L -.2 -.6 C -.15 1.6 -.2 3.6 -.1 5.2 Z", PALE, { z: 0.07, ...E }),
    cut("M -.93 5.55 Q 0 5.2 .98 5.55 L 1.0 5.05 Q 0 4.7 -.95 5.05 Z", "ember", { z: 0.2, ...E }),
    cut("M .5 5.2 C .95 4.4 .9 3.6 1.25 2.7 L .78 2.85 C .6 3.6 .55 4.4 .28 5.05 Z", "coral", { z: 0.25, ...E }),
    cut("M -1.0 7.02 C -.6 6.35 .7 6.3 1.2 6.98 C .9 7.35 .5 7.45 .1 7.45 C -.3 7.45 -.7 7.35 -1.0 7.02 Z", "coral", { z: 0.12, ...E }),
  ];
  // A printed hem: teeth, dots and a line.
  for (let k = 0; k < 15; k++) {
    const x = -2.62 + k * 0.42;
    dress.push(cut(`M ${x} .3 L ${x + 0.21} .8 L ${x + 0.42} .3 Z`, k % 2 ? "wine" : "ember", { z: 0.16, edge: 0.02, thick: 0.04, fine: 2 }));
    if (k % 2 && k < 13) dress.push(cut(circle(x + 0.2, 1.25, 0.1), "cream", { z: 0.16, edge: 0.015, thick: 0.04, fine: 6 }));
  }
  mesh(dress, whole, herPaper);

  const throat = [cut("M -.3 6.95 C -.22 7.4 -.3 7.7 -.35 8.1 L .55 8.1 C .5 7.7 .6 7.3 .72 6.95 Q .2 6.55 -.3 6.95 Z", SHADE, { z: 0.2, ...E })];
  for (const [y, r, ink] of [[7.12, 0.62, PALE], [6.98, 0.72, "cream"], [6.82, 0.82, "ember"]]) {
    for (let k = 0; k < 9; k++) {
      const a = Math.PI * (1.12 + (k / 8) * 0.76);
      throat.push(cut(circle(0.2 + Math.cos(a) * r, y + 0.42 + Math.sin(a) * r * 0.72, 0.062), ink, { z: 0.3, edge: 0.015, thick: 0.05, fine: 5 }));
    }
  }
  mesh(throat, whole, herPaper);

  // The head turns on the neck.
  const H = { edge: 0.03, thick: 0.08, white: 0.05 };
  const face = [
    cut("M .5 9.2 C 1.0 8.9 .95 8.1 .62 7.8 C .3 7.42 -.25 7.22 -.5 7.3 C -.85 7.4 -1.02 7.85 -1.0 8.15 C -1.06 8.3 -1.02 8.42 -.98 8.5 C -1.02 8.9 -.9 9.3 -.5 9.5 C -.1 9.7 .3 9.5 .5 9.2 Z", SKIN, { z: 0.42, fine: 14, ...H }),
    cut("M .5 9.2 C 1.0 8.9 .95 8.1 .62 7.8 C .42 7.55 .1 7.36 -.18 7.29 C .3 7.75 .42 8.5 .2 9.3 Z", SHADE, { z: 0.45, edge: 0.015, thick: 0.03, white: 0 }),
    cut(circle(0.74, 8.3, 0.17, 0.24), SKIN, { z: 0.5, ...H }),
    cut(circle(0.76, 8.29, 0.08, 0.13), SHADE, { z: 0.53, edge: 0.01, thick: 0.03, white: 0 }),
    // eyes shut, lashes, brows
    cut("M -.88 8.52 Q -.74 8.38 -.58 8.5 Q -.74 8.44 -.88 8.52 Z", "dark", { z: 0.5, edge: 0, thick: 0.03, white: 0 }),
    cut("M -.34 8.5 Q -.12 8.32 .12 8.48 Q -.1 8.4 -.34 8.5 Z", "dark", { z: 0.5, edge: 0, thick: 0.03, white: 0 }),
    cut("M -.36 8.52 Q -.12 8.72 .14 8.5 Q -.1 8.34 -.36 8.52 Z", GLOW, { z: 0.485, edge: 0.01, thick: 0.03, white: 0 }),
    cut("M -.9 8.54 Q -.74 8.68 -.57 8.52 Q -.74 8.4 -.9 8.54 Z", GLOW, { z: 0.485, edge: 0.01, thick: 0.03, white: 0 }),
    cut("M -.38 8.8 Q -.1 9.0 .24 8.78 Q -.08 8.9 -.38 8.8 Z", "dark", { z: 0.5, edge: 0, thick: 0.03, white: 0 }),
    cut("M -.94 8.84 Q -.76 8.98 -.58 8.84 Q -.76 8.9 -.94 8.84 Z", "dark", { z: 0.5, edge: 0, thick: 0.03, white: 0 }),
    // nose
    cut("M -.56 8.62 C -.62 8.4 -.8 8.24 -.78 8.14 C -.7 8.04 -.5 8.05 -.42 8.13 C -.42 8.3 -.5 8.45 -.48 8.62 Z", GLOW, { z: 0.52, edge: 0.02, thick: 0.05, white: 0 }),
    cut(circle(-0.1, 8.12, 0.2, 0.14), "#a4523a", { z: 0.47, edge: 0.01, thick: 0.02, white: 0 }),
  ];
  for (const x of [-0.28, -0.16, -0.02, 0.09]) face.push(cut(limb(x, 8.42, x - 0.03, 8.35, 0.018, 0.008), "dark", { z: 0.51, edge: 0, thick: 0.02, fine: 2 }));
  // Her hair: a cloud of curls in three layers of paper, and a flower in it.
  const cloud = (x, y, rx, ry, n, deep, turn = 0) => {
    const at = (i, k) => { const a = turn + (i / n) * Math.PI * 2; return `${(x + Math.cos(a) * rx * k).toFixed(3)} ${(y + Math.sin(a) * ry * k).toFixed(3)}`; };
    return `M ${at(0, 1)} ${Array.from({ length: n }, (_, i) => `Q ${at(i + 0.5, 1 + deep)} ${at(i + 1, 1)}`).join(" ")} Z`;
  };
  const curls = [
    cut(cloud(0.62, 9.35, 1.62, 1.5, 17, 0.2), "#2b0f26", { z: 0.12, fine: 8, ...H }),
    cut("M -1.08 8.9 C -1.32 9.7 -.8 10.5 .1 10.72 C 1.1 10.95 1.95 10.3 2.0 9.4 C 2.02 8.8 1.7 8.2 1.2 8.0 C .95 8.2 .92 8.5 .84 8.62 C .5 9.1 -.3 9.3 -1.08 8.9 Z", "#431a38", { z: 0.6, fine: 14, ...H }),
  ];
  for (const [x, y, r, ink] of [[-0.72, 9.5, 0.3, "#5a2648"], [-0.12, 9.82, 0.36, "#5a2648"], [0.6, 9.72, 0.34, "#5a2648"], [1.24, 9.3, 0.33, "#5a2648"], [0.28, 10.3, 0.27, "#6d3155"], [1.05, 10.02, 0.28, "#6d3155"], [-0.5, 10.1, 0.22, "#6d3155"], [1.42, 8.72, 0.25, "#5a2648"]]) {
    const curl = circle(x, y, r);
    curl.holes.push(circle(x + r * 0.12, y - r * 0.1, r * 0.62));
    curls.push(cut(curl, ink, { z: 0.68, edge: 0.02, thick: 0.05, white: 0.03, fine: 12 }));
  }
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.3; curls.push(cut(circle(0.98 + Math.cos(a) * 0.25, 9.02 + Math.sin(a) * 0.25, 0.19), i % 2 ? "coral" : PALE, { z: 0.76 + (i % 2) * 0.03, edge: 0.02, thick: 0.05, fine: 8 })); }
  curls.push(cut(circle(0.98, 9.02, 0.13), GOLD, { z: 0.86, edge: 0.03, thick: 0.06, fine: 10 }));
  const ring = circle(0.78, 7.55, 0.34);
  ring.holes.push(circle(0.78, 7.47, 0.15));
  const jewel = [cut(ring, PALE, { z: 0.62, edge: 0.04, thick: 0.08, fine: 14 }), cut(circle(0.78, 7.96, 0.06), "cream", { z: 0.6, edge: 0.02, thick: 0.05, fine: 6 })];
  mesh(face, head, herPaper);
  mesh(curls, head, herPaper);
  const earring = mesh(jewel, new THREE.Group(), herPaper);
  earring.geometry.translate(-0.78, -8.0, 0);
  earring.position.set(0.78, 8.0, 0);
  head.add(earring);
  const mouth = new THREE.Group();
  mesh([cut(circle(0, 0, 0.27, 0.3), RED, { z: 0, edge: 0.04, thick: 0.05, fine: 14 }), cut(circle(0, -0.01, 0.18, 0.21), "#2a0d14", { z: 0.07, edge: 0, thick: 0.02, fine: 14 }), cut("M -.13 .13 Q 0 .23 .13 .13 L .12 .08 Q 0 .13 -.12 .08 Z", "white", { z: 0.09, edge: 0, thick: 0.01, fine: 6 }), cut(circle(0, -0.13, 0.1, 0.06), "#b33a3a", { z: 0.09, edge: 0, thick: 0.01, fine: 8 })], mouth, herPaper);
  mouth.position.set(-0.55, 7.78, 0.52);
  head.add(mouth);
  const neckAt = [0.15, 7.6];
  head.children.forEach((one) => (one.position.x -= neckAt[0], one.position.y -= neckAt[1]));
  head.position.set(neckAt[0], neckAt[1], 0);
  whole.add(head);

  mesh(arm(0.72, false), front, herPaper);
  // Her phone, in the hand she holds up. What she sings goes out from here.
  const phone = new THREE.Group();
  mesh([
    cut("M -.36 -.62 L .36 -.62 Q .44 -.62 .44 -.54 L .44 .54 Q .44 .62 .36 .62 L -.36 .62 Q -.44 .62 -.44 .54 L -.44 -.54 Q -.44 -.62 -.36 -.62 Z", "night", { z: 0, thick: 0.08, edge: 0.025, fine: 4 }),
    cut(box(-0.35, -0.5, 0.35, 0.5), "#ffe0a0", { z: 0.05, thick: 0.02, edge: 0, shines: 1, shade: () => 1.3 }),
    cut(circle(-0.08, -0.17, 0.12, 0.09), "ember", { z: 0.07, thick: 0.01, edge: 0, fine: 6, shines: 0.6 }),
    cut("M -.02 -.16 L -.02 .22 L .2 .13 L .2 .03 L .05 .09 L .05 -.16 Z", "ember", { z: 0.07, thick: 0.01, edge: 0, fine: 1, shines: 0.6 }),
  ], phone, herPaper);
  phone.position.set(-3.3, 1.98, 1.0);
  phone.rotation.z = 0.32;
  front.add(phone);
  front.position.set(-0.55, 6.7, 0);
  whole.add(front);
  whole.traverse((one) => ((one.frustumCulled = false), (one.renderOrder = -20)));
  scene.add(whole);

  // Her ledge: a tongue of rock from the right.
  const rock = new THREE.Group();
  const cliff = (d, low) => (x) => (x < -4.5 + d ? -30 : -0.02 - low + 0.05 * Math.sin(x * 2.1) + (x > 1.5 ? 2.3 * (1 - Math.exp(-((x - 1.5) ** 2) * 0.05)) * Math.exp(-((Math.max(0, x - 8) / 9) ** 2)) - Math.max(0, x - 12) * 0.5 + 0.14 * Math.sin(x * 0.9) - 0.12 : 0) - Math.max(0, -x - 2.4 + d) ** 2 * 0.16);
  const nose = (d, z, ink, sheet) => {
    const y = (x) => cliff(d, d * 0.5)(x);
    const shape = new THREE.Shape();
    shape.moveTo(-3.2 + d, y(-3.2 + d) - 0.25);
    for (let x = -3.1 + d; x < 40; x += 0.12) shape.lineTo(x, y(x));
    shape.lineTo(40, -26);
    shape.lineTo(3.2 + d, -26);
    shape.bezierCurveTo(1.6 + d, -9, 1.9 + d, -3.4, -0.6 + d, -1.9 - d * 0.6);
    shape.bezierCurveTo(-1.8 + d, -1.3 - d * 0.4, -2.7 + d, -0.9 - d * 0.3, -3.2 + d, y(-3.2 + d) - 0.25);
    return cut(shape, ink, { z, thick: 0.06, edge: 0.034, sheet, fine: 14, shade: (x, y2) => 0.72 + 0.28 * Math.min(1, Math.max(0, (y2 + 7) / 7)) });
  };
  const wood = [[3.1, 1.5, "coral", "ember", 1], [3.75, 1.0, "lilac", "mauve", 0], [5.6, 1.7, "pale", "lilac", 2], [6.3, 1.2, "rose", "coral", 1], [8.4, 1.6, "ember", "wine", 0], [9.2, 1.1, "lilac", "mauve", 2]].map(([x, size, ink, dark, kind], i) => tree(kind, size, ink, dark, x, cliff(0, 0)(x) - 0.4, -0.16, i % 3 - 1));
  mesh([...wood, nose(0, 0, "mauve", 81), nose(0.55, 0.34, "wine", 82), nose(1.4, 0.68, "plum", 83)], rock);
  rock.children[0].renderOrder = 8;
  scene.add(rock);

  return {
    whole, rock, seen,
    /** Where her phone is in the world. */
    phone(to = new THREE.Vector3()) {
      return phone.getWorldPosition(to);
    },
    /** Where her mouth is in the world. */
    mouth(to = new THREE.Vector3()) {
      return mouth.getWorldPosition(to);
    },
    /** open: how far the mouth is, high: how high the note, 0 to 1, sway: the beat. */
    sing(open, high, sway, time) {
      mouth.scale.set(0.62 + open * 0.42 - high * 0.1, 0.16 + open * (0.75 + high * 0.55), 1);
      head.rotation.z = -0.1 * high * open - 0.03 + 0.035 * sway;
      whole.rotation.z = 0.018 * sway;
      const lift = open * (0.25 + high * 0.75);
      front.rotation.z += (-0.02 - lift * 0.62 + 0.05 * sway - front.rotation.z) * 0.09;
      back.rotation.z += (0.34 - lift * 0.75 - 0.04 * sway - back.rotation.z) * 0.08;
      earring.rotation.z = Math.sin(time * 2.6) * 0.09 - sway * 0.12;
    },
  };
}

/** The house of the child: a real hole in the wall, a real room behind it. Two units tall, its window in the middle at y 0.98. */
export const PANE = { y: 0.98, w: 0.42, h: 0.46 };
export function createChild() {
  const whole = new THREE.Group();
  const { y, w, h } = PANE;
  const hole = (dx) => {
    const path = new THREE.Path();
    path.moveTo(-w - dx, y - h - dx);
    path.lineTo(-w - dx, y + h * 0.35);
    path.quadraticCurveTo(-w - dx, y + h + dx, 0, y + h + dx);
    path.quadraticCurveTo(w + dx, y + h + dx, w + dx, y + h * 0.35);
    path.lineTo(w + dx, y - h - dx);
    path.closePath();
    return path;
  };
  const wall = new THREE.Shape([[-0.78, -0.9], [0.78, -0.9], [0.78, 1.58], [0, 2.25], [-0.78, 1.58]].map(([a, b]) => new THREE.Vector2(a, b)));
  wall.holes.push(hole(0));
  const frame = new THREE.Shape(hole(0.07).getPoints(12));
  frame.holes.push(hole(-0.005));
  const P = { edge: 0.012, thick: 0.05 };
  mesh([
    cut(wall, "rose", { z: 0, ...P, fine: 12 }),
    cut(frame, "white", { z: 0.05, ...P, fine: 12 }),
    cut("M 0 2.42 L -.96 1.6 L -.96 1.4 L 0 2.2 Z", "wine", { z: 0.12, ...P }), cut("M 0 2.42 L .96 1.6 L .96 1.4 L 0 2.2 Z", "wine", { z: 0.12, ...P, shade: () => 0.8 }),
    cut(box(0.34, 1.7, 0.56, 2.38), "coral", { z: -0.05, ...P }),
    cut(box(-w - 0.14, y - h - 0.13, w + 0.14, y - h - 0.04), "white", { z: 0.17, thick: 0.14, edge: 0.012 }),
    cut(box(-0.3, 1.72, -0.18, 1.84), "peach", { z: 0.04, edge: 0.01, thick: 0.03, shines: 0 }),
  ], whole);
  // The room. It shines by itself, more the closer to the lamp.
  const S = 0.62;
  const room = new THREE.Group();
  const wide = 0.62;
  const paperWall = [cut(box(-wide, y - h - 0.1, wide, y + h + 0.1), "#f6a45e", { z: -0.42, thick: 0.02, edge: 0, shines: S, shade: (px, py) => 0.62 + 0.75 * Math.exp(-((px - 0.24) ** 2 + (py - y - 0.02) ** 2) * 6) })];
  for (let i = 0; i < 9; i++) for (let k = 0; k < 8; k++) paperWall.push(cut(circle(-0.56 + i * 0.14 + (k % 2) * 0.07, y - 0.48 + k * 0.14, 0.018), "#ffd9a0", { z: -0.41, thick: 0.01, edge: 0, fine: 3, shines: S }));
  const kid = "#8a5236";
  mesh([
    ...paperWall,
    cut(box(-0.7, y + 0.24, -0.2, y + 0.27), "wine", { z: -0.33, thick: 0.05, edge: 0.006, shines: 0.3 }),
    ...[["coral", 0.1, 0.05], ["lilac", 0.14, 0.04], ["cream", 0.12, 0.035], ["ember", 0.09, 0.05]].map(([ink, high, thin], i) => cut(box(-0.42 + i * 0.055, y + 0.27, -0.42 + i * 0.055 + thin, y + 0.27 + high), ink, { z: -0.31, thick: 0.03, edge: 0.005, shines: 0.4 })),
    cut(box(0.255, y - 0.5, 0.275, y - 0.02), "dark", { z: -0.34, thick: 0.02, edge: 0, shines: 0.2 }),
    cut(`M .17 ${y - 0.04} L .36 ${y - 0.04} L .32 ${y + 0.13} L .21 ${y + 0.13} Z`, "#ffe9b8", { z: -0.3, thick: 0.03, edge: 0.006, shines: 1, shade: () => 1.35 }),
  ], room);
  whole.add(room);
  const body = new THREE.Group();
  const B = { edge: 0.009, thick: 0.03, shines: 0.32, white: 0.05 };
  mesh([
    cut(`M -.26 -.5 C -.27 -.22 -.17 -.16 -.07 -.13 L .07 -.13 C .17 -.16 .27 -.22 .26 -.5 Z`, "lilac", { z: -0.15, ...B }),
    ...[[-0.14, -0.27], [0.1, -0.31], [-0.02, -0.38], [0.18, -0.4], [-0.2, -0.42]].map(([a, b]) => cut(`M ${a} ${b + 0.035} L ${a + 0.01} ${b + 0.01} L ${a + 0.035} ${b} L ${a + 0.01} ${b - 0.01} L ${a} ${b - 0.035} L ${a - 0.01} ${b - 0.01} L ${a - 0.035} ${b} L ${a - 0.01} ${b + 0.01} Z`, "cream", { z: -0.14, thick: 0.01, edge: 0, shines: 0.4 })),
    cut(`M -.055 -.05 L -.05 -.17 Q 0 -.2 .05 -.17 L .055 -.05 Z`, "#6f3f29", { z: -0.135, ...B }),
  ], body);
  const head = new THREE.Group();
  mesh([
    cut(circle(-0.2, 0.17, 0.105), "#23111f", { z: -0.17, ...B }), cut(circle(0.2, 0.17, 0.105), "#23111f", { z: -0.17, ...B }),
    cut(circle(0, 0.075, 0.2, 0.185), "#23111f", { z: -0.14, ...B }),
    cut(circle(-0.185, 0.0, 0.035, 0.045), kid, { z: -0.13, ...B }), cut(circle(0.185, 0.0, 0.035, 0.045), kid, { z: -0.13, ...B }),
    cut("M -.175 .03 C -.185 -.1 -.09 -.17 0 -.17 C .09 -.17 .185 -.1 .175 .03 C .16 .14 .08 .13 0 .1 C -.08 .13 -.16 .14 -.175 .03 Z", kid, { z: -0.105, ...B }),
    cut(circle(-0.105, -0.065, 0.034, 0.024), "#c9664a", { z: -0.095, thick: 0.01, edge: 0, shines: 0.3 }), cut(circle(0.105, -0.065, 0.034, 0.024), "#c9664a", { z: -0.095, thick: 0.01, edge: 0, shines: 0.3 }),
    cut("M -.014 -.02 Q 0 -.055 .018 -.045 Q .012 -.02 .008 0 Z", "#6f3f29", { z: -0.09, thick: 0.012, edge: 0, shines: 0.3 }),
    cut(circle(-0.075, 0.0, 0.036, 0.034), "white", { z: -0.092, thick: 0.012, edge: 0, shines: 0.7 }), cut(circle(0.075, 0.0, 0.036, 0.034), "white", { z: -0.092, thick: 0.012, edge: 0, shines: 0.7 }),
    cut("M -.115 .055 Q -.075 .078 -.038 .058 Q -.075 .066 -.115 .055 Z", "#23111f", { z: -0.09, thick: 0.01, edge: 0 }), cut("M .115 .055 Q .075 .078 .038 .058 Q .075 .066 .115 .055 Z", "#23111f", { z: -0.09, thick: 0.01, edge: 0 }),
  ], head);
  const eyes = mesh([-0.075, 0.075].flatMap((x) => [cut(circle(x, 0, 0.0265), "#1b0b16", { z: -0.076, thick: 0.01, edge: 0 }), cut(circle(x - 0.009, 0.01, 0.0085), "white", { z: -0.068, thick: 0.006, edge: 0, shines: 1 })]), head);
  const lids = mesh([-0.075, 0.075].map((x) => cut(circle(x, 0.001, 0.039, 0.037), kid, { z: -0.064, thick: 0.01, edge: 0, shines: 0.32 })), head);
  const lips = mesh([cut(circle(0, 0, 0.026, 0.026), "#7c2430", { z: -0.085, thick: 0.01, edge: 0, fine: 10 })], head);
  lips.position.y = -0.105;
  body.position.set(-0.06, y - 0.02, 0);
  head.position.set(0, 0.06, 0);
  body.add(head);
  room.add(body);
  mesh([-0.15, 0.17].map((x) => cut(circle(x - 0.06, y - h - 0.02, 0.05, 0.036), kid, { z: 0.06, thick: 0.05, edge: 0.008, shines: 0.25 })), room);
  // Curtains, and a star of gold paper on a thread.
  mesh([-1, 1].map((side) => cut(`M ${side * (w + 0.06)} ${y + h + 0.05} L ${side * 0.12} ${y + h + 0.05} C ${side * 0.2} ${y + 0.2} ${side * 0.34} ${y + 0.02} ${side * (w - 0.02)} ${y - 0.12} L ${side * (w + 0.06)} ${y - 0.12} Z`, "coral", { z: -0.06, thick: 0.02, edge: 0.01, shines: 0.18, fine: 10 })), room);
  const star = new THREE.Group();
  mesh([cut(box(-0.003, 0.05, 0.003, 0.4), "wine", { z: -0.05, thick: 0.004, edge: 0 }), cut("M 0 .085 Q .012 .012 .075 0 Q .012 -.012 0 -.085 Q -.012 -.012 -.075 0 Q -.012 .012 0 .085 Z", "#ffd46a", { z: -0.045, thick: 0.02, edge: 0.006, shines: 0.8, shade: () => 1.25 })], star);
  star.position.set(-0.24, y + 0.2, 0);
  room.add(star);
  const shutters = [-1, 1].map((side) => {
    const hinge = new THREE.Group();
    const leaf = `M 0 ${-h - 0.03} L 0 ${h * 0.35} Q 0 ${h + 0.03} ${-side * w} ${h + 0.03} L ${-side * w} ${-h - 0.03} Z`;
    const pieces = [cut(leaf, "coral", { z: 0.02, ...P, fine: 10 })];
    for (let k = 0; k < 5; k++) {
      const at = -h + 0.06 + k * 0.145;
      const [a, b] = side < 0 ? [0.06, w - 0.06] : [-w + 0.06, -0.06];
      pieces.push(cut(box(a, at, b, at + 0.075), "ember", { z: 0.045, thick: 0.02, edge: 0.01 }));
    }
    mesh(pieces, hinge);
    hinge.position.set(side * w, y, 0.09);
    whole.add(hinge);
    return { hinge, side };
  });
  whole.traverse((one) => ((one.frustumCulled = false), (one.renderOrder = -20)));
  scene.add(whole);
  const at = new THREE.Vector3();
  return {
    whole, room,
    /** Where the star hangs, in the world. */
    star: () => star.getWorldPosition(at),
    set({ open = 1, sing = 0, look = [0, 0], blink = 0, sway = 0, time = 0, near = 0 }) {
      for (const { hinge, side } of shutters) hinge.rotation.y = side * open * 2.55 * -1 * -1;
      eyes.position.set(look[0] * 0.015, look[1] * 0.013, 0);
      lids.visible = blink > 0.5;
      lips.scale.set(0.75 + sing * 0.5 - near * 0.1, 0.22 + sing * 1.2, 1);
      head.rotation.z = sway * 0.06 - look[0] * 0.05;
      head.position.x = look[0] * 0.012;
      star.rotation.z = Math.sin(time * 1.3) * 0.12;
      room.visible = open > 0.02;
    },
  };
}
export { strip };
