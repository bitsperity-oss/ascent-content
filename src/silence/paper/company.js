// The one big house: everything she ever sang stands on its shelves. When its light goes out, all of it is dark.
import { cut, glue } from "./cut.js";
import { paper, scene, THREE } from "./stage.js";

const box = (x0, y0, x1, y1) => `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${y1} L ${x0} ${y1} Z`;
const INSIDE = 1;
const [WIDE, LOW, HIGH, SHELVES, IN_ROW] = [1.86, 0.92, 3.0, 3, 7];

export function createCompany() {
  const light = { value: 1 };
  const material = paper({
    uniforms: { light },
    vertex: `attribute vec3 tint; attribute vec4 extra; uniform float light;
void main(){
  vec4 at = modelMatrix * vec4(position, 1.);
  float inside = step(.5, extra.w);
  P = at.xyz; N = mat3(modelMatrix) * normal; A = tint * mix(1., mix(.16, 1., light), inside); E = vec4(extra.x * mix(.35, 1., light), extra.yz, 0.); L = uv;
  gl_Position = projectionMatrix * viewMatrix * at;
}`,
  });
  const P = { edge: 0.02, thick: 0.08 };
  const glowing = (x, y) => 0.55 + 0.65 * Math.exp(-(x * x * 0.35 + (y - 2.7) ** 2 * 0.5));
  const pieces = [
    cut(box(-2.3, -1.6, 2.3, 3.55), "#d9bfc4", { z: 0, ...P }),
    ...[-2.12, 2.12].map((x) => cut(box(x - 0.13, -1.6, x + 0.13, 3.5), "cream", { z: 0.06, ...P, thick: 0.05 })),
    cut("M -2.62 3.4 L -2.15 4.25 L 2.15 4.25 L 2.62 3.4 Z", "ember", { z: 0.2, ...P }),
    cut(box(-2.7, 3.28, 2.7, 3.46), "gold", { z: 0.26, ...P }),
    cut(box(1.2, 4.1, 1.55, 4.75), "coral", { z: -0.05, ...P }),
    cut(box(-WIDE - 0.13, LOW - 0.13, WIDE + 0.13, HIGH + 0.13), "white", { z: 0.09, ...P }),
    cut(box(-WIDE, LOW, WIDE, HIGH), "#ff9d4a", { z: 0.11, thick: 0.01, edge: 0, shines: 0.92, free: INSIDE, shade: glowing }),
    cut(box(-2.2, LOW - 0.24, 2.2, LOW - 0.1), "white", { z: 0.24, thick: 0.16, edge: 0.02 }),
    cut("M -.38 -1.6 L -.38 .1 Q -.38 .5 0 .5 Q .38 .5 .38 .1 L .38 -1.6 Z", "wine", { z: 0.1, ...P }),
  ];
  for (let k = 0; k < 13; k++) pieces.push(cut(box(-2.42 + k * 0.4 - 0.07, 3.08, -2.42 + k * 0.4 + 0.07, 3.3), "gold", { z: 0.14, edge: 0.01, thick: 0.05, shade: () => 0.85 }));
  for (let k = 1; k < SHELVES; k++) pieces.push(cut(box(-WIDE, LOW + (k * (HIGH - LOW)) / SHELVES - 0.04, WIDE, LOW + (k * (HIGH - LOW)) / SHELVES), "brown", { z: 0.18, thick: 0.05, edge: 0.006, shines: 0.35, free: INSIDE }));
  const mesh = new THREE.Mesh(glue(pieces), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -15;
  const whole = new THREE.Group();
  whole.add(mesh);
  scene.add(whole);
  return {
    whole, light,
    many: SHELVES * IN_ROW,
    top: 4.3,
    /** Where the i-th of her songs stands, in the world. */
    shelf(i) {
      const [row, at] = [Math.floor(i / IN_ROW), i % IN_ROW];
      const s = whole.scale.x;
      const { x, y, z } = whole.position;
      return { x: x + s * ((at - (IN_ROW - 1) / 2) * 0.5), y: y + s * (HIGH - (row + 1) * ((HIGH - LOW) / SHELVES) + 0.31), z: z + s * 0.2 };
    },
  };
}
