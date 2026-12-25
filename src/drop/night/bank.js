// The money everybody knows: a bank by the water, people in front of it, and with every loan new euros on a tower that has no top.
import * as THREE from "three";
import { AIR, scene, world } from "./stage.js";
import { LIT } from "./land.js";
import { person } from "./folk.js";
import { builder } from "./shapes.js";

export const GROUND = -55; // the lake is at its lowest then
export const BANK = new THREE.Vector3(-4, GROUND, 612);
export const DOOR = new THREE.Vector3(BANK.x, GROUND + 3.4, BANK.z + 1.2);
export const TOWER = new THREE.Vector3(8.2, GROUND, BANK.z + 7);
const THICK = 0.46;
const MOST = 620;
const FLYING = 420;

export const bank = { grown: { value: 0 }, now: { value: 0 }, top: { value: new THREE.Vector3().copy(TOWER) }, glow: { value: 1 } };
const all = new THREE.Group();
all.visible = false;
scene.add(all);

{
  const b = builder();
  const { x, z } = BANK;
  b.box(0, 0, GROUND - 5, z + 1, 34, 5, 24); // the quay
  for (let i = 0; i < 4; i++) b.box(0, x, GROUND + i * 0.3, z, 16 - i * 0.7, 0.3, 11 - i * 0.7);
  const floor = GROUND + 1.2;
  b.box(1, x, floor, z - 2.9, 11.6, 6.2, 0.3); // the lit wall behind the columns
  for (const side of [-1, 1]) b.box(0, x + side * 6.1, floor, z - 1.6, 0.9, 6.2, 6);
  for (let i = 0; i < 6; i++) {
    const cx = x - 5.9 + (i * 11.8) / 5;
    b.box(0, cx, floor, z + 3.3, 1.15, 0.28, 1.15);
    b.tube(0, cx, floor + 0.28, z + 3.3, 0.44, 0.36, 5.5);
    b.box(0, cx, floor + 5.78, z + 3.3, 1.1, 0.42, 1.1);
  }
  b.box(0, x, floor + 6.2, z, 14, 0.95, 8.2);
  b.box(0, x, floor + 7.15, z, 14.7, 0.3, 8.9);
  b.gable(0, x, floor + 7.45, z, 14.4, 2.5, 8.4);
  const stone = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { ...world, ...bank },
    vertexShader: "attribute float kind; varying vec3 at, n; varying float what; void main(){ at = position; n = normal; what = kind; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec3 at, n; varying float what; uniform float glow; ${AIR}${LIT}
void main(){ if (isMirror > .5 && at.y < level) discard; vec3 m = normalize(n);
  vec4 a = texture2D(noise, at.xy * .11 + at.z * .07), b = texture2D(noise, at.zx * .23 + at.y * .31);
  if (what > .5) {
    // A tall door in the middle, windows beside it, and the light of the hall.
    vec2 p = vec2(at.x - ${BANK.x.toFixed(1)}, at.y - ${(GROUND + 1.2).toFixed(1)});
    float door = step(abs(p.x), 1.25) * step(p.y, 4.5), k = floor(p.x / 2.36 + .5); float win = step(.5, abs(k)) * step(abs(p.x - k * 2.36), .62) * step(1., p.y) * step(p.y, 4.4);
    float bars = max(smoothstep(.05, .03, abs(abs(p.x - k * 2.36) - .0)), smoothstep(.05, .03, abs(fract(p.y * .72) - .5) * 1.3));
    vec3 c = vec3(.26,.15,.07) * (.35 + .35 * a.r) * (.35 + .65 * exp(-length(p - vec2(0., 2.)) * .20));
    c = mix(c, GOLD * (.95 - .10 * p.y) * (1. - .7 * bars), win); c = mix(c, vec3(1.,.72,.36) * (1.5 - .16 * p.y), door);
    gl_FragColor = vec4(throughAir(c * glow, at), 1.); return; }
  vec3 stone = mix(vec3(.15,.155,.165), vec3(.30,.295,.285), a.g * .6 + b.r * .4);
  // Courses of large blocks.
  float joint = smoothstep(.035, .0, abs(fract(at.y * .83) - .5) * 1.2) * step(abs(m.y), .5); stone *= 1. - .35 * joint;
  float open = .45 + .55 * smoothstep(${(BANK.z - 1).toFixed(1)}, ${(BANK.z + 4.2).toFixed(1)}, at.z);
  vec3 c = stone * lightOn(at, m, open) * 1.25;
  if (at.y < ${(GROUND - 0.02).toFixed(2)}) c *= .5 + .3 * a.b;
  gl_FragColor = vec4(throughAir(c, at), 1.); }`,
  });
  const house = new THREE.Mesh(b.done(), stone);
  house.frustumCulled = false;
  all.add(house);
}

// Those who want to borrow something.
[[-4.6, 7.6, 0.1], [-7.4, 9.4, -0.35], [-1.7, 9.7, 0.4], [-10.6, 8.4, -0.7], [1.6, 8.3, 0.75]].forEach(([x, z, turn], i) => all.add(person(new THREE.Vector3(x, GROUND, BANK.z + z), { turn, scale: 0.98 + 0.07 * Math.sin(i * 7), hasArm: i === 0 })));

// How a note looks. Only drawn, no real one looks like this.
const paper = document.createElement("canvas");
[paper.width, paper.height] = [512, 272];
{
  const pen = paper.getContext("2d");
  pen.fillStyle = "#f3efe2";
  pen.fillRect(0, 0, 512, 272);
  pen.strokeStyle = "rgba(20,40,70,.55)";
  pen.lineWidth = 7;
  pen.strokeRect(20, 20, 472, 232);
  pen.lineWidth = 3;
  for (let i = 0; i < 9; i++) {
    pen.beginPath();
    pen.arc(140, 250, 40 + i * 19, Math.PI, 0);
    pen.stroke();
  }
  pen.fillStyle = "rgba(16,34,66,.9)";
  pen.font = "600 190px Georgia, serif";
  pen.textAlign = "center";
  pen.textBaseline = "middle";
  pen.fillText("€", 372, 142);
}
const face = new THREE.CanvasTexture(paper);
face.anisotropy = 8;
const uniforms = { ...world, ...bank, face: { value: face } };
const TINT = "vec3 tint(float s){ return s < .34 ? vec3(.62,.86,.66) : s < .67 ? vec3(1.,.76,.52) : vec3(.62,.78,1.); }";
let seed = 5;
const random = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
{
  const box = new THREE.BoxGeometry(2.7, THICK * 0.97, 1.44);
  const shape = new THREE.InstancedBufferGeometry();
  shape.setAttribute("position", box.attributes.position);
  shape.setAttribute("normal", box.attributes.normal);
  shape.setIndex(box.index);
  shape.setAttribute("seed", new THREE.InstancedBufferAttribute(Float32Array.from({ length: MOST * 4 }, random), 4));
  shape.instanceCount = MOST;
  const tower = new THREE.Mesh(shape, new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `attribute vec4 seed; varying vec3 at, n, own; varying float hue; uniform float grown, time;
void main(){ float i = float(gl_InstanceID), k = clamp(grown - i, 0., 1.); float a = (seed.x - .5) * .22, high = (i + .5) * ${THICK.toFixed(2)};
  mat2 r = mat2(cos(a), sin(a), -sin(a), cos(a)); own = position; vec3 p = position; p.xz = r * p.xz; n = normal; n.xz = r * n.xz; hue = seed.w;
  p.xz += (seed.yz - .5) * .26 + vec2(sin(i * .043) * .16, cos(i * .031) * .13) + vec2(sin(time * .5 + i * .012), 0.) * .0009 * i;
  at = p + vec3(${TOWER.x.toFixed(2)}, ${GROUND.toFixed(1)} + high + (1. - k) * (1. - k) * 1.8, ${TOWER.z.toFixed(2)});
  gl_Position = k > 0. ? projectionMatrix * viewMatrix * vec4(at, 1.) : vec4(2., 2., 2., 1.); }`,
    fragmentShader: `varying vec3 at, n, own; varying float hue; uniform sampler2D face; ${TINT}${AIR}${LIT}
void main(){ if (isMirror > .5 && at.y < level) discard; vec3 m = normalize(n), t = tint(hue), c;
  if (abs(m.y) > .5) c = texture2D(face, own.xz * vec2(1., -1.) / vec2(2.7, 1.44) + .5).rgb * t * .8;
  else { float along = abs(m.z) > .5 ? own.x : own.z; float far = length(eye - at);
    // The cut edges of many sheets, and the paper band that holds them.
    float sheets = texture2D(noise, vec2(along * .02 + hue, own.y * 3.1)).r * .6 + texture2D(noise, vec2(along * .1, own.y * 7. + hue)).g * .4; c = mix(t, vec3(.93,.91,.84), .45) * mix(.62, .32 + .62 * sheets, exp(-far * .012));
    float band = step(abs(along), abs(m.z) > .5 ? .26 : -1.); c = mix(c, vec3(.92,.88,.76), band);
    c *= .55 + .45 * smoothstep(0., .10, ${(THICK / 2).toFixed(2)} - abs(own.y)); }
  c *= lightOn(at, m, .8) * 1.15 + vec3(.010,.013,.022); gl_FragColor = vec4(throughAir(c, at), 1.); }`,
  }));
  tower.frustumCulled = false;
  all.add(tower);
}
const born = new THREE.InstancedBufferAttribute(new Float32Array(FLYING).fill(-99), 1);
const back = new THREE.InstancedBufferAttribute(new Float32Array(FLYING), 1);
{
  const shape = new THREE.InstancedBufferGeometry();
  const quad = new THREE.PlaneGeometry(1.5, 0.8, 6, 1);
  for (const name of ["position", "uv"]) shape.setAttribute(name, quad.attributes[name]);
  shape.setIndex(quad.index);
  shape.setAttribute("seed", new THREE.InstancedBufferAttribute(Float32Array.from({ length: FLYING * 4 }, random), 4));
  shape.setAttribute("born", born);
  shape.setAttribute("back", back);
  shape.instanceCount = FLYING;
  const notes = new THREE.Mesh(shape, new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { ...uniforms, door: { value: DOOR } },
    vertexShader: `attribute vec4 seed; attribute float born, back; varying vec3 at, n; varying vec2 u; varying float hue, young; uniform float now; uniform vec3 door, top;
void main(){ float t = (now - born) / (1.25 + seed.x * .8); float e = t * t * (3. - 2. * t); e = mix(e, 1. - e, back); float s = sin(clamp(t, 0., 1.) * 3.14159); u = uv; hue = seed.w; young = mix(exp(-t * 2.6), t * t * 1.6, back);
  vec3 c = mix(door + (seed.xyz - .5) * vec3(2., 2.6, .4), top + (seed.zxy - .5) * vec3(.8, .2, .4), e) + s * vec3((seed.z - .5) * 7., 1.5 + seed.y * 5., 3. + seed.w * 6.);
  float a = (1. - e) * (seed.x * 9. + t * (5. + seed.y * 6.)), b = 1.5708 * (1. - e * e) * (.4 + seed.z), g = (1. - e) * (seed.w - .5) * 3.;
  vec3 p = position * (1. - back * smoothstep(.62, 1., t)); p.z += sin(p.x * 2.6 + t * 14. + seed.x * 6.) * .13 * s; vec3 m = vec3(0., 0., 1.);
  // Flat first, as it will lie, then turned and tumbled.
  mat3 lie = mat3(1.,0.,0., 0.,0.,-1., 0.,1.,0.), x = mat3(1.,0.,0., 0.,cos(b),sin(b), 0.,-sin(b),cos(b)), z = mat3(cos(g),sin(g),0., -sin(g),cos(g),0., 0.,0.,1.), y = mat3(cos(a),0.,-sin(a), 0.,1.,0., sin(a),0.,cos(a));
  mat3 r = y * z * x * lie; at = c + r * p; n = r * m; gl_Position = t > 0. && t < 1. ? projectionMatrix * viewMatrix * vec4(at, 1.) : vec4(2., 2., 2., 1.); }`,
    fragmentShader: `varying vec3 at, n; varying vec2 u; varying float hue, young; uniform sampler2D face; ${TINT}${AIR}${LIT}
void main(){ if (isMirror > .5 && at.y < level) discard; vec3 m = normalize(n); if (dot(m, eye - at) < 0.) m = -m;
  vec3 c = texture2D(face, gl_FrontFacing ? u : vec2(1. - u.x, u.y)).rgb * tint(hue); c *= lightOn(at, m, .9) * .8 + vec3(.10,.10,.11) + GOLD * .7 * young; gl_FragColor = vec4(throughAir(c, at), 1.); }`,
  }));
  notes.frustumCulled = false;
  all.add(notes);
}
let next = 0;
/** New euros come out of the door, or they go back to it and are gone. */
export function lend(many, isBack = false) {
  for (let i = 0; i < many; i++) {
    born.array[next] = bank.now.value + (i / many) * (isBack ? 0.9 : 0.45);
    back.array[next] = Number(isBack);
    next = (next + 1) % FLYING;
  }
  born.needsUpdate = back.needsUpdate = true;
}
export const showBank = (isShown) => (all.visible = isShown);
export function moveBank(dt) {
  if (!all.visible) return;
  bank.now.value += dt;
  bank.top.value.set(TOWER.x, GROUND + Math.min(60, bank.grown.value * THICK), TOWER.z);
}
export const heightOf = () => bank.grown.value * THICK;
