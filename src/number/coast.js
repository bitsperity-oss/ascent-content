// The last coast: dunes to the horizon in which every grain is a universe. The ray walks over the hills until it hits one;
// what shines there are cells as small as a grain or as a pixel, whichever is larger. One unit is one grain.
import * as THREE from "three";
import { GLSL, VERTEX, camera, isSmall, world } from "./stage.js";

const RAMP = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** The hills, here for the grains that lie on them and below once more for the light. */
export function hill(x, z) {
  const r = Math.hypot(x, z);
  const ridge = (k, bend) => { const s = 0.5 + 0.5 * Math.sin((x * 0.92 + z * 0.38) * k + bend * Math.sin((z * 0.9 - x * 0.3) * k * 0.55 + 1.3)); return s ** 1.7; };
  return 2.6 * Math.sin(x * 0.083 + z * 0.031 + 0.6 + 0.8 * Math.sin(z * 0.05)) + 1.6 * Math.sin(z * 0.112 - x * 0.04 + 1.9)
    + 26 * RAMP(30, 260, r) * ridge(0.0137, 1.4) + 130 * RAMP(260, 1700, r) * ridge(0.0029, 1.9);
}
const HILL = `
float ridge(vec2 p, float k, float bend){ return pow(.5 + .5 * sin((p.x * .92 + p.y * .38) * k + bend * sin((p.y * .9 - p.x * .3) * k * .55 + 1.3)), 1.7); }
float hill(vec2 p){
  float r = length(p);
  return 2.6 * sin(p.x * .083 + p.y * .031 + .6 + .8 * sin(p.y * .05)) + 1.6 * sin(p.y * .112 - p.x * .04 + 1.9)
    + 26. * smoothstep(30., 260., r) * ridge(p, .0137, 1.4) + 130. * smoothstep(260., 1700., r) * ridge(p, .0029, 1.9);
}`;

export const coast = {
  ...world,
  eye: { value: new THREE.Vector3() },
  back: { value: new THREE.Matrix4() },
  turned: { value: new THREE.Matrix3() },
  small: { value: 0.001 },
  there: { value: 1 },
  low: { value: hill(0, 0) },
  ahead: { value: new THREE.Vector2(0, -1) },
  deep: { value: null },
};
export const dunes = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: coast,
  vertexShader: VERTEX,
  fragmentShader: `precision highp float;
varying vec2 uv_;
${GLSL}${HILL}
uniform vec3 eye; uniform mat4 back; uniform mat3 turned; uniform float small, there, low; uniform vec2 ahead; uniform sampler2D deep;
void main(){
  vec4 to = back * vec4(uv_ * 2. - 1., 1., 1.);
  vec3 d = normalize(turned * (to.xyz / to.w));
  vec3 sky = vec3(.020, .030, .075) * exp(-max(d.y, 0.) * 11.) + vec3(.09, .045, .02) * exp(-max(d.y, 0.) * 26.) * (.3 + .7 * max(dot(normalize(d.xz), normalize(sun.xz)), 0.));
  float t = 0., last = 0.; bool isHit = false;
  for (int i = 0; i < ${isSmall ? 48 : 80}; i++) {
    vec3 p = eye + d * t;
    float over = p.y - (hill(p.xz) - low);
    if (over < .0015 * t + .02) { isHit = true; break; }
    if (d.y > 0. && p.y > 170.) break;
    last = t; t += max(over * .55, .003 * t + .05);
    if (t > 14000.) break;
  }
  if (!isHit) { gl_FragColor = vec4(sky * there, 1.); return; }
  vec3 p = eye + d * t;
  float e = max(.6, t * small * 3.);
  vec3 n = normalize(vec3(hill(p.xz - vec2(e, 0.)) - hill(p.xz + vec2(e, 0.)), 2. * e, hill(p.xz - vec2(0., e)) - hill(p.xz + vec2(0., e))));
  float graze = max(dot(n, -d), .05);
  // The shadow of the next hill.
  float light = 1.;
  for (int i = 1; i < 16; i++) {
    float s = (3. + .02 * t) * pow(1.42, float(i));
    vec3 q = p + sun * s;
    light = min(light, .5 + 7. * (q.y - (hill(q.xz) - low)) / s);
  }
  light = smoothstep(0., 1., light) * smoothstep(-.02, .5, dot(n, sun));
  vec2 aside = vec2(-ahead.y, ahead.x);
  vec2 wide = max(vec2(t * small / graze, t * small) * 2.0, 1.05);
  float level = log2(wide.y / 1.05), part = fract(level);
  // Whole countries of one colour, as clouds of gas have.
  float blue = smoothstep(.36, .64, n2(p.xz * .00085 + .2) * .6 + n2(p.xz * .0051) * .4);
  vec3 u = vec3(0.);
  for (int i = 0; i < 2; i++) {
    vec2 cell = 1.05 * exp2(floor(level) + float(i)) * vec2(clamp(floor(wide.x / wide.y + .5), 1., 9.), 1.);
    vec2 q = vec2(dot(p.xz, ahead), dot(p.xz, aside)) / cell; q.x += .5 * mod(floor(q.y), 2.);
    vec2 id = floor(q);
    float a = hash(id), b = hash(id + 11.3), g = hash(id + 5.7);
    vec2 g_ = abs(fract(q) - .5); float inside = smoothstep(.5, .3, max(g_.x, g_.y));
    vec2 f = fract(q) - .5 - (vec2(b, g) - .5) * .5;
    vec3 hue = mix(vec3(1.35, .78, .40), vec3(.34, .62, 1.6), step(mix(.72, .22, blue), b)); hue = mix(hue, vec3(1.1, .40, 1.3), step(.9, g));
    float twinkle = .75 + .25 * sin(time * (1. + 2. * g) + b * 50.);
    u += hue * exp(-dot(f, f) * 13.) * inside * (.07 + .34 * a * a + 11. * pow(a, 20.) * twinkle) * (i == 0 ? 1. - part : part);
  }
  vec3 mist = texture(deep, p.xz * .00105).rgb * .5 + texture(deep, p.xz * .0047 + .3).rgb * .3;
  vec3 base = mix(vec3(.40, .22, .11), vec3(.09, .16, .42), blue);
  vec3 c = (u * 1.2 + base * .06 + mist * .16) * (.04 + 1.25 * light);
  c += base * pow(1. - graze, 3.) * light * .22;
  float haze = 1. - exp(-t / 5200.);
  c = mix(c, sky * 1.6, haze);
  gl_FragColor = vec4(c * there, 1.);
}`,
});
export function lookOver(pixels, dir) {
  coast.eye.value.copy(camera.position);
  coast.back.value.copy(camera.projectionMatrixInverse);
  coast.turned.value.setFromMatrix4(camera.matrixWorld);
  coast.small.value = (2 * Math.tan((camera.fov * Math.PI) / 360)) / pixels;
  coast.ahead.value.set(-dir.x, -dir.z).normalize();
}
