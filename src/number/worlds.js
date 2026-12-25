// Draws every world that is to be seen from a height. `q` is what the film counts: the height as a power of ten. Up to eight it is
// metres. Behind that the empty space between the stars and between the galaxies is left out, or one would fall for an hour.
import * as THREE from "three";
import { clamp, mix, smooth, smoother } from "../../shared/together/film.js";
import { body, flesh, handScene } from "./body.js";
import { castShadow, createGrains, sands, shell } from "./crystals.js";
import { coast, dunes, hill, lookOver } from "./coast.js";
import { RADIUS, ground, lookDown, surface } from "./ground.js";
import { createHeap, randomFrom } from "./heap.js";
import { number } from "./digits.js";
import { EDGE, HOME, balls, ballsOf, deep, dust, field, fieldScene, galaxy, galaxyScene, hero, lookAtGalaxy, starScene, stars, web, webScene } from "./space.js";
import { begin, camera, finish, isSmall, layer, lens, look, soften, stand, wash, world } from "./stage.js";

export const GRAIN = 0.0008; // metres
export const COUNT = isSmall ? 3000 : 4600;
export const heap = createHeap(COUNT);
export const sand = createGrains(COUNT, { isShading: true });
export const near = new THREE.Scene(); // grains, in grains
near.add(sand.group);
sands.deep.value = coast.deep.value = deep.texture;

/** What the film changes. */
export const now = {
  q: -1.35,
  speed: 0, // powers of ten in a second
  turn: 0, tip: 0, // the hand looks around a little
  key: 1, // the sun in the first act
  palm: 0, // whether one sees the hand
  others: 0, // things in the near scene that are lit although the heap is not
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
  [9, 18, -58, -8], [11, 16, -66, -6], [12.2, 20, -76, 0], [13.25, 46, -88, 6], [14.6, 26, -100, 8], [16.6, 22, -108, 4], [17.6, 25, -88, 0], [18.35, 21, -62, 0], [19.05, 10.5, -44, 0], [20, 9, -40, 0],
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

// ---- the last beach: a landscape of grains around one
export const bed = new THREE.Scene();
const WIDE = 58;
const BED = isSmall ? 9500 : 14000;
const bedGrains = createGrains(BED, { finest: isSmall ? 1 : 2 });
bed.add(bedGrains.group);
const TO_EYE = [Math.sin((-100 * Math.PI) / 180), Math.cos((-100 * Math.PI) / 180)];
{
  const random = randomFrom(31), floor = hill(0, 0);
  for (let i = 0; i < BED; i++) {
    // More of them near the middle, and two deep.
    const isUnder = random() < 0.4;
    const r = Math.sqrt((i + 0.5) / BED) * WIDE, a = i * 2.399963;
    const x = Math.cos(a) * r + (random() - 0.5) * 0.7, z = Math.sin(a) * r + (random() - 0.5) * 0.7;
    let size = (0.44 + 0.2 * random()) * (1 + r * 0.004);
    // Nothing stands between the eye and the one in the middle, and towards the rim they get fewer.
    const far = Math.hypot(x, z), toEye = (x * TO_EYE[0] + z * TO_EYE[1]) / (far || 1);
    const isHere = r < 1.05 || (far < 3.4 && toEye > 0.5) || random() < Math.max(0, (r / WIDE - 0.6) / 0.4) ** 1.5;
    if (isHere) size = 0;
    const [sx, sz] = [(hill(x + 0.1, z) - hill(x - 0.1, z)) / 0.2, (hill(x, z + 0.1) - hill(x, z - 0.1)) / 0.2];
    const sunny = clamp(((0.8 * sx + 0.36 + 0.48 * sz) / Math.hypot(sx, 1, sz) - 0.02) * 1.75, 0.06, 1);
    bedGrains.at.set([x, hill(x, z) - floor + (isUnder ? -0.75 : random() * 0.5), z], i * 3);
    const q = new THREE.Quaternion(random() - 0.5, random() - 0.5, random() - 0.5, random() - 0.5).normalize();
    q.toArray(bedGrains.turn, i * 4);
    bedGrains.about.set([size, random(), (isUnder ? 0.3 : 0.65 + 0.35 * random()) * sunny, random()], i * 4);
  }
}
/** The one in the middle, which is ours. */
export const ours = createGrains(3, { finest: 9, isOne: true });
const oursScene = new THREE.Scene();
oursScene.add(ours.group);
ours.about.set([0.52, 0.31, 1, 0.3, 0, 0, 0, 0, 0, 0, 0, 0]);
ours.at.set([0, 0, 0, 0, -999, 0, 0, -999, 0]);

const skin = shell(ours);
const skinScene = new THREE.Scene();
skinScene.add(skin.group);

let isCast = false;
/** The heap has moved, so its shadow has to be drawn again. */
export const stirred = () => (isCast = false);

// How the eye stood in front of the heap, so that a finger finds the sand and the sand finds a place in the picture.
const nearEye = new THREE.PerspectiveCamera();
const ray = new THREE.Raycaster(), hit = new THREE.Vector3();
function remember() {
  nearEye.copy(camera, false);
  nearEye.matrixWorldInverse.copy(camera.matrixWorldInverse);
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
/** The directions of the picture, for what stands upright in it. */
const seen = { right: new THREE.Vector3(), up: new THREE.Vector3(), back: new THREE.Vector3(), middle: new THREE.Vector3(), half: 1 };
export function eye() {
  nearEye.matrixWorld.extractBasis(seen.right, seen.up, seen.back);
  seen.middle.set(0, 25.5, 0);
  const far = nearEye.position.distanceTo(seen.middle);
  seen.half = far * Math.tan((nearEye.fov * RAD) / 2) * nearEye.aspect;
  return seen;
}

/** How many pixels something covers that is so large and so far away. */
const across = (size, far, pixels) => (size / far) * camera.projectionMatrix.elements[5] * 0.5 * pixels;
const O = new THREE.Vector3(), globe = new THREE.Vector3(), aim = new THREE.Vector3();
export function draw(dt, { W, H, ratio }) {
  const { q } = now;
  const pixels = H * ratio;
  const [el, az, roll] = along(q);
  const [e, a] = [(el + now.tip) * RAD, (az + now.turn) * RAD];
  dir.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e));
  const far = 10 ** q;
  const lean = roll * RAD;
  if (q < 1.6 && !isCast) {
    castShadow(sand);
    isCast = true;
  }
  // From far up one looks at the whole ball and no longer at the place where the hand is.
  globe.set(0, -RADIUS * smooth((q - 6.7) / 0.6), 0);
  const north = smooth((q - 5.4) / 1.5) * (1 - smooth((q - 7.7) / 1.1)) * 0.92;
  begin(q < 3.4 || (q > 5.4 && q < 12.5) || q > 16.2);
  lens.open.value = 0;

  // ---- from the galaxy to the edge
  const G = 10 ** (q - 13.1);
  if (q > 13.6) web.spread(Math.PI * across(EDGE, G, pixels) ** 2);
  if (q > 13.6 && q < 19.2) {
    stand(dir, O, G, lean);
    web.uniforms.shine.value = smooth((q - 14.4) / 1.4) * (q > 17.6 ? 1 - smooth((q - 18.1) / 0.9) : 1) * 3.4;
    if (q < 16.5) layer(webScene);
  }
  if (q > 12.2 && q < 17.6) {
    stand(dir, aim.copy(HOME).multiplyScalar(1 - smoother((q - 11.9) / 1.3)), G, lean);
    field.shine.value = smooth((q - 12.3) / 0.9) * (1 - smooth((q - 16.2) / 1.1)) * mix(1, 0.62, smooth((q - 13.3) / 0.8));
    layer(fieldScene);
  }
  if (q > 10.6 && q < 16.4) {
    stand(dir, aim.copy(HOME).multiplyScalar(1 - smoother((q - 11.9) / 1.3)), G, lean);
    hero.there.value = (0.12 * smooth((q - 10.9) / 1.1) + 0.88 * smooth((q - 11.9) / 1.2)) * (1 - smooth((q - 15.4) / 0.9));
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
  sands.within.value = 0;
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
    remember();
    flesh.there.value = now.palm;
    flesh.eye.value.copy(camera.position);
    flesh.warm.value.set(0.024, 0.55, 0.016, now.lamp);
    sands.eye.value.copy(camera.position);
    sands.key.value = now.key;
    body.one && (body.one.visible = q > -1);
    // From a house's height the heap is smaller than a pixel.
    sand.group.visible = again.visible = q < 1.25;
    if (q < 1.25) sand.sort(camera, pixels);
    // The number stands in front, so it comes first: what it hides need not be painted.
    if (number.isShown) {
      number.grains.sort(camera, pixels);
      layer(number.scene);
    }
    layer(now.palm > 0.001 ? handAndSand : near, !number.isShown);
    // Close up only one distance is sharp.
    lens.open.value = now.open * (1 - smooth((q + 0.9) / 0.9));
    lens.sharp.value = far / GRAIN;
    lens.open.value *= now.sharp ? 0.7 : now.lamp ? 0.45 : 1;
    lens.near.value = camera.near;
    lens.far.value = camera.far;
  }
  // ---- the beach of universes
  if (q > 16.2) {
    const B = G / (EDGE * 2);
    const seen = smooth((q - 16.65) / 1.2);
    stand(dir, O, B, lean);
    coast.there.value = smooth((q - 17.8) / 0.5);
    if (q > 17.8) {
      lookOver(pixels, dir);
      wash(dunes);
    }
    sands.within.value = 1;
    const cast = sands.hasShadow.value;
    sands.hasShadow.value = 0;
    sands.eye.value.copy(camera.position);
    sands.key.value = seen;
    sands.fill_.value = seen;
    sands.thin.value = smooth((q - 17.95) / 0.7);
    if (q > 16.65 && sands.thin.value < 1) {
      bedGrains.sort(camera, pixels);
      layer(bed);
    }
    sands.thin.value = 0;
    // Ours is a stone as well: first one sees only its skin around the threads, then it is one among the others.
    ours.sort(camera, pixels);
    const whole = smooth((q - 17.5) / 0.8);
    skin.uniforms.shine.value = smooth((q - 15.9) / 0.9) * (1 - whole);
    if (whole > 0) {
      sands.key.value = sands.fill_.value = whole;
      layer(oursScene, false);
    }
    if (whole < 1) layer(skinScene, false);
    sands.hasShadow.value = cast;
    sands.fill_.value = 1;
    lens.open.value = 0.016 * smooth((q - 17.2) / 1) * (1 - smooth((q - 18.7) / 0.8));
    lens.sharp.value = B;
    lens.near.value = camera.near;
    lens.far.value = camera.far;
  }
  if (q >= 16.5 && q < 19) {
    stand(dir, O, G, lean);
    soften();
    layer(webScene, false);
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
