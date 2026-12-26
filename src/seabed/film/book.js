// A book that lies open: two covers, two blocks of paper, and one leaf that turns. The bank has a large one, everybody in the village a small one.
// A page is one wide and 1.3 high, the spine stands at zero, and z looks to whoever reads.
import * as THREE from "three";
import { join } from "./nets.js";
import { matter, renderer } from "./stage.js";

export const HIGH = 1.3;
const REST = 0.05; // where two closed halves meet
const [COVER, EDGE, PAGE, LEAF, SPINE] = [0, 1, 2, 3, 4];
/** How the paper swells beside the spine. */
export const swell = (u) => 0.17 * (1 - Math.exp(-u * 8)) * (1 - 0.72 * u);

/** A sheet of points: at(s, t) gives a place, tone(s, t) what the picture knows about it. */
function sheet(nx, ny, at, tone, isTurned) {
  const [p, c, f] = [[], [], []];
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) {
    p.push(...at(i / nx, j / ny));
    c.push(...tone(i / nx, j / ny));
    if (i === nx || j === ny) continue;
    const k = i * (ny + 1) + j;
    f.push(...(isTurned ? [k, k + 1, k + ny + 2, k, k + ny + 2, k + ny + 1] : [k, k + ny + 2, k + 1, k, k + ny + 1, k + ny + 2]));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(p), 3));
  g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(c), 3));
  g.setIndex(f);
  g.computeVertexNormals();
  return g;
}
function bookGeometry(fine) {
  const n = fine ? 28 : 9;
  const parts = [];
  const y = (t) => (t - 0.5) * HIGH;
  const paint = (kind) => (u, v) => [u, v, kind / 10];
  for (const side of [-1, 1]) {
    parts.push({ geometry: sheet(n, fine ? 6 : 2, (u, t) => [side * u, y(t), swell(u)], (u, t) => [side > 0 ? u : 1 - u, t, PAGE / 10], side < 0) });
    const low = -0.1;
    parts.push({ geometry: sheet(1, 1, (s, t) => [side, y(t), low + s * (swell(1) - low)], paint(EDGE), side > 0) });
    for (const end of [0, 1]) parts.push({ geometry: sheet(n, 1, (u, s) => [side * u, y(end), low + s * (swell(u) - low)], (u, s) => [s, u, EDGE / 10], side > 0 === end > 0) });
    const board = new THREE.BoxGeometry(1.03, HIGH + 0.09, 0.035, fine ? 2 : 1, 1, 1);
    board.translate(side * 0.555, 0, -0.12);
    const [at, tone] = [board.getAttribute("position"), []];
    for (let i = 0; i < at.count; i++) tone.push(Math.abs(at.getX(i)) / 1.07, at.getY(i) / (HIGH + 0.09) + 0.5, COVER / 10);
    board.setAttribute("color", new THREE.BufferAttribute(new Float32Array(tone), 3));
    parts.push({ geometry: board });
  }
  parts.push({ geometry: sheet(fine ? 12 : 4, 1, (s, t) => [(s * 2 - 1) * 0.06, (t - 0.5) * (HIGH + 0.09), -0.128], paint(SPINE), true) });
  parts.push({ geometry: sheet(n, fine ? 6 : 2, (u, t) => [u, y(t), swell(u)], paint(LEAF)) });
  return join(parts);
}

/** Pages painted on one large picture, `cells` in rows of `columns`. paint(context, i, w, h) draws page number i. */
export function createPages({ cells, columns, w, h, paint }) {
  const rows = Math.ceil(cells / columns);
  const canvas = Object.assign(document.createElement("canvas"), { width: w * columns, height: h * rows });
  const context = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  return {
    texture,
    grid: new THREE.Vector2(columns, rows),
    draw() {
      for (let i = 0; i < cells; i++) {
        context.save();
        context.translate((i % columns) * w, Math.floor(i / columns) * h);
        context.beginPath();
        context.rect(0, 0, w, h);
        context.clip();
        paint(context, i, w, h);
        context.restore();
      }
      texture.needsUpdate = true;
    },
  };
}
/** Bare paper, warm, a little darker towards the spine. The same page is always the same paper. */
export function paper(c, w, h, isLeft, tone = "#f4ead2") {
  c.fillStyle = tone;
  c.fillRect(0, 0, w, h);
  let seed = 7;
  const dice = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 260; i++) {
    c.fillStyle = `rgb(120 90 40 / ${0.02 + 0.035 * dice()})`;
    c.fillRect(dice() * w, dice() * h, 1 + dice() * w * 0.03, 1 + dice() * 1.5);
  }
  const dark = c.createLinearGradient(isLeft ? w : 0, 0, isLeft ? w * 0.72 : w * 0.28, 0);
  dark.addColorStop(0, "rgb(96 62 26 / .42)");
  dark.addColorStop(0.35, "rgb(96 62 26 / .12)");
  dark.addColorStop(1, "rgb(96 62 26 / 0)");
  c.fillStyle = dark;
  c.fillRect(0, 0, w, h);
}

/** So many books. `leather` is the colour of the cover. set() gives each its place and what stands in it. */
export function createBooks(count, pages, { fine = false, leather = "vec3(.34, .13, .06)", ornament = "vec3(0.)", glowing = 1 } = {}) {
  const geometry = bookGeometry(fine);
  const attribute = (name, value) => {
    const one = new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: count }, () => value).flat()), 4);
    geometry.setAttribute(name, one);
    return one;
  };
  const own = { cells: attribute("cells", [0, 1, 1, 0]), mood: attribute("mood", [0, 0, 1, 0]) };
  const uniforms = { pages: { value: pages.texture }, grid: { value: pages.grid }, written: { value: 2 } };
  const mesh = new THREE.InstancedMesh(geometry, matter({
    side: THREE.DoubleSide,
    uniforms,
    head: `
attribute vec4 cells, mood;
uniform sampler2D pages; uniform vec2 grid; uniform float written;
varying_ vec4 cells_, mood_;`,
    vertex: `// cells: left page, right page before, right page now, how far the leaf has turned. mood: glow, how grey, how far open, how far the news has been struck out
cells_ = cells; mood_ = mood; float kind = floor(color.b * 10. + .5), open = mood.z;
if (kind < 3.5) p.z = mix(p.z > -.005 ? ${REST.toFixed(3)} : p.z, p.z, open);
if (kind > 2.5 && kind < 3.5) {
  float a0 = cells.w * 3.14159, u = p.x, a = a0 - sin(a0) * .85 * (u - .15), a1 = a0 - sin(a0) * .4 * (u - .15), s = p.z * mix(1., abs(cos(a0)), .9) + .006;
  p.x = u * cos(a1); p.z = u * sin(a1) + s; n = normalize(vec3(-sin(a) + n.x * cos(a), 0., cos(a) + abs(n.x) * sin(a) * .2));
} else if (kind > 3.5) {
  float s = p.x / .06, r = .178, t = -s * 1.5708; vec3 shut = vec3(-r * .45 * cos(t), p.y, ${REST.toFixed(3)} + r * sin(t));
  p = mix(shut, p, smoothstep(.0, 1., open)); n = normalize(mix(vec3(-cos(t), 0., sin(t)), vec3(0., 0., -1.), open));
} else if (p.x < 0.) { // the left half turns around the spine
  float t = (1. - open) * 3.14159; float c0 = cos(t), s0 = sin(t); vec2 q = vec2(p.x, p.z - ${REST.toFixed(3)});
  p.x = q.x * c0 + q.y * s0; p.z = q.y * c0 - q.x * s0 + ${REST.toFixed(3)}; n = vec3(n.x * c0 + n.z * s0, n.y, -n.x * s0 + n.z * c0);
}`,
    fragment: `float kind = floor(tone.b * 10. + .5); vec2 uv = tone.rg; shine = 0.;
if (kind < .5 || kind > 3.5) { c = ${leather} * (.75 + .5 * n2(uv * vec2(.9, 1.2)) ) * (.85 + .3 * n2(uv * 6.)); shine = .10; float rim = min(min(uv.x, 1. - uv.x), min(uv.y, 1. - uv.y));
  ${fine ? `c = mix(c, vec3(.95, .62, .20), kind < .5 ? smoothstep(.006, .003, abs(rim - .05)) : 0.);
  if (kind < .5 && loc.x < 0.) { vec2 q = abs((uv - .5) * vec2(1., 1.3)); float star = pow(q.x, .5) + pow(q.y, .5); c = mix(c, ${ornament}, smoothstep(.46, .44, star)); }` : ""} }
else if (kind < 1.5) { c = vec3(.80, .70, .50) * (.72 + .4 * fract(sin(floor(uv.x * ${fine ? "44" : "9"}.) * 91.7) * 43.7)); }
else {
  float cell = loc.x < 0. ? cells_.x : uv.x < written ? cells_.z : cells_.y;
  if (kind > 2.5) { cell = written < 1.5 && uv.x < written ? cells_.z : cells_.y; if (!gl_FrontFacing) { cell = cells_.x; uv.x = 1. - uv.x; }  }
  // The atlas index is an integer. In a perspective-correct varying,
  // 3 can become 2.9999998 and sample the end of the preceding row.
  // Compute derivatives in local coordinates for the moving ink edge.
  cell = floor(cell + .5);
  vec2 page = vec2(mod(cell, grid.x), grid.y - 1. - floor(cell / grid.x));
  vec2 local = uv / grid;
  c = pow(textureGrad(pages, page / grid + local, dFdx(local), dFdy(local)).rgb, vec3(2.2)) * .74; soft = .3;
  c = mix(c, vec3(dot(c, vec3(.4, .4, .2))) * .45, mood_.y); glow = c * mood_.x * ${glowing.toFixed(2)};
  if (mood_.w > 0.) { vec2 q = vec2(loc.x, loc.y / ${(HIGH / 2).toFixed(3)}); float d = min(abs(q.x - q.y), abs(q.x + q.y)); c = mix(c, vec3(.55, .02, .02), smoothstep(.075, .055, d) * step(abs(q.y), min(.86, mood_.w))); }
}`,
  }), count);
  mesh.frustumCulled = false;
  const m = new THREE.Matrix4();
  const [q, s] = [new THREE.Quaternion(), new THREE.Vector3()];
  return {
    mesh,
    uniforms,
    set(i, at, turn, size, { cells = [0, 1, 1, 0], glow = 0, grey = 0, open = 1, struck = 0 }) {
      mesh.setMatrixAt(i, m.compose(at, q.setFromEuler(turn), s.setScalar(Math.max(1e-4, size))));
      own.cells.setXYZW(i, ...cells);
      own.mood.setXYZW(i, glow, grey, open, struck);
      mesh.instanceMatrix.needsUpdate = own.cells.needsUpdate = own.mood.needsUpdate = true;
    },
  };
}
