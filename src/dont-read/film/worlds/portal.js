// A window in the page: a flat piece of nothing right behind it, on which a shader sees into a room of its own.
import { noise, THREE, world } from "../stage.js";
import { PAPER, paper } from "../page.js";

/**
 * `see` is GLSL with vec3 seen(vec2 h, vec3 ray): h is the place in the hole, from -1 to 1 at the rim, ray the way of the eye.
 * It gets the uniforms `t` (seconds since the tear), `life` (0 to 1) and what else is given.
 */
export function createPortal(i, word, see, more = {}) {
  const uniforms = { ...paper, time: world.time, noise: { value: noise }, t: { value: 0 }, life: { value: 0 }, ...more };
  const size = word.radius * 1.34;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size * 2.4, size * 2), new THREE.ShaderMaterial({
    uniforms,
    depthWrite: false,
    vertexShader: `varying vec3 at; ${PAPER} void main(){ at = vec3(holeAt[${i}].xy + position.xy, -.12); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragmentShader: `varying vec3 at; uniform float t, life; ${PAPER}
const float PI = 3.14159265;
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
${see}
void main(){
  float d = outside(at.xy, ${i}); if (d > .6 || open[${i}] <= 0.) discard;
  vec2 h = (at.xy - holeAt[${i}].xy) / holeAt[${i}].z;
  vec3 c = seen(h, normalize(at - eye));
  // The page throws its shadow into the room.
  vec2 from = at.xy + KEY.xy * .9; float deep = max(outside(from, ${i}), d);
  c *= mix(.34, 1., smoothstep(.25, -1.5, deep)) * mix(.6, 1., smoothstep(.1, -.5, d));
  gl_FragColor = vec4(c, 1.);
}`,
  }));
  mesh.renderOrder = -5;
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}
