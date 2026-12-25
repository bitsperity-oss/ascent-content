// Letters that have left the page. Each has a place, a turn, a size and a heat, and throws a shadow.
import { THREE, world } from "./stage.js";
import { PAPER, paper } from "./page.js";
import { quad, TYPE_FRAGMENT, TYPE_VERTEX, typeUniforms } from "./type.js";

const MOST = 900;
export function createLoose() {
  const g = quad();
  const dynamic = (size) => new THREE.InstancedBufferAttribute(new Float32Array(MOST * size), size).setUsage(THREE.DynamicDrawUsage);
  const [place, turn, look] = [dynamic(4), dynamic(4), dynamic(4)];
  g.setAttribute("place", place);
  g.setAttribute("spin", turn);
  g.setAttribute("look", look);
  g.instanceCount = 0;
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: { ...paper, ...typeUniforms, time: world.time },
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
    vertexShader: `attribute vec4 place, spin, look; varying vec4 vLook; varying vec3 at, vN; ${PAPER} ${TYPE_VERTEX}
vec3 spun(vec3 v){ return v + 2. * cross(spin.xyz, cross(spin.xyz, v) + spin.w * v); }
void main(){ cellOf(look.x, position.xy); vLook = look; vec2 c = cornerOf(position.xy) - vec2(.27, .24);
 at = place.xyz + spun(vec3(c * place.w, 0.)); vN = spun(vec3(0., 0., 1.));
 gl_Position = look.z <= 0. ? vec4(2., 2., 2., 1.) : isShadow > .5 ? shadowClip(at) : projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragmentShader: `varying vec4 vLook; varying vec3 at, vN; ${PAPER} ${TYPE_FRAGMENT}
void main(){ vec2 ink = inkOf(.012); if (isShadow > .5) { if (ink.x < .4) discard; gl_FragColor = vec4(at.z, 0., 0., 1.); return; }
 if (ink.x < .01) discard; vec3 n = normalize(vN); if (dot(n, eye - at) < 0.) n = -n;
 // A letter is a thin piece of ink: it shines a little when it lies in the light.
 vec3 h = normalize(KEY + normalize(eye - at)); vec3 c = vec3(.075,.078,.11) + vec3(.9,.95,1.) * pow(max(dot(n, h), 0.), 24.) * .5 + vec3(.05,.055,.07) * max(dot(n, KEY), 0.);
 c = mix(c, vec3(1.35,1.12,.84) * (.25 + .9 * max(dot(n, KEY), 0.)), vLook.y);
 c = mix(c, mix(vec3(3.4,.62,.06), vec3(5.5,3.1,1.0), clamp(vLook.w - 1., 0., 1.)), clamp(vLook.w, 0., 1.));
 gl_FragColor = vec4(c, ink.x * min(vLook.z, 1.)); }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 9;
  mesh.layers.enable(1);
  let used = 0;
  return {
    mesh,
    /** Reserves some letters, gives back the number of the first. */
    take(many) {
      const first = used;
      used = Math.min(MOST, used + many);
      g.instanceCount = used;
      return first;
    },
    /** bright: from ink to paper, heat: from 0 to 2 */
    set(i, x, y, z, size, quaternion, cell, bright, alpha, heat = 0) {
      place.setXYZW(i, x, y, z, size);
      turn.setXYZW(i, quaternion.x, quaternion.y, quaternion.z, quaternion.w);
      look.setXYZW(i, cell, bright, alpha, heat);
    },
    hide: (i) => look.setZ(i, 0),
    done() {
      if (used === 0) return;
      place.needsUpdate = turn.needsUpdate = look.needsUpdate = true;
    },
  };
}
