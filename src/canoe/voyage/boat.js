// The canoe: two hulls, lashed beams, a deck between them, a claw of a sail. Only fibre, wood and mat, nothing of metal.
import * as THREE from "three";

const TAU = Math.PI * 2;
let seed = 7;
const next = () => ((seed = (seed * 16807) % 2147483647), seed / 2147483647);

function loft(rows, closed = false) {
  const many = rows[0].length;
  const position = rows.flat(2);
  const index = [];
  for (let i = 1; i < rows.length; i++) for (let k = 0; k < many - (closed ? 0 : 1); k++) {
    const [a, b] = [(i - 1) * many + k, (i - 1) * many + ((k + 1) % many)];
    index.push(a, a + many, b, b, a + many, b + many);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** A round pole through points that gets thinner. */
function pole(points, thick, thin = thick, material, sides = 8) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const steps = points.length * 10;
  const { normals, binormals } = curve.computeFrenetFrames(steps);
  const rows = [];
  for (let i = 0; i <= steps; i++) {
    const p = curve.getPointAt(i / steps);
    const r = thick + ((thin - thick) * i) / steps;
    rows.push(Array.from({ length: sides }, (_, k) => {
      const a = (k / sides) * TAU;
      return p.clone().addScaledVector(normals[i], Math.cos(a) * r).addScaledVector(binormals[i], Math.sin(a) * r).toArray();
    }));
  }
  return new THREE.Mesh(loft(rows, true), material);
}

export function canoe() {
  const boat = new THREE.Group();
  const bark = (colour, rough = 0.85) => {
    const material = new THREE.MeshStandardMaterial({ color: colour, roughness: rough, side: THREE.DoubleSide });
    // Grain, so that no plank is one flat colour
    material.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vAt;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvAt=(modelMatrix*vec4(position,1.)).xyz;vAt=position;");
      shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vAt;float h1(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}float n1(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
        .replace("#include <color_fragment>", "#include <color_fragment>\nfloat gr=n1(vAt*vec3(38.,38.,2.6))*.6+n1(vAt*vec3(9.,9.,1.))*.4;diffuseColor.rgb*=.5+gr*.95;");
    };
    return material;
  };
  const wood = bark(0x6b4527);
  const pale = bark(0x9a7444);
  const dark = bark(0x2c1c12, 0.6);
  const cord = bark(0xb89a63, 1);

  // Two hulls, each hollowed from a log, planks sewn on top
  const LONG = 9.6;
  for (const side of [-1, 1]) {
    const rows = [];
    const inner = [];
    const sheer = [];
    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * 2 - 1; // -1 is the bow
      const z = t * LONG;
      const full = Math.max(0, 1 - Math.abs(t) ** 3.4) ** 0.62;
      const wide = 0.04 + 0.44 * full;
      const top = 0.72 + 0.95 * Math.max(0, Math.abs(t) - 0.42) ** 1.9 * (t < 0 ? 2.35 : 1.8);
      const keel = -0.62 + 1.02 * Math.max(0, Math.abs(t) - 0.6) ** 1.7 * 2.6;
      const row = [];
      for (let k = 0; k <= 14; k++) {
        const a = (k / 14) * 2 - 1;
        const y = keel + (top - keel) * Math.abs(a) ** 1.7;
        row.push([side * 1.9 + Math.sign(a) * wide * Math.abs(a) ** 0.62, y, z]);
      }
      rows.push(row);
      inner.push(row.map(([x, y]) => [side * 1.9 + (x - side * 1.9) * 0.82, y - 0.04, z]));
      sheer.push(row);
    }
    boat.add(new THREE.Mesh(loft(rows), dark), new THREE.Mesh(loft(inner), wood));
    for (const edge of [0, 14]) boat.add(pole(sheer.filter((_, i) => i % 6 === 0).map((row) => row[edge]), 0.045, 0.045, pale, 6));
    // The bow piece rises like a neck.
    const [bow] = sheer;
    boat.add(pole([[side * 1.9, bow[0][1] - 0.35, -LONG + 0.35], [side * 1.9, bow[0][1] + 0.12, -LONG - 0.02], [side * 1.9, bow[0][1] + 0.62, -LONG - 0.2], [side * 1.9, bow[0][1] + 0.98, -LONG - 0.06]], 0.12, 0.045, dark));
    const stern = sheer.at(-1);
    boat.add(pole([[side * 1.9, stern[0][1] - 0.2, LONG - 0.3], [side * 1.9, stern[0][1] + 0.5, LONG + 0.1], [side * 1.9, stern[0][1] + 1.1, LONG]], 0.11, 0.04, dark));
  }
  // The beams that hold them together, and the cord around them
  for (const z of [-5.2, -3.4, -1.6, 0.2, 2, 3.8, 5.6]) {
    boat.add(pole([[-2.55, 0.86, z], [-1.9, 0.84, z], [0, 0.95, z], [1.9, 0.84, z], [2.55, 0.86, z]], 0.075, 0.07, wood));
    for (const x of [-1.9, 1.9]) for (const off of [-0.42, 0.42]) for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.017, 5, 12), cord);
      ring.position.set(x + off + i * 0.034, 0.86, z);
      ring.rotation.y = Math.PI / 2;
      boat.add(ring);
    }
  }
  for (let i = 0; i < 15; i++) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.04, 9.3 + next() * 0.5, 1, 1, 14), i % 3 ? wood : pale);
    plank.position.set(-1.32 + i * 0.189, 1.05 + next() * 0.012, 0.4 + (next() - 0.5) * 0.3);
    plank.rotation.z = (next() - 0.5) * 0.03;
    boat.add(plank);
  }
  for (const x of [-1.5, 1.5]) {
    boat.add(pole([[x, 1.62, -4.2], [x, 1.64, 0], [x, 1.62, 5]], 0.038, 0.034, pale));
    for (const z of [-4, -2.2, -0.4, 1.4, 3.2, 4.9]) boat.add(pole([[x, 0.95, z], [x, 1.66, z]], 0.035, 0.03, wood));
  }

  // Mast and sail. The sail is a mat of leaves between two curved spars.
  const rig = new THREE.Group();
  rig.position.set(0, 1.05, -2.3);
  boat.add(rig);
  rig.add(pole([[0, 0, 0], [0, 3, 0.03], [0, 6.1, 0]], 0.1, 0.06, pale, 10));
  const sail = new THREE.Group();
  rig.add(sail);
  const left = (t) => [-0.1 - 1.15 * Math.sin(t * 1.9) * t - 0.3 * t, 0.2 + 7.5 * t];
  const right = (t) => [0.3 * t + 3.9 * t ** 1.22, 0.2 + 5.5 * t - 1.0 * t * t * (1 - t) * 2];
  const rows = [];
  for (let i = 0; i <= 36; i++) {
    const t = i / 36;
    const [a, b] = [left(t), right(t)];
    const row = [];
    for (let k = 0; k <= 22; k++) {
      const s = k / 22;
      // The upper edge is cut deep like the inside of a claw.
      const cut = 1 - 0.36 * Math.sin(Math.PI * s) * t ** 2.2;
      const x = (a[0] + (b[0] - a[0]) * s) * (0.35 + 0.65 * cut);
      const y = 0.2 + (a[1] + (b[1] - a[1]) * s - 0.2) * cut;
      row.push([x, y, -Math.sin(Math.PI * s) * 0.85 * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.06))]);
    }
    rows.push(row);
  }
  const mat = new THREE.MeshStandardMaterial({ color: 0xa87f4c, roughness: 0.95, side: THREE.DoubleSide });
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vAt;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvAt=position;");
    shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vAt;").replace("#include <color_fragment>", `#include <color_fragment>
      vec2 w=vAt.xy*17.;float over=step(.5,fract((floor(w.x)+floor(w.y))*.5));float seam=smoothstep(.06,.0,abs(fract(vAt.x*1.35+vAt.y*.12)-.5));
      diffuseColor.rgb*=(.72+.25*over)*(1.-.45*seam)*(.86+.2*sin(vAt.y*3.1+vAt.x*2.));`);
  };
  sail.add(new THREE.Mesh(loft(rows), mat));
  const along = (f, off = 0) => Array.from({ length: 9 }, (_, i) => [...f(i / 8), off]);
  sail.add(pole(along(left), 0.065, 0.03, pale), pole(along(right), 0.06, 0.028, pale));
  sail.rotation.y = 0.5;
  // Ropes of coconut fibre
  const stay = (a, b, sag = 0.1) => pole([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - sag, (a[2] + b[2]) / 2], b], 0.012, 0.012, cord, 4);
  boat.add(stay([0, 7, -2.3], [1.9, 1.7, -8.6]), stay([0, 7, -2.3], [-1.9, 1.7, -8.6]), stay([0, 6.9, -2.3], [2.3, 0.9, 2.2]), stay([0, 6.9, -2.3], [-2.3, 0.9, 2.2]));

  // The fire they took along, in a box of sand
  const fire = new THREE.Group();
  fire.position.set(-0.25, 1.1, -0.7);
  const bowl = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.17, 0.62), dark);
  bowl.position.y = 0.06;
  fire.add(bowl);
  const coals = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.05, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), 46);
  const m = new THREE.Matrix4();
  for (let i = 0; i < 46; i++) {
    const [a, r] = [next() * TAU, Math.sqrt(next()) * 0.2];
    m.makeRotationFromEuler(new THREE.Euler(next() * 6, next() * 6, 0)).setPosition(Math.cos(a) * r, 0.17 + next() * 0.05 - r * 0.12, Math.sin(a) * r);
    coals.setMatrixAt(i, m);
    const hot = next() ** 3;
    coals.setColorAt(i, new THREE.Color(0.16 + hot * 2.2, 0.018 + hot * 0.5, 0.004 + hot * 0.06));
  }
  fire.add(coals);
  const ember = new THREE.PointLight(0xff6a24, 3, 13, 1.7);
  ember.position.y = 0.55;
  fire.add(ember);
  boat.add(fire);

  // The others. Two sleep, two sit by the fire, one keeps watch at the front.
  const skin = new THREE.MeshStandardMaterial({ color: 0x5a3622, roughness: 0.7 });
  const cloth = new THREE.MeshStandardMaterial({ color: 0x8a6a48, roughness: 1 });
  const hair = new THREE.MeshStandardMaterial({ color: 0x0c0806, roughness: 0.7 });
  const person = (x, z, turn, { lean = 0.1, tall = 1, bun = false } = {}) => {
    const one = new THREE.Group();
    const profile = [[0, 0], [0.3, 0.02], [0.34, 0.12], [0.29, 0.24], [0.215, 0.38], [0.225, 0.52], [0.235, 0.6], [0.17, 0.68], [0.07, 0.72], [0.055, 0.78]].map(([r, y]) => new THREE.Vector2(r, y));
    const body = new THREE.Mesh(new THREE.LatheGeometry(profile, 22), cloth);
    body.scale.set(1, 1, 0.74);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.105, 18, 14), skin);
    head.scale.set(0.88, 1.14, 0.98);
    head.position.set(0, 0.89, -0.025);
    const locks = new THREE.Mesh(new THREE.SphereGeometry(0.117, 18, 14, 0, TAU, 0, 1.75), hair);
    locks.scale.set(0.95, 1.12, 1.05);
    locks.position.set(0, 0.905, 0.012);
    locks.rotation.x = 0.42;
    one.add(body, head, locks);
    if (bun) {
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), hair);
      knot.position.set(0, 1.03, 0.05);
      one.add(knot);
    } else {
      const fall = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.16, 4, 10), hair);
      fall.position.set(0, 0.79, 0.07);
      one.add(fall);
    }
    for (const side of [-1, 1]) {
      const knee = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.3, 4, 10), skin);
      knee.position.set(side * 0.19, 0.12, -0.26);
      knee.rotation.set(0.5, side * 0.9, 1.35);
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.3, 4, 10), skin);
      arm.position.set(side * 0.255, 0.4, -0.1);
      arm.rotation.set(0.55, 0, side * 0.18);
      one.add(knee, arm);
    }
    one.position.set(x, 1.08, z);
    one.rotation.set(-lean, turn, 0, "YXZ");
    one.scale.setScalar(tall);
    boat.add(one);
    return one;
  };
  const crew = [person(-1.0, -0.2, -2.0, { bun: true }), person(0.62, -1.25, 1.0, { tall: 0.94 }), person(1.02, -3.4, 0.1, { lean: -0.06, tall: 1.04, bun: true }), person(-0.85, -1.75, -2.6, { tall: 0.8 })];
  for (const [x, z, turn] of [[0.75, 1.0, 0.2], [-0.95, 1.7, 0.05]]) {
    const heap = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 1.1, 6, 16), cloth);
    heap.rotation.set(Math.PI / 2, 0, turn);
    heap.scale.set(1.1, 1, 0.62);
    heap.position.set(x, 1.17, z);
    boat.add(heap);
  }
  // Water in gourds, food in baskets
  for (const [x, z, s] of [[1.12, 0.05, 0.2], [1.2, -0.42, 0.16], [-1.2, 0.75, 0.19], [1.1, 2.3, 0.21]]) {
    const gourd = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [0.8, 0.12], [1, 0.62], [0.78, 1.15], [0.3, 1.5], [0.22, 1.85], [0.27, 1.95], [0, 1.96]].map(([r, y]) => new THREE.Vector2(r * s, y * s)), 18), pale);
    gourd.position.set(x, 1.08, z);
    boat.add(gourd);
  }

  // The steering paddle, in the hands of whoever looks at this
  const paddle = new THREE.Group();
  paddle.position.set(0.62, 1.62, 4.1);
  paddle.add(pole([[0, 1.0, -1.35], [0, 0, 0], [0, -1.7, 2.3]], 0.05, 0.045, pale, 10));
  const grip = pole([[-0.13, 1.0, -1.35], [0.13, 1.0, -1.35]], 0.036, 0.036, pale);
  paddle.add(grip);
  boat.add(paddle);
  return { boat, sail, paddle, ember, coals, crew };
}

/** White terns, manu-o-Kū, that sleep on land and fish at sea. */
export function terns() {
  const flock = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, side: THREE.DoubleSide, emissive: 0xa08878 });
  const wing = (side) => {
    const g = loft([0, 0.35, 0.7, 1].map((t) => [[side * t * 0.42, 0.02 * Math.sin(t * 3), -0.045 + t * t * 0.1], [side * t * 0.42, 0, 0.055 + t * t * 0.09 - t * 0.02]]));
    return new THREE.Mesh(g, white);
  };
  const birds = [0, 1].map((i) => {
    const bird = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), white);
    body.scale.set(0.62, 0.62, 2.2);
    const wings = [-1, 1].map(wing);
    const tail = new THREE.Mesh(loft([[[-0.02, 0, 0.1], [0.02, 0, 0.1]], [[-0.05, 0, 0.24], [0.05, 0, 0.24]]]), white);
    bird.add(body, tail, ...wings);
    bird.scale.setScalar(1.5 - i * 0.15);
    flock.add(bird);
    return { bird, wings, off: i };
  });
  return { flock, birds };
}
