// Wood, cloth, stone and paint for the small things of the valley: pieces with a colour each, melted into one mesh, in the light of the valley.
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { heightAt, noise, paint, randomOf, THREE } from "../../shared/together/valley.js";

export const MATT = 0;
export const CLOTH = 1;
export const WOOD = 2;
export const SHINY = 3;
const colour = new THREE.Color();
/** #rrggbb as light, not as a number on a screen. */
export const rgb = (tint) => (Array.isArray(tint) ? tint : colour.set(tint).toArray());

const m = new THREE.Matrix4();
const e = new THREE.Euler();
const q = new THREE.Quaternion();
const p = new THREE.Vector3();
const s = new THREE.Vector3();
/**
 * One piece. at, turn (x, y, z in radians), size (number or three). glow: how much it shines by itself. swing: how far the wind moves it.
 * tint may be a function of the place in the piece, for stripes.
 */
export function piece(shape, tint, { at = [0, 0, 0], turn = [0, 0, 0], size = 1, kind = MATT, glow = 0, swing = 0 } = {}) {
  const g = shape.index ? shape.toNonIndexed() : shape.clone();
  const many = g.attributes.position.count;
  if (!g.attributes.normal) g.computeVertexNormals();
  const [rest, tints, own] = [new Float32Array(many * 3), new Float32Array(many * 4), new Float32Array(many * 2)];
  const from = g.attributes.position;
  for (let i = 0; i < many; i++) {
    const at_ = [from.getX(i), from.getY(i), from.getZ(i)];
    rest.set(at_, i * 3);
    // Stripes have hard edges, so a whole triangle asks from its middle.
    const t = Math.floor(i / 3) * 3;
    const middle = [0, 1, 2].map((k) => (from.getComponent(t, k) + from.getComponent(t + 1, k) + from.getComponent(t + 2, k)) / 3);
    tints.set([...rgb(typeof tint === "function" ? tint(middle, at_) : tint), glow], i * 4);
    own.set([kind, typeof swing === "function" ? swing(at_) : swing], i * 2);
  }
  g.applyMatrix4(m.compose(p.set(...at), q.setFromEuler(e.set(...turn, "YXZ")), typeof size === "number" ? s.setScalar(size) : s.set(...size)));
  for (const name of Object.keys(g.attributes)) if (name !== "position" && name !== "normal") g.deleteAttribute(name);
  g.setAttribute("rest", new THREE.BufferAttribute(rest, 3));
  g.setAttribute("tint", new THREE.BufferAttribute(tints, 4));
  g.setAttribute("own", new THREE.BufferAttribute(own, 2));
  return g;
}
export const move = (g, x, y, z, turn = 0, size = 1) => g.applyMatrix4(m.compose(p.set(x, y, z), q.setFromEuler(e.set(0, turn, 0)), s.setScalar(size)));
export const fuse = (list) => mergeGeometries(list.flat(9));

export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const ball = (r, detail = 2) => new THREE.IcosahedronGeometry(r, detail);
export const rod = (r, h, low = r, sides = 10) => new THREE.CylinderGeometry(r, low, h, sides).translate(0, h / 2, 0);
export const lathe = (line, sides = 24) => new THREE.LatheGeometry(line.map(([x, y]) => new THREE.Vector2(x, y)), sides);
/** A stick from one point to another. */
export function stick(a, b, r = 0.05, tint = "#7a5636", more = {}) {
  const [A, B] = [new THREE.Vector3(...a), new THREE.Vector3(...b)];
  const long = A.distanceTo(B);
  const g = piece(more.flat ? box(r * 2, long, more.flat * 2) : new THREE.CylinderGeometry(more.thin ?? r, r, long, more.sides ?? 7), tint, { kind: WOOD, ...more });
  return g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize())).translate(...A.add(B).multiplyScalar(0.5).toArray());
}
/** Something round that is not quite round: a stone, a bush, a loaf. */
export function lump(r, rough = 0.2, seed = 1, detail = 3, squash = 1) {
  const g = new THREE.IcosahedronGeometry(r, detail);
  const at = g.attributes.position;
  for (let i = 0; i < at.count; i++) {
    const [x, y, z] = [at.getX(i) / r, at.getY(i) / r, at.getZ(i) / r];
    const k = 1 + rough * (noise(x * 1.7 + seed * 3.1, y * 1.7 + z * 1.3 + seed) + 0.4 * noise(x * 4 + z * 3 + seed, y * 4 - z * 2));
    at.setXYZ(i, x * r * k, y * r * k * squash, z * r * k);
  }
  g.deleteAttribute("uv");
  g.computeVertexNormals();
  return g;
}

export const flame = { value: 1 };
let clayMaterial;
/** The one material of all these pieces. */
export const clay = () => (clayMaterial ??= paint({
  uniforms: { flame },
  head: "attribute vec4 tint; attribute vec3 rest; attribute vec2 own; uniform float flame; varying vec3 up, rest_; varying vec4 hue; varying float kind;",
  vertex: `void main(){ vec4 w = modelMatrix * vec4(position, 1.); if (own.y > 0.) { float g = time * 1.7 + w.x * .8 + w.z * .6; w.xyz += own.y * vec3(sin(g) + .4 * sin(g * 2.3 + w.y * 3.), .25 * sin(g * 1.7), .8 * cos(g * .9) + .4 * sin(g * 2.9 + w.y * 2.)); }
    at = w.xyz; up = mat3(modelMatrix) * normal; hue = tint; rest_ = rest; kind = own.x; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragment: `void main(){ if (mirrored > .5 && at.y < 0.) discard; vec3 to = normalize(cameraPosition - at); vec3 n = normalize(up); if (dot(n, to) < 0.) n = -n; vec3 k = hue.rgb;
    float a = texture2D(noise, vec2(rest_.x + rest_.z * .7, rest_.y) * .45).r, b = texture2D(noise, vec2(rest_.x - rest_.z, rest_.y * 1.3 + rest_.z) * 1.9).g;
    if (kind > 1.5 && kind < 2.5) { vec3 r_ = abs(rest_); float g = texture2D(noise, vec2(rest_.y * .10, (rest_.x + rest_.z) * 1.6)).b; k *= (.62 + .62 * g) * (.88 + .24 * b); n = normalize(n + vec3(g - .5, 0., b - .5) * .35); }
    else k *= (.80 + .28 * a) * (.86 + .28 * b);
    float shade = sunny(at + n * .06); vec3 c = k * lit(at + n * .06, n, .95);
    float edge = pow(1. - max(dot(n, to), 0.), 3.);
    c += k * sunIs * shade * edge * pow(max(dot(-to, sunTo), 0.), 2.) * 1.4;
    if (kind > .5 && kind < 1.5) c += k * sunIs * shade * max(dot(-n, sunTo), 0.) * .62; // cloth lets the sun through
    if (kind > 2.5) { vec3 r = reflect(-to, n); c += air(r) * (.05 + .5 * edge) + sunIs * shade * pow(max(dot(r, sunTo), 0.), 90.) * 1.6; }
    c += hue.rgb * hue.a * flame;
    gl_FragColor = vec4(c, 1.); }`,
}));

/** Pieces as one thing in the valley. near: it is only for the eye close by, so the bay does not mirror it. */
export function thing(list, { near = true, material = clay() } = {}) {
  const mesh = new THREE.Mesh(fuse(list), material);
  mesh.geometry.computeBoundingSphere();
  if (near) mesh.layers.set(1);
  return mesh;
}

// ------------------------------------------------------------------------------------------------ ground

/**
 * A piece of ground that can bear a close look: points every `cell` metres over the coarse land, with tufts, stones or snow.
 * kind: grass, sand, snow, cobbles. level: { x, z, r, y, soft } makes a round place flat. Gives back { group, at(x, z) }.
 */
const KINDS = { grass: 0, sand: 1, snow: 2, cobbles: 3 };
export function plot({ x: X, z: Z, wide, deep = wide, cell = 0.5, kind = "grass", up = 0.3, level, tufts = 0, seed = 3, bare = () => false, tall = 1, rise }) {
  const [w, d] = [Math.round(wide / cell), Math.round(deep / cell)];
  const edge = Math.min(wide, deep) * 0.18;
  const at = (x, z) => {
    const border = Math.min(wide / 2 - Math.abs(x - X), deep / 2 - Math.abs(z - Z));
    let y = heightAt(x, z) + (up + noise(x * 0.5, z * 0.5) * 0.1 + noise(x * 0.17 + 5, z * 0.17) * 0.24 * (kind === "sand" ? 0.4 : 1)) * Math.min(1, Math.max(0, border / edge)) - Math.max(0, 1 - border / edge) ** 2 * 1.6;
    if (rise) y = rise(x, z, y);
    if (level) {
      const r = Math.hypot(x - level.x, z - level.z);
      const k = Math.min(1, Math.max(0, (level.r + (level.soft ?? 2) - r) / (level.soft ?? 2)));
      y = y + (level.y - y) * k * k * (3 - 2 * k);
    }
    return y;
  };
  const g = new THREE.PlaneGeometry(wide, deep, w, d).rotateX(-Math.PI / 2).translate(X, 0, Z);
  const v = g.attributes.position;
  for (let i = 0; i < v.count; i++) v.setY(i, at(v.getX(i), v.getZ(i)));
  g.computeVertexNormals();
  const group = new THREE.Group();
  const ground = new THREE.Mesh(g, paint({
    uniforms: { kind: { value: KINDS[kind] }, centre: { value: new THREE.Vector4(level?.x ?? X, level?.z ?? Z, level?.r ?? 0, 0) } },
    head: "varying vec3 up; uniform float kind; uniform vec4 centre;",
    vertex: "void main(){ at = position; up = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
    fragment: `void main(){ vec4 a = texture2D(noise, at.xz * .05), b = texture2D(noise, at.xz * .31), f = texture2D(noise, at.xz * 1.7); vec3 n = normalize(up); vec3 to = normalize(cameraPosition - at); vec3 k; float gloss = 0.;
      float isIn = step(length(at.xz - centre.xy), centre.z);
      if (kind < .5) { k = mix(vec3(.050, .080, .022), vec3(.15, .155, .055), a.r * .55 + b.r * .45) * (.7 + .6 * f.g); n = normalize(n + vec3(b.g - .5, 0., b.b - .5) * .8 + vec3(f.r - .5, 0., f.b - .5) * .5); k = mix(k, vec3(.20, .185, .165) * (.6 + .7 * f.r), smoothstep(.80, .62, up.y + (b.r - .5) * .2)); }
      else if (kind < 1.5) { k = mix(vec3(.42, .33, .21), vec3(.56, .455, .31), a.g * .5 + b.r * .5) * (.86 + .24 * f.g); float ripple = sin(at.x * 2.6 + at.z * 5.5 + b.r * 7.); n = normalize(n + vec3(b.g - .5, 0., b.b - .5) * .35 + vec3(.10, 0., .25) * ripple * .28); float wet = smoothstep(.55, .12, at.y + (a.b - .5) * .3); k *= mix(1., .42, wet); gloss = wet * .8; }
      else if (kind < 2.5) { k = mix(vec3(.66, .72, .84), vec3(.86, .88, .92), a.g * .4 + b.r * .6); n = normalize(n + vec3(b.g - .5, 0., b.b - .5) * .42); float g_ = hash(floor(at.xz * 40.)); gloss = step(.992, g_) * 3.; }
      else { vec2 q = at.xz - centre.xy; float r = length(q); float ring = floor(r / .62); float many = floor(max(6., ring * 6.283 / 1.05)); float t = atan(q.y, q.x) / 6.28318 * many + mod(ring, 2.) * .5; vec2 id = vec2(ring, floor(t)); vec2 c = vec2(fract(r / .62) - .5, fract(t) - .5); float far = distance(at, cameraPosition);
        float gap = smoothstep(.5, .40, max(abs(c.x), abs(c.y))); float h = hash(id + 3.); k = mix(vec3(.30, .235, .175), vec3(.52, .44, .35), h) * (.8 + .4 * f.g); if (abs(ring - 9.) < .5 || abs(ring - 17.) < .5) k = mix(vec3(.38, .19, .11), vec3(.46, .26, .15), h);
        k *= mix(mix(.42, 1., gap), .9, smoothstep(30., 90., far)); n = normalize(n + vec3(cos(atan(q.y, q.x)) * c.x, 0., sin(atan(q.y, q.x)) * c.x) * .5 * smoothstep(60., 10., far) + vec3(h - .5, 0., fract(h * 7.) - .5) * .16); gloss = .22 * gap;
        vec3 rim = mix(vec3(.050, .080, .022), vec3(.16, .15, .055), b.r) * (.7 + .6 * f.g); k = mix(rim, k, isIn); }
      vec3 c = k * lit(at + vec3(0., .05, 0.), n, .92); c += k * poolOn(at, 0.) * .6; vec3 r_ = reflect(-to, n); c += (air(r_) * .12 + sunIs * sunny(at) * pow(max(dot(r_, sunTo), 0.), 40.) * .5) * gloss;
      if (kind > 1.5 && kind < 2.5) c += sunIs * vec3(.10, .12, .2) * pow(max(dot(-to, sunTo), 0.), 3.) * sunny(at);
      gl_FragColor = vec4(c, 1.); }`,
  }));
  group.add(ground);
  if (tufts) {
    const random = randomOf(seed);
    const many = Math.round(tufts * (Math.min(innerWidth, innerHeight) < 500 ? 0.55 : 1));
    const [spot, own] = [new Float32Array(many * 4), new Float32Array(many * 2)];
    for (let i = 0; i < many; i++) {
      const near = random() < 0.6 ? 0.55 : 1;
      const [x, z] = [X + (random() - 0.5) * wide * 0.92 * near, Z + (random() - 0.5) * deep * 0.92 * near];
      const thick = noise(x * 0.7, z * 0.7);
      const is = !bare(x, z) && !(level && Math.hypot(x - level.x, z - level.z) < level.r + 0.2) && thick > -0.3;
      spot.set([x, at(x, z) - 0.03, z, is ? (0.14 + random() ** 2 * 0.4) * (1 + thick) * tall : 0], i * 4);
      own.set([random(), random()], i * 2);
    }
    const blade = new THREE.InstancedBufferGeometry();
    blade.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, -0.32, 0.5, 0, 0.5, 0, 0, 0.32, 0.5, 0, -0.32, 0.5, 0, -0.32, 0.5, 0, 0.32, 0.5, 0, 0, 1, 0], 3));
    blade.setAttribute("spot", new THREE.InstancedBufferAttribute(spot, 4));
    blade.setAttribute("own", new THREE.InstancedBufferAttribute(own, 2));
    blade.instanceCount = many;
    group.add(new THREE.Mesh(blade, paint({
      head: "attribute vec4 spot; attribute vec2 own; varying vec3 it; varying vec3 up;",
      vertex: `void main(){ float y = position.y; float a = own.x * 6.283; vec2 side = vec2(cos(a), sin(a)); vec2 to = vec2(-side.y, side.x);
        float gust = texture2D(noise, spot.xz * .021 - vec2(time * .035, time * .012)).r; float sway = (gust - .35) * .7 + sin(time * (2.1 + own.y) + own.x * 40.) * .05;
        vec2 lean = to * (.15 + own.y * .45) + vec2(sway, sway * .25); float wide = mix(.012, .024, own.y) * (1. + distance(spot.xyz, cameraPosition) * .07);
        at = spot.xyz + vec3(side.x, 0., side.y) * position.x * wide * step(.01, spot.w); at.xz += lean * y * y * spot.w; at.y += y * spot.w * (1. - .22 * dot(lean, lean) * y);
        it = vec3(own, y); up = normalize(vec3(to.x * .5 + lean.x, .75, to.y * .5 + lean.y)); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
      fragment: `void main(){ vec3 n = normalize(up); vec3 k = mix(vec3(.060, .105, .026), vec3(.20, .185, .065), it.x * it.x) * (.3 + 1.1 * it.z); if (it.y > .95 && it.z > .74) k = vec3(.78, .74, .62); if (it.y < .02 && it.z > .70) k = vec3(.72, .30, .36);
        vec3 to = normalize(at - cameraPosition); float shade = sunny(at); vec3 c = k * lit(at, n, .4 + .6 * it.z);
        c += k * sunIs * pow(max(dot(to, sunTo), 0.), 3.) * 1.1 * shade; float own_ = fract(it.x * 37.7 + it.y * 11.3); c += sunIs * shade * step(.96, own_) * smoothstep(.6, .95, it.z) * (.5 + .5 * sin(time * (1.5 + it.y * 3.) + it.x * 90.)) * .28;
        gl_FragColor = vec4(c, 1.); }`,
    })));
  }
  if (tufts) group.children[1].userData.isTuft = true;
  for (const one of group.children) {
    one.frustumCulled = false;
    one.layers.set(1);
  }
  return { group, at };
}

// ------------------------------------------------------------------------------------------------ small lights

/** Flames that hang somewhere: set(i, x, y, z, light, size in metres). */
export function sparks(valley, many) {
  const spots = new THREE.BufferAttribute(new Float32Array(many * 3), 3);
  const power = new THREE.BufferAttribute(new Float32Array(many * 2), 2);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", spots);
  g.setAttribute("power", power);
  const points = new THREE.Points(g, paint({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { size: valley.points.size },
    head: "attribute vec2 power; uniform float size; varying float hot;",
    vertex: `void main(){ at = position; vec4 q = viewMatrix * vec4(at, 1.); hot = power.x * (1. + .10 * sin(time * 9. + position.x * 7.) + .07 * sin(time * 17.3 + position.z * 5.)); gl_Position = projectionMatrix * q; gl_Position.z -= .02 * gl_Position.w / max(-q.z, 1.);
      gl_PointSize = clamp(size * projectionMatrix[1][1] * power.y / -q.z, 4. * size / 800., 460.); if (hot < .003) gl_Position = vec4(9., 9., 9., 1.); }`,
    fragment: `void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard; float core = exp(-r * 90.), halo = pow(1. - sqrt(r), 3.); float ray = exp(-abs(p.x) * 26.) * exp(-abs(p.y) * 3.4) + exp(-abs(p.y) * 26.) * exp(-abs(p.x) * 3.4);
      gl_FragColor = vec4((vec3(1., .80, .48) * (core * 2.2 + ray * .30 * (1. - r)) + FLAME * halo * .22) * hot, 1.); }`,
  }));
  points.frustumCulled = false;
  points.renderOrder = 6;
  valley.scene.add(points);
  return {
    points,
    set(i, x, y, z, light = 1, size = 1.4) {
      spots.setXYZ(i, x, y, z);
      power.setXY(i, light, size);
      spots.needsUpdate = power.needsUpdate = true;
    },
  };
}
