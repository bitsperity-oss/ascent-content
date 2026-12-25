// The swing carousel. Every seat is a weight on a chain, reckoned a hundred and twenty times a second: it rises because it turns, and it falls,
// swings on and knocks against its neighbour when the turning stops. Whatever drives it comes as a push from outside.
import * as THREE from "three";
import { clamp, mix, smooth } from "../../../shared/together/film.js";
import { Clay, dice, paint, V } from "./clay.js";
import { heightAt, crownLamp, rideLamp, SEATS, world } from "./land.js";

const { sin, cos, PI, hypot, abs, max, min } = Math;
/** How high the chains hang, how far from the middle, how long they are. In metres. */
export const TOP = 6.35;
export const OUT = 3.35;
export const CHAIN = 4.95;
export const BULBS = 96;
/** So many of them belong to the wheel. The others are only lit when there is more money than ever. */
export const USUAL = 56;

const RED = "#b3241f";
const CREAM = "#f2dfb6";
const GOLD = "#d99a35";
const TEAL = "#0e5a55";
const DARK = "#3a1512";

function foot() {
  const clay = new Clay();
  clay.turned([[0, 0], [2.7, 0], [2.7, 0.16], [2.35, 0.16], [2.35, 0.34], [2, 0.34], [2, 0.52], [0, 0.52]], 48, (p, n) => (n.y > 0.5 ? "#9a6a4a" : "#7a2b20"));
  for (let i = 0; i < 24; i++) { const a = (i / 24) * PI * 2; clay.box(0.34, 0.12, 0.03, i % 2 ? GOLD : CREAM, { x: sin(a) * 2.36, y: 0.2, z: cos(a) * 2.36, ry: a }); }
  return clay.mesh();
}
/** What turns: the painted drum, the crown with its boards, the roof. */
function wheel() {
  const clay = new Clay();
  const n = 16;
  const striped = (a, b, many = n) => (p) => { const k = Math.floor(((Math.atan2(p.x, p.z) / (PI * 2) + 1.0001) % 1) * many); return k % 2 ? a : b; };
  // The drum: narrow at the hip, and it opens like a flower under the crown.
  const drum = new THREE.LatheGeometry([[0.92, 0.52], [0.92, 0.75], [0.8, 0.86], [0.74, 1.4], [0.6, 2.6], [0.58, 3.5], [0.7, 4.3], [1.05, 5.0], [1.75, 5.65], [2.7, 6.05], [3.5, 6.2]].map(([r, y]) => new THREE.Vector2(r, y)), n * 2).toNonIndexed();
  drum.computeVertexNormals();
  clay.add(drum, (p, _n, i) => { const at = drum.attributes.position; const t = Math.floor(i / 6) * 6; let [x, z] = [0, 0]; for (let k = 0; k < 6; k++) { x += at.getX(t + k); z += at.getZ(t + k); } return p.y < 0.8 ? GOLD : striped(p.y > 4.9 ? TEAL : RED, CREAM)(V(x, 0, z)); });
  for (const [r, y, thick] of [[0.94, 0.78, 0.05], [0.79, 1.5, 0.035], [0.62, 3.0, 0.035], [0.8, 4.45, 0.05], [1.35, 5.35, 0.045]]) clay.add(new THREE.TorusGeometry(r, thick, 6, 40), GOLD, { y, rx: PI / 2 });
  // Little mirrors round the hip
  for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * PI * 2; clay.add(new THREE.SphereGeometry(0.17, 10, 8), "#bfe0de", { x: sin(a) * 0.63, y: 2.25, z: cos(a) * 0.63, ry: a, s: [1, 1.7, 0.3] }).add(new THREE.TorusGeometry(0.18, 0.03, 5, 18), GOLD, { x: sin(a) * 0.67, y: 2.25, z: cos(a) * 0.67, ry: a, s: [1, 1.7, 1] }); }
  // The beams that carry the chains
  for (let i = 0; i < SEATS; i++) { const a = (i / SEATS) * PI * 2; clay.box(0.12, 0.16, 2.9, DARK, { x: cos(a) * 2.35, y: 6.2, z: sin(a) * 2.35, ry: PI / 2 - a }).add(new THREE.SphereGeometry(0.1, 8, 6), GOLD, { x: cos(a) * OUT, y: 6.28, z: sin(a) * OUT }); }
  // The boards of the crown: sixteen shields, each with its arch and its picture
  const R = 3.98;
  for (let i = 0; i < n; i++) {
    const a = ((i + 0.5) / n) * PI * 2;
    const w = 2 * R * Math.tan(PI / n) * 0.985;
    const shield = new THREE.Shape();
    shield.moveTo(-w / 2, 0.12).quadraticCurveTo(0, -0.32, w / 2, 0.12).lineTo(w / 2, 0.86).bezierCurveTo(w * 0.32, 0.88, w * 0.24, 1.34, 0, 1.36).bezierCurveTo(-w * 0.24, 1.34, -w * 0.32, 0.88, -w / 2, 0.86).lineTo(-w / 2, 0.12);
    const body = new THREE.ExtrudeGeometry(shield, { depth: 0.07, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.03, bevelSegments: 1, curveSegments: 8 });
    const at = { x: sin(a) * R, y: 6.12, z: cos(a) * R, ry: a };
    clay.add(body, (p, nn) => (abs(nn.z) < 0.8 ? GOLD : i % 2 ? RED : CREAM), at);
    clay.add(new THREE.CircleGeometry(0.3, 20), i % 2 ? CREAM : TEAL, { ...at, x: sin(a) * (R + 0.12), z: cos(a) * (R + 0.12), y: 6.72 });
    clay.add(new THREE.TorusGeometry(0.3, 0.035, 5, 22), GOLD, { ...at, x: sin(a) * (R + 0.12), z: cos(a) * (R + 0.12), y: 6.72 });
    // A flower with eight petals in every picture
    for (const turn of [0, 1, 2, 3].map((k) => (k * PI) / 4)) clay.add(new THREE.OctahedronGeometry(0.2), i % 2 ? RED : GOLD, { ...at, x: sin(a) * (R + 0.13), z: cos(a) * (R + 0.13), y: 6.72, rz: turn, s: [0.42, 1, 0.1] });
  }
  clay.add(new THREE.RingGeometry(3.3, 4.0, 48), DARK, { y: 6.2, rx: PI / 2 });
  // The roof, bent like a tent
  const roof = new THREE.LatheGeometry([[3.95, 0], [3, 0.42], [2, 0.98], [1.1, 1.68], [0.45, 2.45], [0.22, 2.9]].map(([r, y]) => new THREE.Vector2(r, y)), n * 2, PI / n / 1).toNonIndexed();
  roof.computeVertexNormals();
  clay.add(roof, (_p, _n, i) => { const at = roof.attributes.position; const t = Math.floor(i / 6) * 6; let [x, z] = [0, 0]; for (let k = 0; k < 6; k++) { x += at.getX(t + k); z += at.getZ(t + k); } return striped(RED, CREAM)(V(x, 0, z)); }, { y: 7.02 });
  clay.add(new THREE.SphereGeometry(0.27, 14, 10), GOLD, { y: 10.02 }).pole(0.05, 0.02, 0.75, GOLD, { y: 10.2 }, 6);
  return clay.mesh(paint({ rim: 1, material: { side: THREE.DoubleSide } }));
}
function chair() {
  const clay = new Clay();
  clay.box(0.56, 0.05, 0.46, "#a3271f", { y: -0.06, z: 0.02 }).box(0.6, 0.05, 0.05, GOLD, { y: -0.07, z: 0.26 });
  clay.box(0.56, 0.42, 0.045, "#a3271f", { y: 0.02, z: -0.24 }).box(0.6, 0.06, 0.06, GOLD, { y: 0.42, z: -0.24 });
  for (const s of [-1, 1]) clay.box(0.045, 0.05, 0.5, GOLD, { x: s * 0.3, y: 0.24 }).box(0.045, 0.32, 0.045, GOLD, { x: s * 0.3, y: -0.04, z: 0.2 });
  return clay.geometry();
}
/** What somebody owes hangs under the seat: an iron weight, and it is always the same. */
function weight() {
  const clay = new Clay();
  clay.turned([[0, 0], [0.2, 0], [0.235, 0.05], [0.235, 0.3], [0.2, 0.37], [0.1, 0.4], [0.075, 0.46], [0, 0.47]], 16, "#4a4f57");
  clay.add(new THREE.TorusGeometry(0.075, 0.022, 6, 14), "#6a7078", { y: 0.53 });
  clay.add(new THREE.TorusGeometry(0.237, 0.014, 5, 20), "#8b929b", { y: 0.17, rx: PI / 2 });
  clay.pole(0.012, 0.012, 0.25, "#777d86", { y: 0.58 }, 5);
  return clay.geometry();
}

const up = V();
const ahead = V();
const side = V();
const m = new THREE.Matrix4();
const q = new THREE.Quaternion();

export function createRide() {
  const group = new THREE.Group();
  const turning = wheel();
  const chairs = new THREE.InstancedMesh(chair(), paint(), SEATS);
  const debts = new THREE.InstancedMesh(weight(), paint({ rim: 2.4 }), SEATS);
  const LINKS = 40;
  const links = new THREE.InstancedMesh(new THREE.TorusGeometry(0.036, 0.0105, 4, 7).scale(0.72, 1.5, 1), new THREE.MeshLambertMaterial({ color: "#b9bfc4" }), SEATS * 2 * LINKS);
  const bulbs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.085, 1), new THREE.MeshBasicMaterial(), BULBS);
  bulbs.setColorAt(0, new THREE.Color());
  for (const one of [chairs, debts, links, bulbs]) (one.frustumCulled = false), one.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  group.add(foot(), turning, chairs, debts, links, bulbs);

  const luck = dice(12);
  const seats = Array.from({ length: SEATS }, (_, i) => {
    const a = (i / SEATS) * PI * 2;
    const at = V(cos(a) * OUT, TOP - CHAIN, sin(a) * OUT);
    return { a, at, was: at.clone(), top: V(), twist: 0, spin: 0, goal: 0, basis: new THREE.Matrix4(), turn: new THREE.Quaternion(), rider: undefined, luck: luck() };
  });
  // Where every bulb sits on the wheel: the edge of the crown first, in an order that always looks even, then the ribs under it.
  const order = (many) => Array.from({ length: many }, (_, i) => i).sort((a, b) => ((a * 0.618034) % 1) - ((b * 0.618034) % 1));
  const sits = [];
  for (const i of order(USUAL)) { const a = ((i + 0.5) / USUAL) * PI * 2; sits.push([a, 4.2, i % 2 ? 7.14 : 6.1]); }
  for (const i of order(BULBS - USUAL)) { const a = ((i % 8) / 8 + 1 / 16) * PI * 2; const k = Math.floor(i / 8) / 4; sits.push([a, mix(3.4, 0.75, k), mix(7.45, 9.35, k ** 1.5)]); }

  const ride = {
    group, seats, links, debts, chairs,
    angle: 0, speed: 0,
    /** 0 to 1: how much the bearings hold it back; more to make it stand. */
    drag: 0.2, brake: 0,
    /** How still the air is: more, and the chairs come to rest. */
    air: 0.16,
    /** 1 makes the chairs turn to where they shall look, without swinging round again and again. */
    firm: 0,
    lit: new Float32Array(BULBS), flash: new Float32Array(BULBS), money: 0,
    bump: 0, knocks: [],
    push(by) {
      ride.speed = max(0, ride.speed + by);
      ride.bump = min(1.4, ride.bump + abs(by) * 4);
    },
    bulb(i, to = V()) {
      const [a, r, y] = sits[i];
      return to.set(cos(a + ride.angle) * r, y, sin(a + ride.angle) * r);
    },
    /** The seat a bulb hangs above. */
    under: (i) => Math.floor((sits[i][0] / (PI * 2)) * SEATS) % SEATS,
    step(dt, time) {
      const parts_ = Math.ceil(dt * 120);
      const h = dt / parts_;
      ride.knocks.length = 0;
      for (let s = 0; s < parts_; s++) {
        ride.speed = max(0, ride.speed - (ride.speed * ride.drag + ride.brake) * h);
        ride.angle += ride.speed * h;
        const keep = Math.exp(-ride.air * h);
        for (const seat of seats) {
          const a = seat.a + ride.angle;
          seat.top.set(cos(a) * OUT, TOP, sin(a) * OUT);
          const { at, was } = seat;
          const [x, y, z] = [at.x, at.y, at.z];
          at.x += (x - was.x) * keep;
          at.y += (y - was.y) * keep - 9.81 * h * h;
          at.z += (z - was.z) * keep;
          was.set(x, y, z);
        }
        for (let i = 0; i < SEATS; i++) {
          // Two who come too close push each other away, and it turns their chains.
          const [one, two] = [seats[i], seats[(i + 1) % SEATS]];
          up.subVectors(two.at, one.at);
          const far = up.length();
          if (far < 1.18) {
            up.multiplyScalar(((1.18 - far) / far) * 0.5);
            one.at.sub(up);
            two.at.add(up);
            const hit = (1.18 - far) * 60;
            if (hit > 0.35) ride.knocks.push(min(1, hit));
            one.spin += hit * 0.5 * (one.luck - 0.35);
            two.spin -= hit * 0.5 * (two.luck - 0.35);
          }
        }
        for (const seat of seats) {
          up.subVectors(seat.at, seat.top).setLength(CHAIN);
          seat.at.copy(seat.top).add(up);
          seat.spin += (-(seat.twist - seat.goal) * mix(1.5, 3.4, ride.firm) - seat.spin * mix(0.42, 2.2, ride.firm)) * h;
          seat.twist += seat.spin * h;
        }
      }
      ride.bump *= Math.exp(-dt * 3.2);
      for (let i = 0; i < BULBS; i++) ride.flash[i] *= Math.exp(-dt * 3.5);
      ride.shape(time);
    },
    /** Puts everything where it is now. */
    shape(time = 0) {
      turning.rotation.y = -ride.angle;
      let link = 0;
      for (const [i, seat] of seats.entries()) {
        const a = seat.a + ride.angle;
        up.subVectors(seat.top, seat.at).normalize();
        ahead.set(-sin(a), 0, cos(a));
        ahead.addScaledVector(up, -ahead.dot(up)).normalize();
        side.crossVectors(up, ahead);
        const c = cos(seat.twist);
        const s = sin(seat.twist);
        const fx = ahead.clone().multiplyScalar(c).addScaledVector(side, s);
        const sx = V().crossVectors(up, fx);
        seat.basis.makeBasis(sx, up, fx);
        seat.turn.setFromRotationMatrix(seat.basis);
        seat.up = seat.up ? seat.up.copy(up) : up.clone();
        chairs.setMatrixAt(i, m.copy(seat.basis).setPosition(seat.at));
        debts.setMatrixAt(i, m.copy(seat.basis).setPosition(seat.at.x - up.x * 0.94 - fx.x * 0.12, seat.at.y - up.y * 0.94 - fx.y * 0.12, seat.at.z - up.z * 0.94 - fx.z * 0.12));
        world.seats.value[i].copy(seat.at).addScaledVector(up, 0.35);
        // Two chains, and they wind round each other as far as the chair has turned.
        const wound = min(1, abs(seat.twist) / 3);
        for (const k of [-1, 1]) for (let l = 0; l < LINKS; l++) {
          const t = (l + 0.5) / LINKS;
          const turned = seat.twist * (1 - t);
          const r = 0.3 * k * (1 - wound * 4 * t * (1 - t) * 0.86);
          const [cc, ss] = [cos(turned) * r, sin(turned) * r];
          const y = 0.24 + t * (CHAIN - 0.24);
          // The links stand across each other.
          const [ax, bx] = l % 2 ? [side, ahead] : [ahead, side];
          const e = links.instanceMatrix.array;
          const o = link++ * 16;
          e[o] = ax.x; e[o + 1] = ax.y; e[o + 2] = ax.z; e[o + 3] = 0;
          e[o + 4] = up.x; e[o + 5] = up.y; e[o + 6] = up.z; e[o + 7] = 0;
          e[o + 8] = bx.x; e[o + 9] = bx.y; e[o + 10] = bx.z; e[o + 11] = 0;
          e[o + 12] = seat.at.x + up.x * y + side.x * cc - ahead.x * ss;
          e[o + 13] = seat.at.y + up.y * y + side.y * cc - ahead.y * ss;
          e[o + 14] = seat.at.z + up.z * y + side.z * cc - ahead.z * ss;
          e[o + 15] = 1;
        }
        if (seat.rider) {
          const { group: body } = seat.rider;
          body.position.copy(seat.at).addScaledVector(up, -0.46 * (seat.rider.small ?? 1)).addScaledVector(fx, -0.06);
          body.quaternion.copy(seat.turn);
        }
      }
      let all = 0;
      for (let i = 0; i < BULBS; i++) {
        const on = ride.lit[i];
        all += on;
        ride.bulb(i, up);
        const size = i < USUAL ? 1 : 0.8 * smooth(on * 3);
        bulbs.setMatrixAt(i, m.makeScale(size, size, size).setPosition(up));
        const live = on * (0.94 + 0.06 * sin(time * 9 + i * 2.7)) + ride.flash[i] * 1.6;
        bulbs.instanceColor.setXYZ(i, 0.05 + live * 3.4, 0.035 + live * 2.1, 0.03 + live * 0.95);
      }
      ride.money = all;
      for (const one of [chairs, debts, links, bulbs]) one.instanceMatrix.needsUpdate = true;
      bulbs.instanceColor.needsUpdate = true;
      const light = (min(all, 100) / USUAL) ** 0.75 * (1 + ride.bump * 0.12);
      world.ride.value = light * 1.15;
      rideLamp.intensity = light * 50;
      crownLamp.intensity = light * 13;
      return ride;
    },
    /** Lets the seats find the place that belongs to a speed at once, for the beginning of a scene. */
    settle(speed, angle = ride.angle) {
      Object.assign(ride, { speed, angle });
      let lean = 0;
      for (let i = 0; i < 60; i++) lean = mix(lean, Math.atan((speed * speed * (OUT + CHAIN * sin(lean))) / 9.81), 0.4);
      for (const seat of seats) {
        const a = seat.a + angle;
        const r = OUT + CHAIN * sin(lean);
        seat.at.set(cos(a) * r, TOP - CHAIN * cos(lean), sin(a) * r);
        const b = a - speed / 120;
        seat.was.set(cos(b) * r, seat.at.y, sin(b) * r);
        seat.top.set(cos(a) * OUT, TOP, sin(a) * OUT);
        seat.twist = seat.spin = seat.goal = 0;
      }
      ride.lean = lean;
    },
    /** Lights so many bulbs at once. */
    fill(many) {
      for (let i = 0; i < BULBS; i++) ride.lit[i] = i < many ? 1 : 0;
    },
    /** How far out the seats fly, on average. */
    get reach() {
      return seats.reduce((sum, { at }) => sum + hypot(at.x, at.z), 0) / SEATS;
    },
  };
  ride.settle(0);
  ride.shape();
  return ride;
}
export { clamp, heightAt };
