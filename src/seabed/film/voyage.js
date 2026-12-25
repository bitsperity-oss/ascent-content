// Before the stone lies on the sea floor: the cliff on a far island where it is cut, the canoe with the raft, the storm, the rope.
import * as THREE from "three";
import { clamp, follow, mix, smooth } from "../../../shared/together/film.js";
import { createFolk } from "./folk.js";
import { ball, between, blend, egg, join, limb, many, noise3, place, random, reseed, rough, skin } from "./nets.js";
import { STONE, STONE_LOOK, wheel } from "./reef.js";
import { isSmall, matter, scene, seaAt, world } from "./stage.js";

// ---------------------------------------------------------------- the quarry

export function createQuarry() {
  reseed(314);
  const group = new THREE.Group();
  const LEDGE = 6.4;
  // The bench on which they work, open to the sea
  const cell = isSmall ? 0.3 : 0.2;
  const bench = skin((x, y, z) => {
    const floor = y - LEDGE - 0.1 * noise3(x * 0.9, 1, z * 0.9) - Math.max(0, Math.abs(x + 0.4) - 3.2) * 0.12;
    const front = -z - 3.4 + 0.7 * noise3(x * 0.5, y * 0.3, 4);
    const wallL = -(x + 4.6 + 0.5 * noise3(y * 0.5, z * 0.6, 7) - Math.max(0, y - LEDGE) * 0.25);
    const wallR = x - 6.2 + 0.6 * noise3(y * 0.5, z * 0.6, 17) + Math.max(0, y - LEDGE - 2.2) * 0.9;
    // Steps where blocks were taken out before
    const cut = (v) => Math.round(v / 0.9) * 0.9 * 0.5 + v * 0.5;
    const rock = Math.min(floor, Math.max(-(-wallL) * 0 + -(x + 4.4 + 0.35 * noise3(cut(y) * 1.3, cut(z), 3)) * -1, y - LEDGE - 4.6 - noise3(z * 0.7, 2, 2)), Math.max(-(x - 5.6 + 0.4 * noise3(cut(y) * 1.3, cut(z), 13)) * 1, y - LEDGE - 1.5 - 0.5 * noise3(z * 0.9, 5, 2)));
    return Math.max(rock, front) * 0.7 + 0.12 * rough(x * 1.3, y * 1.3, z * 1.3, 3);
  }, [-8, 3.2, -4.4], [9, 12, 7], cell);
  group.add(new THREE.Mesh(bench, matter({
    fragment: `float big = n3(at * .10), mid = n3(at * .37), fine = n3(at * 1.6), cut = n3(vec3(at.x * 4., at.y * .4, at.z * 4.) * .5);
c = mix(vec3(.72, .62, .47), vec3(.93, .88, .76), mid * .8 + big * .3); c *= .62 + .55 * fine; c = mix(c, vec3(.42, .36, .29), smoothstep(.55, .75, n3(vec3(at.x, at.y * .25, at.z) * .5)) * .55);
c = mix(c, vec3(.22, .34, .08) * (.5 + fine), smoothstep(9.2, 10.6, at.y + (mid - .5) * 3.) * .95);
n = normalize(n + (vec3(cut, fine, n3(at * 1.6 + .4)) - .5) * .9);`,
  })));

  // Islands that the sea has eaten away below, so that they stand on it like mushrooms
  const isle = skin((x, y, z) => {
    const r = Math.hypot(x, z);
    const crown = egg(x, y - 0.42, z, 1, 0.66 + 0.45 * noise3(x * 1.7, 3, z * 1.7), 0.85) + 0.24 * rough(x * 2.4, y * 2.4, z * 2.4, 4);
    return blend(Math.max(crown, 0.1 - y + 0.05 * noise3(x * 5, 1, z * 5)), Math.max(r - 0.72 + 0.1 * noise3(x * 3, 1, z * 3), Math.abs(y) - 0.3), 0.1);
  }, [-1.3, -0.35, -1.2], [1.3, 1.35, 1.2], isSmall ? 0.075 : 0.05);
  const spots = [[-26, -52, 9, 8], [20, -60, 13, 11], [44, -84, 16, 12], [-58, -88, 20, 15], [-8, -120, 16, 11], [60, -46, 9, 9], [-84, -60, 16, 13], [28, -150, 26, 16], [-46, -170, 30, 17], [96, -120, 26, 17], [-120, -130, 34, 20], [150, -170, 40, 22], [2, -230, 40, 19], [-100, -250, 50, 24], [90, -260, 46, 24]];
  group.add(many(isle, matter({
    fragment: `float mid = n3(loc * 1.3), fine = n3(loc * 4.);
vec3 stone = mix(vec3(.46, .42, .35), vec3(.80, .74, .62), mid) * (.6 + .6 * fine);
vec3 wood = mix(vec3(.05, .15, .035), vec3(.24, .38, .08), smoothstep(.3, .75, mid * .5 + fine * .6));
c = mix(stone, wood, smoothstep(.16, .30, loc.y + (mid - .5) * .25)); n = normalize(n + (vec3(fine, mid, n3(loc * 4. + .4)) - .5) * 1.7 * smoothstep(.1, .3, loc.y)); soft = .15 * smoothstep(.16, .30, loc.y);`,
  }), spots.map(([x, z, w, h]) => place(x, 0, z, { turn: random() * 6.28, size: [w * 0.62, h * 0.62, w * 0.62] }))));

  // The stone, still rough. Every blow takes something off; the plug in the middle is the last to go.
  const fine = wheel(0);
  const raw = wheel(1).getAttribute("position").array;
  const from = new Float32Array(raw.length);
  const points = fine.getAttribute("position").array;
  for (let i = 0; i < raw.length; i += 3) {
    // Out of a block that is more square than round
    const [x, y, z] = [raw[i], raw[i + 1], raw[i + 2]];
    const r = Math.hypot(x, y) || 1;
    const square = Math.min(1.34, 1 / Math.max(Math.abs(x), Math.abs(y)) * r) ** 0.75;
    const k = smooth((r - 0.5) / 0.9);
    from.set([x * mix(1, square * 1.07, k), y * mix(1, square * 1.07, k), z * 1.75], i);
  }
  void points;
  fine.setAttribute("raw", new THREE.BufferAttribute(from, 3));
  const cutUniforms = { done: { value: 0 }, hit: { value: new THREE.Vector4(0, 0, 0, 0) } };
  const block = new THREE.Mesh(fine, matter({
    uniforms: cutUniforms,
    head: "\nattribute vec3 raw;\nvarying_ float rest_; uniform float done; uniform vec4 hit;",
    vertex: "float here = clamp(done * 1.6 - .6 * fract(sin(floor(atan(position.y, position.x) * 1.6 + 9.) * 12.9) * 43758.5) , 0., 1.); rest_ = 1. - here; p = mix(raw, position, here);",
    fragment: `if (rest_ > .02) n = normalize(mix(n, normalize(cross(dFdx(at), dFdy(at))), rest_ * .8));
${STONE_LOOK} c = mix(c, vec3(.60, .52, .42) * (.6 + .6 * fine), rest_ * .8);
c += vec3(1., .85, .5) * hit.w * exp(-dot(loc.xy - hit.xy, loc.xy - hit.xy) * 9.) * .6;`,
  }));
  const plug = new THREE.Mesh(skin((x, y, z) => egg(x, y, z, 0.36, 0.36, 0.26) + 0.05 * noise3(x * 6, y * 6, z * 6), [-0.45, -0.45, -0.35], [0.45, 0.45, 0.35], 0.05), matter({ fragment: `${STONE_LOOK} c = mix(c, vec3(.60, .52, .42) * (.6 + .6 * fine), .7);` }));
  const wheel_ = new THREE.Group();
  wheel_.add(block, plug);
  wheel_.position.set(0.1, LEDGE + STONE.R - 0.02, -1.2);
  wheel_.rotation.set(-0.1, 0.16, 0);
  group.add(wheel_);

  const folk = createFolk(4);
  group.add(folk.mesh);
  // The blade: a shell bound to a crooked branch
  const adze = new THREE.Mesh(join([
    { geometry: skin((x, y, z) => blend(limb(x, y, z, 0, 0, 0, 0, 0.62, 0, 0.022, 0.026), limb(x, y, z, 0, 0.62, 0, 0, 0.55, 0.2, 0.03, 0.022), 0.03), [-0.08, -0.06, -0.08], [0.08, 0.72, 0.28], 0.018), color: [0.32, 0.2, 0.1] },
    { geometry: skin((x, y, z) => egg(x, y - 0.5, z - 0.24, 0.05, 0.09, 0.022), [-0.08, 0.38, 0.18], [0.08, 0.62, 0.3], 0.016), color: [0.95, 0.88, 0.78] },
  ]), matter({ fragment: "shine = .4;" }));
  group.add(adze);

  const CHIPS = 150;
  const chips = many(skin((x, y, z) => egg(x, y, z, 1, 0.5, 0.7) + 0.3 * noise3(x * 2, y * 2, z * 2), [-1.3, -0.9, -1.1], [1.3, 0.9, 1.1], 0.45), matter({ fragment: "c = vec3(.92, .85, .70);" }), Array.from({ length: CHIPS }, () => new THREE.Matrix4().makeScale(0, 0, 0)));
  group.add(chips);
  const fly = Array.from({ length: CHIPS }, () => ({ at: new THREE.Vector3(0, -50, 0), go: new THREE.Vector3(), size: 0, a: 0 }));
  let next = 0;
  scene.add(group);
  const [m, q, axis, s] = [new THREE.Matrix4(), new THREE.Quaternion(), new THREE.Vector3(), new THREE.Vector3()];
  let swing = 0;
  let shown = 0;
  return {
    group, block: wheel_, ledge: LEDGE,
    /** One blow of so many; the last one opens the hole. */
    blow(k, isLast) {
      swing = 1;
      this.done = k;
      const a = isLast ? 0 : between(-0.4, 3.6);
      const r = isLast ? 0 : between(0.5, 1.4);
      const at = new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0.3);
      cutUniforms.hit.value.set(at.x, at.y, at.z, 1);
      wheel_.localToWorld(at);
      for (let i = 0; i < (isLast ? 80 : 26); i++) {
        const one = fly[next++ % CHIPS];
        one.at.copy(at).add(axis.set(between(-0.2, 0.2), between(-0.2, 0.2), 0));
        one.go.set(between(-2.6, 2.6), between(0.6, 4.4), between(0.4, isLast ? 3.4 : 2.6));
        one.size = between(0.012, isLast ? 0.085 : 0.055);
        one.a = random() * 6;
      }
      if (isLast) plug.visible = false;
      return at;
    },
    done: 0,
    reset() {
      this.done = shown = 0;
      plug.visible = true;
    },
    update(dt, time) {
      if (!group.visible) return;
      shown = follow(shown, this.done, dt, 9);
      cutUniforms.done.value = shown;
      cutUniforms.hit.value.w *= Math.exp(-dt * 5);
      swing = Math.max(0, swing - dt * 2.1);
      const lift = swing > 0.75 ? (1 - swing) * 4 : swing / 0.75;
      const up = 0.42 + 0.5 * smooth(lift);
      folk.set(0, 1.95, LEDGE + 0.02, -0.15, -1.95, 1.04, [up, -0.1, 0.35, 0]);
      folk.set(1, -2.15, LEDGE + 0.05, -0.9, 1.5, 1, [0.3 + 0.12 * Math.sin(time * 2.2), 0.1, 0.4, 0]);
      folk.set(2, 3.6, LEDGE + 0.08, -1.9, -2.5, 0.98, [0, 0.2, 0.05, 0]);
      folk.set(3, -3.2, LEDGE + 0.1, 0.6, 2.0, 0.7, [0, -0.2, 0.1, 0]);
      folk.hand(0, adze.position);
      adze.rotation.set(1.15 - up * 1.5, -1.95, 0, "YXZ");
      adze.translateY(-0.12);
      fly.forEach((one, i) => {
        if (one.size > 0) {
          one.go.y -= dt * 9.8;
          one.at.addScaledVector(one.go, dt);
          if (one.at.y < LEDGE + 0.05 && one.at.z > -3.2) {
            one.at.y = LEDGE + 0.05;
            one.go.set(one.go.x * 0.3, Math.abs(one.go.y) * 0.25, one.go.z * 0.3);
          }
          one.a += dt * one.go.length() * 3;
        }
        chips.setMatrixAt(i, m.compose(one.at, q.setFromAxisAngle(axis.set(0.5, 0.7, 0.5), one.a), s.setScalar(one.size)));
      });
      chips.instanceMatrix.needsUpdate = true;
    },
  };
}

// ---------------------------------------------------------------- the voyage

function canoeGeometry() {
  const hull = (x, y, z) => {
    // Long and narrow, both ends drawn up and split like the tail of a frigate bird
    const u = z / 4.6;
    const rise = 1.05 * Math.abs(u) ** 5 + 0.18 * u * u;
    const wide = 0.36 * (1 - Math.min(1, Math.abs(u)) ** 2.6) + 0.035;
    const top = 0.52 + rise;
    const low = -0.42 + rise * 0.72 + 0.28 * u * u;
    const k = clamp((y - low) / (top - low));
    const outer = Math.abs(x) - wide * (0.35 + 0.65 * k ** 0.6);
    const shape = Math.max(outer, y - top, low - y, Math.abs(z) - 4.75);
    const inside = Math.max(Math.abs(x) - wide * (0.35 + 0.65 * k ** 0.6) + 0.06, low + 0.12 - y, Math.abs(z) - 3.9);
    const split = Math.max(Math.abs(y - top + 0.16) - 0.05, 4.35 - Math.abs(z));
    return Math.max(shape, -inside, -split);
  };
  const c = isSmall ? 0.085 : 0.055;
  const parts = [
    { geometry: skin(hull, [-0.55, -0.6, -4.95], [0.55, 1.9, 4.95], c), color: [0, 0, 0] },
    { geometry: skin((x, y, z) => limb(x, y, z, 2.7, -0.22 + 0.05 * z * z * 0.1, -2.1, 2.7, -0.22, 2.1, 0.1, 0.1), [2.5, -0.45, -2.4], [2.9, 0.1, 2.4], 0.07), color: [1, 0, 0] },
    { geometry: new THREE.BoxGeometry(1.5, 0.06, 1.7), matrix: place(0.95, 0.66, 0), color: [2, 0, 0] },
  ];
  for (const z of [-0.8, 0, 0.8]) parts.push({ geometry: new THREE.CylinderGeometry(0.045, 0.045, 3.2, 7), matrix: place(1.25, 0.56, z, { roll: Math.PI / 2 }), color: [1, 0, 0] });
  for (const z of [-0.9, 0.9]) parts.push({ geometry: new THREE.CylinderGeometry(0.03, 0.03, 0.8, 6), matrix: place(2.65, 0.2, z), color: [1, 0, 0] });
  parts.push({ geometry: new THREE.CylinderGeometry(0.05, 0.065, 5.2, 8), matrix: place(0.05, 3.1, 0.35, { tilt: 0.1 }), color: [1, 0, 0] });
  return join(parts);
}
function sailGeometry() {
  // A triangle that hangs on two yards which meet at the bow
  const n = 16;
  const [p, c, f] = [[], [], []];
  const [a, b, d] = [new THREE.Vector3(0, 0.75, 3.7), new THREE.Vector3(0, 6.3, -0.4), new THREE.Vector3(0, 1.55, -3.6)];
  const v = new THREE.Vector3();
  for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
    const [s, t] = [i / n, j / n];
    v.copy(b).lerp(d, t).sub(a).multiplyScalar(s).add(a);
    v.x -= 0.95 * Math.sin(Math.PI * t) * s ** 1.2 * 0.8;
    p.push(v.x, v.y, v.z);
    c.push(s, t, 0);
    if (i < n && j < n) {
      const k = i * (n + 1) + j;
      f.push(k, k + n + 1, k + n + 2, k, k + n + 2, k + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(p), 3));
  g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(c), 3));
  g.setIndex(f);
  g.computeVertexNormals();
  return g;
}

export function createVoyage() {
  reseed(271);
  const group = new THREE.Group();
  const canoe = new THREE.Group();
  canoe.add(new THREE.Mesh(canoeGeometry(), matter({
    side: THREE.DoubleSide,
    fragment: `float grain = n2(vec2(loc.z * .12, loc.y * 1.6 + loc.x)), fine = n2(vec2(loc.z * .5, loc.y * 5.));
if (tone.r < .5) { c = mix(vec3(.42, .09, .045), vec3(.62, .16, .07), grain) * (.75 + .4 * fine); c = mix(c, vec3(.03, .025, .025), smoothstep(.02, .0, loc.y - .18 * loc.z * loc.z / 21. - .1)); c = mix(c, vec3(.85, .78, .62), step(abs(loc.y - .46 - 1.05 * pow(abs(loc.z / 4.6), 5.) - .18 * loc.z * loc.z / 21.), .025)); shine = .5; }
else if (tone.r < 1.5) c = vec3(.58, .43, .25) * (.7 + .5 * grain); else c = vec3(.70, .56, .34) * (.6 + .5 * step(.2, fract(loc.x * 9.)));`,
  })));
  const sail = new THREE.Mesh(sailGeometry(), matter({
    side: THREE.DoubleSide,
    vertex: "p.x += .07 * sin(time * 2.6 + color.g * 5.) * color.r * sin(color.g * 3.14);",
    fragment: `float strip = fract(tone.g * 9.), weave = sin(loc.y * 120.) * sin(loc.z * 120.);
c = mix(vec3(.80, .66, .42), vec3(.90, .78, .56), n2(vec2(tone.g * 3., tone.r))) * (.9 + .06 * weave); c *= 1. - .35 * smoothstep(.07, .0, min(strip, 1. - strip)); c = mix(c, vec3(.55, .14, .08), smoothstep(.02, .0, abs(tone.r - .93) - .02)); soft = .85;`,
  }));
  canoe.add(sail);
  const yard = (a, b) => { const g = new THREE.CylinderGeometry(0.045, 0.05, a.distanceTo(b), 7); const mesh = new THREE.Mesh(join([{ geometry: g, color: [0.5, 0.36, 0.2] }]), matter({})); mesh.position.copy(a).lerp(b, 0.5); mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); return mesh; };
  const [a, b, d] = [new THREE.Vector3(0, 0.75, 3.7), new THREE.Vector3(0, 6.3, -0.4), new THREE.Vector3(0, 1.55, -3.6)];
  canoe.add(yard(a, b), yard(a, d));
  const folk = createFolk(5);
  canoe.add(folk.mesh);

  // The raft: thick bamboo in two layers, and on it the stone
  const raft = new THREE.Group();
  const poles = [];
  for (let i = 0; i < 13; i++) poles.push({ geometry: new THREE.CylinderGeometry(0.15, 0.15, 5.2 + between(-0.4, 0.4), 9), matrix: place((i - 6) * 0.31, 0, between(-0.1, 0.1), { tilt: Math.PI / 2 }), color: [0, random(), 0] });
  for (const z of [-1.9, -0.65, 0.65, 1.9]) poles.push({ geometry: new THREE.CylinderGeometry(0.12, 0.12, 4.3, 9), matrix: place(0, 0.25, z, { roll: Math.PI / 2 }), color: [1, random(), 0] });
  raft.add(new THREE.Mesh(join(poles), matter({ fragment: "float l = tone.r < .5 ? loc.z : loc.x; c = mix(vec3(.62, .56, .22), vec3(.78, .66, .36), tone.g) * (.7 + .4 * n2(vec2(l * .3, tone.g * 9.))); c *= 1. - .45 * smoothstep(.05, .0, abs(fract(l * 1.7 + tone.g * 4.) - .5) - .01); shine = .4;" })));
  group.add(canoe, raft);

  // The rope as a tube that always looks to the eye, turned out of three strands
  const N = 60;
  const rope = new THREE.PlaneGeometry(1, 1, N, 8);
  rope.setAttribute("color", new THREE.BufferAttribute(new Float32Array(rope.getAttribute("position").count * 3).fill(1), 3));
  const ropeUniforms = { a: { value: new THREE.Vector3() }, b: { value: new THREE.Vector3() }, sag: { value: 0.3 }, cut: { value: 0 }, thick: { value: 0.055 }, hum: { value: 0 }, at_: { value: 0.14 }, snap: { value: 0 } };
  const line = new THREE.Mesh(rope, matter({
    side: THREE.DoubleSide,
    uniforms: ropeUniforms,
    head: "uniform vec3 a, b; uniform float sag, cut, thick, hum, at_, snap; varying_ vec2 along_;",
    late: `float t = position.x + .5; along_ = vec2(t * distance(a, b), position.y);
vec3 mid = mix(a, b, t); mid.y -= sag * 4. * t * (1. - t); mid += vec3(1., .6, 0.) * hum * sin(time * 46. + t * 9.) * sin(t * 3.14159) * .02;
if (snap > 0.) { float side = t < at_ ? 1. : 0.; vec3 end = side > .5 ? a : b; float back = clamp(snap * 1.6, 0., .94); mid = mix(mid, end + vec3(sin(t * 40.) * .25, sin(t * 23. + snap * 9.) * .5 * (1. - snap), 0.), back); }
float ripped = smoothstep(.02, .0, abs(t - at_)) * cut;
vec3 dir = normalize(b - a), out_ = normalize(cross(dir, eye - mid)), front = normalize(cross(out_, dir));
float ang = position.y * 3.14159, r = thick * (1. - .62 * ripped) * (1. + .10 * abs(sin((along_.x * 9. + position.y * 1.5) * 3.14159)));
to = mid + (out_ * sin(ang) + front * cos(ang)) * r; wn = normalize(out_ * sin(ang) + front * cos(ang));`,
    fragment: `if (snap > 0. && floor(along_.x / distance(a, b) * 60.) == floor(at_ * 60.)) discard; // the two ends hang on nothing
float turn = along_.x * 9. + along_.y * 1.5, strand = abs(sin(turn * 3.14159)), hair = n2(vec2(along_.x * 2.2 + along_.y * .3, along_.y * 3.)); float near_ = smoothstep(.10, .0, abs(along_.x / max(distance(a, b), .1) - at_));
c = mix(vec3(.30, .20, .10), vec3(.80, .63, .38), pow(strand, .6)) * (.65 + .6 * hair); c = mix(c, vec3(1., .88, .62), near_ * cut * .8); self *= .5 + .5 * strand;`,
  }));
  line.frustumCulled = false;
  group.add(line);
  scene.add(group);

  const [m, back, right, up] = [new THREE.Matrix4(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  /** Lays something on the waves. */
  const float = (thing, x, z, turn, long, wide, over, soft, dt, pull = 0) => {
    const [s, c] = [Math.sin(turn), Math.cos(turn)];
    const at = (u, v) => seaAt(x + c * u + s * v, z - s * u + c * v);
    const [front, rear, r, l] = [at(0, long), at(0, -long), at(wide, 0), at(-wide, 0)];
    const y = (front + rear + r + l) / 4 + over;
    thing.position.x = x;
    thing.position.z = z;
    thing.position.y = dt ? follow(thing.position.y, y, dt, soft) : y;
    const tilt = -Math.atan2(front - rear, 2 * long) + pull;
    const roll = Math.atan2(r - l, 2 * wide) * 0.7;
    thing.rotation.order = "YXZ";
    thing.rotation.y = turn;
    thing.rotation.x = dt ? follow(thing.rotation.x, tilt, dt, soft) : tilt;
    thing.rotation.z = dt ? follow(thing.rotation.z, roll, dt, soft) : roll;
    thing.updateMatrixWorld();
  };
  void m, back, right, up;
  return {
    group, canoe, raft, rope: ropeUniforms, line, sail,
    speed: 2.4,
    way: 0,
    /** How far the weight has pulled the stern under. */
    pull: 0,
    isCut: false,
    fear: 0,
    knife: 0,
    /** Where the stone lies on the raft. */
    stone: new THREE.Vector3(),
    update(dt, time) {
      if (!group.visible) return;
      this.way += dt * this.speed;
      const z = this.way;
      float(canoe, 0, z, 0, 3.6, 1.6, 0.02 - this.pull * 0.34, 3.2, dt, -this.pull * 0.13);
      if (!this.isCut) float(raft, 0.2 * Math.sin(time * 0.4), z - 13.5, 0.05 * Math.sin(time * 0.5), 2.3, 1.7, -0.02 - this.pull * 0.18, 2.6, dt);
      canoe.localToWorld(ropeUniforms.a.value.set(0, 0.86, -4.1));
      raft.localToWorld(ropeUniforms.b.value.set(0, 0.32, 2.4));
      this.stone.set(0, 0.62, 0);
      raft.localToWorld(this.stone);
      const f = this.fear;
      const seats = [[0, 0.32, 2.1, 0.15, 0], [0, 0.32, 1.0, -0.2, 1], [0.9, 0.7, 0.1, 0.6, 2], [0, 0.4, -1.7, 3.0, 3], [0.02, 0.6, -2.85, 3.14, 4]];
      seats.forEach(([x, y, zz, turn, i]) => {
        const isKnife = i === 4;
        const arms = isKnife ? mix(0.25, 0.95, this.knife) : f * (0.35 + 0.3 * Math.sin(time * 3 + i * 2));
        folk.set(i, x, y - 0.42, zz, turn + 0.1 * Math.sin(time * 0.6 + i), 0.94, [arms, 0.35 * Math.sin(time * 0.5 + i * 2) * (1 - f), 0.1 + f * 0.2, 0]);
      });
    },
  };
}
export { ball, world };
