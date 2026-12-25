// The beach: Amara sings, windows open for her in houses of cut paper (Silence Her), and the lighthouse from the sea keeps a copy (Written in Sand).
import { pause } from "../slowly.js";
import { heightAt, paint, randomOf, THREE } from "../../../shared/together/valley.js";
import { ball, box, CLOTH, lathe, lump, piece, plot, rod, SHINY, stick, thing } from "../kit.js";
import { folk, sheet } from "./common.js";

const TEAL = "vec3(.10, .95, .84)";
const isTall = innerWidth < innerHeight * 0.95;
/** Each stands for a computer that somebody runs. */
const HOUSES = [
  { x: isTall ? 317.2 : 315.6, z: isTall ? 79.6 : 74.6, turn: -0.9, wall: "#cdb6ea", roof: "#f0664a", trim: "#f6e6d2", size: 0.8 },
  { x: isTall ? 328.6 : 324.4, z: isTall ? 80.2 : 73.4, turn: -1.05, wall: "#f79a9a", roof: "#7c5aa8", trim: "#fbe7c4", size: 0.92 },
  { x: isTall ? 341 : 334.6, z: isTall ? 77.4 : 74.4, turn: -1.2, wall: "#f7c65a", roof: "#a5538f", trim: "#fff0dc", size: 0.95 },
];
/** A house cut out of paper, with two shutters before its one window. It looks along +z. */
function paperHouse({ x, z, turn, wall, roof, trim, size }) {
  const y = Math.max(0.6, heightAt(x, z)) - 0.1;
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.rotation.y = turn;
  group.scale.setScalar(size);
  group.add(thing([
    piece(box(5.2, 5.6, 4.6), wall, { at: [0, 1.8, 0] }),
    piece(new THREE.CylinderGeometry(3.05, 3.05, 5.2, 3, 1).rotateZ(Math.PI / 2).rotateX(Math.PI / 6), wall, { at: [0, 5.3, 0], size: [0.99, 0.72, 0.87] }),
    ...[-1, 1].map((s) => piece(box(5.9, 0.16, 3.9), roof, { at: [0, 6.06, s * 1.42], turn: [s * 0.79, 0, 0] })),
    piece(box(0.55, 1.6, 0.55), roof, { at: [1.5, 7.2, -0.7] }),
    piece(box(2.7, 0.14, 0.5), trim, { at: [-0.2, 1.72, 2.5] }),
    ...[-1.2, 1.2].map((s) => piece(box(0.14, 2.3, 0.16), trim, { at: [-0.2 + s, 2.85, 2.36] })),
    piece(box(2.6, 0.14, 0.16), trim, { at: [-0.2, 3.98, 2.36] }),
    piece(box(0.95, 2.1, 0.1), roof, { at: [1.95, 1.05, 2.32] }),
  ], { near: false }));
  const warm = { value: 0 };
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.2), paint({
    uniforms: { warm },
    head: "varying vec2 uv_; uniform float warm;",
    vertex: "void main(){ uv_ = uv; vec4 w = modelMatrix * vec4(position, 1.); at = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragment: "void main(){ vec2 p = uv_ - vec2(.5, .38); gl_FragColor = vec4(mix(vec3(.10, .035, .06) * (skyLow + skyUp), mix(vec3(1.5, .52, .16), vec3(2.6, 1.7, .72), exp(-dot(p, p) * 7.)), warm), 1.); }",
  }));
  pane.position.set(-0.2, 2.85, 2.34);
  group.add(pane);
  const shutters = [-1, 1].map((s) => {
    const hinge = new THREE.Group();
    hinge.position.set(-0.2 + s * 1.17, 2.85, 2.46);
    hinge.add(thing([piece(box(1.13, 2.1, 0.07), roof, { at: [-s * 0.575, 0, 0] }), ...[-0.7, -0.35, 0, 0.35, 0.7].map((h) => piece(box(0.8, 0.07, 0.03), trim, { at: [-s * 0.575, h, 0.05] }))], { near: false }));
    group.add(hinge);
    return { hinge, s };
  });
  const window_ = new THREE.Vector3(-0.2, 2.9, 2.8).multiplyScalar(size).applyAxisAngle(new THREE.Vector3(0, 1, 0), turn).add(group.position);
  return {
    group, window_, top: new THREE.Vector3(x, y + 7.6 * size, z),
    /** 0 shut and dark, 1 open and warm. */
    open(k) {
      warm.value = k;
      for (const { hinge, s } of shutters) hinge.rotation.y = s * 2.25 * k;
    },
  };
}
/** What she sings, as sheets that glow. */
function noteSheet() {
  const { texture } = sheet(128, 160, (pen, w, h) => {
    pen.fillStyle = "#fff6e0";
    pen.fillRect(0, 0, w, h);
    pen.fillStyle = "#7a2f58";
    pen.beginPath();
    pen.ellipse(52, 112, 20, 15, -0.35, 0, 7);
    pen.fill();
    pen.fillRect(66, 40, 7, 72);
    pen.beginPath();
    pen.moveTo(66, 40);
    pen.quadraticCurveTo(100, 58, 92, 90);
    pen.quadraticCurveTo(90, 66, 66, 62);
    pen.fill();
  });
  return texture;
}

export async function makeBeach(words) {
  const group = new THREE.Group();
  const ground = plot({ x: 319, z: 84, wide: 62, deep: 34, cell: 0.42, kind: "sand", up: 0.2 });
  await pause(4);
  group.add(ground.group);
  const all = [];
  // Jonas in the striped chair
  const [jx, jz, turn] = isTall ? [313.4, 88.2, 0.7] : [314.6, 90.6, 0.5];
  const jy = ground.at(jx, jz);
  const chair = [
    ...[-0.4, 0.4].flatMap((x) => [stick([x, 0, 0.62], [x, 1.5, -0.55], 0.035, "#9c7148"), stick([x, 0.58, 0.5], [x, 0, -0.55], 0.035, "#9c7148"), stick([x, 0.06, 0.6], [x, 0.06, -0.55], 0.03, "#9c7148")]),
    stick([-0.42, 1.48, -0.53], [0.42, 1.48, -0.53], 0.035, "#9c7148"),
    stick([-0.42, 0.55, 0.47], [0.42, 0.55, 0.47], 0.035, "#9c7148"),
  ];
  {
    const cloth = new THREE.PlaneGeometry(0.78, 1, 13, 12);
    const at = cloth.attributes.position;
    for (let i = 0; i < at.count; i++) {
      const t = at.getY(i) + 0.5;
      const sag = Math.sin(t * Math.PI) * 0.2;
      at.setXYZ(i, at.getX(i), 0.55 + t * 0.93 - sag * 0.75, 0.47 - t * 1.0 - sag * 0.35);
    }
    cloth.computeVertexNormals();
    chair.push(piece(cloth, ([x]) => (Math.floor((x + 0.39) / 0.11) % 2 ? "#f3ead6" : "#c8382b"), { kind: CLOTH }));
  }
  for (const one of chair) one.rotateY(turn).translate(jx, jy, jz);
  all.push(...chair);
  const jonas = await folk(group, { who: "jonas" }, jx + Math.sin(turn) * 0.06, jy, jz + Math.cos(turn) * 0.06, turn);
  jonas.pose("sit", 1, { seat: 0.5, seconds: 0.01 });
  // A thermos and a spare cup in the sand
  const [cx, cz] = [jx + 0.75, jz + 0.35];
  all.push(piece(lathe([[0.001, 0], [0.085, 0], [0.09, 0.02], [0.09, 0.27], [0.06, 0.32], [0.062, 0.39], [0.001, 0.4]]), "#2e6b6a", { at: [cx, ground.at(cx, cz), cz], kind: SHINY }));

  const random = randomOf(12);
  // Shells, a stick, a bottle: what the sea brings
  for (let i = 0; i < 42; i++) {
    const [x, z] = [303 + random() * 14, 81 + random() * 7];
    all.push(piece(lump(0.03 + random() ** 3 * 0.12, 0.35, i, 1, 0.55), ["#efe2cf", "#cdbfae", "#8f8579", "#d99a86"][i % 4], { at: [x, ground.at(x, z) + 0.01, z], turn: [0, random() * 6, 0] }));
  }
  all.push(stick([309.2, ground.at(309.2, 82.2) + 0.03, 82.2], [310.6, ground.at(310.6, 82.9) + 0.09, 82.9], 0.03, "#8b7355"));

  const amara = await folk(group, { who: "amara", detail: 1.4 }, isTall ? 306.6 : 308.6, ground.at(isTall ? 306.6 : 308.6, isTall ? 85.4 : 84.4), isTall ? 85.4 : 84.4, 1.9);
  amara.pose("sing", 1, { seconds: 0.01 });
  const homes = HOUSES.map(paperHouse);
  for (const one of homes) group.add(one.group);

  // The one from the sea: a saucer with a lighthouse in it
  const ufo = new THREE.Group();
  const T = 2.15;
  const saucer = [
    piece(lathe([[0.001, 0.03], [0.86, 0.02], [0.92, 0.05], [1.3, 0.13], [1.66, 0.27], [1.85, 0.41], [1.885, 0.46], [1.85, 0.505], [1.6, 0.6], [1.3, 0.69], [1.06, 0.745], [0.98, 0.76], [0.001, 0.76]], 64), "#0f8f8a", { size: T, kind: SHINY, glow: 0.12 }),
    piece(new THREE.TorusGeometry(1.875, 0.022, 8, 90).rotateX(Math.PI / 2).translate(0, 0.485, 0), "#ffc873", { size: T, glow: 0.9 }),
    ...Array.from({ length: 10 }, (_, i) => piece(ball(0.1, 2), "#ffe0a0", { size: T, at: [Math.sin((i / 10) * 6.283) * 1.63 * T, 0.265 * T, Math.cos((i / 10) * 6.283) * 1.63 * T], glow: 1.4 })),
    ...[0, 1, 2, 3].map((i) => piece(rod(0.04, 1.16), "#b48a3e", { size: T, at: [Math.sin(i * 1.5708 + 0.785) * 0.72 * T, 0.76 * T, Math.cos(i * 1.5708 + 0.785) * 0.72 * T], kind: SHINY })),
    piece(lathe([[0.001, 2.28], [0.4, 2.2], [0.74, 1.99], [0.8, 1.93], [0.74, 1.9], [0.001, 1.9]], 40), "#0b6d6c", { size: T, kind: SHINY }),
    piece(ball(0.2, 2), "#fff0c8", { size: T, at: [0, 1.36 * T, 0], glow: 5 }),
  ];
  // The crab came along for the view.
  const crab = [piece(lump(0.16, 0.1, 3, 2, 0.6), "#e8662f", { at: [1.35, 0.72, 0.5] }), ...[-1, 1].flatMap((s) => [piece(ball(0.055, 1), "#e8662f", { at: [1.42 + s * 0.14, 0.86, 0.66] }), piece(ball(0.024, 1), "#1a1010", { at: [1.4 + s * 0.05, 0.86, 0.64] }), ...[0, 1, 2].map((i) => stick([1.35 + s * 0.12, 0.72, 0.46 + i * 0.05], [1.35 + s * 0.27, 0.66, 0.4 + i * 0.11], 0.012, "#c9512a"))])];
  for (const one of crab) one.scale(T, T, T);
  const hull = thing([...saucer, ...crab], { near: false });
  const domeOf = lathe([[1.0, 0.75], [1.0, 1.0], [1.0, 1.3], [1.0, 1.62], ...Array.from({ length: 14 }, (_, i) => [Math.cos(((i + 1) / 14) * 1.5708), 1.62 + Math.sin(((i + 1) / 14) * 1.5708) * 0.95])], 48);
  const dome = new THREE.Mesh(domeOf.scale(T, T, T), paint({
    transparent: true, depthWrite: false,
    head: "varying vec3 up;",
    vertex: "void main(){ vec4 w = modelMatrix * vec4(position, 1.); at = w.xyz; up = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragment: `void main(){ vec3 n = normalize(up), to = normalize(cameraPosition - at); if (dot(n, to) < 0.) n = -n; float e = pow(1. - max(dot(n, to), 0.), 2.6); vec3 r = reflect(-to, n);
      vec3 c = air(r) * (.08 + .7 * e) + ${TEAL} * e * .35 + vec3(.9, .5, .16) * .10 + sunIs * sunny(at) * pow(max(dot(r, sunTo), 0.), 120.) * 2.; gl_FragColor = vec4(c, clamp(.16 + e * .7, 0., .9)); }`,
  }));
  dome.renderOrder = 4;
  ufo.add(hull, dome);
  // Its light: a cone in which the words still go round
  const HIGH = 10.5;
  const noteSkin = paint({
    transparent: true,
    uniforms: { sheet: { value: noteSheet() } },
    head: "varying vec2 uv_; uniform sampler2D sheet;",
    vertex: "void main(){ uv_ = uv; vec4 w = modelMatrix * vec4(position, 1.); at = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragment: "void main(){ vec3 k = texture2D(sheet, uv_).rgb; gl_FragColor = vec4(k * k * (skyUp + skyLow + vec3(1.25, .92, .55)), 1.); }",
  });
  const text = sheet(2048, 256, (pen, w, h) => {
    pen.fillStyle = "#fff";
    pen.font = "600 150px Fraunces, Georgia, serif";
    pen.textBaseline = "middle";
    const line = words.of("still");
    const wide = pen.measureText(line).width;
    for (let x = 40; x + wide < w; x += Math.max(wide + 180, w / Math.floor(w / (wide + 180)))) pen.fillText(line, x, h / 2);
  });
  text.texture.wrapS = THREE.RepeatWrapping;
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(1.0 * T, 3.7, HIGH, 56, 24, true).translate(0, -HIGH / 2, 0), paint({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { text: { value: text.texture }, strong: { value: 1 } },
    head: "varying vec2 uv_; varying vec3 up; uniform sampler2D text; uniform float strong;",
    vertex: "void main(){ uv_ = uv; vec4 w = modelMatrix * vec4(position, 1.); at = w.xyz; up = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragment: `void main(){ if (at.y < 0.) discard; vec3 n = normalize(up), to = normalize(cameraPosition - at); float face = abs(dot(n, to)); float edge = pow(1. - face, 1.6);
      float turn = uv_.x * 1. - time * .035; float y = (1. - uv_.y) * 3.6 + turn * 1. ; float row = fract(y); vec2 q = vec2(turn * 2. + floor(y) * .37, (row - .22) / .56); float ink = q.y > 0. && q.y < 1. ? texture2D(text, vec2(q.x, 1. - q.y)).r : 0.;
      float back = dot(n, to) < 0. ? .35 : 1.; float a = (.05 + .24 * edge + .06 * texture2D(noise, vec2(uv_.x * 3., uv_.y * 1.4 + time * .05)).r) * (.35 + .65 * uv_.y); gl_FragColor = vec4((${TEAL} * a + vec3(.72, 1., .94) * ink * .85 * back) * strong, 1.); }`,
  }));
  cone.renderOrder = 5;
  ufo.add(cone);
  ufo.position.set(isTall ? 330 : 331, HIGH + 0.2, isTall ? 91.4 : 95.5);
  group.add(ufo);
  await pause(4);
  group.add(thing(all, { near: false }));

  // Her song goes out, to three windows and home to the lighthouse.
  const mouth = new THREE.Vector3();
  const goals = [...homes.map(({ window_ }) => window_), new THREE.Vector3(ufo.position.x - 1.2, 4.6, ufo.position.z - 2)];
  const notes = Array.from({ length: 16 }, (_, i) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.78), noteSkin);
    mesh.visible = false;
    mesh.layers.set(1);
    group.add(mesh);
    return { mesh, to: goals[i % 4], late: i % 4 === 3 ? 2.1 + i * 0.09 : 0.1 + i * 0.13, seed: random() };
  });
  let sung = -1;

  return {
    name: "beach", group, far: true, ufo, crowd: [], homes, amara,
    shots: [[299.6, ground.at(299.6, 86) + 1.75, 86, 318, 5.3, 84.6, 52], [289.5, 4.6, 88.2, 322, 7.6, 84.4, 66], [299.6, ground.at(299.6, 86) + 1.75, 86, 318, 3.6, 84.6, 54]],
    drift: [0.5, 0.2, 0],
    sun: { az: 1.74, el: 0.2 },
    focus: { x: 318, z: 80, y: 8, wide: 60, deep: 800 },
    mist: 0.5, tone: 1.95,
    persons: [jonas, amara],
    lamp: (v) => v.copy(ufo.position).setY(ufo.position.y + 5.6),
    enter() {
      jonas.lookAt(amara);
      sung = -1;
      for (const one of homes) one.open(0);
      cone.material.uniforms.strong.value = 0.25;
    },
    /** She sings. The windows open when it comes in, and at last the lighthouse has it too. */
    sing: () => (sung = 0),
    step(dt, time) {
      ufo.position.y = HIGH + 0.2 + Math.sin(time * 1.1) * 0.14;
      ufo.rotation.set(Math.sin(time * 1.4) * 0.03, time * 0.06, Math.cos(time * 1.1) * 0.035);
      cone.rotation.y = -time * 0.06;
      if (sung >= 0) sung += dt;
      amara.head(mouth);
      mouth.y += 0.15;
      for (const { mesh, to, late, seed } of notes) {
        const k = sung < 0 ? 0 : (sung - late) / 2;
        mesh.visible = k > 0 && k < 1;
        if (!mesh.visible) continue;
        const e = k * k * (3 - 2 * k);
        mesh.position.lerpVectors(mouth, to, e);
        mesh.position.y += Math.sin(k * Math.PI) * (2.2 + seed * 2.2);
        mesh.position.z += Math.sin(k * 7 + seed * 6) * 0.35;
        mesh.rotation.set(Math.sin(time * 2 + seed * 9) * 0.25, -Math.PI / 2 + Math.sin(time * 1.6 + seed * 5) * 0.5, Math.sin(time * 2.3 + seed * 7) * 0.3);
        mesh.scale.setScalar(Math.min(1, k * 7, (1 - k) * 7));
      }
      homes.forEach((one, i) => one.open(sung < 0 ? 0 : Math.min(1, Math.max(0, sung - 1.75 - i * 0.12) / 0.6)));
      const kept = sung < 0 ? 0 : Math.min(1, Math.max(0, sung - 4.2) / 1.2);
      cone.material.uniforms.strong.value = 0.3 + 0.75 * kept;
    },
    again: text.again,
  };
}
