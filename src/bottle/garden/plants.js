// Everything that lives in the bottle. Each plant is a rule that says how it looks at an age in days, so three days
// away are not played but simply true.
import * as THREE from "three";
import { chance, clamp, ease, groundAt, mix, TAU, wallAt } from "./shape.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);

/** Light that comes through a leaf from behind makes it glow, which is most of what makes a leaf look alive. */
export function leafy(material, through = [1.25, 1.35, 0.42]) {
  material.side = THREE.DoubleSide;
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <normal_fragment_maps>",
      `#include <normal_fragment_maps>
      #if NUM_DIR_LIGHTS > 0
        if (dot(normal, directionalLights[0].direction) < 0.) { normal = -normal; diffuseColor.rgb *= vec3(${through.map((x) => x.toFixed(2)).join()}); }
      #endif`,
    );
  };
  return material;
}

/** Foxfire: brightest at the rim and under the cap, where the skin is thin. */
function glowing(material) {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace("#include <emissivemap_fragment>", "float thin = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition))); totalEmissiveRadiance *= .16 + 1.5 * thin * thin + (gl_FrontFacing ? 0. : .5);");
  };
  return material;
}

/** A flat outline that gets a fold along the middle and a bow along its length. It points to +z and faces +y. */
function blade(width, { rows = 7, fold = 0.25, bow = 0.3, teeth = 0, vein = 0.22 } = {}) {
  const position = [];
  const colour = [];
  const index = [];
  for (let i = 0; i <= rows; i++) {
    const t = i / rows;
    const w = width(t) * (teeth && i % 2 ? 1 - teeth : 1);
    for (const side of [-1, -0.5, 0, 0.5, 1]) {
      position.push(side * w, Math.abs(side) * w * fold - bow * t * t, t);
      const shade = 1 - vein + vein * (1 - Math.abs(side)) ** 2 * 2.2 - (Math.abs(side) === 0.5 ? 0.06 : 0);
      colour.push(shade, shade, shade);
    }
    if (i) for (let k = 0; k < 4; k++) {
      const a = (i - 1) * 5 + k;
      index.push(a, a + 5, a + 1, a + 1, a + 5, a + 6);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(colour, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** A round leaf that its stem holds a little behind the middle, with a bright dot there. */
function disc() {
  const position = [0, 0, 0];
  const colour = [1.7, 1.7, 1.35];
  const index = [];
  const around = 26;
  for (const [ring, r] of [0.18, 0.55, 0.9, 1].entries()) {
    for (let i = 0; i < around; i++) {
      const a = (i / around) * TAU;
      const ribs = Math.cos(a * 7) * 0.5 + 0.5;
      position.push(Math.sin(a) * r * 0.5, -0.09 * r * r + 0.02 * ribs * r + (ring === 3 ? -0.025 : 0), Math.cos(a) * r * 0.52 + 0.1 * r);
      const shade = mix(1.06, 0.88, r) + ribs * 0.14 * (1 - r);
      colour.push(shade, shade, shade * 0.96);
      const [a0, a1] = [1 + ring * around + i, 1 + ring * around + ((i + 1) % around)];
      if (ring === 0) index.push(0, a0, a1);
      else index.push(a0 - around, a0, a1, a0 - around, a1, a1 - around);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(colour, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

const SHAPES = {
  stem: () => new THREE.CylinderGeometry(0.75, 1, 1, 6, 1, true).translate(0, 0.5, 0),
  pinna: () => blade((t) => 0.17 * (1 - t ** 1.6) * (0.75 + 0.25 * Math.sin(t * 22)) + 0.02 * (1 - t), { rows: 9, bow: 0.12, fold: 0.18, teeth: 0.24 }),
  disc,
  heart: () => blade((t) => 0.5 * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.12)) ** 0.8 * (1 - t * 0.35), { rows: 7, bow: 0.16, fold: 0.22, vein: 0.34 }),
  clover: () => blade((t) => 0.52 * t ** 0.7 * (t > 0.86 ? 0.82 : 1), { rows: 6, bow: 0.22, fold: 0.42, vein: 0.3 }),
  petal: () => blade((t) => 0.3 * Math.sin(Math.PI * Math.min(1, t * 0.8 + 0.12)), { rows: 6, bow: -0.18, fold: 0.3, vein: 0.12 }),
  moss: () => {
    const parts = [];
    for (let i = 0; i < 6; i++) {
      const one = blade((t) => 0.11 * (1 - t) + 0.012, { rows: 2, bow: 0.18, fold: 0.3 });
      one.rotateX(-1.15 + (i % 3) * 0.32).rotateY((i / 6) * TAU);
      parts.push(one);
    }
    return join(parts);
  },
  cap: () => new THREE.LatheGeometry([[0, 1], [0.3, 0.96], [0.62, 0.78], [0.86, 0.45], [1, 0.05], [0.97, -0.03], [0.8, 0.12], [0.4, 0.3], [0, 0.36]].map(([x, y]) => new THREE.Vector2(x, y)), 20),
  seed: () => new THREE.SphereGeometry(1, 8, 6),
};
function join(parts) {
  const g = new THREE.BufferGeometry();
  const index = [];
  let from = 0;
  for (const part of parts) {
    for (const i of part.index.array) index.push(i + from);
    from += part.attributes.position.count;
  }
  for (const name of ["position", "normal", "color"]) g.setAttribute(name, new THREE.Float32BufferAttribute(parts.flatMap((part) => [...part.attributes[name].array]), 3));
  g.setIndex(index);
  return g;
}

/** A pile of the same shape. Plants draw themselves into it anew whenever they grow. */
class Pile {
  constructor(shape, most, material, scene) {
    this.mesh = new THREE.InstancedMesh(SHAPES[shape](), material, most);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.setColorAt(0, new THREE.Color());
    this.most = most;
    this.count = 0;
    scene.add(this.mesh);
  }
  add(matrix, colour) {
    if (this.count >= this.most) return;
    this.mesh.setMatrixAt(this.count, matrix);
    this.mesh.setColorAt(this.count++, colour);
  }
  done() {
    this.mesh.count = this.count;
    this.mesh.instanceMatrix.needsUpdate = this.mesh.instanceColor.needsUpdate = true;
    this.count = 0;
  }
}

const m = new THREE.Matrix4();
const q = new THREE.Quaternion();
const [ax, ay, az, size] = [V(), V(), V(), V()];
const hue = new THREE.Color();

export function garden(scene) {
  const soft = (options) => leafy(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, ...options }));
  const piles = {
    stem: new Pile("stem", 5200, new THREE.MeshStandardMaterial({ roughness: 0.7 }), scene),
    pinna: new Pile("pinna", 5200, soft(), scene),
    disc: new Pile("disc", 160, soft({ roughness: 0.36 }), scene),
    heart: new Pile("heart", 700, soft({ roughness: 0.42 }), scene),
    clover: new Pile("clover", 420, soft(), scene),
    petal: new Pile("petal", 160, leafy(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }), [1.0, 0.96, 0.98]), scene),
    moss: new Pile("moss", 3000, soft({ roughness: 0.9 }), scene),
    cap: new Pile("cap", 40, glowing(new THREE.MeshStandardMaterial({ roughness: 0.55, side: THREE.DoubleSide, emissive: new THREE.Color(0.16, 1, 0.5), emissiveIntensity: 0 })), scene),
    seed: new Pile("seed", 200, new THREE.MeshStandardMaterial({ roughness: 0.5 }), scene),
  };

  /** A thin round piece from a to b. */
  const stick = (a, b, thick, colour) => {
    ay.subVectors(b, a);
    const long = ay.length();
    if (long < 1e-5) return;
    q.setFromUnitVectors(UP, ay.divideScalar(long));
    piles.stem.add(m.compose(a, q, size.set(thick, long * 1.04, thick)), colour);
  };
  /** A leaf at a point, that points along `along` and turns its face to `face`. */
  const leaf = (pile, at, along, face, scale, colour, wide = 1) => {
    az.copy(along).normalize();
    ax.crossVectors(face, az);
    if (ax.lengthSq() < 1e-6) ax.set(1, 0, 0);
    ax.normalize();
    ay.crossVectors(az, ax);
    // What would reach through the glass stays shorter.
    for (let i = 0; i < 4 && Math.hypot(at.x + az.x * scale, at.z + az.z * scale) > wallAt(Math.min(2.5, at.y + az.y * scale)) - 0.01; i++) scale *= 0.72;
    m.makeBasis(ax, ay, az).scale(size.set(scale * wide, scale, scale)).setPosition(at);
    piles[pile].add(m, colour);
  };
  /** Nothing grows through glass: a point that would is pressed against it. */
  const inside = (p, gap = 0.03) => {
    p.y = Math.min(p.y, 2.5);
    const wall = wallAt(p.y) - gap;
    const r = Math.hypot(p.x, p.z);
    if (r > wall) {
      p.x *= wall / r;
      p.z *= wall / r;
    }
    return p;
  };

  const grow = {
    /** Curled like the head of a violin when young. It unrolls as it rises. */
    fern(plant, age, lean, wind) {
      const next = chance(plant.seed);
      const many = 7 + Math.floor(next() * 4);
      const big = plant.big ?? 0.8;
      const root = V(plant.x, groundAt(plant.x, plant.z) - 0.02, plant.z);
      const turn = next() * TAU;
      for (let f = 0; f < many; f++) {
        const [a, b, c, d] = [next(), next(), next(), next()];
        const old = age - f * 4.2 - a * 3;
        if (old <= 0) continue;
        const u = clamp(old / 17);
        const length = big * (0.72 + 0.42 * b) * (0.22 + 0.78 * ease(u * 1.15)) * clamp(old / 3) * (1 + clamp((old - 17) / 130) * 0.5);
        const curl = (1 - ease(u * 1.05)) * 7.2;
        const way = turn + f * 2.399 + c * 0.3;
        const steps = 15;
        const outward = V(Math.cos(way), 0, Math.sin(way));
        const across = V(-outward.z, 0, outward.x);
        const p = root.clone().addScaledVector(outward, 0.015);
        hue.setRGB(mix(0.19, 0.33, d), mix(0.42, 0.55, b), mix(0.07, 0.1, c));
        hue.lerp(new THREE.Color(0.5, 0.78, 0.14), (1 - u) * 0.6);
        const green = hue.clone();
        const brown = new THREE.Color(0.24, 0.3, 0.07).lerp(green, 0.4);
        const from = V();
        const dir = V();
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          const theta = 0.12 + d * 0.3 + (0.7 + a * 0.6) * t * ease(u) * 1.25 - curl * t * t * t;
          dir.copy(outward).multiplyScalar(Math.sin(theta)).addScaledVector(UP, Math.cos(theta));
          dir.addScaledVector(lean, 0.42 * t).addScaledVector(across, Math.sin(wind + f * 1.7 + t * 2) * 0.018 * t).normalize();
          from.copy(p);
          p.addScaledVector(dir, length / steps);
          inside(p);
          const ground = groundAt(p.x, p.z) + 0.02;
          if (p.y < ground) p.y = ground;
          dir.subVectors(p, from).normalize();
          stick(from, p, 0.0085 * (1.15 - t * 0.85) * big, brown);
          if (i < 3) continue;
          const open = clamp((u * 1.35 - t * 0.55) / 0.5);
          if (open <= 0) continue;
          const wide = length * 0.36 * Math.sin(Math.PI * clamp(0.1 + t * 0.92)) ** 0.75 * ease(open) + 0.004;
          const face = V().crossVectors(across, dir).normalize();
          if (face.y < 0) face.negate();
          for (const side of [-1, 1]) {
            const along = V().copy(across).multiplyScalar(side).addScaledVector(dir, 0.42 + (1 - open) * 1.6).addScaledVector(face, 0.12);
            leaf("pinna", p, along, face, wide, green);
          }
        }
        if (u > 0.9) leaf("pinna", p, dir, V(0, 1, 0.01), length * 0.09, green);
      }
    },

    /** Round leaves on long stems. They look at the window like faces. */
    coin(plant, age, lean, wind) {
      const next = chance(plant.seed);
      const root = V(plant.x, groundAt(plant.x, plant.z) - 0.02, plant.z);
      const tall = 0.5 * ease(age / 40) + 0.5 * ease((age - 20) / 130);
      const many = Math.floor(3 + clamp(age / 34) * 9 + clamp((age - 34) / 120) * 8);
      const trunk = (t) => V(root.x + lean.x * 0.42 * t * t, root.y + tall * t, root.z + lean.z * 0.42 * t * t);
      const bark = new THREE.Color(0.24, 0.17, 0.09);
      const green = new THREE.Color(0.36, 0.55, 0.16);
      for (let i = 0; i < 7; i++) stick(inside(trunk(i / 7)), inside(trunk((i + 1) / 7)), 0.02 * (1.3 - i / 9), bark);
      const light = V(lean.x, 0, lean.z).multiplyScalar(1.5).add(V(0, 0.62, 0));
      for (let i = 0; i < 24; i++) {
        const [a, b, c] = [next(), next(), next()];
        if (i >= many) continue;
        // The newest leaf is small and at the top, the oldest wide and at the bottom.
        const place = many < 2 ? 1 : (i + 1) / many;
        const old = age - i * 2.6;
        const s = ease(old / 14) * (0.86 + 0.24 * a) * mix(1, 0.72, place);
        if (s <= 0.02) continue;
        const way = i * 2.399 + plant.seed + b * 0.4;
        const from = inside(trunk(mix(0.25, 1, place)));
        const reach = (0.17 + 0.17 * (1 - place) + 0.1 * c) * s;
        const outward = V(Math.cos(way), mix(0.35, 1.5, place), Math.sin(way)).addScaledVector(lean, 0.8).normalize();
        const middle = from.clone().addScaledVector(outward, reach * 0.55);
        const end = inside(middle.clone().addScaledVector(outward, reach * 0.55).add(V(0, -0.02 + Math.sin(wind * 0.8 + i) * 0.003, 0)), 0.09);
        stick(from, middle, 0.0075, green);
        stick(middle, end, 0.0065, green);
        const face = light.clone().addScaledVector(outward, 0.55).normalize();
        const along = V().copy(outward).addScaledVector(face, -outward.dot(face));
        hue.setRGB(mix(0.13, 0.2, a), mix(0.4, 0.5, b), mix(0.09, 0.14, c)).lerp(new THREE.Color(0.42, 0.72, 0.16), (1 - ease(old / 22)) * 0.75);
        leaf("disc", end, along, face, 0.29 * s, hue);
      }
    },

    /** Climbs the glass from the inside and never comes out. */
    creeper(plant, age, lean, wind, sun) {
      const next = chance(plant.seed);
      const pace = 0.062;
      const long = Math.min(6.4, 1.9 * ease(age / 50) + clamp(age - 24, 0, 300) * 0.029);
      const steps = Math.floor(long / pace);
      let angle = Math.atan2(plant.z, plant.x);
      let y = groundAt(plant.x, plant.z) + 0.01;
      const p = V();
      const from = V();
      const bark = new THREE.Color(0.32, 0.2, 0.1);
      const drift = next() * 10;
      for (let i = 0; i <= steps; i++) {
        const [a, b, c] = [next(), next(), next()];
        const r = wallAt(y) - 0.028;
        from.copy(p);
        p.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
        const old = (long - i * pace) / pace;
        if (i) stick(from, p, 0.0095 * clamp(0.35 + old / 26), bark);
        if (i > 1) {
          const s = ease(old / 9) * (0.115 + 0.07 * a);
          const side = i % 2 ? 1 : -1;
          const outward = V(Math.cos(angle), 0.1, Math.sin(angle));
          const across = V(-Math.sin(angle), 0, Math.cos(angle));
          const along = across.multiplyScalar(side).add(V(0, 0.75 - b * 1.1 + Math.sin(wind + i) * 0.02, 0)).addScaledVector(outward, -0.35 - 0.3 * c);
          hue.setRGB(mix(0.12, 0.2, b), mix(0.36, 0.5, c), mix(0.07, 0.12, a)).lerp(new THREE.Color(0.62, 0.62, 0.2), (1 - ease(old / 16)) * 0.7);
          if (s > 0.004) leaf("heart", p.clone().addScaledVector(outward, -0.02), along, outward.addScaledVector(sun, 0.7), s, hue);
        }
        const up = 0.72 + 0.5 * Math.sin(i * 0.19 + drift) - clamp((y - 1.75) * 2.4) * 1.15;
        angle += (Math.cos(up) * (plant.seed % 2 ? 1 : -1) * pace) / Math.max(0.35, r);
        y = clamp(y + Math.sin(up) * pace, 0.5, 2.08);
      }
    },

    /** Wood sorrel. It opens its flowers when nobody looks. */
    sorrel(plant, age, lean, wind, sun, { bloom, night }) {
      const next = chance(plant.seed);
      const many = Math.floor(5 + clamp(age / 40) * 14);
      const root = V(plant.x, groundAt(plant.x, plant.z) - 0.02, plant.z);
      const pink = new THREE.Color(0.55, 0.3, 0.2);
      const line = (way, out, tall, thick, colour) => {
        const middle = V(Math.cos(way) * out * 0.35, tall * 0.62, Math.sin(way) * out * 0.35).add(root);
        const end = V(Math.cos(way) * out, tall, Math.sin(way) * out).addScaledVector(lean, 0.16).add(root);
        end.x += Math.sin(wind + way * 3) * 0.004;
        inside(end, 0.06);
        stick(root, middle, thick, colour);
        stick(middle, end, thick * 0.9, colour);
        return end;
      };
      for (let i = 0; i < 20; i++) {
        const [a, b, c] = [next(), next(), next()];
        const s = i < many ? ease((age - i * 1.7) / 9) : 0;
        if (s <= 0.02) continue;
        const end = line(i * 2.399, 0.2 * (0.35 + a * 0.9) * s, (0.12 + 0.13 * b) * s, 0.005, pink);
        hue.setRGB(mix(0.24, 0.34, a), mix(0.52, 0.66, b), mix(0.1, 0.16, c));
        for (let k = 0; k < 3; k++) {
          const w = (k / 3) * TAU + a * 5;
          // At night the three hearts fold down like an umbrella.
          leaf("clover", end, V(Math.cos(w), -0.05 - night * 1.5, Math.sin(w)).addScaledVector(lean, -0.2), V(Math.cos(w) * night, 1, Math.sin(w) * night).addScaledVector(lean, 0.6), 0.085 * s, hue);
        }
      }
      const flowers = age > 22 ? Math.min(7, 3 + Math.floor((age - 22) / 18)) : 0;
      for (let i = 0; i < 7; i++) {
        const [a, b] = [next(), next()];
        if (i >= flowers) continue;
        const end = line(i * 2.1 + 0.7, 0.13 + a * 0.15, 0.4 + 0.2 * b, 0.0065, pink);
        const open = bloom;
        const face = V(0.05, 0.8, 0).addScaledVector(lean, 1.3).normalize();
        const side = V().crossVectors(face, V(0.3, 0.1, 1)).normalize();
        const other = V().crossVectors(face, side);
        hue.setRGB(1.9, 1.62, 1.75);
        for (let k = 0; k < 5; k++) {
          const w = (k / 5) * TAU + open * 0.5;
          const along = V().addScaledVector(side, Math.cos(w)).addScaledVector(other, Math.sin(w)).multiplyScalar(0.15 + open * 1.1).addScaledVector(face, 1.15 - open * 0.75);
          leaf("petal", end, along, face, 0.155, hue, 0.55 + open * 0.75);
        }
        hue.setRGB(1, 0.72, 0.12);
        piles.seed.add(m.compose(end.addScaledVector(face, 0.012), q.identity(), size.setScalar(0.018 * (0.3 + open))), hue);
      }
    },

    /** They come in the first night, go, and come again somewhere else. */
    mushroom(plant, age) {
      const next = chance(plant.seed);
      for (let i = 0; i < 5; i++) {
        const [a, b, c, d] = [next(), next(), next(), next()];
        const old = age - i * 1.1;
        const s = ease(old / 5) * (0.6 + a * 0.6);
        if (s <= 0.02) continue;
        const [x, z] = [plant.x + (b - 0.5) * 0.24, plant.z + (c - 0.5) * 0.24];
        const foot = V(x, groundAt(x, z) - 0.01, z);
        const tall = (0.14 + d * 0.16) * s;
        const middle = foot.clone().add(V((b - 0.5) * 0.05, tall * 0.55, (c - 0.5) * 0.05));
        const top = inside(foot.clone().add(V((b - 0.5) * 0.12, tall, (c - 0.5) * 0.12)), 0.06);
        hue.setRGB(0.88, 0.8, 0.66);
        stick(foot, middle, 0.011 * s, hue);
        stick(middle, top, 0.009 * s, hue);
        ay.subVectors(top, middle).normalize();
        q.setFromUnitVectors(UP, ay);
        const flat = ease((old - 4) / 9);
        piles.cap.add(m.compose(top.addScaledVector(ay, -0.012), q, size.set(0.045 * s * (1 + flat * 0.7), 0.052 * s * (1 - flat * 0.35), 0.045 * s * (1 + flat * 0.7))), hue.setRGB(0.9, 0.66, 0.42));
      }
    },
  };

  // Every cushion of moss has its place from the start and waits until the green reaches it.
  const next = chance(77);
  const moss = Array.from({ length: 2900 }, () => {
    const [r, a] = [Math.sqrt(next()) * 0.99, next() * TAU];
    const [x, z] = [Math.cos(a) * r, Math.sin(a) * r];
    const far = Math.min(Math.hypot(x + 0.3, z + 0.2), Math.hypot(x - 0.55, z - 0.45) + 0.18, Math.hypot(x - 0.1, z + 0.75) + 0.3);
    return { x, z, far: far + next() * 0.16, turn: next() * TAU, big: 0.6 + next() * 0.75, tone: next() };
  });

  return {
    piles,
    /** Draws the garden as it is on a day. */
    draw({ plants, day, lean, sun, wind, bloom, night, wet }) {
      for (const one of moss) {
        const s = ease((day * 0.021 + 0.16 - one.far) / 0.14);
        if (s <= 0.03) continue;
        const wall = wallAt(0.55) - 0.03;
        if (Math.hypot(one.x, one.z) > wall) continue;
        q.setFromAxisAngle(UP, one.turn);
        hue.setRGB(mix(0.24, 0.46, one.tone), mix(0.42, 0.64, one.tone), 0.08).multiplyScalar(mix(1, 0.8, wet));
        const h = one.big * s * 0.062;
        piles.moss.add(m.compose(V(one.x, groundAt(one.x, one.z) - 0.012, one.z), q, size.set(h * 1.25, h * 1.35, h * 1.25)), hue);
      }
      for (const plant of plants) if (day > plant.born) grow[plant.kind](plant, day - plant.born, lean, wind, sun, { bloom, night });
      for (const pile of Object.values(piles)) pile.done();
      piles.cap.mesh.material.emissiveIntensity = night * 0.62;
    },
  };
}
