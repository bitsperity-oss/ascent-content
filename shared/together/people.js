// The small people who walk through the series: carved, painted, alive at rest. 1 unit = 1 metre, y up, feet at 0, they look along +z.
//
// ONE PERSON
//   const nora = createPerson({ who: "nora" });            // nora elif tomas amara jonas ida yuki plumb, or nobody: { seed, child }
//   scene.add(nora.group);                                 // place and turn the group as you like
//   nora.update(dt);                                       // in every step
//   nora.pose("walk");                                     // stand walk sit reach lift look sing write carry wave bow sleep
//   nora.pose("lift", 0.5);                                // k from 0 to 1: how far. Call it as often as you like, everything blends
//   nora.pose("sit", 1, { seat: 0.45, seconds: 1.2 });     // seat = height of what they sit on; seconds = length of the blend
//   nora.pose("walk"); nora.over("lift", 1);               // a second pose for arms and head only, over the first. over(null) ends it
//   nora.lookAt(vector3 | object3D | person | null);       // the head follows it, whatever the pose. Points are in the space of the world
//   nora.reachFor(vector3 | object3D | null);              // the hand of reach, lift and wave goes there as far as the arm is long
//   Walking: move the group yourself and the stride fits the speed by itself. Or `await nora.go(x, z, 1.1)`: walks there, turns, stops.
//   For steps on the spot set nora.speed (metres a second). On a slope set group.position.y yourself.
//   nora.lantern.light = 0..1                              // the glass glows, warm light falls on the person
//   nora.lantern.visible = true                            // light above 0 shows it as well. nora.lantern.position(v) gives the glass in the world
//   createPerson({ who, pointLight: true })                // adds a real PointLight to the lantern that lights the rest of the scene
//   nora.hold(object3D, "right" | "left" | "both")         // the arm comes up and holds it. hold(null) lets go and gives it back
//   nora.hand("right", v)                                  // where the palm is in the world, to hand something over
//   Further: nora.height, nora.head(v), nora.mesh, nora.material, nora.dispose(). Options: height, detail (0.4 to 1.6, 1 is usual),
//   props: false (without roll, satchel, cup, stick), colors: { coat: "#..." }, material (your own, it stays as it is),
//   look (any of the words in `figure` below, over what the seed or the name gives: { garment: "dress", head: "hat", scarf: true })
//
// PLUMB is createPerson({ who: "plumb" }): a floating light in the shape of a plumb bob with the same calls.
//
// MANY PEOPLE
//   const crowd = createCrowd({ count: 3000, seed: 7 });   // options: detail, children (share, 0.14), lanterns (true), lift
//   scene.add(crowd.group);
//   crowd.set(i, { x, y, z, turn, walk, light, lift, sit, size });   // only what changes. walk = metres a second, 0 stands; the rest 0 to 1
//   crowd.update(dt);                                      // in every step: moves the legs, takes over what was set. The places are yours
//   crowd.lantern(i, v)                                    // where the lantern of i is, in the space of the group
//   Shadows: one person casts and takes them by itself; for a crowd crowd.shadows(true) (only the near ones) or crowd.shadows("all").
//   Cost of 3000 without shadows: 2 ms a picture on a laptop with an RTX 4070, about 20 ms on a busy Intel iGPU. There take 1500.
//
// THE MATERIAL takes the lights of any scene (soft wrap light, a rim where the light comes from behind, brush and grain).
//   dress(material, { rim, wrap, carve, grain }) gives the same skin to your own MeshStandardMaterial or MeshLambertMaterial,
//   for the things around the people. people.material.userData.dress.* are the uniforms: rim, wrap, carve, grain.
import * as THREE from "three";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => (t = clamp(t)) * t * (3 - 2 * t);
const step = (a, b, v) => smooth((v - a) / (b - a));
const bump = (v, middle, width) => Math.exp(-(((v - middle) / width) ** 2));
const TAU = Math.PI * 2;
function dice(seed) {
  let a = (Math.floor(seed * 7919) ^ 0x9e3779b9) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------------------------------------------- who

const B = Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((name, i) => [name, i]));
const BONES = Object.keys(B).length;
const SLOTS = ["skin", "coat", "legs", "accent", "hair", "shoe", "apron", "wood", "glass", "paper", "lining", "trim", "metal"];
const S = Object.fromEntries(SLOTS.map((name, i) => [name, i]));

const figure = {
  height: 1.68, // to the top of the head, without hat
  wide: 1, // shoulders
  belly: 0, // 0 to 1
  hunch: 0, // 0 to 1
  garment: "coat", // jacket coat dress cloak shirt
  hem: 0.36, // how far above the ground the coat or dress ends, as part of the hip height (0 is the ground)
  flare: 0.06,
  head: "none", // none cap flat toque scarf wrap hat beanie hood
  hair: "short", // short bob bun long curls none
  beard: 0,
  moustache: false,
  scarf: false,
  shawl: false,
  apron: false,
  satchel: false,
  roll: false,
  cup: false,
  stick: false,
  glasses: false,
  belt: false,
  sleeves: "long", // long rolled wide
  lampHand: 1, // 1 right, -1 left
  gait: {}, // step (length), bounce, sway, lean, swing, quick
  colors: {},
};
const base = { skin: "#dca27f", coat: "#8a5a3c", legs: "#33364a", accent: "#c8553d", hair: "#3a2419", shoe: "#3b2a22", apron: "#eadfc6", wood: "#8f5f35", glass: "#c9c2a8", paper: "#efe4c9", lining: "#2a2230", trim: "#d9a441", metal: "#6b4a2a" };

const WHO = {
  nora: { height: 1.72, garment: "jacket", hem: 0.8, flare: 0.035, hair: "bun", roll: true, collar: true, pockets: true, cuffs: true, gait: { step: 1.08, quick: 1.05, swing: 1.1 }, colors: { skin: "#e3a585", coat: "#d08a22", legs: "#26395c", hair: "#c8934a", shoe: "#4d2f20", trim: "#8f5512", accent: "#e9d9b4" } },
  elif: { height: 1.68, garment: "coat", hem: 0.3, flare: 0.075, head: "scarf", hair: "none", satchel: true, belt: true, collar: true, gait: { step: 1, sway: 0.8, swing: 0.8 }, colors: { skin: "#d79a74", coat: "#17605a", legs: "#26283a", accent: "#e08a72", shoe: "#40251f", wood: "#a9612a", trim: "#0f4643" } },
  tomas: { height: 1.7, wide: 1.14, belly: 1, garment: "shirt", hem: 0.86, flare: 0, head: "toque", hair: "short", moustache: true, apron: true, sleeves: "rolled", gait: { step: 0.9, sway: 1.9, bounce: 0.8, lean: -0.05 }, colors: { skin: "#cf8d66", coat: "#b23f2a", legs: "#4a4754", accent: "#f4ead4", apron: "#f1e5cb", hair: "#2c1a14", shoe: "#3a2a24" } },
  amara: { height: 1.84, wide: 0.95, garment: "dress", hem: 0.05, flare: 0.13, head: "wrap", hair: "none", belt: true, earrings: true, sleeves: "wide", bands: true, gait: { step: 0.95, sway: 1.5, bounce: 0.6, lean: -0.03, swing: 0.8 }, colors: { skin: "#7a452c", coat: "#c4304a", legs: "#6f1c33", accent: "#eea42a", shoe: "#5a2a1c", trim: "#f0b13c", hair: "#1c1210" } },
  jonas: { height: 1.74, wide: 1.06, belly: 0.35, hunch: 0.22, garment: "coat", hem: 0.42, flare: 0.05, head: "cap", hair: "short", beard: 1, cup: true, buttons: true, collar: true, piping: true, lampHand: -1, gait: { step: 0.8, quick: 0.92, sway: 1.3, lean: 0.06, swing: 0.6 }, colors: { skin: "#dd9c80", coat: "#24406e", legs: "#393b47", accent: "#24406e", hair: "#f0e9db", trim: "#eab13f", shoe: "#2e221e", metal: "#e9b84a", paper: "#f3efe4" } },
  ida: { height: 1.5, wide: 0.94, hunch: 1, garment: "dress", hem: 0.09, flare: 0.11, hair: "bun", shawl: true, stick: true, lampHand: -1, gait: { step: 0.55, quick: 0.95, sway: 1.2, lean: 0.05, swing: 0.3 }, colors: { skin: "#e8b596", coat: "#4b3860", legs: "#33293f", accent: "#a9608f", hair: "#f2ece4", trim: "#e3b9a0", shoe: "#2b2028", wood: "#94602f" } },
  yuki: { height: 1.61, wide: 0.93, garment: "coat", hem: 0.55, flare: 0.085, hair: "bob", scarf: true, glasses: true, pockets: true, gait: { step: 0.98, quick: 1.08, bounce: 1.3 }, colors: { skin: "#f0c29f", coat: "#86aebc", legs: "#38335a", accent: "#dc3b2a", hair: "#201a26", shoe: "#5b2f2b", trim: "#5f8795", metal: "#3a2a2a" } },
};
const SKINS = ["#f0c4a2", "#e3a987", "#d79a74", "#c98860", "#a86b48", "#7f4b30", "#5c3524"];
const COATS = ["#b5482f", "#d08a22", "#24406e", "#17605a", "#7a3350", "#86aebc", "#c9b48a", "#4b3860", "#5d6b3a", "#d9694f", "#3d4a63", "#93603a", "#c4304a", "#e0c690", "#2f6f8a"];
const DARKS = ["#26395c", "#33364a", "#4a4754", "#3a2f3f", "#4b3a2c", "#2b3b3a", "#5a4632"];
const HAIRS = ["#201a1e", "#2c1a14", "#4b2a18", "#7a4420", "#97391a", "#c69045", "#d8d0c4", "#6b6460"];
const pick = (list, r) => list[Math.floor(r * list.length) % list.length];

function anyone(seed, child) {
  const r = dice(seed + 11);
  const garment = pick(child ? ["coat", "jacket", "dress", "cloak"] : ["coat", "coat", "jacket", "dress", "cloak", "coat", "jacket"], r());
  const head = pick(["none", "none", "flat", "beanie", "scarf", "hat", "hood", "none", "beanie"], r());
  const isOld = !child && r() < 0.2;
  const colors = { skin: pick(SKINS, r()), coat: pick(COATS, r()), legs: pick(DARKS, r()), accent: pick(COATS, r()), hair: isOld ? "#e9e2d6" : pick(HAIRS, r()), trim: pick(COATS, r()), shoe: pick(["#3b2a22", "#5b2f2b", "#2b2028"], r()) };
  return {
    height: child ? 1.02 + r() * 0.28 : mix(1.56, 1.84, r()) - (isOld ? 0.08 : 0), wide: 0.92 + r() * 0.2, belly: child ? 0.25 : r() ** 3, hunch: isOld ? 0.4 + r() * 0.5 : r() * 0.12,
    garment, hem: garment === "jacket" ? 0.78 : garment === "dress" ? 0.06 + r() * 0.3 : 0.28 + r() * 0.35, flare: garment === "jacket" ? 0.03 : 0.05 + r() * 0.09,
    head, hair: head === "scarf" || head === "hood" ? "none" : pick(["short", "bob", "bun", "long", "curls", "short"], r()), beard: !child && garment !== "dress" && r() < 0.3 ? 0.4 + r() * 0.6 : 0,
    scarf: head !== "scarf" && head !== "hood" && r() < 0.45, shawl: isOld && r() < 0.5, belt: r() < 0.35, buttons: r() < 0.4, collar: r() < 0.6, satchel: r() < 0.2, apron: garment === "dress" && r() < 0.25, bands: garment === "dress" && r() < 0.5,
    gait: { step: 0.9 + r() * 0.2, sway: 0.7 + r() * 0.8, bounce: child ? 1.7 : 0.7 + r() * 0.6, quick: 0.94 + r() * 0.14 }, colors,
  };
}
function describe({ who, seed = 1, child = false, height, look = {}, colors = {}, props = true }) {
  const own = who ? WHO[who] : anyone(seed, child);
  if (!own) throw new Error(`Nobody here is called ${who}`);
  const one = { ...figure, ...own, ...look, child };
  if (height) one.height = height;
  if (!props) Object.assign(one, { roll: false, satchel: false, cup: false, stick: false });
  one.colors = { ...base, ...own.colors, ...look.colors, ...colors };
  one.gait = { step: 1, bounce: 1, sway: 1, lean: 0, swing: 1, quick: 1, ...one.gait };
  one.seed = seed + (who ? who.length * 13 + who.charCodeAt(0) : 0);
  return one;
}

/** The joints of the figure at rest, arms down. */
function jointsOf(one) {
  const h = one.height;
  const c = one.child ? clamp((1.5 - h) / 0.5) : 0;
  const skull = mix(0.136, 0.121, c); // half the height of the head: children keep a large one
  const top = h - skull * 2;
  const hip = top * mix(0.606, 0.575, c);
  const shoulder = top * mix(0.958, 0.945, c);
  const k = h / 1.68;
  const sw = mix(0.158, 0.142, c) * one.wide * mix(1, k, 0.8);
  const arm = (shoulder - hip) * mix(0.55, 0.6, c);
  const fore = arm * 0.86;
  const bulk = 1 + one.belly * 0.1;
  const elbow = [sw + arm * 0.16 * bulk, shoulder - 0.03 - arm * 0.985, -0.02];
  const wrist = [elbow[0] + fore * 0.03, elbow[1] - fore * 0.985, elbow[2] + fore * 0.15];
  const right = ([x, y, z]) => [-x, y, z];
  const hx = 0.078 * mix(1, k, 0.7) * (1 + one.belly * 0.2);
  const ankle = 0.07 * mix(1, k, 0.6);
  const knee = mix(ankle, hip, 0.515);
  const at = [];
  at[B.pelvis] = [0, hip + 0.03 * k, 0];
  at[B.spine] = [0, mix(hip, shoulder, 0.3), -0.01];
  at[B.chest] = [0, mix(hip, shoulder, 0.62), -0.015];
  at[B.neck] = [0, shoulder + 0.01, -0.012];
  at[B.head] = [0, top + 0.03 * k, 0];
  at[B.armL] = [sw, shoulder - 0.03, -0.012];
  at[B.foreL] = elbow;
  at[B.handL] = wrist;
  at[B.armR] = right(at[B.armL]);
  at[B.foreR] = right(elbow);
  at[B.handR] = right(wrist);
  at[B.legL] = [hx, hip, 0];
  at[B.shinL] = [hx, knee, 0.012];
  at[B.footL] = [hx, ankle, -0.01];
  at[B.legR] = right(at[B.legL]);
  at[B.shinR] = right(at[B.shinL]);
  at[B.footR] = right(at[B.footL]);
  for (const name of ["skirtF", "skirtB", "skirtL", "skirtR"]) at[B[name]] = [0, hip + 0.03 * k, 0];
  at[B.skirtF2] = [0, knee, 0.09];
  at[B.skirtB2] = [0, knee, -0.09];
  at[B.tail] = [0.05 * k, shoulder + 0.02, 0.1 * k];
  at[B.tail2] = [0.06 * k, shoulder - 0.17 * k, 0.13 * k];
  at[B.lamp] = [0, 0, 0];
  at[B.tool] = [0, 0, 0];
  return { at, h, k, c, skull, top, hip, shoulder, sw, arm, fore, hx, ankle, knee, thigh: hip - knee, shin: knee - ankle, wide: one.garment === "jacket" || one.garment === "shirt" ? 0.05 + one.belly * 0.08 : 0.06 + one.flare * 1.6 + one.belly * 0.08 };
}

// ---------------------------------------------------------------------------------------------------------- the carving

/** Collects surfaces. Each is a net of `cols` around and `rows` along; at(a, t) gives a point, a around from 0 (front) over +x, t along. */
class Clay {
  constructor(detail, seed) {
    this.detail = detail;
    this.random = dice(seed + 5);
    this.points = [];
    this.normals = [];
    this.slots = [];
    this.shades = [];
    this.warms = [];
    this.bones = [];
    this.weights = [];
    this.index = [];
  }
  count(n, least = 3) {
    return Math.max(Math.max(3, Math.round(least * Math.min(1, this.detail / 0.3))), Math.round(n * this.detail));
  }
  net({ cols, rows, at, paint, bind, flip = false, open = false, rough = 0.0016, from = 0, to = TAU }) {
    const lines = Array.isArray(rows) ? rows : Array.from({ length: rows + 1 }, (_, i) => i / rows);
    const wide = open ? cols + 1 : cols;
    const first = this.points.length / 3;
    const P = [];
    for (const t of lines) for (let i = 0; i < wide; i++) P.push(at(from + ((to - from) * i) / cols, t, i, cols));
    const faces = [];
    for (let j = 0; j + 1 < lines.length; j++)
      for (let i = 0; i < cols; i++) {
        const a = j * wide + i;
        const b = j * wide + ((i + 1) % wide);
        const c = a + wide;
        const d = b + wide;
        // The diagonals change sides, so that the flat faces look cut and not folded.
        const two = (i + j) % 2 ? [a, b, c, b, d, c] : [a, b, d, a, d, c];
        faces.push(...(flip ? two.reverse() : two));
      }
    const normalsOf = () => {
      const N = P.map(() => [0, 0, 0]);
      for (let f = 0; f < faces.length; f += 3) {
        const [p, q, r] = [P[faces[f]], P[faces[f + 1]], P[faces[f + 2]]];
        const [ux, uy, uz, vx, vy, vz] = [q[0] - p[0], q[1] - p[1], q[2] - p[2], r[0] - p[0], r[1] - p[1], r[2] - p[2]];
        const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
        for (let e = 0; e < 3; e++) for (let x = 0; x < 3; x++) N[faces[f + e]][x] += n[x];
      }
      for (const n of N) {
        const l = Math.hypot(...n) || 1;
        for (let x = 0; x < 3; x++) n[x] /= l;
      }
      return N;
    };
    let N = normalsOf();
    if (rough > 0) {
      P.forEach((p, i) => {
        // Where the net is fine, the knife goes gently.
        const e = P[i + (i % wide === wide - 1 ? -1 : 1)];
        const d = (this.random() - 0.5) * 2 * rough * clamp(Math.hypot(e[0] - p[0], e[1] - p[1], e[2] - p[2]) / 0.009);
        for (let x = 0; x < 3; x++) p[x] += N[i][x] * d;
      });
      N = normalsOf();
    }
    let i = 0;
    for (const t of lines)
      for (let c = 0; c < wide; c++, i++) {
        const a = from + ((to - from) * c) / cols;
        const [slot, shade = 1, warm = 0] = paint(a, t, P[i]);
        this.points.push(...P[i]);
        this.normals.push(...N[i]);
        this.slots.push(slot);
        this.shades.push(shade);
        this.warms.push(warm);
        const four = bind(P[i], a, t).filter(([, w]) => w > 0.004).sort((x, y) => y[1] - x[1]).slice(0, 4);
        const all = four.reduce((sum, [, w]) => sum + w, 0) || 1;
        for (let e = 0; e < 4; e++) {
          this.bones.push(four[e]?.[0] ?? 0);
          this.weights.push((four[e]?.[1] ?? 0) / all);
        }
      }
    for (const f of faces) this.index.push(first + f);
  }
  ball(center, radii, { cols = 12, rows = 8, paint, bind, turn, rough }) {
    const q = turn ? new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)) : undefined;
    const v = new THREE.Vector3();
    this.net({
      cols: this.count(cols, 5), rows: this.count(rows, 3), paint, bind, rough,
      at: (a, t) => {
        const f = 0.02 + t * (Math.PI - 0.04);
        v.set(Math.sin(a) * Math.sin(f) * radii[0], -Math.cos(f) * radii[1], Math.cos(a) * Math.sin(f) * radii[2]);
        if (q) v.applyQuaternion(q);
        return [center[0] + v.x, center[1] + v.y, center[2] + v.z];
      },
    });
  }
  /** A round thing along a line of points: [x, y, z, radius, depth of the ellipse, shift]. */
  tube(line, { cols = 12, rows, paint, bind, flat = 1, rough, shape, inside = false }) {
    const at = curve(line.map((p) => [p[0], p[1], p[2], p[3], p[4] ?? 1]));
    const [T, X, Z, p, q] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), [], []];
    this.net({
      cols: this.count(cols, 4), rows: rows ?? this.count(line.length * 4, line.length - 1), paint, bind, rough, flip: !inside,
      at: (a, t) => {
        at(t, p);
        at(Math.min(1, t + 0.01), q);
        const before = at(Math.max(0, t - 0.01), []);
        T.set(q[0] - before[0], q[1] - before[1], q[2] - before[2]).normalize();
        // Around a line that goes down, 0 is in front (+z) and a quarter is +x, as everywhere.
        X.set(1, 0, 0);
        if (Math.abs(T.x) > 0.9) X.set(0, 1, 0);
        X.addScaledVector(T, -X.dot(T)).normalize();
        Z.crossVectors(T, X);
        const r = p[3];
        const f = shape ? shape(a, t) : 1;
        const [s, c] = [Math.sin(a) * r * f, Math.cos(a) * r * p[4] * flat * f];
        return [p[0] + X.x * s + Z.x * c, p[1] + X.y * s + Z.y * c, p[2] + X.z * s + Z.z * c];
      },
    });
  }
  /** A thin piece laid on a surface: a pocket, an apron, a seam. */
  patch(at, [a0, a1], [t0, t1], { lift = 0.006, cols = 6, rows = 6, paint, bind, round = 0 }) {
    const [nc, nr] = [this.count(cols, 2) + 2, this.count(rows, 2) + 2];
    const e = 0.01;
    const inner = (i, n) => clamp((i - 1) / (n - 2));
    const spot = (u, v, height) => {
      let a = mix(a0, a1, u);
      const t = mix(t0, t1, v);
      if (round) a = mix(a, (a0 + a1) / 2, round * (1 - v) ** 4);
      const p = at(a, t);
      const [q, r] = [at(a + e, t), at(a, t + e)];
      const [ux, uy, uz, vx, vy, vz] = [q[0] - p[0], q[1] - p[1], q[2] - p[2], r[0] - p[0], r[1] - p[1], r[2] - p[2]];
      const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
      const l = Math.hypot(...n) || 1;
      return p.map((x, k) => x + (n[k] / l) * height);
    };
    this.net({
      cols: nc, rows: nr, open: true, from: 0, to: 1, paint, bind, rough: 0.0006,
      at: (u, t) => {
        const [i, j] = [Math.round(u * nc), Math.round(t * nr)];
        const isRim = i === 0 || j === 0 || i === nc || j === nr;
        return spot(inner(i, nc), inner(j, nr), isRim ? -0.004 : lift);
      },
    });
  }
}
/** A soft line through points of any size; t from 0 to 1. */
function curve(line) {
  const n = line.length - 1;
  return (t, out = []) => {
    const x = clamp(t) * n;
    const i = Math.min(n - 1, Math.floor(x));
    const f = x - i;
    const [p, q, r, s] = [line[Math.max(0, i - 1)], line[i], line[i + 1], line[Math.min(n, i + 2)]];
    for (let k = 0; k < q.length; k++) out[k] = 0.5 * (2 * q[k] + (r[k] - p[k]) * f + (2 * p[k] - 5 * q[k] + 4 * r[k] - s[k]) * f * f + (3 * q[k] - p[k] - 3 * r[k] + s[k]) * f * f * f);
    return out;
  };
}

function carve(one, detail) {
  const clay = new Clay(detail, one.seed);
  const J = jointsOf(one);
  const { at, k, hip, shoulder, knee, ankle, top, skull, sw, arm, fore } = J;
  const isFine = detail > 0.6;
  const r = dice(one.seed + 3);
  const long = one.garment === "coat" || one.garment === "dress" || one.garment === "cloak";
  const girth = mix(1, k, 0.75) * mix(1, one.wide, 0.7);
  const plain = (slot, shade = 1, warm = 0) => () => [slot, shade, warm];
  const to = (...bones) => () => bones.map((b) => [b, 1 / bones.length]);

  // --- the garment, one surface from the hem to the neck
  const hemY = Math.max(0.03, one.hem * hip);
  const chestY = mix(hip, shoulder, 0.7);
  const waistY = mix(hip, shoulder, 0.36);
  const fat = one.belly;
  const bent = one.hunch;
  const skinny = one.garment === "dress" ? 0.93 : 1;
  const flare = one.flare * (long ? 1.6 : 1);
  // y, half width, depth in front, depth behind, how much it folds
  const hips = [hip + 0.02, 0.158 + fat * 0.035 + flare * 0.35, 0.122 + fat * 0.07 + flare * 0.25, 0.128 + fat * 0.02 + flare * 0.3, 0.2];
  const rings = [
    ...(long ? [[hemY, 0.165 + flare, 0.15 + flare * 0.8, 0.155 + flare, 1], [mix(hemY, hip, 0.45), 0.162 + flare * 0.75 + fat * 0.02, 0.14 + flare * 0.6 + fat * 0.035, 0.148 + flare * 0.7, 0.75]] : [[hemY, 0.163 + flare + fat * 0.03, 0.128 + flare + fat * 0.06, 0.132 + flare + fat * 0.02, 0.35]]),
    hips,
    [waistY, (0.138 + fat * 0.066) * skinny, 0.108 + fat * 0.105, 0.098 + fat * 0.01 + bent * 0.02, 0.05],
    [chestY, 0.158 + fat * 0.022, 0.118 + fat * 0.05 - bent * 0.01, 0.112 + bent * 0.055, 0],
    [shoulder - 0.045, 0.172, 0.092 + fat * 0.02, 0.112 + bent * 0.045, 0],
    [shoulder - 0.004, 0.148, 0.072, 0.092 + bent * 0.02, 0],
    [shoulder + 0.026, 0.082, 0.058, 0.07, 0],
    [shoulder + 0.045, 0.056, 0.05, 0.054, 0],
  ].map(([y, w, f, b, fold]) => [y, w * girth * (y > chestY - 0.01 ? sw / (0.158 * girth) : 1), f * girth, b * girth, fold]);
  const lines = curve(rings);
  const folds = [5 + Math.floor(r() * 3), 8 + Math.floor(r() * 4), r() * 9, r() * 9];
  const foldAt = (a) => 0.55 * Math.sin(folds[0] * a + folds[2]) + 0.45 * Math.sin(folds[1] * a + folds[3] + Math.sin(a) * 1.3);
  const ring = [];
  const coat = (a, t, out = 1) => {
    lines(t, ring);
    const [y, w, f, b, fold] = ring;
    const [s, c] = [Math.sin(a), Math.cos(a)];
    const e = 0.86; // a little more square than an ellipse
    const grow = out * (1 + fold * (one.garment === "dress" ? 0.1 : long ? 0.07 : 0.05) * foldAt(a));
    return [Math.sign(s) * Math.abs(s) ** e * w * grow, y + (long ? fold * 0.012 * foldAt(a + 0.4) : 0), Math.sign(c) * Math.abs(c) ** e * (c > 0 ? f : b) * grow - 0.006 - bent * 0.012 * step(waistY, chestY, y)];
  };
  const tOf = (y) => {
    let [low, high] = [0, 1];
    for (let i = 0; i < 18; i++) lines((low + high) / 2, ring)[0] < y ? (low = (low + high) / 2) : (high = (low + high) / 2);
    return low;
  };
  const cloth = (p, a) => {
    const y = p[1];
    const chest = step(mix(hip, shoulder, 0.42), mix(hip, shoulder, 0.75), y);
    const spine = step(hip + 0.02, mix(hip, shoulder, 0.36), y) - chest;
    const neck = step(shoulder - 0.005, shoulder + 0.05, y) * 0.7;
    const hang = step(hip + 0.07 * k, hip - 0.1 * k, y) * (long ? 1 : 0.8);
    const low = step(knee + 0.1 * k, knee - 0.07 * k, y);
    const [s2, c] = [Math.sin(a) ** 2, Math.cos(a)];
    const front = c > 0 ? c * c : 0;
    const back = c < 0 ? c * c : 0;
    return [
      [B.neck, neck], [B.chest, chest - neck], [B.spine, spine], [B.pelvis, Math.max(0, 1 - chest - spine) * (1 - hang)],
      [B.skirtF, hang * front * (1 - low)], [B.skirtB, hang * back * (1 - low)], [s0(a) ? B.skirtL : B.skirtR, hang * s2 * (1 - low * 0.88)],
      [B.skirtF2, hang * low * (front + (c > 0 ? s2 * 0.88 : 0))], [B.skirtB2, hang * low * (back + (c > 0 ? 0 : s2 * 0.88))],
    ];
  };
  const s0 = (a) => Math.sin(a) >= 0;
  const armShade = (a, y) => 1 - 0.2 * Math.abs(Math.sin(a)) ** 3 * step(hip - 0.1, hip + 0.1, y) * step(shoulder, chestY, y);
  const hemT = rings.length;
  const coatSlot = S.coat;
  const beltT = one.belt ? [tOf(waistY - 0.022 * k), tOf(waistY + 0.022 * k)] : [2, 2];
  const bandAt = (y) => {
    if (!one.bands) return false;
    const d = (y - hemY) / k;
    return (d > 0.045 && d < 0.075) || (d > 0.095 && d < 0.16) || (d > 0.18 && d < 0.195);
  };
  const crisp = [];
  if (one.bands) for (const d of [0.045, 0.075, 0.095, 0.16, 0.18, 0.195]) crisp.push(tOf(hemY + d * k) - 0.002, tOf(hemY + d * k) + 0.002);
  if (one.piping) for (const d of [0.018, 0.038]) crisp.push(tOf(hemY + d * k) - 0.002, tOf(hemY + d * k) + 0.002);
  const rowsUp = Array.from({ length: clay.count(long ? 26 : 20, 8) + 1 }, (_, i, all) => i / clay.count(long ? 26 : 20, 8));
  const rows = [...new Set([...rowsUp, ...(isFine ? crisp : [])])].filter((t) => t >= 0 && t <= 1).sort((x, y) => x - y);
  clay.net({
    cols: clay.count(44, 9), rows, at: (a, t) => coat(a, t), bind: cloth, rough: 0.0022 * k,
    paint: (a, t, p) => {
      const y = p[1];
      const shade = armShade(a, y) * (0.8 + 0.2 * step(hemY, hemY + 0.45 * k, y)) * (1 - 0.3 * ring0(foldAt(a)) * step(hip + 0.05, hemY, y));
      if (bandAt(y - (long ? 0.012 * foldAt(a + 0.4) : 0))) return [S.trim, shade];
      const up = y - hemY - 0.012 * foldAt(a + 0.4) * (long ? 1 : 0);
      if (one.piping && up > 0.018 * k && up < 0.038 * k) return [S.trim, shade];
      return [coatSlot, shade];
    },
  });
  function ring0(v) {
    return clamp(-v);
  }
  // Under the hem: the lining goes up inside, so that nobody looks into nothing.
  if (detail > 0.15) clay.net({ cols: clay.count(28, 8), rows: isFine ? 2 : 1, flip: true, rough: 0, at: (a, t) => { const p = coat(a, t * 0.16, 0.965); if (t === 0) return coat(a, 0, 1); return p; }, bind: cloth, paint: (a, t) => [S.lining, 0.9 - t * 0.5] });

  const layer = (y0, y1, a0, a1, options) => clay.patch(coat, [a0, a1], [tOf(y0), tOf(y1)], { bind: cloth, ...options });
  if (isFine || one.belt) {
    if (one.belt) clay.net({ cols: clay.count(44, 9), rows: [0, 0.2, 0.8, 1], rough: 0, bind: cloth, at: (a, t) => coat(a, mix(beltT[0], beltT[1], t), t === 0 || t === 1 ? 0.99 : isFine ? 1.085 : 1.12), paint: plain(one.garment === "dress" ? S.accent : S.trim, 0.95) });
  }
  if (isFine) {
    if (one.garment === "coat" || one.garment === "jacket") {
      layer(hemY + 0.006, shoulder - 0.035 * k, -0.02, 0.16, { cols: 2, rows: 18, lift: 0.007, paint: plain(S.coat, 1.06) });
      for (let i = 0; i < (one.buttons ? 5 : 4); i++) {
        const p = coat(0.085, tOf(mix(hip - 0.02, shoulder - 0.07 * k, i / (one.buttons ? 4 : 3))));
        clay.ball([p[0], p[1], p[2] + 0.009], [0.0095 * k, 0.0095 * k, 0.006], { cols: 8, rows: 5, rough: 0, bind: () => cloth(p, 0.05), paint: plain(one.buttons ? S.metal : S.trim, 1.1) });
      }
      if (one.buttons) for (let i = 0; i < 5; i++) {
        const p = coat(-0.42, tOf(mix(hip - 0.02, shoulder - 0.07 * k, i / 4)));
        clay.ball([p[0], p[1], p[2] + 0.006], [0.0095 * k, 0.0095 * k, 0.006], { cols: 8, rows: 5, rough: 0, bind: () => cloth(p, -0.4), paint: plain(S.metal, 1.1) });
      }
    }
    if (one.pockets) {
      for (const side of [1, -1]) {
        const y = long ? hip - 0.1 * k : hip - 0.075 * k;
        layer(y - 0.02 * k, y + 0.095 * k, side * 0.42, side * 1.0, { lift: 0.009, paint: (u, t) => [S.coat, t > 0.8 ? 0.8 : 1.05], round: 0.12 }) ;
        layer(y + 0.075 * k, y + 0.1 * k, side * 0.4, side * 1.02, { lift: 0.013, rows: 2, paint: plain(S.trim, 1) });
      }
      if (!long) layer(chestY - 0.06 * k, chestY + 0.03 * k, 0.45, 0.86, { lift: 0.008, paint: plain(S.coat, 1.06) });
    }
  }
  if (one.apron) {
    const low = long ? Math.max(hemY + 0.1, hip * 0.35) : hip * 0.56;
    const apronAt = long ? coat : (a, t) => {
      // Below the shirt the apron hangs free, over the belly and down.
      const y = mix(low, shoulder - 0.08 * k, t);
      const p = coat(a, tOf(Math.max(y, hemY)));
      const free = clamp((hip + 0.06 - y) / (hip * 0.5));
      return [p[0] * (1 + free * 0.06), y, p[2] + 0.012 + free * 0.012 * (1 + Math.sin(a * 7)) - free * free * 0.03];
    };
    const wide = (u, t) => mix(0.52, 1.18, step(0.78, 0.66, t)) * (u * 2 - 1);
    const n = clay.count(16, 4) + 2;
    const m = clay.count(20, 5) + 2;
    clay.net({
      cols: n, rows: m, open: true, from: 0, to: 1, rough: 0.001, bind: (p, u, t) => cloth(p, wide(u, t)),
      at: (u, t) => {
        const [uu, tt] = [clamp((u * n - 1) / (n - 2)), clamp((t * m - 1) / (m - 2))];
        const isRim = u === 0 || u === 1 || t === 0 || t === 1;
        const p = apronAt(wide(uu, tt), long ? mix(tOf(low), tOf(chestY + 0.02), tt) : tt);
        const l = Math.hypot(p[0], p[2]) || 1;
        const out = isRim ? -0.004 : 0.012;
        return [p[0] + (p[0] / l) * out, p[1], p[2] + (p[2] / l) * out];
      },
      paint: (u, t) => [S.apron, (0.9 + 0.12 * t) * (Math.abs(u - 0.5) > 0.47 ? 0.92 : 1)],
    });
    if (isFine) {
      if (!long) clay.net({ cols: 30, rows: [0, 0.3, 0.7, 1], bind: cloth, at: (a, t) => { const p = coat(a, tOf(waistY + (t - 0.5) * 0.028 * k + 0.005), t === 0 || t === 1 ? 1 : 1.075); return [p[0], p[1], p[2] + 0.004]; }, paint: plain(S.apron, 0.82) });
      for (const side of [1, -1]) clay.tube([0.0, 0.35, 0.7, 1].map((t) => { const y = mix(shoulder - 0.09 * k, shoulder + 0.03 * k, t); const p = coat(side * mix(0.5, 1.7, t), tOf(y)); return [p[0] * 1.03, p[1] + 0.006, p[2] + 0.012 * (1 - t), 0.0085, 0.6]; }), { cols: 6, bind: cloth0(B.chest), paint: plain(S.apron, 0.85) });
    }
  }
  function cloth0(bone) {
    return () => [[bone, 1]];
  }

  // --- legs and feet
  const legR = 0.062 * girth * (1 + fat * 0.25);
  const bare = one.garment === "dress";
  for (const side of [1, -1]) {
    const [L, K, F] = side > 0 ? [B.legL, B.shinL, B.footL] : [B.legR, B.shinR, B.footR];
    const x = J.hx * side;
    const leg = (p) => {
      const low = step(knee + 0.05 * k, knee - 0.05 * k, p[1]);
      return [[L, 1 - low], [K, low]];
    };
    const wideLeg = bare ? 0.7 : 1;
    clay.tube([[x, hip - 0.01, 0, legR * 1.12], [x, mix(hip, knee, 0.5), 0.004, legR * 1.02 * wideLeg], [x, knee, 0.012, legR * 0.9 * wideLeg], [x, mix(knee, ankle, 0.5), -0.004, legR * 0.86 * wideLeg], [x, ankle + 0.01, -0.012, legR * (bare ? 0.6 : 0.88)]], { cols: 13, rows: clay.count(12, 5), bind: leg, paint: (a, t) => [S.legs, 0.72 + 0.28 * t - (t > 0.97 ? 0.3 : 0)], rough: 0.002 });
    // A boot: from the shaft over the instep to a round toe.
    const f = 0.95 * mix(1, k, 0.85);
    const boot = curve([[-0.062, 0.001, 0.034, 0.034], [-0.05, 0.036, 0.075, 0.04], [0.0, 0.043, 0.094, 0.041], [0.05, 0.045, 0.07, 0.043], [0.1, 0.05, 0.055, 0.047], [0.142, 0.038, 0.042, 0.036], [0.155, 0.0002, 0.002, 0.002]]);
    const b = [];
    clay.net({
      cols: clay.count(14, 6), rows: clay.count(13, 5), bind: () => [[F, 1]], rough: 0.001, flip: true,
      at: (a, t) => {
        boot(t, b);
        const [s, c] = [Math.sin(a), Math.cos(a)];
        const tip = t > 0.4 ? 0.008 * step(0.4, 1, t) : 0;
        return [x + s * b[1] * f * (c < 0 ? 1.04 : 0.95) + side * 0.012 * step(0.3, 1, t), (c > 0 ? b[2] * c ** 0.8 * f + 0.02 : 0.02 + c * 0.02) + tip, (b[0] + 0.004) * f];
      },
      paint: (a, t, p) => [S.shoe, p[1] < 0.016 ? 0.55 : 0.95 + 0.12 * bump(t, 0.85, 0.12)],
    });
    clay.tube([[x, ankle + 0.045 * k, -0.012, 0.045 * f], [x, ankle + 0.01, -0.01, 0.043 * f], [x, 0.03, -0.004, 0.036 * f]], { cols: 11, rows: isFine ? 3 : [0, 1], bind: () => [[F, 1]], paint: plain(S.shoe, 0.9) });
  }

  // --- arms and hands
  const rolled = one.sleeves === "rolled";
  const wideS = one.sleeves === "wide" ? 1 : one.garment === "cloak" ? 0.7 : 0;
  for (const side of [1, -1]) {
    const [A, E, H] = side > 0 ? [B.armL, B.foreL, B.handL] : [B.armR, B.foreR, B.handR];
    const [p, q, w] = [at[A], at[E], at[H]];
    const armR = 0.05 * girth * (1 + fat * 0.12) * (one.shawl || one.garment === "cloak" ? 0.86 : 1);
    const tm = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
    const bend = (v) => {
      const low = step(q[1] + 0.045 * k, q[1] - 0.045 * k, v[1]);
      return [[A, 1 - low], [E, low]];
    };
    const shoulderBall = [p[0] - side * 0.05 * k, p[1] + 0.014 * k, p[2]];
    const sleeve = [
      [...shoulderBall, 0.004], [p[0] - side * 0.026 * k, p[1] - 0.004 * k, p[2], armR * 0.86, 1.2], [...tm(p, q, 0.13), armR * 1.12, 1.16], [...tm(p, q, 0.55), armR * 1.04, 1.08], [...q, armR * 0.96],
      ...(rolled ? [[...tm(q, w, 0.1), armR * 1.08]] : [[...tm(q, w, 0.5), armR * mix(0.92, 1.1, wideS), mix(1, 1.25, wideS)], [...tm(q, w, 0.93), armR * mix(0.84, 1.25, wideS), mix(1, 1.6, wideS)]]),
    ];
    clay.tube(sleeve, { cols: 13, rows: clay.count(18, 6), bind: bend, rough: 0.002, paint: (a, t) => [S.coat, (0.86 + 0.16 * step(0, 0.4, t)) * (Math.sin(a) * side < -0.3 ? 0.82 : 1) * (rolled && t > 0.93 ? 1.12 : 1)] });
    const last = sleeve[sleeve.length - 1];
    if (isFine) {
      // The cuff, and the dark inside of the sleeve.
      const c0 = rolled ? tm(q, w, 0.02) : tm(q, w, 0.78);
      const slot = one.cuffs || one.piping || one.bands ? S.trim : S.coat;
      if (!wideS || one.bands) clay.tube([[...c0, last[3] * 0.985], [...tm(c0, last.slice(0, 3), 0.1), last[3] * 1.1], [...tm(c0, last.slice(0, 3), 0.95), last[3] * 1.1], [...tm(c0, last.slice(0, 3), 1.04), last[3] * 0.9]].map((p) => [...p, last[4] ?? 1]), { cols: 13, rows: [0, 0.33, 0.66, 1], bind: bend, paint: plain(rolled ? S.coat : slot, 1.05), rough: 0.0008 });
      clay.tube([[...last.slice(0, 3), last[3] * 0.98, last[4] ?? 1], [...tm(last.slice(0, 3), q, 0.06), last[3] * 0.8, last[4] ?? 1], [...tm(last.slice(0, 3), q, 0.2), 0.002]], { cols: 13, rows: 3, bind: bend, paint: plain(S.lining, 0.8), rough: 0, inside: true });
    }
    clay.tube([[...tm(q, w, rolled ? 0.02 : 0.6), 0.034 * girth * (rolled ? 1.05 : 1)], [...tm(q, w, 0.6), 0.032 * girth], [...w, 0.0235 * girth], [w[0], w[1] - 0.014, w[2] + 0.002, 0.024 * girth]], { cols: 10, rows: isFine ? 4 : [0, 1], bind: cloth0(E), paint: plain(S.skin, 0.96) });
    // The hand hangs a little curled, the thumb in front.
    const f = 1.0 * mix(1, k, 0.75);
    const inn = -side;
    const palm = [[w[0], w[1] + 0.012, w[2], 0.021 * f, 1.05], [w[0], w[1] - 0.024 * f, w[2] + 0.004, 0.0205 * f, 1.75], [w[0] + inn * 0.002, w[1] - 0.06 * f, w[2] + 0.008, 0.019 * f, 2.05], [w[0] + inn * 0.012 * f, w[1] - 0.094 * f, w[2] + 0.012, 0.0165 * f, 2.0], [w[0] + inn * 0.028 * f, w[1] - 0.122 * f, w[2] + 0.012, 0.0125 * f, 1.95], [w[0] + inn * 0.036 * f, w[1] - 0.132 * f, w[2] + 0.012, 0.003, 1.6]];
    clay.tube(palm, { cols: 14, rows: clay.count(12, 4), bind: cloth0(H), rough: 0.0008, paint: (a, t) => [S.skin, 1 - 0.1 * step(0.5, 1, t) * (0.5 + 0.5 * Math.cos(Math.cos(a) * 9)), 0.25 * step(0.6, 1, t)] });
    if (isFine) clay.tube([[w[0] + inn * 0.004, w[1] - 0.018 * f, w[2] + 0.02 * f, 0.012 * f], [w[0] + inn * 0.012 * f, w[1] - 0.045 * f, w[2] + 0.041 * f, 0.0125 * f], [w[0] + inn * 0.022 * f, w[1] - 0.072 * f, w[2] + 0.047 * f, 0.01 * f], [w[0] + inn * 0.026 * f, w[1] - 0.082 * f, w[2] + 0.046 * f, 0.002]], { cols: 8, rows: 7, bind: cloth0(H), paint: plain(S.skin, 0.98), rough: 0.0005 });
  }

  // --- the head
  const hc = [0, top + skull * 0.98, 0.012 * k];
  const hw = skull * 0.76;
  const hd = skull * 0.86;
  const onHead = cloth0(B.head);
  const isChild = one.child;
  const covered = ["scarf", "hood", "wrap"].includes(one.head);
  /** The head as a function: a around, y from -1 (chin) to 1 (crown), out is what lies over it. */
  const headAt = (a, y, out = 0, features = 1) => {
    const flat = Math.sqrt(Math.max(0, 1 - Math.abs(y) ** 2.25));
    const c = Math.cos(a);
    const s = Math.sin(a);
    const aa = Math.atan2(s, c);
    const jaw = mix(isChild ? 0.86 : 0.74, 1, step(-1, 0.05, y));
    let x = s * hw * flat * jaw;
    let z = c * hd * flat * (c > 0 ? mix(0.93, 1, step(-1, -0.2, y)) : mix(0.72, 1.06, step(-0.9, 0.2, y)));
    if (features && c > 0) {
      const nose = bump(aa, 0, 0.17) * (y < -0.16 ? step(-0.27, -0.16, y) : step(0.3, -0.16, y)) * skull * (isChild ? 0.13 : 0.235);
      const eyes = (bump(aa, 0.4, 0.2) + bump(aa, -0.4, 0.2)) * bump(y, 0.02, 0.12) * skull * 0.014;
      const brow = bump(aa, 0, 0.75) * bump(y, 0.27, 0.09) * skull * 0.045;
      const lip = bump(aa, 0, 0.3) * (bump(y, -0.43, 0.05) - 0.8 * bump(y, -0.5, 0.03) + bump(y, -0.56, 0.05)) * skull * 0.028;
      const chin = bump(aa, 0, 0.4) * bump(y, -0.8, 0.16) * skull * 0.07;
      const cheek = (bump(aa, 0.72, 0.3) + bump(aa, -0.72, 0.3)) * bump(y, -0.2, 0.2) * skull * 0.03;
      z += nose + brow + chin + lip - eyes + cheek * 0.6;
      x += Math.sign(s) * cheek;
    }
    const l = Math.hypot(x / hw, z / hd, y) || 1;
    return [hc[0] + x + (x / hw / l) * out, hc[1] + y * skull + (y / l) * out, hc[2] + z + (z / hd / l) * out];
  };
  const dense = (a) => a - 0.6 * Math.sin(a); // more lines in the face than behind
  const yRows = (n, power = 1) => Array.from({ length: n + 1 }, (_, i) => -Math.cos((0.02 + (i / n) * (1 - 0.03)) * Math.PI) * power);
  clay.net({
    cols: clay.count(48, 9), rows: isFine ? yRows(clay.count(44, 8)) : yRows(clay.count(18, 6)), rough: 0.0003, bind: onHead, at: (a, y) => headAt(dense(a), y),
    paint: (a0, y) => {
      const a = dense(a0);
      const aa = Math.atan2(Math.sin(a), Math.cos(a));
      const socket = (bump(aa, 0.4, 0.17) + bump(aa, -0.4, 0.17)) * bump(y, 0.075, 0.075);
      const mouth = isFine ? bump(aa, 0, 0.19) * bump(y, -0.5, 0.03) : 0;
      const cheek = (bump(aa, 0.62, 0.28) + bump(aa, -0.62, 0.28)) * bump(y, -0.2, 0.17);
      return [S.skin, 1 - socket * 0.2 - mouth * 0.4 - 0.22 * step(-0.6, -1, y), cheek * 0.62 + socket * 0.3 + 0.1 + bump(aa, 0, 0.16) * bump(y, -0.14, 0.1) * 0.5 + mouth * 0.7];
    },
  });
  if (isFine) for (const side of [1, -1]) {
    clay.tube([[0.25, 0.035, 0.3], [0.33, 0.0, 1], [0.44, -0.012, 1.1], [0.55, 0.012, 1], [0.62, 0.04, 0.3]].map(([a, y, w]) => [...headAt(side * a, y, 0.0003), 0.0021 * w * skull / 0.13]), { cols: 6, rows: 10, bind: onHead, paint: plain(S.skin, 0.2), rough: 0 });
    const thick = one.moustache || one.beard ? 1.7 : 1;
    if (!one.glasses || thick > 1) clay.tube([[0.2, 0.235, 0.35], [0.34, 0.275, 1], [0.52, 0.28, 0.9], [0.68, 0.225, 0.25]].map(([a, y, w]) => [...headAt(side * a, y, 0.0005), 0.0031 * thick * w * skull / 0.13, 1.2]), { cols: 6, rows: 9, bind: onHead, paint: plain(covered ? S.lining : S.hair, 0.9), rough: 0 });
  }
  clay.tube([[0, top + skull * 0.5, -0.004, 0.047 * girth], [0, shoulder + 0.02, -0.01, 0.05 * girth], [0, shoulder - 0.03, -0.012, 0.062 * girth]], { cols: 14, rows: isFine ? 4 : [0, 1], bind: (p) => [[B.neck, 0.6], [p[1] > shoulder + 0.05 ? B.head : B.chest, 0.4]], paint: (a, t) => [S.skin, 0.72 + 0.1 * t] });
  if (isFine && !["scarf", "hood"].includes(one.head) && !["bob", "long"].includes(one.hair)) {
    for (const side of [1, -1]) {
      const e = headAt(side * 1.62, 0.0, 0.004);
      clay.ball(e, [skull * 0.07, skull * 0.2, skull * 0.13], { cols: 9, rows: 7, turn: [0.12, side * -0.35, side * 0.12], bind: onHead, paint: (a, t) => [S.skin, 0.9, 0.5], rough: 0.0004 });
      if (one.earrings) clay.ball([e[0] + side * 0.006, e[1] - skull * 0.33, e[2] + 0.002], [0.011, 0.017, 0.007], { cols: 8, rows: 6, bind: onHead, paint: plain(S.trim, 1.15), rough: 0 });
    }
  }
  /** A shell over the head that sinks into it where mask is 0: hair, a cloth, a beard. The change is the hairline. */
  const shell = (mask, thick, slot, { rows = 36, cols = 56, paint, bind = onHead, low = -1, move, rough = 0.0018 } = {}) => {
    const n = clay.count(rows, 8);
    const part = (a) => (isFine ? a - 0.42 * Math.sin(a) : a);
    clay.net({
      cols: clay.count(cols, 9), rows: yRows(n).map((y) => Math.max(low, y)), rough: rough * (isFine ? 1 : 0.5), bind,
      at: (a, y) => {
        a = part(a);
        const aa = Math.atan2(Math.sin(a), Math.cos(a));
        const m = mask(aa, y);
        const p = headAt(a, y, mix(-0.018, typeof thick === "function" ? thick(aa, y) : thick, m), 0);
        return move ? move(p, aa, y) : p;
      },
      paint: paint ? (a, y) => { a = part(a); return paint(Math.atan2(Math.sin(a), Math.cos(a)), y); } : (a, y) => [slot, 0.86 + 0.16 * step(-0.2, 0.9, y) + 0.06 * Math.sin(a * 13)],
    });
  };
  const comb = (a, y) => { const x = Math.sin(a) * Math.sqrt(Math.max(0, 1 - y * y)); return Math.abs(x) < 0.035 ? -1.6 : Math.sin(Math.abs(x) * 34 + y * 2); };
  const strand = (a, n = 11) => 0.0026 * Math.sin(a * n + 1.3 * Math.sin(a * 3)) * (isFine ? 1 : 0);
  if (one.hair !== "none" || one.head === "none") {
    const kind = one.hair === "none" ? "short" : one.hair;
    const under = ["cap", "flat", "beanie", "hat", "toque"].includes(one.head) ? 0.55 : 1;
    if (kind === "short") {
      // A line over the forehead, down before the ear, round behind it into the neck. Swept to one side.
      shell((a, y) => { const b = Math.abs(a); const line = b < 0.95 ? 0.44 + 0.1 * Math.sin(a * 1.5 + 0.6) : b < 1.42 ? mix(0.42, -0.16, step(0.95, 1.3, b)) : b < 1.85 ? 0.2 : mix(0.0, -0.62, step(1.85, 2.3, b)); return step(line - 0.05, line + 0.09, y); },
        (a, y) => skull * under * (0.11 + 0.12 * step(0.2, 0.8, y) + 0.1 * bump(a, 0.45, 0.9) * bump(y, 0.66, 0.26)) + (isFine ? 0.0042 * Math.sin(a * 7 + y * 6) * step(0.98, 0.7, y) * step(0.1, 0.5, y + Math.abs(a) * 0.3) : 0), S.hair, {
          rows: 42, move: (p, a, y) => [p[0] + 0.01 * step(0.3, 1, y), p[1], p[2]], paint: (a, y) => [S.hair, 0.88 + 0.1 * step(0, 0.9, y) + 0.12 * Math.sin(a * 7 + y * 6) * step(0.98, 0.7, y)],
        });
    }
    if (kind === "bob" || kind === "long") {
      const low = kind === "bob" ? -0.72 : -1;
      shell((a, y) => { const b = Math.abs(a); const line = b < 0.78 ? 0.36 : mix(0.36, -1.2, step(0.78, 0.98, b)); return step(line - 0.03, line + 0.07, y); },
        (a, y) => skull * (under * 0.12 + 0.1 * step(0.5, -0.5, y) + 0.05) + strand(a, 14), S.hair, {
          rows: 40, low,
          move: (p, a, y) => {
            const side = step(0.55, 0.95, Math.abs(a));
            const fall = step(0, -1, y) * side;
            const drop = kind === "bob" ? 0.02 : 0.85;
            const flat = Math.sqrt(Math.max(0.02, 1 - Math.min(0, y) ** 2));
            const wide = mix(1, clamp(0.95 / flat, 1, kind === "bob" ? 2.4 : 2.1), fall);
            return [p[0] * wide, p[1] - fall * skull * drop, (p[2] - hc[2]) * wide + hc[2] - fall * (kind === "bob" ? 0 : 0.012)];
          },
          paint: (a, y) => [S.hair, 0.9 + 0.3 * bump(y, 0.42, 0.13) + 0.08 * Math.sin(a * 14) - (y < -0.93 ? 0.4 : 0)],
        });
    }
    if (kind === "bun") {
      shell((a, y) => { const b = Math.abs(a); const line = b < 1.25 ? mix(0.5, 0.2, step(0, 1.2, b)) : mix(0.1, -0.5, step(1.25, 2.2, b)); return step(line - 0.05, line + 0.1, y); }, (a, y) => skull * (0.1 + 0.05 * bump(y, 0.55, 0.3)) * under + (isFine ? 0.003 * comb(a, y) : 0), S.hair, { rows: 44, rough: 0.0008, paint: (a, y) => [S.hair, 0.9 + 0.09 * comb(a, y)] });
      clay.ball([0, hc[1] + skull * 0.62, hc[2] - hd * 1.12], [skull * 0.42, skull * 0.38, skull * 0.36], { cols: 14, rows: 9, turn: [0.5, 0, 0], bind: onHead, paint: (a, t) => [S.hair, 0.9 + 0.12 * Math.sin(a * 3 + t * 9)] });
      if (isFine) clay.tube([[-0.05 * k, hc[1] + skull * 0.8, hc[2] - hd * 1.2, 0.002], [-0.045 * k, hc[1] + skull * 0.78, hc[2] - hd * 1.2, 0.004], [0.06 * k, hc[1] + skull * 0.45, hc[2] - hd * 1.12, 0.0035], [0.066 * k, hc[1] + skull * 0.43, hc[2] - hd * 1.12, 0.002]], { cols: 6, rows: 5, bind: onHead, paint: plain(S.trim, 1), rough: 0 });
    }
    if (kind === "curls") shell((a, y) => { const b = Math.abs(a); const line = b < 0.9 ? 0.42 : mix(0.42, -0.55, step(0.9, 1.3, b)); return step(line - 0.06, line + 0.12, y); }, (a, y) => skull * (under < 1 ? 0.03 + 0.3 * step(0.3, 0.05, y) : 1) * (0.42 + 0.05 * Math.sin(a * 7 + y * 5) + 0.05 * Math.sin(y * 13 - a * 4)), S.hair, { rough: 0.006 });
  }
  if (one.beard) {
    const l = one.beard;
    shell((a, y) => { const b = Math.abs(a); const up = b < 0.36 ? -0.4 + 0.1 * step(0, 0.36, b) : mix(-0.3, 0.18, step(0.36, 1.3, b)); const mouth = bump(a, 0, 0.17) * bump(y, -0.5, 0.045); return step(up + 0.06, up - 0.08, y) * step(1.62, 1.42, b) * (1 - mouth * 0.9); },
      (a, y) => skull * (0.1 + 0.3 * l * bump(y, -0.75, 0.4)) + strand(a, 17), S.hair, {
        rows: 40, move: (p, a, y) => { const f = step(-0.4, -1, y) * step(1.4, 0.5, Math.abs(a)); return [p[0] * (1 + 0.1 * f), p[1] - f * skull * 0.5 * l, p[2] + f * skull * 0.1]; }, paint: (a, y) => [S.hair, 0.94 + 0.09 * Math.sin(a * 17 + y * 4)],
      });
  }
  if (one.moustache || one.beard) for (const side of [1, -1]) {
    const s = one.moustache ? 1.15 : 1;
    clay.tube([[0.02, -0.335, 0.03, 0.035], [0.2, -0.36, 0.07, 0.085], [0.42, -0.42, 0.055, 0.06], [0.6 * s, -0.42 + (one.moustache ? 0.03 : -0.05), 0.04, 0.012]].map(([a, y, out, rr]) => [...headAt(a * side, y, out * skull), rr * skull * s]), { cols: 8, rows: clay.count(8, 3), bind: onHead, paint: plain(S.hair, one.beard ? 1.04 : 1), rough: 0.0008 });
  }
  if (one.roll && isFine) {
    // The carpenter's pencil behind the ear.
    const [a, b] = [headAt(1.45, 0.2, 0.008), headAt(2.0, 0.24, 0.02)].map(([x, y, z]) => [-x, y, z]);
    const [d, e] = [a.map((v, i) => v + (a[i] - b[i]) * 0.62), a.map((v, i) => v + (a[i] - b[i]) * 0.84)];
    clay.tube([[...b, 0.0045], [...a, 0.0045], [...d, 0.0045]], { cols: 6, rows: 3, bind: onHead, paint: plain(S.trim, 2.1), rough: 0 });
    clay.tube([[...d, 0.0045], [...e, 0.0008]], { cols: 6, rows: 2, bind: onHead, paint: (q, t) => [t > 0.9 ? S.lining : S.paper, 1], rough: 0 });
  }
  if (one.glasses) for (const side of [1, -1]) {
    if (!isFine) break;
    const c = headAt(side * 0.42, 0.06, 0.018);
    const [rr, turn] = [skull * 0.235, side * 0.24];
    clay.tube(Array.from({ length: 13 }, (_, i) => { const f = (i / 12) * TAU; const x = Math.cos(f) * rr; return [c[0] + x * Math.cos(turn), c[1] + Math.sin(f) * rr * 0.96, c[2] - x * Math.sin(turn) + 0.004, 0.0034]; }), { cols: 6, rows: 26, bind: onHead, paint: plain(S.metal), rough: 0 });
    const outer = [c[0] + side * rr * Math.cos(turn), c[1] + 0.008, c[2] - rr * Math.abs(Math.sin(turn))];
    clay.tube([[...outer, 0.003], [side * (hw + 0.008), hc[1] + 0.012, hc[2] + 0.02, 0.003], [side * (hw + 0.004), hc[1] + 0.005, hc[2] - 0.03, 0.002]], { cols: 5, rows: 4, bind: onHead, paint: plain(S.metal), rough: 0 });
    if (side > 0) clay.tube([[-0.016, c[1] + 0.006, c[2] + 0.004, 0.003], [0, c[1] + 0.012, c[2] + 0.01, 0.003], [0.016, c[1] + 0.006, c[2] + 0.004, 0.003]], { cols: 5, rows: 4, bind: onHead, paint: plain(S.metal), rough: 0 });
  }

  // --- what is on the head
  const tilt = (p, x, z) => { const [dy, dz] = [p[1] - hc[1], p[2] - hc[2]]; return [p[0] + z * dy, p[1] - x * dz - z * p[0], p[2] + x * dy]; };
  const lathe = (profile, { cols = 30, slot, bind = onHead, turn = [0, 0], squash = [1, 1], paint, wave = () => 0, rows }) => {
    const line = curve(profile.map(([y, rad, z = 0]) => [y, rad, z]));
    const q = [];
    clay.net({ cols: clay.count(cols, 7), rows: rows ?? clay.count(profile.length * 3.2, profile.length), bind, rough: 0.0014, at: (a, t) => { line(t, q); const w = 1 + wave(a, t); return tilt([Math.sin(a) * q[1] * skull * squash[0] * w, hc[1] + q[0] * skull, hc[2] + Math.cos(a) * q[1] * skull * squash[1] * w + q[2] * skull], ...turn); }, paint: paint ?? ((a, t) => [slot, 0.86 + 0.2 * t]) });
  };
  if (one.head === "flat") {
    lathe([[0.34, 0.86], [0.46, 1.0, 0.02], [0.72, 1.07, 0.05], [0.98, 0.86, 0.04], [1.08, 0.4, 0], [1.09, 0.02, 0]], { slot: S.accent, squash: [0.96, 1.14], turn: [-0.04, 0.04], paint: (a, t) => [S.accent, 0.78 + 0.26 * t + 0.05 * Math.sin(a * 8)] });
    const n = clay.count(14, 5);
    for (const under of [0, 1]) clay.net({ cols: n, rows: clay.count(4, 2), open: true, from: -0.95, to: 0.95, flip: !under, rough: 0.0006, bind: onHead, at: (a, t) => [Math.sin(a) * skull * 0.95, hc[1] + skull * (0.52 - t * 0.16 - under * 0.05), hc[2] + Math.cos(a) * skull * (1.0 + t * 0.4 * Math.cos(a))], paint: plain(S.accent, under ? 0.45 : 0.9) });
  }
  if (one.head === "cap") {
    lathe([[0.34, 0.84], [0.41, 0.91], [0.66, 0.95], [0.7, 0.97]], { slot: S.trim, squash: [0.97, 1.12], turn: [-0.12, 0], rows: 4, paint: (a, t) => [S.trim, 0.95] });
    lathe([[0.64, 0.93], [0.75, 1.05], [0.98, 1.25], [1.09, 1.19], [1.17, 0.7], [1.18, 0.02]], { slot: S.accent, squash: [0.97, 1.08], turn: [-0.12, 0.03], paint: (a, t) => [S.accent, 0.72 + 0.4 * t] });
    // The peak.
    const n = clay.count(16, 6);
    for (const under of detail > 0.15 ? [0, 1] : [0]) clay.net({ cols: n, rows: clay.count(5, 2), open: true, from: -1.05, to: 1.05, flip: !under, rough: 0.0006, bind: onHead, at: (a, t) => { const reach = 0.92 + t * 0.52 * Math.cos(a * 0.9) ** 0.7; return tilt([Math.sin(a) * skull * 0.95 * (0.92 + t * 0.1), hc[1] + skull * (0.42 - t * 0.17 - (1 - Math.cos(a)) * 0.05 - under * 0.035), hc[2] + Math.cos(a) * skull * reach * 1.1], -0.12, 0); }, paint: plain(S.lining, under ? 0.6 : 1.5) });
    if (isFine) clay.ball(tilt([0, hc[1] + skull * 0.86, hc[2] + skull * 1.2], -0.12, 0), [skull * 0.13, skull * 0.13, skull * 0.05], { cols: 10, rows: 6, bind: onHead, paint: plain(S.metal, 1.1), rough: 0 });
  }
  if (one.head === "toque") {
    lathe([[0.3, 0.82], [0.36, 0.93], [0.74, 0.96], [0.8, 0.9]], { slot: S.accent, squash: [0.95, 1.12], turn: [-0.14, 0.05], paint: (a, t) => [S.accent, 0.92] });
    lathe([[0.74, 0.9], [0.86, 1.12], [1.12, 1.34], [1.42, 1.22], [1.6, 0.72], [1.62, 0.02]], { slot: S.accent, squash: [0.97, 1.06], turn: [-0.2, 0.12], wave: (a, t) => 0.05 * Math.sin(a * 9) * bump(t, 0.35, 0.35), paint: (a, t) => [S.accent, 0.78 + 0.26 * t + 0.07 * Math.sin(a * 9)] });
  }
  if (one.head === "beanie") {
    lathe([[0.18, 0.84], [0.22, 0.98], [0.5, 1.0], [0.55, 0.92]], { slot: S.accent, squash: [0.92, 1.06], turn: [-0.1, 0], wave: (a) => 0.012 * Math.sin(a * 24), paint: (a) => [S.accent, 0.85 + 0.1 * Math.sin(a * 24)] });
    lathe([[0.5, 0.94], [0.8, 0.9], [1.14, 0.62], [1.3, 0.2], [1.32, 0.02]], { slot: S.accent, squash: [0.92, 1.06], turn: [-0.1, 0], wave: (a) => 0.012 * Math.sin(a * 16) });
    clay.ball([0, hc[1] + skull * 1.36, hc[2] - 0.016], [skull * 0.22, skull * 0.2, skull * 0.22], { cols: 9, rows: 6, bind: onHead, paint: plain(S.trim), rough: 0.004 });
  }
  if (one.head === "hat") {
    const wave = (a, t) => (t < 0.4 ? 0.03 * Math.sin(a * 2 + 1) : 0);
    lathe([[0.36, 0.86], [0.3, 1.1], [0.27, 1.55], [0.31, 1.56], [0.4, 1.1], [0.5, 0.9], [0.62, 0.88], [1.05, 0.8], [1.18, 0.6], [1.12, 0.02]], { slot: S.accent, squash: [0.95, 1.08], turn: [-0.14, 0.05], wave, paint: (a, t) => (t > 0.5 && t < 0.66 ? [S.trim, 0.9] : [S.accent, t < 0.2 ? 0.55 : 0.95]) });
  }
  if (one.head === "scarf" || one.head === "hood") {
    const isHood = one.head === "hood";
    const slot = isHood ? S.coat : S.accent;
    // The net of the cloth starts at the edge around the face and goes over the head to the back.
    const thick = skull * (isHood ? 0.22 : 0.13);
    clay.net({
      cols: clay.count(60, 10), rows: clay.count(30, 6), rough: 0.0014 * (isFine ? 1 : 0.4), bind: onHead,
      at: (f, t) => {
        const c = Math.cos(f);
        const edge = (c > 0 ? mix(0.86, isHood ? 0.8 : 0.62, c * c) : mix(0.86, 1.2, c * c)) + 0.02 * Math.sin(f * 2 + 1);
        // The first steps go out of the head and round the edge.
        const u = clamp((t - 0.12) / 0.88);
        const o = edge + (Math.PI - 0.02 - edge) * u ** 1.15 - 0.07 * Math.sin(clamp(t / 0.12) * Math.PI) * (t < 0.12 ? 1 : 0);
        const out = mix(-0.012, thick, Math.sin(clamp(t / 0.12) * Math.PI * 0.5)) + skull * 0.035 * bump(t, 0.13, 0.05) + (isHood ? 0 : skull * 0.13 * bump(u, 0.75, 0.3) * Math.max(0, c + 0.3)) + (isFine ? 0.003 * Math.sin(u * 17 + Math.sin(f * 2 + 0.6) * 2.2) * step(0.02, 0.2, u) * step(1, 0.7, u) : 0);
        const [dx, dy, dz] = [Math.sin(f) * Math.sin(o), c * Math.sin(o), Math.cos(o)];
        const jaw = mix(0.84, 1, step(-1, 0.1, dy));
        const p = [dx * hw * jaw, dy * skull, dz * hd * (dz < 0 ? 1.04 : 1)].map((v, i) => hc[i] + v + [dx, dy, dz][i] * out);
        if (!isHood) return p;
        // The tip of the hood falls back.
        const tip = step(0.45, 1, dy);
        return [p[0] * (1 - 0.22 * tip), p[1] + skull * 0.2 * tip, p[2] - skull * 0.3 * tip - 0.008];
      },
      paint: (f, t) => { const u = clamp((t - 0.12) / 0.88); return [slot, t < 0.07 ? 0.55 : 0.98 - 0.14 * bump(t, 0.22, 0.05) + 0.07 * Math.sin(u * 17 + Math.sin(f * 2 + 0.6) * 2.2) * step(0.02, 0.2, u)]; },
    });
    const drape = curve([[top + skull * 0.62, hw * 1.02, hd * 0.72, hd * 1.0], [top + skull * 0.2, hw * 0.98, hd * 0.82, hd * 0.98], [shoulder + 0.045 * k, hw * 1.06, hd * 0.98, hd * 1.02], [shoulder - 0.0 * k, sw * 0.95, hd * 1.16, hd * 1.18], [shoulder - 0.075 * k, sw * 1.12, hd * (1.34 + fat * 0.2), hd * 1.32], [shoulder - 0.09 * k, sw * 1.08, hd * (1.26 + fat * 0.2), hd * 1.24]]);
    const q = [];
    clay.net({
      cols: clay.count(40, 9), rows: clay.count(18, 6), flip: true, rough: 0.002,
      at: (a, t) => {
        drape(t, q);
        const [s, c] = [Math.sin(a), Math.cos(a)];
        const f = step(0.25, 0.8, t);
        const w = 1 + f * 0.045 * Math.sin(a * 6 + 1 + t * 3) + (isHood ? 0 : 0.03 * Math.sin(t * 24 + a * 1.5) * bump(t, 0.4, 0.25));
        const low = f * (0.07 * k * Math.max(0, c) ** 3 + 0.03 * k * Math.max(0, -c) ** 3) * (isHood ? 0.3 : 1);
        return [s * q[1] * w, q[0] - low, c * (c > 0 ? q[2] : q[3]) * w - 0.004 + (isHood ? 0 : 0)];
      },
      bind: (p) => { const u = step(shoulder + 0.0 * k, top + skull * 0.45, p[1]); return [[B.head, u], [B.neck, (1 - u) * 0.35], [B.chest, (1 - u) * 0.65]]; },
      paint: (a, t) => [slot, 0.78 + 0.22 * step(0.1, 0.6, t) + 0.07 * Math.sin(a * 6 + 1 + t * 3)],
    });
  }
  if (one.head === "wrap") {
    shell((a, y) => { const b = Math.abs(a); const line = b < 1.3 ? mix(0.42, 0.24, step(0, 1.3, b)) : mix(0.24, -0.42, step(1.3, 2.3, b)); return step(line - 0.03, line + 0.06, y); }, skull * 0.13, S.accent);
    // One long cloth, wound in a spiral, leaning back.
    const wound = curve([[0.2, 0.9, 0.02], [0.28, 1.05, 0], [0.5, 1.14, -0.04], [0.85, 1.1, -0.16], [1.2, 1.13, -0.34], [1.55, 1.12, -0.52], [1.82, 0.92, -0.66], [1.95, 0.55, -0.72], [1.9, 0.02, -0.7]]);
    const spiral = (a, t) => a * 2 + t * 13;
    const q = [];
    clay.net({
      cols: clay.count(64, 9), rows: clay.count(54, 8), rough: 0.0012, bind: onHead,
      at: (a, t) => {
        wound(t, q);
        const s = spiral(a, t);
        // Each turn lies over the one below: a slow swell and a sharp edge.
        const f = ((s / TAU) % 1 + 1) % 1;
        const w = 1 + step(0, 0.12, t) * step(1, 0.88, t) * (0.12 * f ** 1.6 * step(1, 0.9, f) - 0.03 + 0.012 * Math.sin(a * 9 + t * 20));
        return [Math.sin(a) * q[1] * w * skull * 0.94, hc[1] + skull * (q[0] + 0.13 * Math.max(0, Math.cos(a)) * step(0.4, 0, t) - 0.12 * Math.max(0, -Math.cos(a)) * step(0.4, 0, t)), hc[2] + skull * (q[2] + Math.cos(a) * q[1] * w * 1.03)];
      },
      paint: (a, t) => { const f = ((spiral(a, t) / TAU) % 1 + 1) % 1; return isFine && ((f > 0.62 && f < 0.7) || (f > 0.76 && f < 0.8)) ? [S.coat, 0.95] : [S.accent, 0.72 + 0.34 * step(0, 0.5, f)]; },
    });
    if (isFine) for (const side of [1, -1]) clay.tube([[0.0, 0.62, 1.08, 0.1], [0.22, 0.86, 1.2, 0.19], [0.5, 1.05, 1.02, 0.12], [0.62, 1.08, 0.9, 0.01]].map(([x, y, z, rr]) => [x * side * skull, hc[1] + y * skull, hc[2] + z * skull * 0.92, rr * skull, 0.7]), { cols: 9, rows: 9, bind: onHead, paint: plain(S.trim, 1.02) });
  }

  // --- what is around the neck and the shoulders
  if (one.collar && isFine && one.head !== "scarf") {
    clay.net({ cols: 34, rows: 7, open: true, from: 0.3, to: TAU - 0.3, rough: 0.0008, bind: (p) => [[B.chest, 0.7], [B.neck, 0.3]], at: (a, t) => { const e = Math.min(a, TAU - a); const point = bump(e, 0.42, 0.28); const u = Math.sin(t * Math.PI * 0.5); const up = Math.sin(t * Math.PI) * 0.034 * k; return [Math.sin(a) * (0.06 + u * 0.044) * girth * 1.02, shoulder + 0.026 * k + up - t * t * (0.032 + 0.045 * point) * k, Math.cos(a) * (0.056 + u * (0.032 + 0.036 * point)) * girth + 0.004]; }, paint: (a, t) => [one.piping ? S.trim : S.coat, 0.85 + 0.22 * t] });
  }
  if (one.scarf) {
    const kn = clay.count(12, 5);
    const twist = (p, tight, y, big, phase) => clay.net({ cols: clay.count(36, 8), rows: kn, rough: 0.0025, bind: (q) => [[B.neck, 0.45], [B.chest, 0.4], [B.head, 0.15]], at: (a, t) => { const f = t * TAU; const thick = big * (1 + 0.1 * Math.sin(a * 5 + phase) + 0.08 * Math.sin(f * 3 + a * 4)); return [Math.sin(a) * (tight + Math.cos(f) * thick) * 1.05, y + Math.sin(f) * thick * 1.15 + 0.012 * k * Math.sin(a * 2 + phase) - 0.012 * k * Math.cos(a), Math.cos(a) * (tight + Math.cos(f) * thick) * 1.02 - 0.004]; }, paint: (a, t) => [S.accent, 0.84 + 0.14 * Math.cos(t * TAU) + 0.08 * Math.sin(a * 5 + phase + t * 12)] });
    twist(0, 0.084 * k, shoulder + 0.02 * k, 0.04 * k, 0);
    twist(1, 0.074 * k, shoulder + 0.07 * k, 0.034 * k, 2.2);
    const [x, y, z] = at[B.tail];
    const length = 0.4 * k;
    const flat = 0.42;
    clay.tube([[x - 0.01, y + 0.02, z - 0.02, 0.012 * k, flat], [x, y - 0.01, z + 0.004, 0.036 * k, 0.62], [x + 0.006, y - length * 0.4, z + 0.03 * k, 0.046 * k, flat], [x + 0.01, y - length * 0.8, z + 0.028 * k, 0.05 * k, flat * 0.8], [x + 0.01, y - length * 0.99, z + 0.026 * k, 0.05 * k, flat * 0.7], [x + 0.01, y - length, z + 0.026 * k, 0.004 * k, flat]], { cols: 12, rows: clay.count(16, 6), bind: (p) => { const u = step(y - 0.12 * k, y - 0.24 * k, p[1]); return [[B.tail, 1 - u], [B.tail2, u]]; }, shape: (a, t) => 1 + 0.07 * Math.sin(a * 4 + t * 3), paint: (a, t) => (isFine && ((t > 0.74 && t < 0.79) || (t > 0.84 && t < 0.89)) ? [S.paper, 0.98] : [S.accent, 0.86 + 0.14 * t]) });
  }
  if (one.shawl) {
    const q = [];
    const over = curve([[shoulder + 0.075 * k, 0.066, 0.06, 0.075], [shoulder + 0.03 * k, 0.1, 0.086, 0.1], [shoulder + 0.012 * k, 0.196, 0.112, 0.138], [shoulder - 0.05 * k, 0.25, 0.142, 0.168], [mix(shoulder, hip, 0.4), 0.262, 0.162, 0.185], [mix(shoulder, hip, 0.64), 0.272, 0.172, 0.19], [mix(shoulder, hip, 0.655), 0.262, 0.165, 0.18]].map(([y, ...rest]) => [y, ...rest.map((v) => v * girth)]));
    clay.net({
      cols: clay.count(48, 10), rows: clay.count(24, 7), flip: true, rough: 0.0025,
      at: (a, t) => {
        over(t, q);
        const [s, c] = [Math.sin(a), Math.cos(a)];
        const d = step(0.3, 1, t);
        // A point behind, and the two ends cross in front.
        const down = d * (0.24 * k * Math.max(0, -c) ** 5 + 0.13 * k * bump(Math.atan2(s, c), 0.16, 0.34) - 0.05 * k * Math.abs(s));
        const w = 1 + d * 0.04 * Math.sin(a * 8 + t * 2) + 0.03 * bump(Math.atan2(s, c) + t * 0.3, 0.2, 0.2);
        return [s * q[1] * w, q[0] - down, c * (c > 0 ? q[2] : q[3]) * w - 0.012 - bent * 0.02 * (1 - d * 0.6)];
      },
      bind: (p, a) => { const u = step(mix(hip, shoulder, 0.3), mix(hip, shoulder, 0.66), p[1]); const side = step(0.35, 0.8, Math.abs(Math.sin(a))) * step(shoulder + 0.03, shoulder - 0.07, p[1]) * 0.9; return [[B.chest, u * (1 - side)], [B.spine, (1 - u) * (1 - side)], [s0(a) ? B.armL : B.armR, side]]; },
      paint: (a, t) => { const e = isFine && ((t > 0.72 && t < 0.77) || (t > 0.81 && t < 0.9)); const dots = Math.sin(a * 24) > 0; return e && (t < 0.8 || dots) ? [S.trim, 0.97] : [S.accent, 0.8 + 0.2 * step(0, 0.5, t) + 0.05 * Math.sin(a * 8 + t * 2)]; },
    });
    if (isFine) for (let i = 0; i < 44; i++) {
      const a = (i / 44) * TAU;
      const c = Math.cos(a);
      over(0.97, q);
      const down = 0.24 * k * Math.max(0, -c) ** 5 + 0.13 * k * bump(Math.atan2(Math.sin(a), c), 0.16, 0.34) - 0.05 * k * Math.abs(Math.sin(a));
      const p = [Math.sin(a) * q[1] * 0.985, q[0] - down, c * (c > 0 ? q[2] : q[3]) * 0.985 - 0.014];
      const side = step(0.35, 0.8, Math.abs(Math.sin(a))) * 0.9;
      clay.tube([[...p, 0.0055], [p[0] * 1.01, p[1] - 0.022 * k, p[2] * 1.01, 0.005], [p[0] * 1.015, p[1] - 0.045 * k, p[2] * 1.015, 0.002]], { cols: 4, rows: 2, rough: 0, bind: () => [[B.spine, 1 - side], [s0(a) ? B.armL : B.armR, side]], paint: plain(S.accent, 0.75) });
    }
  }
  if (one.garment === "cloak") {
    const q = [];
    const over = curve([[shoulder + 0.05 * k, 0.07, 0.066, 0.08], [shoulder - 0.01 * k, 0.15, 0.1, 0.12], [shoulder - 0.08 * k, 0.225, 0.13, 0.16], [waistY, 0.255, 0.165, 0.19], [mix(hip, waistY, 0.1), 0.275, 0.185, 0.215], [mix(hip, waistY, 0.07), 0.262, 0.175, 0.2]].map(([y, ...rest]) => [y, ...rest.map((v) => v * girth)]));
    clay.net({ cols: clay.count(40, 9), rows: clay.count(16, 6), flip: true, rough: 0.002, at: (a, t) => { over(t, q); const w = 1 + 0.05 * step(0.3, 1, t) * Math.sin(a * 7 + 1); return [Math.sin(a) * q[1] * w, q[0], Math.cos(a) * (Math.cos(a) > 0 ? q[2] : q[3]) * w - 0.008]; }, bind: (p, a) => { const u = step(mix(hip, shoulder, 0.3), mix(hip, shoulder, 0.7), p[1]); const side = Math.sin(a) ** 2 * step(shoulder, shoulder - 0.12, p[1]) * 0.45; return [[B.chest, u * (1 - side)], [B.spine, (1 - u) * (1 - side)], [s0(a) ? B.armL : B.armR, side]]; }, paint: (a, t) => [S.coat, 1.06 - 0.12 * t + 0.05 * Math.sin(a * 7 + 1)] });
  }

  // --- what they carry
  if (one.satchel) {
    const x = (0.19 + one.flare * 0.5) * girth;
    const y = hip - 0.03 * k;
    const bag = (p) => [[B.pelvis, 0.75], [B.skirtL, 0.25]];
    const box = (cx, cy, cz, w, h, d, slot, shade, e = 0.35) => clay.net({ cols: clay.count(20, 8), rows: clay.count(8, 4), rough: 0.001, bind: bag, at: (a, t) => { const f = t * Math.PI; const [s, c] = [Math.sin(a), Math.cos(a)]; const v = Math.sin(f) ** e; const pw = (q) => Math.sign(q) * Math.abs(q) ** 0.4; return [cx + pw(s) * w * v, cy - pw(Math.cos(f)) * h, cz + pw(c) * d * v]; }, paint: plain(slot, shade) });
    box(x + 0.02 * k, y - 0.03 * k, 0.01, 0.036 * k, 0.09 * k, 0.12 * k, S.wood, 0.88);
    box(x + 0.032 * k, y + 0.012 * k, 0.01, 0.034 * k, 0.052 * k, 0.127 * k, S.wood, 1.08);
    if (isFine) clay.ball([x + 0.068 * k, y - 0.03 * k, 0.01], [0.006, 0.014, 0.011], { cols: 8, rows: 5, bind: bag, paint: plain(S.trim, 2.2), rough: 0 });
    // The strap runs from the bag over the other shoulder, in front and behind.
    for (const [a0, a1, face] of [[1.25, -0.75, 1], [1.9, 3.85, -1]]) {
      const points = Array.from({ length: 9 }, (_, i) => { const t = i / 8; const yy = mix(y + 0.05 * k, shoulder + 0.012 * k, t); const p = coat(mix(a0, a1, t), tOf(yy), 1.05); return [p[0] + (t < 0.15 ? 0.012 : 0), p[1] + 0.008 * t, p[2] + face * 0.004, 0.0125 * k, 0.35]; });
      clay.tube(points, { cols: 6, rows: clay.count(20, 8), rough: 0, bind: (p) => cloth(p, 0).filter(([b]) => ![B.neck, B.skirtF, B.skirtF2].includes(b)).concat([[B.chest, 0.01]]), paint: plain(S.wood, 0.8) });
    }
  }
  if (one.roll) {
    // Eleven years under the arm: the drawing of a bridge.
    const x = sw + 0.022 * k;
    const y = shoulder - 0.155 * k;
    const spin = (z) => [x + 0.02 * z, y + z * 0.1, z - 0.02];
    const bind = () => [[B.chest, 1]];
    clay.tube([[...spin(-0.27), 0.03 * k], [...spin(-0.26), 0.034 * k], [...spin(0.0), 0.0335 * k], [...spin(0.33), 0.034 * k], [...spin(0.34), 0.031 * k]], { cols: 18, rows: clay.count(10, 4), bind, rough: 0.0008, paint: (a, t) => [S.paper, 0.92 + 0.08 * Math.cos(a * 1 + 1)] });
    for (const [z, d] of [[0.34, -0.05], [-0.27, 0.05]]) clay.tube([[...spin(z), 0.031 * k], [...spin(z + d * 0.1), 0.022 * k], [...spin(z + d), 0.012 * k], [...spin(z + d * 1.1), 0.001]], { cols: 14, rows: 4, bind, rough: 0, paint: (a, t) => [t > 0.5 ? S.lining : S.paper, t > 0.3 ? 0.55 : 0.8] });
    if (isFine) for (const z of [-0.12, 0.2]) clay.tube([[...spin(z), 0.034 * k], [...spin(z + 0.004), 0.037 * k], [...spin(z + 0.012), 0.037 * k], [...spin(z + 0.016), 0.034 * k]], { cols: 16, rows: 3, bind, rough: 0, paint: plain(S.trim, 1.1) });
  }
  if (one.cup) {
    const bind = cloth0(B.tool);
    const line = curve([[-0.045, 0.024], [-0.043, 0.036], [0.0, 0.0395], [0.045, 0.043], [0.048, 0.041], [0.044, 0.038], [0.02, 0.036], [0.018, 0.001]]);
    const q = [];
    clay.net({ cols: clay.count(20, 8), rows: clay.count(20, 7), bind, rough: 0.0004, at: (a, t) => { line(t, q); return [Math.sin(a) * q[1], q[0], Math.cos(a) * q[1]]; }, paint: (a, t) => (t > 0.86 ? [S.wood, 0.7] : t > 0.45 && t < 0.72 ? [S.accent, 0.95] : [S.paper, 1]) });
    clay.tube([[0.036, 0.028, 0, 0.0055], [0.066, 0.022, 0, 0.0055], [0.07, -0.008, 0, 0.0055], [0.036, -0.024, 0, 0.0055]], { cols: 6, rows: 9, bind, paint: plain(S.paper), rough: 0 });
  }
  if (one.stick) {
    // It hangs under the hand of the tool bone and reaches the ground.
    const l = hip * 0.93;
    const bind = cloth0(B.tool);
    clay.tube([[0, 0.012, 0.07, 0.006], [0, 0.03, 0.05, 0.0135], [0, 0.036, 0.0, 0.0145], [0, 0.022, -0.035, 0.0135], [0, -0.05, -0.034, 0.012], [0.004, -l * 0.5, -0.01, 0.0115], [0, -l + 0.02, 0.0, 0.01], [0, -l, 0.0, 0.007]], { cols: 8, rows: clay.count(24, 8), bind, paint: (a, t) => [t > 0.96 ? S.lining : S.wood, 1 - 0.1 * Math.sin(t * 40)], rough: 0.0014 });
  }
  // --- the lantern hangs from the lamp bone, its ring at 0
  {
    const f = one.child ? 0.8 : 1;
    const bind = cloth0(B.lamp);
    const start = clay.points.length / 3;
    const lathe2 = (line, paint, cols = 16) => { const c = curve(line); const q = []; clay.net({ cols: clay.count(cols, 6), rows: clay.count(line.length * 2.4, line.length - 1), bind, rough: 0.0004, at: (a, t) => { c(t, q); return [Math.sin(a) * q[1] * f, q[0] * f, Math.cos(a) * q[1] * f]; }, paint }); };
    if (isFine) clay.tube([[-0.036, -0.082, 0, 0.0035], [-0.04, -0.05, 0, 0.0035], [-0.022, -0.012, 0, 0.0038], [0, -0.001, 0, 0.0042], [0.022, -0.012, 0, 0.0038], [0.04, -0.05, 0, 0.0035], [0.036, -0.082, 0, 0.0035]].map((p) => p.map((v) => v * f)), { cols: 6, rows: 18, bind, paint: plain(S.metal, 0.9), rough: 0 });
    lathe2([[-0.108, 0.058], [-0.104, 0.062], [-0.092, 0.045], [-0.074, 0.02], [-0.062, 0.017], [-0.058, 0.001]], (a, t) => [S.metal, 0.75 + 0.5 * t]);
    lathe2([[-0.228, 0.04], [-0.205, 0.05], [-0.165, 0.054], [-0.125, 0.05], [-0.106, 0.042]], () => [S.glass, 1]);
    lathe2([[-0.262, 0.001], [-0.26, 0.052], [-0.248, 0.057], [-0.232, 0.052], [-0.226, 0.042]], (a, t) => [S.metal, 0.6 + 0.4 * t]);
    if (isFine) for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.78; clay.tube([[-0.104, 0.054], [-0.165, 0.0575], [-0.236, 0.05]].map(([y, rr]) => [Math.sin(a) * rr * f, y * f, Math.cos(a) * rr * f, 0.0032 * f]), { cols: 5, rows: 4, bind, paint: plain(S.metal, 0.8), rough: 0 }); }
    clay.lampFrom = start;
  }
  return { clay, J, stick: hip * 0.93 };
}

// ----------------------------------------------------------------------------------------------------------- the skin

const LAMP = new THREE.Color("#ffb45c");
const PARS = /* glsl */ `
uniform float uWrap, uRim, uCarve, uGrain, uLampLight, uLampSelf;
uniform vec3 uRimTint, uLampColor;
varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
float pHash(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float pNoise(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(pHash(i), pHash(i + vec3(1,0,0)), f.x), mix(pHash(i + vec3(0,1,0)), pHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(pHash(i + vec3(0,0,1)), pHash(i + vec3(1,0,1)), f.x), mix(pHash(i + vec3(0,1,1)), pHash(i + vec3(1,1,1)), f.x), f.y), f.z); }
vec3 pSoft(vec3 n, vec3 l, vec3 v, vec3 light, vec3 paint) {
  float ndl = dot(n, l);
  float w = clamp((ndl + uWrap) / (1. + uWrap), 0., 1.);
  vec3 lit = light * w * mix(w, 1., .45);
  // Light that comes round the edge from behind, warmer than it came.
  float edge = pow(1. - clamp(dot(n, v), 0., 1.), 2.);
  float behind = clamp(.55 - .75 * dot(v, l), 0., 1.);
  float round = smoothstep(-.35, .35, ndl);
  return lit * paint + light * uRimTint * mix(paint, vec3(1.), .4) * edge * behind * round * uRim;
}
`;
const patched = (chunk) => chunk
  .replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );", "float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );")
  .replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );", "reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseContribution ) * RECIPROCAL_PI;")
  .replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );", "reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseColor ) * RECIPROCAL_PI;")
  .replace("\n\tvec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );", "");

/** Gives a MeshStandardMaterial or MeshLambertMaterial the soft light, the rim and the brush of the people. */
export function dress(material, { rim = 2.6, wrap = 0.38, carve = 0.42, grain = 1, rimTint = "#ffd9ae", person = false, crowd } = {}) {
  const uniforms = { uWrap: { value: wrap }, uRim: { value: rim }, uCarve: { value: carve }, uGrain: { value: grain }, uRimTint: { value: new THREE.Color(rimTint) }, uLampLight: { value: 0 }, uLampSelf: { value: 1 }, uLampColor: { value: LAMP.clone() }, uLampAt: { value: new THREE.Vector3() }, ...crowd?.uniforms };
  material.userData.dress = { rim: uniforms.uRim, wrap: uniforms.uWrap, carve: uniforms.uCarve, grain: uniforms.uGrain, rimTint: uniforms.uRimTint, lampLight: uniforms.uLampLight, lampSelf: uniforms.uLampSelf, lampAt: uniforms.uLampAt, lampColor: uniforms.uLampColor };
  const kind = crowd ? (crowd.isRough ? "rough" : "crowd") : person ? "person" : "thing";
  material.customProgramCacheKey = () => `people-${kind}`;
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    const declared = `varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;\nuniform vec3 uLampAt; uniform float uLampLight;\n`;
    if (crowd) shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>\n${declared}${crowd.pars}`).replace("#include <beginnormal_vertex>", crowd.normal).replace("#include <begin_vertex>", crowd.position).replace("#include <color_vertex>", "");
    else {
      shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>\n${declared}${person ? "attribute vec2 wear;\n" : ""}`)
        .replace("#include <begin_vertex>", `#include <begin_vertex>\nvRest = position; vWear = ${person ? "wear" : "vec2(0.)"}; vLampOn = uLampLight; vSeed = 0.; vLampAt = (viewMatrix * vec4(uLampAt, 1.)).xyz;`);
    }
    if (crowd) shader.vertexShader = shader.vertexShader.replace("#include <common>", `#define USE_COLOR\n${crowd.isRough ? "#define ROUGH\n" : ""}#include <common>`);
    shader.fragmentShader = `${crowd ? "#define USE_COLOR\n" : ""}${crowd?.isRough ? "#define ROUGH\n" : ""}${shader.fragmentShader}`
      .replace("#include <common>", `#include <common>\n${PARS}`)
      .replace("#include <lights_physical_pars_fragment>", patched(THREE.ShaderChunk.lights_physical_pars_fragment))
      .replace("#include <lights_lambert_pars_fragment>", patched(THREE.ShaderChunk.lights_lambert_pars_fragment))
      .replace("#include <color_fragment>", /* glsl */ `#include <color_fragment>
        { float far = length(fwidth(vRest));
          float broad = pNoise(vRest * 9. + vSeed * 31.) - .5;
          #ifdef ROUGH
          float fine = 0., speck = 0.;
          #else
          float fine = (pNoise(vRest * vec3(150., 16., 150.) + vSeed * 7.) - .5) * smoothstep(.012, .002, far);
          float speck = (pNoise(vRest * 420.) - .5) * smoothstep(.004, .0008, far);
          #endif
          diffuseColor.rgb *= 1. + uGrain * (broad * .22 + fine * .2 + speck * .12);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, .98, .84), clamp(.5 + broad * 1.6, 0., 1.) * uGrain * .7);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.22, .78, .7), vWear.y); }`)
      .replace("#include <normal_fragment_begin>", /* glsl */ `#include <normal_fragment_begin>
        { vec3 cut = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); if (dot(cut, normal) > .2) normal = normalize(mix(normal, cut, uCarve)); }`)
      .replace("#include <emissivemap_fragment>", /* glsl */ `#include <emissivemap_fragment>
        { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
          float hot = pow(face, 2.2);
          totalEmissiveRadiance += vWear.x * vLampOn * mix(uLampColor * vec3(1., .62, .35) * 1.5, vec3(1., .86, .56) * 4.6, hot); }`)
      .replace("#include <lights_fragment_end>", /* glsl */ `#include <lights_fragment_end>
        reflectedLight.indirectDiffuse += irradiance * uRimTint * mix(diffuseColor.rgb, vec3(1.), .3) * pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 2.6) * .16 * uRim * RECIPROCAL_PI;
        if (vLampOn > .001) { vec3 toLamp = vLampAt + vViewPosition; float d2 = dot(toLamp, toLamp); vec3 l = toLamp / sqrt(d2 + 1e-5);
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`);
  };
  return material;
}

let halo;
function haloTexture() {
  if (halo) return halo;
  const n = 64;
  const data = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    const d = Math.hypot((i % n) - 31.5, Math.floor(i / n) - 31.5) / 31.5;
    const v = clamp(1 - d);
    data.set([255, 255, 255, 255 * clamp(v ** 3.2 * 0.75 + v ** 14)], i * 4);
  }
  halo = new THREE.DataTexture(data, n, n);
  halo.magFilter = halo.minFilter = THREE.LinearFilter;
  halo.needsUpdate = true;
  return halo;
}

// ---------------------------------------------------------------------------------------------------------- the moving

// A pose is a row of numbers. Lengths of the body are parts of the hip height, those of the hands parts of the arm.
const C = Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((name, i) => [name, i]));
const CHANNELS = Object.keys(C).length;
const ARMS = Array.from({ length: CHANNELS }, (_, i) => (i >= C.Lx && i <= C.Rb ? 1 : i >= C.np && i <= C.nr ? 1 : i >= C.sp && i <= C.sr ? 0.6 : 0));
const wave = (t, a = 1, b = 0) => Math.sin(t * a + b);
const drift = (t, s) => (wave(t, 0.61, s) + wave(t, 0.37, s * 2.3) + wave(t, 0.173, s * 1.7)) / 2.2;

const arm = (P, side, x, y, z, swivel = 0, twist = 0, bend = 0) => {
  const i = side > 0 ? C.Lx : C.Rx;
  P[i] = x; P[i + 1] = y; P[i + 2] = z; P[i + 3] = swivel; P[i + 4] = twist; P[i + 5] = bend;
};
const foot = (P, side, x, y, z, pitch = 0, turn = 0) => {
  const i = side > 0 ? C.fLx : C.fRx;
  P[i] = x; P[i + 1] = y; P[i + 2] = z; P[i + 3] = pitch; P[i + 4] = turn;
};

const freeArm = (P, me, side, ...to) => {
  const i = side > 0 ? C.Lx : C.Rx;
  const free = 1 - me.busy(side);
  for (let c = 0; c < 6; c++) P[i + c] = mix(P[i + c], to[c] ?? 0, free);
};

/** What the arms do when nobody asks: the roll under the arm, the cup before the chest, the hand on the stick, the lantern. */
function habit(P, me, t) {
  const { one } = me;
  if (one.roll) arm(P, 1, 0.2, -0.62, 0.34, 0.5, 0.1, 0);
  if (one.cup) arm(P, -1, -0.12, -0.42 + 0.012 * wave(t, 0.9), 0.55, -0.15, 0.35, -0.15);
  if (one.stick) arm(P, -1, 0.16, -0.72, 0.46, 0.1, 0.4, -0.3);
  const lamp = me.lampK;
  if (lamp > 0.001) {
    const i = one.lampHand > 0 ? C.Rx : C.Lx;
    const goal = [0.16 + me.J.wide, -0.82 + me.J.wide * 0.2, 0.38, 0, 0.5, 0];
    for (let c = 0; c < 6; c++) P[i + c] = mix(P[i + c], goal[c], lamp);
  }
  for (const side of [1, -1]) {
    const w = side > 0 ? me.holdL : me.holdR;
    if (w < 0.001) continue;
    const i = side > 0 ? C.Lx : C.Rx;
    const goal = me.holdBoth > 0.5 ? [-0.22, -0.5, 0.52, 0.1, 0.9, 0] : [0.02, -0.48, 0.58, 0, 0.9, 0];
    for (let c = 0; c < 6; c++) P[i + c] = mix(P[i + c], goal[c], w);
  }
}

const POSES = {
  stand(P, me, t) {
    const { one, luck } = me;
    P.fill(0);
    // The weight goes from one leg to the other and rests there.
    const w = clamp(drift(t * 0.55, luck) * 2.6, -1, 1);
    const s = w * (1.15 - Math.abs(w) * 0.15);
    P[C.hx] = 0.03 * s;
    P[C.hy] = -0.012 - 0.006 * Math.abs(s);
    P[C.pr] = 0.045 * s;
    P[C.py] = -0.05 * s;
    P[C.sr] = -0.06 * s + 0.008 * drift(t, luck + 4);
    P[C.sy] = 0.05 * s + 0.03 * drift(t * 0.7, luck + 2);
    P[C.sp] = 0.02 + one.gait.lean + one.hunch * 0.42 - one.belly * 0.05;
    P[C.pp] = one.hunch * 0.1;
    const l = drift(t * 0.8, luck + 9);
    P[C.ny] = 0.42 * Math.sign(l) * smooth(Math.abs(l) * 1.9 - 0.25);
    P[C.np] = 0.05 + 0.05 * drift(t * 0.6, luck + 7) + one.hunch * 0.12;
    P[C.nr] = 0.05 * drift(t * 0.5, luck + 5) - 0.02 * s;
    P[C.breath] = Math.sin(t * 1.45 + luck);
    for (const side of [1, -1]) {
      const free = clamp(-s * side);
      arm(P, side, 0.13 + one.belly * 0.06 + 0.012 * wave(t, 0.9, side + luck), -0.965, 0.07 + 0.02 * wave(t, 0.7, side * 2 + luck) + one.hunch * 0.12, 0, 0.12, 0.05);
      foot(P, side, 0.012 + free * 0.03, 0, 0.012 * side + free * 0.05, 0, 0.16 + free * 0.16);
    }
    habit(P, me, t);
  },
  walk(P, me, t) {
    const { one, J, phase: p } = me;
    const g = one.gait;
    P.fill(0);
    const v = Math.max(0.05, me.pace);
    const quick = clamp(v / 1.2, 0.35, 1.6);
    const L = me.stride / J.hip;
    const still = 0.61;
    const c = Math.cos(TAU * (p - 0.03));
    const s = Math.sin(TAU * (p - 0.06));
    P[C.hx] = 0.026 * g.sway * s;
    P[C.hy] = -0.004 - 0.009 * g.bounce * quick * Math.cos(TAU * 2 * (p - 0.045));
    P[C.hz] = 0.008 * Math.sin(TAU * 2 * p);
    P[C.py] = -0.13 * L * 0.8 * c;
    P[C.pr] = 0.045 * g.sway * s;
    P[C.pp] = 0.03 + one.hunch * 0.1;
    P[C.sp] = 0.055 * quick + g.lean + one.hunch * 0.45 - one.belly * 0.05 + 0.014 * Math.cos(TAU * 2 * p);
    P[C.sy] = 0.24 * L * 0.8 * Math.cos(TAU * (p - 0.06));
    P[C.sr] = -0.05 * g.sway * s;
    P[C.np] = 0.06 + one.hunch * 0.1 - 0.02 * Math.cos(TAU * 2 * p - 0.6);
    P[C.ny] = 0.1 * drift(t * 0.7, me.luck);
    P[C.nr] = 0.02 * g.sway * s;
    P[C.breath] = Math.sin(t * 2.2);
    for (const side of [1, -1]) {
      const q = (((side > 0 ? p : p + 0.5) % 1) + 1) % 1;
      let [z, y, pitch] = [0, 0, 0];
      if (q < still) {
        z = L * (still / 2 - q);
        pitch = -0.42 * (1 - step(0, 0.09, q)) + 0.8 * step(0.36, still + 0.03, q) ** 1.3;
      } else {
        const u = (q - still) / (1 - still);
        // It leaves and lands with the speed of the ground.
        const m = (-L * (1 - still)) * 0.8;
        const [z0, z1] = [(-L * still) / 2, (L * still) / 2];
        z = (2 * u ** 3 - 3 * u * u + 1) * z0 + (u ** 3 - 2 * u * u + u) * m + (-2 * u ** 3 + 3 * u * u) * z1 + (u ** 3 - u * u) * m;
        y = 0.055 * g.bounce ** 0.5 * Math.sin(Math.PI * u) ** 1.2 * (0.6 + 0.4 * quick);
        pitch = mix(0.8, -0.42, step(0.0, 0.85, u));
      }
      foot(P, side, -0.018 + 0.02 * (g.sway - 1), y, z + 0.015, pitch, 0.1);
      const a = -0.52 * g.swing * quick ** 0.6 * Math.cos(TAU * ((side > 0 ? p : p + 0.5) - 0.045)) + 0.06;
      const long = 0.965 - 0.12 * clamp(a + 0.1) * quick;
      arm(P, side, 0.12 + one.belly * 0.07 - 0.1 * clamp(a), -Math.cos(a) * long, Math.sin(a) * long + one.hunch * 0.1, 0, 0.15, -0.05 - 0.2 * a);
    }
    habit(P, me, t);
    if (one.stick) {
      // The stick goes with the other foot.
      const a = Math.cos(TAU * (p - 0.05));
      arm(P, -1, 0.14, -0.7 + 0.03 * Math.max(0, -Math.sin(TAU * (p - 0.05))), 0.48 + 0.16 * a, 0.1, 0.4, -0.3);
    } else if (me.lampK > 0) P[(one.lampHand > 0 ? C.Rz : C.Lz)] += 0.05 * me.lampK * Math.cos(TAU * p) * one.lampHand;
  },
  sit(P, me, t) {
    const { J, one } = me;
    const seat = me.seat / J.hip;
    const leg = J.shin / J.hip;
    P[C.hx] *= 0.2;
    P[C.hy] = seat + 0.09 - 1 + 0.03;
    P[C.pr] *= 0.2;
    P[C.pp] = -0.06;
    P[C.sp] = 0.1 + one.hunch * 0.4 + 0.02 * drift(t * 0.6, me.luck);
    P[C.py] = 0;
    const low = clamp(leg + 0.085 - seat - 0.03, 0, 0.6); // knees go up when the seat is low
    const high = Math.max(0, seat - leg - 0.1);
    for (const side of [1, -1]) foot(P, side, 0.03, high, J.thigh / J.hip * Math.sqrt(1 - (low * 0.9) ** 2) * 0.96 + low * 0.35 - 0.02 + 0.03 * side, high ? 0.25 + 0.12 * wave(t, 1.6, side) : 0, 0.12);
    for (const side of [1, -1]) freeArm(P, me, side, -0.05, -0.68 + low * 0.35, 0.52, 0.55, 0.6, -0.4);
    if (one.stick) arm(P, -1, 0.0, -0.5, 0.72, 0.1, 0.4, -0.3);
  },
  reach(P, me, t) {
    const side = me.giving;
    P[C.hz] += 0.04;
    P[C.sp] += 0.13 - me.one.hunch * 0.26;
    P[C.sy] += -side * 0.24;
    P[C.np] = 0.08;
    P[C.ny] = side * 0.05;
    foot(P, side, 0.02, 0, 0.12, 0, 0.1);
    foot(P, -side, 0.02, 0, -0.13, 0.12, 0.3);
    arm(P, side, -0.12, -0.2 + 0.012 * wave(t, 1.2), 0.94, 0.1, 1.2, -0.25);
  },
  lift(P, me, t) {
    const side = me.raises;
    P[C.sp] -= 0.06;
    P[C.sr] += side * 0.05;
    P[C.np] = -0.24;
    P[C.ny] = side * 0.22;
    P[C.hy] += 0.006;
    arm(P, side, 0.48 + 0.02 * wave(t, 0.8), 0.42 + 0.02 * wave(t, 1.3), 0.66, 0.1, 0.4, 0.3);
  },
  look(P, me, t) {
    P[C.sp] -= 0.07;
    P[C.np] = -0.42 + 0.03 * drift(t, me.luck);
    P[C.ny] = 0.22 * drift(t * 0.5, me.luck + 1);
    P[C.breath] *= 1.3;
  },
  sing(P, me, t) {
    // A phrase of eight seconds: breathe in, open, let it go.
    const u = (t * 0.125 + me.luck * 0.1) % 1;
    const swell = step(0, 0.16, u) * (1 - step(0.62, 0.98, u));
    P[C.sp] = me.one.hunch * 0.3 - 0.02 - 0.08 * swell;
    P[C.hx] = 0.03 * wave(t, 0.785);
    P[C.pr] = 0.04 * wave(t, 0.785);
    P[C.sr] = -0.07 * wave(t, 0.785, -0.3);
    P[C.np] = 0.02 - 0.3 * swell;
    P[C.ny] = 0.16 * wave(t, 0.39);
    P[C.nr] = 0.07 * wave(t, 0.785, 0.6);
    P[C.breath] = 2.2 * swell - 0.6;
    for (const side of [1, -1]) freeArm(P, me, side, mix(0.0, 0.52, swell), mix(-0.55, -0.26, swell), mix(0.42, 0.62, swell) + 0.04 * wave(t, 1.1, side), 0.35, mix(0.6, 1.4, swell), -0.2);
  },
  write(P, me, t) {
    P[C.sp] += 0.12;
    P[C.np] = 0.42;
    P[C.ny] = -0.08;
    arm(P, 1, -0.26, -0.46, 0.5, 0.2, 1.2, 0);
    const line = (t * 0.42) % 1;
    const back = step(0.86, 1, line);
    arm(P, -1, mix(-0.12, -0.42, clamp(line / 0.86) * (1 - back)) + 0.012 * wave(t, 17), -0.4 + 0.012 * wave(t, 21, 1) + 0.05 * Math.sin(back * Math.PI), 0.56, 0.15, 0.7, 0.35);
  },
  carry(P, me, t) {
    P[C.sp] -= 0.05;
    for (const side of [1, -1]) arm(P, side, -0.1, -0.5 + 0.008 * wave(t, 1.3), 0.52, 0.12, 1.25, -0.1);
  },
  wave(P, me, t) {
    const side = me.waves;
    const w = wave(t, 7.2);
    P[C.sr] += side * 0.07;
    P[C.np] = -0.08;
    P[C.nr] = -side * 0.09;
    arm(P, side, 0.56 + 0.17 * w, 0.5 - 0.05 * w * w, 0.34, 0.25, -1.4, 0.1);
  },
  bow(P, me) {
    P[C.pp] = 0.42;
    P[C.sp] = 0.62;
    P[C.np] = 0.75;
    P[C.ny] = 0;
    P[C.sy] = 0;
    P[C.hz] = -0.1;
    P[C.hy] -= 0.015;
    P[C.hx] = 0;
    P[C.pr] = 0;
    for (const side of [1, -1]) {
      foot(P, side, 0, 0, 0, 0, 0.12);
      freeArm(P, me, side, side < 0 ? -0.36 : 0.04, side < 0 ? -0.42 : -0.86, side < 0 ? 0.36 : 0.2, 0.3, 0.4, -0.2);
    }
  },
  sleep(P, me, t) {
    // On the side, knees drawn up, a hand under the cheek.
    const breathe = Math.sin(t * 1.05);
    P.fill(0);
    P[C.tip] = 1;
    P[C.sp] = 0.3 + 0.012 * breathe;
    P[C.np] = 0.38;
    P[C.nr] = -0.2;
    P[C.breath] = breathe * 1.8;
    foot(P, 1, 0.02, 0, 0.12, 0.5, 0);
    foot(P, -1, 0.02, 0, 0.0, 0.5, 0);
    arm(P, 1, -0.12, 0.1, 0.86, 0.1, 0.9, 0);
    arm(P, -1, -0.3, -0.36, 0.5, 0.2, 0.5, 0);
  },
};

const V = (n) => Array.from({ length: n }, () => new THREE.Vector3());
const [vA, vB, vC, vD, vE, vF, vG] = V(7);
const [qA, qB, qC] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion()];
const mA = new THREE.Matrix4();
const euler = new THREE.Euler();
const turnQ = (out, x, y, z, order = "YXZ") => out.setFromEuler(euler.set(x, y, z, order));
/** The turn that brings -y to dir while the front stays towards pole. */
function aim(out, dir, pole) {
  vE.copy(dir).negate().normalize();
  vF.copy(pole).addScaledVector(vE, -pole.dot(vE)).normalize();
  vG.crossVectors(vE, vF);
  return out.setFromRotationMatrix(mA.makeBasis(vG, vE, vF));
}

/** Bones, poses, balance. Knows nothing of meshes, so the crowd can bake its steps from it. */
class Rig {
  constructor(one, J) {
    this.one = one;
    this.J = J;
    this.luck = dice(one.seed + 77)() * 40;
    this.group = new THREE.Group();
    this.bones = J.at.map((p, i) => {
      const bone = new THREE.Bone();
      bone.name = Object.keys(B)[i];
      bone.position.set(...p);
      this.group.add(bone);
      return bone;
    });
    this.rest = J.at.map((p) => new THREE.Vector3(...p));
    const between = (a, b) => this.rest[b].clone().sub(this.rest[a]);
    this.limbs = [
      [B.armL, B.foreL, B.handL, 1], [B.armR, B.foreR, B.handR, -1], [B.legL, B.shinL, B.footL, 1], [B.legR, B.shinR, B.footR, -1],
    ].map(([a, b, c, side], i) => {
      const [u, l] = [between(a, b), between(b, c)];
      const front = new THREE.Vector3(0, 0, 1);
      return { a, b, c, side, isArm: i < 2, u: u.length() * (i < 2 ? 1 : 1.012), l: l.length() * (i < 2 ? 1 : 1.012), uq: aim(new THREE.Quaternion(), u, front).invert(), lq: aim(new THREE.Quaternion(), l, front).invert() };
    });
    this.reachLength = this.limbs[0].u + this.limbs[0].l;
    this.time = this.luck;
    this.phase = 0;
    this.pace = 1.1;
    this.stride = 1;
    this.seat = 0.45;
    this.lampK = 0;
    this.lampGoal = 0;
    this.holdL = this.holdR = this.holdBoth = 0;
    this.giving = one.stick || one.cup ? 1 : -1;
    this.raises = this.waves = -1;
    this.layers = [{ name: "stand", w: 1, k: 1, goal: 1 }];
    this.above = [];
    this.now = new Float32Array(CHANNELS);
    this.one1 = new Float32Array(CHANNELS);
    this.still = new Float32Array(CHANNELS);
    this.eye = { yaw: 0, pitch: 0, w: 0 };
    this.skirt = { f: 0, f2: 0, b: 0, b2: 0, vf: 0, vf2: 0, vb: 0, vb2: 0 };
    this.swing = { lamp: undefined, tail: undefined, tail2: undefined };
  }
  /** How much an arm has to do already, 0 to 1. */
  busy(side) {
    const { one } = this;
    if ((side < 0 && (one.cup || one.stick)) || (side > 0 && one.roll)) return 1;
    return Math.max(one.lampHand === -side ? smooth(this.lampK) : 0, smooth(side > 0 ? this.holdL : this.holdR));
  }
  strideAt(v) {
    return this.J.hip * this.one.gait.step * 1.24 * clamp(v / (1.25 * Math.sqrt(this.J.hip / 0.86)), 0.12, 2.2) ** 0.52;
  }
  /** Mixes all poses that run into `now`. */
  blend(dt) {
    if (![...this.layers, ...this.above].some((l) => l.name === "lift" || l.name === "wave")) {
      const { one } = this;
      const isFull = one.stick || one.cup;
      this.raises = this.lampK > 0.3 || isFull ? -one.lampHand : -1;
      this.waves = this.lampK > 0.3 ? (isFull ? -one.lampHand : one.lampHand) : isFull ? 1 : -1;
    }
    const { now, one1, still } = this;
    const t = this.time;
    this.stride = this.strideAt(this.pace);
    this.phase = (this.phase + (dt * this.pace) / this.stride) % 1;
    POSES.stand(still, this, t);
    now.set(still);
    for (const list of [this.layers, this.above]) {
      for (const layer of list) {
        layer.w = clamp(layer.w + (dt / layer.seconds || 0) * (layer.leaves ? -1 : 1));
        layer.k += (layer.goal - layer.k) * (1 - Math.exp(-dt * 14));
        const w = smooth(layer.w) * layer.k;
        if (w < 0.0005 || (layer.name === "stand" && list === this.layers && !layer.under)) {
          if (layer.name === "stand" && list === this.layers) for (let i = 0; i < CHANNELS; i++) now[i] = mix(now[i], still[i], smooth(layer.w));
          continue;
        }
        const isOver = list === this.above;
        one1.set(isOver ? now : still);
        POSES[layer.name](one1, this, t);
        for (let i = 0; i < CHANNELS; i++) now[i] = mix(now[i], one1[i], w * (isOver ? ARMS[i] : 1));
      }
      // What has been covered completely, or has left, is gone.
      for (let i = list.length - 1; i >= 0; i--) if (list[i].leaves && list[i].w <= 0) list.splice(i, 1);
      if (list === this.layers) {
        const top = list.findLastIndex((layer) => layer.w >= 1);
        if (top > 0) list.splice(0, top);
      }
    }
  }
  solve(dt) {
    const { J, bones, now: P, rest, one } = this;
    const h = J.hip;
    const place = (i, position, q) => {
      bones[i].position.copy(position);
      bones[i].quaternion.copy(q);
    };
    const attach = (i, to) => vA.copy(rest[i]).sub(rest[to]).applyQuaternion(bones[to].quaternion).add(bones[to].position);
    const tip = P[C.tip];
    // Lying down turns everything over to the right side.
    const Q = this.tipQ ??= new THREE.Quaternion();
    turnQ(Q, 0, 0, tip * -Math.PI * 0.5);
    turnQ(qA, P[C.pp], P[C.py], P[C.pr]).premultiply(Q);
    vB.set(P[C.hx] * h, rest[B.pelvis].y + P[C.hy] * h, P[C.hz] * h);
    if (tip < 0.01) {
      // The hip can only be as high as the legs allow: so it rises over the standing leg and sinks in the long step.
      let low = Infinity;
      for (const limb of [this.limbs[2], this.limbs[3]]) {
        this.ankle(limb, vC);
        const [dx, dz] = [vC.x - (vB.x + rest[limb.a].x), vC.z - vB.z];
        const high = vC.y + Math.sqrt(Math.max(0.01, ((limb.u + limb.l) * 0.994) ** 2 - dx * dx - dz * dz));
        low = low === Infinity ? high : -0.008 * Math.log(Math.exp(-low / 0.008) + Math.exp(-high / 0.008));
      }
      vB.y = Math.min(vB.y, low + rest[B.pelvis].y - rest[B.legL].y);
    }
    vB.y = mix(vB.y, 0.15 * J.k * one.wide + 0.02, tip);
    vB.x -= tip * 0.3 * J.k;
    place(B.pelvis, vB, qA);
    const breath = P[C.breath];
    turnQ(qB, P[C.sp] * 0.45, P[C.sy] * 0.4, P[C.sr] * 0.5);
    bones[B.spine].quaternion.copy(qA).multiply(qB);
    bones[B.spine].position.copy(attach(B.spine, B.pelvis));
    turnQ(qB, P[C.sp] * 0.55 - breath * 0.011, P[C.sy] * 0.6, P[C.sr] * 0.5);
    bones[B.chest].quaternion.copy(bones[B.spine].quaternion).multiply(qB);
    bones[B.chest].position.copy(attach(B.chest, B.spine));
    bones[B.chest].scale.set(1 + breath * 0.006, 1, 1 + breath * 0.012);
    // The head keeps to the horizon, whatever the back does.
    const chestYaw = P[C.py] + P[C.sy];
    let [np, ny] = [P[C.np], P[C.ny]];
    if (this.eye.w > 0.001) {
      ny = mix(ny, clamp(this.eye.yaw - chestYaw, -1.25, 1.25), this.eye.w);
      np = mix(np, clamp(this.eye.pitch, -0.85, 0.8), this.eye.w);
    }
    turnQ(qB, np, chestYaw + ny, P[C.nr] + P[C.sr] * 0.3).premultiply(Q);
    qC.copy(bones[B.chest].quaternion).slerp(qB, 0.5);
    place(B.neck, attach(B.neck, B.chest), qC);
    place(B.head, attach(B.head, B.neck), qB);

    turnQ(this.yawQ ??= new THREE.Quaternion(), 0, chestYaw, 0).premultiply(Q);
    for (const limb of this.limbs) {
      const { side } = limb;
      if (limb.isArm) {
        const i = side > 0 ? C.Lx : C.Rx;
        vB.set(P[i] * side, P[i + 1], P[i + 2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);
        // A raised arm takes the shoulder along.
        const up = step(-0.4, 0.8, P[i + 1]);
        attach(limb.a, B.chest);
        vA.y += up * 0.035 * J.k + breath * 0.0022;
        vA.addScaledVector(vC.set(side, 0, 0).applyQuaternion(bones[B.chest].quaternion), -up * 0.022 * J.k);
        const goal = side > 0 ? this.goalL : this.goalR;
        if (goal && goal.w > 0.001) vB.lerp(vC.copy(goal.at).sub(vA), goal.w);
        // The front of an arm looks away from the elbow.
        vC.set(-side * 0.42 - side * P[i + 3], 0.3 + 1.4 * clamp(P[i + 1]), 0.9).applyQuaternion(this.yawQ);
        this.bend(limb, vA, vB, vC);
        // The hand.
        qB.copy(bones[limb.b].quaternion);
        bones[limb.c].quaternion.copy(qB).multiply(turnQ(qC, -P[i + 5], -side * P[i + 4], 0));
      } else {
        const i = side > 0 ? C.fLx : C.fRx;
        this.ankle(limb, vB);
        turnQ(qB, P[i + 3], P[i + 4] * side, 0);
        attach(limb.a, B.pelvis);
        if (tip > 0) {
          // Lying: thighs forward, shins back.
          vD.set(rest[limb.c].x + 0.01 * side, -h * (side < 0 ? 0.56 : 0.66), h * (0.14 + P[i + 2])).applyQuaternion(Q).add(vA);
          if (side < 0) vD.y = Math.max(vD.y, 0.05);
          vB.lerp(vD, tip);
          qB.slerp(turnQ(qC, 0.5, 0, 0).premultiply(Q), tip);
        }
        vB.sub(vA);
        vC.set(side * (0.12 + P[i + 4] * 0.6), 0.25, 1).applyQuaternion(turnQ(qC, 0, P[C.py] * 0.5, 0)).normalize();
        if (tip > 0) vC.lerp(vD.set(0, 0.3, 1).applyQuaternion(Q), tip);
        this.bend(limb, vA, vB, vC);
        bones[limb.c].quaternion.copy(qB);
      }
    }
    this.cloth(dt);
  }
  /** Where the ankle has to be for the foot to stand as the pose wants it: up on the ball of the foot, or down on the heel. */
  ankle({ side, c: joint }, out) {
    const { now: P, J, rest } = this;
    const i = side > 0 ? C.fLx : C.fRx;
    const pitch = P[i + 3];
    const pivot = pitch > 0 ? 0.095 * J.k : -0.05 * J.k;
    const { x, y, z } = rest[joint];
    const [s, c] = [Math.sin(pitch), Math.cos(pitch)];
    return out.set(x + P[i] * J.hip * side, P[i + 1] * J.hip + y * c + pivot * s, P[i + 2] * J.hip + z + pivot - pivot * c + y * s);
  }
  /** Two bones from vA to vA + to; front is the side where the knee points and the crook of the arm lies. */
  bend(limb, from, to, front) {
    const { bones } = this;
    const { u, l } = limb;
    const d = clamp(to.length(), Math.abs(u - l) + 0.02, (u + l) * 0.9985);
    const dir = vD.copy(to).normalize();
    const pole = front.addScaledVector(dir, -front.dot(dir)).normalize();
    const along = (u * u - l * l + d * d) / (2 * d);
    const out = Math.sqrt(Math.max(0, u * u - along * along)) * (limb.isArm ? -1 : 1);
    bones[limb.a].position.copy(from);
    const joint = bones[limb.b].position.copy(from).addScaledVector(dir, along).addScaledVector(pole, out);
    const end = bones[limb.c].position.copy(from).addScaledVector(dir, d);
    const upper = new THREE.Vector3().subVectors(joint, from);
    const lower = new THREE.Vector3().subVectors(end, joint);
    aim(bones[limb.a].quaternion, upper, pole).multiply(limb.uq);
    aim(bones[limb.b].quaternion, lower, pole).multiply(limb.lq);
  }
  /** Skirts follow the legs, a little late; scarf and lantern hang and swing. */
  cloth(dt) {
    const { bones, skirt, rest, J, one } = this;
    const lean = (a, b) => {
      vA.copy(bones[b].position).sub(bones[a].position).applyQuaternion(qA.copy(this.tipQ).invert());
      return Math.atan2(vA.z, -vA.y);
    };
    const [tL, tR, sL, sR] = [lean(B.legL, B.shinL), lean(B.legR, B.shinR), lean(B.shinL, B.footL), lean(B.shinR, B.footR)];
    const spring = (name, goal, stiff = 130, damp = 15) => {
      const v = `v${name}`;
      if (!(dt > 0) || dt > 0.2) {
        skirt[name] = goal;
        skirt[v] = 0;
        return;
      }
      const n = Math.ceil(dt / 0.012);
      for (let i = 0; i < n; i++) {
        skirt[v] += ((goal - skirt[name]) * stiff - skirt[v] * damp) * (dt / n);
        skirt[name] += skirt[v] * (dt / n);
      }
    };
    const front = Math.max(tL, tR);
    const sits = step(0.8, 1.3, front);
    spring("f", Math.max(0.0, front) * mix(0.9, 0.98, sits));
    spring("f2", mix(clamp(Math.max(sL, sR), 0, 0.6) * 0.9, Math.max(sL, sR), sits));
    const back = Math.min(tL, tR);
    spring("b", mix(Math.min(0, back) * 0.85, 0.2, sits));
    spring("b2", mix(Math.max(-0.42, Math.min(0, sL, sR) * 0.55), 0, sits), 90, 12);
    const air = 0.012 * wave(this.time, 1.7, this.luck);
    const set = (i, from, angle, roll = 0) => {
      const p = i === B.skirtF2 || i === B.skirtB2 ? vA.copy(rest[i]).sub(rest[from]).applyQuaternion(bones[from].quaternion).add(bones[from].position) : vA.copy(rest[i]).sub(rest[B.pelvis]).applyQuaternion(bones[B.pelvis].quaternion).add(bones[B.pelvis].position);
      bones[i].position.copy(p);
      turnQ(bones[i].quaternion, -angle, this.now[C.py] * 0.7, roll).premultiply(this.tipQ);
    };
    set(B.skirtF, B.pelvis, skirt.f + air);
    set(B.skirtB, B.pelvis, skirt.b - air);
    const mid = (tL + tR) / 2;
    set(B.skirtL, B.pelvis, mix(tL * 0.42 + mid * 0.1, front * 0.9, sits), this.now[C.pr] * 0.5 + sits * 0.05);
    set(B.skirtR, B.pelvis, mix(tR * 0.42 + mid * 0.1, front * 0.9, sits), this.now[C.pr] * 0.5 - sits * 0.05);
    set(B.skirtF2, B.skirtF, skirt.f2 + air * 2);
    set(B.skirtB2, B.skirtB, skirt.b2 - air * 2);

    // Things that hang are points in the world on a short line.
    const world = this.group.matrixWorld;
    const inverse = mB.copy(world).invert();
    const hang = (name, from, length, damp, blow) => {
      const root = vB.copy(from).applyMatrix4(world);
      let s = this.swing[name];
      if (!s || !(dt > 0) || dt > 0.2 || s.at.distanceTo(root) > length * 4 + 0.5) s = this.swing[name] = { at: root.clone().setY(root.y - length), v: new THREE.Vector3() };
      const n = Math.max(1, Math.ceil(dt / 0.01));
      const h = dt / n;
      for (let i = 0; i < n && h > 0; i++) {
        s.v.y -= 9.8 * h;
        s.v.x += blow * wave(this.time, 1.3, this.luck) * h;
        s.v.z += blow * wave(this.time, 0.9, this.luck + 1) * h;
        s.v.multiplyScalar(Math.exp(-damp * h));
        vC.copy(s.at).addScaledVector(s.v, h).sub(root).setLength(length).add(root);
        s.v.subVectors(vC, s.at).divideScalar(h);
        s.at.copy(vC);
      }
      return vD.copy(s.at).applyMatrix4(inverse).sub(from);
    };
    const hand = (side, out) => {
      const i = side > 0 ? B.handL : B.handR;
      return out.set(-side * 0.014, -0.075 * J.k, 0.018).applyQuaternion(bones[i].quaternion).add(bones[i].position);
    };
    this.palm = hand;
    const ring = hand(-one.lampHand, bones[B.lamp].position);
    const down = hang("lamp", ring, 0.34, 3.4, 0.1);
    turnQ(qA, 0, this.now[C.py] + this.now[C.sy], 0);
    vC.set(0, 0, 1).applyQuaternion(qA);
    aim(bones[B.lamp].quaternion, down, vC);
    if (one.scarf) {
      const b = bones[B.tail];
      b.position.copy(vA.copy(rest[B.tail]).sub(rest[B.chest]).applyQuaternion(bones[B.chest].quaternion).add(bones[B.chest].position));
      const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(bones[B.chest].quaternion);
      const keep = (v, least) => {
        // It lies on the chest, never in it.
        const d = v.dot(forward);
        if (d < least) v.addScaledVector(forward, least - d);
        return v;
      };
      const l = rest[B.tail].distanceTo(rest[B.tail2]);
      const one0 = keep(hang("tail", b.position, l, 3, 0.7).clone(), 0.03 * J.k + one.belly * 0.03);
      const restDir = rest[B.tail2].clone().sub(rest[B.tail]);
      aim(b.quaternion, one0, forward).multiply(aim(qB, restDir, Z).invert());
      const b2 = bones[B.tail2];
      b2.position.copy(vA.copy(restDir).applyQuaternion(b.quaternion).add(b.position));
      const two = keep(hang("tail2", b2.position, l, 3, 1.2).clone(), -0.01);
      aim(b2.quaternion, two, forward).multiply(aim(qB, restDir.setX(0).setZ(0), Z).invert());
    }
    if (one.cup || one.stick) {
      const b = bones[B.tool];
      hand(-1, b.position);
      const needed = [...this.layers, ...this.above].reduce((most, l) => (["write", "carry", "sleep"].includes(l.name) ? Math.max(most, smooth(l.w) * l.k) : most), this.holdR);
      b.scale.setScalar(Math.max(0.0001, 1 - step(0.2, 0.6, needed)));
      if (one.cup) {
        b.position.add(vA.set(0.03, 0.03, 0.02).applyQuaternion(this.yawQ));
        turnQ(b.quaternion, 0, this.now[C.py] + this.now[C.sy] - 2.2, 0);
      } else {
        // From the hand to the spot on the ground where it was put down.
        const l = J.hip * 0.93;
        const walk = this.layers.find((layer) => layer.name === "walk")?.w ?? 0;
        const a = Math.sin(TAU * (this.phase - 0.1)) * 0.17 * smooth(walk) + 0.05;
        turnQ(b.quaternion, a, this.now[C.py] * 0.5, 0.05);
        const end = b.position.y - Math.cos(a) * l;
        if (end < 0 || walk < 0.5) b.position.y -= end;
      }
    }
  }
  update(dt) {
    this.time += dt;
    this.blend(dt);
    this.solve(dt);
  }
}
const mB = new THREE.Matrix4();
const Z = new THREE.Vector3(0, 0, 1);

// ---------------------------------------------------------------------------------------------------------- one person

export function createPerson(options = {}) {
  if (options.who === "plumb") return createPlumb(options);
  const { detail = 1, pointLight = false } = options;
  const one = describe(options);
  const { clay, J } = carve(one, detail);
  const rig = new Rig(one, J);
  const { group, bones } = rig;
  group.name = options.who ?? "somebody";

  const n = clay.slots.length;
  const geometry = new THREE.BufferGeometry();
  const colors = new Float32Array(n * 3);
  const wear = new Float32Array(n * 2);
  const paints = SLOTS.map((name) => new THREE.Color(one.colors[name]));
  for (let i = 0; i < n; i++) {
    const c = paints[clay.slots[i]];
    const s = clay.shades[i];
    colors.set([c.r * s, c.g * s, c.b * s], i * 3);
    wear.set([clay.slots[i] === S.glass ? 1 : 0, clay.warms[i]], i * 2);
  }
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(clay.points, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(clay.normals, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("wear", new THREE.BufferAttribute(wear, 2));
  geometry.setAttribute("skinIndex", new THREE.Uint8BufferAttribute(clay.bones, 4));
  geometry.setAttribute("skinWeight", new THREE.Float32BufferAttribute(clay.weights, 4));
  // The lantern is the last piece and can be left out.
  const split = clay.index.findIndex((v) => v >= clay.lampFrom);
  geometry.setIndex(clay.index);
  const material = options.material ?? dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 }), { person: true });
  const mesh = new THREE.SkinnedMesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.castShadow = mesh.receiveShadow = true;
  const inverses = bones.map((bone) => new THREE.Matrix4().makeTranslation(bone.position.clone().negate()));
  inverses[B.lamp].identity();
  inverses[B.tool].identity();
  group.add(mesh);
  mesh.bind(new THREE.Skeleton(bones, inverses), new THREE.Matrix4());

  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTexture(), color: LAMP, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  glow.scale.setScalar(0.62);
  glow.visible = false;
  bones[B.lamp].add(glow);
  glow.position.y = -0.17;
  const bulb = pointLight ? new THREE.PointLight(LAMP, 0, 9, 1.7) : undefined;
  if (bulb) {
    if (material.userData.dress) material.userData.dress.lampSelf.value = 0.3; // the real light does the rest
    bones[B.lamp].add(bulb);
    bulb.position.y = -0.17;
  }

  const nodes = { left: new THREE.Group(), right: new THREE.Group(), both: new THREE.Group() };
  group.add(nodes.left, nodes.right, nodes.both);
  const held = {};
  let isShown = false;
  let light = 0;
  let shown;
  let eyes;
  let aimAt;
  let travel;
  const before = new THREE.Vector3(Infinity);
  let measured = 0;
  const flicker = dice(one.seed)() * 90;
  const point = (goal, out) => (goal.head ? goal.head(out) : goal.userData?.person ? goal.userData.person.head(out) : goal.isObject3D ? goal.getWorldPosition(out) : out.copy(goal));

  const lantern = {
    get light() { return light; },
    set light(v) { light = v; if (v > 0) isShown = true; },
    get visible() { return isShown; },
    set visible(v) { isShown = v; if (!v) light = 0; },
    color: material.userData.dress?.lampColor.value ?? LAMP.clone(),
    pointLight: bulb,
    /** Where the flame is in the world. */
    position: (out = new THREE.Vector3()) => bones[B.lamp].localToWorld(out.set(0, -0.17, 0)),
  };

  const person = {
    who: options.who, group, mesh, material, lantern, rig, height: one.height, colors: one.colors,
    /** Metres a second for steps on the spot. Leave it undefined and the group itself is measured. */
    speed: undefined,
    pose(name, k = 1, { seconds = 0.55, seat } = {}) {
      if (!POSES[name]) throw new Error(`No pose is called ${name}`);
      if (seat !== undefined) rig.seat = seat;
      const top = rig.layers.at(-1);
      if (top.name === name) top.goal = k;
      else {
        if (name === "walk") rig.phase = 0.86;
        rig.layers.push({ name, w: 0, k, goal: k, seconds });
      }
      return person;
    },
    over(name, k = 1, { seconds = 0.5 } = {}) {
      for (const layer of rig.above) layer.leaves = layer.name !== name;
      if (!name) return person;
      const old = rig.above.find((layer) => layer.name === name);
      if (old) Object.assign(old, { goal: k, seconds });
      else rig.above.push({ name, w: 0, k, goal: k, seconds });
      return person;
    },
    lookAt(goal) { eyes = goal ?? undefined; return person; },
    reachFor(goal) { aimAt = goal ?? undefined; return person; },
    go(x, z, speed = 1.1 * Math.sqrt(J.hip / 0.86)) {
      travel?.done(false);
      return new Promise((done) => { travel = { x, z, speed, v: 0, done }; person.pose("walk"); });
    },
    hold(object, hand = "right") {
      const old = held[hand];
      if (old) nodes[hand].remove(old);
      held[hand] = object ?? undefined;
      if (object) nodes[hand].add(object);
      return old;
    },
    hand(side, out = new THREE.Vector3()) { return group.localToWorld(rig.palm(side === "left" ? 1 : -1, out)); },
    head(out = new THREE.Vector3()) { return bones[B.head].localToWorld(out.set(0, J.skull * 0.75, 0)); },
    update(dt) {
      if (travel) {
        const [dx, dz] = [travel.x - group.position.x, travel.z - group.position.z];
        const way = Math.hypot(dx, dz);
        travel.v += clamp(Math.min(travel.speed, 0.25 + way * 1.6) - travel.v, -dt * 2.4, dt * 2.4);
        const s = Math.min(way, travel.v * dt);
        if (way > 0.02) {
          const goal = Math.atan2(dx, dz);
          const off = ((goal - group.rotation.y + Math.PI * 3) % TAU) - Math.PI;
          group.rotation.y += off * (1 - Math.exp(-dt * 6));
          group.position.x += (dx / way) * s;
          group.position.z += (dz / way) * s;
        } else {
          const { done } = travel;
          travel = undefined;
          person.pose("stand", 1, { seconds: 0.45 });
          done(true);
        }
      }
      group.updateMatrixWorld();
      const at = vA.setFromMatrixPosition(group.matrixWorld);
      if (dt > 0 && before.x !== Infinity) {
        const v = Math.hypot(at.x - before.x, at.z - before.z) / dt / group.scale.x;
        measured = v < 12 ? mix(measured, v, 1 - Math.exp(-dt * 9)) : measured;
      }
      before.copy(at);
      rig.pace = person.speed ?? (measured > 0.04 ? measured : 1.1 * Math.sqrt(J.hip / 0.86));

      rig.lampK += ((isShown ? 1 : 0) - rig.lampK) * (1 - Math.exp(-dt * 7));
      for (const [key, is] of [["holdL", held.left || held.both], ["holdR", held.right || held.both], ["holdBoth", held.both]]) rig[key] += ((is ? 1 : 0) - rig[key]) * (1 - Math.exp(-dt * 8));

      rig.eye.w += ((eyes ? 1 : 0) - rig.eye.w) * (1 - Math.exp(-dt * 5));
      if (eyes) {
        point(eyes, vB);
        group.worldToLocal(vB).sub(bones[B.head].position);
        vB.y -= J.skull;
        const k = 1 - Math.exp(-dt * 7);
        rig.eye.yaw += (Math.atan2(vB.x, vB.z) - rig.eye.yaw) * k;
        rig.eye.pitch += (-Math.atan2(vB.y, Math.hypot(vB.x, vB.z)) - rig.eye.pitch) * k;
      }
      const reaching = [...rig.layers, ...rig.above].find((l) => ["reach", "lift", "wave"].includes(l.name) && !l.leaves);
      const side = !reaching || reaching.name === "reach" ? rig.giving : reaching.name === "lift" ? rig.raises : rig.waves;
      for (const [key, s] of [["goalL", 1], ["goalR", -1]]) {
        const goal = (rig[key] ??= { at: new THREE.Vector3(), w: 0 });
        goal.w += ((aimAt && reaching && s === side ? reaching.w * reaching.k : 0) - goal.w) * (1 - Math.exp(-dt * 9));
        if (aimAt && s === side) { point(aimAt, vB); group.worldToLocal(vB); vB.y += 0.05; goal.w < 0.05 ? goal.at.copy(vB) : goal.at.lerp(vB, 1 - Math.exp(-dt * 12)); }
      }
      rig.update(dt);

      nodes.left.position.copy(rig.palm(1, vA));
      nodes.right.position.copy(rig.palm(-1, vA));
      nodes.both.position.copy(nodes.left.position).add(nodes.right.position).multiplyScalar(0.5);
      turnQ(qA, 0, rig.now[C.py] + rig.now[C.sy], 0);
      for (const node of Object.values(nodes)) node.quaternion.copy(qA);
      if (shown !== isShown) {
        shown = isShown;
        geometry.setDrawRange(0, isShown ? Infinity : split);
      }
      const t = rig.time * 1 + flicker;
      const live = light * (1 + 0.035 * Math.sin(t * 11.3) * Math.sin(t * 7.1) + 0.03 * Math.sin(t * 3.7));
      if (material.userData.dress) {
        material.userData.dress.lampLight.value = live;
        bones[B.lamp].updateWorldMatrix(false, false);
        lantern.position(material.userData.dress.lampAt.value);
      }
      glow.visible = live > 0.004;
      glow.material.opacity = Math.min(1, live) * 0.6;
      if (bulb) bulb.intensity = live * 1.5;
    },
    dispose() {
      geometry.dispose();
      if (!options.material) material.dispose();
      glow.material.dispose();
      group.removeFromParent();
    },
  };
  group.userData.person = person;
  person.update(0);
  return person;
}

// --------------------------------------------------------------------------------------------------------------- Plumb

/** A light with the shape of a plumb bob. It does not stand, it hangs in the air, and always points at the middle of the Earth. */
function createPlumb({ height = 0.34, seed = 3, pointLight = false } = {}) {
  const group = new THREE.Group();
  group.name = "plumb";
  const body = new THREE.Group();
  group.add(body);
  const k = height / 0.34;
  const lathe = (line, cols, rows) => {
    const at = curve(line);
    return new THREE.LatheGeometry(Array.from({ length: rows + 1 }, (_, i) => { const [y, r] = at(i / rows); return new THREE.Vector2(Math.max(0, r) * k, y * k); }), cols);
  };
  const glass = new THREE.MeshStandardMaterial({ color: "#1c4d86", roughness: 0.16, metalness: 0, emissive: "#ffb45c", emissiveIntensity: 1 });
  const fire = { value: 1 };
  glass.onBeforeCompile = (shader) => {
    shader.uniforms.uFire = fire;
    shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nvarying float vHigh;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvHigh = position.y;");
    shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vHigh; uniform float uFire;").replace("#include <emissivemap_fragment>", `
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(0.06 * k).toFixed(4)}, ${(-0.16 * k).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`);
  };
  const brass = dress(new THREE.MeshStandardMaterial({ color: "#d6a043", roughness: 0.42, metalness: 0.25 }), { carve: 0.2, grain: 0.6 });
  body.add(new THREE.Mesh(lathe([[-0.15, 0.012], [-0.1, 0.034], [-0.03, 0.062], [0.025, 0.07], [0.06, 0.052], [0.078, 0.026]], 28, 26), glass));
  body.add(new THREE.Mesh(lathe([[-0.2, 0.0005], [-0.17, 0.0075], [-0.145, 0.0165], [-0.14, 0.0165], [-0.138, 0.011]], 16, 12), brass));
  body.add(new THREE.Mesh(lathe([[0.066, 0.034], [0.07, 0.04], [0.082, 0.038], [0.088, 0.02], [0.108, 0.015], [0.114, 0.02], [0.122, 0.018], [0.126, 0.0005]], 20, 20), brass));
  const loop = new THREE.Mesh(new THREE.TorusGeometry(0.0125 * k, 0.0032 * k, 8, 20), brass);
  loop.position.y = 0.136 * k;
  body.add(loop);
  for (const child of body.children) child.castShadow = true;
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTexture(), color: LAMP, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.6 }));
  glow.scale.setScalar(0.62 * k);
  body.add(glow);
  // The string: a hair of light that goes up from the ring and fades.
  const string = new THREE.Mesh(new THREE.CylinderGeometry(0.0011 * k, 0.0017 * k, 0.34 * k, 5, 8, true), new THREE.MeshBasicMaterial({ color: "#ffd79a", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true }));
  const y = string.geometry.attributes.position;
  string.geometry.setAttribute("color", new THREE.Float32BufferAttribute(Array.from({ length: y.count }, (_, i) => { const v = clamp(0.5 - y.getY(i) / (0.34 * k)) ** 1.6; return [v, v, v]; }).flat(), 3));
  string.position.y = 0.318 * k;
  body.add(string);
  const bulb = pointLight ? new THREE.PointLight(LAMP, 2, 8, 1.7) : undefined;
  if (bulb) body.add(bulb);

  let light = 1;
  let [name, k1] = ["stand", 1];
  let eyes;
  let goal;
  let time = seed * 3.7;
  let travel;
  const last = new THREE.Vector3(Infinity);
  const [speed, tilt, off, want] = V(4);
  const node = new THREE.Group();
  body.add(node);
  const level = 1.25;
  const plumb = {
    who: "plumb", group, mesh: body, height,
    lantern: { get light() { return light; }, set light(v) { light = v; }, visible: true, pointLight: bulb, position: (out = new THREE.Vector3()) => body.getWorldPosition(out) },
    speed: undefined,
    /** Plumb hovers at 1.25 above its group. sit and sleep: low and dim. write: the tip draws. bow, wave, look, reach, lift as one would think. */
    pose(next, amount = 1) { name = next; k1 = amount; return plumb; },
    over(next, amount = 1) { if (next) plumb.pose(next, amount); return plumb; },
    lookAt(v) { eyes = v ?? undefined; return plumb; },
    reachFor(v) { goal = v ?? undefined; return plumb; },
    go(x, z, v = 1.2) { return new Promise((done) => { travel = { x, z, v, done }; }); },
    hold(object) { const old = node.children[0]; node.clear(); if (object) node.add(object); return old; },
    hand: (side, out = new THREE.Vector3()) => body.localToWorld(out.set(0, -0.2 * k, 0)),
    head: (out = new THREE.Vector3()) => body.getWorldPosition(out),
    update(dt) {
      time += dt;
      const t = time;
      if (travel) {
        const [dx, dz] = [travel.x - group.position.x, travel.z - group.position.z];
        const way = Math.hypot(dx, dz);
        const s = Math.min(way, Math.min(travel.v, way * 2 + 0.05) * dt);
        if (way > 0.01) { group.position.x += (dx / way) * s; group.position.z += (dz / way) * s; }
        else { const { done } = travel; travel = undefined; done(true); }
      }
      group.updateMatrixWorld();
      vA.setFromMatrixPosition(group.matrixWorld);
      if (dt > 0 && last.x !== Infinity) speed.lerp(vB.subVectors(vA, last).divideScalar(dt).clampLength(0, 6), 1 - Math.exp(-dt * 6));
      last.copy(vA);
      off.set(0.05 * wave(t, 0.7), level + 0.05 * wave(t, 1.3) + 0.02 * wave(t, 2.9), 0.05 * wave(t, 0.9, 1));
      let [rx, rz, dim] = [0.05 * wave(t, 1.1), 0.05 * wave(t, 0.8, 2), 1];
      if (name === "sleep" || name === "sit") { off.y = mix(level, name === "sleep" ? 0.3 : 0.75, k1) + 0.02 * wave(t, 0.8); dim = name === "sleep" ? 0.35 + 0.08 * wave(t, 0.9) : 1; }
      if (name === "bow") rx = 0.75 * k1;
      if (name === "wave") rz = 0.45 * k1 * wave(t, 7);
      if (name === "look") rx = -0.35 * k1;
      if (name === "lift") off.y += 0.5 * k1;
      if (name === "reach") off.z += 0.35 * k1;
      if (name === "sing") { off.y += 0.08 * wave(t, 1.57); dim = 1 + 0.25 * wave(t, 1.57); }
      if (name === "write") { off.x += k1 * (0.16 * wave(t, 0.8) + 0.02 * wave(t, 9)); off.z += 0.2 + 0.03 * wave(t, 7.3); off.y -= 0.12; rz = 0.12 * wave(t, 9); }
      if (goal) off.lerp(group.worldToLocal(point3(goal, want)).setY(want.y + 0.2 * k), k1);
      if (eyes) { group.worldToLocal(point3(eyes, want)).sub(off).normalize(); rx += 0.22 * want.z; rz -= 0.22 * want.x; }
      // The body stays behind when it flies, as a plumb bob does.
      vB.copy(speed).applyQuaternion(group.getWorldQuaternion(qA).invert());
      rx += clamp(vB.z * 0.2, -0.6, 0.6);
      rz -= clamp(vB.x * 0.2, -0.6, 0.6);
      const f = dt > 0 ? 1 - Math.exp(-dt * 5) : 1;
      body.position.lerp(off, f);
      tilt.x += (rx - tilt.x) * (dt > 0 ? 1 - Math.exp(-dt * 7) : 1);
      tilt.z += (rz - tilt.z) * (dt > 0 ? 1 - Math.exp(-dt * 7) : 1);
      body.rotation.set(tilt.x, t * 0.25, tilt.z);
      const live = light * dim * (1 + 0.03 * wave(t, 9));
      fire.value = live;
      glow.material.opacity = clamp(live) * 0.55;
      string.material.opacity = 0.7 * clamp(live);
      if (bulb) bulb.intensity = 2.2 * live;
    },
    dispose() { body.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); }); group.removeFromParent(); },
  };
  group.userData.person = plumb;
  plumb.update(0);
  return plumb;
}
const point3 = (goal, out) => (goal.head ? goal.head(out) : goal.userData?.person ? goal.userData.person.head(out) : goal.isObject3D ? goal.getWorldPosition(out) : out.copy(goal));

// ----------------------------------------------------------------------------------------------------------- many people

const FRAMES = 24;
const LIFTS = 4;
const MOVES = ["stand", "walk", "sit"];
/** All a kind of figure can do, as pictures of its bones: x bones, y time, z how high the lantern is, for each move. */
function bake(rig) {
  const [w, h, d] = [BONES * 3, FRAMES, LIFTS * MOVES.length];
  const data = new Uint16Array(w * h * d * 4);
  const lamps = new Float32Array(h * d * 3);
  const half = THREE.DataUtils.toHalfFloat;
  const m = new THREE.Matrix4();
  rig.lampK = 1;
  rig.pace = 1.15 * Math.sqrt(rig.J.hip / 0.86);
  MOVES.forEach((move, a) => {
    for (let l = 0; l < LIFTS; l++) {
      rig.layers = [{ name: move, w: 1, k: 1, goal: 1, under: true }];
      const k = l / (LIFTS - 1);
      rig.above = l ? [{ name: "lift", w: 1, k, goal: k }] : [];
      rig.swing = {};
      const seconds = move === "walk" ? rig.strideAt(rig.pace) / rig.pace : 8;
      rig.phase = 0;
      const dt = seconds / FRAMES;
      const parts = Math.ceil(dt / 0.03);
      for (let f = move === "walk" ? -2 * FRAMES : -FRAMES; f < FRAMES; f++) {
        if (f >= 0) rig.bones.forEach((bone, i) => {
          m.compose(bone.position, bone.quaternion, bone.scale);
          if (i !== B.lamp && i !== B.tool) m.multiply(mB.makeTranslation(rig.rest[i].clone().negate()));
          const e = m.elements;
          for (let row = 0; row < 3; row++) {
            const o = (((a * LIFTS + l) * h + f) * w + i * 3 + row) * 4;
            for (let c = 0; c < 4; c++) data[o + c] = half(e[c * 4 + row]);
          }
          if (i === B.lamp) lamps.set([m.elements[12], m.elements[13] - 0.17, m.elements[14]], ((a * LIFTS + l) * h + f) * 3);
        });
        for (let i = 0; i < parts; i++) rig.update(dt / parts);
      }
    }
  });
  const texture = new THREE.Data3DTexture(data, w, h, d);
  Object.assign(texture, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapT: THREE.RepeatWrapping, needsUpdate: true });
  return { texture, lamps, size: new THREE.Vector3(w, h, d), stride: rig.strideAt(rig.pace) };
}

const CROWD_PARS = /* glsl */ `
#ifndef CROWD
#define CROWD
precision highp sampler3D;
attribute vec2 aBones; attribute float aBlend; attribute vec3 aPaint;
attribute vec4 iPlace, iState, iLook; attribute vec2 iMore;
uniform sampler3D uMoves; uniform vec3 uMovesSize; uniform sampler2D uPaints; uniform vec2 uPaintsSize; uniform float uClock; uniform vec3 uLampLow, uLampHigh;
mat4 oneBone(float b, float time, float z) {
  vec3 at = vec3((b * 3. + .5) / uMovesSize.x, time + .5 / uMovesSize.y, (z + iState.w * ${(LIFTS - 1).toFixed(1)} + .5) / uMovesSize.z);
  float e = 1. / uMovesSize.x;
  vec4 r0 = texture(uMoves, at), r1 = texture(uMoves, at + vec3(e, 0., 0.)), r2 = texture(uMoves, at + vec3(2. * e, 0., 0.));
  return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
}
mat4 boneNow(float b) {
  float rest = fract(uClock * .125 + iLook.w);
  mat4 m = iMore.x > .5 ? oneBone(b, rest, ${(LIFTS * 2).toFixed(1)}) : iState.y < .99 ? oneBone(b, rest, 0.) : mat4(0.);
  if (iState.y > .01 && iMore.x < .5) { mat4 go = oneBone(b, iState.x, ${LIFTS.toFixed(1)}); m = iState.y > .99 ? go : m * (1. - iState.y) + go * iState.y; }
  return m;
}
// Far away one bone for each point is enough, and a lantern that hangs still.
#ifdef ROUGH
mat4 poseNow() { return boneNow(aBones.x); }
vec3 lampNow() { return mix(uLampLow, uLampHigh, iState.w); }
#else
vec3 lampNow() { return (boneNow(${B.lamp.toFixed(1)}) * vec4(0., -.17, 0., 1.)).xyz; }
mat4 poseNow() { mat4 m = boneNow(aBones.x); return aBlend > .996 ? m : m * aBlend + boneNow(aBones.y) * (1. - aBlend); }
#endif
vec3 turned(vec3 p) { float s = sin(iPlace.w), c = cos(iPlace.w); return vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); }
vec3 placed(vec3 p) { return turned(p * iLook.x * vec3(iLook.z, 1., iLook.z)) + iPlace.xyz; }
#endif
`;

export function createCrowd({ count, seed = 1, material, detail = 0.34, children = 0.14, lanterns = true, light = lanterns ? 1 : 0, lift = 0, kinds = 9 } = {}) {
  const group = new THREE.Group();
  group.name = "crowd";
  const r = dice(seed + 101);
  // Hand-picked shapes, so that no two next to each other look like brothers.
  const LOOKS = [
    { garment: "coat", hem: 0.3, head: "flat", hair: "short", beard: 0, scarf: false, belly: 0.1 },
    { garment: "dress", hem: 0.06, flare: 0.13, head: "scarf", hair: "none", beard: 0, scarf: false, apron: false },
    { garment: "jacket", hem: 0.78, flare: 0.03, head: "none", hair: "short", scarf: true, beard: 0 },
    { garment: "coat", hem: 0.4, flare: 0.1, head: "none", hair: "bob", scarf: true, beard: 0 },
    { garment: "dress", hem: 0.12, flare: 0.12, head: "none", hair: "bun", shawl: true, hunch: 0.7, beard: 0, scarf: false },
    { garment: "cloak", hem: 0.22, flare: 0.08, head: "hood", hair: "none", scarf: false, beard: 0 },
    { garment: "coat", hem: 0.45, head: "hat", hair: "short", beard: 1, belly: 0.9, scarf: false },
  ];
  const LOOKS_SMALL = [{ garment: "coat", hem: 0.5, flare: 0.12, head: "beanie", hair: "bob", scarf: true, beard: 0 }, { garment: "dress", hem: 0.4, flare: 0.16, head: "none", hair: "long", scarf: false, beard: 0 }];
  const few = Math.min(kinds, LOOKS.length + LOOKS_SMALL.length);
  const isSmall = (i) => i >= few - LOOKS_SMALL.length && children > 0;
  const models = Array.from({ length: few }, (_, i) => {
    const child = isSmall(i);
    const look = child ? LOOKS_SMALL[(i - few + LOOKS_SMALL.length) % 2] : LOOKS[i % LOOKS.length];
    const one = describe({ seed: seed + i * 17, child, look: { ...look, height: child ? [1.18, 1.04][i % 2] : [1.72, 1.64, 1.76, 1.66, 1.52, 1.7, 1.73][i % 7], satchel: false, colors: {} } });
    const clays = [detail, Math.min(detail, 0.21), Math.min(detail, 0.1), Math.min(detail, 0.04)].map((d) => carve(one, d).clay);
    const J = jointsOf(one);
    return { one, clays, J, move: bake(new Rig(one, J)), members: [], levels: [] };
  });

  const kindOf = new Uint8Array(count);
  const slotOf = new Uint32Array(count);
  const grown = models.map((_, i) => i).filter((i) => !isSmall(i));
  const small = models.map((_, i) => i).filter((i) => isSmall(i));
  for (let i = 0; i < count; i++) {
    const k = pick(small.length && r() < children ? small : grown, r());
    kindOf[i] = k;
    slotOf[i] = models[k].members.push(i) - 1;
  }

  // The outfits: one row of paint for each.
  const rows = 96;
  const paints = new Float32Array(rows * SLOTS.length * 4);
  const c = new THREE.Color();
  const hsl = {};
  for (let row = 0; row < rows; row++) {
    const { colors } = describe({ seed: seed * 3 + row * 5.3 });
    SLOTS.forEach((name, i) => {
      c.set(colors[name]);
      if (["coat", "accent", "trim", "legs"].includes(name)) c.setHSL((c.getHSL(hsl).h + (r() - 0.5) * 0.03 + 1) % 1, hsl.s * mix(0.75, 1.05, r()), hsl.l * mix(0.82, 1.12, r()));
      paints.set([c.r, c.g, c.b, 1], (row * SLOTS.length + i) * 4);
    });
  }
  const paintTexture = new THREE.DataTexture(paints, SLOTS.length, rows, THREE.RGBAFormat, THREE.FloatType);
  paintTexture.needsUpdate = true;

  const eye = { at: new THREE.Vector3(0, 1e6, 0), reach: 1000 };
  const clock = { value: 0 };
  const lampAll = { value: 1 };
  const glowPixels = { value: 1 };
  const names = ["place", "state", "look", "more"];
  const widths = [4, 4, 4, 2];
  for (const model of models) {
    const { clays, members, move } = model;
    const size = members.length;
    const rowsOf = () => widths.map((width) => new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, size) * width), width).setUsage(THREE.DynamicDrawUsage));
    const hang = (geometry, own) => ["iPlace", "iState", "iLook", "iMore"].forEach((name, i) => geometry.setAttribute(name, own[i]));
    const all = rowsOf();
    names.forEach((name, i) => (model[name] = all[i]));
    const uniforms = { uMoves: { value: move.texture }, uMovesSize: { value: move.size }, uPaints: { value: paintTexture }, uPaintsSize: { value: new THREE.Vector2(SLOTS.length, rows) }, uClock: clock, uLampLow: { value: new THREE.Vector3(...move.lamps) }, uLampHigh: { value: new THREE.Vector3(...move.lamps.slice((LIFTS - 1) * FRAMES * 3)) } };
    const [skin, roughSkin] = [false, true].map((isRough) => dress(material ? material.clone() : new THREE.MeshLambertMaterial(), {
      carve: 0.35, rim: 2.8,
      crowd: {
        isRough, uniforms, pars: CROWD_PARS,
        normal: "mat4 crowdPose = poseNow();\nvec3 objectNormal = turned(mat3(crowdPose) * normal);",
        position: `vec3 transformed = placed((crowdPose * vec4(position, 1.)).xyz);
          vRest = position; vWear = vec2(aPaint.x == ${S.glass.toFixed(1)} ? 1. : 0., aPaint.z); vSeed = iLook.w;
          vLampOn = iState.z; vLampAt = vLampOn > .001 ? (modelViewMatrix * vec4(placed(lampNow()), 1.)).xyz : vec3(0.);
          vColor.rgb = texture2D(uPaints, (vec2(aPaint.x, iLook.y) + .5) / uPaintsSize).rgb * aPaint.y;`,
      },
    }));
    const flat = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>\n${CROWD_PARS}`).replace("#include <begin_vertex>", "vec3 transformed = placed((poseNow() * vec4(position, 1.)).xyz);");
    };
    const depth = Object.assign(new THREE.MeshDepthMaterial(), { onBeforeCompile: flat, customProgramCacheKey: () => "people-crowd-depth" });
    const distance = Object.assign(new THREE.MeshDistanceMaterial(), { onBeforeCompile: flat, customProgramCacheKey: () => "people-crowd-far" });
    // The same figures four times, from fine to rough. Each one stands in the list that fits its size in the picture.
    for (const clay of clays) {
      const n = clay.slots.length;
      const geometry = new THREE.InstancedBufferGeometry();
      geometry.instanceCount = 0;
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(clay.points, 3));
      geometry.setAttribute("normal", new THREE.Float32BufferAttribute(clay.normals, 3));
      const [bones, blend, paint] = [new Uint8Array(n * 2), new Float32Array(n), new Float32Array(n * 3)];
      for (let i = 0; i < n; i++) {
        const [a, b] = [clay.weights[i * 4], clay.weights[i * 4 + 1]];
        bones.set([clay.bones[i * 4], clay.bones[i * 4 + 1]], i * 2);
        blend[i] = a / (a + b);
        paint.set([clay.slots[i], clay.shades[i], clay.warms[i]], i * 3);
      }
      geometry.setAttribute("aBones", new THREE.BufferAttribute(bones, 2));
      geometry.setAttribute("aBlend", new THREE.BufferAttribute(blend, 1));
      geometry.setAttribute("aPaint", new THREE.BufferAttribute(paint, 3));
      geometry.setIndex(lanterns ? clay.index : clay.index.slice(0, clay.index.findIndex((v) => v >= clay.lampFrom)));
      const own = rowsOf();
      hang(geometry, own);
      const mesh = new THREE.Mesh(geometry, clays.indexOf(clay) > 1 ? roughSkin : skin);
      Object.assign(mesh, { frustumCulled: false, customDepthMaterial: depth, customDistanceMaterial: distance });
      mesh.onBeforeRender = (renderer, scene, camera) => {
        // How many metres away somebody is one pixel per metre high.
        if (camera.isPerspectiveCamera) Object.assign(eye, { reach: renderer.domElement.height / (2 * Math.tan((camera.fov * Math.PI) / 360)) });
        else eye.reach = Infinity;
        eye.at.setFromMatrixPosition(camera.matrixWorld);
      };
      model.levels.push({ mesh, own, n: 0 });
      group.add(mesh);
    }
    if (lanterns) {
      // A light so far away that its glass is smaller than a pixel still has to be seen.
      const spots = new THREE.InstancedBufferGeometry();
      spots.instanceCount = size;
      spots.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
      spots.setIndex([0, 1, 2, 0, 2, 3]);
      hang(spots, all);
      const glow = new THREE.Mesh(spots, new THREE.ShaderMaterial({
        uniforms: { ...uniforms, uAll: lampAll, uPixels: glowPixels, uColor: { value: new THREE.Color("#ff9d3c") } },
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: `${CROWD_PARS.replace("attribute vec2 aBones; attribute float aBlend; attribute vec3 aPaint;", "").replace(/mat4 poseNow.*\n/g, "")}
          uniform float uAll, uPixels; varying vec2 vAt; varying float vOn;
          void main() {
            vAt = position.xy; vOn = iState.z * uAll;
            vec4 p = modelViewMatrix * vec4(placed((boneNow(${B.lamp.toFixed(1)}) * vec4(0., -.17, 0., 1.)).xyz), 1.);
            float size = max(.26, -p.z * uPixels);
            // The larger it is made, the weaker it gets, but never as weak as it would really be.
            vOn *= mix(1., .85, step(.27, size));
            p.xy += position.xy * size * step(.002, vOn); p.z += .08;
            gl_Position = projectionMatrix * p;
          }`,
        fragmentShader: `uniform vec3 uColor; varying vec2 vAt; varying float vOn;
          void main() { float d = max(0., 1. - length(vAt)); gl_FragColor = vec4(mix(uColor, vec3(1., .8, .48), pow(d, 6.)), vOn * (pow(d, 3.4) * .7 + pow(d, 12.))); 
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,
      }));
      glow.frustumCulled = false;
      glow.renderOrder = 5;
      glow.onBeforeRender = (renderer, scene, camera) => { glowPixels.value = camera.isPerspectiveCamera ? (5.5 * Math.tan((camera.fov * Math.PI) / 360) * 2) / renderer.domElement.height * Math.max(1, renderer.getPixelRatio() * 0.8) : 0.01; };
      model.glow = glow;
      group.add(glow);
    }
  }

  const speeds = new Float32Array(count);
  const paces = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const model = models[kindOf[i]];
    const s = slotOf[i];
    model.look.array.set([mix(0.93, 1.07, r()), Math.floor(r() * rows), mix(0.93, 1.09, r()), r()], s * 4);
    model.state.array.set([r(), 0, light, lift], s * 4);
    paces[i] = mix(0.92, 1.1, r());
  }
  /** Sorts everybody into the four lists. */
  function sort() {
    group.updateWorldMatrix(true, false);
    const at = group.worldToLocal(vA.copy(eye.at));
    const scale = group.matrixWorld.getMaxScaleOnAxis();
    // The lists change at these heights in pixels.
    const [near, far, tiny] = [(eye.reach * 1.7 * scale) / 230, (eye.reach * 1.7 * scale) / 72, (eye.reach * 1.7 * scale) / 36].map((d) => (d / scale) ** 2);
    for (const { levels, members, ...model } of models) {
      const from = names.map((name) => model[name].array);
      for (const level of levels) level.n = 0;
      for (let s = 0; s < members.length; s++) {
        const o = s * 4;
        const d = (from[0][o] - at.x) ** 2 + (from[0][o + 1] - at.y) ** 2 + (from[0][o + 2] - at.z) ** 2;
        const level = levels[d < near ? 0 : d < far ? 1 : d < tiny ? 2 : 3];
        const n = level.n++;
        for (let r = 0; r < 4; r++) for (let c = 0, w = widths[r]; c < w; c++) level.own[r].array[n * w + c] = from[r][s * w + c];
      }
      for (const { mesh, own, n } of levels) {
        mesh.geometry.instanceCount = n;
        mesh.visible = n > 0;
        for (const attribute of own) { attribute.clearUpdateRanges(); attribute.addUpdateRange(0, n * attribute.itemSize); attribute.needsUpdate = true; }
      }
      for (const name of names) model[name].needsUpdate = true;
    }
  }
  sort();

  return {
    group, count,
    meshes: models.flatMap(({ levels }) => levels.map(({ mesh }) => mesh)),
    set(i, { x, y, z, turn, walk, light: glow, lift: high, sit, size }) {
      const model = models[kindOf[i]];
      const s = slotOf[i] * 4;
      const { place, state } = model;
      if (x !== undefined) place.array[s] = x;
      if (y !== undefined) place.array[s + 1] = y;
      if (z !== undefined) place.array[s + 2] = z;
      if (turn !== undefined) place.array[s + 3] = turn;
      if (walk !== undefined) speeds[i] = walk;
      if (glow !== undefined) state.array[s + 2] = glow;
      if (high !== undefined) state.array[s + 3] = clamp(high);
      if (sit !== undefined) model.more.array[slotOf[i] * 2] = sit > 0.5 ? 1 : 0;
      if (size !== undefined) model.look.array[s] = size;
    },
    /** Which of the shapes i is, how tall, whether a child. */
    who(i) { const { one, look } = models[kindOf[i]]; return { kind: kindOf[i], child: one.child, height: one.height * look.array[slotOf[i] * 4] }; },
    lantern(i, out = new THREE.Vector3()) {
      const { move, place, state, look, more } = models[kindOf[i]];
      const s = slotOf[i] * 4;
      const go = state.array[s + 1] > 0.5;
      const sits = more.array[slotOf[i] * 2] > 0.5;
      const time = go && !sits ? state.array[s] : (clock.value * 0.125 + look.array[s + 3]) % 1;
      const o = (((sits ? 2 : go ? 1 : 0) * LIFTS + Math.round(state.array[s + 3] * (LIFTS - 1))) * FRAMES + (Math.floor(time * FRAMES) % FRAMES)) * 3;
      const [scale, wide, turn] = [look.array[s], look.array[s + 2], place.array[s + 3]];
      const [px, py, pz] = [move.lamps[o] * scale * wide, move.lamps[o + 1] * scale, move.lamps[o + 2] * scale * wide];
      return out.set(px * Math.cos(turn) + pz * Math.sin(turn) + place.array[s], py + place.array[s + 1], pz * Math.cos(turn) - px * Math.sin(turn) + place.array[s + 2]);
    },
    /** All lanterns together, 0 to 1, for a fade of the halos. */
    set glow(v) { lampAll.value = v; },
    /** Only those who are close cast one: a shadow of thousands costs more than the thousands. "all" for everybody. */
    shadows(on) { for (const { levels } of models) levels.forEach(({ mesh }, i) => { mesh.receiveShadow = Boolean(on); mesh.castShadow = Boolean(on) && (i < 2 || on === "all"); }); },
    update(dt) {
      clock.value += dt;
      const ease = 1 - Math.exp(-dt * 6);
      for (let i = 0; i < count; i++) {
        const { state, move } = models[kindOf[i]];
        const a = state.array;
        const s = slotOf[i] * 4;
        const v = speeds[i];
        const goal = v > 0.02 ? 1 : 0;
        if (a[s + 1] !== goal) { a[s + 1] += (goal - a[s + 1]) * ease; if (Math.abs(goal - a[s + 1]) < 0.01) a[s + 1] = goal; }
        if (a[s + 1] > 0) a[s] = (a[s] + (dt * Math.max(0.3, v) * paces[i]) / move.stride) % 1;
      }
      sort();
    },
    dispose() { for (const { levels, glow, move } of models) { for (const { mesh } of levels) { mesh.geometry.dispose(); mesh.material.dispose(); } glow?.geometry.dispose(); glow?.material.dispose(); move.texture.dispose(); } paintTexture.dispose(); group.removeFromParent(); },
  };
}
