// A loaf on a small table, beside the one with the lantern.
import * as THREE from "three";
import { AIR, scene, world } from "./stage.js";
import { LIT, wave } from "./land.js";
import { HERE } from "./folk.js";
import { builder } from "./shapes.js";

export const LOAF = new THREE.Vector3(HERE.x + 1.75, HERE.y + 0.98, HERE.z - 0.05);
const b = builder();
const { x, y, z } = LOAF;
b.box(0, x, y - 0.07, z, 1.25, 0.06, 0.72);
for (const side of [-1, 1]) for (const deep of [-1, 1]) b.box(0, x + side * 0.52, y - 1.3, z + deep * 0.27, 0.07, 1.24, 0.07);
b.box(0, x, y - 0.24, z + 0.27, 1.04, 0.1, 0.04);
b.box(2, x, y - 0.01, z, 0.86, 0.018, 0.5); // a cloth
const loaf = new THREE.SphereGeometry(1, 64, 40);
const { position } = loaf.attributes;
for (let i = 0; i < position.count; i++) {
  const [u, v, w] = [position.getX(i), position.getY(i), position.getZ(i)];
  // Three cuts have opened in the oven.
  const cut = v > 0.1 ? [-0.5, 0, 0.5].reduce((sum, at) => sum + Math.exp(-(((u - at + w * 0.35) / 0.055) ** 2)), 0) * (1 - w * w) : 0;
  const swell = 1 + 0.035 * wave(u * 4, v * 4, w * 4) - 0.09 * cut;
  position.setXYZ(i, u * 0.33 * swell, (v > 0 ? v * 0.185 : v * 0.05) * swell + 0.055, w * 0.17 * swell);
}
loaf.computeVertexNormals();
b.add(loaf.translate(x, y, z), 1);
const mesh = new THREE.Mesh(b.done(), new THREE.ShaderMaterial({
  side: THREE.DoubleSide,
  uniforms: { ...world },
  vertexShader: "attribute float kind; varying vec3 at, n; varying float what; void main(){ at = position; n = normal; what = kind; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
  fragmentShader: `varying vec3 at, n; varying float what; ${AIR}${LIT}
void main(){ if (isMirror > .5) discard; vec3 m = normalize(n); if (dot(m, eye - at) < 0.) m = -m;
  float grain = texture2D(noise, vec2(at.x * .5, (at.y + at.z) * 4.)).r, crumb = texture2D(noise, at.xz * 5. + at.y * 3.).g; vec3 c = vec3(.20,.13,.08) * (.6 + .7 * grain);
  if (what > .5 && what < 1.5) { vec2 p = (at - vec3(${x.toFixed(3)}, 0., ${z.toFixed(3)})).xz / vec2(.33, .17); float cut = 0.; for (int i = -1; i < 2; i++) cut += exp(-pow((p.x - float(i) * .5 + p.y * .35) / .075, 2.));
    c = mix(vec3(.62,.29,.10) * (.65 + .6 * crumb), vec3(.95,.72,.42), clamp(cut, 0., 1.) * .8 * step(${(y + 0.06).toFixed(3)}, at.y)); }
  if (what > 1.5) c = vec3(.75,.73,.70);
  gl_FragColor = vec4(throughAir(c * (lightOn(at, m, .8) * .55 + vec3(.012,.012,.016)), at), 1.); }`,
}));
mesh.frustumCulled = false;
mesh.visible = false;
scene.add(mesh);
export const showBread = (isShown) => (mesh.visible = isShown);
