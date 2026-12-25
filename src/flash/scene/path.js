// Close by: a stair on a rock in the sea, and four people on it. Ida stands on top, Tomás the baker at the bottom, two strangers between them.
// Everything in here is measured in metres and stands in one group. `at` gives the place of a point in the world of the storm.
import * as THREE from "three";
import { clamp, follow, mix, smooth, smoother } from "../../../shared/together/film.js";
import { createPerson, dress } from "../../../shared/together/people.js";
import { crests, dice, noise } from "./dice.js";
import { buildHuts } from "./village.js";

export const METRE = 4;
export const ORIGIN = { x: -250, y: 9, z: 560 };
export const [IDA, FIRST, SECOND, TOMAS] = [0, 1, 2, 3];
/** Coins belong to a person, 0 to 3, or lie in the box that person i has filled: BOX + i. */
export const BOX = 4;

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const paint = (color, { rough = 0.85, metal = 0, carve = 0.5, grain = 1, rim = 1.2, ...more } = {}) => dress(new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...more }), { carve, grain, rim });
const WOOD = paint("#6d4a33", { rough: 0.62 });
const DARK = paint("#3c2a22", { rough: 0.7 });
const IRON = paint("#2b2c33", { rough: 0.5, metal: 0.4 });
const STONE = paint("#1d2338", { rough: 0.62, carve: 0.8, rim: 1.1 });
const CRUST = paint("#c47a35", { rough: 0.8, carve: 0.15 });
const GOLD = paint("#f2b13c", { rough: 0.3, metal: 0.35, carve: 0, grain: 0.3, emissive: "#7a4405", emissiveIntensity: 0.55 });
const BRASS = paint("#8d93b8", { rough: 0.35, metal: 0.5, carve: 0, grain: 0.3 });
const GLASS = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.75, 0.72) });

function thing(geometry, material, { at = [0, 0, 0], turn = [0, 0, 0], to } = {}) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...at);
  mesh.rotation.set(...turn);
  mesh.castShadow = mesh.receiveShadow = true;
  to?.add(mesh);
  return mesh;
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

/** Where the four stand. In a tall window the stair is steep, so that everybody stays large. */
const LAYOUTS = {
  wide: { step: [2.5, 0.6, 0.22], half: 0.95, barrel: 0.78, stairs: 3, box: [1.52, 0.02, 0.2], size: 1 },
  tall: { step: [1.3, 1.3, 0.42], half: 0.62, barrel: -0.62, stairs: 5, box: [0.52, 0, 0.52], size: 0.74 },
};
const spotsOf = ({ step: [dx, dy, dz] }) => [0, 1, 2, 3].map((i) => V((i - 1.5) * dx, (3 - i) * dy, (i - 1.5) * dz));

/** The rock under the stair: it climbs on behind Ida and falls into the sea on all other sides. */
function rock({ half }, spots) {
  const [nx, nz] = [215, 90];
  const geometry = new THREE.PlaneGeometry(30, 13, nx, nz).rotateX(-Math.PI / 2);
  const { position } = geometry.attributes;
  const [first, last] = [spots[0], spots[3]];
  const floorAt = (x) => {
    if (x < first.x - half) return [first.y + smooth((first.x - half - x) / 5) * 2.2, first.z];
    if (x > last.x) return [last.y - smooth((x - last.x - 6.5) / 2.4) * 5, last.z];
    const i = spots.findLastIndex((spot) => spot.x <= x + 0.001);
    if (i < 0) return [first.y, first.z];
    const [a, b] = [spots[i], spots[Math.min(3, i + 1)]];
    const k = b === a ? 0 : (x - a.x) / (b.x - a.x);
    return [mix(a.y, b.y, k), mix(a.z, b.z, k)];
  };
  for (let n = 0; n < position.count; n++) {
    const x = position.getX(n);
    const z = position.getZ(n);
    const [y, middle] = floorAt(x);
    const front = Math.max(0, z - middle - 0.75);
    const behind = Math.max(0, middle - 1.0 - z);
    const rough = crests(x * 0.42 + 9, z * 0.42, 6) - 0.3;
    const wild = clamp(0.25 + front * 0.6 + behind * 0.5);
    position.setX(n, x + (noise(x * 0.9, z * 0.9 + 5) - 0.5) * 0.5 * wild);
    position.setY(n, Math.max(-6, y - 0.42 + rough * 1.9 * wild - front * (0.9 + 0.8 * noise(x * 0.7, 3.3)) - behind * 0.7));
  }
  geometry.computeVertexNormals();
  return thing(geometry, STONE);
}

function platform(half, z = 1.7) {
  const one = new THREE.Group();
  const random = dice(Math.round(half * 900));
  const boards = Math.round((half * 2) / 0.24);
  for (let i = 0; i < boards; i++) {
    const wide = (half * 2) / boards;
    thing(box(wide - 0.018, 0.06, z + (random() - 0.5) * 0.07), i % 3 ? WOOD : DARK, { at: [-half + wide * (i + 0.5), -0.03 + (random() - 0.5) * 0.012, 0], turn: [0, (random() - 0.5) * 0.012, 0], to: one });
  }
  for (const s of [-1, 1]) thing(box(half * 2 + 0.06, 0.13, 0.1), DARK, { at: [0, -0.13, s * (z / 2 - 0.06)], to: one });
  for (const x of [-1, 1]) for (const s of [-1, 1]) thing(box(0.13, 3.4, 0.13), DARK, { at: [x * (half - 0.08), -1.75, s * (z / 2 - 0.12)], to: one });
  return one;
}

function lantern() {
  const one = new THREE.Group();
  thing(new THREE.CylinderGeometry(0.035, 0.045, 2.3, 10), DARK, { at: [0, 1.15, 0], to: one });
  thing(box(0.34, 0.045, 0.045), DARK, { at: [0.13, 2.2, 0], to: one });
  const lamp = new THREE.Group();
  lamp.position.set(0.27, 1.96, 0);
  one.add(lamp);
  const glass = thing(new THREE.CylinderGeometry(0.075, 0.06, 0.2, 12), GLASS.clone(), { to: lamp });
  glass.castShadow = false;
  for (const y of [-0.12, 0.12]) thing(new THREE.CylinderGeometry(0.1, 0.09, 0.03, 12), IRON, { at: [0, y, 0], to: lamp });
  thing(new THREE.ConeGeometry(0.1, 0.09, 12), IRON, { at: [0, 0.18, 0], to: lamp });
  const light = new THREE.PointLight("#ffac55", 0, 46, 1.7);
  light.position.set(0, -0.02, 0.16);
  lamp.add(light);
  return { group: one, lamp, glass, light, is: 0, wanted: 0 };
}

const BARREL = { high: 0.66, wide: 0.25 };
function barrel() {
  const one = new THREE.Group();
  const side = [[0.2, 0], [0.235, 0.16], [0.25, 0.33], [0.235, 0.5], [0.205, 0.65], [0, 0.65]].map(([x, y]) => new THREE.Vector2(x, y));
  thing(new THREE.LatheGeometry(side, 20), WOOD, { to: one });
  for (const y of [0.13, 0.5]) thing(new THREE.TorusGeometry(0.238, 0.014, 6, 24), IRON, { at: [0, y, 0], turn: [Math.PI / 2, 0, 0], to: one });
  return one;
}

/** A loaf, with three cuts in its crust. */
function loaf(long = 0.27, wide = 0.135) {
  const geometry = new THREE.SphereGeometry(1, 40, 26);
  const { position } = geometry.attributes;
  for (let n = 0; n < position.count; n++) {
    const [x, y, z] = [position.getX(n), position.getY(n), position.getZ(n)];
    const cut = y > 0 ? Math.max(0, Math.cos(x * 7.4)) ** 9 * 0.16 * y : 0;
    position.setXYZ(n, x * long, (y > 0 ? y * 0.9 - cut : y * 0.5) * wide, z * wide);
  }
  geometry.computeVertexNormals();
  return thing(geometry, CRUST);
}

/** A little sign with the code that one scans. `picture` is the canvas with the code. */
function sign(picture) {
  const one = new THREE.Group();
  const map = new THREE.CanvasTexture(picture);
  map.colorSpace = THREE.SRGBColorSpace;
  thing(box(0.46, 0.46, 0.03), WOOD, { at: [0, 0.27, -0.02], to: one });
  thing(new THREE.PlaneGeometry(0.4, 0.4), new THREE.MeshStandardMaterial({ map, roughness: 0.9 }), { at: [0, 0.27, 0.001], to: one }).castShadow = false;
  one.rotation.x = -0.16;
  return one;
}

/** A box with bars, so that one sees the money in it, on a little bench. The lid turns at the back. */
const CASE = { wide: 0.88, high: 0.5, deep: 0.46 };
function moneyBox() {
  const group = new THREE.Group();
  const { wide, high, deep } = CASE;
  thing(box(wide + 0.1, 0.06, deep + 0.1), WOOD, { at: [0, -0.03, 0], to: group });
  for (const s of [-1, 1]) thing(box(0.07, 1.1, deep), DARK, { at: [s * (wide / 2 - 0.04), -0.6, 0], to: group });
  thing(box(wide, 0.04, deep), DARK, { at: [0, 0.02, 0], to: group });
  for (const x of [-1, 1]) for (const z of [-1, 1]) thing(box(0.035, high, 0.035), IRON, { at: [x * (wide / 2 - 0.017), high / 2, z * (deep / 2 - 0.017)], to: group });
  for (const z of [-1, 1]) thing(box(wide, 0.03, 0.035), IRON, { at: [0, high - 0.015, z * (deep / 2 - 0.017)], to: group });
  const bar = new THREE.CylinderGeometry(0.011, 0.011, high, 8);
  for (const x of [-0.31, -0.2, 0.2, 0.31]) thing(bar, IRON, { at: [x, high / 2, deep / 2 - 0.017], to: group });
  for (const x of [-1, 1]) for (const z of [-0.1, 0, 0.1]) thing(bar, IRON, { at: [x * (wide / 2 - 0.017), high / 2, z], to: group });
  const lid = new THREE.Group();
  lid.position.set(0, high + 0.005, -deep / 2);
  thing(box(wide + 0.05, 0.05, deep + 0.05), WOOD, { at: [0, 0.025, deep / 2], to: lid });
  for (const x of [-0.29, 0.29]) thing(box(0.05, 0.056, deep + 0.06), IRON, { at: [x, 0.027, deep / 2], to: lid });
  group.add(lid);
  return { group, lid };
}
/** A lock with the sign of the word on it. `emblem` is the canvas with the sign. */
function padlock(emblem) {
  const group = new THREE.Group();
  const ring = thing(new THREE.CylinderGeometry(0.155, 0.155, 0.07, 36), BRASS, { turn: [Math.PI / 2, 0, 0], to: group });
  ring.castShadow = true;
  const material = new THREE.MeshStandardMaterial({ map: emblem, emissive: "#ffffff", emissiveMap: emblem, emissiveIntensity: 0.3, roughness: 0.8 });
  thing(new THREE.CircleGeometry(0.13, 36), material, { at: [0, 0, 0.037], to: group }).castShadow = false;
  const bow = new THREE.Group();
  thing(new THREE.TorusGeometry(0.085, 0.022, 8, 20, Math.PI), IRON, { at: [0, 0.07, 0], to: bow });
  for (const s of [-1, 1]) thing(new THREE.CylinderGeometry(0.022, 0.022, 0.1, 8), IRON, { at: [s * 0.085, 0.03, 0], to: bow });
  bow.position.y = 0.12;
  group.add(bow);
  return { group, bow, material };
}

const COINS = 18;
const RADIUS = 0.15;
const THICK = 0.056;

const CAST = [
  { who: "ida", props: false, turn: 0.5 },
  { seed: 9, props: false, turn: 0.22, look: { garment: "coat", head: "beanie", hair: "bob", beard: 0, belly: 0, hunch: 0, scarf: true, shawl: false, height: 1.68, colors: { coat: "#3f7f56", accent: "#e0c690", legs: "#2b3b3a", skin: "#c98860", hair: "#3a2419" } } },
  { seed: 33, props: false, turn: -0.12, look: { garment: "jacket", hem: 0.72, flare: 0.035, belt: false, collar: true, head: "hat", hair: "short", beard: 0.9, belly: 0.4, hunch: 0, scarf: false, shawl: false, height: 1.76, colors: { coat: "#3a6ea5", accent: "#a5432f", legs: "#33364a", skin: "#8a5436", hair: "#2c1a14" } } },
  { who: "tomas", props: false, turn: -0.42 },
];

export function buildPath(scene, picture, emblem) {
  const group = new THREE.Group();
  group.scale.setScalar(METRE);
  group.position.set(ORIGIN.x, ORIGIN.y, ORIGIN.z);
  scene.add(group);

  // ---- the light. The key comes from the left in front, and only this one and the flash throw shadows.
  const sky = new THREE.HemisphereLight("#7d8ad6", "#2b2230", 0.9);
  const shadowed = (light, span) => {
    light.castShadow = true;
    light.shadow.mapSize.set(1024, 1024);
    Object.assign(light.shadow.camera, { left: -span, right: span, top: span * 0.8, bottom: -span * 0.8, near: 10, far: 320 });
    light.shadow.normalBias = 0.12;
    light.shadow.radius = 4;
    light.target.position.set(ORIGIN.x + 4, ORIGIN.y + 4, ORIGIN.z);
    scene.add(light, light.target);
    return light;
  };
  const key = shadowed(new THREE.DirectionalLight("#ffd0a0", 1.5), 34);
  key.position.set(ORIGIN.x - 60, ORIGIN.y + 66, ORIGIN.z + 110);
  const flash = shadowed(new THREE.DirectionalLight("#b9a2ff", 0), 34);
  flash.position.set(ORIGIN.x + 80, ORIGIN.y + 90, ORIGIN.z - 110);
  scene.add(sky);

  // ---- what is the same in both windows and only stands elsewhere
  const people = CAST.map(({ turn, ...options }) => {
    const one = createPerson(options);
    one.turn = one.turnTo = turn;
    group.add(one.group);
    return one;
  });
  const barrels = people.map(() => group.add(barrel()).children.at(-1));
  const lanterns = people.map(() => lantern());
  group.add(...lanterns.map((one) => one.group));
  const table = new THREE.Group();
  thing(box(1.3, 0.06, 0.62), WOOD, { at: [0, 0.79, 0], to: table });
  thing(box(1.34, 0.12, 0.04), DARK, { at: [0, 0.72, 0.3], to: table });
  for (const x of [-0.58, 0.58]) for (const z of [-0.24, 0.24]) thing(box(0.07, 0.78, 0.07), DARK, { at: [x, 0.39, z], to: table });
  for (const [x, y, z, turn] of [[0.12, 0.88, -0.1, 0.3], [0.44, 0.88, -0.02, -0.3], [0.28, 0.88, 0.18, 0.05], [0.28, 1.06, 0.03, 0.5]]) {
    const one = loaf();
    one.position.set(x, y, z);
    one.rotation.y = turn;
    table.add(one);
  }
  const code = sign(picture);
  code.position.set(-0.36, 0.82, 0.02);
  code.visible = false;
  table.add(code);
  group.add(table);

  const stage = Object.fromEntries(Object.entries(LAYOUTS).map(([name, layout]) => {
    const spots = spotsOf(layout);
    const own = new THREE.Group();
    own.add(rock(layout, spots));
    spots.forEach((spot, i) => {
      const floor = platform(layout.half);
      floor.position.copy(spot);
      own.add(floor);
      if (i === 3) {
        // The baker needs more room, for the table and for whoever comes to buy.
        const more = platform(1.0);
        more.position.set(spot.x + layout.half + 1.02, spot.y, spot.z);
        own.add(more);
        return;
      }
      const next = spots[i + 1];
      const from = spot.x + layout.half, to = next.x - layout.half;
      for (let k = 1; k <= layout.stairs; k++) {
        const s = k / (layout.stairs + 1);
        const wide = Math.max(0.3, (to - from) / layout.stairs + 0.04);
        thing(box(wide, 0.07, 0.95), k % 2 ? WOOD : DARK, { at: [mix(from, to, s), mix(spot.y, next.y, s) - 0.03, mix(spot.z, next.z, s)], to: own });
      }
    });
    group.add(own);
    const place = (x, y, z) => ({ x: ORIGIN.x + x * METRE, y: ORIGIN.y + y * METRE, z: ORIGIN.z + z * METRE });
    const [top, low] = [spots[0], spots[3]];
    const huts = buildHuts([
      { ...place(top.x - layout.half - 1.5, top.y - 0.3, top.z - 2.9), size: 2.5, turn: 0.1, luck: 0.3 },
      { ...place(low.x + layout.half + 4.4, low.y - 0.3, low.z - 3.4), size: 2.4, turn: -0.12, luck: 0.7 },
    ]);
    scene.add(huts.mesh);
    // Their windows are close to the eye, so they burn lower.
    huts.light(0, 0.42);
    huts.light(1, 0.42);
    return [name, { layout, spots, own, huts: huts.mesh }];
  }));
  let now;

  // ---- the money
  const coins = Array.from({ length: COINS }, () => {
    const mesh = thing(new THREE.CylinderGeometry(RADIUS * 0.985, RADIUS, THICK * 0.74, 28), GOLD, { to: group });
    thing(new THREE.TorusGeometry(RADIUS * 0.8, 0.011, 6, 28), GOLD, { at: [0, THICK * 0.37, 0], turn: [Math.PI / 2, 0, 0], to: mesh });
    mesh.visible = false;
    return { mesh, owner: undefined, place: 0, turn: Math.random() * 6 };
  });
  // ---- three boxes, one between each two of them, and three locks with the same sign
  const map = new THREE.CanvasTexture(emblem);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const boxes = [IDA, FIRST, SECOND].map(() => {
    const one = { ...moneyBox(), lock: padlock(map), is: 0, wanted: 0, lift: 1, isOpen: true, shine: 0, rattle: 0, place: V() };
    Object.assign(one.lock, { is: 0, wanted: 0, bowIs: 0, isOpen: false, way: undefined });
    group.add(one.group, one.lock.group);
    return one;
  });
  const loafOfIda = loaf(0.3, 0.15);
  people[TOMAS].hold(loafOfIda, "both");
  loafOfIda.position.set(0, 0.02, 0.1);

  const path = {
    group, people, lanterns, coins, code, boxes,
    get spots() { return now.spots; },
    get half() { return now.layout.half; },
    /** Everything goes to where it stands in this window. */
    lay(isTall) {
      now = stage[isTall ? "tall" : "wide"];
      for (const one of Object.values(stage)) one.own.visible = one.huts.visible = one === now;
      const { spots, layout } = now;
      people.forEach((one, i) => {
        if (one.guest) return;
        one.group.position.copy(spots[i]);
        barrels[i].position.set(spots[i].x + layout.barrel, spots[i].y, spots[i].z + 0.42);
        lanterns[i].group.position.set(spots[i].x - (layout.half - 0.12) * Math.sign(layout.barrel), spots[i].y, spots[i].z - 0.62);
        lanterns[i].group.scale.x = Math.sign(layout.barrel);
      });
      boxes.forEach((one, i) => one.place.set(...layout.box).add(spots[i]));
      table.position.set(spots[3].x + layout.half + 0.72, spots[3].y, spots[3].z + 0.1);
      if (people[IDA].guest) path.visit(true);
    },
    /** A point in the world: person i, and from the feet so far to the right, up and to the front. */
    at(i, x = 0, y = 0, z = 0) {
      const spot = now.spots[i];
      return { x: ORIGIN.x + (spot.x + x) * METRE, y: ORIGIN.y + (spot.y + y) * METRE, z: ORIGIN.z + (spot.z + z) * METRE };
    },
    pile: (i) => coins.filter((one) => one.owner === i),
    /** Where the money of somebody lies. */
    till(i, high = 0) {
      const { x, y, z } = barrels[i].position;
      return { x: ORIGIN.x + x * METRE, y: ORIGIN.y + (y + BARREL.high + high) * METRE, z: ORIGIN.z + z * METRE };
    },
    /** So many coins lie with everybody. drops: they fall onto the barrel one by one. */
    deal(amounts, { drops = false, only } = {}) {
      if (!only) for (const one of coins) one.owner = one.way = undefined;
      amounts.forEach((many, i) => {
        if (only && !only.includes(i)) return;
        for (const one of path.pile(i)) one.owner = undefined;
        coins.filter((one) => one.owner === undefined).slice(0, many).forEach((one, k) => Object.assign(one, { owner: i, place: k, way: drops ? { t: -k * 0.09, seconds: 0.4, from: undefined } : undefined }));
      });
    },
    /** So many coins go from one to the other, one after the other. */
    give(from, to, many = Infinity, { seconds = 0.75, apart = 0.07, onLand = () => {} } = {}) {
      const mine = path.pile(from).sort((a, b) => b.place - a.place).slice(0, many);
      const there = path.pile(to).length;
      mine.forEach((one, k) => Object.assign(one, { owner: to, place: there + k, way: { t: -k * apart, seconds, from: one.mesh.position.clone(), onLand: () => onLand(k) } }));
      return mine.length * apart + seconds;
    },
    /** Ida stands at the table of the baker, or at home again. */
    visit(isThere) {
      const ida = people[IDA];
      ida.guest = isThere;
      if (!isThere) return path.lay(now === stage.tall);
      ida.group.position.set(now.spots[3].x + now.layout.half + 1.72, now.spots[3].y, now.spots[3].z + 0.12);
    },
    /** The middle of the lock number i, in the world, and the place over the box number i. */
    lockAt: (i) => boxes[i].lock.group.getWorldPosition(V()),
    overBox(i, high = 0) {
      const { x, y, z } = boxes[i].place;
      return { x: ORIGIN.x + x * METRE, y: ORIGIN.y + (y + (CASE.high + high) * now.layout.size) * METRE, z: ORIGIN.z + z * METRE };
    },
    /** The baker shows his lock, still shut. at: metres from his feet. */
    showLock(at) {
      const { lock } = boxes[SECOND];
      lock.held = V(...at);
      lock.isOpen = false;
      lock.wanted = 1;
    },
    /** From there one like it goes to each of the boxes, open, and hangs there. */
    handOutLock(i) {
      const from = boxes[SECOND].lock.held ?? boxes[SECOND].lock.from;
      const { lock } = boxes[i];
      Object.assign(lock, { held: undefined, from, isOpen: true, wanted: 1, is: i === SECOND ? lock.is : 1, way: { t: 0 } });
    },
    /** isThere: whether the box stands there; isOpen: its lid; isLocked: its lock. */
    box(i, { isThere, isOpen, isLocked }) {
      const one = boxes[i];
      if (isThere !== undefined) one.wanted = one.lock.wanted = isThere ? 1 : 0;
      if (isOpen !== undefined) one.isOpen = isOpen;
      if (isLocked !== undefined) one.lock.isOpen = !isLocked;
    },
    /** The loaf is handed over. */
    handOver() {
      const [ida, tomas] = [people[IDA], people[TOMAS]];
      const from = group.worldToLocal(loafOfIda.getWorldPosition(V()));
      tomas.hold(null, "both");
      group.add(loafOfIda);
      path.loafWay = { t: 0, from, done: () => (ida.hold(loafOfIda, "both"), loafOfIda.position.set(0, 0.02, 0.1)) };
    },
    loaf: (out = V()) => loafOfIda.getWorldPosition(out),
    update(dt, time, power) {
      flash.intensity = 7 * power;
      people.forEach((one, i) => {
        if (!one.group.visible) return;
        const home = one.guest ? undefined : now.spots[i];
        one.back = follow(one.back ?? 0, one.backTo ?? 0, dt, 3.2);
        if (home) one.group.position.set(home.x, home.y, home.z - one.back * 0.75);
        one.now = follow(one.now ?? one.turn, one.turnTo, dt, 4.5);
        one.group.rotation.y = one.now;
        one.update(dt);
      });
      lanterns.forEach((one, i) => {
        one.is = follow(one.is, one.wanted, dt, 3.5);
        const live = one.is * (1 + 0.05 * Math.sin(time * 9 + i * 2) * Math.sin(time * 4.1 + i));
        one.light.intensity = 46 * live;
        one.glass.material.color.setRGB(0.06 + 3 * live, 0.05 + 1.75 * live, 0.05 + 0.72 * live);
        one.lamp.rotation.z = Math.sin(time * 1.3 + i) * 0.05;
      });
      const { size } = now.layout;
      boxes.forEach((one, i) => {
        const { group: stand, lid, lock, place } = one;
        one.is = follow(one.is, one.wanted, dt, 7);
        one.lift = follow(one.lift, one.isOpen ? 1 : 0, dt, 9);
        one.shine = follow(one.shine, 0, dt, 1.3);
        one.rattle = Math.max(0, one.rattle - dt);
        stand.visible = one.is > 0.02;
        stand.position.copy(place);
        stand.scale.setScalar(Math.max(0.001, one.is * size));
        lid.rotation.x = -1.75 * one.lift;
        lock.is = follow(lock.is, lock.wanted, dt, 7);
        lock.bowIs = follow(lock.bowIs, lock.isOpen ? 1 : 0, dt, 16);
        lock.bow.position.y = 0.12 + 0.07 * lock.bowIs;
        lock.bow.rotation.y = 0.9 * lock.bowIs;
        lock.material.emissiveIntensity = 0.3 + 0.7 * one.shine;
        lock.group.visible = lock.is > 0.02 && (stand.visible || Boolean(lock.held || lock.way));
        const home = V(0, CASE.high - 0.1, CASE.deep / 2 + 0.05).multiplyScalar(size).add(place);
        let large = size;
        if (lock.held) lock.group.position.copy(now.spots[TOMAS]).add(lock.held), (large = 1.45);
        else if (lock.way) {
          lock.way.t += dt / 0.95;
          const k = smoother(clamp(lock.way.t));
          lock.group.position.copy(now.spots[TOMAS]).add(lock.from).lerp(home, k);
          lock.group.position.y += Math.sin(k * Math.PI) * 0.5;
          large = mix(1.45, size, k);
          if (lock.way.t >= 1) lock.way = undefined;
        } else lock.group.position.copy(home);
        const shake = Math.sin(one.rattle * 42) * Math.min(1, one.rattle * 2.5);
        lock.group.rotation.set(0, 0, shake * 0.28);
        lid.rotation.x -= Math.abs(shake) * 0.05;
        lock.group.scale.setScalar(Math.max(0.001, lock.is * large));
      });
      /** Where coin number `place` of somebody lies, and how large it is there. */
      const restOf = (owner, place, turn) => {
        if (owner >= BOX) {
          const { x, y, z } = boxes[owner - BOX].place;
          return [x + (place % 2 ? 0.215 : -0.215) * size, y + (0.04 + THICK * (Math.floor(place / 2) + 0.5)) * size, z + 0.02 * size];
        }
        const { x, y, z } = barrels[owner].position;
        return [x + Math.sin(turn * 5) * 0.03, y + BARREL.high + THICK * (place + 0.5), z + Math.cos(turn * 5) * 0.03];
      };
      for (const one of coins) {
        const { mesh, owner, place, way } = one;
        mesh.visible = owner !== undefined && !(way && !way.from && way.t < 0);
        if (owner === undefined) continue;
        const rest = restOf(owner, place, one.turn);
        mesh.scale.setScalar(follow(mesh.scale.x, owner >= BOX ? size : 1, dt, 6));
        if (way) {
          way.t += dt / way.seconds;
          const k = clamp(way.t);
          const from = way.from ?? V(rest[0], rest[1] + 0.9, rest[2]);
          const e = way.from ? smoother(k) : k * k;
          mesh.position.set(mix(from.x, rest[0], e), mix(from.y, rest[1], e) + (way.from ? Math.sin(k * Math.PI) * 0.55 : 0), mix(from.z, rest[2], e) + (way.from ? Math.sin(k * Math.PI) * 0.45 : 0));
          mesh.rotation.set(way.from ? Math.sin(k * Math.PI) * 1.3 : 0, one.turn, way.from ? k * Math.PI * 2 : 0);
          if (k >= 1) (one.way = undefined), way.onLand?.();
        } else {
          mesh.position.set(...rest);
          mesh.rotation.set(0, one.turn, 0);
        }
      }
      const { loafWay } = path;
      if (loafWay) {
        loafWay.t += dt / 1.1;
        const k = clamp(loafWay.t);
        const to = people[IDA].group.position;
        loafOfIda.position.set(mix(loafWay.from.x, to.x - 0.3, smoother(k)), mix(loafWay.from.y, to.y + 0.8, smoother(k)) + Math.sin(k * Math.PI) * 0.22, mix(loafWay.from.z, to.z + 0.3, smoother(k)));
        if (k >= 1) (path.loafWay = undefined), loafWay.done();
      }
    },
  };
  return path;
}
