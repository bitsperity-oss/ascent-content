// The machines that seal the pages, drawn as mills that lie on the lake. Whoever seals one gets the new gold.
import * as THREE from "three";
import { AIR, focal, FOOT, scene, world } from "./stage.js";
import { LIT } from "./land.js";
import { ring } from "./lake.js";
import { builder } from "./shapes.js";

const shape = (() => {
  const b = builder();
  // The hull: a box whose ends are drawn in.
  const hull = new THREE.BoxGeometry(9, 3.4, 24, 1, 2, 8);
  const p = hull.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const end = Math.abs(p.getZ(i)) / 12;
    p.setX(i, p.getX(i) * (1 - 0.72 * end ** 3) * (0.78 + 0.13 * (p.getY(i) + 1.7)));
    p.setY(i, p.getY(i) + 1.6 * end ** 3 * (p.getY(i) > 0 ? 1 : 0.4));
  }
  hull.computeVertexNormals();
  b.add(hull.translate(0, 0.6, 0), 0);
  b.box(0, 0, 2.2, 0, 7, 7.4, 12.5);
  b.gable(1, 0, 9.4, 0, 9, 4.6, 14.2);
  b.box(0, 1.6, 11, -3.4, 1.1, 4.6, 1.1);
  for (const z of [-3.4, 0, 3.4]) for (const side of [-1, 1]) b.box(2, side * 3.52, 4.8, z, 0.12, 2.5, 1.7);
  b.box(2, 0, 4.4, 6.28, 2.2, 3.4, 0.12);
  // The wheel on its side, round its axle.
  const wheel = (geometry) => b.add(geometry.translate(7.1, 3.4, 0), 3);
  for (const x of [-1.5, 1.5]) wheel(new THREE.TorusGeometry(5.6, 0.22, 5, 28).rotateY(Math.PI / 2).translate(x, 0, 0));
  for (let i = 0; i < 12; i++) {
    const turn = new THREE.Matrix4().makeRotationX((i / 12) * Math.PI * 2);
    wheel(new THREE.BoxGeometry(3.3, 1.7, 0.18).translate(0, 5.4, 0).applyMatrix4(turn));
    if (i % 2) for (const x of [-1.5, 1.5]) wheel(new THREE.BoxGeometry(0.2, 5.6, 0.24).translate(x, 2.8, 0).applyMatrix4(turn));
  }
  wheel(new THREE.CylinderGeometry(0.4, 0.4, 7, 8).rotateZ(Math.PI / 2).translate(-1.6, 0, 0));
  return b.done();
})();
export const mills = [[-78, 88, 0.75], [-41, 118, -0.95], [-6, 66, 0.9], [40, 122, -0.8], [77, 84, -1.0]].map(([x, z, turn], i) => {
  const uniforms = { ...world, here: { value: new THREE.Vector3(x, 0, z) }, turn: { value: turn }, lit: { value: 0 }, wheel: { value: i } };
  const mesh = new THREE.Mesh(shape, new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms,
    vertexShader: `attribute float kind; varying vec3 at, n; varying float what; uniform vec3 here; uniform float turn, wheel, level, time;
void main(){ vec3 p = position, m = normal; what = kind;
  if (kind > 2.5) { float a = wheel; mat2 r = mat2(cos(a), sin(a), -sin(a), cos(a)); p.yz = r * (p.yz - vec2(3.4, 0.)) + vec2(3.4, 0.); m.yz = r * m.yz; }
  float rock = sin(time * .8 + here.x) * .018; mat2 k = mat2(cos(rock), sin(rock), -sin(rock), cos(rock)); p.xy = k * p.xy;
  mat2 t = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)); p.xz = t * p.xz; m.xz = t * m.xz; at = p + vec3(here.x, level + .25 * sin(time * .9 + here.z), here.z); n = m; gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragmentShader: `varying vec3 at, n; varying float what; uniform float lit; ${AIR}${LIT}
void main(){ if (isMirror > .5 && at.y < level) discard; vec3 m = normalize(n); if (dot(m, eye - at) < 0.) m = -m;
  if (what > 1.5 && what < 2.5) { gl_FragColor = vec4(throughAir(GOLD * (.75 + 3.2 * lit), at), 1.); return; }
  float grain = texture2D(noise, vec2(at.x + at.z, at.y * 4.) * .05).r; vec3 wood = mix(vec3(.13,.095,.07), vec3(.26,.20,.15), grain); if (what > .5 && what < 1.5) wood = vec3(.12,.13,.16) * (.7 + .6 * grain); if (what > 2.5) wood *= 1.25;
  vec3 c = wood * (lightOn(at, m, .9) * 1.3 + GOLD * lit * .35); gl_FragColor = vec4(throughAir(c, at), 1.); }`,
  }));
  mesh.frustumCulled = false;
  mesh.visible = false;
  scene.add(mesh);
  return { x, z, mesh, uniforms, lit: 0 };
});
/** On a tall screen there is room for three of them. */
export function layMills(isTall) {
  const spots = isTall ? [undefined, [-30, 78], [1, 32], [30, 84]] : [];
  mills.forEach((one, i) => {
    one.isAway = isTall && !spots[i];
    if (!spots[i]) return;
    [one.x, one.z] = spots[i];
    one.uniforms.here.value.set(one.x, 0, one.z);
  });
}
export const showMills = (isShown) => mills.forEach(({ mesh, isAway }) => (mesh.visible = isShown && !isAway));

const MOST = 90;
const flying = [];
const places = new THREE.BufferAttribute(new Float32Array(MOST * 4), 4);
{
  const points = new THREE.BufferGeometry();
  points.setAttribute("position", new THREE.BufferAttribute(new Float32Array(MOST * 3), 3));
  points.setAttribute("place", places);
  const gold = new THREE.Points(points, new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { ...world, focal },
    vertexShader: "attribute vec4 place; varying float w; uniform float focal; void main(){ vec4 v = viewMatrix * vec4(place.xyz, 1.); w = place.w; gl_Position = w > 0. ? projectionMatrix * v : vec4(2., 2., 2., 1.); gl_PointSize = clamp(14. * focal / -v.z, 26. * focal / 1000., 90. * focal / 1000.); }",
    fragmentShader: `varying float w; void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard; gl_FragColor = vec4(vec3(1.,.66,.26) * w * (exp(-r * 40.) * 4. + exp(-r * 7.) * .5), 1.); }`,
  }));
  gold.frustumCulled = false;
  gold.renderOrder = 9;
  scene.add(gold);
}
/** New gold leaves the fall and comes to one of them. */
export function pay(i, seconds, onLand) {
  const { x, z } = mills[i];
  for (let k = 0; k < 9; k++) flying.push({ from: [(Math.random() - 0.5) * 260, 300 + Math.random() * 160, FOOT + 40], to: [x, 10, z], age: -k * 0.055, seconds, side: (Math.random() - 0.5) * 60, onLand: k ? undefined : onLand });
}
export function moveMills(dt) {
  for (const one of mills) {
    if (!one.mesh.visible) continue;
    one.uniforms.wheel.value += dt * 1.1;
    one.uniforms.lit.value = one.lit *= Math.exp(-dt * 0.9);
  }
  for (let i = flying.length - 1; i >= 0; i--) {
    const one = flying[i];
    one.age += dt;
    if (one.age < one.seconds) continue;
    flying.splice(i, 1);
    if (!one.onLand) continue;
    one.onLand();
    ring(one.to[0], one.to[2], { strong: 0.25, pace: 24, reach: 90, broad: 2.4 });
  }
  for (let i = 0; i < MOST; i++) {
    const one = flying[i];
    if (!one || one.age < 0) {
      places.setXYZW(i, 0, 0, 0, 0);
      continue;
    }
    const k = one.age / one.seconds;
    const e = k ** 1.5;
    const arc = Math.sin(k * Math.PI);
    places.setXYZW(i, one.from[0] + (one.to[0] - one.from[0]) * e + arc * one.side, one.from[1] * (1 - k ** 2.2) + (one.to[1] + world.level.value) * k ** 2.2 + arc * 40, one.from[2] + (one.to[2] - one.from[2]) * e, Math.min(1, k * 6));
  }
  places.needsUpdate = true;
}
