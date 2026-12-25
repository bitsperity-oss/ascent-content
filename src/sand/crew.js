// Who is on the beach: Jonas in his chair, the gulls, a crab, a stick, stones, and somebody who comes later.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { clamp, follow, isCalm, mix, smooth } from "../../shared/together/film.js";
import { bedAt, LOW, narrowAt, SIZE } from "./beach.js";
import { ball, box, egg, limb, matter, paint, sculpt, seen } from "./sculpt.js";
import { GLSL, MIRRORED, scene, world } from "./stage.js";

const mesh = (shape, material) => new THREE.Mesh(shape, material);
const group = (...children) => new THREE.Group().add(...children);
const cloth = matter();
const shiny = matter({ gloss: 0.6 });

// ---------------------------------------------------------------------------------------------------------------- Jonas
const [NAVY, RUST, WHITE, SKIN, GREY, GOLD, WOOD, BLACK] = [[0.035, 0.06, 0.13], [0.42, 0.095, 0.04], [0.82, 0.8, 0.76], [0.68, 0.36, 0.24], [0.13, 0.13, 0.15], [0.9, 0.55, 0.12], [0.36, 0.2, 0.09], [0.015, 0.015, 0.02]];
export const jonas = (() => {
  const body = mesh(sculpt([
    [egg(0, 0.62, -0.02, 0.25, 0.27, 0.22), NAVY], [egg(0, 0.93, -0.16, 0.25, 0.24, 0.17), NAVY, 0.16],
    [limb([0.22, 1.0, -0.15], [0.35, 0.72, 0.0], 0.085, 0.075), NAVY, 0.06], [limb([0.35, 0.72, 0.0], [0.26, 0.6, 0.24], 0.075, 0.06), NAVY, 0.05], [ball(0.24, 0.59, 0.29, 0.062), SKIN, 0.02],
    [limb([-0.11, 0.5, 0.02], [-0.15, 0.55, 0.46], 0.115, 0.09), GREY, 0.05], [limb([-0.15, 0.55, 0.46], [-0.17, 0.12, 0.64], 0.088, 0.065), GREY, 0.04],
    [limb([0.11, 0.5, 0.02], [0.14, 0.53, 0.44], 0.115, 0.09), GREY, 0.05], [limb([0.14, 0.53, 0.44], [0.24, 0.12, 0.7], 0.088, 0.065), GREY, 0.04],
    [egg(-0.18, 0.07, 0.72, 0.075, 0.07, 0.14), WOOD, 0.03], [egg(0.26, 0.07, 0.78, 0.075, 0.07, 0.14), WOOD, 0.03],
    [egg(0, 1.12, -0.15, 0.125, 0.075, 0.12), RUST, 0.02],
    ...[0.62, 0.76, 0.9].map((y) => [ball(0.03, y, 0.205 - Math.max(0, y - 0.62) * 0.75, 0.02), GOLD]),
  ], [-0.5, -0.05, -0.45], [0.5, 1.3, 1], 0.026), cloth);
  const head = mesh(sculpt([
    [egg(0, 0.17, 0, 0.135, 0.16, 0.14), SKIN], [ball(0, 0.155, 0.15, 0.036), [0.75, 0.3, 0.2], 0.03], [ball(-0.135, 0.17, 0.0, 0.035), SKIN, 0.02], [ball(0.135, 0.17, 0.0, 0.035), SKIN, 0.02],
    [egg(0, 0.045, 0.06, 0.125, 0.15, 0.095), WHITE, 0.03], [egg(-0.045, 0.108, 0.142, 0.05, 0.024, 0.026), WHITE, 0.012], [egg(0.045, 0.108, 0.142, 0.05, 0.024, 0.026), WHITE, 0.012],
    [egg(-0.13, 0.16, -0.04, 0.03, 0.09, 0.07), WHITE, 0.02], [egg(0.13, 0.16, -0.04, 0.03, 0.09, 0.07), WHITE, 0.02], [egg(0, 0.14, -0.1, 0.12, 0.12, 0.07), WHITE, 0.02],
    [limb([-0.082, 0.232, 0.115], [-0.03, 0.238, 0.13], 0.013), WHITE], [limb([0.082, 0.232, 0.115], [0.03, 0.238, 0.13], 0.013), WHITE],
    [ball(-0.052, 0.195, 0.126, 0.014), BLACK], [ball(0.052, 0.195, 0.126, 0.014), BLACK],
  ], [-0.2, -0.15, -0.22], [0.2, 0.38, 0.24], 0.0125), cloth);
  const cap = mesh(sculpt([
    [egg(0, 0.09, -0.02, 0.2, 0.062, 0.2), NAVY], [egg(0, 0.03, 0, 0.158, 0.05, 0.162), NAVY, 0.03], [egg(0, 0.012, 0.13, 0.13, 0.014, 0.1), BLACK, 0.01], [ball(0, 0.052, 0.165, 0.021), GOLD],
  ], [-0.24, -0.05, -0.26], [0.24, 0.2, 0.28], 0.0135), cloth);
  const arm = mesh(sculpt([
    [limb([0, 0, 0], [-0.13, -0.27, 0.15], 0.085, 0.072), NAVY], [limb([-0.13, -0.27, 0.15], [0.03, -0.17, 0.39], 0.072, 0.06), NAVY, 0.05], [ball(0.045, -0.155, 0.43, 0.062), SKIN, 0.02],
  ], [-0.3, -0.42, -0.14], [0.2, 0.14, 0.55], 0.021), cloth);
  const cup = group(
    mesh(paint(new THREE.LatheGeometry([[0.001, 0], [0.052, 0], [0.058, 0.012], [0.062, 0.115], [0.056, 0.115], [0.052, 0.085], [0.001, 0.085]].map(([x, y]) => new THREE.Vector2(x, y)), 28), (x, y) => (y > 0.105 ? [0.05, 0.16, 0.42] : Math.hypot(x, 0) < 0.0515 && y > 0.08 && y < 0.09 ? [0.22, 0.07, 0.015] : [0.85, 0.85, 0.8])), matter({ gloss: 0.7, side: THREE.DoubleSide })),
    mesh(paint(new THREE.TorusGeometry(0.036, 0.009, 8, 20).translate(-0.07, 0.06, 0), [0.85, 0.85, 0.8]), shiny),
  );
  // Striped cloth in a frame of wood.
  const seat = (() => {
    const shape = new THREE.PlaneGeometry(0.64, 1, 44, 30);
    const { position } = shape.attributes;
    const line = [[0.42, 0.5], [0.3, 0.33], [0.06, 0.3], [-0.16, 0.46], [-0.3, 0.8], [-0.42, 1.2], [-0.47, 1.36]];
    for (let i = 0; i < position.count; i++) {
      const v = (position.getY(i) + 0.5) * (line.length - 1.001);
      const j = Math.floor(v);
      const [a, b] = [line[j], line[j + 1]];
      const x = position.getX(i);
      position.setXYZ(i, x, mix(a[1], b[1], v - j) - 0.035 * Math.cos((x / 0.64) * Math.PI), mix(a[0], b[0], v - j));
    }
    shape.computeVertexNormals();
    return mesh(paint(shape, (x) => (Math.floor((x + 0.32) / 0.0915) % 2 ? [0.86, 0.82, 0.72] : [0.62, 0.1, 0.055])), matter({ side: THREE.DoubleSide }));
  })();
  const beam = (a, b, r = 0.024) => {
    const [from, to] = [new THREE.Vector3(...a), new THREE.Vector3(...b)];
    const shape = paint(new THREE.BoxGeometry(r * 2, from.distanceTo(to), r * 1.5), WOOD);
    const one = mesh(shape, cloth);
    one.position.lerpVectors(from, to, 0.5);
    one.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.sub(from).normalize());
    return one;
  };
  const chair = group(seat, ...[-0.35, 0.35].flatMap((x) => [beam([x, 0, 0.56], [x, 1.42, -0.5]), beam([x, 0.52, 0.45], [x, 0, -0.5]), beam([x, 0.03, 0.55], [x, 0.03, -0.5])]), beam([-0.36, 1.38, -0.48], [0.36, 1.38, -0.48]), beam([-0.36, 0.5, 0.43], [0.36, 0.5, 0.43]), beam([-0.36, 0.03, -0.48], [0.36, 0.03, -0.48]));
  const all = group(body, head, arm, chair);
  head.position.set(0, 1.17, -0.13);
  head.add(cap);
  cap.position.set(0, 0.275, -0.005);
  cap.rotation.x = -0.12;
  arm.position.set(-0.22, 1.0, -0.13);
  arm.add(cup);
  const inHand = new THREE.Vector3(0.05, -0.16, 0.48);
  cup.position.copy(inHand);
  all.scale.setScalar(1.12);
  seen(all);
  scene.add(all);
  const state = { at: [4, -1.6], turn: -0.75, look: 0, sip: 0, up: 0, lift: 0, point: 0, float: 0, nod: 0 };
  return Object.assign(state, {
    all, head, cap, cup,
    step(dt, time, water) {
      const [x, z] = state.at;
      const ground = bedAt(x, z);
      const isAfloat = water > ground + 0.12;
      state.float = follow(state.float, isAfloat ? 1 : 0, dt, 2.2);
      const y = Math.max(ground, water - 0.16);
      state.y = follow(state.y ?? ground, y, dt, 3.2);
      const f = state.float;
      all.position.set(x + Math.sin(time * 0.37) * 0.25 * f, state.y + Math.sin(time * 1.5) * 0.05 * f, z + Math.sin(time * 0.29 + 1) * 0.14 * f);
      all.rotation.set(Math.sin(time * 1.2) * 0.055 * f, state.turn + Math.sin(time * 0.4) * 0.22 * f, Math.sin(time * 1.5 + 0.8) * 0.06 * f);
      const breath = Math.sin(time * 1.4) * 0.012;
      body.scale.set(1, 1 + breath * 0.4, 1 + breath);
      head.rotation.set(-state.up * 0.62 + state.sip * 0.02 + breath + state.nod * 0.3, state.look, Math.sin(time * 0.5) * 0.03);
      arm.rotation.set(-state.sip * 0.62 - state.lift * 1.25 + state.point * 0.1, -state.point * 0.2, state.point * 0.9 + state.sip * 0.18);
      // The cup stays level in every hand of a man who likes his tea.
      cup.rotation.set(state.sip * 1.0 + state.lift * 1.25, 0, -state.sip * 0.18 - state.point * 0.9);
      cup.position.copy(inHand);
      cup.position.y += (state.cupUp ?? 0) + (state.cupUp ? Math.sin(time * 3) * 0.02 : 0);
      cap.position.y = 0.275 + (state.capUp ?? 0);
      cap.rotation.y = (state.capUp ?? 0) * 3.2;
      cap.rotation.z = Math.sin((state.capUp ?? 0) * 5) * 0.4;
    },
  });
})();

// ---------------------------------------------------------------------------------------------------------------- the gulls
const gullBody = sculpt([
  [egg(0, 0.27, 0, 0.095, 0.095, 0.19), (x, y, z) => (y > 0.292 - z * 0.12 ? (z < -0.15 ? BLACK : [0.36, 0.41, 0.48]) : WHITE)], [limb([0, 0.29, -0.14], [0, 0.31, -0.31], 0.045, 0.02), (x, y, z) => (z < -0.24 ? BLACK : [0.36, 0.41, 0.48]), 0.05], [limb([0, 0.31, 0.12], [0, 0.42, 0.17], 0.06, 0.048), WHITE, 0.06],
], [-0.13, 0.13, -0.36], [0.13, 0.5, 0.25], 0.0155);
const gullHead = sculpt([
  [egg(0, 0.02, 0, 0.056, 0.055, 0.066), WHITE], [limb([0, 0.01, 0.055], [0, -0.005, 0.135], 0.019, 0.009), [0.95, 0.5, 0.05], 0.01], [ball(-0.045, 0.036, 0.03, 0.011), BLACK], [ball(0.045, 0.036, 0.03, 0.011), BLACK],
], [-0.08, -0.06, -0.09], [0.08, 0.1, 0.16], 0.0075);
const leg = paint(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 6).translate(0, 0.1, 0), [0.9, 0.42, 0.06]);
const wing = (() => {
  const shape = new THREE.PlaneGeometry(0.62, 0.2, 10, 3).rotateX(-Math.PI / 2).translate(0.31, 0, 0);
  const { position } = shape.attributes;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const k = x / 0.62;
    position.setXYZ(i, x, Math.sin(k * 2.6) * 0.07, position.getZ(i) * (1 - k * k * 0.75) - k * k * 0.16 + 0.02);
  }
  shape.computeVertexNormals();
  return paint(shape, (x) => (x > 0.5 ? BLACK : [0.5, 0.55, 0.62]));
})();
const feathers = matter({ side: THREE.DoubleSide });
export const gulls = Array.from({ length: 4 }, (_, i) => {
  const head = mesh(gullHead, shiny);
  head.position.set(0, 0.43, 0.18);
  const legs = [0, 1].map(() => mesh(leg, cloth));
  legs.forEach((one, k) => one.position.set(k ? 0.035 : -0.035, 0, 0));
  const wings = [1, -1].map((side) => {
    const one = mesh(wing, feathers);
    one.position.set(side * 0.05, 0.33, 0.02);
    one.scale.set(side * 0.001, 1, 1);
    return one;
  });
  const all = seen(group(mesh(gullBody, cloth), head, ...legs, ...wings));
  all.scale.setScalar(1.25 + (i % 3) * 0.08);
  scene.add(all);
  const gull = { all, home: [0, 0], x: 0, y: 0, z: 0, turn: i * 1.7, look: 0, wish: 0, up: 0, upWish: 0, flight: 0, isAway: false, t: 0, seed: i * 1.37, next: 1 + i };
  gull.scare = () => {
    if (gull.isAway) return false;
    gull.isAway = true;
    gull.t = 0;
    return true;
  };
  gull.step = (dt, time, water) => {
    gull.t += dt;
    gull.flight = follow(gull.flight, gull.isAway ? 1 : 0, dt, gull.isAway ? 3 : 1.6);
    const f = smooth(gull.flight);
    const [hx, hz] = gull.home;
    const ground = Math.max(bedAt(hx, hz), water - 0.12);
    const a = time * (0.42 + (i % 2) * 0.07) + gull.seed * 2;
    const wide = 5.5 + i * 0.8;
    const [ax, ay, az] = [Math.sin(a) * wide, 4.4 + i * 0.5 + Math.sin(time * 0.7 + i) * 0.4, -7.5 + Math.cos(a) * 3.4];
    all.position.set(mix(hx, ax, f), mix(ground, ay, f), mix(hz, az, f));
    if ((gull.next -= dt) < 0) {
      gull.next = 1.2 + Math.random() * 3;
      gull.wish = (Math.random() - 0.5) * 2.2;
    }
    gull.look = follow(gull.look, gull.upWish ? 0 : gull.wish, dt, 14);
    gull.up = follow(gull.up, gull.upWish, dt, 12);
    head.rotation.set(-gull.up * 0.95, gull.look * (1 - f), gull.up * 0.35 * (i % 2 ? 1 : -1));
    all.rotation.set(0, mix(gull.turn, a + Math.PI / 2, f), f * 0.28);
    const flap = Math.sin(time * (isCalm ? 5 : 11) + gull.seed) * (gull.t < 2.2 || Math.sin(time * 0.6 + gull.seed) > 0.2 ? 0.75 : 0.12);
    wings.forEach((one, k) => {
      one.scale.x = (k ? -1 : 1) * Math.max(0.001, f) * 1.15;
      one.rotation.z = (k ? -1 : 1) * flap * f;
    });
    for (const one of legs) one.scale.y = Math.max(0.05, 1 - f);
  };
  return gull;
});

// ---------------------------------------------------------------------------------------------------------------- the crab
export const crab = (() => {
  const RED = [0.78, 0.13, 0.03];
  const shiny = matter({ gloss: 0.6, glows: 0.1 });
  const cloth = shiny;
  const body = mesh(sculpt([
    [egg(0, 0.09, 0, 0.13, 0.062, 0.09), (x, y) => (y < 0.07 ? [0.85, 0.42, 0.2] : RED)],
    [limb([-0.045, 0.12, 0.06], [-0.055, 0.185, 0.075], 0.011), RED, 0.02], [limb([0.045, 0.12, 0.06], [0.055, 0.185, 0.075], 0.011), RED, 0.02],
    [ball(-0.056, 0.2, 0.077, 0.027), WHITE], [ball(0.056, 0.2, 0.077, 0.027), WHITE], [ball(-0.056, 0.203, 0.095, 0.014), BLACK], [ball(0.056, 0.203, 0.095, 0.014), BLACK],
  ], [-0.17, 0, -0.13], [0.17, 0.25, 0.14], 0.0105), shiny);
  const claw = sculpt([[limb([0, 0, 0], [0.09, 0.02, 0.06], 0.017), RED], [egg(0.125, 0.045, 0.09, 0.043, 0.055, 0.036), RED, 0.02], [limb([0.115, 0.08, 0.1], [0.095, 0.13, 0.105], 0.018, 0.006), RED, 0.01], [limb([0.145, 0.08, 0.1], [0.155, 0.13, 0.105], 0.02, 0.006), RED, 0.01]], [-0.03, -0.03, -0.03], [0.2, 0.15, 0.15], 0.0095);
  const claws = [1, -1].map((side) => {
    const one = mesh(claw, shiny);
    one.position.set(side * 0.1, 0.09, 0.04);
    one.scale.x = side;
    return one;
  });
  const legShape = sculpt([[limb([0, 0, 0], [0.09, 0.05, 0], 0.012), RED], [limb([0.09, 0.05, 0], [0.15, -0.075, 0], 0.012, 0.005), RED, 0.01]], [-0.03, -0.1, -0.03], [0.18, 0.08, 0.03], 0.01);
  const legs = [1, -1].flatMap((side) => [-0.05, 0, 0.05].map((z) => {
    const one = mesh(legShape, cloth);
    one.position.set(side * 0.095, 0.08, z);
    one.scale.x = side;
    return one;
  }));
  for (const one of [...claws, ...legs]) one.material.side = THREE.DoubleSide;
  const all = seen(group(body, ...claws, ...legs));
  all.scale.setScalar(1.7);
  scene.add(all);
  const state = { all, x: 2, z: 1.4, y: 0, isHeld: false, go: undefined, speed: 0, wave: 0, turn: 0, walked: 0, rest: 2 };
  return Object.assign(state, {
    step(dt, time) {
      if (!state.isHeld) {
        if (state.go) {
          const [dx, dz] = [state.go[0] - state.x, state.go[1] - state.z];
          const far = Math.hypot(dx, dz);
          state.speed = follow(state.speed, far < 0.06 ? 0 : state.haste ?? 0.8, dt, 9);
          const k = Math.min(1, (state.speed * dt) / (far || 1));
          state.x += dx * k;
          state.z += dz * k;
          state.walked += state.speed * dt;
          if (far < 0.06) state.go = undefined;
          // It goes sideways, of course.
          state.turn = follow(state.turn, clamp(Math.atan2(-dz * Math.sign(dx || 1), Math.abs(dx)), -0.7, 0.7), dt, 8);
        } else state.speed = follow(state.speed, 0, dt, 9);
        state.y = bedAt(state.x, state.z);
      }
      const go = Math.min(1, state.speed);
      all.position.set(state.x, state.y + Math.abs(Math.sin(state.walked * 24)) * 0.02 * go, state.z);
      all.rotation.set(0, state.turn, Math.sin(state.walked * 24) * 0.07 * go);
      legs.forEach((one, i) => (one.rotation.z = Math.sin(state.walked * 26 + i * 2.1) * 0.5 * go * (i < 3 ? 1 : -1)));
      claws.forEach((one, i) => (one.rotation.z = (i ? -1 : 1) * (Math.sin(time * 1.6 + i) * 0.08 + state.wave * (0.75 + Math.sin(time * 13 + i * 2) * 0.35))));
    },
  });
})();

// ---------------------------------------------------------------------------------------------------------------- the stick
export const stick = (() => {
  const BARK = (x, y, z) => { const k = 0.75 + 0.35 * Math.sin(y * 31 + Math.sin(x * 60) * 2) * Math.sin(y * 7); return [0.4 * k, 0.275 * k, 0.17 * k]; };
  const one = seen(mesh(sculpt([
    [limb([0, 0, 0], [0.02, 0.5, 0.01], 0.022, 0.04), BARK], [limb([0.02, 0.5, 0.01], [-0.03, 1.05, 0.02], 0.04, 0.046), BARK, 0.03], [limb([-0.03, 1.05, 0.02], [0.03, 1.5, 0], 0.046, 0.036), BARK, 0.03], [limb([-0.02, 0.98, 0.02], [0.15, 1.2, 0.05], 0.028, 0.015), BARK, 0.03],
  ], [-0.12, -0.05, -0.08], [0.2, 1.58, 0.12], 0.0155), cloth));
  scene.add(one);
  const state = { one, x: -0.6, z: 0.8, lean: 0.42, bow: 0, down: 0.05, y: 0, vx: 0, vz: 0 };
  return Object.assign(state, {
    step(dt, time) {
      state.y = follow(state.y, state.down, dt, 20);
      one.position.set(state.x, bedAt(state.x, state.z) - state.y, state.z);
      state.vx = follow(state.vx, 0, dt, 5);
      state.vz = follow(state.vz, 0, dt, 5);
      one.rotation.set(0.3 + clamp(state.vz * 0.05, -0.3, 0.3), 0, -state.lean - clamp(state.vx * 0.06, -0.35, 0.35) + Math.sin(time * 0.9) * 0.006, "XZY");
    },
  });
})();

// ---------------------------------------------------------------------------------------------------------------- stones and shells
export function scatter(isFree) {
  const round = [sculpt([[egg(0, 0, 0, 1, 0.55, 0.75), WHITE]], [-1.2, -0.8, -1], [1.2, 0.8, 1], 0.24)];
  const star = sculpt(Array.from({ length: 5 }, (_, i) => [limb([0, 0, 0], [Math.sin(i * 1.2566) * 1, 0, Math.cos(i * 1.2566) * 1], 0.3, 0.13), (x, y, z) => (Math.sin(Math.hypot(x, z) * 24) > 0.3 ? [0.9, 0.42, 0.16] : [0.82, 0.24, 0.07]), 0.25]), [-1.3, -0.4, -1.3], [1.3, 0.4, 1.3], 0.07);
  const shell = sculpt([[egg(0, 0, 0, 1, 0.36, 0.85), (x, y, z) => (Math.sin(Math.atan2(x, z + 0.9) * 26) > 0 ? [0.85, 0.66, 0.55] : [0.8, 0.46, 0.38])], [box(0, 0, -0.78, 0.35, 0.1, 0.16, 0.08), [0.8, 0.5, 0.42], 0.1]], [-1.1, -0.5, -1.1], [1.1, 0.5, 1], 0.075);
  const all = [];
  let seed = 5;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 190; i++) {
    const [x, z] = [LOW.x + random() * SIZE.x, mix(-4.4, 6.4, random() ** 1.3)];
    if (!isFree(x, z)) continue;
    const kind = i % 31 === 7 ? star : i % 9 === 3 ? shell : round[0];
    const size = kind === star ? 0.13 : kind === shell ? 0.055 + random() * 0.035 : 0.018 + random() ** 4 * 0.07;
    const one = kind.clone();
    if (kind === round[0]) {
      const k = 0.25 + random() * 0.5;
      const warm = random();
      paint(one, [k, k * mix(0.8, 0.97, warm), k * mix(0.62, 0.98, warm)]);
    }
    all.push(one.scale(size, size, size).rotateY(random() * 6.3).translate(x, bedAt(x, z) + size * 0.16, z));
  }
  scene.add(seen(mesh(mergeGeometries(all), shiny)));
}

// ---------------------------------------------------------------------------------------------------------------- the one from the mark
const lathe = (points, n = 72) => new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), n);
const OVER = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor };
export const ufo = (() => {
  const own = { shine: { value: 1 }, warm: { value: 0.3 }, blink: { value: 1 }, belly: { value: 0.4 } };
  const vertexShader = "varying vec3 at, n, o; void main(){ vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; o = position; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }";
  const hull = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { ...world, ...own },
    vertexShader,
    fragmentShader: `varying vec3 at, n, o; uniform float shine, belly; ${GLSL}
void main(){
  vec3 m = normalize(n) * (gl_FrontFacing ? 1. : -1.), to = normalize(eye - at); float r = length(o.xz);
  vec3 light = sunCol * max(dot(m, sunDir), 0.) * sunOn(at + m * .08) + softLight(at, m) * .7;
  vec3 c = vec3(.006,.15,.155) * light + vec3(.0,.012,.013) * shine;
  float edge = pow(max(1. - max(dot(m, to), 0.), 0.), 2.6);
  c += (skyAt(reflect(-to, m)) * .4 + TEAL * .42 * shine) * edge;
  c += sunCol * pow(max(dot(normalize(to + sunDir), m), 0.), 90.) * 1.6 + sunCol * pow(max(dot(normalize(to + sunDir), m), 0.), 12.) * .10;
  c += TEAL * shine * .10 * smoothstep(1.3, 1.85, r) * smoothstep(.2, .5, o.y);
  if (o.y < .26) { float ring = exp(-pow((r - .98) * 26., 2.)) + .7 * exp(-pow((r - 1.34) * 22., 2.)); c += TEAL * ring * (.22 + belly * .75) * shine; c += mix(TEAL, vec3(.75,1.,.95), .30 * belly * smoothstep(.8, .2, r)) * smoothstep(.95, .75, r) * (.18 + belly * 1.25) * shine; }
  gl_FragColor = vec4(haze(c, at), 1.);
}`,
  });
  const body = mesh(lathe([[0.001, 0.03], [0.86, 0.02], [0.92, 0.05], [1.3, 0.13], [1.66, 0.27], [1.85, 0.41], [1.885, 0.46], [1.85, 0.505], [1.6, 0.6], [1.3, 0.69], [1.06, 0.745], [0.98, 0.76], [0.001, 0.76]]), hull);
  const glow = (color, power) => new THREE.ShaderMaterial({ uniforms: { ...world, ...own }, vertexShader, fragmentShader: `varying vec3 at, n, o; uniform float warm, blink; ${GLSL} void main(){ gl_FragColor = vec4(vec3(${color}) * ${power}, 1.); }` });
  const line = mesh(new THREE.TorusGeometry(1.875, 0.016, 8, 110).rotateX(Math.PI / 2).translate(0, 0.485, 0), glow("1.,.62,.16", "(.75 + .5 * warm)"));
  const lamps = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    const one = mesh(new THREE.SphereGeometry(0.095, 18, 12), glow("1.,.60,.18", "(.4 + 1.5 * blink)"));
    one.position.set(Math.sin(a) * 1.63, 0.265, Math.cos(a) * 1.63);
    return one;
  });
  const dark = new THREE.ShaderMaterial({ uniforms: { ...world, ...own }, vertexShader, side: THREE.DoubleSide, fragmentShader: `varying vec3 at, n, o; uniform float shine, warm; ${GLSL}
void main(){ vec3 m = normalize(n), to = normalize(eye - at); float e = pow(max(1. - abs(dot(m, to)), 0.), 2.); vec3 c = vec3(.01,.14,.14) * (sunCol * .3 + softLight(at, m)) + TEAL * (.02 + .30 * e) * shine + GOLD * warm * .12; gl_FragColor = vec4(c, 1.); }` });
  const posts = [0, 1, 2, 3].map((i) => {
    const one = mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.16, 10).translate(0, 1.34, 0), dark);
    one.position.set(Math.sin(i * 1.5708 + 0.785) * 0.72, 0, Math.cos(i * 1.5708 + 0.785) * 0.72);
    return one;
  });
  const roof = mesh(lathe([[0.001, 2.28], [0.4, 2.2], [0.74, 1.99], [0.8, 1.93], [0.74, 1.9], [0.001, 1.9]], 48), dark);
  const star = mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    ...OVER,
    uniforms: { ...world, ...own },
    vertexShader: "varying vec2 q; void main(){ q = position.xy * 2.; vec4 p = viewMatrix * modelMatrix * vec4(0., 0., 0., 1.); p.xy += position.xy * 2.7; p.z += .62; gl_Position = projectionMatrix * p; }",
    fragmentShader: `varying vec2 q; uniform float warm; ${GLSL}
void main(){ vec2 a = abs(q) * mix(2.5, 1.7, warm); float r = length(a); float s = pow(a.x * .8 + .002, .55) + pow(a.y * .62 + .002, .55); float star = smoothstep(.86, .60, s); float halo = exp(-r * 3.6) * .42 + exp(-r * 10.) * 1.1;
  vec3 c = vec3(1.,.93,.76) * star * (.7 + 2.4 * warm) + GOLD * halo * (.16 + .8 * warm); c *= smoothstep(1.0, .6, length(q)); gl_FragColor = vec4(c, star * .8); }`,
  }));
  star.position.y = 1.36;
  const domeShape = lathe([[1.0, 0.75], [1.0, 1.0], [1.0, 1.3], [1.0, 1.62], ...Array.from({ length: 14 }, (_, i) => [Math.cos(((i + 1) / 14) * 1.5708) * 1.0, 1.62 + Math.sin(((i + 1) / 14) * 1.5708) * 0.95])], 64);
  const dome = [THREE.BackSide, THREE.FrontSide].map((side, i) => {
    const one = mesh(domeShape, new THREE.ShaderMaterial({
      ...OVER,
      side,
      uniforms: { ...world, ...own },
      vertexShader,
      fragmentShader: `varying vec3 at, n, o; uniform float shine, warm; ${GLSL}
void main(){
  vec3 m = normalize(n) * (gl_FrontFacing ? 1. : -1.), to = normalize(eye - at); float f = 1. - max(dot(m, to), 0.);
  float edge = pow(f, 3.2), back = ${i ? "1." : ".45"};
  float cap = smoothstep(1.9, 2.15, o.y);
  vec3 c = TEAL * shine * (edge * .62 + .012 + cap * .07) * back + skyAt(reflect(-to, m)) * (.06 + edge * .8) * back;
  c += vec3(1.,.50,.10) * warm * (1. - cap) * (.16 + .26 * pow(f, 1.4)) * smoothstep(.7, 1.1, o.y); float amber = (1. - cap) * (1. - warm) * (1. - night); c = c * (1. - amber * .4) + vec3(.85,.33,.05) * amber * .42 * back;
  c += sunCol * pow(max(dot(normalize(to + sunDir), m), 0.), 160.) * 2.6 * back;
  ${i ? "vec3 side_ = normalize(cross(vec3(0.,1.,0.), to)); vec2 g = vec2(dot(m, side_), m.y); float gleam = smoothstep(.10, .0, abs(length(g - vec2(-.12, .12)) - .62) ) * smoothstep(.0, .25, -g.x - .15) * smoothstep(.12,.4,g.y); c += vec3(.55,.95,.92) * gleam * (.30 * shine + .06 * length(sunCol));" : ""}
  gl_FragColor = vec4(haze(c, at), clamp(edge * .6 + cap * .55 + .16 + amber * .5, 0., .94) * back);
}`,
    }));
    one.renderOrder = i ? 6 : 3;
    return one;
  });
  star.renderOrder = 5;
  const all = seen(group(body, line, ...lamps, ...posts, roof, star, ...dome));
  star.layers.disable(1);
  all.visible = false;
  scene.add(all);
  const state = { all, own, at: new THREE.Vector3(12, 9, -6), speed: new THREE.Vector3(), wish: new THREE.Vector3(12, 9, -6), pull: 6, drag: 2.6, tilt: new THREE.Vector2(), wobble: 1, spin: 0, lampAt: new THREE.Vector3() };
  const push = new THREE.Vector3();
  return Object.assign(state, {
    step(dt, time) {
      // It hangs on a spring, and the spring is a little too soft.
      push.copy(state.wish).sub(state.at).multiplyScalar(state.pull).addScaledVector(state.speed, -state.drag);
      state.speed.addScaledVector(push, dt);
      state.at.addScaledVector(state.speed, dt);
      const w = isCalm ? 0.3 : 1;
      state.tilt.x = follow(state.tilt.x, clamp(push.z * 0.018 + state.speed.z * 0.03, -0.6, 0.6), dt, 6);
      state.tilt.y = follow(state.tilt.y, clamp(-push.x * 0.018 - state.speed.x * 0.045, -0.65, 0.65), dt, 6);
      state.spin += dt * 0.35 * state.wobble;
      all.position.copy(state.at);
      all.position.y += Math.sin(time * 1.9) * 0.09 * state.wobble * w;
      all.rotation.set(state.tilt.x + Math.sin(time * 2.3) * 0.05 * state.wobble * w + (state.bow ?? 0), state.spin, state.tilt.y + Math.cos(time * 1.7) * 0.06 * state.wobble * w, "XZY");
      all.updateMatrixWorld();
      star.getWorldPosition(state.lampAt);
      lamps.forEach((one, i) => (one.scale.setScalar(0.8 + 0.3 * Math.max(0, Math.sin(time * 4 - i * 1.257)))));
    },
  });
})();

// ---------------------------------------------------------------------------------------------------------------- the tower out of light
export const HIGH = 5;
export const WIDE = [2.0, 0.6];
const TURNS = 2.6;
const BAND = 0.46;
export const paper = (() => {
  const canvas = Object.assign(document.createElement("canvas"), { width: 2048, height: 512 });
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  const state = { canvas, texture, aspect: { value: 4 }, box: { x: 0, z: 0, w: 4, h: 1 } };
  /** Copies what was written in the sand, so that it can be wound around the tower. */
  state.copy = (lines) => {
    const all = lines.flat();
    const [x0, x1] = [Math.min(...all.map(([x]) => x)), Math.max(...all.map(([x]) => x))];
    const [z0, z1] = [Math.min(...all.map(([, z]) => z)), Math.max(...all.map(([, z]) => z))];
    const h = Math.max(0.5, (z1 - z0) / 1.4);
    const w = Math.max(0.5, x1 - x0);
    const air = 0.16;
    const g = canvas.getContext("2d");
    // As high as the band. What is very wide gets a smaller hand.
    const aspect = clamp(w / h + 0.5, 1.2, 7.5);
    const scale = Math.min(512 * (1 - air * 2) / h, (512 * (aspect - 0.4)) / w);
    state.aspect.value = aspect;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = "#000";
    g.fillRect(0, 0, 2048, 512);
    g.setTransform(2048 / (512 * aspect), 0, 0, 1, 0, 0);
    g.lineCap = g.lineJoin = "round";
    for (const [wide, light, blur] of [[62, 0.16, 30], [40, 0.25, 12], [25, 1, 0]]) {
      g.strokeStyle = g.shadowColor = `rgb(255 255 255 / ${light})`;
      g.shadowBlur = blur;
      g.lineWidth = wide;
      g.beginPath();
      for (const line of lines) line.forEach(([x, z], i) => {
        const [u, v] = [256 * aspect + (x - (x0 + x1) / 2) * scale, 256 + ((z - (z0 + z1) / 2) / 1.4) * scale];
        if (i) g.lineTo(u, v);
        else g.moveTo(u, v), g.lineTo(u + 0.1, v);
      });
      g.stroke();
    }
    texture.needsUpdate = true;
    state.box = { x: (x0 + x1) / 2, z: (z0 + z1) / 2, w, h, scale, aspect };
  };
  return state;
})();
const HELIX = `
const float TURNS = ${TURNS.toFixed(3)}, BAND = ${BAND.toFixed(3)};
uniform vec3 foot, head; uniform vec2 wide; uniform float aspect, scroll, wound;
float reach(float T){ return 6.28318 * (wide.x * T + (wide.y - wide.x) * T * T / (2. * TURNS)); }
float bandHigh(){ return (head.y - foot.y) / TURNS * BAND; }`;
export const tower = (() => {
  const own = { foot: { value: new THREE.Vector3() }, head: { value: new THREE.Vector3(0, 5, 0) }, wide: { value: new THREE.Vector2(...WIDE) }, solid: { value: 0 }, light: { value: 0 }, wound: { value: 0 }, scroll: { value: 0 }, door: { value: 0 }, flare: { value: 0 }, words: { value: paper.texture }, aspect: paper.aspect };
  const shape = new THREE.CylinderGeometry(1, 1, 1, 128, 40, true);
  const parts = [THREE.BackSide, THREE.FrontSide].map((side, i) => {
    const one = mesh(shape, new THREE.ShaderMaterial({
      ...OVER,
      side,
      uniforms: { ...world, ...own },
      vertexShader: `varying vec3 at, n; varying float v, a; ${HELIX}
void main(){ v = uv.y; a = uv.x * 6.28318; float r = mix(wide.x, wide.y, v); vec3 out_ = vec3(sin(a), 0., cos(a)); at = mix(foot, head, v) + out_ * r; n = normalize(out_ + vec3(0., (wide.x - wide.y) / max(head.y - foot.y, .1), 0.)); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
      fragmentShader: `varying vec3 at, n; varying float v, a; uniform sampler2D words; uniform float solid, light, door, flare; ${GLSL} ${HELIX}
float arch(vec2 q, vec2 s){ q.y -= s.y - s.x; return max(q.y > 0. ? length(q) - s.x : abs(q.x) - s.x, -q.y - s.y + s.x); }
void main(){
  vec3 to = normalize(eye - at), m = normalize(n); float f = clamp(1. - abs(dot(m, to)), 0., 1.); float high = head.y - foot.y;
  float isBack = ${i ? "0." : "1."};
  float streak = texture2D(noise, vec2(a * .16, v * .04 + time * .004)).r; streak = smoothstep(.35, .9, streak);
  // Before it is glass it is only light.
  vec3 soft = TEAL * (.07 + .30 * v * v + .22 * pow(f, 2.)) * (.7 + .6 * streak) * (.82 + .18 * sin(v * 60. - time * 9.));
  float edge = pow(f, 6.) * 1.5 + pow(f, 2.) * .16;
  float T0 = v * TURNS - a / 6.28318, q = fract(T0), T = v * TURNS - q;
  float in_ = step(q, BAND) * step(0., T);
  float lineUp = exp(-abs(q - BAND) * 46.) + exp(-abs(q - BAND) * 11.) * step(q, BAND) * .35, lineLow = exp(-min(q, 1. - q) * 70.) * .35;
  vec3 glassy = TEAL * (edge + .018 + streak * .035) + TEAL * in_ * (.03 + .10 * q / BAND) + mix(TEAL, vec3(.7,1.,.95), .22) * (lineUp * .85 + lineLow * .5) * step(0., v * TURNS - q + .5);
  // What was written lies on the band and climbs with it.
  float along = (reach(T) - scroll) / (bandHigh() * aspect);
  float ink = texture2D(words, vec2(along, q / BAND)).r * step(q, BAND) * smoothstep(wound * TURNS, wound * TURNS - .12, T) * smoothstep(-.02, .06, T) * smoothstep(1., .93, v);
  glassy += mix(vec3(1.,.78,.38), vec3(.92,1.,.90), .30) * ink * (1.7 + flare * 2.5) * (isBack > .5 ? .22 : 1.);
  glassy += TEAL * (exp(-max(v, 0.) * high * 16.) * 1.5 + exp(-max(1. - v, 0.) * high * 3.) * .35);
  float d = abs(mod(a - door + 3.14159, 6.28318) - 3.14159) * mix(wide.x, wide.y, v), hole = 0.;
  if (isBack < .5) {
    float d1 = arch(vec2(d, v * high), vec2(.25, .74)), d2 = arch(vec2(d, v * high - high * .80), vec2(.075, .30));
    float o = min(d1, d2); hole = smoothstep(.012, -.012, o);
    glassy = mix(glassy, vec3(.002,.03,.035), hole * .92) + mix(TEAL, vec3(.7,1.,.95), .4) * exp(-abs(o) * 40.) * 1.1;
  }
  float grown = smoothstep(1. - solid * 1.25, 1. - solid * 1.25 + .2, v);
  vec3 c = min(mix(soft, glassy * (1. - night * .12), grown) * light, vec3(16.));
  float cover = mix(.10 + .10 * f, .34 + .4 * pow(f, 3.) + hole * .5 + ink * .4, grown) * min(light, 1.);
  gl_FragColor = vec4(haze(c, at), cover * (isBack > .5 ? .5 : 1.));
}`,
    }));
    one.frustumCulled = false;
    one.renderOrder = i ? 4 : 1;
    one.visible = false;
    one.layers.enable(MIRRORED);
    scene.add(one);
    return one;
  });
  return Object.assign(own, { show: (is) => parts.forEach((one) => (one.visible = is)) });
})();

/** The two golden beams of the mark. */
export const rays = (() => {
  const own = { power: { value: 0 }, turn: { value: 0 } };
  const long = 30;
  const shape = new THREE.CylinderGeometry(long * 0.235, 0.12, long, 64, 30, true).rotateZ(-Math.PI / 2).translate(long / 2, 0, 0);
  const all = new THREE.Group();
  for (const side of [0, 1]) {
    const one = mesh(shape, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, premultipliedAlpha: true, side: THREE.DoubleSide,
      uniforms: { ...world, ...own },
      vertexShader: "varying vec3 at, n; varying float k; void main(){ k = position.x / 30.; vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }",
      fragmentShader: `varying vec3 at, n; varying float k; uniform float power; ${GLSL}
void main(){ vec3 to = normalize(eye - at); float thick = abs(dot(normalize(n), to)); float dust = .6 + .8 * texture2D(noise, at.xy * .03 + vec2(at.z * .02, time * .012)).r;
  float a = pow(smoothstep(.0, .95, thick), 1.7) * exp(-k * 7.5) * (1. - k) * .27; a *= dust * smoothstep(.0, .012, k); gl_FragColor = vec4(vec3(1.,.54,.13) * a * power * (1. + 2.2 * exp(-k * 14.)), 0.); }`,
    }));
    one.rotation.y = side * Math.PI;
    one.renderOrder = 7;
    one.frustumCulled = false;
    all.add(one);
  }
  seen(all, { hasShadow: false });
  all.visible = false;
  scene.add(all);
  return Object.assign(own, { all });
})();

// ---------------------------------------------------------------------------------------------------------------- the grains that carry the words up
export const grains = (() => {
  const MANY = 15000;
  const from = new THREE.BufferAttribute(new Float32Array(MANY * 3), 3);
  const to = new THREE.BufferAttribute(new Float32Array(MANY * 4), 4);
  const shape = new THREE.BufferGeometry();
  shape.setAttribute("position", from);
  shape.setAttribute("to", to);
  const own = { ...Object.fromEntries(["foot", "head", "wide", "aspect", "scroll", "wound"].map((key) => [key, tower[key]])), t: { value: 0 }, px: { value: 800 } };
  const points = new THREE.Points(shape, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, premultipliedAlpha: true,
    uniforms: { ...world, ...own },
    vertexShader: `attribute vec4 to; uniform float t, px, time; varying float k, s; ${HELIX}
void main(){
  s = to.w; float late = to.z; k = clamp((t - late) / (2.6 + s * .9), 0., 1.); float e = k * k * (3. - 2. * k);
  float T = to.x, q = to.y; float v = (T + q) / TURNS; float a = T * 6.28318;
  vec2 o = position.xz - foot.xz; float r0 = length(o), a0 = atan(o.x, o.y);
  float turns = 6.28318 * (2. + floor(s * 2.)); float aim = a - a0 - floor((a - a0) / 6.28318) * 6.28318 + turns;
  float ang = a0 + aim * e * e; float r1 = mix(wide.x, wide.y, v) + .03; float r = mix(r0, r1 + .5 * sin(k * 3.14159) * (.4 + s), smoothstep(0., .85, k));
  float y = mix(position.y, mix(foot.y, head.y, v), pow(e, 1.25)) + sin(k * 3.14159) * .25 * s;
  vec3 p = vec3(foot.x + sin(ang) * r, y, foot.z + cos(ang) * r);
  vec4 q_ = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * q_;
  gl_PointSize = clamp(px * (.013 + .017 * s) / -q_.z, 1., 9.) * step(.0001, k) * step(k, .9999);
}`,
    fragmentShader: `varying float k, s; void main(){ float r = length(gl_PointCoord - .5); float a = smoothstep(.5, .1, r); vec3 c = mix(vec3(1.,.62,.24), mix(vec3(.2,1.,.85), vec3(1.,.95,.75), s), smoothstep(.05, .55, k)); gl_FragColor = vec4(c * a * mix(.55, .8, smoothstep(.2, .8, k)) * smoothstep(0., .04, k), 0.); }`,
  }));
  points.frustumCulled = false;
  points.visible = false;
  points.renderOrder = 8;
  points.layers.enable(MIRRORED);
  scene.add(points);
  return {
    own, points,
    /** Takes the lines apart into grains and gives each its place on the band. */
    fill(lines) {
      const pieces = [];
      let sum = 0;
      for (const line of lines) for (let i = 1; i < line.length; i++) {
        const l = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
        if (l > 0) pieces.push([line[i - 1], line[i], (sum += l)]);
      }
      if (!pieces.length) return;
      const { x, z, scale, aspect } = paper.box;
      const high = (HIGH / TURNS) * BAND;
      const [a, b] = WIDE;
      const reach = (T) => 2 * Math.PI * (a * T + ((b - a) * T * T) / (2 * TURNS));
      const whole = reach(TURNS - 0.3);
      const copies = Math.max(1, Math.floor(whole / (high * aspect)));
      for (let i = 0; i < MANY; i++) {
        const at = Math.random() * sum;
        let [low, top] = [0, pieces.length - 1];
        while (low < top) { const m = (low + top) >> 1; if (pieces[m][2] < at) low = m + 1; else top = m; }
        const [p, q] = pieces[low];
        const t = Math.random();
        const [gx, gz] = [mix(p[0], q[0], t) + (Math.random() - 0.5) * 0.12, mix(p[1], q[1], t) + (Math.random() - 0.5) * 0.12];
        from.setXYZ(i, gx, bedAt(gx, gz) + 0.02, gz);
        // Where the same spot of the writing lies on the band, in one of its copies.
        const u = (256 * aspect + (gx - x) * scale) / (512 * aspect);
        const across = 1 - (256 + ((gz - z) / 1.4) * scale) / 512;
        const far = (Math.floor(Math.random() * copies) + u) * high * aspect;
        let T = far / (2 * Math.PI * a);
        for (let n = 0; n < 6; n++) T -= (reach(T) - far) / (2 * Math.PI * (a + ((b - a) * T) / TURNS));
        to.setXYZW(i, clamp(T, 0, TURNS - 0.2), clamp(across, 0, 1) * BAND, (T / TURNS) * 2.6 + Math.random() * 0.9, Math.random());
      }
      from.needsUpdate = to.needsUpdate = true;
    },
  };
})();

// Where the wave meets the tower the water goes up.
export const spray = (() => {
  const MANY = 14000;
  const shape = new THREE.BufferGeometry();
  shape.setAttribute("position", new THREE.BufferAttribute(new Float32Array(MANY * 3), 3));
  shape.setAttribute("seed", new THREE.BufferAttribute(Float32Array.from({ length: MANY * 4 }, () => Math.random()), 4));
  const own = { t: { value: -1 }, foot: tower.foot, px: grains.own.px };
  const points = new THREE.Points(shape, new THREE.ShaderMaterial({
    ...OVER,
    uniforms: { ...world, ...own },
    vertexShader: `attribute vec4 seed; uniform float t, px; uniform vec3 foot; varying float k; varying vec3 at;
void main(){
  // Most of it comes from the side of the sea and flies past on both sides.
  float a = 3.14159 + (seed.x - .5) * (seed.x > .5 ? 1. : 1.) * 4.6; float late = abs(seed.x - .5) * 1.0 + seed.w * .5; float s = t - late; float life = 1.0 + seed.y * 1.0; k = s / life;
  vec3 dir = vec3(sin(a), 0., cos(a)); vec3 v = dir * (.6 + seed.z * 2.2) + vec3(0., 2.6 + 7.4 * seed.y * (1. - abs(seed.x - .5) * 1.1), 1.8 * seed.w);
  at = vec3(foot.x, foot.y + .35, foot.z) + dir * 2.02 + v * s + vec3(0., -5.2, 0.) * s * s;
  vec4 p = viewMatrix * vec4(at, 1.); gl_Position = projectionMatrix * p; gl_PointSize = s > 0. && k < 1. ? clamp(px * (.018 + .055 * seed.w * seed.w * seed.w * seed.w) * (1. + k * .7) / -p.z, 1., 60.) : 0.;
}`,
    fragmentShader: `varying float k; varying vec3 at; ${GLSL} void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., .2, r) * (1. - k) * .8; vec3 c = (softLight(at, vec3(0.,1.,0.)) * 1.2 + sunCol * .32 + TEAL * pool.w * .5) * .9; gl_FragColor = vec4(c * a, a); }`,
  }));
  points.frustumCulled = false;
  points.visible = false;
  points.renderOrder = 8;
  scene.add(points);
  return { own, points };
})();

// ---------------------------------------------------------------------------------------------------------------- all the others along the coast
export const others = (() => {
  // Nobody planned them: how far out, how far from the water, how large. Some stand together, and in places there is nobody for a long while.
  const RIGHT = [[-11, 1.5, 1.08], [-27, 4, 0.86], [-33, 11, 0.72], [-63, 1.5, 1.05], [-94, 1, 1.12], [-101, 9, 0.8], [-112, 3, 0.95], [-171, 2, 1.1], [-184, 15, 0.85], [-262, 3, 1.05], [-288, 9, 0.9], [-405, 3, 1.1]];
  const LEFT = [[-16, 2, 0.98], [-46, 1.5, 0.85], [-55, 1, 1.12], [-62, 10, 0.75], [-101, 3, 1], [-146, 1.5, 0.92], [-153, 12, 0.8], [-206, 1, 1.12], [-219, 5, 0.9], [-318, 4, 1.1], [-338, 13, 0.85], [-352, 3, 0.95]];
  const places = [RIGHT, LEFT].flatMap((list, k) => list.map(([z, deep, size], i) => {
    const side = k ? -1 : 1;
    const x = side * (narrowAt(z, side) + deep);
    return { side, i, x, y: bedAt(x, z) - 0.1, z, size };
  }));
  const quad = new THREE.InstancedBufferGeometry();
  quad.setAttribute("position", new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
  quad.setIndex([0, 1, 2, 0, 2, 3]);
  quad.setAttribute("where", new THREE.InstancedBufferAttribute(new Float32Array(places.flatMap(({ x, y, z, size }) => [x, y, z, size])), 4));
  quad.setAttribute("late", new THREE.InstancedBufferAttribute(new Float32Array(places.map(({ i }) => i)), 1));
  quad.instanceCount = places.length;
  const own = { called: { value: -1 }, sent: { value: -10 } };
  // Far away the mark is painted onto a small pane.
  const panes = mesh(quad, new THREE.ShaderMaterial({
    ...OVER,
    depthTest: true,
    uniforms: { ...world, ...own },
    vertexShader: `attribute vec4 where; attribute float late; varying vec2 q; varying float on, hit; varying vec3 at; uniform float called, sent;
void main(){ q = vec2(position.x * 9., position.y * 9.6 - .3); vec4 p = viewMatrix * vec4(where.xyz, 1.); vec4 u = viewMatrix * vec4(0., 1., 0., 0.); float far = max(1., -p.z / 150.); p.xy += (vec2(q.x, 0.) + u.xy * q.y) * where.w * far; at = where.xyz; on = clamp((called - late) * 1.3, 0., 1.); hit = exp(-pow((sent - late) * 1.1, 2.)); gl_Position = projectionMatrix * p; }`,
    fragmentShader: `varying vec2 q; varying float on, hit; varying vec3 at; ${GLSL}
void main(){
  if (on <= 0.) discard; vec3 c = vec3(0.); float cover = 0.; float px = length(vec2(dFdx(q.x), dFdy(q.y))) + .01; float ax = abs(q.x);
  float down = 5. * (1. - smoothstep(.0, .75, on)); // it lets its light down
  if (q.y > down && q.y < 5.) { float w = mix(2., .6, q.y / 5.); float e = ax - w; float in_ = smoothstep(px, -px, e);
    float s = fract(q.y / 5. * 2.3 - asin(clamp(q.x / w, -1., 1.)) / 6.283 + .3); c += TEAL * in_ * (.10 + .30 * smoothstep(0., .5, s) * step(s, .5) + .9 * exp(-abs(s - .5) * 20.)); c += TEAL * (exp(-abs(e) / (px + .04)) * 1.2 + exp(-abs(e) * 1.6) * .10); cover += in_ * .35; }
  c += TEAL * exp(-abs(q.y) * 6.) * smoothstep(3., 1., ax) * smoothstep(.6, .8, on) * .9;
  float disc = length(vec2(q.x / 1.9, (q.y - 5.4) / .34)) - 1.; float d_ = smoothstep(px, -px, disc * .4); c = mix(c, vec3(.004,.07,.075) + TEAL * .12, d_); c += vec3(1.,.6,.2) * exp(-abs(disc) * 9.) * step(5.4, q.y) * step(ax, 2.) * .55 + TEAL * exp(-abs(disc) * 7.) * .35; cover = max(cover, d_);
  float lamps_ = min(min(length(q - vec2(0., 5.36)), length(vec2(ax - 1.05, q.y - 5.32))), 9.); c += vec3(1.,.7,.3) * smoothstep(.10 + px, .02, lamps_) * 1.6;
  vec2 h = vec2(ax, max(q.y - 6.75, 0.)); float dome = max(length(h) - 1., 5.6 - q.y); c += TEAL * exp(-abs(dome) / (px + .05)) * .7 * step(5.5, q.y); c += TEAL * smoothstep(px, -px, dome) * .05;
  float lit = smoothstep(.7, 1., on) * (1. + hit * 2.2);
  vec2 s_ = vec2(q.x, q.y - 6.45); float r = length(s_); float star = smoothstep(.9, .5, pow(abs(s_.x) * 1.1 + .001, .55) + pow(abs(s_.y) * .8 + .001, .55));
  c += (vec3(1.,.95,.8) * star * 3. + GOLD * (exp(-r * 1.7) * 1.3 + .12 / (r * r + .12))) * lit;
  float fan = smoothstep(.30, .26, abs(s_.y) / (ax + .05)) * smoothstep(8.6, 1.2, ax) * smoothstep(.6, 1.2, ax); c += GOLD * fan * .20 * lit;
  c *= smoothstep(9., 6.5, ax) * smoothstep(9.3, 8., q.y);
  float near_ = exp(-pow(length(at - eye) / 620., 1.6)); gl_FragColor = vec4(c * near_ * (1. - boxed), cover * near_ * (1. - boxed) * smoothstep(0., .2, on)); if (length(gl_FragColor) < .004) discard;
}`,
  }));
  panes.frustumCulled = false;
  panes.visible = false;
  panes.renderOrder = 2;
  panes.layers.enable(MIRRORED);
  scene.add(panes);

  // Houses, with somebody still awake.
  const lights = [];
  for (let i = 0; i < 260; i++) {
    const z = -6 - 330 * Math.random() ** 2.2;
    const deep = 2 + Math.random() ** 1.7 * 16;
    const side = i % 2 ? 1 : -1;
    lights.push(side * (narrowAt(z, side) + deep), 0.9 + deep * 0.16 + Math.random() * 0.8, z);
  }
  const houses = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(lights, 3)), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, premultipliedAlpha: true,
    uniforms: { ...world, px: grains.own.px },
    vertexShader: "varying float k; uniform float px; void main(){ vec4 p = viewMatrix * vec4(position, 1.); k = fract(position.x * 7.31 + position.y * 3.7); gl_Position = projectionMatrix * p; gl_PointSize = clamp(px * .55 / -p.z, 2.5, 26.); }",
    fragmentShader: `varying float k; ${GLSL} void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.,.52,.18) * (smoothstep(.34, .2, r) * .9 + exp(-r * 5.) * .35) * (.4 + .6 * k) * smoothstep(.55, .95, night) * (1. - boxed) * smoothstep(1., .8, r), 0.); }`,
  }));
  houses.frustumCulled = false;
  houses.layers.enable(MIRRORED);
  houses.visible = false;
  scene.add(houses);

  // The words run from lamp to lamp.
  const strip = { t: { value: -1 }, bright: { value: 0 } };
  const threads = [1, -1].map((side) => {
    const line = [];
    return { side, line, mesh: undefined };
  });
  /** Lays the paths of the words along the coast, beginning at our own lamp. */
  function lay(lamp) {
    for (const one of threads) {
      const stops = [lamp, ...places.filter(({ side }) => side === one.side).map(({ x, y, z, size }) => new THREE.Vector3(x, y + 6.45 * size, z))];
      const [position, uv, index] = [[], [], []];
      let long = 0;
      let before;
      for (let i = 0; i < stops.length - 1; i++) for (let k = 0; k <= 24; k++) {
        const t = k / 24;
        const p = new THREE.Vector3().lerpVectors(stops[i], stops[i + 1], t);
        const gap = stops[i].distanceTo(stops[i + 1]);
        p.y += Math.sin(t * Math.PI) * gap * 0.085;
        if (before) long += p.distanceTo(before);
        before = p;
        const high = 0.55 + long * 0.008;
        for (const v of [0, 1]) {
          position.push(p.x, p.y + (v - 0.5) * high * 2, p.z);
          uv.push(i + t, v, long, high * 2);
        }
        const n = position.length / 3;
        if (n >= 4) index.push(n - 4, n - 3, n - 2, n - 2, n - 3, n - 1);
      }
      const shape = new THREE.BufferGeometry();
      shape.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
      shape.setAttribute("path", new THREE.Float32BufferAttribute(uv, 4));
      shape.setIndex(index);
      one.mesh?.geometry.dispose();
      one.mesh ??= mesh(shape, new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, premultipliedAlpha: true, side: THREE.DoubleSide,
        uniforms: { ...world, ...strip, words: { value: paper.texture }, aspect: paper.aspect, way: { value: one.side } },
        vertexShader: "attribute vec4 path; varying vec4 w; void main(){ w = path; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
        fragmentShader: `varying vec4 w; uniform sampler2D words; uniform float t, bright, aspect, way, time, boxed;
void main(){ float front = t - w.x; if (front < 0.) discard; float u = (w.z * way - time * way * 1.6) / (w.w * aspect); float ink = texture2D(words, vec2(u, w.y)).r;
  float thread = exp(-abs(w.y - .5) * 34.) * .35; float head = exp(-front * 2.6); float a = (ink * (.75 + 2.4 * head) + thread * (.4 + 2. * head)) * smoothstep(0., .06, front) * smoothstep(.02, .3, w.x);
  gl_FragColor = vec4(mix(vec3(1.,.70,.30), vec3(.55,1.,.88), smoothstep(0., 9., w.x) * .6) * a * bright * (1. - boxed), 0.); }`,
      }));
      one.mesh.geometry = shape;
      one.mesh.frustumCulled = false;
      one.mesh.renderOrder = 9;
      if (!one.mesh.parent) scene.add(one.mesh);
      one.mesh.visible = false;
      one.mesh.layers.enable(MIRRORED);
    }
  }
  return { own, strip, places, lay, show(is) { panes.visible = is; houses.visible = is; for (const one of threads) if (one.mesh) one.mesh.visible = is; } };
})();
