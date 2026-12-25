// The bank's book on its desk between white columns over the sea, and the hand that holds the only pen.
// The same large book lies on a rock in the village when somebody changes an old page.
import * as THREE from "three";
import { mix } from "../../../shared/together/film.js";
import { HIGH, createBooks, swell } from "./book.js";
import { blend, egg, join, limb, place, skin } from "./nets.js";
import { createLargePages, LARGE } from "./pages.js";
import { isSmall, matter, onPage, scene } from "./stage.js";

const MARBLE = `float v = n3(loc * .35), w = n3(loc * 1.3 + v), fine = n3(loc * 5.);
c = mix(vec3(.80, .77, .71), vec3(.95, .93, .88), w); c = mix(c, vec3(.55, .54, .53), smoothstep(.035, .0, abs(v + w * .35 - .68)) * .5); c *= .93 + .1 * fine; shine = .35;`;

/** A right hand that writes. The tip of the pen is at zero. */
function handGeometry() {
  const cell = isSmall ? 0.026 : 0.019;
  const finger = (x, y, z, points, a, b) => points.slice(1).reduce((d, p, i) => Math.min(d, limb(x, y, z, ...points[i], ...p, mix(a, b, i / (points.length - 1)), mix(a, b, (i + 1) / (points.length - 1)))), 9);
  const hand = (x, y, z) => {
    let d = blend(egg(x - 0.40, y + 0.10, z - 0.17, 0.17, 0.14, 0.085), limb(x, y, z, 0.42, -0.12, 0.17, 0.72, -0.24, 0.2, 0.09, 0.078), 0.08);
    d = blend(d, finger(x, y, z, [[0.31, -0.01, 0.23], [0.17, 0.05, 0.25], [0.075, 0.012, 0.135]], 0.05, 0.034), 0.022);
    d = blend(d, finger(x, y, z, [[0.31, 0.03, 0.17], [0.16, 0.085, 0.17], [0.085, 0.035, 0.075]], 0.05, 0.034), 0.014);
    d = blend(d, finger(x, y, z, [[0.36, 0.05, 0.12], [0.21, 0.10, 0.09], [0.19, 0.03, 0.045]], 0.048, 0.036), 0.014);
    d = blend(d, finger(x, y, z, [[0.42, 0.04, 0.09], [0.29, 0.08, 0.05], [0.28, 0.01, 0.04]], 0.044, 0.034), 0.014);
    return blend(d, finger(x, y, z, [[0.37, -0.17, 0.19], [0.21, -0.12, 0.23], [0.095, -0.035, 0.155]], 0.056, 0.036), 0.03);
  };
  const [SKIN, LINEN, COAT, PEN, GOLD] = [[0, 0, 0], [0.1, 0, 0], [0.2, 0, 0], [0.3, 0, 0], [0.4, 0, 0]];
  const tube = (a, b, ra, rb, color, n = 28) => {
    const [from, to] = [new THREE.Vector3(...a), new THREE.Vector3(...b)];
    const g = new THREE.CylinderGeometry(rb, ra, from.distanceTo(to), n, 6);
    const m = new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize())).setPosition(from.lerp(to, 0.5));
    return { geometry: g, matrix: m, color };
  };
  return join([
    { geometry: skin(hand, [0.0, -0.36, -0.03], [0.84, 0.2, 0.36], cell, () => SKIN) },
    tube([0.66, -0.216, 0.193], [0.80, -0.272, 0.205], 0.112, 0.118, LINEN),
    tube([0.74, -0.248, 0.2], [3.4, -1.05, 0.62], 0.135, 0.27, COAT),
    tube([0.0, 0, 0.0], [0.045, -0.006, 0.075], 0.004, 0.018, GOLD, 14),
    tube([0.045, -0.006, 0.075], [0.34, -0.05, 0.58], 0.021, 0.028, PEN, 18),
    tube([0.145, -0.021, 0.247], [0.153, -0.022, 0.26], 0.027, 0.027, GOLD, 18),
  ]);
}

export function createBank(of) {
  const group = new THREE.Group();
  const desk = new THREE.Group(); // tilted to whoever reads
  const pages = createLargePages(of);
  const book = createBooks(1, pages, { fine: true, leather: "vec3(.05, .13, .20)", ornament: "vec3(1.9, 1.25, .40)" });
  const board = new THREE.Mesh(join([
    { geometry: new THREE.BoxGeometry(2.62, 1.78, 0.12), matrix: place(0, 0, -0.21), color: [0, 0, 0] },
    { geometry: new THREE.BoxGeometry(2.62, 0.07, 0.24), matrix: place(0, -0.89, -0.13), color: [0, 0, 0] },
  ]), matter({ fragment: "float g = n2(vec2(loc.x * .22, loc.y * 2.1)), f = n2(vec2(loc.x * 1.1, loc.y * 11.)); c = mix(vec3(.15, .055, .025), vec3(.36, .16, .07), g * .7 + f * .4); shine = .5;" }));
  const arm = new THREE.Mesh(handGeometry(), matter({
    fragment: `float t = tone.r * 10.;
if (t < .5) { c = vec3(.62, .36, .25) * (.9 + .16 * n3(loc * 3.)); soft = .2; shine = .25; }
else if (t < 1.5) { c = vec3(.92, .92, .90); soft = .1; }
else if (t < 2.5) { c = vec3(.030, .042, .085) * (.8 + .5 * n3(loc * 14.)); }
else if (t < 3.5) { c = vec3(.02, .02, .025); shine = 1.; }
else { c = vec3(.95, .62, .22); shine = 1.; }`,
  }));
  desk.add(book.mesh, board, arm);

  // Columns, a counter, and a dish for money in which there is none
  const flute = (() => {
    const g = new THREE.CylinderGeometry(0.46, 0.55, 9, isSmall ? 80 : 140, 1);
    const p = g.getAttribute("position");
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getX(i), p.getZ(i));
      const k = 1 - 0.09 * Math.abs(Math.sin(a * 10));
      p.setX(i, p.getX(i) * k);
      p.setZ(i, p.getZ(i) * k);
    }
    g.computeVertexNormals();
    return g;
  })();
  const base = new THREE.LatheGeometry([[0, 0.5], [0.58, 0.5], [0.66, 0.42], [0.62, 0.32], [0.6, 0.28], [0.72, 0.2], [0.74, 0.08], [0.74, 0], [0.9, 0], [0.9, -0.35]].map(([x, y]) => new THREE.Vector2(x, y)).reverse(), 48);
  const hall = [];
  for (const [x, z] of [[-3.7, -3.2], [3.7, -3.2], [-7.6, -3.2], [7.6, -3.2]]) hall.push({ geometry: flute, matrix: place(x, 3.3, z) }, { geometry: base, matrix: place(x, -1.6, z) });
  hall.push({ geometry: new THREE.BoxGeometry(24, 0.5, 6.2), matrix: place(0, -2.15, -1.2) }, { geometry: new THREE.BoxGeometry(24, 0.16, 1.9), matrix: place(0, -0.78, 0.35) }, { geometry: new THREE.BoxGeometry(23.6, 1.2, 1.5), matrix: place(0, -1.4, 0.3) });
  for (const part of hall) part.color = [1, 1, 1];
  const temple = new THREE.Mesh(join(hall), matter({ side: THREE.DoubleSide, fragment: MARBLE }));
  const dish = new THREE.Mesh(join([{ geometry: new THREE.LatheGeometry([[0, 0.03], [0.2, 0.032], [0.3, 0.06], [0.36, 0.12], [0.39, 0.125], [0.385, 0.1], [0.31, 0.02], [0.2, 0], [0, 0]].map(([x, y]) => new THREE.Vector2(x, y)).reverse(), 56), color: [1, 1, 1] }]), matter({ side: THREE.DoubleSide, fragment: "c = vec3(.80, .52, .20) * (.85 + .2 * n3(loc * 2.)); shine = 1.; c *= .8 + .2 * sin(length(loc.xz) * 160.);" }));
  dish.position.set(-2.05, -0.69, 0.75);
  const rock = new THREE.Mesh(skin((x, y, z) => egg(x, y, z, 1.75, 0.8, 1.2) + 0.12 * Math.sin(x * 2.3 + 1) * Math.sin(z * 2.9) + 0.06 * Math.sin(x * 5.1) * Math.sin(y * 6.3 + z * 4.7), [-2.1, -1.1, -1.5], [2.1, 1.1, 1.5], 0.11, () => [1, 1, 1]), matter({ fragment: "float w = n3(loc * 1.1), f = n3(loc * 4.); c = mix(vec3(.20, .19, .17), vec3(.52, .48, .42), w) * (.6 + .6 * f); n = normalize(n + (vec3(f, w, n3(loc * 4. + .4)) - .5) * .8);" }));
  rock.position.set(0, -0.98, -0.2);
  group.add(desk, temple, dish, rock);
  scene.add(group);

  const state = { open: 0, leaf: 0, written: 0, hand: 0, tip: [0.2, 0.5], left: LARGE.accounts, before: LARGE.before, after: LARGE.after, glow: 0, lift: 0 };
  const spot = new THREE.Vector3();
  const zero = new THREE.Vector3();
  const flat = new THREE.Euler();
  const world = (x, y, z) => desk.localToWorld(spot.set(x, y, z));
  return {
    group, state, pages, dish,
    /** Where the desk stands, how far it is tilted, and whether it stands in the bank. */
    lay({ x, y, z, tilt, turn = 0, isBank }) {
      group.position.set(x, y, z);
      group.rotation.y = turn;
      desk.rotation.x = tilt;
      temple.visible = dish.visible = isBank;
      rock.visible = !isBank;
      board.visible = isBank;
      group.updateMatrixWorld(true);
    },
    /** Where a place of the book is on the page. x from -1 to 1, y from 0 at the top to 1. */
    at(x, y, z = 0.1) {
      const p = world(x, (0.5 - y) * HIGH, z);
      return onPage(p.x, p.y, p.z);
    },
    from: (x, y, z) => world(x, y, z).clone(),
    update(time) {
      if (!group.visible) return;
      const { open, leaf, written, hand, tip, left, before, after, glow, lift } = state;
      // The closed book lies in the middle, open it takes twice the room
      zero.set(-0.5 * (1 - open), 0, 0);
      book.set(0, zero, flat, 1, { cells: [left, before, after, leaf], open, glow });
      book.uniforms.written.value = written;
      const [x, y] = tip;
      const isWriting = hand > 0.98 && lift < 0.05 ? 1 : 0;
      arm.visible = hand > 0.01;
      arm.position.set(x + (1 - hand) * 2.9 + 0.004 * isWriting * Math.sin(time * 23), (0.5 - y) * HIGH - (1 - hand) * 0.9 + 0.018 * isWriting * Math.sin(time * 19), swell(Math.max(0, x)) + 0.012 + 0.16 * lift + (1 - hand) * 0.5);
      arm.rotation.z = 0.05 * isWriting * Math.sin(time * 9.5);
    },
  };
}
