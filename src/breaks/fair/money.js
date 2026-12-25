// What flies: a loan is a glowing note that leaves the bank and becomes a lamp on the wheel. Paid back, the lamp goes out and the note goes home, and there it is gone.
import * as THREE from "three";
import { clamp, mix, smooth } from "../../../shared/together/film.js";
import { V } from "./clay.js";
import { camera } from "./stage.js";

const MANY = 44;
const { sin, PI } = Math;
function face() {
  const canvas = Object.assign(document.createElement("canvas"), { width: 128, height: 72 });
  const pen = canvas.getContext("2d");
  pen.fillStyle = "#fff4d8";
  pen.fillRect(0, 0, 128, 72);
  pen.strokeStyle = "#8c6a34";
  pen.lineWidth = 5;
  pen.strokeRect(6, 6, 116, 60);
  pen.beginPath();
  pen.ellipse(64, 36, 19, 21, 0, 0, 7);
  pen.stroke();
  pen.fillStyle = "#b08a4c";
  for (const x of [14, 90]) for (let i = 0; i < 3; i++) pen.fillRect(x, 20 + i * 13, 24, 5);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}
export function createMoney() {
  const shape = new THREE.PlaneGeometry(0.5, 0.28, 6, 1);
  const { position } = shape.attributes;
  for (let i = 0; i < position.count; i++) position.setZ(i, sin((position.getX(i) / 0.5 + 0.5) * PI * 2) * 0.035);
  const mesh = new THREE.InstancedMesh(shape, new THREE.MeshBasicMaterial({ map: face(), side: THREE.DoubleSide }), MANY);
  mesh.setColorAt(0, new THREE.Color());
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const all = Array.from({ length: MANY }, () => ({ is: false, at: V(), trail: [V(), V(), V()] }));
  const [a, b] = [V(), V()];
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const z = V(0, 0, 1);
  const gone = new THREE.Matrix4().makeScale(0, 0, 0);
  let turn = 0;
  const money = {
    mesh, all,
    get flying() { return all.filter((one) => one.is).length; },
    /** from and to give a place: (v) => v. fades: it goes out on the last bit of the way. */
    fly({ from, to, long = 1.3, arc = 2, size = 1, fades = false, warm = 1, done = () => {} }) {
      const one = all.find((other) => !other.is);
      if (!one) return void done();
      Object.assign(one, { is: true, from, to, long, arc, size, fades, warm, done, t: 0, luck: (turn++ * 0.618) % 1 });
      from(one.at);
      for (const spot of one.trail) spot.copy(one.at);
      return one;
    },
    clear() { for (const one of all) one.is = false; },
    /** halos: where its glow is drawn, from number `first` on; four for each. */
    step(dt, halos, first) {
      all.forEach((one, i) => {
        const h = first + i * 4;
        if (!one.is) {
          mesh.setMatrixAt(i, gone);
          for (let k = 0; k < 4; k++) halos.off(h + k);
          return;
        }
        one.t += dt / one.long;
        const k = clamp(one.t);
        const e = mix(k, smooth(k), 0.7);
        one.at.lerpVectors(one.from(a), one.to(b), e);
        one.at.y += one.arc * 4 * e * (1 - e);
        one.at.x += sin(k * PI) * (one.luck - 0.5) * 1.6;
        one.trail[0].lerp(one.at, 1 - Math.exp(-dt * 16));
        one.trail[1].lerp(one.trail[0], 1 - Math.exp(-dt * 16));
        one.trail[2].lerp(one.trail[1], 1 - Math.exp(-dt * 16));
        const live = smooth(k * 9) * (one.fades ? smooth((1 - k) * 5) : 1) * one.size;
        q.copy(camera.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(z, sin(one.t * 7 + one.luck * 9) * 0.4));
        mesh.setMatrixAt(i, m.compose(one.at, q, a.setScalar(Math.max(0.001, live) * (1 + sin(one.t * 9 + one.luck * 5) * 0.06))));
        const c = live * one.warm;
        mesh.instanceColor.setXYZ(i, 0.35 + 1.9 * c, 0.3 + 1.35 * c, 0.24 + 0.72 * c);
        halos.set(h, one.at.x, one.at.y, one.at.z, 1.9, 0.75 * c, 0.4 * c, 0.13 * c);
        one.trail.forEach((spot, n) => halos.set(h + 1 + n, spot.x, spot.y, spot.z, 1.0 - n * 0.22, (0.42 - n * 0.12) * c, (0.2 - n * 0.06) * c, 0.05 * c));
        if (one.t >= 1) { one.is = false; one.done(); }
      });
      mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
    },
  };
  return money;
}
