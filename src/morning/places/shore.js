// The jetty with the paper lantern (Say Something), the bench under the tree (Hold This), and the stone that nobody moves (The Stone at the Bottom of the Sea).
import { pause } from "../slowly.js";
import { heightAt, paint, randomOf, THREE, tube } from "../../../shared/together/valley.js";
import { light } from "../day.js";
import { box, clay, CLOTH, lathe, piece, plot, stick, thing, WOOD } from "../kit.js";
import { boat, folk, sheet } from "./common.js";

/** A tree that branches by itself, and where its twigs end. */
function grow(seed, tall) {
  const random = randomOf(seed);
  const [limbs, ends] = [[], []];
  const branch = (from, way, long, thick, deep) => {
    const points = [from];
    const at = new THREE.Vector3(...from);
    const to = way.clone();
    for (let i = 0; i < 4; i++) {
      to.x += (random() - 0.5) * 0.34;
      to.z += (random() - 0.5) * 0.34;
      to.y += deep > 1 ? 0.03 : 0.1;
      to.normalize();
      at.addScaledVector(to, long / 4);
      points.push(at.toArray());
      if (deep > 1) ends.push(at.toArray());
    }
    limbs.push(tube(points, thick, thick * 0.62, deep > 2 ? 4 : 7));
    if (deep > 3) return;
    const many = deep === 0 ? 5 : 3;
    for (let i = 0; i < many; i++) {
      const a = (i / many) * 6.28 + random() * 1.4;
      const out = new THREE.Vector3(Math.cos(a), deep === 0 ? 0.7 : 0.45 + random() * 0.3, Math.sin(a)).normalize();
      branch(points[deep === 0 ? 4 : 2 + (i % 3)], to.clone().multiplyScalar(0.55).addScaledVector(out, 0.8).normalize(), long * (0.62 + random() * 0.16), thick * 0.55, deep + 1);
    }
  };
  branch([0, -0.3, 0], new THREE.Vector3(0.12, 1, 0.05), tall, tall * 0.105, 0);
  return { limbs, ends };
}

/** The paper lantern of `say`: cream paper, a blue seal, a golden cord. The paper glows from inside. */
export function paperLantern(write) {
  const { texture, again } = sheet(512, 640, (pen, w, h) => {
    pen.fillStyle = "#fff";
    pen.fillRect(0, 0, w, h);
    pen.fillStyle = "#2b1a10";
    pen.font = "italic 500 60px Fraunces, Georgia, serif";
    pen.textAlign = "center";
    write().split("\n").forEach((line, i) => pen.fillText(line, w / 2, 170 + i * 74));
    // The seal: a figure that only one key can draw
    pen.save();
    pen.translate(w / 2, 470);
    pen.fillStyle = "#17307c";
    pen.beginPath();
    pen.arc(0, 0, 92, 0, 7);
    pen.fill();
    pen.strokeStyle = "#f0dfb8";
    pen.lineWidth = 5;
    for (let i = 0; i < 9; i++) {
      pen.rotate((Math.PI * 2) / 9);
      pen.beginPath();
      pen.moveTo(0, 0);
      pen.bezierCurveTo(34, -20, 40, -64, 0, -78);
      pen.bezierCurveTo(-8, -52, 10, -30, 0, 0);
      pen.stroke();
    }
    pen.restore();
  });
  const line = Array.from({ length: 22 }, (_, i) => {
    const t = i / 21;
    return [0.3 + 0.05 * Math.sin(t * 2.6 + 0.3) - 0.24 * Math.max(0, t - 0.82) ** 2 * 26, t];
  });
  const g = lathe([...line.map(([r, y]) => [r, y * 0.95]), [0.001, 1.0]], 40);
  const mesh = new THREE.Mesh(g, paint({
    uniforms: { sheet: { value: texture }, burn: { value: 1 } },
    head: "varying vec2 uv_; varying vec3 up; uniform sampler2D sheet; uniform float burn;",
    vertex: "void main(){ uv_ = uv; vec4 w = modelMatrix * vec4(position, 1.); at = w.xyz; up = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragment: `void main(){ if (mirrored > .5 && at.y < 0.) discard; vec3 n = normalize(up); vec3 to = normalize(cameraPosition - at); if (dot(n, to) < 0.) n = -n; vec2 p = vec2(fract(uv_.x * 2.) , uv_.y); vec3 ink = texture2D(sheet, vec2((p.x - .5) * 1.5 + .5, p.y)).rgb; if (abs(p.x - .5) > .33) ink = vec3(1.);
      float fold = .88 + .12 * texture2D(noise, vec2(uv_.x * 3., uv_.y * .6)).r + .05 * sin(uv_.y * 60.); vec3 paper = vec3(.86, .77, .58) * fold * ink; float open = sunny(at + n * .1);
      vec3 c = paper * lit(at, n, 1.) + paper * sunIs * open * max(dot(-n, sunTo), 0.) * .5; float warm = burn * (.45 + .75 * exp(-pow((uv_.y - .22) * 2.2, 2.))) * (.9 + .1 * sin(time * 7. + at.x * 3.)); c += vec3(1., .56, .20) * ink * fold * warm * .95; gl_FragColor = vec4(c, 1.); }`,
  }));
  mesh.userData.again = again;
  mesh.userData.burn = mesh.material.uniforms.burn;
  return mesh;
}

export async function makeShore(words) {
  const group = new THREE.Group();
  const ground = plot({ x: -138, z: 8, wide: 52, deep: 26, cell: 0.4, kind: "sand", up: 0.5 });
  await pause(4);
  group.add(ground.group);
  const meadow = plot({ x: -146.5, z: 5.5, wide: 17, deep: 13, cell: 0.4, up: 0.5, tufts: 5200, seed: 5 });
  await pause(4);
  group.add(meadow.group);
  const all = [];
  // The jetty
  const [JX, FROM, TO, TOP] = [-130, 3, 34, 1.35];
  const random = randomOf(8);
  for (let z = FROM; z < TO; z += 0.27) all.push(piece(box(2.3 + random() * 0.14, 0.07, 0.245), random() < 0.5 ? "#9a7a58" : "#84664a", { at: [JX + (random() - 0.5) * 0.06, TOP + (random() - 0.5) * 0.02, z], turn: [0, (random() - 0.5) * 0.03, (random() - 0.5) * 0.02], kind: WOOD }));
  for (const s of [-1, 1]) {
    all.push(stick([JX + s * 0.9, TOP - 0.16, FROM - 0.5], [JX + s * 0.9, TOP - 0.16, TO], 0.09, "#5f4632", { flat: 0.12 }));
    for (let z = FROM + 2; z <= TO; z += 4.3) all.push(stick([JX + s * 1.12, Math.min(0, heightAt(JX, z)) - 1, z], [JX + s * 1.12 + (random() - 0.5) * 0.08, TOP + (z > 28 ? 0.9 : 0.25) + random() * 0.2, z], 0.13, "#4c392b", { thin: 0.11, sides: 9 }));
  }
  await pause(4);
  // The post with the lantern
  const post = [JX + 1.12, TOP + 3.1, 31.6];
  all.push(stick([post[0], -2.5, post[2]], post, 0.11, "#4c392b", { thin: 0.09, sides: 9 }), stick([post[0], post[1] - 0.18, post[2]], [post[0] + 1.25, post[1] - 0.02, post[2]], 0.055, "#4c392b"), stick([post[0], post[1] - 0.8, post[2]], [post[0] + 0.7, post[1] - 0.1, post[2]], 0.035, "#4c392b"));
  const lantern = paperLantern(() => words.of("paper"));
  const hook = new THREE.Vector3(post[0] + 1.18, post[1] - 1.2, post[2]);
  lantern.position.copy(hook);
  lantern.scale.setScalar(1.12);
  lantern.rotation.y = -1.45;
  all.push(stick([hook.x, hook.y + 1.05, hook.z], [hook.x, post[1] - 0.03, hook.z], 0.012, "#e7b64f"));
  group.add(lantern);
  // Some came down on the water in the night
  const afloat = [[-120.5, 21.5, 0.8], [-115.5, 26, 2.1], [-108, 14, 4], [-141, 33, 5.2], [-101, 29, 0.3], [-146, 27, 1.2]].map(([x, z, turn], i) => {
    const one = paperLantern(() => ["", "", ""][i % 3]);
    one.position.set(x, -0.06, z);
    one.rotation.set(0.07, turn, i % 2 ? 0.12 : -0.08);
    one.scale.setScalar(0.92);
    group.add(one);
    return one;
  });
  // A boat at a rope: the one that carried the light over
  const hull = thing(boat("#3f6f86"), { near: false });
  await pause(4);
  hull.position.set(-126.4, 0.1, 22.5);
  hull.rotation.y = 0.18;
  group.add(hull);
  all.push(piece(tube([[-128.9, TOP + 0.2, 25], [-128, 0.7, 25.6], [-127.2, 0.5, 25.4], [-126.8, 0.75, 25.1]], 0.025, 0.025, 5), "#c9b68c"));

  // The tree somebody planted long ago, and the bench under it
  const [tx, tz] = [-147.6, 6.2];
  const ty = meadow.at(tx, tz);
  const { limbs, ends } = grow(17, 2.5);
  all.push(...limbs.map((one) => piece(one, "#4a342b", { at: [tx, ty, tz], kind: WOOD })));
  const petals = [];
  const petal = new THREE.BufferGeometry();
  petal.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, 0, 0, 0, -0.35, 0.1, 0.5, 0, 0, -0.5, 0, 0, 0.5, 0, 0, 0, 0.45, 0.12], 3));
  for (let i = 0; i < 4200; i++) {
    if (i % 700 === 0) await pause(4);
    const [x, y, z] = ends[Math.floor(random() * ends.length)];
    const r = () => (random() + random() - 1) * 0.62;
    petals.push(piece(petal, ["#f6b7c4", "#fbd9dc", "#ef93aa", "#fff0ea"][Math.floor(random() * 4)], { at: [tx + x + r(), ty + y + r() * 0.8, tz + z + r()], turn: [random() * 6, random() * 6, random() * 6], size: 0.13 + random() * 0.17, kind: CLOTH, swing: 0.03 }));
  }
  for (let i = 0; i < 260; i++) {
    const [a, r] = [random() * 6.28, 4.2 * Math.sqrt(random())];
    const [x, z] = [tx + Math.cos(a) * r, tz + Math.sin(a) * r];
    petals.push(piece(petal, random() < 0.5 ? "#fbd9dc" : "#f6b7c4", { at: [x, meadow.at(x, z) + 0.05, z], turn: [1.4, random() * 6, 0], size: 0.12, kind: CLOTH }));
  }
  await pause(4);
  const blossom = thing(petals);
  await pause(4);
  group.add(blossom);
  const [bx, bz, bt] = [-145.4, 8.7, 0.42];
  const by = meadow.at(bx, bz) - 0.05;
  const bench = [
    ...[0, 1, 2].map((i) => piece(box(2.2, 0.06, 0.15), "#8d5f38", { at: [0, 0.48, -0.17 + i * 0.17], kind: WOOD })),
    ...[0, 1].map((i) => piece(box(2.2, 0.15, 0.05), "#8d5f38", { at: [0, 0.72 + i * 0.22, -0.32 - i * 0.05], turn: [-0.16, 0, 0], kind: WOOD })),
    ...[-0.85, 0.85].flatMap((x) => [piece(box(0.09, 0.5, 0.45), "#4b3527", { at: [x, 0.23, -0.02], kind: WOOD }), piece(box(0.09, 0.66, 0.07), "#4b3527", { at: [x, 0.72, -0.36], turn: [-0.16, 0, 0], kind: WOOD })]),
  ];
  for (const one of bench) one.rotateY(bt).translate(bx, by, bz);
  all.push(...bench);
  const seat = (s) => [bx + Math.cos(bt) * s, by, bz - Math.sin(bt) * s];
  const ida = await folk(group, { who: "ida" }, ...seat(-0.42), bt);
  const girl = await folk(group, { seed: 31, child: true, colors: { coat: "#17605a", accent: "#dc3b2a" } }, ...seat(0.38), bt);
  for (const one of [ida, girl]) one.pose("sit", 1, { seat: 0.5, seconds: 0.01 });
  girl.lookAt(ida);
  ida.lookAt(girl);
  // What she kept for her: a coin that does not melt
  const coin = new THREE.Mesh(piece(new THREE.CylinderGeometry(0.13, 0.13, 0.035, 28).rotateX(1.2), "#ffb12e", { kind: 3, glow: 0.55 }), clay());
  coin.layers.set(1);
  girl.hold(coin, "both");
  await pause(4);
  group.add(thing(all, { near: false }));

  const STONE = { x: -121.2, z: 28.4, r: 2.7 };
  return {
    name: "shore", group, crowd: [[-131, 8, 0.3], [-129.2, 12, 3.4], [-152, 3, 1], [-154, 5, 1.6]].map(([x, z, turn], i) => ({ x, y: i < 2 ? TOP + 0.04 : meadow.at(x, z), z, turn })),
    shots: [[-116.6, 5.7, 41.5, -133.6, 1.5, 15.5, 50], [-119.4, 7.2, 47.5, -128.6, 1.4, 21, 66]],
    drift: [-1.4, -0.7, -1.6],
    sun: { az: 1.5, el: 0.33 },
    focus: { x: -132, z: 5, y: 8, wide: 80, deep: 800 },
    mist: 0.25,
    spots: [
      { id: "say", at: (v) => v.copy(hook).setY(hook.y + 0.55), size: 1.1 },
      { id: "seabed", at: (v) => v.set(STONE.x, -1.2, STONE.z), size: 2.4 },
      { id: "hold", at: (v) => v.set(tx + 1, ty + 4.4, tz + 0.6), size: 2.6 },
    ],
    persons: [ida, girl],
    far: true,
    enter() {
      light.stoneAt.value.set(STONE.x, STONE.z, STONE.r, 1);
    },
    step(dt, time, k) {
      lantern.rotation.z = Math.sin(time * 1.1) * 0.05;
      lantern.userData.burn.value = 1.15 - 0.75 * k;
      afloat.forEach((one, i) => {
        one.position.y = -0.08 + Math.sin(time * 1.2 + i * 2) * 0.04;
        one.rotation.x = 0.07 + Math.sin(time * 0.9 + i) * 0.04;
        one.userData.burn.value = 1 - 0.75 * k;
      });
      hull.position.y = 0.1 + Math.sin(time * 1.3) * 0.045;
      hull.rotation.z = Math.sin(time * 0.9) * 0.04;
    },
    again: () => lantern.userData.again(),
  };
}
