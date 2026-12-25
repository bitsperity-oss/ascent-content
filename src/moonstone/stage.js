// The picture: where everything is and how it is painted. The story only changes `S`; here it is followed with weight.
import { Matrix4 } from "three/src/math/Matrix4.js";
import { Quaternion } from "three/src/math/Quaternion.js";
import { Vector3 } from "three/src/math/Vector3.js";
import { clamp, follow, isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { createGl, createLens } from "./gl.js";
import { createHands, mixPose, POSES } from "./hand/hand.js";
import { createLight, drawSheets, loadPicture } from "./light.js";
import { createStone } from "./stone.js";

export const STONE = 0.37;
const FOV = Math.tan((30 * Math.PI) / 360);
const PALM = new Vector3(0.01, 0.46, 0.1);
const TILT = -0.7;
export const RINGS = [8, 12, 16, 20, 24, 28, 32, 36];
export const CROWD = RINGS.reduce((a, b) => a + b, 0);
/** The pictures of the app, and in the first one the button to approve: middle and size, in parts of the picture. */
const PICTURES = { wide: [0.849, 0.853, 0.227, 0.127], tall: [0.5, 0.766, 0.89, 0.108] };
const GOLD = [1, 0.6, 0.19];
const PALE = [0.5, 0.62, 1];

export async function createStage(canvas) {
  const g = createGl(canvas);
  if (!g) return undefined;
  const { gl } = g;
  const lens = createLens(g);
  const stone = createStone(g);
  const hands = await createHands(g);
  const light = createLight(g, CROWD + 40);
  const sheets = drawSheets(g);
  const app = {};
  await Promise.all(Object.entries(PICTURES).map(async ([name, button]) => {
    const [ask, ring] = await Promise.all([loadPicture(g, `ask-${name}.webp`), loadPicture(g, `ring-${name}.webp`)]);
    app[name] = { ask, ring, button };
  }));
  // The own hand once more, small, for what one sees of it through the stone.
  const through = g.target(256, 256, { depth: true });

  /** What the story turns. Everything ending in To is gone after. */
  const S = {
    time: 0, light: 1, wake: 0, flash: 1, core: 1, charge: 0, curl: 0, grow: 0, sleep: 0, pane: 1,
    pull: new Vector3(), dist: 2.3, distTo: 2.3, at: [0, 0.16], atTo: [0, 0.16], ease: 1.5,
    lean: [0, 0], leanTo: [0, 0], spin: new Vector3(), toBlue: 0, turn: new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), 0.62), sway: 1,
    others: [], shape: [0.6, 0.8, 1.1, 2.3], smallShape: [-0.5, 0.7, 3.1, 0.4],
    shade: 0, crowd: { come: 0, dim: 1, lit: new Float32Array(RINGS.length), touched: new Float32Array(CROWD), turn: 0 },
    plumb: { come: 0, sheets: [] }, slab: { come: 0, sweep: 0, changed: 0, press: 0, m: new Matrix4(), shape: [1, 1], app: app.wide }, rings: [],
  };
  let [W, H, ratio] = [1, 1, 1];
  const view = new Matrix4();
  const eye = new Vector3();
  const look = new Matrix4();
  const windowDir = new Vector3(-0.45, 0.62, 0.64).normalize();
  const UP = new Vector3(0, 1, 0);
  const place = new Vector3();
  const total = new Quaternion();
  const [q1, q2] = [new Quaternion(), new Quaternion()];
  const REST = S.turn.clone();
  const coreAt = [0.1, 0.02, 0.04];
  /** Which way the layers look on the whole, and which way they would have to look to throw the window into the eye. */
  const layers = () => new Vector3(0, 0.62 / 0.8, 0.7846 / 0.56).normalize().applyQuaternion(total);
  const best = windowDir.clone().add(new Vector3(0, 0, 0.35)).normalize().add(new Vector3(0, 0, 1)).normalize();

  const turned = (x, y, z, order = "ZX") => {
    const m = new Matrix4();
    const parts = { X: () => new Matrix4().makeRotationX(x), Y: () => new Matrix4().makeRotationY(y), Z: () => new Matrix4().makeRotationZ(z) };
    for (const axis of order) m.multiply(parts[axis]());
    return m;
  };
  const project = (p) => {
    const e = view.elements;
    const w = e[3] * p.x + e[7] * p.y + e[11] * p.z + e[15];
    return { x: ((e[0] * p.x + e[4] * p.y + e[8] * p.z + e[12]) / w / 2 + 0.5) * W, y: (0.5 - (e[1] * p.x + e[5] * p.y + e[9] * p.z + e[13]) / w / 2) * H, w };
  };

  // Rings of hands, each a little closer to the eye than the one before, so that they come past us while we fall back.
  const crowd = [];
  {
    let i = 0;
    const random = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
    RINGS.forEach((many, ring) => {
      for (let k = 0; k < many; k++, i++) {
        const angle = ((k + ((ring + 1) % 2) * 0.5) / many) * Math.PI * 2 + (random(i) - 0.5) * 0.12;
        const far = 2.2 + ring * 0.98 + (random(i + 500) - 0.5) * 0.3;
        crowd.push({ angle, far, ring, i, near: ring ? ring * 0.62 - 0.5 + (random(i + 900) - 0.5) * 0.5 : -1.1, roll: (random(i + 300) - 0.5) * 0.35, tilt: -0.1 - random(i + 700) * 0.35, side: random(i + 40) < 0.5 ? -1 : 1, row: 8 + Math.floor(random(i + 77) * 8), size: 0.8 + random(i + 11) * 0.2 });
      }
    });
  }
  for (let v = 0; v < 8; v++) {
    const some = (n) => { const x = Math.sin((v * 7 + n) * 91.7) * 9631.3; return x - Math.floor(x); };
    const pose = mixPose(POSES.ask, some(1) < 0.5 ? POSES.flat : POSES.hold, some(2));
    pose.fan = pose.fan.map((f, i) => f + (some(i + 3) - 0.5) * 7);
    pose.bend = pose.bend.map((finger, i) => finger.map((b) => b + (some(i + 9) - 0.4) * 10));
    hands.pose(8 + v, pose);
  }

  /** Where a hand is that asks: P its palm, `out` from 0 to 1 how far it has gone back into the dark. */
  function matrixOf(one) {
    const { P, side, roll = 0, tilt = 0.3, size = 1 } = one;
    const away = one.out;
    const dx = P.x - S.pull.x * 0.4;
    const dy = P.y - S.pull.y * 0.4;
    const long = Math.hypot(dx, dy) || 1;
    const angle = Math.atan2(dx / long, -dy / long) + roll;
    const breath = isCalm ? 0 : Math.sin(S.time * 0.9 + one.seed) * 0.025;
    const center = new Vector3(P.x + (dx / long) * away * 3.2, P.y + (dy / long) * away * 3.2 + breath, P.z - away * 1.4);
    if (one.reach) center.lerp(new Vector3(0, 0.1, 0.2), one.reach);
    const m = turned(tilt + (one.bow ?? 0), 0, angle).multiply(new Matrix4().makeScale(side * size, size, size));
    const palm = PALM.clone().applyMatrix4(m);
    return m.setPosition(center.sub(palm));
  }
  const signOn = (m, size = 0.33) => m.clone().multiply(new Matrix4().makeTranslation(-0.01, 0.47, 0.15)).multiply(new Matrix4().makeScale(size, size, size));

  return {
    S, project, light, crowd, sheets, hands,
    isGold: GOLD,
    write: light.write,
    get frame() {
      const hy = S.dist * FOV;
      return { hx: (hy * W) / H, hy };
    },
    /** A point of the window (in parts, from the middle, up is plus) in the plane of the stone. */
    inPlane(x, y) {
      const hy = S.distTo * FOV;
      return new Vector3(((x - S.atTo[0]) * hy * W) / H, (y - S.atTo[1]) * hy, 0);
    },
    center: () => project(place),
    /** 1 when the blue sheet fills the stone. */
    blue: () => Math.abs(layers().dot(best)),
    /** Lays the slab, wide or tall: middle in the plane of the stone, half its width, how it is turned. */
    laySlab(name, { x, y, z }, half, turnY, turnX = -0.06) {
      const { ask } = (S.slab.app = app[name]);
      const inner = half - 0.1;
      S.slab.shape = [half, (inner * ask.high) / ask.wide + 0.1];
      S.slab.m = turned(turnX, turnY, 0, "YX").setPosition(x, y, z);
    },
    /** Where the button of the picture is in the window: { x, y, w, h }. */
    button() {
      const inner = [S.slab.shape[0] - 0.1, S.slab.shape[1] - 0.1];
      const [x, y, w, h] = S.slab.app.button;
      const at = (i, k) => project(new Vector3(((x + i * w) * 2 - 1) * inner[0], (1 - (y + k * h) * 2) * inner[1], 0).applyMatrix4(S.slab.m));
      const [a, b] = [at(-0.5, -0.5), at(0.5, 0.5)];
      return { x: a.x, y: a.y, w: b.x - a.x, h: b.y - a.y };
    },
    /** The warm point on the screen. */
    core() {
      const p = new Vector3(...coreAt).applyQuaternion(total).multiplyScalar(STONE).add(place);
      const { x, y } = project(p);
      return { x, y, size: Math.max(30, (STONE * 0.75 * H) / (S.dist * FOV * 2)) };
    },
    radius: () => (STONE * 0.95 * H) / (S.dist * FOV * 2),
    resize(size) {
      ({ W, H, ratio } = size);
      canvas.width = Math.round(W * ratio);
      canvas.height = Math.round(H * ratio);
      lens.resize(canvas.width, canvas.height);
    },
    step(dt) {
      S.time += dt;
      S.dist = follow(S.dist, S.distTo, dt, S.ease);
      for (const i of [0, 1]) {
        S.at[i] = follow(S.at[i], S.atTo[i], dt, S.ease);
        S.lean[i] = follow(S.lean[i], S.leanTo[i], dt, 2.2);
      }
      if (S.toBlue) {
        const now = layers();
        if (now.dot(best) < 0) now.negate();
        S.spin.addScaledVector(now.clone().cross(best), S.toBlue * 9 * dt).multiplyScalar(Math.exp(-dt * 3 * S.toBlue));
      }
      const speed = S.spin.length();
      if (speed > 1e-4) S.turn.premultiply(q1.setFromAxisAngle(q2 && place.copy(S.spin).divideScalar(speed), speed * dt)).normalize();
      S.spin.multiplyScalar(Math.exp(-dt * 1.5));
      // Left alone it finds back to the side on which the light lies best.
      if (S.settle) S.turn.slerp(REST, 1 - Math.exp(-dt * S.settle * clamp(1 - speed)));
      const far = eye.set(Math.sin(S.lean[0]) * S.dist, Math.sin(S.lean[1]) * S.dist, Math.cos(S.lean[0]) * Math.cos(S.lean[1]) * S.dist);
      look.lookAt(far, place.set(0, 0, 0), UP).setPosition(eye);
      const near = 0.1;
      const h = FOV * near;
      const p = new Matrix4().makePerspective((-h * W) / H, (h * W) / H, h, -h, near, 60);
      p.elements[8] = -S.at[0];
      p.elements[9] = -S.at[1];
      view.multiplyMatrices(p, look.clone().invert());
      const slow = S.time * 0.42;
      const sway = isCalm ? S.sway * 0.35 : S.sway;
      total.copy(S.turn).premultiply(q1.setFromAxisAngle(UP, Math.sin(slow) * 0.34 * sway)).premultiply(q2.setFromAxisAngle(new Vector3(1, 0, 0), Math.sin(slow * 0.73 + 1) * 0.2 * sway));
      place.copy(S.pull);
      place.y += isCalm ? 0 : Math.sin(S.time * 0.8) * 0.008 * Math.min(1, S.grow);
    },
    draw() {
      const e = view.elements;
      const spot = project(place);
      const screen = [canvas.width, canvas.height];
      const stoneAt = place.toArray();
      const day = S.wake * (1 - 0.55 * S.sleep);
      const charge = S.charge;
      const inside = smooth(S.curl);
      const lit = [(0.05 + charge * 0.9 + inside * 0.12) * day * S.core, (0.16 + charge * 0.5 + inside * 0.05) * day, (0.52 + charge * 0.25 + inside * 0.1) * day];
      const usual = { view: e, eye: eye.toArray(), stone: stoneAt, window: windowDir.toArray(), ratio, engrave: 1, lineWide: clamp(mix(1.5, 0.95, (S.dist - 5) / 10), 0.95, 1.5) * (W < 600 ? 0.82 : 1) };

      // My hand.
      const curl = [0, 1, 2, 3, 4].map((i) => smoother(clamp(S.curl * 1.35 - [0.35, 0.18, 0.1, 0.05, 0][i])));
      const rest = isCalm ? 0 : Math.sin(S.time * 0.7) * 0.02;
      hands.pose(0, mixPose(POSES.hold, POSES.shut, curl.map((c) => clamp(c + 0.02 + rest + charge * 0.05))));
      const mine = turned(TILT + inside * 0.42, 0, 0.05 - inside * 0.05);
      const palm = PALM.clone().add(new Vector3(0, inside * 0.1, mix(0.23, 0.17, inside))).applyMatrix4(mine);
      mine.setPosition(place.clone().sub(palm));
      const own = [{ m: mine, row: 0, come: day * 0.35 + 0.65, tint: GOLD, sign: 0 }];

      if (S.grow > 0 && S.dist < 9) {
        through.begin();
        gl.clearColor(0, 0, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.enable(gl.DEPTH_TEST);
        hands.draw(own, false, { ...usual, stoneLight: lit.map((v) => v * 0.5), far: 30, grow: S.grow, ratio: 0.5 });
      }

      lens.scene.begin();
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      light.back({ at: [spot.x / W, 1 - spot.y / H], size: screen, glow: day * (0.5 + charge + S.crowd.come * 6) * (1 - 0.6 * inside) * clamp(3.2 / S.dist, 0.2, 1), warm: charge * day, pane: S.pane * S.wake, time: S.time, fibre: stone.fibre });
      if (S.grow > 0) hands.draw(own, true, { ...usual, stoneLight: lit, far: 30, grow: S.grow > 3.5 ? 0 : S.grow });

      const signs = [];
      const others = S.others.map((one) => {
        const m = (one.m = matrixOf(one));
        hands.pose(one.row, one.pose);
        if (one.pen > 0) signs.push({ m: signOn(m), row: one.sign, pen: one.pen, glow: one.glow, wide: 1, beam: one.beam });
        return { m, row: one.row, come: one.light * (1 - one.out * 0.9), tint: PALE.map((v, i) => mix(v, GOLD[i], one.gold)), sign: one.pen * one.glow * 0.8 };
      });
      hands.draw(others, true, { ...usual, stoneLight: lit.map((v) => v * 0.7), far: 30, grow: 0 });

      if (S.crowd.come > 0) {
        const all = [];
        const wide = W / H < 1 ? 0.8 : 1;
        for (const one of crowd) {
          const come = smoother(clamp(S.crowd.come * 1.6 - one.ring * 0.075));
          if (come <= 0.002) continue;
          const angle = one.angle + S.crowd.turn * (one.ring % 2 ? 1 : -1) * (0.5 + one.ring * 0.06);
          const far = one.far * wide * mix(1.35, 1, come);
          const wave = isCalm ? 0 : Math.sin(S.time * 0.6 + one.i * 1.7) * 0.05;
          const m = turned(one.tilt + wave, 0, angle + one.roll + Math.PI).multiply(new Matrix4().makeScale(one.side * one.size, one.size, one.size));
          const at = new Vector3(-Math.sin(angle) * far, Math.cos(angle) * far, one.near - (1 - come) * 1.5);
          m.setPosition(at.sub(PALM.clone().applyMatrix4(m)));
          one.m = m;
          const glow = S.crowd.lit[one.ring];
          const mark = Math.max(0, S.crowd.touched[one.i]);
          all.push({ m, row: one.row, come: come * S.crowd.dim * (0.22 + 0.5 * glow) * (1.08 - one.ring * 0.08 + mark * 0.8), tint: PALE.map((v, i) => mix(v * 0.7, GOLD[i], glow)), sign: glow * (0.32 + mark) });
          signs.push({ m: signOn(m, 0.36), row: 32 + one.i, pen: glow > 0 ? clamp(glow * 1.05) : 0, glow: (1.7 + mark * 3) * glow * (0.45 + 0.55 * S.crowd.dim), wide: clamp(12 / S.dist, 0.62, 1) });
        }
        hands.draw(all, false, { ...usual, stoneLight: lit.map((v) => v * 4), far: S.dist + 1, grow: 0 });
      }

      const e3 = new Matrix4().makeRotationFromQuaternion(total).elements;
      const right = new Vector3().setFromMatrixColumn(look, 0).toArray();
      const up = new Vector3().setFromMatrixColumn(look, 1).toArray();
      const common = { many: W < 600 || H < 500 ? 13 : 18, view: e, eye: eye.toArray(), right, up, screen, windowDir: windowDir.toArray(), behind: through.map, time: S.time };
      stone.draw({ ...common, place: stoneAt, reach: STONE * 1.35, turn: [e3[0], e3[1], e3[2], e3[4], e3[5], e3[6], e3[8], e3[9], e3[10]], size: STONE, flash: S.flash * (1 + charge * 0.9) * (1 - inside * 0.55), core: S.core * (1 + charge * 2.6 + inside * 0.8), wake: S.wake, ember: 1 + charge * 3.5 + inside, cloud: 1, seed: S.shape, coreAt, glare: 6 * day * (1 - inside * 0.8) });

      const plumb = S.plumb;
      if (plumb.come > 0) {
        for (const sheet of plumb.sheets) {
          if (sheet.light <= 0) continue;
          const m = turned(-0.25, 0, sheet.roll ?? 0).multiply(new Matrix4().makeScale(sheet.size, sheet.size * 0.703, 1)).setPosition(sheet.x, sheet.y, sheet.z ?? 0.1);
          light.flat({ view: e, place: m.elements, kind: 1, paper: sheets[sheet.paper], light: sheet.light, lamp: [(plumb.x - sheet.x) / sheet.size, 0.9, sheet.lit, 0], time: S.time, ratio }, true);
          if (sheet.pen > 0) signs.push({ m: m.clone().multiply(new Matrix4().makeTranslation(0.62, -0.5, 0.02)).multiply(new Matrix4().makeScale(0.27, 0.27 / 0.703, 1)), row: sheet.sign, pen: sheet.pen, glow: 1.1 * sheet.light, wide: 0.9, beam: sheet.beam, from: [plumb.x, plumb.y - plumb.size * 0.62, plumb.z] });
        }
        const at = turned(0, 0, Math.sin(S.time * 0.8) * 0.03).multiply(new Matrix4().makeScale(plumb.size, plumb.size, 1)).setPosition(plumb.x, plumb.y, plumb.z);
        light.flat({ view: e, place: at.elements, kind: 0, paper: sheets[0], light: plumb.come * (0.8 + plumb.work), time: S.time, ratio, lamp: [0, 0, 0, 0] }, true);
        const t = new Matrix4().makeRotationFromQuaternion(q1.setFromAxisAngle(UP, S.time * 0.5)).multiply(turned(0, 0, 1.45)).elements;
        const small = plumb.size * 0.17 * plumb.come;
        stone.draw({ ...common, place: [plumb.x, plumb.y - plumb.size * 0.6, plumb.z + 0.05], reach: small * 1.35, turn: [t[0], t[1], t[2], t[4], t[5], t[6], t[8], t[9], t[10]], many: 8, size: small, flash: 1.1, core: 0.5 + plumb.work * 2.2, wake: plumb.come, ember: 1 + plumb.work * 2, cloud: 1, seed: S.smallShape, coreAt: [0, 0, 0], glare: 5 });
      }

      const slab = S.slab;
      if (slab.come > 0) {
        const n = new Vector3(0, 0, 1).transformDirection(slab.m).toArray();
        light.slab({ view: e, place: slab.m.elements, shape: slab.shape, paper: slab.app.ask.map, after: slab.app.ring.map, fibre: stone.fibre, eye: eye.toArray(), from: stoneAt, windowDir: windowDir.toArray(), face: n, come: slab.come, sweep: slab.sweep, changed: slab.changed, press: slab.press, ratio, button: slab.app.button });
      }
      const from = new Vector3(...coreAt).applyQuaternion(total).multiplyScalar(STONE).add(place).toArray();
      light.signs(signs, { view: e, eye: eye.toArray(), screen, wide: 1.55 * ratio * (W < 600 ? 0.8 : 1), from });
      for (const ring of S.rings) {
        const size = ring.size;
        const m = look.clone().setPosition(place).multiply(new Matrix4().makeScale(size, size, size));
        light.flat({ view: e, place: m.elements, kind: 2, paper: sheets[0], light: ring.light, lamp: [ring.k, ...ring.color], time: S.time, ratio });
      }
      light.dust({ view: e, eye: eye.toArray(), stone: stoneAt, wind: [S.time * 0.006, S.time * 0.004, S.time * 0.003], time: S.time, ratio, much: day * (S.dist > 9 ? 0.6 : 1), lit: [0.22 + charge * 0.6, 0.3 + charge, 0, 0] });
      lens.draw({ time: S.time, light: S.light, bloom: 0.17, shade: S.shade, eye: [spot.x / W, 1 - spot.y / H] });
    },
  };
}
