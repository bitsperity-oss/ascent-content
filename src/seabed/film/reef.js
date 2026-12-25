// The floor of the lagoon with what grows and swims there, and the shore into which it rises.
import * as THREE from "three";
import { smooth } from "../../../shared/together/film.js";
import { ball, between, blend, egg, join, limb, many, noise3, place, random, reseed, rough, skin } from "./nets.js";
import { isSmall, matter, scene, world } from "./stage.js";

const step = (a, b, x) => smooth((x - a) / (b - a));
/** Height of the ground. The sea stands at 0, the stone lies at 0 / 0, and the village sits on the slope behind it. */
export function ground(x, z) {
  const line = -z + 1.6 * noise3(x * 0.07, 2, 3) + x * x * 0.009;
  const flank = Math.max(0, Math.hypot(x * 0.8, (z - 5) * 0.5) - 9);
  let y = -4 + 0.13 * noise3(x * 0.16, 1, z * 0.16) + 0.08 * noise3(x * 0.5, 4, z * 0.5);
  y += (Math.min(1.1, flank * 0.08) * (0.6 + 0.4 * noise3(x * 0.11, 8, z * 0.11)) - Math.max(0, z - 14) * 0.05) * step(9, 4, line);
  y += step(5, 14, line) * 4.5 + step(12, 20, line) * 0.9;
  const up = Math.max(0, line - 17);
  y += (up * up) / (up + 6) * 0.8 * (1 - 0.35 * step(24, 60, up)) + step(20, 120, up) * (46 + 34 * noise3(x * 0.014, 6, z * 0.014) - Math.abs(x) * 0.05);
  y += step(18, 24, line) * 0.35 * noise3(x * 0.3, 5, z * 0.3);
  return y;
}

function floor() {
  const [nx, nz] = isSmall ? [150, 190] : [230, 300];
  const g = new THREE.PlaneGeometry(1, 1, nx, nz);
  const p = g.getAttribute("position");
  const lay = () => {
    for (let i = 0; i < p.count; i++) {
      const [u, v] = [(i % (nx + 1)) / nz * (nz / nx) * 2 - 1, Math.floor(i / (nx + 1)) / nz];
      const x = u * 24 + u ** 3 * Math.abs(u) * 200;
      const z = 44 - v * 92 - v ** 5 * 190;
      p.setXYZ(i, x, ground(x, z), z);
    }
    g.computeVertexNormals();
    p.needsUpdate = true;
    g.getAttribute("normal").needsUpdate = true;
  };
  g.index.array.reverse();
  lay();
  g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(p.count * 3).fill(1), 3));
  const mesh = new THREE.Mesh(g, matter({
    fragment: `
float a = n2(at.xz * .013), b = n2(at.xz * .061 + .4), d = n2(at.xz * .45), e = n2(at.xz * 2.7), y = at.y;
vec3 sand = vec3(.80, .73, .60) * (.86 + .16 * b + .10 * d) * (.90 + .16 * e);
// Ripples that the swell has drawn
float rip = sin(dot(at.xz, vec2(.35, .94)) * 15. + b * 14. + d * 5.);
float under = smoothstep(.2, -1.2, y);
n = normalize(n + vec3(.35, 0., .94) * cos(dot(at.xz, vec2(.35, .94)) * 15. + b * 14. + d * 5.) * .22 * under * smoothstep(26., 4., length(at.xz - eye.xz)) + vec3(d - .5, 0., e - .5) * .25);
sand *= 1. - .10 * under * (.5 - .5 * rip);
float grass = smoothstep(.56, .68, b * .7 + a * .4 + d * .12) * smoothstep(-1.5, -3., y) * smoothstep(3., 8., length(at.xz));
sand = mix(sand, vec3(.10, .22, .12) * (.6 + e), grass * .75);
float wet = smoothstep(.75, .1, y) * smoothstep(-.3, .0, y); shine = wet * .5; sand *= 1. - wet * .46; sand *= mix(1., .82, smoothstep(-1.2, .0, y));
float green = smoothstep(1.1, 2.2, y + (d - .5) * 1.6 + (b - .5) * 2.);
vec3 land = mix(vec3(.24, .33, .09), vec3(.42, .44, .14), smoothstep(.3, .8, b * .6 + e * .4)) * (.7 + .5 * d);
land = mix(land, vec3(.62, .47, .30) * (.8 + .3 * d), smoothstep(.60, .72, n2(at.xz * .035 + .7) + (e - .5) * .1) * smoothstep(15., 9., y));
vec3 wood = mix(vec3(.05, .15, .05), vec3(.20, .34, .08), smoothstep(.25, .8, d * .6 + e * .5)) * (.55 + .7 * b);
land = mix(land, wood, smoothstep(12., 18., y + b * 5.));
c = mix(sand, land, green);
if (y > 11.) n = normalize(n + vec3(d - .5, .2, n2(at.xz * .45 + .3) - .5) * 1.5 * smoothstep(12., 18., y));
soft = green * .25;`,
  }));
  mesh.frustumCulled = false;
  mesh.lay = lay;
  mesh.renderOrder = 5; // last, because most of it lies behind something
  return mesh;
}

/** The stone: a thick, hewn wheel of limestone. Its axis is z. */
export const STONE = { R: 1.5, hole: 0.29, half: 0.2 };
export function wheel(rest = 0) {
  const [around, across] = isSmall ? [150, 44] : [260, 72];
  const { R, hole, half } = STONE;
  const [points, colors, faces] = [[], [], []];
  for (let i = 0; i < around; i++) {
    const a = (i / around) * Math.PI * 2;
    const edge = R * (1 + 0.05 * noise3(Math.cos(a) * 1.6, Math.sin(a) * 1.6, 3) + 0.02 * noise3(Math.cos(a) * 5, Math.sin(a) * 5, 9) + rest * 0.12 * noise3(Math.cos(a) * 3, Math.sin(a) * 3, 21));
    const inner = hole * (1 + 0.08 * noise3(Math.cos(a) * 2, Math.sin(a) * 2, 30));
    for (let j = 0; j < across; j++) {
      const b = (j / across) * Math.PI * 2;
      const box = (v) => Math.sign(v) * Math.abs(v) ** 0.42;
      const k = 0.5 + 0.5 * box(Math.cos(b));
      const r = inner + (edge - inner) * k;
      const thick = half * (1.12 - 0.42 * k) * box(Math.sin(b));
      let [x, y, z] = [Math.cos(a) * r, Math.sin(a) * r, thick];
      const d = 0.05 * rough(x * 2.1, y * 2.1, z * 2.1 + 5, 5) + rest * 0.16 * rough(x * 1.5 + 9, y * 1.5, z * 3, 3);
      const [nr, nz] = [Math.cos(b), Math.sin(b)];
      x += Math.cos(a) * nr * d;
      y += Math.sin(a) * nr * d;
      z += nz * d;
      points.push(x, y, z);
      colors.push(1, 1, 1);
      const [i2, j2] = [((i + 1) % around) * across, (j + 1) % across];
      faces.push(i * across + j, i2 + j, i2 + j2, i * across + j, i2 + j2, i * across + j2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(points), 3));
  g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(colors), 3));
  g.setIndex(faces);
  g.computeVertexNormals();
  return g;
}
export const STONE_LOOK = `isStone = true;
float big = n3(loc * .19 + .2), mid = n3(loc * .62), fine = n3(loc * 2.3), pit = n3(loc * 3.7 + mid * .6 + .5);
c = mix(vec3(.80, .70, .54), vec3(.93, .87, .74), smoothstep(.30, .70, big + (fine - .5) * .3));
float vein = abs(fract(loc.y * 1.1 + loc.x * .55 + big * 2.6 + mid * .5) - .5); // the layers in which it once grew
c = mix(c, vec3(.66, .48, .32), smoothstep(.10, .0, vein) * .5);
c *= .80 + .26 * smoothstep(.18, .46, pit); c *= .84 + .32 * fine;
n = normalize(n + (vec3(n3(loc * 1.7 + .31), n3(loc * 1.7 + .77), n3(loc * 1.7 + .13)) - .5) * .85 + (vec3(n3(loc * 6. + .3), n3(loc * 6. + .7), n3(loc * 6. + .1)) - .5) * .5);
float rad = length(loc.xy);
self *= .55 + .45 * smoothstep(.22, .42, rad);
`;
export const age = { value: 1 };
function stone() {
  const mesh = new THREE.Mesh(wheel(), matter({
    uniforms: { age, tell: { value: 0 } },
    head: "uniform float age, tell;",
    fragment: `${STONE_LOOK}
float moss = smoothstep(.58, .72, big * .55 + mid * .5 + n.y * .10) * age;
c = mix(c, vec3(.32, .38, .20) * (.7 + .6 * fine), moss * .5);
c = mix(c, vec3(.74, .33, .42) * (.8 + .4 * fine), smoothstep(.62, .70, n3(loc * .5 + .55) + (fine - .5) * .16) * age * .75);
c = mix(c, vec3(.80, .74, .62), smoothstep(-.55, -1.25, loc.y + (mid - .5) * .8) * age * .6);
glow += vec3(1., .78, .42) * tell * (.05 + .9 * pow(1. - max(dot(n, normalize(eye - at)), 0.), 2.));`,
  }));
  mesh.frustumCulled = false;
  return mesh;
}

const CORAL = `
float up = clamp(n.y * .5 + .6, 0., 1.), g1 = n3(loc * 1.3 + kind.x * 3.1), g2 = n3(loc * 5.);`;
function corals() {
  reseed(77);
  const group = new THREE.Group();
  const res = isSmall ? 1.35 : 1;
  const spots = [];
  // Heads of rock left and right, an alley of sand between them that leads to the stone.
  const rocks = [];
  const lay = (x, z, size) => ground(x, z) < -0.75 - size * 1.15 && rocks.push([x, z, size]);
  for (const [x, z, s] of [[-4.6, -1.6, 1.35], [-6.4, 1.6, 1.0], [5.1, -2.6, 1.5], [7.0, 1.2, 0.9], [-2.9, -5.6, 1.1], [3.0, -6.8, 1.3], [-8.8, -3.2, 1.9], [10.2, -4.4, 2.0], [-4.9, 5.2, 0.55], [4.4, 3.6, 0.5], [-12.6, 2.4, 1.7], [13.4, 1.4, 1.6], [-0.4, -10.2, 1.0], [-7.9, 7.2, 0.8], [7.9, 6.6, 0.75], [-15, -6, 2.1], [16, -7, 2.2], [-6, -9.5, 1.6], [7, -10.5, 1.5]]) lay(x, z, s);
  for (let i = 0; i < 26; i++) {
    const a = random() * 6.283;
    const r = between(15, 34);
    const [x, z] = [Math.cos(a) * r, Math.sin(a) * r * 0.8 + 3];
    lay(x, z, between(0.7, 2.2));
  }
  const rock = skin((x, y, z) => blend(egg(x, y - 0.25, z, 1, 0.75, 0.85), egg(x - 0.7, y - 0.05, z + 0.3, 0.6, 0.45, 0.6), 0.4) + 0.24 * rough(x * 1.7, y * 1.7, z * 1.7, 4), [-1.5, -0.5, -1.4], [1.7, 1.4, 1.4], 0.085 * res);
  group.add(many(rock, matter({
    fragment: `float big = n2(at.xz * .23 + at.y * .1), mid = n3(loc * .55), fine = n3(loc * 2.2), tiny = n3(loc * 6.);
c = mix(vec3(.30, .24, .20), vec3(.46, .40, .30), mid);
c = mix(c, vec3(.60, .24, .34), smoothstep(.52, .62, mid + (fine - .5) * .4));
c = mix(c, vec3(.62, .44, .12), smoothstep(.55, .63, n3(loc * .7 + .4) + (fine - .5) * .3) * .9);
c = mix(c, vec3(.25, .42, .24), smoothstep(.54, .66, n3(loc * .43 + .8) + (tiny - .5) * .3) * .8);
c *= .45 + 1.0 * tiny; n = normalize(n + (vec3(n3(loc * 2.5 + .3), n3(loc * 2.5 + .7), n3(loc * 2.5 + .1)) - .5) * 1.5);
c *= .55 + .45 * smoothstep(-.4, .5, n.y);`,
  }), rocks.map(([x, z, s]) => place(x, ground(x, z) - 0.12 * s, z, { turn: random() * 6.28, size: [s * between(0.9, 1.2), s * between(0.8, 1.25), s] }))));

  /** Something that grows on the rocks and near them. */
  const sow = (count, near) => {
    const out = [];
    for (let tries = 0; out.length < count && tries < count * 30; tries++) {
      const [x0, z0, s] = rocks[Math.floor(random() ** 1.4 * rocks.length)];
      const a = random() * 6.283;
      const r = Math.sqrt(random()) * s * near;
      const [x, z] = [x0 + Math.cos(a) * r, z0 + Math.sin(a) * r];
      if (Math.abs(x) < 2.3 + Math.max(0, z) * 0.25 && z > -8 && z < 16) continue;
      if ([[-2.7, -5.6], [1.8, -4.7], [0.6, -6.4], [2.3, 4.9]].some(([a, b]) => Math.hypot(a - x, b - z) < 2.4)) continue;
      const y = ground(x, z) + Math.max(0, 0.86 * s * Math.sqrt(Math.max(0, 1 - (r / s) ** 2))) - 0.08;
      out.push([x, y, z]);
    }
    spots.push(...out);
    return out;
  };
  const PINK = [0.95, 0.34, 0.42], OCHRE = [0.93, 0.62, 0.16], LILAC = [0.62, 0.42, 0.88], MINT = [0.35, 0.72, 0.5], CREAM = [0.9, 0.78, 0.55], ORANGE = [0.98, 0.42, 0.14], BLUE = [0.3, 0.45, 0.9];
  const pick = (list) => list[Math.floor(random() * list.length)];
  const put = (geometry, material, list, size, tones, lean = 0.25) => {
    const kinds = [];
    const matrices = list.map(([x, y, z]) => {
      kinds.push(random(), ...pick(tones));
      return place(x, y, z, { turn: random() * 6.28, tilt: between(-lean, lean), size: between(...size) });
    });
    group.add(many(geometry, material, matrices, { kind: { size: 4, data: kinds } }));
  };
  const head = "attribute vec4 kind; varying_ vec4 kind_;".replace("attribute vec4 kind;", "\nattribute vec4 kind;\n");
  const pass = "kind_ = kind;";

  // Antlers
  const limbs = [];
  const grow = (x, y, z, dx, dy, dz, r, depth) => {
    const long = between(0.16, 0.3) * (0.7 + depth * 0.14);
    const [bx, by, bz] = [x + dx * long, y + dy * long, z + dz * long];
    limbs.push([x, y, z, bx, by, bz, r, r * 0.82]);
    if (depth === 0) return;
    for (let i = 0, n = depth > 2 ? 3 : 2; i < n; i++) {
      let [ex, ey, ez] = [dx + between(-0.85, 0.85), dy + between(-0.1, 0.6), dz + between(-0.85, 0.85)];
      const l = Math.hypot(ex, ey, ez);
      grow(bx, by, bz, ex / l, ey / l, ez / l, r * 0.84, depth - 1);
    }
  };
  for (const [a, b] of [[0.3, 0.4], [-0.4, 0.2], [0.1, -0.5]]) grow(0, 0, 0, a, 0.8, b, 0.05, 3);
  const antler = skin((x, y, z) => limbs.reduce((d, l) => blend(d, limb(x, y, z, ...l), 0.03), 9), [-0.95, -0.05, -0.95], [0.95, 1.2, 0.95], 0.046 * res, (x, y, z) => Array(3).fill(0.55 + 0.6 * Math.min(1, Math.hypot(x, y, z) / 1.0)));
  put(antler, matter({ head, vertex: pass, fragment: "c *= kind_.yzw; float tip = smoothstep(.95, 1.15, tone.r); c = mix(c, vec3(.95, .92, .88), tip * .5); soft = .35; c *= .75 + .5 * n3(loc * 9.);" }), sow(isSmall ? 34 : 70, 1.25), [0.5, 1.0], [OCHRE, CREAM, LILAC, BLUE, PINK]);

  // Tables
  const table = skin((x, y, z) => {
    const r = Math.hypot(x, z);
    const plate = Math.max(Math.abs(y - 0.5 - 0.10 * r * r - 0.05 * noise3(x * 4, 1, z * 4)) - 0.046 - 0.014 * noise3(x * 14, y * 14, z * 14), r - 0.9 - 0.12 * noise3(x * 3, 2, z * 3));
    return blend(plate, limb(x, y, z, 0.05, 0, 0, 0, 0.52, 0, 0.16, 0.12), 0.18);
  }, [-1.1, -0.05, -1.1], [1.1, 0.75, 1.1], 0.052 * res, (x, y, z) => Array(3).fill(0.6 + 0.55 * Math.min(1, Math.hypot(x, z)) ** 3));
  put(table, matter({ head, vertex: pass, fragment: "c *= kind_.yzw * (.6 + .7 * n3(loc * 7.)); soft = .2; n = normalize(n + (vec3(n3(loc * 8.), 0., n3(loc * 8. + .5)) - .5) * .8);" }), sow(isSmall ? 10 : 20, 0.9), [0.7, 1.5], [CREAM, MINT, LILAC, OCHRE], 0.18);

  // Brains
  const brain = skin((x, y, z) => egg(x, y, z, 0.5, 0.42, 0.5) + 0.05 * noise3(x * 4, y * 4, z * 4), [-0.62, -0.1, -0.62], [0.62, 0.55, 0.62], 0.07 * res);
  put(brain, matter({ head, vertex: pass, fragment: `vec3 q = loc * 13. + (vec3(n3(loc * .8), n3(loc * .8 + .3), n3(loc * .8 + .6)) - .5) * 42.;
float maze = abs(sin(q.x + 1.7 * sin(q.y * .7)) * cos(q.z + 1.3 * sin(q.x * .5)) + .5 * sin(q.y * 1.3 + q.z));
float wall = smoothstep(.16, .5, maze); c = kind_.yzw * mix(.38, 1.05, wall); c = mix(c, vec3(.45, .85, .5) * .8, (1. - wall) * .4); n = normalize(n * (1. + wall));` }), sow(isSmall ? 26 : 52, 1.35), [0.5, 1.5], [OCHRE, MINT, CREAM, PINK]);

  // Pipes
  const pipes = [[0, 0, 0.62, 0.13], [0.24, 0.1, 0.42, 0.11], [-0.2, 0.15, 0.5, 0.12], [0.08, -0.24, 0.34, 0.1], [-0.16, -0.18, 0.27, 0.09]];
  const pipe = skin((x, y, z) => pipes.reduce((d, [px, pz, h, r]) => {
    const [ax, az] = [x - px - px * y * 0.5, z - pz - pz * y * 0.5];
    const ring = Math.max(Math.abs(Math.hypot(ax, az) - r * (0.85 + 0.25 * (y / h))) - 0.026, y - h, -y - 0.05);
    return blend(d, ring, 0.05);
  }, 9), [-0.5, -0.05, -0.5], [0.55, 0.72, 0.5], 0.04 * res, (x, y) => Array(3).fill(0.55 + 0.8 * Math.max(0, y)));
  put(pipe, matter({ head, vertex: pass, fragment: "c *= kind_.yzw * (.75 + .5 * n3(loc * 6.)); soft = .5;" }), sow(isSmall ? 12 : 26, 1.0), [0.6, 1.25], [ORANGE, LILAC, PINK]);

  // Fans, which lean with the swell
  const strands = [];
  const fork = (x, y, a, long, r, depth) => {
    const [bx, by] = [x + Math.sin(a) * long, y + Math.cos(a) * long];
    strands.push([x, y, bx, by, r]);
    if (depth) for (const turn of depth > 4 ? [-0.5, 0, 0.5] : [between(-0.55, -0.2), between(0.2, 0.55)]) fork(bx, by, a * 0.94 + turn, long * between(0.78, 0.98), r * 0.76, depth - 1);
  };
  fork(0, 0, 0, 0.2, 0.024, 5);
  const [fp, fn, fi] = [[], [], []];
  for (const [ax, ay, bx, by, r] of strands) {
    const [dx, dy] = [bx - ax, by - ay];
    const l = Math.hypot(dx, dy) || 1;
    const [ox, oy] = [(-dy / l) * r, (dx / l) * r];
    const s = fp.length / 3;
    fp.push(ax + ox, ay + oy, 0, ax - ox, ay - oy, 0, bx - ox * 0.8, by - oy * 0.8, 0, bx + ox * 0.8, by + oy * 0.8, 0);
    for (let i = 0; i < 4; i++) fn.push(0, 0, 1);
    fi.push(s, s + 1, s + 2, s, s + 2, s + 3);
  }
  const fan = new THREE.BufferGeometry();
  fan.setAttribute("position", new THREE.BufferAttribute(new Float32Array(fp), 3));
  fan.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(fn), 3));
  fan.setAttribute("color", new THREE.BufferAttribute(new Float32Array(fp.length).fill(1), 3));
  fan.setIndex(fi);
  put(fan, matter({ side: THREE.DoubleSide, head, vertex: `${pass} p.z += p.y * p.y * (.10 * sin(time * 1.1 + kind.x * 6.) + p.x * .2);`, fragment: "c = kind_.yzw * (.7 + .5 * loc.y); soft = .9;" }), sow(isSmall ? 14 : 30, 1.05), [0.8, 1.7], [PINK, LILAC, ORANGE, [0.85, 0.1, 0.25]], 0.1);
  return group;
}

// ---------------------------------------------------------------- fish

function fishBody() {
  const [long, round] = [16, 9];
  const [p, n, c, f] = [[], [], [], []];
  const high = (t) => 0.235 * Math.sin(Math.PI * Math.min(1, t * 1.02) ** 0.62) ** 0.8 * (1 - 0.72 * step(0.55, 1, t)) + 0.012;
  for (let i = 0; i <= long; i++) {
    const t = i / long;
    for (let j = 0; j < round; j++) {
      const a = (j / round) * Math.PI * 2;
      p.push(Math.cos(a) * high(t) * 0.42, Math.sin(a) * high(t), 0.5 - t * 0.86);
      n.push(Math.cos(a), Math.sin(a) * 0.45, 0);
      c.push(t, Math.sin(a), 0);
      if (i < long) f.push(i * round + j, i * round + ((j + 1) % round), (i + 1) * round + j, i * round + ((j + 1) % round), (i + 1) * round + ((j + 1) % round), (i + 1) * round + j);
    }
  }
  const fin = (points) => {
    const s = p.length / 3;
    for (const [y, z, t] of points) p.push(0, y, z), n.push(1, 0, 0), c.push(t, 0, 1);
    for (let i = 1; i < points.length - 1; i++) f.push(s, s + i, s + i + 1);
  };
  fin([[0, -0.3, 0.9], [0.05, -0.36, 1], [0.24, -0.6, 1.2], [0.06, -0.46, 1.1], [0, -0.45, 1.1], [-0.06, -0.46, 1.1], [-0.22, -0.58, 1.2], [-0.05, -0.36, 1]]);
  fin([[0.18, 0.18, 0.3], [0.34, 0.02, 0.45], [0.27, -0.16, 0.7], [0.1, -0.2, 0.75]]);
  fin([[-0.14, 0.02, 0.5], [-0.27, -0.1, 0.6], [-0.1, -0.2, 0.75]]);
  const g = new THREE.BufferGeometry();
  for (const [name, list] of [["position", p], ["normal", n], ["color", c]]) g.setAttribute(name, new THREE.BufferAttribute(new Float32Array(list), 3));
  g.setIndex(f);
  return g;
}
const FISH = isSmall ? 130 : 260;
function school() {
  reseed(1234);
  const kinds = [];
  const swim = [];
  for (let i = 0; i < FISH; i++) {
    // The large school goes through the stone, a few others mind their own business.
    const isSchool = i < FISH * 0.72;
    const tone = isSchool ? 0 : 1 + Math.floor(random() * 3);
    swim.push({ isSchool, way: random(), pace: isSchool ? between(0.92, 1.08) : between(0.6, 1.2), side: between(-1, 1), over: between(-1, 1), turn: random() * 6.28, size: isSchool ? between(0.13, 0.2) : between(0.14, 0.27), ring: [between(-9, 9), between(-3.2, -1.1), between(-7, 7), between(1.5, 4)], away: new THREE.Vector3() });
    kinds.push(tone, random());
  }
  const mesh = many(fishBody(), matter({
    side: THREE.DoubleSide,
    head: "\nattribute vec2 kind;\nvarying_ vec2 kind_;",
    vertex: `kind_ = kind; float wag = sin(time * 13. + kind.y * 40. + p.z * 6.) * (.5 - p.z) * (.5 - p.z) * .16; p.x += wag; n.z += wag * 2.;`,
    fragment: `float t = tone.r, h = tone.g, fin = tone.b;
vec3 back = vec3(.05, .22, .62), belly = vec3(.80, .92, .95), tail = vec3(1., .74, .06);
if (kind_.x > 2.5) { back = vec3(1., .35, .12); belly = vec3(1., .72, .42); tail = vec3(1., .9, .8); }
else if (kind_.x > 1.5) { back = vec3(.10, .12, .30); belly = vec3(.16, .30, .80); tail = vec3(1., .85, .1); }
else if (kind_.x > .5) { back = vec3(1., .80, .05); belly = vec3(1., .93, .45); tail = vec3(1., .82, .1); }
c = mix(belly, back, smoothstep(-.25, .35, h));
if (kind_.x < .5) c = mix(c, vec3(1., .80, .08), smoothstep(.12, .0, abs(h - .12)) * .9);
if (kind_.x > .5 && kind_.x < 1.5) c = mix(c, vec3(.06, .05, .08), smoothstep(.05, .03, abs(t - .20)) );
c = mix(c, tail, max(fin, smoothstep(.78, .92, t)));
c = mix(c, vec3(.01), smoothstep(.035, .02, length(vec2(t - .11, (h - .35) * .12))));
shine = .35 * (1. - fin); soft = fin * .5; c *= .8;`,
  }), swim.map(() => new THREE.Matrix4()), { kind: { size: 2, data: kinds } });
  const curve = new THREE.CatmullRomCurve3([[0, 0, 2.2], [0, 0, 0.7], [0, 0, 0], [0, 0, -0.7], [-0.4, 0.3, -3], [-3.4, 1.2, -4.6], [-6.2, 1.5, -1.6], [-5.6, 1.0, 1.4], [-2.8, 0.4, 3.0], [-0.6, 0.0, 3.4]].map((v) => new THREE.Vector3(...v)), true, "centripetal");
  curve.arcLengthDivisions = 400;
  const long = curve.getLength();
  const table = Array.from({ length: 401 }, (_, i) => curve.getPointAt(i / 400));
  const [at, to, m, up, flat, look] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Matrix4(), new THREE.Vector3(0, 1, 0), new THREE.Vector3(), new THREE.Vector3()];
  const spot = (u, out) => {
    const f = (((u % 1) + 1) % 1) * 400;
    const i = Math.floor(f);
    return out.copy(table[i]).lerp(table[i + 1], f - i);
  };
  mesh.fear = 0;
  mesh.update = (time, dt, frame) => {
    mesh.fear = Math.max(0, mesh.fear - dt * 0.7);
    swim.forEach((one, i) => {
      if (one.isSchool) {
        const u = one.way * 0.42 + (time * 0.95 * one.pace * 0.985) / long;
        const near = (v, out) => {
          spot(v, out);
          // Before the hole they draw together, behind it they spread out again.
          const wide = 0.13 + 0.62 * step(0.3, 2.6, out.length());
          out.x += one.side * wide + 0.12 * Math.sin(time * 0.8 + one.turn);
          out.y += one.over * wide * 0.75 + 0.06 * Math.sin(time * 1.1 + one.turn * 2);
          return out.applyMatrix4(frame);
        };
        near(u, at);
        near(u + 0.012, to);
      } else {
        const [x, y, z, r] = one.ring;
        const a = one.turn + (time * 0.33 * one.pace) / Math.sqrt(r);
        at.set(x + Math.cos(a) * r, y + 0.3 * Math.sin(a * 2 + one.turn), z + Math.sin(a) * r * 0.7);
        to.set(x + Math.cos(a + 0.05) * r, y + 0.3 * Math.sin((a + 0.05) * 2 + one.turn), z + Math.sin(a + 0.05) * r * 0.7);
      }
      if (mesh.fear > 0.01) {
        flat.copy(at).sub(world.stoneAt.value);
        const push = mesh.fear * 1.6 * Math.exp(-flat.length() * 0.35);
        one.away.lerp(flat.normalize().multiplyScalar(push), 1 - Math.exp(-dt * 9));
      } else one.away.multiplyScalar(Math.exp(-dt * 1.2));
      at.add(one.away);
      at.y = Math.min(at.y, world.sea.value - 0.4 - 0.3 * Math.abs(one.side));
      look.copy(at).sub(to.add(one.away)).negate();
      m.lookAt(look, flat.set(0, 0, 0), up);
      m.scale(flat.setScalar(one.size));
      m.setPosition(at);
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
  return mesh;
}

export function createReef() {
  const under = new THREE.Group();
  const land = floor();
  const wheel_ = stone();
  const fish = school();
  under.add(corals(), fish);
  scene.add(land, under, wheel_);
  const frame = new THREE.Matrix4();
  return {
    land,
    under,
    fish,
    stone: wheel_,
    /** Puts the stone somewhere and tells the light about it. */
    lay(x, y, z, turn, tilt, roll = 0) {
      wheel_.position.set(x, y, z);
      wheel_.rotation.set(tilt, turn, roll, "YXZ");
      wheel_.updateMatrixWorld();
      world.stoneAt.value.copy(wheel_.position);
      world.stoneTo.value.set(0, 0, 1).transformDirection(wheel_.matrixWorld);
      frame.copy(wheel_.matrixWorld);
    },
    update(time, dt) {
      if (under.visible) fish.update(time, dt, frame);
    },
  };
}
/** Small things that hang in the water and catch the light. */
export function createDust() {
  const count = isSmall ? 500 : 1400;
  reseed(9);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(Float32Array.from({ length: count * 3 }, () => random()), 3));
  const mesh = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: { ...world, pixel: { value: 900 }, wind: { value: new THREE.Vector3() } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `uniform float time, sea, pixel, isShade; uniform vec3 eye, wind; varying float a;
void main(){
  vec3 p = position; float s = fract(p.x * 91.7 + p.y * 13.);
  p = p * 14. + vec3(sin(time * .13 + s * 40.), sin(time * .1 + s * 90.), cos(time * .12 + s * 60.)) * .5 + wind;
  p = mod(p - eye, 14.) - 7. + eye;
  vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v;
  a = smoothstep(7., 3., -v.z) * smoothstep(.2, .9, -v.z) * step(p.y, sea - .1) * (.3 + .7 * s) * (1. - isShade);
  gl_PointSize = min(pixel * (.004 + .008 * s * s) / -v.z, 14.);
}`,
    fragmentShader: "varying float a; void main(){ vec2 d = gl_PointCoord - .5; float r = dot(d, d); if (r > .25) discard; gl_FragColor = vec4(vec3(.7, .95, 1.) * a * .32 * smoothstep(.25, .0, r), 0.); }",
  }));
  mesh.frustumCulled = false;
  scene.add(mesh);
  return mesh;
}
