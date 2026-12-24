// The falcon: a body, a tail and two wings, bent anew for every picture.
import { cross, EVENING, gl, program, unit, view } from "./sky.js";

const DRAW = program(
  `layout(location = 0) in vec3 place; layout(location = 1) in vec3 normal; layout(location = 2) in vec3 part;
uniform mat4 see; uniform vec3 at, right, up, ahead; uniform float size; out vec3 n, p, q;
void main() { p = at + (right * place.x + up * place.y - ahead * place.z) * size; n = right * normal.x + up * normal.y - ahead * normal.z; q = part; gl_Position = see * vec4(p, 1.); }`,
  `${EVENING}
in vec3 n, p, q; out vec4 color; uniform vec3 eye;
float line(float x, float w) { float f = abs(fract(x) - .5); return smoothstep(.5 - w, .5, f); }
void main() {
  vec3 d = normalize(p - eye), m = normalize(n); if (dot(m, d) > 0.) m = -m;
  bool isTop = dot(normalize(n), d) < 0.;
  vec3 c = vec3(.235,.265,.345);
  float u = q.y, v = q.z;
  if (q.x < .5) { // body: a dark hood, bars over the back
    c = mix(c, vec3(.085,.09,.125), smoothstep(.34, .22, v)); c *= 1. - .28 * line(v * 26., .28) * step(.4, v); 
    c = mix(c, vec3(.80,.70,.58), smoothstep(-.1, -.5, cos(u * 6.2832)) * .8);
  } else if (q.x < 1.5) { // wing: rows of feathers, each with a pale edge
    float far = smoothstep(.36, 1., u);
    float quill = u * 21. + v * mix(1.2, 5.2, far);
    c = mix(c, vec3(.125,.13,.175), smoothstep(.30, .85, v) * .75 + far * .25);
    c += vec3(.20,.18,.17) * line(quill, .10) * smoothstep(.34, .5, v);
    float row = v < .20 ? v * 5. : (v < .42 ? (v - .2) * 4.55 : 0.);
    c += vec3(.15,.15,.16) * smoothstep(.80, 1., row) * (.6 + .4 * line(u * 34., .3));
    c *= 1. - .20 * line(v * 9. + u, .25) * smoothstep(.4, .6, v);
    // The feathers end one by one.
    float end = 1. - .10 * pow(abs(fract(quill) - .5) * 2., 2.) - .06 * far;
    if (v > end) discard;
    if (!isTop) c = mix(vec3(.62,.54,.48), vec3(.25,.22,.25), line(v * 8. + u * 2., .30));
  } else { // tail
    c *= 1. - .45 * line(v * 6.5, .22); c = mix(c, vec3(.70,.62,.55), smoothstep(.94, .97, v));
    c *= 1. - .35 * line(u * 7., .10);
    if (v > 1. - .07 * pow(abs(fract(u * 7.) - .5) * 2., 2.)) discard;
  }
  float to = max(dot(m, sun), 0.), wrap = max(dot(m, sun) * .5 + .5, 0.);
  vec3 sky_ = evening(normalize(vec3(m.x, abs(m.y) * .7 + .12, m.z)));
  vec3 light = sky_ * (.80 + night * .6) + vec3(1.25,.62,.26) * (to * 1.25 + wrap * .18) * (1. - night * .92);
  float rim = pow(1. - max(dot(m, -d), 0.), 3.4);
  c = c * light * 1.18 + rim * evening(normalize(d + vec3(0, .1, 0))) * (.50 + night * .5);
  color = vec4(c, 1.);
}`,
);

const patches = []; // each: { rows, columns, make }
const point = (values) => values;
/** 0 to 1 along the wing, 0 to 1 from the front to the back. */
function wing(side, u, v, { fold, beat, lean }) {
  const wrist = 0.4;
  const mix = (a, b) => a + (b - a) * fold;
  const arm = mix(0.34, -0.62);
  const hand = mix(-0.20, -1.42);
  const armUp = mix(beat * 0.62 + 0.10 + side * lean * 0.12, -0.10);
  const handUp = mix(beat * 0.98 - 0.02 + side * lean * 0.2, -0.10);
  const [long, longHand] = [mix(0.40, 0.30), mix(0.74, 0.70)];
  const a = Math.min(u, wrist) / wrist;
  const h = Math.max(0, u - wrist) / (1 - wrist);
  // The hand bends away softly, not like a hinge.
  const turn = hand + (arm - hand) * Math.exp(-h * 4);
  let x = 0.05 + a * long * Math.cos(arm) + h * longHand * Math.cos(turn);
  let z = -0.13 - a * long * Math.sin(arm) - h * longHand * Math.sin(turn);
  const rise = a * long * Math.sin(armUp) + h * longHand * Math.sin(handUp);
  const deep = (u < wrist ? 0.29 - 0.03 * a : 0.27 * Math.pow(1 - h, 0.62) + 0.015) * mix(1, 0.62 - 0.2 * h);
  const sweep = 0.10 * h * (1 - fold);
  x += v * deep * sweep * 2 + v * deep * fold * -0.25;
  z += v * deep;
  const y = 0.05 + rise + 0.045 * Math.sin(Math.PI * Math.min(1, v * 1.3)) * (1 - h * 0.6) - v * v * 0.03;
  return point([side * x, y, z]);
}
const thick = (v) => 0.085 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(v, 0.72))), 0.75) * (v < 0.3 ? 0.82 + 0.6 * Math.max(0, v - 0.12) : 1);
patches.push({ kind: 0, rows: 18, columns: 16, make: (u, v) => {
  const r = thick(v);
  return [Math.sin(u * 6.2832) * r, Math.cos(u * 6.2832) * r * 0.9 + 0.02, -0.40 + v * 0.74];
} });
for (const side of [-1, 1]) patches.push({ kind: 1, rows: 40, columns: 10, make: (u, v, pose) => wing(side, u, v, pose) });
patches.push({ kind: 2, rows: 14, columns: 8, make: (u, v, { fold, beat, spread }) => {
  const a = (u - 0.5) * (0.24 + spread * 0.95) * (1 - fold * 0.7);
  const l = v * (0.40 - Math.abs(u - 0.5) * 0.10);
  return [Math.sin(a) * l + (u - 0.5) * 0.07, 0.015 - v * 0.03 + beat * -0.02 - Math.abs(u - 0.5) * 0.03, 0.20 + Math.cos(a) * l];
} });

let vertices = 0;
const links = [];
for (const patch of patches) {
  patch.first = vertices;
  for (let i = 0; i < patch.rows; i++) for (let k = 0; k < patch.columns; k++) {
    const a = vertices + i * (patch.columns + 1) + k;
    links.push(a, a + 1, a + patch.columns + 1, a + 1, a + patch.columns + 2, a + patch.columns + 1);
  }
  vertices += (patch.rows + 1) * (patch.columns + 1);
}
const data = new Float32Array(vertices * 9);
const array = gl.createVertexArray();
const buffer = gl.createBuffer();
gl.bindVertexArray(array);
gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
[0, 1, 2].forEach((slot) => {
  gl.enableVertexAttribArray(slot);
  gl.vertexAttribPointer(slot, 3, gl.FLOAT, false, 36, slot * 12);
});
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(links), gl.STATIC_DRAW);
gl.bindVertexArray(null);

function bend(pose) {
  let at = 0;
  for (const { kind, rows, columns, make } of patches) {
    for (let i = 0; i <= rows; i++) for (let k = 0; k <= columns; k++) {
      const [u, v] = [i / rows, k / columns];
      const p = make(u, v, pose);
      const e = 0.012;
      const [u0, v0] = [Math.min(u, 1 - e), Math.min(v, 1 - e)];
      const o = make(u0, v0, pose);
      const a = make(u0 + e, v0, pose);
      const b = make(u0, v0 + e, pose);
      let n = unit(cross([a[0] - o[0], a[1] - o[1], a[2] - o[2]], [b[0] - o[0], b[1] - o[1], b[2] - o[2]]));
      if (kind ? n[1] < 0 : n[0] * p[0] + n[1] * (p[1] - 0.02) < 0) n = n.map((x) => -x);
      data.set([...p, ...n, kind, u, v], at);
      at += 9;
    }
  }
}

export function paintFalcon({ sun, night, falcon }) {
  bend(falcon);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
  gl.useProgram(DRAW.made);
  const { at } = DRAW;
  gl.uniformMatrix4fv(at.see, false, view.see);
  for (const [name, value] of Object.entries({ at: falcon.at, right: falcon.right, up: falcon.up, ahead: falcon.ahead, sun, eye: view.eye })) gl.uniform3fv(at[name], value);
  gl.uniform1f(at.night, night);
  gl.uniform1f(at.size, 0.62);
  gl.enable(gl.DEPTH_TEST);
  gl.bindVertexArray(array);
  gl.drawElements(gl.TRIANGLES, links.length, gl.UNSIGNED_SHORT, 0);
  gl.bindVertexArray(null);
}
