// From every letter a golden thread runs into the knot. That is what "every letter is tied in" looks like.
import * as THREE from "three";
import { smoother } from "../../shared/together/film.js";
import { GOLD, hose, KNOT, PAGE, WIDE } from "./lantern.js";
import { CLIP, GLSL, world } from "./stage.js";

const MOST = 40;
const shape = hose(30, 5, MOST);

/** Threads for one lantern. `lay` counts its letters, `at[i]` says how far each has run, 0 to 1. After `isLoose` they draw back into the knot. */
export function createThreads(lantern) {
  const uniforms = { ...world, from: { value: Array.from({ length: MOST }, () => new THREE.Vector2(0, -9)) }, run: { value: new Float32Array(MOST) }, isLoose: { value: 0 }, shine: { value: 1 } };
  const mesh = new THREE.Mesh(
    shape,
    new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms,
      vertexShader: `uniform vec2 from[${MOST}]; uniform float run[${MOST}]; uniform float isLoose, time; varying vec3 at_, n_; varying float k_;
vec3 way(float t, vec2 a, float s){
  vec2 knot = vec2(0., ${KNOT.toFixed(3)}), to = knot + normalize(a - knot) * .124;
  // Off the paper a little, so that the thread throws its shine over the letters and does not cross them out.
  vec3 p0 = vec3(a, ${(WIDE * 1.012).toFixed(4)}), p2 = vec3(to, ${(WIDE + 0.012).toFixed(4)}), p1 = vec3(mix(a.x, to.x, .22), mix(a.y, to.y, .55), ${(WIDE + 0.075).toFixed(4)});
  p1.x += isLoose * .02 * sin(time * 9. + s);
  return mix(mix(p0, p1, t), mix(p1, p2, t), t);
}
void main(){
  int s = int(position.z + .5); float r = run[s];
  float low = mix(0., 1. - r, isLoose), t = mix(low, low + r, position.x);
  vec2 a = from[s];
  vec3 p = way(t, a, position.z), along = normalize(way(t + .01, a, position.z) - way(t - .01, a, position.z));
  vec3 u = normalize(cross(along, vec3(.02, .01, 1.))), w = cross(u, along);
  vec3 n = u * cos(position.y) + w * sin(position.y);
  p += n * .0019 * step(.002, r);
  at_ = (modelMatrix * vec4(p, 1.)).xyz; n_ = normalize(mat3(modelMatrix) * n); k_ = t * 300. + position.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,
      fragmentShader: `varying vec3 at_, n_; varying float k_; uniform float shine; ${GLSL} ${GOLD}
void main(){ ${CLIP} gl_FragColor = vec4(gold(normalize(n_), normalize(cameraPosition - at_), k_, .35, shine, at_) + vec3(1.10,.56,.13) * shine * (.55 + .45 * max(dot(normalize(n_), normalize(cameraPosition - at_)), 0.)), 1.); }`,
    }),
  );
  mesh.frustumCulled = false;
  mesh.visible = false;
  lantern.group.add(mesh);
  const letters = [];
  return {
    lay() {
      letters.length = 0;
      uniforms.from.value.forEach((spot) => spot.set(0, -9));
      uniforms.run.value.fill(0);
      lantern.cells.forEach((cell, i) => {
        if (cell === " " || letters.length === MOST) return;
        const { x, y, z } = lantern.boxOf(i);
        uniforms.from.value[letters.length].set(((x + z) / 2 - 0.5) * PAGE.half * 2, PAGE.low + (y + 0.03) * PAGE.half * 2);
        letters.push(i);
      });
      uniforms.isLoose.value = 0;
      mesh.visible = true;
    },
    /** How far all have run, one letter after the other. `each(i)` is called when a letter sets out. */
    run(k, each) {
      letters.forEach((letter, n) => {
        const before = uniforms.run.value[n];
        uniforms.run.value[n] = smoother(k * 1.5 - (n / letters.length) * 0.5);
        if (before < 0.02 && uniforms.run.value[n] >= 0.02) each?.(n, letter);
      });
    },
    /** The thread of one letter tears, and the others go after it. */
    tear(k, letter) {
      uniforms.isLoose.value = 1;
      const first = letters.indexOf(letter);
      letters.forEach((_, n) => (uniforms.run.value[n] = 1 - smoother(n === first ? k * 3.2 : (k - 0.16 - Math.min(0.3, Math.abs(n - first) * 0.02)) / 0.5)));
      if (k >= 1) mesh.visible = false;
    },
  };
}
