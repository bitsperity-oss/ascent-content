// Trees that grow: the branches reach for points of light that hang in the crown, as real ones do, and every piece knows when it came.
import { GLSL, scene, solid, THREE } from "./stage.js";

const chance = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/** Lets a tree grow towards the light and gives back its pieces: where, from where, how thick, and when from 0 to 1. */
function grow({ seed, lights, step, reach, take, high }) {
  const next = chance(seed);
  const wants = [];
  while (wants.length < lights) {
    const [x, y, z] = [next() * 2 - 1, next() * 2 - 1, next() * 2 - 1];
    const r = Math.hypot(x, y, z);
    if (r > 1 || r < 0.25) continue;
    wants.push([x * 0.56, high + y * 0.36 - 0.10 * (x * x + z * z), z * 0.56]);
  }
  const nodes = [{ p: [0, 0, 0], up: -1, far: 0, kids: 0 }];
  // The trunk, a little crooked.
  while (nodes.at(-1).p[1] < high - 0.36) {
    const a = nodes.at(-1);
    const t = a.p[1] * 9;
    nodes.push({ p: [Math.sin(t) * 0.022, a.p[1] + step, Math.sin(t * 1.3 + 1) * 0.018], up: nodes.length - 1, far: a.far + step, kids: 0 });
  }
  // Every light remembers the piece that is nearest, so only new pieces have to be measured.
  const near = wants.map(() => [reach, -1]);
  let from = 0;
  for (let round = 0; round < 90 && wants.length; round++) {
    const pulls = new Map();
    const end = nodes.length;
    for (let w = wants.length - 1; w >= 0; w--) {
      let [best, at] = near[w];
      for (let i = from; i < end; i++) {
        const { p } = nodes[i];
        const d = Math.hypot(p[0] - wants[w][0], p[1] - wants[w][1], p[2] - wants[w][2]);
        if (d < best) [best, at] = [d, i];
      }
      near[w] = [best, at];
      if (at < 0) continue;
      if (best < take) {
        wants.splice(w, 1);
        near.splice(w, 1);
        continue;
      }
      const pull = pulls.get(at) ?? [0, 0, 0];
      for (let k = 0; k < 3; k++) pull[k] += (wants[w][k] - nodes[at].p[k]) / best;
      pulls.set(at, pull);
    }
    from = end;
    if (!pulls.size) break;
    for (const [i, pull] of pulls) {
      const a = nodes[i];
      if (a.kids > 3) continue;
      const l = Math.hypot(...pull) || 1;
      const way = pull.map((v) => v / l + (next() - 0.5) * 0.45);
      way[1] -= 0.06;
      const s = Math.hypot(...way);
      nodes.push({ p: a.p.map((v, k) => v + (way[k] / s) * step), up: i, far: a.far + step, kids: 0 });
      a.kids++;
    }
  }
  // As thick as all that hangs on it.
  for (const one of nodes) one.load = 0;
  for (let i = nodes.length - 1; i > 0; i--) {
    nodes[i].load += 1;
    nodes[nodes[i].up].load += nodes[i].load;
  }
  const most = Math.max(...nodes.map((n) => n.far));
  for (const one of nodes) {
    one.r = 0.0020 + 0.00105 * one.load ** 0.44 + 0.016 * Math.exp(-one.p[1] * 24);
    one.when = one.far / most;
    one.isTip = one.kids === 0;
  }
  return nodes;
}

function shape(nodes, { sides, leaves, size, seed }) {
  const next = chance(seed);
  const bark = { axis: [], from: [], out: [], info: [], index: [] };
  nodes.forEach((one, i) => {
    if (one.up < 0) return;
    const a = nodes[one.up];
    const way = new THREE.Vector3(...one.p).sub(new THREE.Vector3(...a.p)).normalize();
    const u = new THREE.Vector3(1, 0.02, 0.1).cross(way).normalize();
    const v = way.clone().cross(u);
    const at = bark.axis.length / 3;
    for (const [end, r] of [[a, Math.min(a.r, one.r * 1.5)], [one, one.r]]) for (let k = 0; k <= sides; k++) {
      const t = (k / sides) * Math.PI * 2;
      const o = u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v, Math.sin(t));
      // They reach into each other a little, so that no light falls through a bend.
      const over = (end === a ? -0.6 : 0.35) * r;
      bark.axis.push(end.p[0] + way.x * over, end.p[1] + way.y * over, end.p[2] + way.z * over);
      bark.from.push(...a.p);
      bark.out.push(o.x, o.y, o.z);
      bark.info.push(r, a.when, one.when, k / sides);
    }
    for (let k = 0; k < sides; k++) bark.index.push(at + k, at + k + 1, at + sides + 1 + k, at + k + 1, at + sides + 2 + k, at + sides + 1 + k);
    void i;
  });
  const wood = new THREE.BufferGeometry();
  for (const name of ["axis", "from", "out"]) wood.setAttribute(name, new THREE.Float32BufferAttribute(bark[name], 3));
  wood.setAttribute("info", new THREE.Float32BufferAttribute(bark.info, 4));
  wood.setIndex(bark.index);

  const thin = nodes.filter((n) => n.load < 9 && n.up >= 0);
  const leaf = { axis: [], out: [], info: [], corner: [], index: [] };
  const middle = nodes.reduce((s, n) => s + n.p[1], 0) / nodes.length;
  for (let i = 0; i < leaves; i++) {
    const one = thin[Math.floor(next() * thin.length)];
    const spread = size * 0.9;
    const p = one.p.map((v) => v + (next() - 0.5) * spread);
    const o = new THREE.Vector3(p[0], (p[1] - middle) * 1.25 + 0.05, p[2]).normalize();
    const face = new THREE.Vector3(o.x + (next() - 0.5) * 1.5, o.y + (next() - 0.5) * 1.5, o.z + (next() - 0.5) * 1.5).normalize();
    const u = new THREE.Vector3(next() - 0.5, next() - 0.5, next() - 0.5).cross(face).normalize();
    const v = face.clone().cross(u);
    const s = size * (0.6 + next() * 0.75);
    const [r1, r2] = [next(), Math.floor(next() * 4)];
    const at = leaf.axis.length / 3;
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      leaf.axis.push(...p);
      leaf.out.push(o.x, o.y, o.z);
      leaf.corner.push((u.x * a + v.x * b) * s, (u.y * a + v.y * b) * s, (u.z * a + v.z * b) * s);
      leaf.info.push(one.when, r1, (a + 1) / 2 / 4 + r2 / 4, (b + 1) / 2);
    }
    leaf.index.push(at, at + 1, at + 2, at, at + 2, at + 3);
  }
  const crown = new THREE.BufferGeometry();
  for (const name of ["axis", "out", "corner"]) crown.setAttribute(name, new THREE.Float32BufferAttribute(leaf[name], 3));
  crown.setAttribute("info", new THREE.Float32BufferAttribute(leaf.info, 4));
  crown.setIndex(leaf.index);
  return { wood, crown };
}

/** Four sprays of blossom above, four of leaves below. White is the petal, the green channel the shade between. */
const sprays = (() => {
  const S = 128;
  const canvas = Object.assign(document.createElement("canvas"), { width: S * 4, height: S * 2 });
  const c = canvas.getContext("2d");
  const next = chance(3);
  for (let k = 0; k < 4; k++) {
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4 + k;
      const d = Math.sqrt(i / 9) * S * 0.34;
      const r = S * (0.1 + next() * 0.035);
      c.save();
      c.translate(S * (k + 0.5) + Math.cos(a) * d, S * 0.5 + Math.sin(a) * d);
      c.rotate(next() * 6);
      c.scale(1, 0.72 + next() * 0.28);
      for (let j = 0; j < 5; j++) {
        c.rotate((Math.PI * 2) / 5);
        const g = c.createRadialGradient(0, 0, 0, 0, -r * 0.6, r);
        g.addColorStop(0, "rgb(255,70,60)");
        g.addColorStop(0.45, "rgb(255,205,90)");
        g.addColorStop(1, "rgb(255,255,120)");
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(0, 0);
        c.bezierCurveTo(-r * 0.75, -r * 0.45, -r * 0.45, -r * 1.15, 0, -r * 0.95);
        c.bezierCurveTo(r * 0.45, -r * 1.15, r * 0.75, -r * 0.45, 0, 0);
        c.fill();
      }
      c.restore();
    }
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4 + k;
      const d = Math.sqrt(i / 12) * S * 0.33;
      const r = S * (0.15 + next() * 0.05);
      c.save();
      c.translate(S * (k + 0.5) + Math.cos(a) * d, S * 1.5 + Math.sin(a) * d);
      c.rotate(a + 1.57 + (next() - 0.5));
      const light = 150 + next() * 105;
      const g = c.createLinearGradient(-r * 0.4, 0, r * 0.4, 0);
      g.addColorStop(0, `rgb(255,${light},0)`);
      g.addColorStop(0.49, `rgb(255,${light * 0.84},0)`);
      g.addColorStop(0.5, `rgb(255,${light * 0.62},0)`);
      g.addColorStop(1, `rgb(255,${light * 0.9},0)`);
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(0, r * 0.9);
      c.quadraticCurveTo(-r * 0.62, 0, 0, -r * 0.95);
      c.quadraticCurveTo(r * 0.62, 0, 0, r * 0.9);
      c.fill();
      c.restore();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.flipY = false;
  texture.anisotropy = 4;
  return texture;
})();

export const seasons = { sprays: { value: sprays }, /** blossom, leaves, gold in the leaves, snow on the wood */ crown: { value: new THREE.Vector4(0, 0, 0, 1) }, wind: { value: 0 } };
const GROW = `
attribute vec4 i_tree, i_more; attribute vec3 axis, out_; attribute vec4 info; uniform float time, wind; uniform vec4 crown;
varying vec3 p, n; varying vec4 k_;
float size_(){ return i_tree.w * mix(.10, 1., pow(i_more.x, .85)); }
vec3 stand(vec3 q){ float c = cos(i_more.y), s = sin(i_more.y); float h = size_(); vec3 w = vec3(q.x * c + q.z * s, q.y, -q.x * s + q.z * c) * h;
  float b = q.y * q.y * wind; w += h * b * vec3(sin(time * 1.1 + i_tree.x) * .016, 0., cos(time * .9 + i_tree.z) * .012); return w + i_tree.xyz; }`;

export function buildTree({ high, trees, ...options }) {
  const { wood, crown } = shape(grow({ high, ...options }), options);
  const place = new THREE.InstancedBufferAttribute(new Float32Array(trees * 4), 4);
  const more = new THREE.InstancedBufferAttribute(new Float32Array(trees * 4), 4);
  const make = (geometry, material) => {
    const own = new THREE.InstancedBufferGeometry();
    own.setIndex(geometry.index);
    for (const [name, one] of Object.entries(geometry.attributes)) own.setAttribute(name === "out" ? "out_" : name, one);
    own.setAttribute("position", geometry.attributes.axis);
    own.setAttribute("i_tree", place);
    own.setAttribute("i_more", more);
    own.instanceCount = trees;
    const mesh = new THREE.Mesh(own, material);
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  };
  const trunk = make(wood, solid(
    `${GROW} attribute vec3 from;
void main(){
  float g = i_more.x > 0. ? .40 + i_more.x * .66 : 0., t = clamp((g - info.y) / max(info.z - info.y, .001), 0., 1.);
  vec3 q = mix(from, axis, t); float r = info.x * clamp((g - info.y) * 2.6 + .16, 0., 1.) * step(info.y, g) * mix(1.25, 1., i_more.x);
  vec3 w = stand(q + out_ * r); float c = cos(i_more.y), s = sin(i_more.y);
  n = vec3(out_.x * c + out_.z * s, out_.y, -out_.x * s + out_.z * c); p = w; k_ = vec4(info.w, q.y, 0., 0.);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
}`,
    `varying vec3 p, n; varying vec4 k_; uniform vec4 crown;
void main(){
  vec3 m = normalize(n), v = normalize(eye - p);
  float rough = texture2D(noise, vec2(k_.x * 1.5, k_.y * 1.6)).a * .6 + texture2D(noise, vec2(k_.x * 4., k_.y * 4.)).b * .4;
  float s = sunAt(p, m), c = max((dot(m, sun) + .15) / 1.15, 0.);
  vec3 bark = mix(vec3(.050, .040, .036), vec3(.22, .175, .145), rough);
  bark = mix(bark, vec3(.93, .95, .98), smoothstep(.45, .8, m.y + (rough - .5) * .5) * crown.w);
  vec3 col = bark * (sunIs * c * s * 1.15 + skyOn(m) * mix(.5, .9, smoothstep(0., .4, k_.y)));
  col += pow(1. - abs(dot(m, v)), 3.) * s * sunIs * .12;
  gl_FragColor = vec4(mist(col, p), 1.);
}`,
    seasons,
    { side: THREE.DoubleSide },
  ));
  const LEAF = `varying vec4 k_; varying vec2 much; uniform sampler2D sprays; float cover(){ float a = texture2D(sprays, vec2(k_.z, k_.w)).a; return a; }`;
  const leaves = make(crown, solid(
    `${GROW} attribute vec3 corner; varying vec2 much;
void main(){
  float r = info.y, g = i_more.x > 0. ? .40 + i_more.x * .66 : 0.;
  float bloom = smoothstep(r * .7, r * .7 + .3, crown.x), leaf = smoothstep(r * .75, r * .75 + .25, crown.y);
  float is = max(bloom, leaf) * smoothstep(info.x, info.x + .10, g);
  float flower = step(leaf, bloom + .001);
  vec3 q = stand(axis); float c = cos(i_more.y), s = sin(i_more.y);
  vec3 o = corner * mix(.95, 1.12, flower) * is * (1. + .14 * sin(time * 2.3 + r * 40.) * wind);
  vec3 w = q + vec3(o.x * c + o.z * s, o.y, -o.x * s + o.z * c) * size_() * mix(1.9, 1., i_more.x);
  p = w; n = vec3(out_.x * c + out_.z * s, out_.y, -out_.x * s + out_.z * c);
  k_ = vec4(r, is, info.z, info.w * .5 + (flower > .5 ? 0. : .5)); much = vec2(flower, length(axis.xz));
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
}`,
    `${LEAF} varying vec3 p, n; uniform vec4 crown;
void main(){
  vec4 t = texture2D(sprays, vec2(k_.z, k_.w)); float a = clamp((t.a - .5) / max(fwidth(t.a), .001) + .5, 0., 1.); if (a < .1) discard;
  vec3 m = normalize(n), v = normalize(eye - p);
  float s = sunAt(p, m * .5), c = dot(m, sun);
  float in_ = smoothstep(.05, .46, much.y);
  vec3 pink = mix(vec3(.96, .56, .62), vec3(1., .92, .90), t.g * .55 + k_.x * .45); pink = mix(vec3(.86, .40, .44), pink, smoothstep(.15, .7, t.g)); pink = mix(vec3(.80, .38, .44), pink, .35 + .65 * in_);
  vec3 green = mix(vec3(.10, .23, .045), vec3(.26, .42, .09), k_.x) * (.5 + t.g * .8);
  vec3 gold = mix(vec3(.72, .30, .05), vec3(.90, .60, .10), k_.x) * (.5 + t.g * .75);
  vec3 leaf = mix(mix(green, gold, smoothstep(k_.x * .7, k_.x * .7 + .3, crown.z)), pink, much.x);
  // Light comes through petals and leaves from behind.
  float thru = pow(max(dot(-v, sun) * .5 + .5, 0.), 2.);
  vec3 col = leaf * (sunIs * s * (max(c, 0.) * .95 + .16 + thru * .55) + skyOn(m) * mix(.50, 1., in_) * mix(.95, 1.05, much.x));
  col += leaf * leaf * (1. - s) * sunIs * .16;
  gl_FragColor = vec4(mist(col, p), a);
}`,
    seasons,
    { side: THREE.DoubleSide, alphaToCoverage: true, cut: `${LEAF} void main(){ if (cover() < .5 || k_.y < .02) discard; gl_FragColor = vec4(1.); }` },
  ));
  return {
    trunk,
    leaves,
    /** Where a tree stands, how high it gets, how far it has grown from 0 to 1, and how it is turned. */
    set(i, x, y, z, height, grown, turn = i * 2.4) {
      place.array.set([x, y, z, grown > 0.001 ? height : 0], i * 4);
      more.array.set([grown, turn, 0, 0], i * 4);
      place.needsUpdate = more.needsUpdate = true;
    },
  };
}
void GLSL;
