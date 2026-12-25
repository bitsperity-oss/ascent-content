// Two close pictures in the field: the slip in Ida's mittens, and the view out of a neighbour's window.
import { PAPER, relief, sheet, SLIP, SLIP_SHAPE, SLIP_SURFACE } from "./desk.js";
import { guest, mitten } from "./folk.js";
import { THREE } from "./lens.js";

export function makeProof(field) {
  const { stuff, thing } = field;
  const all = new THREE.Group();
  all.visible = false;
  field.scene.add(all);
  // The number stays under her thumb: nobody shall see it here, neither you nor the film.
  const blank = sheet(8, 8);
  const own = { ink: { value: blank.texture }, cell: { value: new THREE.Vector2(0, 0) }, relief: { value: relief }, own: { value: 2.2 }, bend: { value: 0.05 }, lit: { value: 0 }, back: { value: 0 } };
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

export function makePeep(field) {
  const { stuff, thing } = field;
  const all = new THREE.Group();
  all.visible = false;
  field.scene.add(all);
  // We stand in a dark room behind somebody who stands at the window. Looks along -z, the eye is at 0.
  const wood = stuff({ surface: "s.color = vec3(.030,.018,.013) * (.7 + .6 * n1(vec2(L.x * .3, L.y * 4.))); s.rough = .6; s.ao = .35;" });
  const box = (w, h, d, x, y, z) => thing(new THREE.BoxGeometry(w, h, d), wood, { at: [x, y, z], in: all, shadow: false });
  const [W, H, Z] = [2.5, 2.0, -2.6];
  box(6, 8, 0.2, -W / 2 - 3, 0, Z);
  box(6, 8, 0.2, W / 2 + 3, 0, Z);
  box(W, 4, 0.2, 0, H / 2 + 2, Z);
  box(W, 4, 0.2, 0, -H / 2 - 2, Z);
  box(0.07, H, 0.08, 0.35, 0, Z);
  box(W, 0.07, 0.08, 0, 0.28, Z);
  box(W + 0.4, 0.08, 0.5, 0, -H / 2, Z + 0.15);
  const cloth = stuff({ side: THREE.DoubleSide, shape: "p.z += sin(position.x * 30.) * .045;", surface: "s.color = vec3(.16,.035,.035); s.soft = vec3(.10,.03,.04); s.rough = .9; s.ao = .4; s.glow = vec3(.020,.032,.075) * smoothstep(.2, 1., sin(L.x * 30. + 1.6));" });
  const curtain = thing(new THREE.PlaneGeometry(1.0, H + 0.5, 60, 4), cloth, { at: [0.95, 0, Z + 0.25], in: all, shadow: false });
  thing(new THREE.PlaneGeometry(0.6, H + 0.5, 60, 4), cloth, { at: [-1.2, 0, Z + 0.25], in: all, shadow: false });
  // Whoever looks out comes later, see main.js.
  const fill = () => {
    const neighbour = (all.neighbour = guest(field, { seed: 4, look: { garment: "dress", hair: "bun", head: "none", scarf: false, shawl: true, beard: 0, hunch: 0.15, height: 1.6, colors: { coat: "#1b1d2c", accent: "#20202e", hair: "#2a2428", skin: "#7c5d52" } } }, { size: 1.15 }));
    all.add(neighbour.group);
    neighbour.group.position.set(-0.62, -1.83, Z + 0.95);
    neighbour.group.rotation.y = Math.PI - 0.35;
    neighbour.group.traverse((part) => part.layers.disable(1));
  };
  return Object.assign(all, { curtain, fill });
}
