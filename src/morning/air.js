// What moves in the air of a morning: smoke from the chimneys, birds, breath on cold hands, storks on the lamp.
import { houses, paint, PLACES, randomOf, THREE } from "../../shared/together/valley.js";
import { ball, lathe, lump, piece, stick, thing } from "./kit.js";

const isSmall = Math.min(innerWidth, innerHeight) < 500;

/** Smoke out of `many` chimneys: each a row of soft balls that rise, get wide and lean into the wind. */
export function makeSmoke(many = isSmall ? 60 : 130) {
  const random = randomOf(77);
  const PUFFS = 24;
  const from = houses.filter((one) => one.y < 200).map((one) => [one, random()]).sort((a, b) => a[1] - b[1]).slice(0, many).map(([one]) => one);
  const [spot, own] = [[], []];
  for (const { x, y, z, size, roof, turn } of from) {
    const luck = random();
    for (let i = 0; i < PUFFS; i++) {
      spot.push(x + Math.cos(turn) * size[0] * 0.22, y + size[1] + (roof ?? 2) + 0.6, z - Math.sin(turn) * size[0] * 0.22);
      own.push(i / PUFFS, luck, 0.7 + random() * 0.6);
    }
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute("spot", new THREE.InstancedBufferAttribute(new Float32Array(spot), 3));
  g.setAttribute("own", new THREE.InstancedBufferAttribute(new Float32Array(own), 3));
  g.instanceCount = own.length / 3;
  const mesh = new THREE.Mesh(g, paint({
    transparent: true, depthWrite: false,
    uniforms: { much: { value: 1 } },
    head: "attribute vec3 spot, own; varying vec2 it; varying vec2 way; uniform float much;",
    vertex: `void main(){ float t = fract(own.x + time * .016 * (.8 + own.y * .4)); float wind = texture2D(noise, spot.xz * .003 + time * .003).r; vec3 p = spot; float up_ = 21. * pow(t, .72) * own.z; p.y += up_; p.x += up_ * up_ * .020 * (.4 + wind) + sin(t * 9. + own.y * 40.) * t * 1.1; p.z += up_ * .16 * sin(own.y * 9.);
      float wide = .7 + 4.4 * t * own.z; vec4 q = viewMatrix * vec4(p, 1.); q.xy += position.xy * wide; at = p; it = position.xy; way = vec2(t, own.y); gl_Position = projectionMatrix * q; if (much < .01) gl_Position = vec4(9., 9., 9., 1.); }`,
    fragment: `void main(){ float r = dot(it, it); if (r > 1.) discard; float n = texture2D(noise, it * .16 + way.yx * vec2(3., .3)).g; float a = pow(1. - r, 1.6) * smoothstep(0., .06, way.x) * pow(1. - way.x, 1.5) * .15 * smoothstep(.18, .62, n + .12 * (1. - r)) * much; vec3 ray = normalize(at - cameraPosition);
      vec3 c = vec3(.62, .64, .70) * (skyUp * 1.2 + skyLow * .5) + sunIs * sunny(at) * (.10 + .4 * pow(max(dot(ray, sunTo), 0.), 4.)); gl_FragColor = vec4(c, a); }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  mesh.layers.set(1);
  return mesh;
}

/**
 * Birds. Each flies its own bent circle round a middle that moves. shape: how long the wings are, beat: how fast they go.
 * rise 0..1 lets them come up from the ground, where they sat.
 */
export function makeBirds({ many, at, wide = 60, high = 16, wing = 0.55, beat = 7, speed = 9, tint = [0.05, 0.05, 0.06], glide = 0, seed = 2, body = 1 }) {
  const random = randomOf(seed);
  const [a, b] = [[], []];
  for (let i = 0; i < many; i++) {
    a.push(random() * 6.283, 0.35 + random() * 0.65, random() * 2 - 1, random());
    b.push(random(), random(), random(), random());
  }
  const g = new THREE.InstancedBufferGeometry();
  // body, two wings with an elbow each, tail. The third number says how far out on the wing a point is.
  const points = [0, 0, 0.42, 0.05, 0, 0, -0.05, 0, 0, /**/ 0.05, 0, 0, 0, 0, -0.42, -0.05, 0, 0, /**/ 0, 0, 0.16, 0.5, 0, 0.12, 0, 0, -0.12, /**/ 0.5, 0, 0.12, 0.45, 0, -0.1, 0, 0, -0.12, /**/ 0.5, 0, 0.12, 1, 0, -0.1, 0.45, 0, -0.1, /**/ 0, 0, 0.16, 0, 0, -0.12, -0.5, 0, 0.12, /**/ -0.5, 0, 0.12, 0, 0, -0.12, -0.45, 0, -0.1, /**/ -0.5, 0, 0.12, -0.45, 0, -0.1, -1, 0, -0.1];
  g.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
  g.setAttribute("a", new THREE.InstancedBufferAttribute(new Float32Array(a), 4));
  g.setAttribute("b", new THREE.InstancedBufferAttribute(new Float32Array(b), 4));
  g.instanceCount = many;
  const uniforms = { middle: { value: new THREE.Vector3(...at) }, size: { value: new THREE.Vector4(wide, high, wing, body) }, pace: { value: new THREE.Vector3(speed, beat, glide) }, rise: { value: 1 }, tint: { value: new THREE.Vector3(...tint) } };
  const mesh = new THREE.Mesh(g, paint({
    side: THREE.DoubleSide,
    uniforms,
    head: "attribute vec4 a, b; uniform vec3 middle, pace, tint; uniform vec4 size; uniform float rise; varying vec3 up;",
    vertex: `vec3 where_(float t){ float r = size.x * a.y; float turn = a.x + t * pace.x / size.x * (.8 + .4 * b.x); vec3 p = vec3(cos(turn) * r * (1. + .3 * sin(turn * 2. + b.y * 6.)), a.z * size.y * .5 + sin(turn * 3. + b.z * 6.28) * size.y * .22, sin(turn) * r * (.62 + .3 * b.w)); return p; }
    void main(){ vec3 p = where_(time), q = where_(time + .06); vec3 to = normalize(q - p); vec3 side = normalize(cross(vec3(0., 1., 0.), to)); vec3 over = cross(to, side); float k = smoothstep(b.x * .45, b.x * .45 + .55, rise); p = mix(vec3(p.x * .5, -size.y * .9, p.z * .5), p, k) + middle;
      float rest = smoothstep(.2, .8, sin(time * .7 + b.y * 30.) * .5 + .5) * pace.z; float w = sin(time * pace.y * (.85 + .3 * b.z) + b.w * 40.) * (1. - rest) + .12 * rest; vec3 v = position; float out_ = abs(v.x); v.y += out_ * w * (.55 + .35 * out_); v.x *= 1. - .16 * abs(w); v.x *= size.z; v.y *= size.z; v.z *= size.z * size.w;
      float bank = .5; vec3 s2 = normalize(side + over * bank * .4); vec3 o2 = cross(to, s2); at = p + s2 * v.x + o2 * v.y + to * v.z; up = o2; gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); if (rise < .001) gl_Position = vec4(9., 9., 9., 1.); }`,
    fragment: "void main(){ vec3 n = normalize(up); vec3 ray = normalize(at - cameraPosition); if (dot(n, ray) > 0.) n = -n; vec3 c = tint * (lit(at, n, 1.) + sunIs * sunny(at) * .5 * pow(max(dot(ray, sunTo), 0.), 2.)); gl_FragColor = vec4(c, 1.); }",
  }));
  mesh.frustumCulled = false;
  mesh.layers.set(1);
  mesh.userData.uniforms = uniforms;
  return mesh;
}

/** Breath that turns white in the cold: puffs you send off one after another. */
export function makeBreath() {
  const MANY = 26;
  const from = new THREE.InstancedBufferAttribute(new Float32Array(MANY * 4), 4);
  const way = new THREE.InstancedBufferAttribute(new Float32Array(MANY * 4), 4);
  for (let i = 0; i < MANY; i++) from.setW(i, 99);
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute("from", from);
  g.setAttribute("way", way);
  g.instanceCount = MANY;
  const mesh = new THREE.Mesh(g, paint({
    transparent: true, depthWrite: false,
    head: "attribute vec4 from, way; varying vec2 it; varying float age;",
    vertex: "void main(){ float t = from.w; age = t; vec3 p = from.xyz + way.xyz * (1. - exp(-t * 1.7)) / 1.7 + vec3(.03, .07, 0.) * t; float wide = .022 + .10 * t * way.w; vec4 q = viewMatrix * vec4(p, 1.); q.xy += position.xy * wide; at = p; it = position.xy; gl_Position = projectionMatrix * q; if (t > 2.) gl_Position = vec4(9., 9., 9., 1.); }",
    fragment: "void main(){ float r = dot(it, it); if (r > 1.) discard; float n = texture2D(noise, it * .22 + age * .1).g; float a = pow(1. - r, 1.4) * smoothstep(0., .08, age) * pow(max(1. - age / 2., 0.), 1.6) * .5 * smoothstep(.2, .7, n + .15); vec3 ray = normalize(at - cameraPosition); gl_FragColor = vec4(vec3(.75) * (skyUp + skyLow) + sunIs * sunny(at) * (.24 + pow(max(dot(ray, sunTo), 0.), 3.)), a); }",
  }));
  mesh.frustumCulled = false;
  mesh.layers.set(1);
  mesh.renderOrder = 4;
  let next = 0;
  return {
    mesh,
    puff(at, to, wide = 1) {
      const i = next++ % MANY;
      from.setXYZW(i, at.x, at.y, at.z, 0);
      way.setXYZW(i, to.x + (Math.random() - 0.5) * 0.05, to.y + (Math.random() - 0.5) * 0.04, to.z + (Math.random() - 0.5) * 0.05, wide * (0.7 + Math.random() * 0.6));
      from.needsUpdate = way.needsUpdate = true;
    },
    step(dt) {
      for (let i = 0; i < MANY; i++) from.setW(i, Math.min(99, from.getW(i) + dt));
      from.needsUpdate = true;
    },
  };
}

/** The great lamp has gone out, and two storks have built on it. */
export function makeStorks() {
  const { x, z, lamp } = PLACES.mast;
  const group = new THREE.Group();
  const random = randomOf(66);
  const twigs = [];
  for (let i = 0; i < 230; i++) {
    const a = random() * 6.283;
    const r = 1.35 + random() * 0.55;
    const y = random() * 0.75;
    const long = 0.7 + random() * 1.0;
    const [px, pz] = [Math.cos(a) * r, Math.sin(a) * r];
    const t = a + 1.57 + (random() - 0.5) * 1.1;
    twigs.push(stick([px - Math.cos(t) * long * 0.5, y - random() * 0.15, pz - Math.sin(t) * long * 0.5], [px + Math.cos(t) * long * 0.5, y + (random() - 0.4) * 0.4, pz + Math.sin(t) * long * 0.5], 0.022 + random() * 0.02, ["#7a5c3e", "#8e7150", "#5e4630", "#a08864"][i % 4], { sides: 4 }));
  }
  twigs.push(piece(lathe([[0.001, 0.3], [1.0, 0.42], [1.45, 0.7], [1.6, 0.4], [1.2, 0], [0.001, -0.1]], 18), "#6b5136"));
  const nest = thing(twigs, { near: false });
  group.add(nest);
  const WHITE = "#f4efe6";
  const RED = "#d2492e";
  const bird = (isYoung) => {
    const one = new THREE.Group();
    const s = isYoung ? 0.6 : 1;
    const body = [
      piece(lump(0.3, 0.05, 2, 3, 0.8), WHITE, { at: [0, 0.98, 0], size: [0.72, 0.9, 1.35], turn: [-0.35, 0, 0] }),
      piece(lump(0.25, 0.08, 4, 2, 0.6), "#17171c", { at: [0, 0.98, -0.32], size: [0.8, 0.85, 1.3], turn: [-0.15, 0, 0] }),
      ...(isYoung ? [] : [-0.08, 0.08].flatMap((x) => [stick([x, 0.02, 0.02], [x, 0.44, -0.05], 0.018, RED), stick([x, 0.44, -0.05], [x, 0.82, 0.02], 0.02, RED)])),
    ];
    const still = thing(body);
    const neck = new THREE.Group();
    neck.position.set(0, 1.12, 0.32);
    neck.add(thing([stick([0, -0.08, -0.05], [0, 0.26, 0.09], 0.075, WHITE, { thin: 0.05 }), stick([0, 0.24, 0.08], [0, 0.5, 0.05], 0.052, WHITE, { thin: 0.045 }), piece(ball(0.082, 2), WHITE, { at: [0, 0.54, 0.09], size: [0.85, 0.9, 1.2] }), ...[-1, 1].map((k) => piece(ball(0.014, 1), "#111116", { at: [k * 0.062, 0.56, 0.13] }))]));
    const [upper, lower] = [0, 1].map((k) => {
      const half = thing([piece(new THREE.ConeGeometry(0.03, 0.44, 7).rotateX(Math.PI / 2).translate(0, 0, 0.22), RED, { size: [1, 0.55, 1] })]);
      half.position.set(0, 0.545 - k * 0.012, 0.16);
      neck.add(half);
      return half;
    });
    one.add(still, neck);
    one.scale.setScalar(s * 1.15);
    one.userData = { neck, upper, lower };
    return one;
  };
  const birds = [bird(), bird(), bird(true)];
  birds[0].position.set(-0.75, 0.45, 0.35);
  birds[0].rotation.y = 0.9;
  birds[1].position.set(0.85, 0.45, 0.1);
  birds[1].rotation.y = -0.6;
  birds[2].position.set(0.2, 0.15, 0.95);
  birds[2].rotation.y = 0.3;
  group.add(...birds);
  group.position.set(x, lamp + 13.1, z);
  group.scale.setScalar(1.35);
  let clap = 0;
  return {
    group,
    at: (v) => v.copy(group.position).setY(group.position.y + 1.6),
    /** They throw back their heads and rattle with their beaks. */
    clap() {
      clap = 1.7;
    },
    step(dt, time) {
      clap = Math.max(0, clap - dt);
      birds.forEach(({ userData: { neck, upper, lower } }, i) => {
        const k = i < 2 ? Math.min(1, clap * 2.5) * Math.min(1, (1.7 - clap) * 3) : 0;
        neck.rotation.x = -1.35 * k + Math.sin(time * 0.7 + i * 2) * 0.12;
        neck.rotation.y = Math.sin(time * 0.43 + i * 3) * 0.6 * (1 - k);
        const open = clap > 0.2 && i < 2 ? Math.abs(Math.sin(time * 38 + i)) * 0.16 : i === 2 ? 0.1 + 0.1 * Math.sin(time * 5) : 0;
        upper.rotation.x = -open;
        lower.rotation.x = open;
      });
    },
  };
}
