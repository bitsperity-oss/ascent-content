// The people of the valley on the two sets, and the knitted stuff of their mittens.
import { createPerson } from "../../shared/together/people.js";
import { THREE } from "./lens.js";

const PALM = new THREE.CapsuleGeometry(0.11, 0.13, 16, 40);
const THUMB = new THREE.CapsuleGeometry(0.042, 0.09, 12, 28);
const CUFF = new THREE.CapsuleGeometry(0.098, 0.07, 8, 40);
/** A hand in a mitten: the fingers point to -z, the back of the hand is up. side: 1 the thumb is on the right. over: the thumb lies on top of what is held. */
export function mitten(set, side, { yarn, cloth, over = false }) {
  const hand = new THREE.Group();
  const flat = -Math.PI / 2;
  const palm = set.thing(PALM, wool(set, yarn, { knit: 1 }), { size: [1, 1, 0.62], turn: [flat, 0, 0], in: hand });
  const thumb = set.thing(THUMB, palm.material, { at: over ? [side * 0.05, 0.095, -0.03] : [side * 0.105, 0.0, 0.0], turn: [flat, 0, side * -0.45], in: hand });
  const cuff = set.thing(CUFF, palm.material, { at: [0, 0, 0.17], size: [1.06, 1, 0.8], turn: [flat, 0, 0], in: hand });
  set.thing(new THREE.CapsuleGeometry(0.13, 2.2, 8, 40), wool(set, cloth), { at: [0, 0.10, 1.36], turn: [flat - 0.09, 0, 0], in: hand });
  return hand;
}

const wools = new WeakMap();
/** Knitted (knit 1) or woven stuff of one colour. */
export function wool(set, color, { knit = 0 } = {}) {
  if (!wools.has(set)) wools.set(set, new Map());
  const known = wools.get(set);
  const key = `${color}${knit}`;
  if (!known.has(key))
    known.set(key, set.stuff({
      uniforms: { dye: { value: new THREE.Color(color) } },
      more: "uniform vec3 dye;",
      surface: `
vec2 k = vec2(atan(L.x, L.z) * ${knit ? "4.2" : "14."}, L.y * ${knit ? "120." : "160."});
float loop_ = abs(fract(k.x) - .5) * 2.;
float weave = ${knit ? "sin(k.y + loop_ * 2.6) * .55 + (loop_ - .5) * .9" : "sin(k.x * 6.2832 + k.y) * sin(k.y - k.x * 3.) * .5"};
s.color = dye * (.72 + .28 * weave) * (.8 + .4 * n1(L.xy * 2.3 + L.z));
s.n = normalize(s.n + (hash3(floor(k * 9.)) - .5) * .16 + weave * ${knit ? ".34" : ".05"} * vec3(.5, 1., .2));
s.rough = .95; s.soft = dye; s.ao = .7 + .3 * weave;
s.glow = dye * pow(1. - max(dot(s.n, normalize(eye - P)), 0.), 3.) * around(P, s.n) * 1.5;`,
    }));
  return known.get(key);
}

const WINTER = { scarf: true };
/** Who comes to the counter, in this order. The first is Ida. */
export const CAST = [
  { who: "ida" },
  { who: "tomas" },
  { seed: 4, child: true, look: { ...WINTER, garment: "coat", head: "beanie", hair: "short", beard: 0, height: 1.2, colors: { coat: "#d9694f", accent: "#2f6f8a" } } },
  { who: "nora" },
  { seed: 9, look: { ...WINTER, garment: "coat", head: "beanie", hair: "bob", beard: 0, belly: 0, height: 1.66, colors: { coat: "#a8322a", accent: "#e9dcc4" } } },
  { who: "jonas" },
  { who: "amara" },
  { seed: 21, look: { garment: "cloak", head: "hood", hair: "none", scarf: false, beard: 0, height: 1.7, colors: { coat: "#3d4a63" } } },
  { who: "yuki" },
  { seed: 33, look: { ...WINTER, garment: "coat", head: "cap", hair: "short", beard: 1, belly: 0.8, height: 1.76, colors: { coat: "#5d6b3a", accent: "#e0c690" } } },
  { who: "elif" },
  { seed: 52, look: { ...WINTER, garment: "coat", head: "beanie", hair: "bob", beard: 0, height: 1.64, colors: { coat: "#c9b48a", accent: "#7a3350" } } },
];

/** Puts somebody on a set. `size` for the desk, where a hand is as large as an envelope. */
export function guest(set, options, { size = 1, detail = 1, props = false } = {}) {
  const one = createPerson({ detail, props, ...options });
  one.group.scale.setScalar(size);
  one.group.traverse((part) => part.isMesh && part.material.type === "MeshStandardMaterial" && part.layers.enable(1));
  set.scene.add(one.group);
  (set.guests ??= []).push(one);
  return one;
}
export function live(set, dt) {
  for (const one of set.guests ?? []) if (one.group.visible) one.update(dt);
}
/** Lamps that only the people see: the other things on a set carry their light in their own material. */
export function lampsFor(set, lamps) {
  return lamps.map(([kind, color, strong, at, reach = 0]) => {
    const lamp = kind === "sky" ? new THREE.HemisphereLight(color, at, strong) : kind === "moon" ? new THREE.DirectionalLight(color, strong) : new THREE.PointLight(color, strong, reach, 2);
    if (kind !== "sky") lamp.position.set(...at);
    lamp.layers.enable(1);
    set.scene.add(lamp);
    return lamp;
  });
}
