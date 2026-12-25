// The beach: a heap of sand in which one grain is yours (Take a Number), Jonas with his tea, and the one who saved his words (Written in Sand).
import { pause } from "../slowly.js";
import { paint, randomOf, THREE } from "../../../shared/together/valley.js";
import { ball, CLOTH, lathe, lump, piece, plot, rod, SHINY, stick, thing } from "../kit.js";
import { folk, sheet } from "./common.js";

const TEAL = "vec3(.10, .95, .84)";
export async function makeBeach(words) {
  const group = new THREE.Group();
  const ground = plot({ x: 319, z: 84, wide: 62, deep: 34, cell: 0.42, kind: "sand", up: 0.2 });
  await pause(4);
  group.add(ground.group);
  const all = [];
  // Jonas in the striped chair
  const [jx, jz, turn] = [311.4, 85.6, 0.28];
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

  // The heap: thousands of grains, each a little stone, and one of them shines
  const random = randomOf(12);
  const isTall = innerWidth < innerHeight * 0.95;
  const [gx, gz] = isTall ? [305.4, 85.8] : [305.3, 84.5];
  const gy = ground.at(gx, gz) + 0.62;
  // On a flat stone, as if it lay ready
  all.push(piece(lump(0.95, 0.2, 11, 4, 0.5), "#8b8177", { at: [gx, gy - 0.45, gz], size: [1.1, 1, 0.9] }));
  all.push(piece(new THREE.CylinderGeometry(0.86, 0.92, 0.06, 26), "#958a7e", { at: [gx, gy - 0.02, gz] }));
  const grain = new THREE.IcosahedronGeometry(1, 0);
  const grains = new THREE.InstancedMesh(grain, paint({
    head: "varying vec3 up; varying vec3 tone;",
    vertex: "void main(){ vec4 q = instanceMatrix * vec4(position, 1.); at = q.xyz; up = mat3(instanceMatrix) * normal; float h = fract(instanceMatrix[3].x * 71.3 + instanceMatrix[3].z * 37.1); tone = h < .5 ? mix(vec3(.66, .54, .37), vec3(.80, .72, .58), h * 2.) : h < .8 ? vec3(.62, .60, .56) : h < .92 ? vec3(.55, .34, .16) : vec3(.88, .85, .80); gl_Position = projectionMatrix * viewMatrix * q; }",
    fragment: `void main(){ vec3 n = normalize(cross(dFdx(at), dFdy(at))); vec3 to = normalize(cameraPosition - at); if (dot(n, to) < 0.) n = -n; float shade = sunny(at); vec3 c = tone * lit(at, n, .85); vec3 r = reflect(-to, n); c += (sunIs * shade * pow(max(dot(r, sunTo), 0.), 26.) * 1.4 + air(r) * .10); c += tone * sunIs * shade * pow(max(dot(-to, sunTo), 0.), 3.) * .35;
      gl_FragColor = vec4(c, 1.); }`,
  }), 5200);
  const m = new THREE.Object3D();
  for (let i = 0; i < 5200; i++) {
    const [a, r] = [random() * 6.283, 0.62 * random() ** 0.62];
    const [x, z] = [gx + Math.cos(a) * r, gz + Math.sin(a) * r];
    const high = 0.34 * (1 - (r / 0.62) ** 1.15);
    m.position.set(x, gy + Math.max(0, high) * (0.72 + 0.28 * random()) + 0.004, z);
    m.rotation.set(random() * 6, random() * 6, 0);
    m.scale.setScalar((0.0085 + random() * 0.0085) * (r > 0.5 ? 0.8 : 1));
    m.updateMatrix();
    grains.setMatrixAt(i, m.matrix);
  }
  grains.layers.set(1);
  grains.frustumCulled = false;
  group.add(grains);
  const own = new THREE.Vector3(gx + 0.02, gy + 0.36, gz + 0.03);
  all.push(piece(ball(0.024, 1), "#ffe2a0", { at: own.toArray(), glow: 7 }));
  // Shells, a stick, a bottle: what the sea brings
  for (let i = 0; i < 42; i++) {
    const [x, z] = [303 + random() * 14, 81 + random() * 7];
    all.push(piece(lump(0.03 + random() ** 3 * 0.12, 0.35, i, 1, 0.55), ["#efe2cf", "#cdbfae", "#8f8579", "#d99a86"][i % 4], { at: [x, ground.at(x, z) + 0.01, z], turn: [0, random() * 6, 0] }));
  }
  all.push(stick([309.2, ground.at(309.2, 82.2) + 0.03, 82.2], [310.6, ground.at(310.6, 82.9) + 0.09, 82.9], 0.03, "#8b7355"));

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
  ufo.position.set(329, HIGH + 0.2, 101);
  group.add(ufo);
  await pause(4);
  group.add(thing(all, { near: false }));

  return {
    name: "beach", group, far: true, ufo, crowd: [],
    shots: [[302.5, gy + 0.92, 84.4, 317.5, gy + 2.5, 89.2, 52], [301.8, gy + 1.15, 85.0, 314.2, gy + 2.5, 88.9, 68]],
    drift: [0.5, 0.35, -0.2],
    sun: { az: 1.74, el: 0.17 },
    focus: { x: 318, z: 80, y: 8, wide: 80, deep: 800 },
    mist: 0.5,
    spots: [
      { id: "number", at: (v) => v.copy(own), size: 0.3 },
      { id: "sand", at: (v) => v.copy(ufo.position).setY(ufo.position.y - 3.4), size: 3 },
    ],
    persons: [jonas],
    enter() {
      jonas.lookAt(ufo);
    },
    grain: own,
    step(dt, time, k) {
      ufo.position.y = HIGH + 0.2 + Math.sin(time * 1.1) * 0.14;
      ufo.rotation.set(Math.sin(time * 1.4) * 0.03, time * 0.06, Math.cos(time * 1.1) * 0.035);
      cone.rotation.y = -time * 0.06;
      cone.material.uniforms.strong.value = 0.9 - 0.42 * k;
    },
    again: text.again,
  };
}
