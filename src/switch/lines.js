// Cords and threads of light in the valley: first every house hangs on the lamp, in the end every house talks to others.
import { randomOf } from "../../shared/together/valley/land.js";
import { gorgeAt, houses, paint, PLACES, THREE } from "../../shared/together/valley.js";

const PARTS = 20;
const { mast } = PLACES;
export const LAMP_AT = [mast.x, mast.lamp, mast.z];

/** Ribbons that keep their width in the picture. curves: [{ from, to, sag, group }]. */
function ribbons(curves, { width, tint, pulses = 0 }) {
  const random = randomOf(17);
  const [position, along, way, index] = [[], [], [], []];
  for (const { from, to, sag, group = 0 } of curves) {
    const seed = random();
    const at = (t) => [0, 1, 2].map((k) => from[k] + (to[k] - from[k]) * t - (k === 1 ? Math.sin(t * Math.PI) * sag : 0));
    const first = position.length / 3;
    for (let i = 0; i <= PARTS; i++) {
      const t = i / PARTS;
      const [p, a, b] = [at(t), at(t - 0.02), at(t + 0.02)];
      for (const side of [-1, 1]) {
        position.push(...p);
        along.push(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
        way.push(t, side, seed, group);
      }
      if (i) {
        const k = first + i * 2;
        index.push(k - 2, k - 1, k, k, k - 1, k + 1);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("along", new THREE.Float32BufferAttribute(along, 3));
  g.setAttribute("way", new THREE.Float32BufferAttribute(way, 4));
  g.setIndex(index);
  const uniforms = {
    /** How far they have grown, from their beginning to their end. */
    grown: { value: 0 },
    strong: { value: 0 },
    tint: { value: new THREE.Vector3(...tint) },
    pulses: { value: pulses },
    /** How long each of the first three has been falling. */
    falls: { value: new THREE.Vector3() },
  };
  const mesh = new THREE.Mesh(g, paint({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    head: "attribute vec3 along; attribute vec4 way; uniform float grown, strong, pulses; uniform vec3 tint, falls; varying vec4 on; varying float gone;",
    vertex: `void main(){ at = position; on = way; float f = way.w < .5 ? falls.x : way.w < 1.5 ? falls.y : falls.z; gone = f;
      at.y -= f * f * 150. * (.25 + way.x); at.x += sin(way.x * 9. + f * 3.) * f * 9.;
      vec4 a = projectionMatrix * viewMatrix * vec4(at, 1.), b = projectionMatrix * viewMatrix * vec4(at + along, 1.); float wide = projectionMatrix[1][1] / projectionMatrix[0][0];
      vec2 d = normalize((b.xy / b.w - a.xy / a.w) * vec2(wide, 1.) + 1e-6); a.xy += vec2(-d.y / wide, d.x) * way.y * ${(width / 400).toFixed(5)} * a.w; gl_Position = a;
      // A little nearer to the eye than it is, so that no hill cuts it into pieces.
      vec4 c = projectionMatrix * viewMatrix * vec4(mix(at, cameraPosition, .4), 1.); gl_Position.z = c.z / c.w * a.w; }`,
    fragment: `void main(){ float reach = grown * 1.35 - on.z * .35; if (on.x > reach) discard;
      float s = exp(-on.y * on.y * 4.); float tip = exp(-pow((on.x - reach) * 9., 2.)) * step(grown, .999);
      float p = pulses * exp(-pow((fract(on.x * .8 - time * .28 + on.z * 7.) - .5) * 13., 2.)) * 3.2;
      gl_FragColor = vec4(tint * strong * s * (.55 + p + tip * 3.) * (1. - smoothstep(.55, 1.3, gone)), 1.); }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  mesh.visible = false;
  return { mesh, ...uniforms };
}

export function makeLines(valley, spots) {
  const random = randomOf(29);
  const roof = ({ x, y, z, size }) => [x, y + size[1] + 1, z];
  const near = houses.filter(({ z }) => z > -420);
  // A cord to every so many houses, enough to see on what they hang
  const chosen = near.filter(({ z }, i) => z > -260 && i % 8 === 0);
  const hang = ribbons(chosen.map((one) => {
    const to = roof(one);
    return { from: LAMP_AT, to, sag: Math.hypot(to[0] - mast.x, to[2] - mast.z) * (0.05 + random() * 0.05) };
  }), { width: 1, tint: [0.42, 0.56, 1.0] });
  const three = ribbons(spots.map(({ at: [x, y, z], size }, group) => ({ from: LAMP_AT, to: [x, y - size * 0.8, z], sag: group === 2 ? 0 : 26, group })), { width: 2.2, tint: [0.42, 0.56, 1.0] });
  // From house to house, also over the gorge, with no middle at all
  const links = [];
  const some = near.filter(() => random() < 0.3);
  for (const one of some) {
    const others = some.map((other) => ({ other, d: Math.hypot(other.x - one.x, other.z - one.z) * (0.5 + random()) })).filter(({ other, d }) => other !== one && d > 34);
    others.sort((a, b) => a.d - b.d);
    for (const { other } of others.slice(0, 1 + (random() < 0.35))) links.push([one, other]);
  }
  const sideOf = ({ x, z }) => (x < gorgeAt(z) ? 0 : 1);
  const [left, right] = [0, 1].map((side) => some.filter((one) => sideOf(one) === side && Math.abs(one.x - gorgeAt(one.z)) < 230));
  for (let i = 0; i < 26; i++) links.push([left[Math.floor(random() * left.length)], right[Math.floor(random() * right.length)]]);
  const net = ribbons(links.map(([a, b]) => ({ from: roof(a), to: roof(b), sag: -Math.hypot(a.x - b.x, a.z - b.z) * (0.16 + random() * 0.14) })), { width: 1.25, tint: [1.0, 0.62, 0.26], pulses: 1 });
  const all = { hang, three, net };
  for (const { mesh } of Object.values(all)) valley.scene.add(mesh);
  return {
    ...all,
    step() {
      for (const { mesh, strong, grown } of Object.values(all)) mesh.visible = strong.value > 0.004 && grown.value > 0;
    },
  };
}
