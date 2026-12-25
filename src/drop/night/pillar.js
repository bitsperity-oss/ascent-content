// A glass that shows how many there are already. It is measured from the first day on, and it has an upper end.
import * as THREE from "three";
import { AIR, scene, world } from "./stage.js";

export const TALL = 430;
export const pillar = { fill: { value: 0 }, shown: { value: 0 }, spot: { value: new THREE.Vector2(480, -150) }, flash: { value: 0 } };
const glass = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 48, 1, true).translate(0, 0.5, 0), new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  uniforms: { ...world, ...pillar },
  vertexShader: `varying vec3 at, n; varying float u; uniform vec2 spot; uniform float level, shown; void main(){ u = position.y; n = normal; at = vec3(position.x * 17. + spot.x, level + position.y * ${TALL}. * shown, position.z * 17. + spot.y); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
  fragmentShader: `varying vec3 at, n; varying float u; uniform float fill, shown, flash; ${AIR}
void main(){ if (at.y < level) discard; float rim = pow(1. - abs(dot(normalize(n.xz), normalize((eye - at).xz))), 1.6);
  float full = smoothstep(fill + .0015, fill - .0015, u), tick = smoothstep(.022, .010, abs(fract(u * 7. + .5) - .5)) * step(.02, u) * step(u, .98);
  float flow = texture2D(noise, vec2(atan(n.x, n.z) * .5, u * 2.6 - time * .012)).r;
  vec3 c = SILVER * mix(.07 + .42 * rim, .34 + .30 * flow + .30 * rim, full); float a = mix(.24 + .60 * rim, .90, full);
  c = mix(c, c * .45 + SILVER * .10, tick * full); c += SILVER * .16 * tick * (1. - full); a = max(a, tick * .5);
  float face = exp(-pow((u - fill) * ${TALL}. / 2.6, 2.)); c += GOLD * 1.6 * face; a = max(a, face);
  // The end of it is made of gold.
  float cap = smoothstep(.985, .988, u); c = mix(c, GOLD * (.85 + 1.4 * flash) * (.55 + .8 * rim), cap); a = max(a, cap);
  gl_FragColor = vec4(throughAir(c, at), a * smoothstep(0., .1, shown)); }`,
}));
glass.frustumCulled = false;
glass.renderOrder = 6;
scene.add(glass);
export function movePillar() {
  glass.visible = pillar.shown.value > 0.001;
}
/** Where a height of it is in the world. u: 0 is the lake, 1 the end. */
export const pointOn = (u) => [pillar.spot.value.x, world.level.value + u * TALL * pillar.shown.value, pillar.spot.value.y];
