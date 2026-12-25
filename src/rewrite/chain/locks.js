// A padlock on every page, with five wheels of digits. It holds the page to the one below, and shuts only for the right number.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { dress } from "../../../shared/together/people.js";

export const WHEELS = 5;
const SIZE = 0.8;
const AT = new THREE.Vector3(-0.84, -0.56, 2.12); // on the front of a block, a little over the joint
const GOLD = new THREE.Color("#e2a02f");
const GREY = new THREE.Color("#7d7872");

/** The digits from 0 to 9 around a wheel. */
function digits() {
  const [w, h] = [1280, 128];
  const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h });
  const pen = canvas.getContext("2d");
  pen.fillStyle = "#f6efe0";
  pen.fillRect(0, 0, w, h);
  pen.font = "700 104px Martian";
  pen.textAlign = "center";
  pen.textBaseline = "alphabetic";
  for (let i = 0; i <= 10; i++) {
    pen.fillStyle = "#b9ae99";
    pen.fillRect(((i + 0.5) * w) / 10 - 2, 0, 4, h);
    pen.save();
    // Along the wheel is up for whoever reads it.
    pen.translate((i * w) / 10, h / 2);
    pen.rotate(Math.PI / 2);
    pen.fillStyle = "#17120d";
    pen.fillText(String(i % 10), 0, 37, 100);
    pen.restore();
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.anisotropy = 8;
  return map;
}

export function createLocks(count) {
  const skin = (color, roughness, metalness = 0.15) => dress(new THREE.MeshStandardMaterial({ color, roughness, metalness }), { rim: 1.2, carve: 0.05, grain: 0.4 });
  const make = (geometry, material, many = count) => {
    const mesh = new THREE.InstancedMesh(geometry, material, many);
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    group.add(mesh);
    return mesh;
  };
  const group = new THREE.Group();
  const body = make(new RoundedBoxGeometry(1.72, 0.84, 0.44, 4, 0.12), new THREE.MeshStandardMaterial({ roughness: 0.38, metalness: 0.2 }));
  const slot = make(new RoundedBoxGeometry(1.48, 0.5, 0.06, 2, 0.028).translate(0, 0, 0.215), new THREE.MeshStandardMaterial({ color: "#17130f", roughness: 0.8 }));
  const ring = new THREE.CurvePath();
  ring.add(new THREE.LineCurve3(new THREE.Vector3(-0.52, 0, 0), new THREE.Vector3(-0.52, 0.62, 0)));
  ring.add(new THREE.CubicBezierCurve3(new THREE.Vector3(-0.52, 0.62, 0), new THREE.Vector3(-0.52, 1.28, 0), new THREE.Vector3(0.52, 1.28, 0), new THREE.Vector3(0.52, 0.62, 0)));
  ring.add(new THREE.LineCurve3(new THREE.Vector3(0.52, 0.62, 0), new THREE.Vector3(0.52, 0, 0)));
  const shackle = make(new THREE.TubeGeometry(ring, 60, 0.115, 14), skin("#cfcac2", 0.3, 0.25));
  const wheels = make(new THREE.CylinderGeometry(0.27, 0.27, 0.23, 36, 1).rotateZ(Math.PI / 2), [new THREE.MeshStandardMaterial({ map: digits(), roughness: 0.7 }), new THREE.MeshStandardMaterial({ color: "#8a8072" }), new THREE.MeshStandardMaterial({ color: "#8a8072" })], count * WHEELS);
  const base = new THREE.Matrix4();
  const part = new THREE.Matrix4();
  const step = new THREE.Matrix4();
  const gone = new THREE.Matrix4().makeScale(0, 0, 0);
  const color = new THREE.Color();
  const turn = new THREE.Euler(0, 0, 0, "YZX");
  const unit = new THREE.Vector3(SIZE, SIZE, SIZE);
  const spin = new THREE.Quaternion();
  const place = new THREE.Vector3();
  for (let i = 0; i < count; i++) body.setColorAt(i, GOLD);
  return {
    group,
    /** Where a lock is on a block whose middle is at 0. */
    at: AT,
    hide(i) {
      for (const mesh of [body, slot, shackle]) mesh.setMatrixAt(i, gone);
      for (let k = 0; k < WHEELS; k++) wheels.setMatrixAt(i * WHEELS + k, gone);
    },
    /** `block`: { x, y, z, yaw, roll } of the page. `shut` from 0 to 1. `angles`: how far each wheel has turned. */
    set(i, { x, y, z, yaw, roll }, shut, angles) {
      spin.setFromEuler(turn.set(0, yaw, roll));
      place.copy(AT).applyQuaternion(spin);
      base.compose(place.set(place.x + x, place.y + y, place.z + z), spin, unit);
      // An open one hangs a little askew.
      if (shut < 1) base.multiply(step.makeRotationZ((1 - shut) * 0.1));
      body.setMatrixAt(i, base);
      slot.setMatrixAt(i, base);
      body.setColorAt(i, color.copy(GREY).lerp(GOLD, Math.max(0, shut)));
      const open = 1 - shut;
      part.copy(base).multiply(step.makeTranslation(-0.52, 0.3 + open * 0.3, 0)).multiply(step.makeRotationY(open * 0.95)).multiply(step.makeTranslation(0.52, 0, 0));
      shackle.setMatrixAt(i, part);
      for (let k = 0; k < WHEELS; k++) {
        part.copy(base).multiply(step.makeTranslation((k - 2) * 0.275, 0, 0.09)).multiply(step.makeRotationX(angles[k]));
        wheels.setMatrixAt(i * WHEELS + k, part);
      }
    },
    done() {
      for (const mesh of [body, slot, shackle, wheels]) mesh.instanceMatrix.needsUpdate = true;
      body.instanceColor.needsUpdate = true;
    },
  };
}
