// The village: houses under steep roofs, palms, and everybody who lives there, each with a book of their own, on the slope over the lagoon.
import * as THREE from "three";
import { clamp, follow, isCalm, outBack, smooth } from "../../../shared/together/film.js";
import { createBooks } from "./book.js";
import { createFolk } from "./folk.js";
import { ME, createLedger } from "./ledger.js";
import { between, egg, join, limb, many, noise3, place, random, reseed, skin } from "./nets.js";
import { createSmallPages, SMALL } from "./pages.js";
import { ground } from "./reef.js";
import { createSmoke } from "./spray.js";
import { camera, isSmall, matter, scene } from "./stage.js";

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d, 1, 1, 1);
const flatten = (g) => { const f = g.toNonIndexed(); f.computeVertexNormals(); return f; };

function roof() {
  // A ridge that rises to both ends and juts out over the gables
  const [nx, ny] = [18, 7];
  const [p, f] = [[], []];
  for (const side of [-1, 1]) {
    const s = p.length / 3;
    for (let i = 0; i <= nx; i++) {
      const u = (i / nx) * 2 - 1;
      for (let j = 0; j <= ny; j++) {
        const v = j / ny;
        const top = 5.1 + 0.75 * u ** 2;
        const long = (2.7 + 1.0 * (1 - v)) * u;
        p.push(long, top - v * (top - 1.35), side * (v * 2.25 + 0.22 * Math.sin(v * Math.PI) * -1));
      }
    }
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const [a, b, c, d] = [s + i * (ny + 1) + j, s + (i + 1) * (ny + 1) + j, s + (i + 1) * (ny + 1) + j + 1, s + i * (ny + 1) + j + 1];
      f.push(...(side > 0 ? [a, d, c, a, c, b] : [a, c, d, a, b, c]));
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(p), 3));
  g.setIndex(f);
  g.computeVertexNormals();
  return g;
}
export function house() {
  const [THATCH, WOOD, STONE, WALL] = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0]];
  const platform = new THREE.CylinderGeometry(4.4, 5.6, 6, 6, 1);
  platform.scale(1, 1, 0.74);
  const parts = [{ geometry: flatten(platform), matrix: place(0, -2.4, 0), color: STONE }, { geometry: roof(), color: THATCH }, { geometry: flatten(box(4.7, 1.25, 3.3)), matrix: place(0, 1.15, 0), color: WALL }];
  for (const x of [-2.6, -0.9, 0.9, 2.6]) for (const z of [-1.85, 1.85]) parts.push({ geometry: new THREE.CylinderGeometry(0.1, 0.13, 1.9, 7), matrix: place(x, 1.3, z), color: WOOD });
  for (const x of [-2.75, 2.75]) parts.push({ geometry: new THREE.CylinderGeometry(0.09, 0.12, 5, 7), matrix: place(x, 3, 0), color: WOOD });
  return join(parts);
}
export const HOUSE_LOOK = `float t = tone.r;
if (t < .5) { float s = n2(vec2(loc.x * 1.9, loc.y * .16 + loc.z * .1)), k = n2(vec2(loc.x * 6.3, loc.y * .5)); float row = fract(loc.y * 1.7 + s * .5);
  c = mix(vec3(.40, .28, .15), vec3(.80, .64, .40), s * .6 + k * .5) * (.62 + .5 * smoothstep(0., .5, row)); n = normalize(n + vec3(k - .5, .5 - row, 0.) * .7); soft = .1; }
else if (t < 1.5) c = vec3(.30, .19, .11) * (.7 + .6 * n2(loc.xy * .7));
else if (t < 2.5) { float q = n3(loc * .3), w = n3(loc * 1.1); c = mix(vec3(.30, .28, .25), vec3(.62, .57, .49), q) * (.55 + .8 * w); }
else { float m = sin(loc.x * 34.) * sin(loc.y * 34.); c = vec3(.66, .50, .30) * (.8 + .14 * m) * (.8 + .4 * n2(loc.xy * .8)); }
self *= t > .5 && t < 3.5 && t != 2. ? .75 : 1.;`;

export function palmGeometry() {
  const parts = [];
  const bend = (y) => [0.9 * (y / 7) ** 2, y, 0.25 * (y / 7) ** 2];
  for (let i = 0; i < 9; i++) {
    const [a, b] = [bend((i / 9) * 7), bend(((i + 1) / 9) * 7)];
    const g = new THREE.CylinderGeometry(0.16 - i * 0.008, 0.185 - i * 0.008, Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) * 1.03, 7, 1);
    parts.push({ geometry: g, matrix: new THREE.Matrix4().makeTranslation((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2).multiply(new THREE.Matrix4().makeRotationZ(-Math.atan2(b[0] - a[0], b[1] - a[1]))), color: [1, 0, 0] });
  }
  const top = bend(7);
  for (let i = 0; i < 20; i++) {
    const a = i * 2.399;
    const rise = 1.25 - (i / 20) * 1.6;
    const long = between(2.7, 3.6);
    const [p, n, c, f] = [[], [], [], []];
    const count = 13;
    let [x, y, slope] = [0, 0, rise];
    for (let k = 0; k <= count; k++) {
      const t = k / count;
      const wide = 0.62 * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.9)) ** 0.7 + 0.02;
      for (const side of [-1, 1]) {
        // Every rib carries a leaf left and right, with air between them
        const s = p.length / 3;
        const w = 0.17;
        const tip = [x + wide * 0.55, y - wide * 0.45, side * wide];
        p.push(x, y, 0, x + w, y, 0, ...tip);
        for (let q = 0; q < 3; q++) n.push(-0.3, 0.9, side * 0.35), c.push(0, t, q === 2 ? 1 : 0);
        f.push(...(side > 0 ? [s, s + 2, s + 1] : [s, s + 1, s + 2]));
      }
      const step = long / count;
      x += Math.cos(slope) * step;
      y += Math.sin(slope) * step;
      slope -= 0.135;
    }
    const g = new THREE.BufferGeometry();
    for (const [name, list] of [["position", p], ["normal", n], ["color", c]]) g.setAttribute(name, new THREE.BufferAttribute(new Float32Array(list), 3));
    g.setIndex(f);
    parts.push({ geometry: g, matrix: place(...top, { turn: a }) });
  }
  for (let i = 0; i < 4; i++) parts.push({ geometry: new THREE.IcosahedronGeometry(0.15, 1), matrix: place(top[0] + Math.cos(i * 1.7) * 0.2, top[1] - 0.22, top[2] + Math.sin(i * 1.7) * 0.2), color: [2, 0, 0] });
  return join(parts);
}
export const palmLook = () => matter({
  side: THREE.DoubleSide,
  vertex: "if (color.r < .5) { float s = m[3].x + m[3].z; p.y += .16 * sin(time * 1.7 + p.x * .8 + s) * length(p.xz) * .4; p.x += .05 * sin(time * 1.1 + s) * p.y; } else p.x += .05 * sin(time * 1.1 + m[3].x + m[3].z) * p.y * p.y * .14;",
  fragment: `if (tone.r < .5) { c = mix(vec3(.16, .38, .07), vec3(.50, .62, .14), tone.b * .7 + tone.g * .3); soft = .75; shine = .25; }
else if (tone.r < 1.5) { c = vec3(.46, .38, .29) * (.65 + .35 * step(.25, fract(loc.y * 3.6))) * (.7 + .6 * n2(loc.xy)); }
else c = vec3(.45, .32, .10);`,
});

const basket = () => {
  const g = skin((x, y, z) => Math.min(Math.max(Math.hypot(x, y * 1.15, z) - 0.24, y - 0.05), ...[[0, 0.1, 0], [0.12, 0.08, 0.05], [-0.1, 0.09, 0.08], [0.02, 0.08, -0.12]].map(([a, b, c]) => Math.hypot(x - a, y - b, z - c) - 0.085)), [-0.28, -0.26, -0.28], [0.28, 0.24, 0.28], 0.04, (x, y) => [y > 0.055 ? 1 : 0, 0, 0]);
  return g;
};

/** Who stands in front, where one can read the books. The news goes from one to the next in this order. */
export const CAST = { ida: 0, first: 1, middle: 2, liar: 3, amara: 4 };
const FRONT = {
  wide: [[-4.15, -13.5], [-2.1, -14.0], [0, -13.6], [2.1, -14.0], [4.15, -13.5]],
  tall: [[-1.12, -12.9], [1.12, -13.1], [0.05, -15.6], [-1.5, -18.2], [1.55, -18.2]],
};
const WHO = [
  { role: "old", tall: 1.0, is: { grey: 1, bent: 0.1, long: 1, left: 0.4 } },
  { role: "tells", tall: 0.98, is: { left: 0.2, long: 1, broad: 0.94 } },
  { role: "adult", tall: 1.06, is: { left: 0.75, broad: 1.12 } },
  { role: "adult", tall: 1.04, is: { left: 0.95, broad: 1.05 } },
  { role: "adult", tall: 1.0, is: { left: 0.4, long: 1, broad: 0.92 } },
];

export function createShore({ isTall }, of) {
  reseed(isTall ? 4242 : 2024);
  const group = new THREE.Group();
  const houses = isTall ? [[-6.5, -27, 0.35], [6.8, -28, -0.4], [0.5, -36, 0.05], [-13, -24, 0.7], [13.5, -23, -0.7]] : [[-14.5, -22.5, 0.5], [14.8, -23, -0.5], [-6.2, -34, 0.18], [7.5, -34.5, -0.2], [-24, -20, 0.8], [24.5, -20.5, -0.85], [0.5, -43, 0]];
  group.add(many(house(), matter({ side: THREE.DoubleSide, fragment: HOUSE_LOOK }), houses.map(([x, z, turn]) => place(x, ground(x, z) + 0.25, z, { turn, size: 0.92 }))));
  const isFree = (x, z, r) => houses.every(([a, b]) => Math.hypot(a - x, (b - z) * 1.2) > r);

  const palms = [];
  const plant = (x, z, size) => palms.push(place(x, ground(x, z) - 0.1, z, { turn: random() * 6.28, tilt: between(-0.12, 0.12), size }));
  for (const [x, z] of isTall ? [[-5.4, -14.6], [6.1, -14.2], [9, -18], [3.4, -21.5]] : [[-17.5, -12.5], [15.6, -11.6], [9.4, -13.2], [-19.5, -14.5], [21, -15.5], [-11.5, -16.6], [12.3, -17.2]]) plant(x, z, between(0.9, 1.15));
  for (let i = 0, tries = 0; i < (isSmall ? 34 : 64) && tries < 900; tries++) {
    const [x, z] = [between(-48, 48), between(-70, -16)];
    if (ground(x, z) < 1.2 || !isFree(x, z, 4.6) || (Math.abs(x) < 13 && z > -34)) continue;
    plant(x, z, between(0.8, 1.4));
    i++;
  }
  group.add(many(palmGeometry(), palmLook(), palms));

  // Behind them everybody stands with somebody: families and neighbours in open half circles from which they see the water and each other.
  const all = isTall ? 34 : 46;
  const EXTRA = 3;
  const places = [];
  const HEARTH = isTall ? { x: -2.3, z: -21.5 } : { x: -6.6, z: -18.6 };
  const trunks = palms.map((m) => [m.elements[12], m.elements[14]]);
  const wide = isTall ? 0.21 : 0.44;
  const seenAt = (x, y, z) => [(x / (7.5 - z)) * 34, (y / (7.5 - z)) * 40];
  FRONT[isTall ? "tall" : "wide"].forEach(([x, z], i) => {
    const y = ground(x, z);
    places.push({ x, y, z, seen: seenAt(x, y, z), isCast: true, turn: -x * 0.05, next: i < 4 ? i + 1 : undefined, big: isTall ? [0.74, 0.74, 0.8, 0.86, 0.86][i] : 0.8, ...WHO[i] });
  });
  const settle = (cx, cz, size, gap, r) => {
    const group = [];
    const start = between(-0.45, 0.15);
    for (let i = 0; i < size; i++) {
      const a = size === 1 ? 1.57 : start + (i / (size - 1)) * (Math.PI - 2 * start) + between(-0.14, 0.14);
      const x = cx + Math.cos(a) * r * 1.15;
      const z = cz - Math.sin(a) * r * 0.85;
      const y = ground(x, z);
      if (y < 0.45 || !isFree(x, z, 4.3) || Math.abs(x) > wide * (7.5 - z) * 1.04) return false;
      if (trunks.some(([a_, b_]) => Math.hypot(a_ - x, b_ - z) < 0.75)) return false;
      const seen = seenAt(x, y, z);
      if (places.some((p) => Math.hypot(p.x - x, p.z - z) < gap * 0.85 || Math.hypot(p.seen[0] - seen[0], p.seen[1] - seen[1]) < gap * 0.5)) return false;
      group.push({ x, y, z, seen, turn: Math.atan2(cx - x, cz + r * 1.1 - z) * (size === 1 ? 0 : 1) + between(-0.2, 0.2) });
    }
    places.push(...group);
    return group;
  };
  const seats = settle(HEARTH.x, HEARTH.z, 6, 0.6, 1.5) || [];
  seats.forEach((p, i) => (p.role = ["child", "old", "sits", "old", "sits", "child"][i]));
  const sizes = [4, 5, 3, 2, 4, 3, 5, 2, 1];
  for (let gap = 1.9, n = 0, tries = 0; places.length < all; tries++) {
    if (tries % 400 === 399) gap *= 0.95;
    const size = Math.min(sizes[n % sizes.length], all - places.length);
    const far = isTall ? between(28, 41) : between(25.5, 37);
    if (settle(between(-1, 1) * wide * far, 7.5 - far, size, gap, 0.35 + 0.27 * size)) n++;
  }
  const roles = ["adult", "adult", "old", "adult", "child", "adult", "adult", "child", "adult", "tells", "adult", "sits"];
  places.forEach((p, i) => {
    p.role ??= roles[Math.floor(random() * roles.length)];
    const isChild = p.role === "child";
    const isOld = p.role === "old";
    p.sits = p.role === "sits" || (isOld && !p.isCast && random() < 0.55) || (isChild && seats.includes(p));
    p.tall ??= isChild ? between(0.5, 0.76) : isOld ? between(0.87, 0.97) : between(0.9, 1.1);
    p.is = p.is ? { sits: 0, grey: 0, bent: 0, long: 0, broad: 1, head: 1, ...p.is } : { grey: isOld ? between(0.6, 1) : 0, bent: isOld ? between(0.12, 0.34) : p.sits ? 0.1 : 0, sits: p.sits ? 1 : 0, left: p.role === "tells" ? 0.1 : [0.05, 0.75, 0.95, 0.4][i % 4], long: random() < 0.42 ? 1 : 0, broad: isChild ? 0.94 : between(0.88, 1.16), head: isChild ? 1.24 : 1 };
    p.big ??= isTall ? 0.5 : 0.44;
    p.shown = p.leaf = p.grey = p.struck = p.pulse = 0;
    p.old = p.page = SMALL.empty;
    p.arms = p.nod = p.glow = p.yaw = p.no = p.hop = 0;
    p.i = i;
    // Some talk with their hands, some point out to the sea
    p.own = p.role === "tells" ? between(0.5, 0.72) : random() < 0.35 ? between(0.1, 0.36) : 0;
    p.pace = between(0.5, 1.3);
    p.chest = (p.sits ? 0.5 : 1.1) * p.tall;
  });
  const ledger = createLedger(places);
  const folk = createFolk(all + EXTRA);
  places.forEach((p, i) => folk.is(i, p.is));
  // A child that runs along the water, one that runs after it, and somebody who dozes in the shade
  folk.is(all, { head: 1.24, broad: 0.92 });
  folk.is(all + 1, { head: 1.28, broad: 0.94, long: 1 });
  folk.is(all + 2, { sits: 1, grey: 0.8, bent: 0.42, left: 0.9 });
  const shade = isTall ? { x: 5.3, z: -15 } : { x: 11.4, z: -14.6 };
  const pages = createSmallPages(of);
  const books = createBooks(all, pages);
  const hearth = (() => {
    const parts = [];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * 6.28 + between(-0.15, 0.15);
      parts.push({ geometry: skin((x, y, z) => egg(x, y, z, 0.15, 0.11, 0.13) + 0.03 * noise3(x * 9, y * 9 + i, z * 9), [-0.22, -0.18, -0.2], [0.22, 0.18, 0.2], 0.05), matrix: place(Math.cos(a) * 0.46, 0.05, Math.sin(a) * 0.46, { turn: a }), color: [0, 0, 0] });
    }
    for (let i = 0; i < 5; i++) parts.push({ geometry: new THREE.CylinderGeometry(0.035, 0.05, 0.75, 6), matrix: place(Math.cos(i * 1.26) * 0.16, 0.15, Math.sin(i * 1.26) * 0.16, { turn: -i * 1.26, roll: 1.15 }), color: [1, 0, 0] });
    const mesh = new THREE.Mesh(join(parts), matter({ fragment: "float w = n3(loc * 3.); if (tone.r < .5) c = mix(vec3(.16, .15, .14), vec3(.45, .42, .38), w); else { c = vec3(.10, .07, .05); float hot = smoothstep(.32, .04, length(loc.xz)) * (.6 + .4 * sin(time * 7. + loc.x * 30.) * sin(time * 5.3 + loc.z * 24.)); glow = vec3(2.6, .75, .12) * hot * (.4 + w); }" }));
    mesh.position.set(HEARTH.x, ground(HEARTH.x, HEARTH.z) + 0.02, HEARTH.z);
    return mesh;
  })();
  const smoke = createSmoke([[HEARTH.x, ground(HEARTH.x, HEARTH.z) + 0.35, HEARTH.z, 0.75], ...(isTall ? [[4.2, 0, -30, 1.3]] : [[-11.2, 0, -27, 1.3], [10.6, 0, -30, 1.5]]).map(([x, , z, big]) => [x, ground(x, z) + 0.4, z, big])]);
  group.add(folk.mesh, books.mesh, hearth, smoke.mesh);

  // What is given for it
  const food = many(basket(), matter({ fragment: "float k = tone.r; c = mix(vec3(.62, .44, .22) * (.75 + .35 * sin(loc.y * 90.) * sin(atan(loc.x, loc.z) * 24.)), mix(vec3(.30, .52, .10), vec3(.95, .55, .10), step(.0, loc.x + loc.z)), k);" }), Array.from({ length: 50 }, () => new THREE.Matrix4().makeScale(0, 0, 0)));
  group.add(food);
  const baskets = Array.from({ length: 50 }, () => ({ t: 9, from: places[0], to: places[0], late: 0 }));
  scene.add(group);

  const m = new THREE.Matrix4();
  const at = new THREE.Vector3();
  const turn = new THREE.Euler();
  const PAGES = { [CAST.ida]: SMALL.ida, [CAST.amara]: SMALL.amara, [ME]: SMALL.me };
  /** The leaf turns, and then another owner stands in the book. */
  const turnTo = (p, page) => {
    p.old = p.page;
    p.page = page;
    p.leaf = 0.001;
  };
  const middle = (p) => p.y + (p.sits ? 1.18 : 1.78) * p.tall + 0.2 + 0.69 * p.big;
  const shore = {
    group, places, ledger, folk, books, pages, smoke, all,
    /** Called for everything that happens in the books. */
    onNews: () => {},
    /** Where the book of somebody is, and how large. */
    book: (i) => ({ x: places[i].x, y: middle(places[i]), z: places[i].z, big: places[i].big }),
    /** Everybody writes down whose stone it is: the books come one after the other, out from the middle. */
    open(owner, seconds = 2.5) {
      ledger.write(owner);
      const far = (p) => (p.isCast ? 0 : Math.hypot(p.x, p.z + 13.5));
      const most = Math.max(...places.map(far));
      for (const p of places) {
        p.old = p.page = PAGES[owner];
        p.leaf = 0;
        p.due = p.isCast ? 0.05 + p.i * 0.16 : 0.9 + (far(p) / most) * seconds;
      }
    },
    clear() {
      for (const p of places) Object.assign(p, { shown: 0, isShown: false, due: undefined });
    },
    /** Somebody pays the one who had the stone: baskets go over in an arc, one by one. */
    pay(from, to, count = 50) {
      baskets.forEach((one, i) => i < count && Object.assign(one, { t: 0, from, to, late: i * 0.045, side: between(-1, 1), out: Math.sqrt(random()) }));
    },
    /** Everybody is of one mind: a wave of arms and books that starts at the new owner. */
    agree() {
      const from = places[CAST.amara];
      for (const p of places) p.hop = 0.55 + Math.hypot(p.x - from.x, p.z - from.z) * 0.055;
    },
    /** What is not accepted loses its colour and is struck out. */
    strike() {
      places[CAST.liar].isStruck = true;
    },
    update(dt, time) {
      if (!group.visible) return;
      for (const one of ledger.step(dt)) {
        const p = one.book.place;
        if (one.isTelling !== undefined) {
          const q = places[one.isTelling];
          p.arms = 1;
          p.yaw = clamp(Math.atan2(q.x - p.x, q.z - p.z) - p.turn, -1.3, 1.3);
          q.yaw = clamp(Math.atan2(p.x - q.x, p.z - q.z) - q.turn, -1.3, 1.3);
          continue;
        }
        p.pulse = 1;
        if (one.isLooking) {
          p.nod = 1;
          if (one.isRight) p.old = p.page = SMALL.checked;
        } else if (one.isRight) {
          p.glow = 1;
          turnTo(p, PAGES[one.book.owner]);
        } else p.no = 1;
        shore.onNews(p, one);
      }
      places.forEach((p, i) => {
        p.arms = follow(p.arms, 0, dt, 1.1);
        p.nod = follow(p.nod, 0, dt, 2.2);
        p.glow = follow(p.glow, 0, dt, 1.4);
        p.yaw = follow(p.yaw, 0, dt, 0.5);
        p.no = follow(p.no, 0, dt, 0.55);
        p.pulse = follow(p.pulse, 0, dt, p.isCast ? 1.5 : 2.6);
        if (p.leaf > 0 && (p.leaf += dt / 0.7) >= 1) (p.leaf = 0), (p.old = p.page);
        if (p.due !== undefined && (p.due -= dt) <= 0) (p.isShown = true), (p.due = undefined);
        p.shown = p.isShown ? Math.min(1, p.shown + dt / 0.75) : 0;
        p.grey = follow(p.grey, p.isStruck ? 0.75 : 0, dt, 2.5);
        p.struck = follow(p.struck, p.isStruck ? 1 : 0, dt, 5);
        let up = 0;
        if (p.hop > 0) {
          p.hop = Math.max(0, p.hop - dt);
          up = p.hop < 0.55 ? Math.sin((p.hop / 0.55) * Math.PI) : 0;
        }
        const isLying = ledger.books[i].owner === ME;
        const talk = p.own * (0.72 + 0.28 * Math.sin(time * p.pace * 1.7 + i));
        const no = smooth(p.no * 1.6) * Math.sin(time * 8 + i);
        folk.set(i, p.x, p.y + up * (p.sits ? 0 : 0.1), p.z, p.turn, p.tall, [Math.max(p.arms, talk, up * 1.1, isLying && !p.isStruck ? 0.7 : 0), p.yaw + (p.isCast ? 0.1 : 0.3) * Math.sin(time * 0.31 * p.pace + i * 3.7) + 0.6 * no, Math.sin(p.nod * Math.PI) + (p.isStruck ? 0.8 : 0), p.glow]);
        const bob = (isCalm ? 0.01 : 0.035) * Math.sin(time * 1.3 + i * 2.1);
        at.set(p.x, middle(p) + bob + up * 0.35 * (isCalm ? 0.5 : 1), p.z);
        // Every book looks straight out of the picture, so that it can be read
        turn.copy(camera.rotation);
        turn.y += 0.06 * Math.sin(time * 0.7 + i * 3);
        turn.z += (isCalm ? 0.03 : 0.07) * no + (isLying && !p.isStruck && !isCalm ? 0.03 * Math.sin(time * 13) : 0);
        const come = p.shown > 0 ? outBack(p.shown * 1.25) : 0;
        books.set(i, at, turn, p.big * come * (1 + 0.13 * p.pulse), { cells: [SMALL.stone, p.old, p.page, smooth(p.leaf)], glow: 0.12 * p.pulse, grey: p.grey, open: smooth(p.shown * 1.4 - 0.4), struck: p.struck });
      });
      for (const [k, late] of [[0, 0], [1, 0.42]]) {
        // Two children who run along the water
        const a = time * 0.42 - late;
        const x = (isTall ? 4.4 : 8.6) + (isTall ? 0.8 : 1.6) * Math.sin(a);
        const z = -12.6 - 0.5 * Math.cos(a * 2.3);
        folk.stride(all + k, 1);
        folk.set(all + k, x, ground(x, z) + Math.abs(Math.sin(time * 5.5 + k)) * 0.09, z, Math.cos(a) > 0 ? 1.45 : -1.45, k ? 0.56 : 0.66, [0.42 + 0.2 * Math.sin(time * 5.5 + k), 0, 0, 0]);
      }
      folk.set(all + 2, shade.x, ground(shade.x, shade.z), shade.z, -0.5, 0.94, [0.12, 0, 0.25 + 0.1 * Math.sin(time * 0.8), 0]);
      baskets.forEach((one, i) => {
        one.t += dt;
        const k = clamp((one.t - one.late) / 0.8);
        const { from, to } = one;
        const a = i * 2.399;
        const r = 0.5 + 0.12 * i ** 0.62;
        const [tx, tz] = [to.x + Math.cos(a) * r, to.z + 0.35 + Math.sin(a) * r * 0.8];
        const e = smooth(k);
        const x = from.x + (tx - from.x) * e;
        const z = from.z + (tz - from.z) * e + 0.9 * Math.sin(e * Math.PI); // in front of the people, under the books
        const y = (from.y + 0.8) * (1 - e) + (ground(tx, tz) + 0.17) * e + Math.sin(e * Math.PI) * 0.35;
        const size = k <= 0 ? 0 : 0.85 * outBack(Math.min(1, k * 4)) * (1 - smooth((one.t - 6.5) / 1.2));
        food.setMatrixAt(i, m.makeRotationY(a).scale(new THREE.Vector3(size, size, size)).setPosition(x, y, z));
      });
      food.instanceMatrix.needsUpdate = true;
    },
  };
  return shore;
}
