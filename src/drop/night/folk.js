// The people: one with a lantern in front, hundreds far away round the lake, each a small light with a place of its own.
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { AIR, FOOT, focal, isSmall, onlyDirect, scene, world } from "./stage.js";
import { angleAt, LAND, LIT, plant, rock, spot, wave } from "./land.js";
import { great } from "./lake.js";

export const HERE = new THREE.Vector3(-13, 6.6, 958); // where the one with the lantern stands

// Their rock: it stands out of the deep and the lake climbs up on it.
{
  const lid = new THREE.IcosahedronGeometry(1, isSmall ? 32 : 44);
  const { position } = lid.attributes;
  const v = new THREE.Vector3();
  const sees = new Float32Array(position.count);
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i);
    const up = Math.max(0, v.y);
    // Flat above, steep below, and broader the deeper it goes.
    const flat = Math.sign(v.y) * Math.abs(v.y) ** (v.y > 0 ? 2.2 : 0.8);
    let [x, y, z] = [v.x * 15, v.y > 0 ? flat * 3.4 : flat * 74, v.z * 10];
    const deep = Math.max(0, -y);
    const wide = 1 + deep * 0.018;
    x *= wide;
    z *= wide;
    const big = wave(x * 0.09 + 5, y * 0.035, z * 0.09);
    const mid = 1 - Math.abs(wave(x * 0.21, y * 0.07 + big, z * 0.21 + 9)) - 0.6;
    const small = 1 - Math.abs(wave(x * 0.62, y * 0.3, z * 0.62)) - 0.6;
    const out = big * 4.6 + mid * 3.4 + small * 0.9 + wave(x * 2, y * 2, z * 2) * 0.16;
    const l = Math.hypot(v.x, v.z) + 0.001;
    x += (v.x / l) * out * (1 - up * 0.9);
    z += (v.z / l) * out * (1 - up * 0.9);
    y += (up > 0 ? 1 : 0.3) * (mid * 0.9 + small * 0.55 + wave(x * 1.7, 4, z * 1.7) * 0.16);
    // It rises towards the lake, where the figure stands.
    if (v.y > -0.05) y += Math.max(0, 1 - Math.hypot(x, z + 2) / 9) * 0.5;
    position.setXYZ(i, x + HERE.x + 2, y + HERE.y - 3.55, z + HERE.z + 4);
    sees[i] = 0.75 + 0.35 * Math.max(-0.6, small + mid * 0.6);
  }
  lid.setAttribute("open", new THREE.BufferAttribute(sees, 1));
  lid.setAttribute("moonlight", new THREE.BufferAttribute(sees.map(() => 0.9), 1));
  lid.computeVertexNormals();
  // The same stone, seen from near.
  const block = new THREE.Mesh(lid, rock((code) => `#define SCALE .11\n${code}`.replace("void main(){", "void main(){ if (at.y < level - 1.5) discard;").replace("bare * .9", "bare * .25").replace("stone = mix(stone, vec3(.62,.68,.78), snow);", "").replace("vec3 p = at * vec3(1., .38, 1.);", "vec3 p = at * vec3(1., .5, 1.) * 9.;").replace("three(at, w, .14)", "three(at, w, 1.1)").replaceAll("texture2D(noise, vec2(at.x * .002, at.y * .035))", "texture2D(noise, vec2(at.x * .012, at.y * .09))")));
  block.renderOrder = -2; // the nearest of all: what it hides needs no light
  onlyDirect.push(block); // it stands in front of its own mirror picture
  block.frustumCulled = false;
  scene.add(block);
}

// The one who watches: a long coat, a hat, a hand that holds up a lantern.
export const watcher = { raise: { value: 0 } };
/** Somebody else who stands somewhere, seen from behind. */
export let person;
/** Another light that is the nearest one for a while, and how strong it is. */
export const nearest = { at: undefined, strong: 0 };
let lantern;
{
  const tube = (rings, sides = 40) => {
    // rings: [y, half width, half depth, x, z]
    const out = [];
    const point = (i, k) => {
      const [y, w, d, x = 0, z = 0] = rings[i];
      const a = (k / sides) * Math.PI * 2;
      const fold = y < 1.0 ? 1 + 0.09 * Math.sin(a * 5 + 1) * (1.1 - y) : 1;
      return [x + Math.sin(a) * w * fold, y, z + Math.cos(a) * d * fold];
    };
    for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < sides; k++) out.push(...point(i, k), ...point(i + 1, k), ...point(i, k + 1), ...point(i, k + 1), ...point(i + 1, k), ...point(i + 1, k + 1));
    return out;
  };
  const coat = tube([[0.16, 0.36, 0.33], [0.3, 0.34, 0.3], [0.7, 0.255, 0.21], [1.02, 0.2, 0.15], [1.28, 0.235, 0.15], [1.42, 0.215, 0.13], [1.5, 0.1, 0.09], [1.53, 0.06, 0.06]]);
  const legs = [-0.09, 0.09].flatMap((x) => tube([[0, 0.055, 0.1, x], [0.08, 0.05, 0.06, x], [0.3, 0.06, 0.07, x]], 8));
  const head = tube([[1.5, 0.05, 0.06], [1.56, 0.082, 0.09], [1.63, 0.1, 0.11], [1.7, 0.098, 0.112], [1.735, 0.09, 0.1]], 12);
  const hat = tube([[1.7, 0.2, 0.21], [1.715, 0.205, 0.215], [1.73, 0.105, 0.115], [1.84, 0.09, 0.1], [1.865, 0.06, 0.07], [1.868, 0.0, 0.0]], 16);
  // A sleeve lies across, so its rings are turned: built by hand along x.
  const sleeve = [];
  for (let i = 0; i < 5; i++) {
    for (let k = 0; k < 8; k++) {
      const p = (j, m) => {
        const t = j / 5;
        const a = (m / 8) * Math.PI * 2;
        const r = 0.075 - 0.032 * t;
        return [0.18 + 0.44 * t, 1.34 + Math.sin(a) * r - 0.05 * Math.sin(t * 3) + 0.03 * t, -0.18 * t + Math.cos(a) * r];
      };
      sleeve.push(...p(i, k), ...p(i + 1, k), ...p(i, k + 1), ...p(i, k + 1), ...p(i + 1, k), ...p(i + 1, k + 1));
    }
  }
  let body = new THREE.BufferGeometry();
  body.setAttribute("position", new THREE.BufferAttribute(new Float32Array([...coat, ...legs, ...head, ...hat, ...sleeve]), 3));
  body = mergeVertices(body, 0.0005);
  body.computeVertexNormals();
  const withoutArm = body.clone();
  withoutArm.setDrawRange(0, body.index.count - sleeve.length / 3);
  person = (here, { turn = 0, scale = 1, hasArm = true, raise = { value: 0 } } = {}) => {
  const uniforms = { ...world, raise, here: { value: here }, turn: { value: turn }, tall: { value: scale } };
  const figure = new THREE.Mesh(hasArm ? body : withoutArm, new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms,
    vertexShader: `uniform vec3 here; uniform float time, roar, raise, turn, tall; varying vec3 at, n;
void main(){ vec3 p = position; float low = clamp((1.05 - p.y) / 1.05, 0., 1.); float wind = .25 + .75 * sqrt(roar);
  // The wind of the fall comes from the front and pulls at the coat.
  p.z += low * low * (.34 * wind + .10 * wind * sin(time * 6. + p.x * 6. + p.y * 4.)) * step(.12, p.y); p.x += low * .05 * wind * sin(time * 4.3 + p.z * 8.);
  if (p.x > .19 && p.y > 1.2 && p.y < 1.5) p.y += raise * (p.x - .19) * .9;
  p.xz *= 1.12; p.y *= 1.05; mat2 t = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)); p.xz = t * p.xz; n = normal; n.xz = t * n.xz; at = p * 1.04 * tall + here; gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragmentShader: `varying vec3 at, n; ${AIR}${LIT}
void main(){ vec3 m = normalize(n); if (dot(m, eye - at) < 0.) m = -m; float rim = pow(1. - max(dot(m, normalize(eye - at)), 0.), 3.);
  vec3 c = vec3(.034,.030,.034) * lightOn(at, m, .8) + SILVER * .11 * rim * max(m.y * .5 + .6, 0.) * lightHere(at); gl_FragColor = vec4(c, 1.); }`,
  }));
  figure.frustumCulled = false;
  return figure;
  };
  scene.add(person(HERE, { raise: watcher.raise }));

  // The lantern itself: a small house of glass, and its shine.
  const box = new THREE.CylinderGeometry(0.075, 0.09, 0.2, 6);
  const light = (lantern = new THREE.Mesh(box, new THREE.ShaderMaterial({ uniforms: { ...world }, vertexShader: "uniform vec4 lamp; varying float y; void main(){ y = position.y; gl_Position = projectionMatrix * viewMatrix * vec4(position + lamp.xyz, 1.); }", fragmentShader: "uniform vec4 lamp; varying float y; void main(){ gl_FragColor = vec4(vec3(1.,.70,.32) * lamp.w * (abs(y) > .082 ? .05 : 3.4), 1.); }" })));
  light.frustumCulled = false;
  scene.add(light);
}
export function moveWatcher(time) {
  const { roar, lamp } = world;
  lantern.visible = !nearest.at;
  if (nearest.at) return void lamp.value.set(nearest.at.x, nearest.at.y, nearest.at.z, nearest.strong * (1 + 0.04 * Math.sin(time * 7) * Math.sin(time * 3.1)));
  const wind = Math.sqrt(roar.value);
  const up = watcher.raise.value;
  lamp.value.set(HERE.x + 0.74 + Math.sin(time * 1.7) * 0.03 * (0.4 + wind), HERE.y + 1.26 + up * 0.44, HERE.z - 0.18 + 0.05 * wind + Math.sin(time * 2.3) * 0.03 * (0.3 + wind), 1.15 + 0.14 * Math.sin(time * 9) * Math.sin(time * 5.3) * (0.4 + wind));
}

// A few firs near the eye, dark against the lake.
plant([[-62, 940, 27], [-71, 961, 34], [-54, 975, 21], [58, 962, 30], [67, 945, 25], [79, 972, 37], [-86, 930, 30], [92, 931, 26]].map(([x, z, high]) => ({ x, z, y: 1, high, broad: 1.15 })), 11, 9);

// Everybody else.
export const crowd = { places: [], raise: { value: 0 }, wake: { value: 0 }, rings: { value: great.at } };
export const PEOPLE = isSmall ? 420 : 640;
{
  let seed = 41;
  const random = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
  const places = [];
  const looks = [];
  const { COLUMNS, UNDER } = LAND;
  while (looks.length < PEOPLE * 4) {
    const i = Math.floor(random() * COLUMNS);
    const a = angleAt((i / COLUMNS) * 2 - 1);
    if (Math.abs(a - Math.PI) < 0.33 || random() > 0.45 + 0.55 * wave(Math.sin(a) * 5, 3, Math.cos(a) * 5) + (Math.abs(a - Math.PI) > 1.8 ? 0.4 : 0)) continue;
    const { at } = spot(i, UNDER + (random() < 0.7 ? 1 : 2));
    places.push(at.x, Math.max(1.8, at.y + 1.6), at.z);
    looks.push(random(), 0.5 + random() * 0.9, 0, 0);
  }
  // Two villages with windows that are always lit.
  for (const [angle, rows, many] of [[1.18, 8, 46], [5.05, 9, 38]]) {
    for (let k = 0; k < many; k++) {
      const a = angle + (random() - 0.5) * 0.2;
      let best = 0;
      for (let i = 0; i < COLUMNS; i++) if (Math.abs(angleAt((i / COLUMNS) * 2 - 1) - a) < Math.abs(angleAt((best / COLUMNS) * 2 - 1) - a)) best = i;
      const { at } = spot(best, UNDER + 2 + Math.floor(random() * rows));
      places.push(at.x + (random() - 0.5) * 20, at.y + 3, at.z + (random() - 0.5) * 20);
      looks.push(random(), 0.35 + random() * 0.4, 1, 0);
    }
  }
  crowd.places = places;
  const shape = new THREE.BufferGeometry();
  shape.setAttribute("position", new THREE.BufferAttribute(new Float32Array(places), 3));
  shape.setAttribute("look", new THREE.BufferAttribute(new Float32Array(looks), 4));
  const lights = new THREE.Points(shape, new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { ...world, raise: crowd.raise, wake: crowd.wake, rings: crowd.rings, focal },
    vertexShader: `attribute vec4 look; varying vec3 c; uniform float raise, wake, focal; uniform vec4 rings; ${AIR}
void main(){ vec3 at = position; float d = length(at.xz - vec2(0., ${FOOT}.)), order = d / 2300.;
  float up = smoothstep(order * .72 + look.x * .12, order * .72 + look.x * .12 + .16, raise);
  float here = smoothstep(d - 8., d + 14., rings.z) * wake, hit = exp(-pow((d - rings.z + 26.) / 44., 2.)) * wake;
  float on = look.z > .5 ? .75 : max(up, here); at.y += up * 2.2 + hit * 5. * sin((d - rings.z) * .09);
  float far = length(at - eye); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.);
  float flicker = .86 + .14 * sin(time * (5. + look.x * 7.) + look.x * 90.);
  gl_PointSize = clamp((9. + 7. * look.y) * focal / far, focal / 95., focal / 22.) * step(.004, on);
  c = throughAir(GOLD * look.y * flicker * on * (1.5 + 3.4 * hit), at); if (at.y < level) c *= 0.; }`,
    fragmentShader: "varying vec3 c; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(c * (exp(-r * r * 26.) * 2.6 + .16 * exp(-r * r * 4.5) * (1. - r)), 1.); }",
  }));
  lights.frustumCulled = false;
  lights.renderOrder = 7;
  scene.add(lights);
}
