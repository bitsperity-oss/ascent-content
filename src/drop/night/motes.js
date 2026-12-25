// One drop that splits, and splits, and splits. Every grain knows its way through all the halves: that is its number, read bit by bit.
import * as THREE from "three";
import { AIR, focal, isSmall, scene, world } from "./stage.js";

export const DEPTH = isSmall ? 15 : 16;
export const motes = {
  step: { value: 0 }, // how often it has been split
  light: { value: 0 },
  away: { value: 0 }, // 0 a cloud over the lake, 1 with everybody
  from: { value: new THREE.Vector3(0, 60, 420) },
  scale: { value: 1 },
};
const count = 2 ** DEPTH;
const shape = new THREE.BufferGeometry();
shape.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
shape.setAttribute("number", new THREE.BufferAttribute(Float32Array.from({ length: count }, (_, i) => i), 1));
const cloud = new THREE.Points(shape, new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  uniforms: { ...world, ...motes, focal },
  vertexShader: `attribute float number; varying vec3 c; uniform float step_, light, away, focal, scale; uniform vec3 from; ${AIR}
vec3 where(float id, float k){ float a = hash(vec2(id, k)) * 6.2832, b = hash(vec2(id + 7., k * 3.)) * 2. - 1., r = sqrt(1. - b * b); return vec3(cos(a) * r, b * .62, sin(a) * r); }
void main(){
  vec3 p = from; float big = 1., first = 1., rest = number, path = 1.;
  for (int k = 0; k < ${DEPTH}; k++) {
    float bit = mod(rest, 2.); rest = floor(rest * .5);
    float open = clamp(step_ - float(k), 0., 1.); open = open * open * (3. - 2. * open) * (1. + .5 * sin(open * 3.14159));
    vec3 d = where(path, float(k)); p += d * (bit * 2. - 1.) * open * 40. * scale * pow(.80, float(k)); path = mod(path * 2. + bit, 8191.);
    // Halves that have not parted yet lie on each other: only one of them is drawn.
    first *= bit > .5 ? step(float(k) + .001, step_) : 1.;
  }
  // They turn slowly round their middle, and in the end they go out to the shores.
  vec3 q = p - from; float a = time * .05 + length(q.xz) * .004; q.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * q.xz; p = from + q;
  float h = hash(vec2(number, 3.)), h2 = hash(vec2(number, 9.)); float go = clamp(away * 1.7 - h * .7, 0., 1.); go = go * go * (3. - 2. * go);
  float turn_ = h2 * 6.2832; float far_ = 200. + 1150. * sqrt(hash(vec2(number, 5.)));
  vec3 home = vec3(sin(turn_) * far_, 5. + 190. * pow(hash(vec2(number, 2.)), 2.6) + 4. * sin(time * .7 + h * 40.), cos(turn_) * far_ - 160.);
  p = mix(p, home, go); p.y += sin(go * 3.14159) * (90. + 240. * h2);
  float far = length(p - eye); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  float size = 11. * pow(.76, min(step_, ${DEPTH}.)) + .9; gl_PointSize = clamp(size * focal / far, focal / 620., focal / 9.);
  float bright = light * first * (.30 + 1.9 * pow(.83, step_)) * (.6 + .8 * h) * (1. - .35 * go);
  bright *= .75 + .25 * sin(time * (2. + h * 5.) + h * 60.);
  c = mix(GOLD * 1.25, mix(GOLD, SILVER, h2 * .8), min(step_ / 14., 1.)) * bright; if (first < .5 || light < .002 || p.y < level) gl_Position = vec4(2., 2., 2., 1.); }`.replaceAll("step_", "times"),
  fragmentShader: "varying vec3 c; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(c * (exp(-r * r * 9.) * 2.2 + .12 * max(1. - r, 0.)), 1.); }",
}));
cloud.material.uniforms.times = motes.step;
cloud.frustumCulled = false;
cloud.renderOrder = 8;
cloud.visible = false;
scene.add(cloud);
export const showMotes = (isShown) => (cloud.visible = isShown);
