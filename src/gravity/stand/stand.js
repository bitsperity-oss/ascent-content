// Where the people stand: two ledges of rock with nothing between them, in front of the sky. One case is told here, from the first evening to the rating.
import * as THREE from "three";
import { createPerson } from "../../../shared/together/people.js";
import { clamp, mix, smooth } from "../../../shared/together/film.js";
import { stone } from "../bridge/gorge.js";
import { full, light, pass, renderer, target } from "../print.js";

const isSmall = matchMedia("(pointer: coarse)").matches;
export const scene = new THREE.Scene();
const FOV = 22;
export const camera = new THREE.PerspectiveCamera(FOV, 1, 0.5, 200);

export const nora = createPerson({ who: "nora", detail: isSmall ? 1 : 1.4, pointLight: true });
export const elif = createPerson({ who: "elif", detail: isSmall ? 1 : 1.4, pointLight: true });
/** off: metres from the usual place, turn: where they look (0 is at us). Seen from the middle: Nora stands on the left, Elif on the right. */
export const places = { nora: { off: 0, turn: 1.05, x: 0 }, elif: { off: 6, turn: -1.05, x: 0 } };
/** close: 0 both ledges, 1 Elif from near by. warm: how much light comes from the ring behind. dim: how far the sky steps back. */
export const eye = { close: 0, warm: 0, dim: 0, shown: 1, front: 1 };

// ---------------------------------------------------------------------------------------------------------------- rock

const hash = (x, y, z) => {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
};
function cloud(x, y, z) {
  const [i, j, k] = [Math.floor(x), Math.floor(y), Math.floor(z)];
  const [a, b, c] = [x - i, y - j, z - k].map((t) => t * t * (3 - 2 * t));
  const row = (n, m) => mix(hash(i, j + n, k + m), hash(i + 1, j + n, k + m), a);
  return mix(mix(row(0, 0), row(1, 0), b), mix(row(0, 1), row(1, 1), b), c) - 0.5;
}
const rough = (x, y, z) => cloud(x, y, z) + cloud(x * 2.1, y * 2.1, z * 2.1) * 0.5 + cloud(x * 4.3, y * 4.3, z * 4.3) * 0.25;
const LONG = 17;
const top = (x, z, side) => rough(x * 0.8, side * 5, z * 0.8) * 0.16 * smooth((Math.abs(z) - 0.35) / 0.8) - 0.35 * (1 - smooth(x / 0.5)) ** 2;
/** A ledge that begins at x = 0 and goes on outwards: to the left for side -1. */
function ledge(side) {
  const g = new THREE.BoxGeometry(LONG, 13, 6, isSmall ? 90 : 150, isSmall ? 60 : 100, 26);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let [x, y, z] = [p.getX(i) + LONG / 2, p.getY(i) - 6.5, p.getZ(i) - 1.6];
    const deep = -y;
    const steep = smooth(deep / 0.5);
    const layer = deep * 1.15 + rough(z * 0.3, x * 0.22, side) * 1.7;
    const shelf = smooth((layer - Math.floor(layer)) / 0.4) - 0.5;
    const out = (rough(x * 0.45 + side * 9, y * 0.5, z * 0.45) * 0.75 + rough(x * 1.7, y * 1.5, z * 1.7 + side) * 0.22 + shelf * 0.24) * steep;
    // Under the edge the rock steps back.
    const edge = 1 - smooth(x / 5);
    x += (0.05 * deep ** 1.25 + out) * edge;
    if (z > 0.6) z += out * 0.8 - 0.06 * deep;
    y += top(x, z, side) * (1 - steep);
    p.setXYZ(i, x * side, y, z);
  }
  if (side < 0) for (let i = 0; i < g.index.count; i += 3) {
    const [a, b] = [g.index.getX(i), g.index.getX(i + 1)];
    g.index.setX(i, b);
    g.index.setX(i + 1, a);
  }
  g.computeVertexNormals();
  return g;
}
const blade = new THREE.BufferGeometry();
blade.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, -0.3, 0.6, 0.06, 0.3, 0.6, 0.06, 0, 1, 0.24], 3));
blade.setAttribute("normal", new THREE.Float32BufferAttribute(Array.from({ length: 5 }, () => [0, 0.8, 0.5]).flat(), 3));
blade.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4]);
const green = new THREE.MeshStandardMaterial({ color: 0x343c20, roughness: 0.8, side: THREE.DoubleSide });
const ledges = [-1, 1].map((side) => {
  const group = new THREE.Group();
  group.add(new THREE.Mesh(ledge(side), stone));
  const many = isSmall ? 900 : 2200;
  const grass = new THREE.InstancedMesh(blade, green, many);
  const one = new THREE.Object3D();
  let seed = 41 + side;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < many; i++) {
    const x = 0.15 + random() ** 1.4 * (LONG - 1);
    const z = random() < 0.7 ? -0.55 - random() * 2.6 : 0.5 + random() * 0.8;
    const tuft = smooth(cloud(x * 1.3, z * 1.3, side) * 2 + 0.55);
    one.position.set(x * side, top(x, z, side) - 0.02, z);
    one.rotation.set(0, random() * 6.28, 0);
    const high = (0.05 + random() ** 2 * 0.24) * (0.25 + tuft);
    one.scale.set(0.012 + random() * 0.012, high, high);
    one.updateMatrix();
    grass.setMatrixAt(i, one.matrix);
  }
  grass.frustumCulled = false;
  group.add(grass);
  scene.add(group);
  return group;
});

// ---------------------------------------------------------------------------------------------------------------- light

const behind = new THREE.DirectionalLight(new THREE.Color(1, 0.6, 0.26), 0);
behind.position.set(0, 1.1, -6);
const front = new THREE.DirectionalLight(new THREE.Color(1, 0.86, 0.72), 1);
front.position.set(0.5, 3.4, 7);
const sky = new THREE.HemisphereLight(new THREE.Color(0.42, 0.5, 0.8), new THREE.Color(0.2, 0.13, 0.1), 0.6);
scene.add(behind, front, sky, nora.group, elif.group);

// ---------------------------------------------------------------------------------------------------------------- things

const gold = new THREE.MeshStandardMaterial({ color: 0xffb648, emissive: 0xff8a1e, emissiveIntensity: 0.34, metalness: 0.3, roughness: 0.34 });
const round = new THREE.CylinderGeometry(0.11, 0.11, 0.03, 36).rotateX(Math.PI / 2);
const rim = new THREE.TorusGeometry(0.098, 0.014, 8, 36);
export const coins = Array.from({ length: 8 }, (_, i) => {
  const coin = new THREE.Group();
  coin.add(new THREE.Mesh(round, gold), new THREE.Mesh(rim, gold).translateZ(0.014), new THREE.Mesh(rim, gold).translateZ(-0.014));
  coin.rotation.y = i;
  coin.visible = false;
  scene.add(coin);
  return coin;
});
/** The sheet with Elif's sums, as somebody writes them who does them every day. */
export const sums = (() => {
  const page = Object.assign(document.createElement("canvas"), { width: 512, height: 660 });
  const pen = page.getContext("2d");
  pen.fillStyle = "#f3ead4";
  pen.fillRect(0, 0, 512, 660);
  Object.assign(pen, { strokeStyle: "#33405e", lineWidth: 5, lineCap: "round", lineJoin: "round" });
  let seed = 23;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  pen.beginPath();
  for (let i = 0; i <= 40; i++) pen.lineTo(60 + i * 9.8, 190 - Math.sin((i / 40) * Math.PI) * 96);
  pen.moveTo(50, 92), pen.lineTo(462, 92);
  for (let i = 1; i < 8; i++) pen.moveTo(60 + i * 49, 92), pen.lineTo(60 + i * 49, 190 - Math.sin((i / 8) * Math.PI) * 96);
  pen.stroke();
  pen.lineWidth = 4;
  for (let row = 0; row < 8; row++) {
    let x = 58;
    const y = 262 + row * 42;
    pen.beginPath();
    while (x < 250 + random() * 190) {
      const [a, b] = [random(), random()];
      pen.moveTo(x, y - 18 * a), pen.bezierCurveTo(x + 14, y - 26, x + 12 * b, y + 4, x + 14, y - 12 * b), pen.lineTo(x + 6, y);
      x += 21 + (random() < 0.2 ? 18 : 0);
    }
    pen.stroke();
  }
  Object.assign(pen, { strokeStyle: "#c04a2c", lineWidth: 11 });
  pen.beginPath();
  pen.moveTo(372, 592), pen.lineTo(400, 622), pen.lineTo(462, 548);
  pen.stroke();
  const drawing = new THREE.CanvasTexture(page);
  drawing.anisotropy = 8;
  drawing.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.75), new THREE.MeshStandardMaterial({ map: drawing, emissiveMap: drawing, emissive: 0xffffff, emissiveIntensity: 0.32, roughness: 0.9, side: THREE.DoubleSide }));
  mesh.visible = false;
  scene.add(mesh);
  return mesh;
})();

// ---------------------------------------------------------------------------------------------------------------- the eye

let shape = { W: 1280, H: 800 };
/** Metres from the lower to the upper edge, how far down the ground lies, and where the two stand, as parts of the picture. */
function lay() {
  const { W, H } = shape;
  const isTall = W < H * 0.95;
  const isLow = H < 520;
  const wide = isTall ? { tall: 10.6, ground: 0.675, side: 0.2, edge: 0.62 } : isLow ? { tall: 5.4, ground: 0.64, side: 0.115, edge: 0.8 } : { tall: 6.0, ground: 0.655, side: 0.125, edge: 0.95 };
  const near = isTall ? { tall: 7.0, ground: 0.66, on: 0.5 } : isLow ? { tall: 4.2, ground: 0.66, on: 0.72 } : { tall: 4.3, ground: 0.67, on: 0.72 };
  return { wide, near };
}
export function stepStand(dt, isHere) {
  const { wide, near } = lay();
  const aspect = shape.W / shape.H;
  const half = (wide.tall / 2) * aspect;
  const home = half * (1 - 2 * wide.side);
  ledges[0].position.set(-home + wide.edge, 0, 0);
  ledges[1].position.set(home - wide.edge, 0, 0);
  if (!isHere) return;
  for (const [one, place, side] of [[nora, places.nora, -1], [elif, places.elif, 1]]) {
    place.x = side * (home + place.off);
    one.group.position.set(place.x, 0, 0);
    one.group.rotation.y = place.turn;
    one.update(dt);
  }
  const k = eye.close;
  const tall = mix(wide.tall, near.tall, k);
  const x = mix(0, places.elif.x - (near.on - 0.5) * near.tall * aspect, k);
  const y = (mix(wide.ground, near.ground, k) - 0.5) * tall;
  camera.position.set(x, y, tall / 2 / Math.tan((FOV * Math.PI) / 360));
  camera.rotation.set(0, 0, 0);
  camera.aspect = aspect;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  behind.intensity = eye.warm * 4.2;
  front.intensity = eye.front * 1.15;
  for (const coin of coins) coin.rotation.y += dt * 2.6;
}
const v = new THREE.Vector3();
/** Where a point of the ledges is on the page, and how many pixels a metre has there. */
export function onStand(p) {
  v.copy(p).project(camera);
  return { x: (v.x * 0.5 + 0.5) * shape.W, y: (0.5 - v.y * 0.5) * shape.H, metre: (camera.projectionMatrix.elements[5] * shape.H) / 2 / (camera.position.z - p.z) };
}
/** The other way: a point of the page, on the plane in which the people stand. */
export function fromPage(x, y, z = 0) {
  const t = Math.tan((FOV * Math.PI) / 360) * (camera.position.z - z);
  return new THREE.Vector3(camera.position.x + ((x / shape.W) * 2 - 1) * t * camera.aspect, camera.position.y + (1 - (y / shape.H) * 2) * t, z);
}

const raw = target({ depthBuffer: true, samples: 4 });
const lie = full(
  `uniform sampler2D picture; uniform float dim, shown;
void main(){ vec4 c = texture2D(picture, at) * shown; gl_FragColor = vec4(c.rgb, 1. - (1. - clamp(c.a, 0., 1.)) * (1. - dim)); }`,
  { picture: { value: raw.texture }, dim: { value: 0 }, shown: { value: 1 } },
  { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor },
);
export function drawStand() {
  if (eye.shown < 0.004 && eye.dim < 0.004) return;
  renderer.setRenderTarget(raw);
  renderer.setClearColor(0x000000, 0);
  renderer.clear();
  if (eye.shown > 0.004) renderer.render(scene, camera);
  renderer.setClearColor(0x000000, 1);
  lie.uniforms.dim.value = clamp(eye.dim);
  lie.uniforms.shown.value = eye.shown;
  pass(lie, light);
}
export function fitStand(w, h, { W, H }) {
  shape = { W, H };
  raw.setSize(w, h);
}
