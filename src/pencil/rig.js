// The pencil as a whole and in its five parts: how it lies, how it slides apart, where the parts hang, how they find each other again.
import * as THREE from "three";
import { clamp, mix, smooth } from "../../shared/together/film.js";
import { parts as nodes } from "./nodes.js";
import { parts, pose } from "./pencil.js";
import { onScreen, world } from "./stage.js";

export const LIES = 0.392;
/** Where the pencil is: a point on its axis, `yaw` around, `pitch` up, `roll` around itself. `pull`: how far it slid apart, `away`: 1 when it is not there. */
export const pencil = { at: new THREE.Vector3(0, LIES, 0), yaw: 0.17, pitch: 0, roll: 0, home: 0, pull: 0, away: 0 };
const STAGE = [
  // part, node, its middle, where it slides to while it comes apart, how large it hangs there, when it comes home
  [parts.woodA, "wood", -0.9, [0, 0.5, -0.1], 1.3, 0.02],
  [parts.woodB, "wood", -0.9, [0, -0.0, 0.1], 1.3, 0.02],
  [parts.core, "core", -1.3, [-3.4, 0, 0], 1.35, 0.2],
  [parts.lacquer, "lacquer", -0.3, [0.35, 1.5, 0], 1.3, 0.4],
  [parts.ferrule, "ferrule", 6.15, [1.7, 0, 0], 2.9, 0.6],
  [parts.rubber, "rubber", 7.1, [3.1, 0, 0], 2.9, 0.8],
];
const byId = Object.fromEntries(nodes.map((one) => [one.id, one]));
for (const [id, long, gap] of [["wood", 8.2, 1.9], ["core", 8.4, 1.2], ["lacquer", 7.4, 1.4], ["ferrule", 2.2, 1.9], ["rubber", 2.0, 1.9]]) Object.assign(byId[id], { long, gap });
const X = new THREE.Vector3(1, 0, 0);
const Y = new THREE.Vector3(0, 1, 0);
const Z = new THREE.Vector3(0, 0, 1);
const [body, spin, own, tilt] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion()];
const [whole, hung, middle] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

export function stepPencil(time) {
  const { at, yaw, pitch, roll, pull, home } = pencil;
  body.setFromAxisAngle(Y, yaw).multiply(tilt.setFromAxisAngle(Z, pitch)).multiply(spin.setFromAxisAngle(X, roll));
  let apart = 0;
  STAGE.forEach(([part, id, centre, slide, large, late], i) => {
    const node = byId[id];
    const back = smooth((home - late * 0.75) / 0.25);
    const e = node.p * (1 - back);
    apart = Math.max(apart, e);
    const k = clamp(pull) * (1 - clamp(e));
    whole.set(centre + slide[0] * k, slide[1] * k, slide[2] * k).applyQuaternion(body).add(at);
    // It hangs a little over the paper and breathes.
    const breath = calm ? 0 : Math.sin(time * 0.9 + i * 1.7) * 0.12;
    const half = id === "wood" ? (i === 0 ? -0.8 : 0.8) : 0;
    const swirl = (1 - clamp(e)) * 2.2 * (home > 0 ? 1 : 0);
    const [c, s] = [Math.cos(swirl), Math.sin(swirl)];
    hung.set(node.px * c - node.pz * s, 1.35 + breath + node.up * 0.8 + (home > 0 ? at.y * (1 - e) : 0), node.px * s + node.pz * c);
    hung.x += -half * Math.sin(-yaw) * 1;
    hung.z += half * Math.cos(yaw);
    own.setFromAxisAngle(Y, yaw).multiply(tilt.setFromAxisAngle(Z, calm ? 0 : 0.03 * Math.sin(time * 0.7 + i)));
    own.multiply(spin.setFromAxisAngle(X, id === "wood" ? (i === 0 ? Math.PI - 0.25 : 0.25) + breath * 0.5 : roll + (calm ? 0.3 : time * (0.22 + i * 0.03)) * (id === "lacquer" ? 0.6 : 1)));
    part.size = Math.max(0.0001, mix(1, large, clamp(e)) * (1 - pencil.away));
    part.turn.slerpQuaternions(body, own, clamp(e));
    middle.set(centre * part.size, 0, 0).applyQuaternion(part.turn);
    part.at.lerpVectors(whole, hung, e).sub(middle);
    if (e < 0.0001 && k < 0.0001) part.at.copy(at);
    pose(part);
  });
  // What it takes from the light on the paper, as long as it is one.
  const { rodA, rodB } = world;
  const long = X.clone().applyQuaternion(body);
  rodA.value.set(at.x - long.x * 6.2, at.y - long.y * 6.2, at.z - long.z * 6.2, 1);
  rodB.value.set(at.x + long.x * 7.6, at.y + long.y * 7.6, at.z + long.z * 7.6, apart > 0.02 || at.y > 6 ? 0 : 0.4 * (1 - clamp(pull) * 0.7) * (1 - pencil.away));
}
const point = new THREE.Vector3();
/** A point along the pencil on the screen: x from -8 (tip) to 8. */
export function along(x, up = 0) {
  point.set(x, up, 0).applyQuaternion(body).add(pencil.at);
  return onScreen(point.x, point.y, point.z);
}
/** The glint on the ring. */
export const glint = () => {
  const { x, y, unit } = along(6.2, 0.4);
  return { x, y, size: Math.max(16, unit * 1.5) };
};
