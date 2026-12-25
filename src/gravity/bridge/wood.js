// The wood of the bridge: beams with chamfered edges and grain that runs through them. It needs nothing of this film, so others can import it.
import * as THREE from "three";
import { BEAMS, deckAt, HALF, PLANKS, WIDTH } from "./model.js";

let seed = 77;
const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/** A material of three.js with own lines for the colour (`paint`: may change diffuseColor, normal, roughnessFactor) and for light that comes through (`through`). */
export const createSkin = (uniforms) => (options, { vertex = "", move = "", pars = "", paint = "", through = "" }) => {
  const material = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...options });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>\nvarying vec3 at_; uniform float time;\n${vertex}`).replace("#include <begin_vertex>", `#include <begin_vertex>\n${move || "at_ = position;"}`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 at_; uniform sampler2D noise; uniform float time;\n${pars}\nvec4 three(vec3 p, vec3 n){ n = pow(abs(n), vec3(4.)); n /= n.x + n.y + n.z; return texture2D(noise, p.yz) * n.x + texture2D(noise, p.xz) * n.y + texture2D(noise, p.xy) * n.z; }`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n{ ${paint} }`)
      .replace("#include <lights_fragment_end>", `#include <lights_fragment_end>\n${through}`);
  };
  material.customProgramCacheKey = () => paint + through + move;
  return material;
};

function timber() {
  const [P, N, G, S, I] = [[], [], [], [], []];
  const box = (a, b, wide, high, up = [0, 1, 0], key = random()) => {
    const [A, B] = [new THREE.Vector3(...a), new THREE.Vector3(...b)];
    const long = A.distanceTo(B);
    const x = B.clone().sub(A).normalize();
    const z = new THREE.Vector3().crossVectors(x, new THREE.Vector3(...(Math.abs(x.y) > 0.99 ? [1, 0, 0] : up))).normalize();
    const y = new THREE.Vector3().crossVectors(z, x);
    const c = Math.min(wide, high) * 0.09;
    const [p, q] = [wide / 2, high / 2];
    const ring = [[p, q - c], [p - c, q], [-p + c, q], [-p, q - c], [-p, -q + c], [-p + c, -q], [p - c, -q], [p, -q + c]];
    const put = (u, v, w, n, isEnd) => {
      const at = A.clone().addScaledVector(x, u).addScaledVector(z, v).addScaledVector(y, w);
      P.push(at.x, at.y, at.z);
      N.push(n.x, n.y, n.z);
      G.push(u, v, w);
      S.push(key, isEnd);
      return P.length / 3 - 1;
    };
    for (let i = 0; i < 8; i++) {
      const [s, t] = [ring[i], ring[(i + 1) % 8]];
      const n = new THREE.Vector3().addScaledVector(z, t[1] - s[1]).addScaledVector(y, s[0] - t[0]).normalize();
      const k = [put(0, ...s, n, 0), put(long, ...s, n, 0), put(long, ...t, n, 0), put(0, ...t, n, 0)];
      I.push(k[0], k[2], k[1], k[0], k[3], k[2]);
    }
    for (const [u, d] of [[0, -1], [long, 1]]) {
      const n = x.clone().multiplyScalar(d);
      const first = ring.map(([v, w]) => put(u, v, w, n, 1));
      for (let i = 1; i < 7; i++) I.push(...(d > 0 ? [first[0], first[i], first[i + 1]] : [first[0], first[i + 1], first[i]]));
    }
  };
  for (const { a, b, wide, high } of BEAMS) box(a, b, wide, high);
  for (const x of PLANKS) {
    const y = deckAt(x) - 0.022 + (random() - 0.5) * 0.008;
    const slope = (-4.4 * x) / HALF ** 2;
    box([x, y, -WIDTH - 0.02 - random() * 0.03], [x + (random() - 0.5) * 0.008, y, WIDTH + 0.02 + random() * 0.03], 0.196, 0.045, [-slope, 1, 0]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute("grain", new THREE.Float32BufferAttribute(G, 3));
  g.setAttribute("piece", new THREE.Float32BufferAttribute(S, 2));
  g.setIndex(I);
  return g;
}
/**
 * The whole bridge as one mesh, to be set anywhere: const bridge = createBridge({ time: { value: 0 }, noise: { value: texture } }).
 * How it is placed stands in ./model.js. `noise` is any texture of cloudy noise that repeats, with four different ones in r, g, b, a.
 */
export function createBridge(uniforms) {
  const larch = createSkin(uniforms)(
  { roughness: 0.6, side: THREE.DoubleSide },
  {
    vertex: "attribute vec3 grain; attribute vec2 piece; varying vec3 grain_; varying vec2 piece_;",
    move: "at_ = position; grain_ = grain; piece_ = piece;",
    pars: "varying vec3 grain_; varying vec2 piece_;",
    paint: `
  float k = piece_.x; vec3 g = grain_ + vec3(k * 37., 0., 0.);
  float bow = texture2D(noise, vec2(g.x * .12, k * 7.)).r - .5;
  vec2 heart = g.yz + vec2((k - .5) * .34, -.12 - fract(k * 17.) * .16) + bow * .035;
  float r = length(heart) * 62. + texture2D(noise, vec2(g.x * .22, k * 3. + g.y * .6)).g * 3.;
  float px = fwidth(r); float rings = mix(pow(.5 + .5 * sin(r * 6.2831 * .55), 2.2), .35, smoothstep(.35, 1.4, px));
  float hair = texture2D(noise, vec2(g.x * .55, g.y * 9. + g.z * 7. + k * 5.)).b;
  float broad = texture2D(noise, vec2(g.x * .16 + k * 9., g.y * 1.4 + g.z)).a;
  vec3 pale = vec3(.62, .385, .19), dark = vec3(.33, .155, .065);
  vec3 c = mix(pale, dark, rings * .62 + (hair - .5) * .5) * (.72 + .5 * broad) * (.78 + .44 * fract(k * 91.));
  c = mix(c, vec3(.52, .30, .17), .18);
  if (piece_.y > .5) c *= .74;
  diffuseColor.rgb = c;
  float bump = hair * .5 - rings * .5; normal = normalize(normal - (dFdx(bump) * normalize(dFdx(-vViewPosition)) + dFdy(bump) * normalize(dFdy(-vViewPosition))) * .55 * smoothstep(1.2, .3, px));
  // Dew: it shines where the sun lies flat on it.
  roughnessFactor = mix(.34, .72, hair) + rings * .1;`,
  },
);
  const mesh = new THREE.Mesh(timber(), larch);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  return mesh;
}
