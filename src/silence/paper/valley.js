// The mountains and the sky, cut out of card.
import { cut, dye, glue, INK, luck, rgb } from "./cut.js";
import { paper, plainPaper, scene, THREE, world } from "./stage.js";

/** The rows of the valley. 0 to 3 are there from the beginning (0 stands in front), 4 to 11 stand up one by one in front of them at the great moment. */
export const ROWS = 12;
export const EARLY = 4;
const inks = [
  ["plum", "wine"], ["wine", "mauve"], ["coral", "ember"], ["lilac", "mauve"],
  ["mauve", "wine"], ["ember", "wine"], ["wine", "plum"], ["lilac", "mauve"], ["coral", "ember"], ["mauve", "wine"], ["wine", "plum"], ["plum", "plum"],
];
export const rowZ = (row) => (row < EARLY ? -3.2 * row : 4.6 * (row - EARLY + 1));

/** How high the ridge of a row is at x, without the height of the row itself. */
export function ridge(row, x) {
  const [a, b, c] = [row * 2.37 + 1.1, row * 4.11, row * 1.73 + 2];
  const tall = 0.52 + (row % 3) * 0.09;
  return tall * (Math.sin(x * 0.36 + a) * 0.62 + Math.sin(x * 0.83 + b) * 0.3 + Math.sin(x * 1.9 + c) * 0.1) + (Math.abs(Math.sin(x * 0.19 + a * 1.7)) ** 3) * 0.7 * (row < EARLY ? 1 : 0.7);
}
/** The second sheet of a row lies a little lower. */
export const lower = (row, x, k = 1) => ridge(row, x) - 0.5 * k - 0.24 * k * Math.sin(x * (0.7 - 0.13 * k) + row * 3.1 + k) - 0.1 * Math.sin(x * 1.7 + row + k * 2);
/** A strip of card: a lit edge, a bevel, a front. */
export function strip(high, { from, to, step = 0.14, bottom = -26, z = 0, thick = 0.05, edge = 0.034, ink, sheet = 0, through = 0, shade }) {
  const count = Math.ceil((to - from) / step);
  const [P, N, I] = [[], [], []];
  for (let i = 0; i <= count; i++) {
    const x = from + ((to - from) * i) / count;
    const y = high(x);
    const slope = (high(x + 0.03) - high(x - 0.03)) / 0.06;
    const long = Math.hypot(slope, 1);
    const [nx, ny] = [-slope / long, 1 / long];
    P.push(x, y, z - thick, x, y, z - edge * 0.7, x, y, z - edge * 0.7, x - nx * edge, y - ny * edge, z, x - nx * edge, y - ny * edge, z, x, bottom, z);
    N.push(nx, ny, 0, nx, ny, 0, nx * 0.75, ny * 0.75, 0.66, nx * 0.75, ny * 0.75, 0.66, 0, 0, 1, 0, 0, 1);
    if (i < count) for (const k of [0, 2, 4]) {
      const [a, b] = [i * 6 + k, (i + 1) * 6 + k];
      I.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(P), 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(N), 3));
  geometry.setIndex(I);
  return dye(geometry.toNonIndexed(), ink, [0, sheet, through, 0], shade);
}

/** A tree of paper, folded once in the middle. kind 0 round, 1 pointed, 2 slim. */
export function tree(kind, size, ink, dark, x, y, z, turn) {
  const s = (path) => path.replace(/-?[\d.]+/g, (n) => (Number(n) * size).toFixed(4));
  const crown = ["M 0 .32 C -.5 .3 -.5 1.02 0 1.12 C .5 1.02 .5 .3 0 .32 Z", "M -.34 .2 L 0 1.35 L .34 .2 Z", "M 0 .16 C -.26 .3 -.2 1.1 0 1.5 C .2 1.1 .26 .3 0 .16 Z"][kind];
  const half = ["M 0 .32 C .5 .3 .5 1.02 0 1.12 Z", "M 0 .2 L 0 1.35 L .34 .2 Z", "M 0 .16 C .26 .3 .2 1.1 0 1.5 Z"][kind];
  const parts = [
    cut(s("M -.035 -.3 L -.025 .8 L .025 .8 L .035 -.3 Z"), "dark", { z: 0.01, edge: 0, thick: 0.02, fine: 2 }),
    cut(s(crown), ink, { z: 0.05, thick: 0.03, edge: 0.012, fine: 7, sheet: turn }),
    cut(s(half), dark, { z: 0.085, thick: 0.02, edge: 0.008, fine: 7, sheet: turn }),
  ];
  const whole = glue(parts);
  whole.rotateZ(turn * 0.05);
  whole.translate(x, y, z);
  return whole;
}

/** `isFree(row, x)`: whether a tree may stand there. */
export function createValley(isFree = () => true) {
  const rows = [];
  for (let row = 0; row < ROWS; row++) {
    const random = luck(row * 91 + 5);
    const [ink, dark] = inks[row];
    const wide = row < EARLY ? 46 : 34;
    const all = [];
    const step = row < EARLY ? 0.11 : 0.16;
    all.push(strip((x) => ridge(row, x), { from: -wide, to: wide, step, ink, sheet: row * 3, shade: (x, y) => 0.8 + 0.2 * Math.min(1, Math.max(0, (y + 2.4) / 2.4)) }));
    // Two more sheets lie on it, each a little lower: that is how one builds a mountain out of card.
    const low = (k) => (x) => lower(row, x, k);
    const second = rgb(ink).lerp(rgb(dark), 0.45);
    all.push(strip(low(1), { from: -wide, to: wide, step, z: 0.42, ink: `#${second.getHexString()}`, sheet: row * 3 + 1, shade: (x, y) => 0.8 + 0.2 * Math.min(1, Math.max(0, (y + 2.8) / 2)) }));
    all.push(strip(low(2.05), { from: -wide, to: wide, step, z: 0.84, ink: dark, sheet: row * 3 + 2, shade: (x, y) => 0.72 + 0.28 * Math.min(1, Math.max(0, (y + 3.2) / 2)) }));
    const greens = [["rose", "coral"], ["lilac", "mauve"], ["grey", "pale"], ["mauve", "wine"], ["ember", "wine"]].filter(([a]) => a !== ink);
    for (let x = -wide + 1; x < wide - 1; x += 1.1 + random() * 3.4) {
      const many = random() > 0.6 ? 3 : random() > 0.4 ? 2 : 1;
      for (let k = 0; k < many; k++) {
        const at = x + k * 0.34 + random() * 0.1;
        const [a, b] = greens[Math.floor(random() * greens.length)];
        const isLow = random() > 0.55;
        const [kind, size, lean] = [Math.floor(random() * 3), 0.4 + random() ** 2 * 0.75, (random() - 0.5) * 3];
        if (!isFree(row, at, isLow)) continue;
        const high = isLow ? low(1)(at) : ridge(row, at);
        all.push(tree(kind, size, a, b, at, high - 0.16, isLow ? 0.2 : -0.14 - 0.2 * (k % 2), lean));
      }
    }
    const mesh = new THREE.Mesh(glue(all), plainPaper);
    mesh.frustumCulled = false;
    mesh.position.z = rowZ(row);
    mesh.renderOrder = -rowZ(row);
    scene.add(mesh);
    rows.push({ mesh, y: 0, rise: row < EARLY ? 1 : 0 });
  }

  // Bare mountains far behind.
  const peaks = [["pale", 1.5, 0.23, -11.4], ["grey", 1.9, 0.17, -12.8]].map(([ink, tall, often, z], k) => {
    const high = (x) => tall * (1 - Math.abs((((x * often + k * 0.37) % 1) + 1) % 1 * 2 - 1)) ** 1.25 * (0.7 + 0.3 * Math.sin(x * 0.31 + k)) * 1.6 + 0.12 * Math.sin(x * 1.3 + k);
    const mesh = new THREE.Mesh(glue([strip(high, { from: -70, to: 70, step: 0.16, ink, sheet: 50 + k, through: 0.9 }), strip((x) => high(x) - 0.5 - 0.35 * Math.sin(x * 0.9 + k * 2) - 0.12 * Math.sin(x * 2.3), { from: -70, to: 70, step: 0.2, z: 0.4, ink: k ? "pale" : "lilac", sheet: 53 + k, through: 0.5 })]), plainPaper);
    mesh.frustumCulled = false;
    mesh.position.z = z;
    mesh.renderOrder = 60 + k;
    scene.add(mesh);
    return mesh;
  });
  return { rows, peaks };
}

const SKY = ["plum", "wine", "mauve", "lilac", "pale", "rose", "coral", "peach", "cream"];
/**
 * The sky: sheet behind sheet, each with a hole, and all holes around her mouth. When she sings they stand open, and behind the last one it is day.
 * A ring of her voice pushes every edge outwards when it passes.
 */
export function createSky() {
  const sheets = SKY.map((ink, i) => {
    const around = 320;
    const outs = [0, 0, 1]; // edge back, edge front, far away
    const [P, I] = [[], []];
    for (let k = 0; k <= around; k++) for (let j = 0; j < 4; j++) P.push((k / around) * Math.PI * 2, j, outs[Math.min(2, j)]);
    for (let k = 0; k < around; k++) for (let j = 0; j < 3; j++) {
      const [a, b] = [k * 4 + j, (k + 1) * 4 + j];
      I.push(a, b, a + 1, b, b + 1, a + 1);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(P), 3));
    geometry.setIndex(I);
    const uniforms = { hole: { value: 3 }, own: { value: i }, tint: { value: rgb(ink) }, wild: { value: 1 } };
    const isLast = i === SKY.length - 1;
    const material = paper({
      uniforms,
      vertex: `uniform float hole, own, wild; uniform vec3 tint;
void main(){
  float a = position.x, j = position.y;
  float turn = time * .02 * (mod(own, 2.) * 2. - 1.);
  float wave = sin(a * 3. + own * 1.7 + turn) * .055 + sin(a * 5. - own * 2.3 - turn * 1.4) * .035 + sin(a * 8. + own * 4.1) * .02 + sin(a * 13. + own * 2.9 + turn) * .009;
  float R = hole * (1. + wave * wild);
  vec2 way = vec2(cos(a), sin(a));
  vec2 slope; R += ringOf(heart.xy + way * R, slope) * (.24 + hole * .075);
  float thick = .06, edge = .03;
  if (hole < .03) { R = 0.; edge = 0.; } // shut
  float r = j < .5 ? R : j < 1.5 ? R : j < 2.5 ? R + edge : 260.;
  P = vec3(heart.xy + way * r, ${(-14.2 - i * 0.95).toFixed(2)} + (j < .5 ? -thick : j < 1.5 ? -edge : 0.));
  N = j < 1.5 ? normalize(vec3(-way, .5)) : vec3(0., 0., 1.);
  A = tint; E = vec4(0., 60. + own, ${isLast ? "2.2" : "1.15"}, 0.); L = way * r;
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
}`,
    });
    material.userData.depth.uniforms = material.uniforms;
    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = 70 + i; // what stands in front is drawn first, so that nothing is painted twice
    scene.add(mesh);
    return { uniforms, mesh };
  });
  // Behind everything: light.
  const back = new THREE.Mesh(new THREE.PlaneGeometry(600, 400), paper({
    vertex: "void main(){ P = vec3(position.xy + heart.xy, -24.5); N = vec3(0., 0., 1.); A = vec3(1., .86, .66); E = vec4(1., 70., 0., 0.); L = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.); }",
    shine: "float d = length(L); c = vec3(1.0, .80, .56) * (.12 + .95 * heart.w) * (.78 + .22 * exp(-d * d * .05)) * (1. + (near.r - .5) * .18);",
  }));
  back.frustumCulled = false;
  back.renderOrder = 90;
  scene.add(back);
  return {
    /** open: 0 almost shut, 1 as when she sings, more: wide open. */
    set(open, x, y, bright) {
      world.heart.value.set(x, y, 1.6 + open * 3.4, bright);
      sheets.forEach(({ uniforms }, i) => {
        const inner = SKY.length - 1 - i;
        uniforms.hole.value = Math.min(1, open * 9) * 0.12 + (0.5 + inner * 0.2) * Math.min(1, open * 2) * 0.35 + open * (0.75 + inner * 0.78 + inner * inner * 0.035);
      });
    },
  };
}
export { INK };
