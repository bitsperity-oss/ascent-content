// What stands at the water: the jetty with old Jonas and his lamp, boats, and reeds.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { createPerson } from "../../shared/together/people.js";
import { CLIP, dice, GLSL, scene, world } from "./stage.js";

const color = (geometry, [r, g, b], along = 0) => {
  const solid = geometry.index ? geometry.toNonIndexed() : geometry;
  const count = solid.attributes.position.count;
  solid.setAttribute("paint", new THREE.Float32BufferAttribute(Array.from({ length: count }, () => [r, g, b, along]).flat(), 4));
  solid.deleteAttribute("uv");
  return solid;
};
/** Wood, rope and iron: painted by the evening and by the lanterns that are near. */
const wood = new THREE.ShaderMaterial({
  side: THREE.DoubleSide,
  uniforms: world,
  vertexShader: "attribute vec4 paint; varying vec3 at_, n_, l_; varying vec4 paint_; void main(){ l_ = position; paint_ = paint; at_ = (modelMatrix * vec4(position, 1.)).xyz; n_ = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",
  fragmentShader: `varying vec3 at_, n_, l_; varying vec4 paint_;
${GLSL}
void main(){
  ${CLIP}
  vec3 v = normalize(cameraPosition - at_), n = normalize(n_); if (!gl_FrontFacing) n = -n;
  vec2 g = paint_.a < .5 ? vec2(l_.x * .35, (l_.y + l_.z) * 5.) : paint_.a < 1.5 ? vec2(l_.z * .35, (l_.y + l_.x) * 5.) : vec2(l_.y * .35, atan(l_.x, l_.z) * 1.3);
  float grain = n2(g) * .6 + n3(g * 2.7) * .4;
  vec3 c = paint_.rgb * (.45 + 1.1 * grain);
  // Wet and dark where the water reaches.
  float wet = smoothstep(.30, .02, at_.y + (n2(at_.xz * .7) - .5) * .12);
  c *= 1. - wet * .55;
  vec3 light = lit(at_ + n * .12, n);
  c *= light;
  float edge = rim(n, v, 4.);
  c += edge * skyAt(reflect(-v, n)) * (.10 + wet * .45) + pow(max(n.y, 0.), 3.) * skyAt(vec3(0., .5, -.8)) * .05;
  gl_FragColor = vec4(c, 1.);
}`,
});
const random = dice(5);
const between = (a, b) => a + (b - a) * random();
const PLANK = [0.36, 0.30, 0.25];

// The jetty runs in from the left and ends beside us.
export const JETTY = { x: -1.55, y: 0.46, z: -2.2, turn: 0.36 };
const jetty = (() => {
  const parts = [];
  const long = 11;
  for (let i = 0; i < 58; i++) {
    const wide = between(0.155, 0.18);
    const tone = between(0.75, 1.2);
    const board = new THREE.BoxGeometry(wide, 0.035, between(1.24, 1.34), 1, 1, 4);
    board.rotateX(between(-0.012, 0.012)).rotateY(between(-0.02, 0.02)).rotateZ(between(-0.02, 0.02));
    board.translate(-i * 0.19 - 0.08, between(-0.006, 0.006), between(-0.03, 0.03));
    parts.push(color(board, PLANK.map((c) => c * tone), 1));
  }
  for (const z of [-0.5, 0.5]) parts.push(color(new THREE.BoxGeometry(long, 0.12, 0.09).translate(-long / 2 - 0.05, -0.08, z), PLANK.map((c) => c * 0.6), 0));
  for (let i = 0; i < 6; i++) {
    for (const z of [-0.66, 0.66]) {
      const high = i === 0 ? (z > 0 ? 0.62 : 1.75) : between(0.05, 0.34);
      const post = new THREE.CylinderGeometry(between(0.055, 0.065), 0.075, high + 1.2, 12, 6);
      const spots = post.attributes.position;
      const [lean, side] = [between(-0.03, 0.03), between(-0.03, 0.03)];
      for (let k = 0; k < spots.count; k++) spots.setX(k, spots.getX(k) + spots.getY(k) * lean + Math.sin(spots.getY(k) * 7 + i) * 0.004), spots.setZ(k, spots.getZ(k) + spots.getY(k) * side);
      post.computeVertexNormals();
      parts.push(color(post.translate(-0.18 - i * 1.95, (high - 1.2) / 2, z), PLANK.map((c) => c * between(0.6, 0.85)), 2));
      if (i === 0) {
        for (let r = 0; r < 4; r++) parts.push(color(new THREE.TorusGeometry(0.068, 0.013, 6, 18).rotateX(Math.PI / 2 + between(-0.1, 0.1)).translate(-0.18, (z > 0 ? 0.36 : 0.5) + r * 0.024, z), [0.62, 0.52, 0.36]));
      }
    }
  }
  // An arm of iron, and the lamp that Jonas lights every evening.
  parts.push(color(new THREE.CylinderGeometry(0.011, 0.011, 0.42, 6).rotateZ(Math.PI / 2).translate(0.0, 1.70, -0.66), [0.12, 0.13, 0.15]));
  parts.push(color(new THREE.CylinderGeometry(0.004, 0.004, 0.16, 5).translate(0.18, 1.62, -0.66), [0.12, 0.13, 0.15]));
  const lamp = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.062, 0.19, 20, 6).translate(0.18, 1.45, -0.66),
    new THREE.ShaderMaterial({ uniforms: world, vertexShader: "varying vec3 l_, n_, at_; void main(){ l_ = position; n_ = normalize(mat3(modelMatrix) * normal); at_ = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }", fragmentShader: `varying vec3 l_, n_, at_; ${GLSL} void main(){ ${CLIP} float y = (l_.y - 1.45) / .19; float rib = .72 + .28 * smoothstep(.0, .25, abs(fract(y * 7.) - .5)); vec3 c = mix(vec3(1.,.30,.07), vec3(1.,.66,.28), exp(-y * y * 9.)) * (1.25 * exp(-y * y * 4.)) * rib * (.96 + .04 * sin(time * 8.)); if (abs(y) > .485) c = vec3(.04); gl_FragColor = vec4(c, 1.); }` }),
  );
  const group = new THREE.Group();
  group.add(new THREE.Mesh(mergeGeometries(parts), wood), lamp);
  group.position.set(JETTY.x, JETTY.y, JETTY.z);
  group.rotation.y = JETTY.turn;
  scene.add(group);
  return group;
})();
jetty.updateMatrixWorld();
world.lightAt.value[2].copy(jetty.localToWorld(new THREE.Vector3(0.18, 1.42, -0.62)));

/** A small rowing boat, its shell bent from ribs. It looks along x. */
function boatShape() {
  const [long, round] = [40, 16];
  const parts = [];
  for (const inner of [0, 1]) {
    const spots = [];
    const index = [];
    for (let i = 0; i <= long; i++) {
      const u = (i / long) * 2 - 1;
      const wide = 0.62 * (1 - Math.abs(u) ** (u > 0 ? 2.6 : 3.8)) ** 0.8 * (1 - inner * 0.06) + 0.012;
      const rim = 0.34 + 0.16 * Math.abs(u) ** 2.4 + (u > 0 ? 0.06 * u : 0);
      const keel = -0.12 + 0.13 * Math.abs(u) ** 4 + inner * 0.04;
      for (let j = 0; j <= round; j++) {
        const a = (j / round) * Math.PI - Math.PI / 2;
        const s = Math.sin(a);
        spots.push(u * 1.75 * (1 + 0.05 * Math.abs(s)), keel + (rim - keel) * (1 - Math.cos(a) ** 1.25) - inner * 0.004 * Math.abs(s), wide * Math.sign(s) * Math.abs(s) ** 0.72);
        if (i < long && j < round) index.push(i * (round + 1) + j, i * (round + 1) + j + 1, (i + 1) * (round + 1) + j, (i + 1) * (round + 1) + j, i * (round + 1) + j + 1, (i + 1) * (round + 1) + j + 1);
      }
    }
    const shell = new THREE.BufferGeometry();
    shell.setAttribute("position", new THREE.Float32BufferAttribute(spots, 3));
    shell.setIndex(index);
    shell.computeVertexNormals();
    parts.push(color(shell, inner ? [0.40, 0.29, 0.20] : [0.20, 0.26, 0.31], 0));
  }
  for (const [x, wide] of [[-0.95, 0.95], [0.05, 1.18], [0.95, 0.86]]) parts.push(color(new THREE.BoxGeometry(0.24, 0.035, wide).translate(x, 0.2, 0), [0.42, 0.31, 0.22], 1));
  for (const side of [-1, 1]) {
    const rim = new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => {
      const u = (i / 23) * 2 - 1;
      return new THREE.Vector3(u * 1.75 * 1.05, 0.35 + 0.16 * Math.abs(u) ** 2.4 + (u > 0 ? 0.06 * u : 0), side * (0.62 * Math.max(0, 1 - Math.abs(u) ** (u > 0 ? 2.6 : 3.8)) ** 0.8 + 0.018));
    }));
    parts.push(color(new THREE.TubeGeometry(rim, 48, 0.022, 6), [0.52, 0.39, 0.26], 0));
  }
  return mergeGeometries(parts.map((part) => (part.deleteAttribute("uv"), part)));
}
const boat = boatShape();
export const boats = [];
function addBoat(x, z, turn, beat) {
  const mesh = new THREE.Mesh(boat, wood);
  mesh.position.set(x, 0, z);
  mesh.rotation.y = turn;
  scene.add(mesh);
  boats.push({ mesh, turn, beat, people: [] });
  return boats.at(-1);
}

// The people take three lights of their own, set from the same sky.
const evening = new THREE.HemisphereLight(0x6f9ad8, 0x0b1c30, 1.15);
const west = new THREE.DirectionalLight(0xd98f84, 0.7);
west.position.set(-0.3, 0.22, -0.95);
export const warm = new THREE.PointLight(0xff9a48, 1.4, 0, 1.6);
export const small = new THREE.PointLight(0xffa04c, 0.7, 0, 1.8);
small.position.copy(world.lightAt.value[2]);
scene.add(evening, west, warm, small);
export const people = [];
function seat(who, place, { seat = 0.2, ...set } = {}) {
  const person = createPerson({ who, ...set });
  person.pose("sit", 1, { seat, seconds: 0 });
  place.add(person.group);
  people.push(person);
  return person;
}

export const jonas = seat("jonas", scene, { seat: JETTY.y });
{
  // He sits at the end of the jetty and his feet hang over the water.
  const at = jetty.localToWorld(new THREE.Vector3(-0.30, 0, 0.18));
  jonas.group.position.set(at.x, 0, at.z);
  jonas.group.rotation.y = JETTY.turn + Math.PI / 2 - 0.55;
}
addBoat(-3.2, -0.95, 0.5, 0);

/** Boats out in the bay, with people who came to see the lights. */
export const others = [
  [15.2, -26.5, -0.5, [["ida", -0.9, 1], [{ child: true, seed: 5 }, 0.55, -1]]],
  [2.5, -21, 0.7, [["tomas", 0, 1]]],
  [27, -34, 0.2, [["amara", 0.1, 1]]],
  [9, -45, 2.6, [["nora", -0.8, 1], ["elif", 0.8, -1]]],
  [33, -19, -0.9, [["yuki", 0, 1]]],
].map(([x, z, turn, who], k) => {
  const one = addBoat(x, z, turn, k * 1.7 + 1);
  for (const [name, along, way] of who) {
    const set = typeof name === "string" ? { who: name } : name;
    const person = createPerson({ ...set, detail: 0.7, props: false });
    person.pose("sit", 1, { seat: 0.22, seconds: 0 });
    person.group.position.set(along, 0, 0);
    person.group.rotation.y = (way * Math.PI) / 2;
    one.mesh.add(person.group);
    people.push(person);
    one.people.push(person);
  }
  return one;
});

// Reeds: blades that taper and bend, and brown heads on stalks. Each stands where it was put by hand or by a patch.
const patch = [];
const plant = (x, z, count, wide, high, { seed = 3, heads = 0.22 } = {}) => {
  const throw_ = dice(seed);
  for (let i = 0; i < count; i++) {
    const [a, r] = [throw_() * 6.283, Math.sqrt(throw_()) * wide];
    patch.push([x + Math.cos(a) * r * 1.5, z + Math.sin(a) * r * 0.7, high * (0.62 + 0.45 * throw_()), throw_() * 6.283, 0.12 + 0.5 * throw_() ** 2, throw_() < heads ? 1 : 0]);
  }
};
export function growReeds(patches) {
  patch.length = 0;
  for (const one of patches) plant(...one);
  const [blades, heads] = [[], []];
  for (const one of patch) (one[5] ? heads : blades).push(one);
  const strip = (up, wide) => {
    const [spots, index] = [[], []];
    for (let i = 0; i <= up; i++) spots.push(-wide, i / up, 0, 0, i / up, wide * 0.7, wide, i / up, 0);
    for (let i = 0; i < up; i++) for (let j = 0; j < 2; j++) index.push(i * 3 + j, i * 3 + j + 1, i * 3 + j + 3, i * 3 + j + 1, i * 3 + j + 4, i * 3 + j + 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(spots, 3));
    geometry.setIndex(index);
    return geometry;
  };
  const make = (shape, list, isHead) => {
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setAttribute("position", shape.attributes.position);
    geometry.setIndex(shape.index);
    geometry.setAttribute("root", new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(([x, z, high, turn]) => [x, z, high, turn])), 4));
    geometry.setAttribute("bend", new THREE.InstancedBufferAttribute(new Float32Array(list.map((one) => one[4] * (isHead ? 0.35 : 1))), 1));
    geometry.instanceCount = list.length;
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: { ...world, brush },
        vertexShader: `attribute vec4 root; attribute float bend; uniform float time; uniform vec4 brush; varying vec3 at_, n_; varying float up_;
void main(){
  float y = position.y, k = y * y;
  ${isHead ? "float thick = y > .80 && y < .955 ? 3.4 * smoothstep(.80, .815, y) * smoothstep(.955, .94, y) + .35 : .35;" : "float thick = pow(1. - y, .55) * (.6 + .6 * smoothstep(0., .2, y));"}
  vec3 p = vec3(position.x * thick, y * root.z, position.z * thick);
  float wind = sin(time * .8 + root.x * .9 + root.y * .6) * .030 + sin(time * 1.9 + root.x * 3.) * .010;
  float c = cos(root.w), s = sin(root.w);
  p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
  vec2 lean = vec2(c, s) * bend * k * root.z * .75 + vec2(wind, wind * .4) * k * root.z;
  vec2 away = root.xy - brush.xy; lean += normalize(away + 1e-4) * brush.z * exp(-dot(away, away) * 3.) * k;
  p.xz += lean; p.y -= dot(lean, lean) * .42 / root.z;
  at_ = vec3(root.x, 0., root.y) + p; up_ = y;
  n_ = normalize(vec3(s, .25, c) + vec3(position.x * 60. * c, 0., 0.));
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,
        fragmentShader: `varying vec3 at_, n_; varying float up_;
${GLSL}
void main(){
  ${CLIP}
  vec3 v = normalize(cameraPosition - at_), n = normalize(n_); if (dot(n, v) < 0.) n = -n;
  vec3 base = ${isHead ? "up_ > .80 && up_ < .955 ? vec3(.24,.12,.065) * (.7 + .6 * n2(at_.xy * 6.)) :" : ""} mix(vec3(.10,.15,.09), vec3(.30,.32,.16), up_);
  // Light goes through a leaf as well.
  vec3 c = base * (lit(at_, n) + lit(at_, -n) * .7);
  c += rim(n, v, 3.) * skyAt(reflect(-v, n)) * .10;
  gl_FragColor = vec4(c, 1.);
}`,
      }),
    );
    mesh.frustumCulled = false;
    return mesh;
  };
  for (const old of reeds.children.slice()) reeds.remove(old), old.geometry.dispose();
  reeds.add(make(strip(12, 0.0095), blades, false), make(strip(40, 0.0062), heads, true));
}
export const brush = { value: new THREE.Vector4(0, 0, 0, 0) };
const reeds = new THREE.Group();
scene.add(reeds);

export function step(dt, time) {
  for (const { mesh, turn, beat } of boats) {
    mesh.position.y = 0.02 + Math.sin(time * 0.8 + beat) * 0.012;
    mesh.rotation.set(Math.sin(time * 0.63 + beat) * 0.018, turn + Math.sin(time * 0.21 + beat) * 0.03, Math.sin(time * 0.71 + beat * 2) * 0.012);
  }
  for (const person of people) person.update(dt);
}
