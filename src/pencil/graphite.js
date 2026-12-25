// What a pencil leaves on paper. Every stroke is thousands of soft touches; the paper decides in its shader which of its hills take them.
import * as THREE from "three";
import { archAt, BAY, deckAt, HALF } from "../gravity/bridge/model.js";
import { page } from "./paper.js";
import { isSmall, renderer } from "./stage.js";

const SIZE = isSmall ? 1536 : 2560;
const MOST = 3000;
const sheet = new THREE.WebGLRenderTarget(SIZE, SIZE, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
sheet.texture.anisotropy = 4;
page.map.value = sheet.texture;
const at = new THREE.BufferAttribute(new Float32Array(MOST * 3), 3).setUsage(THREE.DynamicDrawUsage);
const how = new THREE.BufferAttribute(new Float32Array(MOST * 2), 2).setUsage(THREE.DynamicDrawUsage);
const geometry = new THREE.BufferGeometry().setAttribute("position", at).setAttribute("how", how);
const touches = new THREE.Points(geometry, new THREE.ShaderMaterial({
  transparent: true,
  depthTest: false,
  depthWrite: false,
  vertexShader: "attribute vec2 how; varying float dark_; void main(){ dark_ = how.y; gl_Position = vec4(position.xy, 0., 1.); gl_PointSize = how.x; }",
  fragmentShader: "varying float dark_; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(1., 1., 1., dark_ * smoothstep(1., .35, d)); }",
}));
touches.frustumCulled = false;
const room = new THREE.Scene().add(touches);
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
let count = 0;

/** Rubs graphite from one point to another, in units of the paper. press from 0 to 1, wide in units. */
export function rub(ax, az, bx, bz, press = 0.7, wide = 0.1) {
  wide *= 1.25;
  const long = Math.hypot(bx - ax, bz - az);
  const steps = Math.max(1, Math.ceil(long / (wide * 0.22)));
  for (let i = 0; i < steps; i++) {
    if (count === MOST) settle();
    const t = (i + 1) / steps;
    const slip = wide * 0.16;
    const [x, z] = [ax + (bx - ax) * t + (Math.random() - 0.5) * slip, az + (bz - az) * t + (Math.random() - 0.5) * slip];
    at.setXYZ(count, (x - page.at.value.x) / page.half, -(z - page.at.value.y) / page.half, 0);
    how.setXY(count, ((wide * (0.8 + Math.random() * 0.4)) / (page.half * 2)) * SIZE * 1.35, press * (0.2 + Math.random() * 0.2));
    count++;
  }
}
/** Brings what was rubbed since the last picture onto the sheet. */
export function settle() {
  if (count === 0) return;
  at.needsUpdate = how.needsUpdate = true;
  geometry.setDrawRange(0, count);
  renderer.setRenderTarget(sheet);
  renderer.render(room, flat);
  renderer.setRenderTarget(null);
  count = 0;
}
export function clean() {
  renderer.setRenderTarget(sheet);
  renderer.setClearColor(0x000000, 1);
  renderer.clear();
  renderer.setRenderTarget(null);
}

let seed = 5;
const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5;
/** A line as a hand draws it: a little bent, a little shaky, pressed in the middle. */
const line = (ax, az, bx, bz, { press = 0.62, wide = 0.085, sag = 0, shake = 0.035, over = 0.12 } = {}) => {
  const long = Math.hypot(bx - ax, bz - az);
  const [ux, uz] = [(bx - ax) / (long || 1), (bz - az) / (long || 1)];
  const steps = Math.max(5, Math.round(long / 0.35));
  const bend = chance() * 0.05 * long * 0.35;
  return { press, wide, points: Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const s = -over + (long + over * 2) * t;
    const off = Math.sin(t * Math.PI) * (bend + sag) + chance() * shake;
    return [ax + ux * s - uz * off * (sag ? 0 : 1), az + uz * s + (sag ? off : ux * off)];
  }) };
};
const path = (points, { press = 0.6, wide = 0.085 } = {}) => ({ press, wide, points });
/** The footbridge that Nora Lind has been drawing for eleven years. Its lines come from the one model of it, which the next film begins with and builds. */
export function sketch() {
  const all = [];
  const END = 8.4; // half the bridge, on this paper
  const s = END / HALF;
  const down = (y) => (deckAt(HALF) - y) * s; // metres up become paper towards the hand; the ground lies at 0
  const curve = (f, from, to, options) => path(Array.from({ length: 61 }, (_, i) => { const x = from + ((to - from) * i) / 60; return [x * s, down(f(x)) + chance() * 0.022]; }), options);
  // The two edges of the gorge.
  const edge = (side) => path([[12.2, -0.35], [10.7, -0.1], [9.3, -0.16], [8.5, 0], [8.36, 0.55], [8.6, 1.2], [8.36, 1.75], [8.5, 2.2], [8.1, 3], [8.25, 4.1], [7.5, 5], [7.62, 5.8], [7.1, 6.5]].flatMap(([x, z], i, list) => { const [nx, nz] = list[i + 1] ?? [x, z]; return [0, 1, 2, 3].map((k) => [side * (x + ((nx - x) * k) / 4 + chance() * 0.2), z + ((nz - z) * k) / 4 + chance() * 0.16]); }), { press: 0.8, wide: 0.11 });
  all.push(edge(-1), edge(1));
  // The long flat arch in one breath and back again, then the deck and the rail over it.
  all.push(curve((x) => archAt(x) + 0.4, -HALF, HALF, { press: 0.85, wide: 0.1 }), curve((x) => archAt(x) - 0.45, HALF, -HALF, { press: 0.8, wide: 0.095 }));
  all.push(curve(deckAt, -HALF - 1.4, HALF + 1.4, { press: 0.85, wide: 0.1 }), curve((x) => deckAt(x) + 1.25, HALF, -HALF, { press: 0.8, wide: 0.075 }));
  all.push({ ...edge(-1), press: 0.45 }, { ...edge(1), press: 0.45 }, curve((x) => deckAt(x) - 0.4, -HALF, HALF, { press: 0.6, wide: 0.07 }));
  // What stands on the arch and carries the deck, every third post, the longest at the rock.
  for (let i = -30; i <= 30; i += 3) {
    const x = i * BAY;
    if (Math.abs(x) > 9) for (const k of [-0.28, 0.28]) all.push(line(x * s + k * s, down(archAt(x) + 0.4), x * s + k * s, down(deckAt(x) - 0.3), { press: 0.72, wide: 0.06, over: 0.03, shake: 0.014 }));
  }
  // Every second post of the rail.
  for (let i = -30; i <= 30; i += 2) { const x = i * BAY; all.push(line(x * s, down(deckAt(x)), x * s + 0.015, down(deckAt(x) + 1.2), { press: 0.95, wide: 0.055, over: 0.015, shake: 0.006 })); }
  // Shade on the rock, laid with the side of the lead.
  for (const side of [-1, 1]) for (let i = 0; i < 26; i++) { const z = 0.75 + i * 0.22; const x = side * (8.75 - i * 0.035 + chance() * 0.3); all.push(line(x, z, x + side * (1.1 + chance() * 1.4), z - 0.75, { press: 0.34, wide: 0.3, over: 0.1 })); }
  // Water, far down, and somebody who has begun to walk across with a light.
  for (const [x, z, w] of [[-2.6, 5.3, 3], [0.6, 5.55, 2.6], [-0.9, 5.8, 1.8]]) all.push(line(x, z, x + w, z + chance() * 0.1, { press: 0.45, wide: 0.07 }));
  const [px, pz] = [-1.7, down(deckAt(-1.7 / s))];
  const small = (points, options) => path(points.map(([x, z]) => [px + x * 0.6, pz + z * 0.6]), options);
  all.push(small([[0, -0.42], [-0.15, 0]], { press: 1, wide: 0.065 }), small([[0, -0.42], [0.17, 0]], { press: 1, wide: 0.065 }), small([[0, -0.45], [0.01, -0.7], [0, -0.95]], { press: 1, wide: 0.13 }), small([[0.02, -0.86], [0.26, -0.74], [0.44, -0.86]], { press: 1, wide: 0.05 }), small([[0, -1.13], [0.06, -1.18], [0, -1.22], [-0.05, -1.16]], { press: 1, wide: 0.1 }), small([[0.44, -0.84], [0.44, -0.6]], { press: 0.9, wide: 0.05 }), small([[0.37, -0.6], [0.51, -0.6], [0.51, -0.42], [0.37, -0.42], [0.37, -0.6]], { press: 0.9, wide: 0.045 }));
  // How long it has to be: 92 m from rock to rock.
  const low = 7.3;
  all.push(line(-END, low, END, low, { press: 0.62, wide: 0.06 }));
  for (const side of [-1, 1]) all.push(line(side * END - 0.14, low + 0.2, side * END + 0.14, low - 0.2, { press: 0.7, wide: 0.06, over: 0 }));
  const sign = (x, points) => all.push(path(points.map(([a, b]) => [x + a * 0.5, low - 0.22 - b * 0.62]), { press: 0.85, wide: 0.07 }));
  sign(-0.85, [[0.72, 0.72], [0.5, 0.45], [0.15, 0.5], [0.05, 0.78], [0.3, 1], [0.65, 0.92], [0.72, 0.7], [0.62, 0.3], [0.4, 0]]);
  sign(-0.35, [[0.05, 0.8], [0.25, 1], [0.6, 0.95], [0.66, 0.7], [0.4, 0.35], [0.03, 0.02], [0.72, 0]]);
  sign(0.35, [[0, 0], [0.08, 1], [0.46, 0.34], [0.86, 1], [0.94, 0]]);
  return all;
}
