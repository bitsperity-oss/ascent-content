// Draws every world that is to be seen from a height. `q` is what the film counts: the height as a power of ten. Up to eight it is
// metres. Behind that the empty space between the stars and between the galaxies is left out, or one would fall for an hour.
import * as THREE from "three";
import { clamp, mix, smooth, smoother } from "../../shared/together/film.js";
import { body, flesh, handScene } from "./body.js";
import { castShadow, createGrains, sands } from "./crystals.js";
import { RADIUS, ground, lookDown, surface } from "./ground.js";
import { createHeap } from "./heap.js";
import { front } from "./front.js";
import { HOME, balls, ballsOf, dust, field, fieldScene, galaxy, galaxyScene, hero, lookAtGalaxy, starScene, stars } from "./space.js";
import { begin, camera, finish, isSmall, layer, lens, look, stand, wash } from "./stage.js";

export const GRAIN = 0.0008; // metres
export const COUNT = isSmall ? 3000 : 4600;
export const heap = createHeap(COUNT);
export const sand = createGrains(COUNT, { isShading: true });
export const near = new THREE.Scene(); // grains, in grains
near.add(sand.group);

/** What the film changes. */
export const now = {
  q: -1.35,
  speed: 0, // powers of ten in a second
  turn: 0, tip: 0, // the hand looks around a little
  key: 1, // the sun in the first act
  palm: 0, // whether one sees the hand
  open: 0.02, // of the lens
  day: 1, // how bright the beach is
  dry: 0,
  lamp: 0, // the light of the one grain in the palm
  sharp: 0,
  aim: new THREE.Vector3(0, 3, 0), // in grains
};

const path = [
  // q, elevation, azimuth (degrees), roll
  [-2.7, 34, 14, 0], [-1.35, 27, 14, 0], [-0.45, 56, 6, 0], [0.45, 58, -10, 2], [1.15, 38, -22, 0], [2.3, 30, -30, 0], [3.4, 38, -36, 0], [4.7, 50, -40, -3], [6.2, 58, -54, -4], [7.3, 57, -66, 0], [8.0, 34, -62, 0],
  [9, 18, -58, -8], [11, 16, -66, -6], [12.2, 20, -76, 0], [13.25, 46, -88, 6], [14.6, 26, -100, 8],
];
function along(q) {
  let i = 1;
  while (i < path.length - 1 && path[i][0] < q) i++;
  const [a, b] = [path[i - 1], path[i]], p = path[Math.max(0, i - 2)], n = path[Math.min(path.length - 1, i + 1)];
  const h = b[0] - a[0], t = clamp((q - a[0]) / h);
  return [1, 2, 3].map((k) => {
    // A smooth line through all points (Hermite).
    const s = (b[k] - a[k]) / h, u = p === a ? s : (b[k] - p[k]) / (b[0] - p[0]), v = n === b ? s : (n[k] - a[k]) / (n[0] - a[0]);
    return (2 * t ** 3 - 3 * t * t + 1) * a[k] + (t ** 3 - 2 * t * t + t) * h * u + (3 * t * t - 2 * t ** 3) * b[k] + (t ** 3 - t * t) * h * v;
  });
}
const dir = new THREE.Vector3();
const RAD = Math.PI / 180;
/** Turns `dir` to where the eye is at this height. Gives how much it leans. */
function toward(q) {
  const [el, az, roll] = along(q);
  const [e, a] = [(el + now.tip) * RAD, (az + now.turn) * RAD];
  dir.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e));
  return roll * RAD;
}

let isCast = false;
/** The heap has moved, so its shadow has to be drawn again. */
export const stirred = () => (isCast = false);

// How the eye stands in front of the heap, so that a finger finds the sand and the sand finds a place in the picture.
const nearEye = new THREE.PerspectiveCamera();
const ray = new THREE.Raycaster(), hit = new THREE.Vector3();
const seen = { right: new THREE.Vector3(), up: new THREE.Vector3(), back: new THREE.Vector3(), turn: nearEye.quaternion, unit: 1, high: 1 };
const sight = new THREE.Vector3();
/** Puts the eye in front of the sand, in every step, so that all that stands in the picture stands where it will be drawn. */
export function poise() {
  const lean = toward(now.q);
  stand(dir, sight.copy(now.aim).multiplyScalar(1 - smooth((now.q + 1.2) / 1.2)), 10 ** now.q / GRAIN, lean);
  nearEye.copy(camera, false);
  nearEye.matrixWorldInverse.copy(camera.matrixWorldInverse);
  nearEye.matrixWorld.extractBasis(seen.right, seen.up, seen.back);
  // How many grains a pixel is wide at the distance that is looked at, and how high the picture is there.
  seen.high = (10 ** now.q / GRAIN) * Math.tan((nearEye.fov * RAD) / 2) * 2;
  seen.unit = seen.high / innerHeight;
}
/** The directions of the picture, for what stands upright in it. */
export const eye = () => seen;
/** The place in the world that is seen at so many pixels, at the distance that is looked at, or at a part `near` of it. */
export function inPicture(x, y, to = new THREE.Vector3(), near = 1) {
  ray.setFromCamera(hit.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2, 0), nearEye);
  const { origin, direction } = ray.ray;
  return to.copy(origin).addScaledVector(direction, (near * 10 ** now.q) / GRAIN / -direction.dot(seen.back));
}
/** Where a place in the picture lies on the heap, in grains. */
export function toHeap(x, y) {
  ray.setFromCamera(new THREE.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), nearEye);
  const { origin, direction } = ray.ray;
  let at;
  // The heap is no plane: go down the ray until the sand is higher.
  for (let h = 11; h >= 0; h -= 0.5) {
    const t = (h - origin.y) / direction.y;
    if (t < 0) return undefined;
    hit.copy(direction).multiplyScalar(t).add(origin);
    at = { x: hit.x, z: hit.z };
    if (Math.hypot(hit.x, hit.z) < 26 && heap.top(hit.x, hit.z, 0.8).y >= h) return at;
  }
  return at;
}
/** Where something in grains stands in the picture, in pixels. */
export function toScreen(v) {
  hit.copy(v).project(nearEye);
  return { x: (hit.x + 1) * 0.5 * innerWidth, y: (1 - hit.y) * 0.5 * innerHeight };
}
/** How many pixels something covers that is so large and so far away. */
const across = (size, far, pixels) => (size / far) * camera.projectionMatrix.elements[5] * 0.5 * pixels;
const O = new THREE.Vector3(), globe = new THREE.Vector3(), aim = new THREE.Vector3();
export function draw(dt, { W, H, ratio }) {
  const { q } = now;
  const pixels = H * ratio;
  const far = 10 ** q;
  const lean = toward(q);
  if (q < 1.6 && !isCast) {
    castShadow(sand);
    isCast = true;
  }
  // From far up one looks at the whole ball and no longer at the place where the hand is.
  globe.set(0, -RADIUS * smooth((q - 6.7) / 0.6), 0);
  const north = smooth((q - 5.4) / 1.5) * (1 - smooth((q - 7.7) / 1.1)) * 0.92;
  begin(q < 3.4 || (q > 5.4 && q < 12.5));
  lens.open.value = 0;

  // ---- the galaxies
  const G = 10 ** (q - 13.1);
  if (q > 12.2) {
    stand(dir, aim.copy(HOME).multiplyScalar(1 - smoother((q - 11.9) / 1.3)), G, lean);
    field.shine.value = smooth((q - 12.3) / 0.9) * mix(1, 0.62, smooth((q - 13.3) / 0.8));
    layer(fieldScene);
  }
  if (q > 10.6) {
    stand(dir, aim.copy(HOME).multiplyScalar(1 - smoother((q - 11.9) / 1.3)), G, lean);
    hero.there.value = 0.12 * smooth((q - 10.9) / 1.1) + 0.88 * smooth((q - 11.9) / 1.2);
    lookAtGalaxy();
    wash(galaxy);
    dust.uniforms.shine.value = hero.there.value * 1.1;
    dust.spread(Math.PI * 0.5 * across(0.51, G, pixels) ** 2);
    layer(galaxyScene);
  }
  if (q > 5.4 && q < 13.3) {
    stand(dir, globe, far, lean, north);
    const seen = 1 - smooth((q - 11.8) / 1.3);
    stars.uniforms.shine.value = seen * smooth((q - 5.6) / 1.6) * 0.95;
    balls.key.value = (1 - smooth((q - 11.5) / 1)) * smooth((q - 7.6) / 0.6);
    ballsOf.visible = q < 12.5;
    layer(starScene);
  }
  // ---- the planet, the coast, the beach
  if (q > -1.2 && q < 9.8) {
    stand(dir, globe, far, lean, north);
    lookDown(pixels);
    ground.key.value = now.day;
    ground.there.value = smooth((q + 1.15) / 0.75);
    ground.dry.value = now.dry;
    ground.alone.value = 1;
    ground.lamps.value = 1;
    wash(surface);
  }
  if (q < 3.4) {
    body.scale.setScalar(0.01 / GRAIN);
    stand(dir, aim.copy(now.aim).multiplyScalar(1 - smooth((q + 1.2) / 1.2)), far / GRAIN, lean);
    camera.near = Math.min(camera.near, 3);
    camera.updateProjectionMatrix();
    flesh.there.value = now.palm;
    flesh.eye.value.copy(camera.position);
    flesh.warm.value.set(0.024, 0.55, 0.016, now.lamp);
    sands.eye.value.copy(camera.position);
    sands.key.value = now.key;
    body.one && (body.one.visible = q > -1);
    // From a house's height the heap is smaller than a pixel.
    sand.group.visible = again.visible = q < 1.25;
    if (q < 1.25) sand.sort(camera, pixels);
    // What stands in front comes first: what it hides need not be painted.
    let isFirst = true;
    if (q < 0) {
      for (const { grains, isShown } of front.things) {
        grains.group.visible = isShown;
        if (isShown) grains.sort(camera, pixels);
      }
      layer(front.scene);
      isFirst = false;
    }
    layer(now.palm > 0.001 ? handAndSand : near, isFirst);
    // Close up only one distance is sharp.
    lens.open.value = now.open * (1 - smooth((q + 0.9) / 0.9));
    lens.sharp.value = far / GRAIN;
    lens.open.value *= now.sharp ? 0.7 : now.lamp ? 0.45 : 1;
    lens.near.value = camera.near;
    lens.far.value = camera.far;
  }
  lens.rush.value = clamp(1 - 10 ** (-Math.abs(now.speed) / 55), 0, 0.5);
  look.shape.value = W / H;
  finish(dt);
}
const handAndSand = new THREE.Scene();
handAndSand.add(handScene);
/** The grains live in their own scene as long as there is no hand, and here once more. */
const again = sand.group.clone(true);
handAndSand.add(again);
