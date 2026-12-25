// The other squares, out to the horizon: each of them a model of its own (model.js) with ten people, played by one mesh for all.
import * as THREE from "three";
import { cast, paint, scene } from "./stage.js";
import { createMarket, dice, KEEPS } from "./model.js";
import { COBBLES, LOOKS } from "./square.js";

const isSmall = Math.min(innerWidth, innerHeight) < 600;
export const COUNT = isSmall ? 150 : 300;
const random = dice(2026);
const WIDE = 12;
const state = new Float32Array(WIDE * COUNT * 4);
const texture = new THREE.DataTexture(state, WIDE, COUNT, THREE.RGBAFormat, THREE.FloatType);
texture.magFilter = texture.minFilter = THREE.NearestFilter;

const color = (text) => new THREE.Color(text).getRGB({}, THREE.SRGBColorSpace);
const COATS = ["#1f8a8c", "#b8402a", "#f0b321", "#d08a22", "#c4304a", "#2f6b3c", "#4b3860", "#5f8f3a", "#2d5f95", "#86aebc", "#d9694f", "#8a5230"];
const SKINS = ["#f0c4a2", "#e3a987", "#d79a74", "#c98860", "#a86b48", "#7a452c"];
const HATS = ["#d8472f", "#fbf3e2", "#f0b321", "#a4401d", "#e9c778", "#5a2d1a", "#f4eee6", "#2c1a14", "#24344f", "#eea42a"];
const WALLS = ["#f0c987", "#e58f77", "#8fb9b2", "#f6ead0", "#efdcb6", "#d9a08a"];
const ROOFS = ["#c4553a", "#8a4a3a", "#d0713f", "#5d7f93", "#2f7f78"];

/** The places: rings of squares around ours, never quite in order, more of them where the last look goes. */
export const spots = [];
export const LOOK = new THREE.Vector3(-0.62, 0, 0.52).normalize(); // towards the evening sun
{
  const step = 19;
  const found = [];
  for (let i = -26; i <= 26; i++) for (let j = -26; j <= 26; j++) {
    const x = (i + (j & 1) * 0.5) * step + (random() - 0.5) * 4.5, z = j * step * 0.87 + (random() - 0.5) * 4.5;
    const far = Math.hypot(x, z);
    if (far < 15.5) continue;
    // Nothing stands between us and the scale.
    const [ahead, beside] = [x * Math.sin(0.16) + z * Math.cos(0.16), x * Math.cos(0.16) - z * Math.sin(0.16)];
    if (ahead > 2 && ahead < 66 && Math.abs(beside) < 18) continue;
    // Nor in front of the hand.
    if (Math.hypot(x + LOOK.x * 27, z + LOOK.z * 27) < 17) continue;
    const along = (x * LOOK.x + z * LOOK.z) / far;
    // Everything close by, and a fan that opens towards the light.
    const cost = far * (along > 0.72 ? 0.62 : along > 0.45 ? 1.0 : 3.2);
    found.push({ x, z, cost, turn: random() * 6.28, far });
  }
  found.sort((a, b) => a.cost - b.cost);
  spots.push(...found.slice(0, COUNT));
}
export const markets = spots.map((_, i) => createMarket(i * 77 + 5));
const turns = spots.map(() => ({ at: random() * 6, speed: 0 }));

const HEAD = `
attribute vec4 spot, ring; attribute vec3 tintA, tintB, tintC;
uniform sampler2D state; uniform float facing; uniform vec2 close_;
vec4 told(float who, float market){ return texelFetch(state, ivec2(int(who + .5), int(market + .5)), 0); }
mat2 spun(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
`;
// Who stands on a square: a place on the inner or the outer ring, which turn against each other.
const FOLK = `
  if (more.y > .5) { vec3 heart = vec3(0., .92, .27); float d = length(vec3(spot.x, 0., spot.y) - eye); p = heart + (p - heart) * max(1., d * .0125); }
  vec4 me = told(ring.w, spot.z); float around = told(10., spot.z).x;
  colour = tintA * paint.r + tintB * paint.g + tintC * paint.b; deep.x = paint.a;
  float a = ring.y + around * ring.z;
  float low = 1. - me.x; p.y *= 1. - low * .07; p.y += me.y * (1. - me.y) * 2.2;
  float yaw = facing + sin(a) * .5 + spot.w * .5; p.xz = spun(yaw) * p.xz; n.xz = spun(yaw) * n.xz;
  p.xz += vec2(cos(a), sin(a)) * ring.x + spot.xy;
  own = vec3(me.x, more.y * me.x * 9., me.x * .55);
  if (abs(spot.z - close_.x) < .5 || abs(spot.z - close_.y) < .5) p = vec3(0., -90., 0.);
`;
// On the two squares one comes closest to, people are carved as ours are. tintA says where the part sits, tintB.x how large it is.
const CARVED = `
  vec4 me = told(ring.w, spot.z); float around = told(10., spot.z).x;
  colour = paint.rgb; deep.x = paint.a;
  float a = ring.y + around * ring.z;
  p = (p * tintB.x + tintA) * 1.12; p.y *= 1. - (1. - me.x) * .05; p.y += me.y * (1. - me.y) * 2.2;
  float yaw = facing + sin(a) * .5 + spot.w; p.xz = spun(yaw) * p.xz; n.xz = spun(yaw) * n.xz;
  p.xz += vec2(cos(a), sin(a)) * ring.x + spot.xy;
  own = vec3(me.x, 0., me.x * .55);
`;
// What stands still, and gets warm where somebody glad is near.
const STILL = `
  colour = tintA * paint.r + tintB * paint.g + tintC * paint.b; deep.x = paint.a;
  p.xz = spun(spot.w) * p.xz * ring.xy; n.xz = spun(spot.w) * n.xz; p.y *= ring.z;
  p.xz += spot.xy;
  float around = told(10., spot.z).x, sum = 0., close = 0.;
  for (int i = 0; i < 10; i++) {
    float k = float(i), isIn = step(5.5, k);
    float a = mix(k * 1.0472 + .5, (k - 6.) * 1.5708, isIn) + around * mix(1., -1., isIn);
    vec2 d = spotAt + vec2(cos(a), sin(a)) * mix(4.05, 1.95, isIn) - p.xz;
    float g = told(k, spot.z).x; float f = dot(d, d);
    sum += g * g / (1.4 + f * .8); close = max(close, g * smoothstep(9., .5, f));
  }
  own = vec3(close, 0., sum * 1.1);
`;
// The same, but on the rim of its square: ring.w says where.
const AROUND = STILL.replace("p.xz += spot.xy;", "p.xz += spot.xy + vec2(cos(ring.w), sin(ring.w)) * 6.28;");
export const uniforms = { state: { value: texture }, facing: { value: 0 }, close_: { value: new THREE.Vector2(-9, -9) } };

/** What stands on every square is only handed to the card for the squares that can be seen or throw a shadow into the picture. */
const herds = [];
const WIDTHS = { spot: 4, ring: 4, tintA: 3, tintB: 3, tintC: 3 }, STRIDE = 17;
/** Puts `count` of a thing on the stage. With `per` there are so many on every square, and `far` is a simpler body for the distance. */
function make(base, count, body, fill, { ground, own = {}, per, far } = {}) {
  const full = new Float32Array(count * STRIDE);
  for (let i = 0; i < count; i++) {
    const one = fill(i), tints = [one.a, one.b, one.c].flatMap((v) => (v ? [v.r, v.g, v.b] : [1, 1, 1]));
    full.set([...one.spot, ...one.ring, ...tints], i * STRIDE);
  }
  const skin = paint(own, { crowd: { head: HEAD, body: body.replaceAll("spotAt", "spot.xy"), uniforms }, ground });
  const parts = [base, far].filter(Boolean).map((shape) => {
    const geometry = new THREE.InstancedBufferGeometry(), data = new THREE.InstancedInterleavedBuffer(full.slice(), STRIDE);
    data.setUsage(THREE.DynamicDrawUsage);
    geometry.index = shape.index;
    for (const name of ["position", "normal", "paint", "more"]) geometry.setAttribute(name, shape.getAttribute(name));
    let at = 0;
    for (const [name, wide] of Object.entries(WIDTHS)) (geometry.setAttribute(name, new THREE.InterleavedBufferAttribute(data, wide, at)), (at += wide));
    geometry.instanceCount = count;
    const mesh = new THREE.Mesh(geometry, skin);
    mesh.frustumCulled = false;
    scene.add(cast(mesh));
    return { mesh, geometry, data };
  });
  if (per) herds.push({ full, per, parts });
  return parts[0].mesh;
}
/** The same thing with fewer corners: all that lie in one cell of a grid become one. */
function thin(shape, cell) {
  const { position, normal, paint, more } = shape.attributes, cells = new Map(), to = [], sums = [];
  for (let i = 0; i < position.count; i++) {
    const p = [position.getX(i), position.getY(i), position.getZ(i)], key = p.map((v) => Math.round(v / cell)).join();
    if (!cells.has(key)) (cells.set(key, sums.length), sums.push({ n: 0, p: [0, 0, 0], v: [0, 0, 0], c: [0, 0, 0, 0], m: [more.getX(i), 0, 0, 0] }));
    const sum = sums[(to[i] = cells.get(key))];
    sum.n++;
    p.forEach((v, m) => (sum.p[m] += v));
    [normal.getX(i), normal.getY(i), normal.getZ(i)].forEach((v, m) => (sum.v[m] += v));
    [paint.getX(i), paint.getY(i), paint.getZ(i), paint.getW(i)].forEach((v, m) => (sum.c[m] += v));
  }
  const index = [];
  for (let i = 0; i < shape.index.count; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => to[shape.index.getX(i + k)]);
    if (a !== b && b !== c && c !== a) index.push(a, b, c);
  }
  const out = new THREE.BufferGeometry();
  for (const [name, wide, of] of [["position", 3, (s) => s.p.map((v) => v / s.n)], ["normal", 3, (s) => new THREE.Vector3(...s.v).normalize().toArray()], ["paint", 4, (s) => s.c.map((v) => v / s.n)], ["more", 4, (s) => s.m]]) out.setAttribute(name, new THREE.Float32BufferAttribute(sums.flatMap(of), wide));
  out.setIndex(index);
  return out;
}

/** Turns a list of simple bodies into one with our attributes. weights says which of the three colours a part wears, mat what it is made of. */
function join(parts) {
  const position = [], normal = [], paint = [], more = [], index = [];
  for (const [geometry, weights, mat = 0, glow = 0] of parts) {
    const from = position.length / 3, g = geometry;
    position.push(...g.attributes.position.array);
    normal.push(...g.attributes.normal.array);
    for (let i = 0; i < g.attributes.position.count; i++) {
      const y = g.attributes.position.getY(i);
      paint.push(...weights, Math.min(1, 0.45 + Math.max(0, y) * 0.9));
      more.push(mat, glow, 0, 0);
    }
    for (const k of g.index ? g.index.array : Array.from({ length: g.attributes.position.count }, (_, k) => k)) index.push(k + from);
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  out.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  out.setAttribute("paint", new THREE.Float32BufferAttribute(paint, 4));
  out.setAttribute("more", new THREE.Float32BufferAttribute(more, 4));
  out.setIndex(index);
  return out;
}
const lathe = (points, around) => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), around);
const [A, B, C] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

export function buildCrowd(toys) {
  const pegOf = (round, high) => join([
    [lathe([[0, 0], [0.46, 0], [0.47, 0.1], [0.36, 0.6], [0.27, 1.0], [0.1, 1.14]], round), A],
    [new THREE.SphereGeometry(0.34, round, high).translate(0, 1.44, 0), B, 0],
    [lathe([[0.36, 1.5], [0.37, 1.56], [0.3, 1.78], [0.02, 1.88]], round), C],
    // Its little light shines a bit to all sides, or nobody would see it from up here.
    [new THREE.SphereGeometry(0.13, high, high - 1).translate(0, 0.92, 0.27), [0, 0, 0], 0, 1],
  ]);
  make(pegOf(isSmall ? 7 : 10, 6), COUNT * 10, FOLK, (i) => {
    const m = Math.floor(i / 10), k = i % 10, isIn = k >= 6;
    return { spot: [spots[m].x, spots[m].z, m, spots[m].turn * 0.12], ring: [isIn ? 1.95 : 4.05, isIn ? (k - 6) * 1.5708 : k * 1.0472 + 0.5, isIn ? -1 : 1, k], a: color(COATS[(i * 7 + m) % COATS.length]), b: color(SKINS[(i * 5 + m * 3) % SKINS.length]), c: color(HATS[(i * 3 + m * 5) % HATS.length]) };
  }, { per: 10, far: pegOf(6, 4) });
  // The carved ones: bodies and heads in new pairs, each with a thing in hand.
  const PAIRS = [["potter", "farmer"], ["fisher", "cobbler"], ["nora", "ida"], ["cobbler", "fisher"], ["beekeeper", "nora"], ["farmer", "potter"], ["baker", "amara"], ["ida", "beekeeper"], ["amara", "baker"], ["nora", "potter"]];
  const THINGS = ["loaf", "stool", "honey", "lamp", "jug", "hen", "fish", "fiddle", "boots", "loaf"];
  const carved = PAIRS.flatMap(([body, head], k) => {
    const { shoulder = 1.02, neck, chest = 0.89 } = LOOKS[body], small = body === "ida" ? 0.98 : 1;
    const place = (at, size) => (n) => ({ spot: [0, 0, 0, ((k * 7) % 5) * 0.12 - 0.24], ring: [k >= 6 ? 1.95 : 4.05, k >= 6 ? (k - 6) * 1.5708 : k * 1.0472 + 0.5, k >= 6 ? -1 : 1, k], a: { r: at[0], g: at[1], b: at[2] }, b: { r: size, g: n, b: 0 } });
    return [
      make(toys[`${body}.body`], 2, CARVED, place([0, 0, 0], small), { own: { chest, chestSize: 0.1, glad: 0.9, seed: k } }),
      make(toys[`${head}.head`], 2, CARVED, place([0, neck, 0], 1), { own: { face: 1, smile: 0.95, seed: k + 20 } }),
      make(toys[`${body}.arms`], 2, CARVED, place([0, shoulder, 0], 1), { own: { seed: k + 40 } }),
      make(toys[THINGS[k]], 2, CARVED, place([0, shoulder - 0.34, 0.54], 1), { own: { seed: k + 60 } }),
    ];
  });
  for (const mesh of carved) mesh.visible = false;
  // The board: a round one with a rim, on a foot, as ours.
  const rings = [];
  for (const r of [0, 1.05, 1.1, 3.0, 3.05, 5.2, 5.25, 7.2]) rings.push([r, r === 1.05 || r === 3.0 || r === 5.2 ? -0.05 : 0]);
  const boardOf = (rim, foot, rings) => {
    const board = join([
      [lathe([[7.2, -0.62], [7.42, -0.5], [7.46, -0.16], [7.3, 0], ...rings], rim), A],
      [lathe([[1.7, -5], [1.5, -4.7], [0.5, -4.2], [0.42, -1.6], [2.6, -0.62], [7.2, -0.62]], foot), B],
    ]);
    for (let i = 0; i < board.attributes.position.count; i++) board.attributes.paint.setW(i, board.attributes.position.getY(i) < -0.55 ? 0.35 : 1);
    return board;
  };
  make(boardOf(isSmall ? 26 : 40, 20, rings.reverse()), COUNT, STILL, (m) => ({ spot: [spots[m].x, spots[m].z, m, 0], ring: [1, 1, 1, 0], a: color(["#dcbd8e", "#d4b07c", "#e2c69c"][m % 3]), b: color("#8a5a34") }), { per: 1, far: boardOf(24, 9, [[7.2, 0], [0, 0]]), ground: { head: "", body: "vec2 bounds = length(p.xz) < 1.02 ? vec2(0., 1.02) : length(p.xz) < 3.02 ? vec2(1.02, 3.02) : length(p.xz) < 5.22 ? vec2(3.02, 5.22) : vec2(5.22, 7.3);" + COBBLES.body.replace("p.y + .33", "p.y + .30") + "if (p.y < -.64) { c = vec3(.30,.15,.065); metal = 0.; }" } });
  // Houses around the back, a tree or two, a striped roof.
  const block = new THREE.BoxGeometry(1.7, 1.7, 1.4).translate(0, 0.85, 0);
  const gable = new THREE.CylinderGeometry(1.12, 1.12, 1.62, 3, 1).rotateX(Math.PI / 2).rotateZ(Math.PI).scale(1.05, 0.78, 1);
  gable.computeVertexNormals();
  const house = join([[block, A], [gable.toNonIndexed().translate(0, 2.05, 0), B], [new THREE.BoxGeometry(0.36, 0.74, 0.08).translate(-0.4, 0.37, 0.7), C], ...[[0.38, 0.55], [0.38, 1.25], [-0.38, 1.25]].map(([x, y]) => [new THREE.BoxGeometry(0.3, 0.38, 0.06).translate(x, y, 0.7), [0.12, 0.16, 0.2]])]);
  house.computeVertexNormals();
  const HOUSES = 6;
  make(house, COUNT * HOUSES, AROUND, (i) => {
    const m = Math.floor(i / HOUSES), k = i % HOUSES, a = spots[m].turn + k * 0.42 + (k > 2 ? 0.5 : 0);
    return { spot: [spots[m].x, spots[m].z, m, -a - Math.PI / 2], ring: [0.8 + ((i * 13) % 7) * 0.05, 0.85, 0.75 + ((i * 11) % 9) * 0.07, a], a: color(WALLS[(i * 7) % WALLS.length]), b: color(ROOFS[(i * 5 + m) % ROOFS.length]), c: color(COATS[(i * 3) % COATS.length]) };
  }, { per: HOUSES });
  const tree = join([[lathe([[0.1, 0], [0.09, 0.6]], 6), C], [lathe([[0, 0.5], [0.6, 0.6], [0.3, 1.2], [0.42, 1.25], [0.02, 2.1]], 9), A]]);
  make(tree, COUNT * 3, AROUND, (i) => {
    const m = Math.floor(i / 3), a = spots[m].turn + [2.05, 3.6, 4.5][i % 3] + 0.6;
    return { spot: [spots[m].x, spots[m].z, m, i], ring: [1, 1, 0.8 + (i % 4) * 0.13, a], a: color(["#4f8a3f", "#7d9a3a", "#5f9a47"][i % 3]), c: color("#8a5230") };
  }, { per: 3 });
  // In the middle of each square lies what it has found.
  const heaps = KEEPS.map((name) => {
    const skin = paint({ glad: 1, lift: name === "silver" ? 0.5 : 0 }, { defines: { LIVELY: "" } });
    return [toys[name], thin(toys[name], 0.05)].map((shape) => {
      const mesh = new THREE.InstancedMesh(shape, skin, COUNT * 3);
      mesh.frustumCulled = false;
      mesh.count = 0;
      scene.add(mesh);
      return cast(mesh);
    });
  });

  const matrix = new THREE.Matrix4(), where = new THREE.Vector3(), way = new THREE.Quaternion(), big = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), lean = new THREE.Euler();
  const shown = spots.map(() => 0);
  const ball = new THREE.Sphere(new THREE.Vector3(), 9.5), NEAR = 75;
  let gathered = "";
  let beat = 0;
  const crowd = {
    isOn: false,
    /** Carved people for these two squares, or for none. */
    carve(...two) {
      uniforms.close_.value.set(two[0] ?? -9, two[1] ?? -9);
      for (const mesh of carved) {
        mesh.visible = two.length > 0;
        const spot = mesh.geometry.getAttribute("spot");
        two.forEach((m, i) => (spot.setX(i, spots[m].x), spot.setY(i, spots[m].z), spot.setZ(i, m)));
        spot.needsUpdate = true;
      }
    },
    /** Called whenever a square has found something for the first time: (index, kind). */
    onFound: () => {},
    found: spots.map(() => -1),
    get glad() {
      return markets.filter((_, m) => crowd.found[m] >= 0).length;
    },
    beat() {
      markets.forEach((market, m) => {
        const done = market.step();
        turns[m].speed = Math.min(1, turns[m].speed + done * 0.14);
        const { kind, many } = market.best();
        if (crowd.found[m] < 0 && many >= 5) {
          crowd.found[m] = kind;
          crowd.onFound(m, kind);
        }
      });
      beat++;
    },
    update(dt) {
      markets.forEach((market, m) => {
        market.fade(dt);
        turns[m].speed *= Math.exp(-dt * 0.55);
        turns[m].at += dt * turns[m].speed * 0.5;
        const at = m * WIDE * 4;
        market.people.forEach((one, i) => ((state[at + i * 4] = one.glad), (state[at + i * 4 + 1] = one.hop)));
        state[at + 40] = turns[m].at;
        shown[m] += ((crowd.found[m] >= 0 ? 1 : 0) - shown[m]) * Math.min(1, dt * 3);
      });
      texture.needsUpdate = true;
    },
    /** Before every picture: which squares can be seen, and which of them are close enough for all their corners. */
    gather(eyes, from) {
      const seen = [];
      spots.forEach((one, m) => {
        ball.center.set(one.x, 0, one.z);
        if (eyes.some((eye) => eye.intersectsSphere(ball))) seen.push({ m, far: Math.hypot(one.x - from.x, from.y, one.z - from.z) });
      });
      const lists = [seen.filter((one) => one.far < NEAR), seen.filter((one) => one.far >= NEAR)].map((list) => list.map(({ m }) => m));
      const said = lists.map((list) => list.join()).join(";");
      if (said !== gathered) {
        gathered = said;
        for (const { full, per, parts } of herds) parts.forEach(({ mesh, geometry, data }, i) => {
          const list = parts.length > 1 ? lists[i] : lists.flat(), size = per * STRIDE;
          list.forEach((m, n) => data.array.set(full.subarray(m * size, (m + 1) * size), n * size));
          data.clearUpdateRanges();
          data.addUpdateRange(0, list.length * size);
          data.needsUpdate = true;
          geometry.instanceCount = list.length * per;
          mesh.visible = list.length > 0;
        });
      }
      heaps.forEach((pair, kind) => pair.forEach((mesh, i) => {
        let n = 0;
        for (const m of lists[i]) {
          if (crowd.found[m] !== kind || shown[m] < 0.02) continue;
          for (let k = 0; k < 3; k++) {
            const a = k * 2.1 + m, size = shown[m] * [4.4, 3.2, 2.7][k];
            where.set(spots[m].x + Math.cos(a) * 0.62, 0.5 + (k === 0 ? 0.6 : 0), spots[m].z + Math.sin(a) * 0.62);
            mesh.setMatrixAt(n++, matrix.compose(where, kind === 2 ? way.setFromEuler(lean.set([1.1, 0.12, 0.3][k], a, 0)) : way.setFromAxisAngle(up, a + m), big.setScalar(size)));
          }
        }
        mesh.count = n;
        if (n) mesh.instanceMatrix.needsUpdate = true;
      }));
    },
  };
  crowd.update(0.01);
  return crowd;
}
