// Three pictures over the valley, drawn with lanterns: somebody who speaks, what has been saved, a bridge that two sides build.
import { randomOf } from "../../shared/together/valley/land.js";
import { gorgeAt, houses, paint, THREE } from "../../shared/together/valley.js";

const line = (...points) => points;
const arc = (x, y, rx, ry, from = 0, to = 360, many = 40) => Array.from({ length: many + 1 }, (_, i) => {
  const a = ((from + ((to - from) * i) / many) * Math.PI) / 180;
  return [x + Math.cos(a) * rx, y + Math.sin(a) * ry];
});
const person = (x, y, h) => [arc(x, y + h * 0.84, h * 0.16, h * 0.16, 0, 360, 18), line([x - h * 0.2, y], [x - h * 0.13, y + h * 0.6], [x + h * 0.13, y + h * 0.6], [x + h * 0.2, y], [x - h * 0.2, y])];
const deck = (x, up = 0) => -0.52 + up + 0.42 * (1 - x * x);
const over = (up, from = -1, to = 1) => Array.from({ length: 41 }, (_, i) => from + ((to - from) * i) / 40).map((x) => [x, deck(x, up)]);
/** Lines from -1 to 1 */
const DRAWN = [
  // Somebody, and what they say
  [
    arc(-0.6, -0.08, 0.2, 0.22),
    [[-1, -0.8], ...arc(-0.6, -0.8, 0.4, 0.42, 180, 0, 26), [-1, -0.8]],
    [...arc(0.8, 0.62, 0.17, 0.17, 0, 90, 8), ...arc(0.02, 0.62, 0.17, 0.17, 90, 180, 8), [-0.15, 0.24], [-0.27, 0.0], [0.08, 0.08], ...arc(0.8, 0.25, 0.17, 0.17, 270, 360, 8), [0.97, 0.62]],
    line([0.06, 0.6], [0.76, 0.6]), line([0.06, 0.43], [0.76, 0.43]), line([0.06, 0.26], [0.48, 0.26]),
  ],
  // Coins, every pile higher than the last
  [[-0.64, 2], [0, 4], [0.64, 7]].flatMap(([x, many]) => [
    ...Array.from({ length: many }, (_, i) => arc(x, -0.68 + i * 0.17, 0.27, 0.085, 180, 360, 18)),
    arc(x, -0.68 + many * 0.17, 0.27, 0.085),
    line([x - 0.27, -0.68], [x - 0.27, -0.68 + many * 0.17]), line([x + 0.27, -0.68], [x + 0.27, -0.68 + many * 0.17]),
  ]),
  // A bridge, and they come from both sides
  [
    over(0), over(-0.12),
    line([-1, deck(1)], [-1, -0.8]), line([1, deck(1)], [1, -0.8]),
    ...[-0.8, -0.4, 0, 0.4, 0.8].map((x) => line([x, deck(x, -0.12)], [x, deck(x)])),
    ...person(-0.68, deck(0.68, 0.05), 0.5), ...person(-0.21, deck(0.21, 0.05), 0.56), ...person(0.21, deck(0.21, 0.05), 0.56), ...person(0.68, deck(0.68, 0.05), 0.5),
    line([-0.13, deck(0, 0.32)], [0.13, deck(0, 0.32)]),
  ],
];
/** Points at the same distance along a line. */
function strung(points, step) {
  const all = [];
  let left = 0;
  for (let i = 1; i < points.length; i++) {
    const [[ax, ay], [bx, by]] = [points[i - 1], points[i]];
    const long = Math.hypot(bx - ax, by - ay);
    let t = left;
    for (; t < long; t += step) all.push([ax + ((bx - ax) * t) / long, ay + ((by - ay) * t) / long]);
    left = t - long;
  }
  return all;
}

/** spots: where each of the three stands, { at: [x, y, z], size }. */
export function makePictures(valley, spots, isCalm) {
  const random = randomOf(61);
  // On a small picture fewer and smaller lanterns, so that one still sees each of them
  const isSmall = Math.min(innerWidth, innerHeight) < 500;
  const step = isSmall ? 0.082 : 0.052;
  const [position, from, own] = [[], [], []];
  const sides = [houses.filter((one) => one.x < gorgeAt(one.z)), houses.filter((one) => one.x > gorgeAt(one.z)), houses.filter((one) => Math.abs(one.x - gorgeAt(one.z)) < 130)];
  // The voice stands on the left, the money on the right, the bridge over the gorge
  const homes = sides;
  spots.forEach(({ at: [x, y, z], size }, group) => {
    const dots = DRAWN[group].flatMap((points) => strung(points, step));
    for (const [px, py] of dots) {
      const start = homes[group][Math.floor(random() * homes[group].length)];
      position.push(x + (px + (random() - 0.5) * 0.014) * size, y + (py + (random() - 0.5) * 0.014) * size, z);
      from.push(start.x, start.y + 6, start.z);
      own.push(group, random());
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("from", new THREE.Float32BufferAttribute(from, 3));
  g.setAttribute("own", new THREE.Float32BufferAttribute(own, 2));
  const come = { value: 0 };
  const lit = { value: new THREE.Vector3() };
  const strong = { value: 1 };
  const make = (isGold) => {
    const mesh = new THREE.Points(g, paint({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { come, shines: lit, strong, size: valley.points.size },
      head: "attribute vec3 from; attribute vec2 own; uniform float come, strong, size; uniform vec3 shines; varying float hot;",
      vertex: `void main(){ float l = own.x < .5 ? shines.x : own.x < 1.5 ? shines.y : shines.z; float k = clamp(l * 1.7 - own.y * .7, 0., 1.); float e = k * k * (3. - 2. * k); at = position;
        ${isGold
          ? `at = mix(from, position, ${isCalm ? "1." : "e"}); at.x += sin(e * PI) * (own.y - .5) * 90.; hot = smoothstep(0., .12, k) * (.75 + .25 * sin(time * (2. + own.y * 3.) + own.y * 40.)) * (1. + .8 * exp(-pow((k - .97) * 12., 2.))) * strong * (.35 + .9 * fract(own.y * 91.7)) * .92;`
          : "hot = come * (1. - e) * .34;"}
        at.xy += vec2(sin(time * .8 + own.y * 50.), cos(time * .7 + own.y * 70.)) * .5;
        gl_Position = hot < .003 ? vec4(9., 9., 9., 1.) : projectionMatrix * viewMatrix * vec4(at, 1.); gl_PointSize = max(${isGold ? "5." : "3."}, size / 800. * ${((isGold ? 11 : 7) * (isSmall ? 0.68 : 1)).toFixed(2)}); }`,
      fragment: isGold
        ? "void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard; gl_FragColor = vec4((mix(vec3(1., .50, .15), vec3(1., .78, .42), exp(-r * 7.)) * exp(-r * 13.) * 1.9 + vec3(1., .45, .12) * .10 * (1. - r) * (1. - r)) * hot, 1.); }"
        : "void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard; gl_FragColor = vec4(vec3(.46, .60, 1.) * exp(-r * 5.) * hot, 1.); }",
    }));
    mesh.frustumCulled = false;
    mesh.renderOrder = 7;
    valley.scene.add(mesh);
    return mesh;
  };
  const meshes = [make(false), make(true)];
  return {
    come,
    lit: lit.value,
    strong,
    step() {
      for (const mesh of meshes) mesh.visible = come.value > 0.003;
    },
  };
}
