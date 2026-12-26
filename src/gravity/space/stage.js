// The space: its camera, and the order in which it is drawn.
import * as THREE from "three";
import { develop, light, pass, renderer } from "../print.js";
import { hole, holeMaterial } from "./hole.js";
import { swarm } from "./lanterns.js";
import { apparent, bend, space } from "./optics.js";

export const scene = new THREE.Scene();
/** Drawn over the finished picture, so that their colours stay as they are. */
export const cards = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 400);
/** Where the eye is: far from the middle, high over the disk (radians), round it, rolled, and turned a little aside. */
export const view = { far: 21, high: 1.02, round: 0.6, roll: 0, x: 0, y: 0, swell: 0 };
hole.turn.value = new THREE.Matrix3();
hole.open.value = new THREE.Vector2();
new THREE.TextureLoader().load("milkyway.webp", (t) => {
  t.wrapS = THREE.RepeatWrapping;
  hole.milky.value = t;
});

export function aim() {
  const { high, round, roll, swell } = view;
  // A small move along the optical axis. Keep the centre of the drawing
  // in the same place as the wave travels out through the lanterns.
  const far = view.far * (1 + 0.035 * swell);
  camera.position.set(Math.cos(high) * Math.sin(round), Math.sin(high), Math.cos(high) * Math.cos(round)).multiplyScalar(far);
  camera.up.set(0, 1, 0);
  camera.lookAt(0, 0, 0);
  camera.rotateZ(roll + swell * 0.009);
  camera.rotateX(view.y);
  camera.rotateY(view.x);
  camera.updateMatrixWorld();
  space.eye.value.copy(camera.position);
  bend(far, space.heavy.value);
}
/** `before` is drawn over the space while it is still light: the people in front of it. */
export function drawSpace(before = () => {}) {
  const e = camera.matrixWorld.elements;
  hole.turn.value.set(e[0], e[4], -e[8], e[1], e[5], -e[9], e[2], e[6], -e[10]);
  const t = Math.tan((camera.fov * Math.PI) / 360);
  hole.open.value.set(t * camera.aspect, t);
  pass(holeMaterial, light);
  renderer.render(scene, camera);
  before();
  develop();
  renderer.setRenderTarget(null);
  renderer.render(cards, camera);
}
export function fitSpace(w, h, aspect) {
  space.screen.value.set(w, h);
  hole.pixel.value = (2 * Math.tan((camera.fov * Math.PI) / 360)) / h;
  camera.aspect = aspect;
  camera.updateProjectionMatrix();
}
const v = new THREE.Vector3();
/** Where a point is seen on the page, in pixels of the page. size: how many pixels one unit there has. */
export function onPage(p) {
  const away = p.distanceTo(camera.position);
  v.copy(apparent(p)).multiplyScalar(away).add(camera.position).project(camera);
  return { x: (v.x * 0.5 + 0.5) * innerWidth, y: (0.5 - v.y * 0.5) * innerHeight, size: (camera.projectionMatrix.elements[5] * innerHeight) / 2 / away, isAhead: v.z < 1 };
}
export { hole, space, swarm };
