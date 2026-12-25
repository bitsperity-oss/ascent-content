// Our square: the turned board on its scale, the houses, ten people of painted wood and the ten things they hold.
import * as THREE from "three";
import { clamp, follow, isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { GOODS, PEOPLE as NAMES } from "./model.js";
import { cast, HEAVY, paint, scene, world } from "./stage.js";

const { sin, cos, PI, abs } = Math;
export const items = [];
export const folk = [];

/** Gives a plain body the attributes of the carved ones. */
function dressed(geometry, colour, { mat = 0, shade = () => 1 } = {}) {
  const count = geometry.attributes.position.count, c = new THREE.Color(colour).getRGB({}, THREE.SRGBColorSpace);
  const tint = new Float32Array(count * 4), more = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    tint.set([c.r, c.g, c.b, shade(geometry.attributes.position, i)], i * 4);
    more[i * 4] = mat;
  }
  geometry.setAttribute("paint", new THREE.BufferAttribute(tint, 4));
  geometry.setAttribute("more", new THREE.BufferAttribute(more, 4));
  return geometry;
}

// ---------------------------------------------------------------- the board

export const COBBLES = {
  head: "uniform vec2 bounds;",
  body: `
  float r = length(p.xz), a = atan(p.z, p.x);
  vec2 rd = p.xz / max(r, .001), td = vec2(-rd.y, rd.x);
  float grain = n3(vec3(p.x, p.y * 6., p.z) * .9), fine = n3(p * vec3(3.1, 9., 3.1));
  if (bent.y > .8) {
    float inlay = min(r - bounds.x, bounds.y - r);
    if (inlay < .10) {
      c = vec3(.46,.24,.10) * (.75 + .5 * fine); rough = .5; coat = .7;
      n.xz += rd * (inlay < .03 ? (r - bounds.x < .05 ? -.5 : .5) : 0.); shade *= smoothstep(-.02, .05, inlay) * .7 + .3;
    } else {
      float tall = (bounds.y - bounds.x - .2) / max(1., floor((bounds.y - bounds.x - .2) / .36));
      float y = (r - bounds.x - .1) / tall, row = floor(y), f = fract(y);
      float mid = bounds.x + .1 + (row + .5) * tall, num = floor(6.28318 * mid / .47);
      float s = (a / 6.28318 + .5) * num + mod(row, 2.) * .5, id = mod(floor(s), num), g = fract(s), wide = 6.28318 * mid / num;
      float k1 = hash(vec2(id, row + bounds.x * 7.)), k2 = hash(vec2(row + 7.3, id + bounds.x));
      vec2 e = vec2((.5 - abs(g - .5)) * wide, (.5 - abs(f - .5)) * tall);
      e += (n2(p.xz * .9 + k1) - .5) * .03;
      float corner = length(max(vec2(.10) - e, 0.));
      float close = smoothstep(120., 40., length(at - eye));
      float gap = smoothstep(.072, .098, corner) * mix(.35, 1., close);
      vec2 fall = max(vec2(.10) - e, 0.) / .10 * close;
      n.xz += td * sign(g - .5) * fall.x * .62 + rd * sign(f - .5) * fall.y * .62 + (vec2(k1, k2) - .5) * .20 + (vec2(n2(p.xz * 1.7), n2(p.zx * 1.7 + .4)) - .5) * .28;
      vec3 stone = mix(vec3(.40,.275,.165), vec3(.58,.45,.31), k1);
      stone = mix(stone, vec3(.46,.22,.14), step(.80, k2) * .55); stone = mix(stone, vec3(.27,.32,.32), step(k2, .14) * .5);
      c = stone * (.82 + .3 * fine) * (.9 + .2 * grain);
      c = mix(c, vec3(.17,.10,.055), gap); shade *= mix(1., .42, gap) * (1. - .22 * max(fall.x, fall.y)); rough = mix(.5, .95, gap); coat = mix(.75, .05, gap);
      n = normalize(n);
    }
  } else {
    float band = abs(p.y + .33);
    vec3 wood = vec3(.52,.29,.12) * (.62 + .5 * n3(vec3(a * 2.4, p.y * 5., .3)) + .25 * fine);
    c = wood; rough = .42; coat = .9;
    if (band < .13) { float w = fract(a * 15.915); c = w < .5 ? vec3(.62,.10,.055) : vec3(.84,.70,.46); c *= .85 + .3 * grain; }
    if (abs(band - .13) < .02) { c = vec3(.72,.44,.14); metal = 1.; rough = .3; }
  }
  n = normalize(n);`,
};
export const rings = [];
const board = new THREE.Group();
scene.add(board);
const topOf = (from, to, last) => {
  const low = -0.06, edge = 0.035;
  const profile = last ? [[to - 0.12, -0.72], [to, -0.6], [to + 0.03, -0.5], [to + 0.03, -0.14], [to, -0.05], [to - 0.06, 0], [from + edge, 0], [from, low]] : [[to, low], [to - edge, 0], [from + edge, 0], [Math.max(0, from), from ? low : 0]];
  return dressed(new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 128), "#d9b98c");
};
export const EDGE = 7.7;
for (const [from, to] of [[0, 1.02], [1.02, 3.02], [3.02, 5.22], [5.22, EDGE]]) {
  const ring = new THREE.Mesh(topOf(from, to, to === EDGE), paint({ bounds: new THREE.Vector2(from, to) }, { ground: COBBLES }));
  ring.userData.turn = 0;
  board.add(ring);
  ring.renderOrder = 1;
  rings.push(ring);
  if (to === EDGE) cast(ring);
}
const under = new THREE.Mesh(dressed(new THREE.CylinderGeometry(EDGE - 0.1, 2.2, 0.2, 96, 1).translate(0, -0.8, 0), "#7a4a26", { mat: 1, shade: () => 0.4 }), paint());
board.add(cast(under));

// The table: old planks, wide as a country.
const table = new THREE.Mesh(dressed(new THREE.PlaneGeometry(2600, 2600).rotateX(-PI / 2).translate(0, -5, 0), "#8a5a34"), paint({}, { ground: { head: "", body: `
  vec2 t = mat2(.94, -.342, .342, .94) * p.xz; float plank = floor(t.x / 9.), f = fract(t.x / 9.);
  float k = hash(vec2(plank, 4.)), z = t.y + k * 200.;
  float far_ = length(p.xz - eye.xz), near_ = smoothstep(260., 60., far_);
  float years = n2(vec2(t.x * .035 + k * 3., z * .0026)), fine = n2(vec2(t.x * .4, z * .012 + k)), knot = n2(vec2(t.x * .02 + k, z * .008));
  c = mix(vec3(.33,.165,.07), vec3(.56,.32,.15), smoothstep(.25, .75, years)) * (.78 + .4 * k) * mix(1., .72 + .55 * fine, near_);
  c *= 1. - smoothstep(.72, .8, knot) * .3;
  float gap = smoothstep(.012, .004, min(f, 1. - f)) * near_; c *= 1. - gap * .85;
  n = normalize(n + vec3((fine - .5) * .12 * near_, 0., (years - .5) * .1)); rough = .30 + .2 * fine; coat = .9; shade = 1.;` }, defines: { TABLE: "" } }));
// What lies under everything is painted last: most of it is covered by then and costs nothing.
table.renderOrder = 2;
scene.add(table);

// ---------------------------------------------------------------- people

export const LOOKS = {
  potter: { neck: 1.12 }, baker: { neck: 1.1, wide: 0.5 }, fisher: { neck: 1.12 }, nora: { neck: 1.13 }, cobbler: { neck: 1.12 },
  beekeeper: { neck: 1.12 }, ida: { neck: 1.02, shoulder: 0.95, chest: 0.86 }, amara: { neck: 1.16, shoulder: 1.05 }, farmer: { neck: 1.12 },
  child: { neck: 0.83, shoulder: 0.76, chest: 0.655, small: 0.83 },
};
/**
 * Where people stand: on the outer ring six, on the inner four. Angles from the front, to the right. In front the two pairs of the story:
 * who has bread and the shoemaker on the left, potter and baker on the right.
 */
const PLACES = { nora: [1, -0.98], cobbler: [1, -0.42], potter: [1, 0.42], baker: [1, 0.98], beekeeper: [1, 1.75], fisher: [1, -1.75], child: [0, 0], farmer: [0, 1.57], amara: [0, PI], ida: [0, -1.57] };
export const RADIUS = [1.98, 4.08];

/** People and things are a little too large for their houses, as toys are. */
export const BIG = 1.22;
const v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
const lively = { defines: { LIVELY: "" } };
export function buildPeople(toys) {
  NAMES.forEach((name, i) => {
    const look = { shoulder: 1.02, chest: 0.89, small: 1, ...LOOKS[name] };
    const group = new THREE.Group(), lean = new THREE.Group(), head = new THREE.Group(), arms = new THREE.Group();
    const skin = { body: paint({ seed: i, chest: look.chest, chestSize: name === "child" ? 0.085 : 0.1 }, lively), head: paint({ seed: i + 20, face: 1 }, lively), arms: paint({ seed: i + 40 }, lively) };
    lean.add(cast(new THREE.Mesh(toys[`${name}.body`], skin.body)));
    head.add(cast(new THREE.Mesh(toys[`${name}.head`], skin.head)));
    arms.add(cast(new THREE.Mesh(toys[`${name}.arms`], skin.arms)));
    head.position.y = look.neck;
    head.scale.setScalar(name === "child" ? 0.86 : 1);
    arms.position.y = look.shoulder;
    lean.add(head, arms);
    group.add(lean);
    group.scale.setScalar(BIG);
    scene.add(group);
    const [ring, angle] = PLACES[name];
    folk.push({
      name, i, look, group, lean, head, arms, skin, ring, angle,
      glad: 0, shown: 0, hop: 0, hopping: 0, no: 0, yes: 0, offer: 0, offering: 0, slump: 1, squash: 0, squashing: 0,
      at: new THREE.Vector3(), gaze: null, eager: 0, turn: 0, tilt: 0, blinkAt: 1 + i * 0.7, phase: i * 1.7, facing: 0,
      say: 0, saying: 0, longing: 0, reach: 0, dance: 0,
    });
  });
  GOODS.forEach((name, i) => {
    const material = paint({ seed: i * 2.3, glad: 0.75 }, lively);
    const mesh = cast(new THREE.Mesh(toys[name], material));
    scene.add(mesh);
    items.push({ name, i, mesh, material, holder: i, at: new THREE.Vector3(), way: new THREE.Euler(), size: 1, lift: 0, flight: null, held: false, shine: 0 });
  });
}
/** Things look good a little from the side. */
const POSES = { jug: [0, 0.35], loaf: [0.4, 0.25], fish: [0.1, 0.25], bread: [0.4, 0.25], boots: [0, 0.5], honey: [0, 0.1], lamp: [0, 0.4], fiddle: [-0.35, 0.25], hen: [0, 0.45], shell: [0.25, 0.1] };

export const standing = (person, out = new THREE.Vector3()) => {
  const a = person.angle + rings[person.ring + 1].userData.turn;
  return out.set(sin(a) * RADIUS[person.ring], 0, cos(a) * RADIUS[person.ring]);
};
export const handsOf = (person, out = new THREE.Vector3()) => out.set(0, -0.36 + person.look.shoulder, 0.52 * person.look.small).applyMatrix4(person.lean.matrixWorld);

export function stepPeople(dt, time) {
  for (const p of folk) {
    standing(p, p.group.position);
    p.at.copy(p.group.position);
    // They stand towards us and a little towards the middle, as on a stage.
    const home = clamp(-p.at.x * 0.11, -0.5, 0.5) + p.facing;
    p.shown = follow(p.shown, p.glad, dt, 5);
    p.slump = follow(p.slump, 1 - p.shown, dt, 3);
    p.hopping += (0 - p.hop * 210 - p.hopping * 11) * dt * (p.hop < 0 ? 2.4 : 0) - (p.hop > 0 || p.hopping > 0 ? 24 * dt : 0);
    p.hop += p.hopping * dt;
    if (p.hop < 0) {
      if (p.hopping < -1.2) p.squashing -= abs(p.hopping) * 1.1;
      p.hop = 0;
      p.hopping = 0;
    }
    p.squashing += (-p.squash * 260 - p.squashing * 15) * dt;
    p.squash += p.squashing * dt;
    p.no = Math.max(0, p.no - dt * 1.15);
    p.yes = Math.max(0, p.yes - dt * 1.4);
    p.offering = follow(p.offering, p.offer, dt, 9);
    p.saying = follow(p.saying, p.say, dt, 7);
    p.reach = follow(p.reach, p.longing, dt, 5);
    if (p.dance > 0) p.dance = Math.max(0, p.dance - dt);
    const breath = sin(time * 1.6 + p.phase);
    const sway = isCalm ? 0 : sin(time * (1.1 + p.shown * 1.7) + p.phase) * (0.012 + p.shown * 0.03);
    p.lean.position.y = p.hop;
    const thick = 1 + p.squash * -0.16;
    p.lean.scale.set(thick, 1 + p.squash * 0.22 + breath * 0.006 - p.slump * 0.035 + p.shown * 0.02, thick);
    let wanted = 0, high = 0;
    if (p.gaze) {
      v1.copy(p.gaze).sub(p.at);
      wanted = Math.atan2(v1.x, v1.z) - home;
      wanted = clamp(Math.atan2(sin(wanted), cos(wanted)), -1.25, 1.25);
      high = clamp((v1.y - 1.3) / Math.hypot(v1.x, v1.z, 0.6), -0.6, 0.45);
    }
    p.turn = follow(p.turn, wanted, dt, 6);
    p.tilt = follow(p.tilt, high, dt, 6);
    p.group.rotation.y = home + p.turn * (0.3 + 0.3 * p.reach);
    p.lean.rotation.set(0.01 + p.slump * 0.13 + p.offering * 0.16 + p.eager * 0.07 + p.reach * 0.1, 0, sway + (isCalm ? 0 : sin(p.dance * 9) * 0.13 * smooth(p.dance * 1.5)));
    const shake = p.no > 0 ? sin((1 - p.no) * 21) * 0.42 * smooth(p.no * 3) : 0;
    const nod = p.yes > 0 ? sin((1 - p.yes) * 14) * 0.2 * smooth(p.yes * 3) : 0;
    p.head.rotation.set(-0.2 - p.tilt * 0.8 + p.slump * 0.24 + nod - p.shown * 0.09, p.turn * 0.62 + shake, sway * 1.4 + p.slump * 0.03 * sin(p.phase));
    p.arms.rotation.x = 0.12 * p.slump - p.offering * 0.32 - p.squash * 0.2;
    p.blinkAt -= dt;
    if (p.blinkAt < 0) p.blinkAt = 1.6 + ((p.phase * 7919 + time * 37) % 3.4);
    p.skin.head.uniforms.blink.value = p.blinkAt < 0.13 ? 1 : 0;
    p.skin.head.uniforms.smile.value = p.skin.head.uniforms.asleep.value > 0.5 ? 0.5 : clamp(p.no > 0 ? 0 : p.shown * 0.95 + p.eager * 0.35 + p.reach * 0.4 + 0.05);
    p.skin.head.uniforms.gaze.value.set(p.turn * 0.9, p.tilt * 1.2);
    for (const one of Object.values(p.skin)) one.uniforms.glad.value = 0.42 + 0.58 * p.shown;
    p.skin.body.uniforms.glad.value = clamp(p.shown + p.eager * 0.25);
    world.folk.value[p.i].set(p.at.x, 1.1 + p.hop, p.at.z + 0.3, p.shown);
    p.group.updateMatrixWorld();
  }
}

const hold = new THREE.Vector3(), wantedWay = new THREE.Quaternion(), euler = new THREE.Euler();
export function stepItems(dt, time) {
  for (const one of items) {
    const person = folk[one.holder], [tip, side] = POSES[one.name];
    handsOf(person, hold);
    if (one.flight) {
      const f = one.flight;
      f.t += dt / f.seconds;
      const k = clamp(f.t), e = f.even ? smooth(k) : mix(k, smoother(k), 0.6);
      one.mesh.position.lerpVectors(f.from, hold, e);
      const arc = sin(k * PI);
      one.mesh.position.y += arc * f.high;
      one.mesh.position.x += arc * f.bend * f.side.x;
      one.mesh.position.z += arc * f.bend * f.side.z;
      one.mesh.rotation.set(tip + sin(k * PI) * 0.5, side + person.group.rotation.y + e * PI * 2 * f.spins, sin(k * PI * 2) * 0.35);
      one.mesh.scale.setScalar((1 + arc * 0.16) * BIG);
      if (one.name === "hen" && !isCalm) one.mesh.rotation.z += sin(time * 46) * 0.22 * arc;
      if (f.t >= 1) {
        one.flight = null;
        f.land?.();
      }
    } else if (one.held) {
      one.mesh.position.x = follow(one.mesh.position.x, one.at.x, dt, 22);
      one.mesh.position.y = follow(one.mesh.position.y, one.at.y, dt, 22);
      one.mesh.position.z = follow(one.mesh.position.z, one.at.z, dt, 22);
      one.mesh.rotation.y = follow(one.mesh.rotation.y, side + sin(time * 2) * 0.25, dt, 8);
      one.mesh.rotation.x = follow(one.mesh.rotation.x, tip + 0.3, dt, 8);
      one.mesh.scale.setScalar(follow(one.mesh.scale.x, 1.22 * BIG, dt, 12));
    } else {
      one.mesh.position.copy(hold);
      one.mesh.position.y += one.lift * 0.42;
      euler.set(tip - person.offering * 0.1, side + person.group.rotation.y + one.lift * sin(time * 3) * 0.3, 0);
      one.mesh.quaternion.slerp(wantedWay.setFromEuler(euler), 1 - Math.exp(-dt * 14));
      const s = BIG * one.size * (person.i === 9 ? 0.86 : 1);
      one.mesh.scale.setScalar(follow(one.mesh.scale.x, s * (1 + one.lift * 0.14), dt, 14));
    }
    one.shine = follow(one.shine, 0, dt, 3);
    one.material.uniforms.lift.value = one.shine * 0.8;
    // The same thing looks different in the hands of somebody who wanted it.
    if (!one.flight) one.material.uniforms.glad.value = follow(one.material.uniforms.glad.value, 0.42 + 0.58 * Math.max(person.shown, one.held ? 0.7 : 0), dt, 4);
  }
}
/** Lets a thing fly to whoever holds it now. */
export function fly(item, seconds, land, { high = 1.5, bend = 0.7, spins = 1, even = false } = {}) {
  const from = item.mesh.position.clone();
  handsOf(folk[item.holder], v2);
  const side = new THREE.Vector3(v2.z - from.z, 0, from.x - v2.x).normalize();
  item.held = false;
  item.flight = { t: 0, seconds, from, land, high, bend, side, spins: isCalm ? 0 : spins, even };
}

// ---------------------------------------------------------------- what stands around them

const heavies = [];
function put(toys, name, x, z, turn = 0, size = 1, { seed = x * 3 + z, dark = 0.55, wide } = {}) {
  const mesh = cast(new THREE.Mesh(toys[name], paint({ seed })));
  mesh.position.set(x, 0, z);
  mesh.rotation.y = turn;
  mesh.scale.setScalar(size);
  scene.add(mesh);
  if (dark) heavies.push([x, z, wide ?? 1.1 * size, dark]);
  return mesh;
}
export function buildTown(toys) {
  const around = (a, r) => [sin(a) * r, cos(a) * r, a + PI];
  const row = [["house2", 3.62, 6.55, 0.98], ["house3", 3.2, 6.62, 0.94], ["tower", 2.86, 6.6, 0.92], ["house1", 2.5, 6.6, 0.98], ["house4", 2.14, 6.7, 0.95], ["house4", -2.32, 6.62, 1.0], ["house1", -1.98, 6.75, 0.86]];
  for (const [name, a, r, size] of row) put(toys, name, ...around(a, r), size, { wide: 1.35 });
  put(toys, "stall1", ...around(-1.52, 6.35), 0.92);
  put(toys, "stall2", ...around(1.9, 6.35), 0.92);
  put(toys, "stall3", ...around(1.5, 6.45), 0.84);
  for (const [name, a, r, size] of [["tree", 3.93, 6.9, 0.95], ["tree", -0.62, 7.05, 0.6], ["bush", -1.14, 6.5, 0.86], ["tree", 2.36, 5.85, 0.55], ["bush", 0.12, 6.9, 0.66]]) put(toys, name, ...around(a, r), size, { wide: 0.6 });
  put(toys, "crateOfFish", ...around(-1.32, 6.5).toSpliced(2, 1, 0.6), 0.95, { wide: 0.7 });
  put(toys, "barrel", ...around(-0.1, 6.6), 0.95, { wide: 0.5 });
  put(toys, "barrel", ...around(-0.22, 6.85), 0.8, { wide: 0.45 });
  put(toys, "cat", ...around(0.52, 6.75).toSpliced(2, 1, 0.5), 1.15, { wide: 0.45, dark: 0.45 });
  put(toys, "well", 0, 0, 0, 1, { wide: 0.95, dark: 0.7 });
  const water = new THREE.Mesh(dressed(new THREE.CircleGeometry(0.62, 40).rotateX(-PI / 2).translate(0, 0.38, 0), "#2f7f8c"), paint({}, { ground: { head: "", body: "c = vec3(.03,.13,.15); rough = .06; coat = 2.4; float w = length(p.xz) * 26. - time * 3.; n = normalize(vec3(p.x, 0., p.z) * cos(w) * .10 + vec3(n2(p.xz * .7 + time * .03) - .5, 3.4, n2(p.zx * .7 - time * .03) - .5)); shade = .9;" } }));
  scene.add(water);
  heavies.slice(0, HEAVY).forEach((h, i) => world.heavy.value[i].set(...h));
  buildLoaves(toys);
  // Little flags from roof to roof.
  const lines = [[[-5.9, 2.9, -3.0], [-1.7, 3.6, -6.3]], [[-1.0, 3.5, -6.2], [3.6, 3.0, -5.4]], [[-6.9, 2.0, 0.6], [-5.6, 2.7, -3.2]]];
  const colours = ["#d8472f", "#fbf4e4", "#e8a52c", "#2f7f88", "#fbf4e4", "#c4304a"].map((c) => new THREE.Color(c).getRGB({}, THREE.SRGBColorSpace));
  const position = [], normal = [], tint = [], more = [];
  for (const [a, b] of lines) {
    const long = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), count = Math.round(long / 0.36);
    const spot = (k) => a.map((v, m) => mix(v, b[m], k) - (m === 1 ? sin(k * PI) * long * 0.11 : 0));
    for (let i = 0; i < count; i++) {
      const [p, q] = [spot((i + 0.12) / count), spot((i + 0.88) / count)];
      const tip = p.map((v, m) => (v + q[m]) / 2 - (m === 1 ? 0.36 : 0));
      const c = colours[i % colours.length];
      for (const [n, one] of [p, q, tip].entries()) (position.push(...one), normal.push(-0.2, 0.35, 0.9), tint.push(c.r, c.g, c.b, n === 2 ? 1 : 0.3), more.push(5, 0, 0, 0));
    }
    for (let i = 0; i < 24; i++) {
      const [p, q] = [spot(i / 24), spot((i + 1) / 24)];
      const w = 0.018;
      for (const [one, dy] of [[p, w], [q, w], [q, -w], [p, w], [q, -w], [p, -w]]) (position.push(one[0], one[1] + dy, one[2]), normal.push(0, 0.5, 0.8), tint.push(0.35, 0.22, 0.12, 0.3), more.push(1, 0, 0, 0));
    }
  }
  const cloth = new THREE.BufferGeometry();
  for (const [name, data, n] of [["position", position, 3], ["normal", normal, 3], ["paint", tint, 4], ["more", more, 4]]) cloth.setAttribute(name, new THREE.Float32BufferAttribute(data, n));
  const flags = new THREE.Mesh(cloth, paint({}, { defines: isCalm ? {} : { WAVE: "" }, side: THREE.DoubleSide }));
  flags.frustumCulled = false;
  scene.add(cast(flags));
}

/** What the baker still has: twenty loaves, one on the other. */
export const PILE = new THREE.Vector3(5.6, 0, 2.55);
function buildLoaves(toys) {
  const group = new THREE.Group(), skin = paint({ seed: 2, glad: 0.55 });
  const board = cast(new THREE.Mesh(dressed(new THREE.BoxGeometry(2.6, 0.12, 1.95).translate(0, 0.06, 0), "#8a5a34", { mat: 1, shade: () => 0.8 }), paint({ seed: 5 })));
  group.add(board);
  const loaves = cast(new THREE.InstancedMesh(toys.loaf, skin, 20)), one = new THREE.Object3D();
  let n = 0;
  for (const [layer, [wide, deep]] of [[3, 4], [2, 3], [1, 2]].entries()) for (let i = 0; i < wide; i++) for (let j = 0; j < deep; j++) {
    one.position.set((i - (wide - 1) / 2) * 0.82, 0.29 + layer * 0.3, (j - (deep - 1) / 2) * 0.46);
    one.rotation.set(0, sin(n * 7.1) * 0.12, 0);
    one.scale.setScalar(0.74);
    one.updateMatrix();
    loaves.setMatrixAt(n++, one.matrix);
  }
  loaves.frustumCulled = false;
  group.add(loaves);
  group.position.copy(PILE);
  group.rotation.y = 0.62;
  scene.add(group);
}

// ---------------------------------------------------------------- the scale

export const scale = { angle: 0, speed: 0, base: 0, needle: null, group: new THREE.Group() };
export function buildScale(toys) {
  const body = new THREE.Mesh(toys.scale, paint({ glad: 0.9, lift: 0.3 }, lively));
  scale.group.add(cast(body));
  const size = 1024, sheet = Object.assign(document.createElement("canvas"), { width: size, height: size }), pen = sheet.getContext("2d");
  pen.fillStyle = "#f8efdc";
  pen.fillRect(0, 0, size, size);
  pen.translate(size / 2, size / 2);
  for (let i = 0; i < 100; i++) {
    const isLong = i % 10 === 0, isHalf = i % 5 === 0;
    pen.save();
    pen.rotate((i / 100) * PI * 2);
    pen.fillStyle = isLong ? "#7a2018" : "#33261c";
    pen.fillRect(isLong ? -5 : -2, -462, isLong ? 10 : 4, isLong ? 74 : isHalf ? 50 : 30);
    pen.restore();
  }
  pen.strokeStyle = "#7a2018";
  pen.lineWidth = 4;
  for (const r of [474, 366]) (pen.beginPath(), pen.arc(0, 0, r, 0, PI * 2), pen.stroke());
  // A small wreath of wheat instead of a maker's name.
  pen.strokeStyle = pen.fillStyle = "#b98a3e";
  for (const side of [-1, 1]) for (let i = 0; i < 9; i++) {
    const a = PI / 2 + side * (0.25 + i * 0.2);
    pen.save();
    pen.translate(cos(a) * 230, sin(a) * 230);
    pen.rotate(a + side * 0.9);
    pen.beginPath();
    pen.ellipse(0, 0, 9, 25, 0, 0, PI * 2);
    pen.fill();
    pen.restore();
  }
  const map = new THREE.CanvasTexture(sheet);
  Object.assign(map, { colorSpace: THREE.NoColorSpace, anisotropy: 8, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const dial = new THREE.Mesh(dressed(new THREE.CircleGeometry(1.1, 64).translate(0, -3, 0.66), "#ffffff"), paint({ sheet: map, lift: 0.45 }, { ground: { head: "uniform sampler2D sheet;", body: "vec2 s = vec2(p.x, p.y + 3.) / 2.2 + .5; c = linear(texture2D(sheet, s).rgb); rough = .2; coat = 1.; life = 1.; shade = 1. - .5 * smoothstep(.40, .5, length(s - .5));" } }));
  const needle = new THREE.Group();
  const point = new THREE.Shape([[-0.05, -0.28], [0.05, -0.28], [0.028, 0.86], [0, 0.94], [-0.028, 0.86]].map(([x, y]) => new THREE.Vector2(x, y)));
  needle.add(new THREE.Mesh(dressed(new THREE.ExtrudeGeometry(point, { depth: 0.03, bevelEnabled: false }), "#a3211a", { mat: 2 }), paint({ glad: 1 }, lively)));
  needle.add(new THREE.Mesh(dressed(new THREE.SphereGeometry(0.1, 24, 12).scale(1, 1, 0.5), "#e0ad4c", { mat: 3 }), paint({ glad: 1 }, lively)));
  needle.position.set(0, -3, 0.7);
  for (const one of needle.children) cast(one);
  scale.needle = needle;
  // Where the needle stood in the beginning somebody has made a blue mark.
  const mark = new THREE.Mesh(dressed(new THREE.ConeGeometry(0.1, 0.25, 3).rotateZ(PI).translate(0, 0.97, 0), "#1d5fa8", { mat: 2 }), paint({ glad: 1 }, lively));
  const marking = new THREE.Group();
  marking.position.set(0, -3, 0.74);
  marking.add(mark);
  scale.marking = marking;
  scale.group.add(dial, needle, marking);
  scene.add(scale.group);
}
/** The needle follows the grams on the board, like a real spring. */
export function stepScale(dt, grams) {
  const wanted = -(grams / 16000) * PI * 2;
  if (!scale.base) scale.base = scale.angle = wanted;
  for (let k = 0; k < 2; k++) {
    scale.speed += ((wanted - scale.angle) * 160 - scale.speed * 7) * dt * 0.5;
    scale.angle += scale.speed * dt * 0.5;
  }
  scale.needle.rotation.z = scale.angle;
  scale.marking.rotation.z = scale.base;
}
/** Something lands: the whole scale feels it, and comes back to where it was. */
export const knock = (much = 1) => (scale.speed -= much * 0.7);

export function buildHand(toys) {
  const group = new THREE.Group();
  const hand = cast(new THREE.Mesh(toys.hand, paint({ glad: 0.6, seed: 3 }, lively)));
  const shell = cast(new THREE.Mesh(toys.shell, paint({ glad: 1, seed: 20.7 }, lively)));
  shell.position.set(0.02, 0.42, 0.02);
  shell.rotation.set(0.35, 0.3, 0.42);
  shell.scale.setScalar(1.6);
  group.add(hand, shell);
  // The ones that somebody simply makes. They fall into the hand at the end.
  const more = [[-0.42, 0.5, 0.1], [0.36, 0.52, 0.16], [0.0, 0.88, -0.1], [-0.3, 0.95, 0.22], [0.38, 1.0, -0.06], [0.05, 1.32, 0.12]].map(([x, y, z], i) => {
    const one = cast(new THREE.Mesh(toys.shell, paint({ glad: 0.75, seed: 21 + i }, lively)));
    one.position.set(x, y, z);
    one.rotation.set(0.35 + sin(i * 5) * 0.5, i * 1.9, cos(i * 3) * 0.6);
    one.scale.setScalar(1.36);
    one.visible = false;
    group.add(one);
    return { mesh: one, y };
  });
  // So close, the shadow has to fit exactly, or it leaves speckles on the fingers.
  for (const { userData } of group.children) userData.far = userData.near;
  group.visible = false;
  scene.add(group);
  return { group, hand, shell, more };
}
