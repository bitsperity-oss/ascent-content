// A grain of sand as a small cut crystal: light goes in, bends, and comes out somewhere else. All sand near the eye is made of these.
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { randomFrom } from "./heap.js";
import { GLSL, isSmall, renderer, SUN, world } from "./stage.js";

/** Three stones, each a ball from which planes have cut pieces. */
const CUTS = 16;
const stones = [3, 8, 21].map((seed) => {
  const random = randomFrom(seed);
  const cuts = Array.from({ length: CUTS }, () => new THREE.Vector4(...new THREE.Vector3(random() - 0.5, random() - 0.5, random() - 0.5).normalize().toArray(), 0.62 + random() * 0.25));
  const shapes = new Map();
  /** The stone with more or fewer corners. Its planes are cut for every pixel, so corners only matter for the outline. */
  const shape = (fine) => {
    if (shapes.has(fine)) return shapes.get(fine);
    const ball = new THREE.IcosahedronGeometry(1, fine);
    ball.deleteAttribute("normal");
    ball.deleteAttribute("uv");
    const { index, attributes: { position: places } } = mergeVertices(ball, 1e-5);
    const v = new THREE.Vector3();
    for (let i = 0; i < places.count; i++) {
      v.fromBufferAttribute(places, i);
      let far = 1;
      for (const cut of cuts) {
        const along = v.x * cut.x + v.y * cut.y + v.z * cut.z;
        if (along > 0) far = Math.min(far, cut.w / along);
      }
      v.multiplyScalar(far * 1.12);
      places.setXYZ(i, v.x, v.y, v.z);
    }
    shapes.set(fine, { index, places });
    return shapes.get(fine);
  };
  return { cuts, shape };
});

const SPIN = "vec3 spin(vec4 q, vec3 v){ return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }";
const VERTEX = `
attribute vec3 at; attribute vec4 turn; attribute vec4 about; attribute float glow;
uniform float thin;
varying vec3 place, stone, eyed; varying vec4 mine, turned; varying float lit;
${SPIN}
void main(){
  // about: size, seed, how open to the sky, how flat
  vec3 form = vec3(1., mix(1., .72, about.w), mix(1.12, .92, about.w));
  // On the last beach the painted grains take over from these, the farthest first.
  float left_ = 1. - smoothstep(0., .25, thin * 1.3 - fract(about.y * 7.3 + about.w * 3.1));
  vec3 own = position * form * about.x * (thin > 0. ? left_ : 1.);
  vec3 p = at + spin(turn, own);
  place = p; stone = position; mine = about; lit = glow; turned = turn;
  vec4 v = modelViewMatrix * vec4(p, 1.);
  eyed = v.xyz;
  gl_Position = projectionMatrix * v;
}`;

export const sands = {
  ...world,
  shadow: { value: null },
  shadowFrom: { value: new THREE.Matrix4() },
  hasShadow: { value: 0 },
  thin: { value: 0 }, // how many of the grains are left out
  key: { value: 1 }, // how strong the sun is
  fill_: { value: 1 },
  flame: { value: new THREE.Vector4(0, 0, 0, 0) }, // a light among the grains: where, and how strong
  within: { value: 0 }, // in every grain a universe
  deep: { value: null },
  eye: { value: new THREE.Vector3() },
};
export const SHADOWS = `
uniform sampler2D shadow; uniform mat4 shadowFrom; uniform float hasShadow;
float shaded(vec3 p, float soft){
  if (hasShadow < .5) return 1.;
  vec4 s = shadowFrom * vec4(p, 1.); vec3 q = s.xyz * .5 + .5;
  if (q.z > 1. || q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) return 1.;
  float a = hash(gl_FragCoord.xy) * 6.283, sum = 0.;
  for (int i = 0; i < 6; i++) {
    float r = sqrt((float(i) + .5) / 6.) * soft; float t = a + float(i) * 2.4;
    float d = texture(shadow, q.xy + vec2(cos(t), sin(t)) * r).r;
    sum += smoothstep(.0, .008, q.z - d - .003);
  }
  return 1. - sum / 6.;
}`;
const FRAGMENT = `
${GLSL}
${SHADOWS}
uniform float key, fill_, within; uniform vec4 flame; uniform vec3 eye; uniform sampler2D deep;
varying vec3 place, stone, eyed; varying vec4 mine, turned; varying float lit;
${SPIN}
uniform vec4 cuts[CUTS];
// A dark room with one low, hard lamp and a long, dim window behind.
vec3 room(vec3 d){
  float a = max(dot(d, sun), 0.);
  vec3 c = LIGHT * (pow(a, 90.) * 16. + pow(a, 9.) * 1.1);
  c += vec3(.42, .55, .85) * smoothstep(.55, .95, d.x) * .10;
  c += vec3(.10, .11, .14) * (.3 + .7 * max(d.y, 0.)) * .5;
  return c;
}
void main(){
  vec3 v = normalize(eye - place);
  // On which of its planes is this place? Asked for every pixel, so the edges are sharp however close one comes.
  vec3 round_ = normalize(stone); float most = 0., second = 0.; vec3 flat_ = round_, other = round_;
  for (int i = 0; i < CUTS; i++) { float k = dot(round_, cuts[i].xyz) / cuts[i].w; if (k > most) { second = most; other = flat_; most = k; flat_ = cuts[i].xyz; } else if (k > second) { second = k; other = cuts[i].xyz; } }
  if (most < 1.) { second = most; other = flat_; most = 1.; flat_ = round_; }
  flat_ = normalize(mix(flat_, flat_ + other, .5 * smoothstep(.035, 0., most - second)));
  vec3 face = spin(turned, flat_);
  if (dot(face, v) < 0.) face = normalize(face - 1.05 * v * dot(face, v));
  float seed = mine.y;
  // Worn a little: not every place on a plane looks the same way.
  vec2 rub = vec2(n2(stone.xy * .31 + seed * 7.), n2(stone.yz * .33 + seed * 3.)) - .5;
  vec3 n = normalize(face + (vec3(rub, rub.x - rub.y)) * .34);
  float facing = max(dot(n, v), 0.);
  float fresnel = .045 + .955 * pow(1. - facing, 5.);
  float s = shaded(place + face * .12, .006) ;
  float open = mine.z;
  // Clear, honey, amber, milk and a few dark ones.
  vec3 tint = vec3(1., .93, .80); float milk = .16;
  if (seed > .46) { tint = vec3(1., .80, .50); milk = .22; }
  if (seed > .70) { tint = vec3(.98, .62, .28); milk = .2; }
  if (seed > .82) { tint = vec3(1., .96, .90); milk = .7; }
  if (seed > .95) { tint = vec3(.42, .20, .15); milk = .25; }
  float direct = max(dot(n, sun), 0.) * s;
  float through = pow(max(dot(-v, sun) * .5 + .5, 0.), 3.) * (.25 + .75 * s);
  vec3 c = tint * LIGHT * key * (direct * (.22 + milk * 1.2) + through * .42 * open);
  c += tint * vec3(.10, .115, .15) * fill_ * .22 * open * (.5 + .5 * n.y);
  // In, bent, against the back of the stone, out again.
  vec3 in_ = refract(-v, n, .66);
  vec3 back = normalize(-stone + (vec3(hash(seed * 91.), hash(seed * 47.), hash(seed * 13.)) - .5) * 1.3);
  vec3 out_ = refract(in_, back, 1.5);
  if (dot(out_, out_) < .01) out_ = reflect(in_, back);
  float sees = .25 + .75 * s;
  c += room(out_) * tint * tint * key * sees * (1. - fresnel) * (1. - milk) * (.35 + .65 * open);
  c += room(reflect(-v, n)) * fresnel * key * sees * (.3 + .7 * open);
  // Another grain that shines, close by.
  if (flame.w > .001) {
    vec3 to = flame.xyz - place; float d = dot(to, to);
    vec3 l = to / sqrt(d + .01);
    c += vec3(1., .54, .22) * flame.w * (max(dot(n, l), 0.) * .9 + .22 + pow(max(dot(-v, l) * .5 + .5, 0.), 4.) * .6) * tint / (1.0 + d * .55) * (.4 + .6 * open);
  }
  if (within > .001) {
    vec3 at_ = in_ * (1.4 + .4 * facing);
    vec2 uv = vec2(hash(seed * 311.), hash(seed * 173.)) + (stone.xy + at_.xy * .8) * .085;
    vec3 stars = texture(deep, uv).rgb * 1.5 + texture(deep, uv * 1.9 + at_.yz * .09 + .37).rgb * 1.1;
    vec3 hue = mix(vec3(1.35, .80, .42), vec3(.36, .66, 1.55), step(.42, hash(seed * 77.))); hue = mix(hue, vec3(1.05, .42, 1.35), step(.86, hash(seed * 29.)));
    float bright = .16 + 4.2 * pow(hash(seed * 53.), 6.);
    vec3 u = stars * hue * bright * (.35 + .9 * facing) * (.3 + .7 * open);
    u += hue * .022 * open * bright + room(reflect(-v, n)) * fresnel * key * .8 * sees + LIGHT * direct * .055 * key;
    c = mix(c, u * key, within);
  }
  if (lit > .001) {
    float core = pow(facing, 1.6);
    vec3 inner = vec3(1., .50, .15) * (.55 + 1.3 * core) + vec3(1., .78, .46) * pow(max(dot(normalize(in_), normalize(-stone)), 0.), 7.) * 4.2 + room(out_) * vec3(.9, .5, .2) * .5;
    c = c * (1. - lit * .5) + inner * lit * max(key, .85) * 1.25 * (.9 + .1 * sin(time * 2.1 + seed * 9.));
  }
  gl_FragColor = vec4(c, 1.);
}`;
const defines = { CUTS };
const crystals = stones.map(({ cuts }) => new THREE.ShaderMaterial({ defines, uniforms: { ...sands, cuts: { value: cuts } }, vertexShader: VERTEX, fragmentShader: FRAGMENT }));

const PARTS = 12, BINS = 64;
/** How many corners a stone needs that is so many pixels large, so that its outline is off by about half a one. Fewer
 *  corners also mean fewer pixels that two triangles share: those are painted twice. */
const LEAST = [3.5, 14, 45, Infinity];
/** Many grains at once, drawn from arrays: at (3), turn (4), about (4: size, seed, open, flat), glow (1).
 *  `finest`: the most corners they ever get. Before every picture `sort` picks those that can be seen. */
export function createGrains(count, { finest = isSmall ? 2 : 3, isOne = false, isShading = false } = {}) {
  const at = new Float32Array(count * 3), turn = new Float32Array(count * 4), about = new Float32Array(count * 4), glow = new Float32Array(count);
  const random = randomFrom(count);
  for (let i = 0; i < count; i++) {
    about.set([0.5, random(), 1, random()], i * 4);
    turn[i * 4 + 3] = 1;
  }
  // The first third is the first stone and so on. Every stone is there several times, with more and with fewer corners.
  const steps = isOne ? [finest] : Array.from({ length: finest + 1 }, (_, i) => i);
  const create = (levels) => {
    const group = new THREE.Group();
    const parts = levels.map((fine) => stones.map(({ shape }, k) => {
      const { index, places } = shape(fine);
      const geometry = new THREE.InstancedBufferGeometry();
      geometry.setIndex(index);
      geometry.setAttribute("position", places);
      const data = new THREE.InstancedInterleavedBuffer(new Float32Array((Math.floor((count * (k + 1)) / 3) - Math.floor((count * k) / 3)) * PARTS), PARTS);
      data.setUsage(THREE.StreamDrawUsage);
      for (const [name, size, from] of [["at", 3, 0], ["turn", 4, 3], ["about", 4, 7], ["glow", 1, 11]]) geometry.setAttribute(name, new THREE.InterleavedBufferAttribute(data, size, from));
      geometry.instanceCount = 0;
      const mesh = new THREE.Mesh(geometry, crystals[k]);
      mesh.frustumCulled = false;
      group.add(mesh);
      return { geometry, data, count: 0 };
    }));
    return { group, parts };
  };
  const seen = create(steps);
  const [second, third] = [Math.floor(count / 3), Math.floor((count * 2) / 3)];
  const put = (part, i) => {
    const to = part.count++ * PARTS, a = part.data.array;
    a[to] = at[i * 3]; a[to + 1] = at[i * 3 + 1]; a[to + 2] = at[i * 3 + 2];
    const q = i * 4;
    a[to + 3] = turn[q]; a[to + 4] = turn[q + 1]; a[to + 5] = turn[q + 2]; a[to + 6] = turn[q + 3];
    a[to + 7] = about[q]; a[to + 8] = about[q + 1]; a[to + 9] = about[q + 2]; a[to + 10] = about[q + 3];
    a[to + 11] = glow[i];
  };
  const finish = (parts) => {
    for (const part of parts.flat()) {
      part.geometry.instanceCount = part.count;
      if (!part.count) continue;
      part.data.clearUpdateRanges();
      part.data.addUpdateRange(0, part.count * PARTS);
      part.data.needsUpdate = true;
    }
  };
  const clear = (parts) => { for (const part of parts.flat()) part.count = 0; };
  const next = new Int32Array(count), level = new Uint8Array(count), far = new Float32Array(count), first = new Int32Array(BINS);
  const shade = isShading ? create([1]) : undefined;
  return {
    group: seen.group, at, turn, about, glow, count,
    /** Picks the grains that `eye` sees in a picture that is `high` pixels high, the nearest first: they hide the others. */
    sort(eye, high) {
      const m = eye.matrixWorldInverse.elements, p = eye.projectionMatrix.elements;
      const [wideX, wideY] = [Math.hypot(p[0], 1), Math.hypot(p[5], 1)];
      let [low, most] = [Infinity, 0];
      for (let i = 0; i < count; i++) {
        const x = at[i * 3], y = at[i * 3 + 1], z = at[i * 3 + 2], r = about[i * 4] * 1.3;
        far[i] = -1;
        if (y < -900 || r <= 0) continue;
        const d = -(m[2] * x + m[6] * y + m[10] * z + m[14]);
        if (d < eye.near - r) continue;
        const u = p[0] * (m[0] * x + m[4] * y + m[8] * z + m[12]) - p[8] * d, v = p[5] * (m[1] * x + m[5] * y + m[9] * z + m[13]) - p[9] * d;
        if (Math.abs(u) > d + r * wideX || Math.abs(v) > d + r * wideY) continue;
        far[i] = Math.max(0, d);
        if (d < low) low = d;
        if (d > most) most = d;
        const pixels = (r * p[5] * high * 0.5) / Math.max(d, 1e-3);
        let k = 0;
        while (k < steps.length - 1 && pixels > LEAST[k]) k++;
        level[i] = k;
      }
      first.fill(-1);
      const scale = (BINS - 0.01) / Math.max(1e-6, most - low);
      for (let i = count - 1; i >= 0; i--) {
        if (far[i] < 0) continue;
        const bin = Math.max(0, Math.min(BINS - 1, Math.floor((far[i] - low) * scale)));
        next[i] = first[bin];
        first[bin] = i;
      }
      clear(seen.parts);
      for (let bin = 0; bin < BINS; bin++) for (let i = first[bin]; i >= 0; i = next[i]) put(seen.parts[level[i]][i < second ? 0 : i < third ? 1 : 2], i);
      finish(seen.parts);
    },
    /** All of them with few corners, for the shadow they throw. */
    shade() {
      clear(shade.parts);
      for (let i = 0; i < count; i++) if (at[i * 3 + 1] > -900) put(shade.parts[0][i < second ? 0 : i < third ? 1 : 2], i);
      finish(shade.parts);
      return shade.group;
    },
  };
}

/** Only the skin of grains: what mirrors at the edge. Light that is added, so that one sees what is inside. */
export function shell(grains) {
  const uniforms = { ...sands, shine: { value: 1 } };
  const material = (cuts) => new THREE.ShaderMaterial({
    defines, uniforms: { ...uniforms, cuts: { value: cuts } }, vertexShader: VERTEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    fragmentShader: FRAGMENT.replace("gl_FragColor = vec4(c, 1.);", `vec3 rim = vec3(.55, .70, 1.2) * pow(1. - facing, 3.) * .55 + room(reflect(-v, n)) * fresnel * .9;
  gl_FragColor = vec4(rim * shine, 1.);`).replace("uniform float key,", "uniform float shine, key,"),
  });
  const group = grains.group.clone(true);
  group.children.forEach((mesh, k) => (mesh.material = material(stones[k % 3].cuts)));
  return { group, uniforms };
}

// The shadow of the heap: the same grains, seen by the sun.
const reach = 27;
const sunny = new THREE.OrthographicCamera(-reach, reach, reach, -reach, 1, 101);
sunny.position.copy(SUN).multiplyScalar(50);
sunny.lookAt(0, 2, 0);
const shadowMap = new THREE.WebGLRenderTarget(isSmall ? 1024 : 2048, isSmall ? 1024 : 2048, { type: THREE.FloatType, format: THREE.RedFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const darkness = new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: "void main(){ gl_FragColor = vec4(gl_FragCoord.z, 0., 0., 1.); }" });
const shadeScene = new THREE.Scene();
shadeScene.overrideMaterial = darkness;
export function castShadow(grains) {
  const group = grains.shade();
  if (!group.parent) shadeScene.add(group);
  sunny.updateMatrixWorld();
  sands.shadowFrom.value.multiplyMatrices(sunny.projectionMatrix, sunny.matrixWorldInverse);
  sands.shadow.value = null;
  renderer.setRenderTarget(shadowMap);
  renderer.setClearColor(0xffffff, 1);
  renderer.clear();
  renderer.render(shadeScene, sunny);
  renderer.setClearColor(0x000000, 1);
  sands.shadow.value = shadowMap.texture;
  sands.hasShadow.value = 1;
}
