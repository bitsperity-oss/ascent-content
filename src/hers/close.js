// A close picture in the field: the slip in Ida's mittens.
import { PAPER, relief, sheet, SLIP, SLIP_SHAPE, SLIP_SURFACE } from "./desk.js";
import { mitten } from "./folk.js";
import { THREE } from "./lens.js";

export function makeProof(field) {
  const { stuff, thing } = field;
  const all = new THREE.Group();
  all.visible = false;
  field.scene.add(all);
  // The number stays under her thumb: nobody shall see it here, neither you nor the film.
  const blank = sheet(8, 8);
  const own = { ink: { value: blank.texture }, cell: { value: new THREE.Vector2(0, 0) }, cells: { value: new THREE.Vector2(1, 1) }, printed: { value: 1 }, relief: { value: relief }, own: { value: 2.2 }, bend: { value: 0.05 }, lit: { value: 0 }, back: { value: 0 } };
  const slip = new THREE.Group();
  all.add(slip);
  thing(new THREE.PlaneGeometry(1, 0.75, 40, 30).rotateX(-Math.PI / 2), stuff({ uniforms: own, side: THREE.DoubleSide, more: SLIP, shape: SLIP_SHAPE, surface: SLIP_SURFACE }), { in: slip });
  const left = mitten(field, 1, { yarn: "#e9dcc4", cloth: "#4b3860", over: true });
  left.position.set(-0.44, -0.035, 0.27);
  left.rotation.set(-0.15, -0.55, 0);
  const right = mitten(field, -1, { yarn: "#e9dcc4", cloth: "#4b3860", over: true });
  right.position.set(0.45, -0.035, 0.29);
  right.rotation.set(-0.15, 0.55, 0);
  for (const hand of [left, right]) (hand.scale.setScalar(1.25), slip.add(hand));
  // The envelope it came out of, with your wax on it, slides away.
  const cover = thing(new THREE.PlaneGeometry(1.32, 0.88, 30, 20).rotateX(-Math.PI / 2), stuff({ side: THREE.DoubleSide, more: PAPER, shape: "p.y += .04 * (1. - pow(abs(position.x) / .66, 6.)) * cos(position.z * 3.);", surface: "s.color = paper(L.xz * 2., vec3(.74,.65,.51), s.n); float e = L.z + .44 - (1. - sqrt(L.x * L.x + .003) / .66) * .57; s.color *= 1. - .35 * exp(-max(e, 0.) / .02) * step(0., e); s.rough = .85; s.soft = vec3(.3,.2,.12);" }), { in: all });
  return Object.assign(all, { slip, cover, own });
}
