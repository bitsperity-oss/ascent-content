// The people: ink on snow. Everybody is one shape with joints, drawn in one go, and moves by a few numbers.
import { GLSL, scene, solid, THREE } from "./stage.js";

const parts = [];
/** Adds a turned body: rows of [height, half width, half depth, forward]. */
function turned(part, rows, { x = 0, around = 10, tone = 0 } = {}) {
  const [place, facing, index] = [[], [], []];
  rows.forEach(([y, w, d, f = 0], i) => {
    const [a, b] = [rows[Math.max(0, i - 1)], rows[Math.min(rows.length - 1, i + 1)]];
    const slope = (a[1] - b[1]) / Math.max(1e-4, Math.abs(b[0] - a[0])) * Math.sign(b[0] - a[0] || 1);
    for (let k = 0; k <= around; k++) {
      const t = (k / around) * Math.PI * 2;
      place.push(x + Math.cos(t) * w, y, f + Math.sin(t) * d);
      const n = new THREE.Vector3(Math.cos(t) * d, slope * Math.min(w, d), Math.sin(t) * w).normalize();
      facing.push(n.x, n.y, n.z);
      if (i && k) {
        const at = i * (around + 1) + k;
        index.push(at, at - around - 1, at - 1, at - 1, at - around - 1, at - around - 2);
      }
    }
  });
  parts.push({ part, tone, place, facing, index });
}
const ball = (part, y, w, h, d, { x = 0, f = 0, from = 0, to = 1, tone = 0 } = {}) => turned(part, Array.from({ length: 8 }, (_, i) => {
  const t = (from + ((to - from) * i) / 7) * Math.PI;
  return [y - Math.cos(t) * h, Math.max(0.001, Math.sin(t) * w), Math.max(0.001, Math.sin(t) * d), f];
}), { x, tone });

// Part: 0 coat, 1 head, 2 hair, 3 4 legs, 5 6 arms, 7 scarf, 8 hair that is long, 9 hat, 10 a bun.
turned(0, [[0.33, 0.128, 0.106], [0.345, 0.131, 0.109], [0.42, 0.117, 0.096], [0.52, 0.1, 0.08], [0.6, 0.09, 0.07], [0.68, 0.088, 0.066], [0.74, 0.082, 0.06], [0.78, 0.066, 0.052], [0.81, 0.044, 0.042], [0.835, 0.026, 0.028]], { around: 14 });
turned(1, [[0.8, 0.026, 0.026], [0.85, 0.025, 0.026]], { around: 8 });
ball(1, 0.905, 0.05, 0.066, 0.057, { f: 0.004 });
ball(1, 0.898, 0.012, 0.012, 0.012, { f: 0.062 });
ball(2, 0.918, 0.056, 0.066, 0.062, { f: -0.009, from: 0.36 });
ball(8, 0.885, 0.05, 0.085, 0.036, { f: -0.038 });
ball(9, 0.945, 0.06, 0.05, 0.062, { f: -0.002, from: 0.4 });
ball(10, 0.965, 0.03, 0.03, 0.03, { f: -0.062 });
for (const [part, x] of [[3, -0.045], [4, 0.045]]) {
  turned(part, [[0.5, 0.044, 0.05], [0.38, 0.04, 0.046], [0.25, 0.032, 0.034], [0.12, 0.026, 0.028], [0.045, 0.022, 0.024]], { x, around: 8 });
  ball(part, 0.026, 0.027, 0.028, 0.055, { x, f: 0.02, tone: 1 });
}
for (const [part, x] of [[5, -0.088], [6, 0.088]]) {
  turned(part, [[0.79, 0.008, 0.01], [0.782, 0.022, 0.026], [0.76, 0.031, 0.034], [0.69, 0.029, 0.031], [0.6, 0.026, 0.027], [0.5, 0.027, 0.028], [0.468, 0.027, 0.028]], { x, around: 8 });
  ball(part, 0.445, 0.018, 0.026, 0.018, { x, tone: 2 });
}
turned(7, [[0.8, 0.05, 0.045], [0.812, 0.064, 0.058], [0.835, 0.062, 0.056], [0.85, 0.046, 0.042]], { around: 12 });
turned(7, [[0.83, 0.02, 0.012, 0.055], [0.72, 0.022, 0.01, 0.083], [0.6, 0.024, 0.009, 0.098], [0.595, 0.001, 0.001, 0.098]], { x: 0.03, around: 6, tone: 1 });

const geometry = new THREE.InstancedBufferGeometry();
{
  const [place, facing, part, index] = [[], [], [], []];
  for (const one of parts) {
    const from = place.length / 3;
    place.push(...one.place);
    facing.push(...one.facing);
    for (let i = 0; i < one.place.length / 3; i++) part.push(one.part, one.tone);
    index.push(...one.index.map((i) => i + from));
  }
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(place, 3));
  geometry.setAttribute("facing", new THREE.Float32BufferAttribute(facing, 3));
  geometry.setAttribute("part", new THREE.Float32BufferAttribute(part, 2));
  geometry.setIndex(index);
}
const MOST = 170;
const fields = { at: 4, body: 4, move: 4, dress: 4, more: 4, gone: 1 };
const buffers = {};
for (const [name, size] of Object.entries(fields)) {
  buffers[name] = new THREE.InstancedBufferAttribute(new Float32Array(MOST * size), size);
  buffers[name].setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute(`i_${name}`, buffers[name]);
}
export const folk = { colour: { value: 0 } };

const material = solid(
  `attribute vec3 facing; attribute vec2 part; attribute vec4 i_at, i_body, i_move, i_dress, i_more; attribute float i_gone;
varying float gone; varying vec3 p, n; varying vec4 tint; varying float low; uniform float colour, time;
void rot(inout vec3 v, inout vec3 m, vec3 j, float a){ float c = cos(a), s = sin(a); v -= j; v = vec3(v.x, v.y * c - v.z * s, v.y * s + v.z * c) + j; m = vec3(m.x, m.y * c - m.z * s, m.y * s + m.z * c); }
void side(inout vec3 v, inout vec3 m, vec3 j, float a){ float c = cos(a), s = sin(a); v -= j; v = vec3(v.x * c - v.y * s, v.x * s + v.y * c, v.z) + j; m = vec3(m.x * c - m.y * s, m.x * s + m.y * c, m.z); }
vec3 dye(float h){ return h < .16 ? vec3(.34,.12,.07) : h < .32 ? vec3(.50,.31,.08) : h < .48 ? vec3(.07,.20,.21) : h < .64 ? vec3(.13,.21,.10) : h < .80 ? vec3(.11,.15,.30) : vec3(.36,.29,.21); }
void main(){
  vec3 v = position, m = facing; int k = int(part.x + .5);
  float child = i_body.y, stoop = i_body.z, sit = i_body.w, phase = i_move.x, stride = i_move.y, skirt = i_more.x;
  float swing = sin(phase) * stride;
  // A child has a larger head and shorter legs.
  if (k == 1 || k == 2 || k >= 8) { v = (v - vec3(0., .82, 0.)) * (1.22 + .50 * child) + vec3(0., .82, 0.); v.xz *= 1. - .0 * child; }
  if (k == 0 || k == 5 || k == 6 || k == 7) v.x *= 1. - .08 * child;
  if (k == 0) { float f = smoothstep(.56, .32, v.y); v.xz *= 1. + skirt * f * .34; v.y -= skirt * f * .17; v.z += swing * f * .05 + sin(phase * 2.) * stride * f * .02; m.y += skirt * f * .2; }
  if (k == 8) { v.y -= i_more.y > 1.5 ? 0. : .0; v.z -= stride * .04 * (1. + sin(phase * 2.)) * smoothstep(.95, .82, v.y); }
  if (k == 7 && part.y > .5) { float f = smoothstep(.82, .6, v.y); v.z -= f * (.05 + stride * .22) * step(.05, stride) * 1.6; v.x += f * sin(time * 3. + phase * 2.) * (.012 + stride * .03); v.y += f * stride * .12; }
  if (k == 3 || k == 4) {
    float s = k == 3 ? 1. : -1., x = k == 3 ? -.045 : .045;
    float knee = max(0., -sin(phase + (k == 3 ? 1.1 : 4.24))) * stride * 1.5 + sit * 1.45;
    rot(v, m, vec3(x, mix(.26, .0, step(.26, v.y)) , 0.), 0.);
    if (v.y < .26) rot(v, m, vec3(x, .26, 0.), knee);
    rot(v, m, vec3(x, .49, 0.), -swing * s * .95 - sit * 1.5);
  }
  if (k == 5 || k == 6) {
    float s = k == 5 ? -1. : 1., lift = k == 5 ? i_move.z : i_move.w;
    if (v.y < .62) rot(v, m, vec3(s * .088, .62, 0.), -(.18 + stride * .9 + min(lift, 1.) * .25 + sit * .7) );
    side(v, m, vec3(s * .088, .785, 0.), s * .13);
    rot(v, m, vec3(s * .088, .785, 0.), swing * s * -.9 - lift - sit * .25);
  }
  // Who sits has the coat in the lap.
  if (k == 0 && v.y < .5) { v.y = mix(v.y, .5 - (.5 - v.y) * .42, sit); v.z += sit * (.5 - position.y) * .62; v.xz *= 1. - sit * .10; }
  if (k != 3 && k != 4) rot(v, m, vec3(0., .5, 0.), (stoop + stride * .16) * (k == 0 ? smoothstep(.36, .60, position.y) : 1.));
  if (k == 1 || k == 2 || k >= 8) rot(v, m, vec3(0., .83, 0.), -stoop * .55 + i_more.z);
  v.y -= sit * .235; v.y += abs(cos(phase)) * stride * .045;
  float h = i_body.x; v *= h;
  // Nobody has hair twice: hat, long or short.
  if ((k == 8 && abs(i_more.y - 1.) > .5) || (k == 10 && i_more.y < 1.5) || (k == 9 && i_more.y > -.5) || (k == 7 && i_dress.w < .01)) v = vec3(0.);
  float c = cos(i_at.w), s = sin(i_at.w);
  p = vec3(v.x * c + v.z * s, v.y, -v.x * s + v.z * c) + i_at.xyz; n = vec3(m.x * c + m.z * s, m.y, -m.x * s + m.z * c);
  low = v.y / max(h, .01); gone = i_gone;
  vec3 ink = vec3(.018, .024, .030), coat = mix(ink * (1. + i_dress.x * 1.4), dye(i_dress.x) * .75, colour * i_more.w);
  vec3 skin = mix(vec3(.62, .38, .25), vec3(.16, .085, .05), i_dress.z);
  vec3 hair = mix(mix(vec3(.02, .015, .012), vec3(.13, .065, .025), fract(i_dress.x * 7.)), vec3(.74, .75, .76), i_dress.y);
  tint = vec4(k == 1 ? skin : k == 2 || k == 8 || k == 10 ? hair : k == 7 ? vec3(.70, .050, .030) : (k == 5 || k == 6) && part.y > 1.5 ? skin : k == 3 || k == 4 ? ink * 1.1 : k == 9 ? ink * 1.8 : coat, k == 7 ? 1. : 0.);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,
  `varying vec3 p, n; varying vec4 tint; varying float low, gone;
void main(){
  // Who goes gets light first, and then lets the light through.
  float grain = 0.; if (gone > 0.) { vec3 c_ = floor(p * 95.); grain = texture2D(noise, p.xy * 1.9 + p.z).b * .5 + hash(c_.xy + c_.z * 7.3) * .3 + (1. - low) * .45 - gone * 1.45 + .12; if (grain < 0.) discard; }
  vec3 m = normalize(n), v = normalize(eye - p); if (dot(m, v) < 0.) m = -m;
  float s = sunAt(p, m), c = max((dot(m, sun) + .12) / 1.12, 0.);
  float ao = mix(.55, 1., smoothstep(.0, .5, low));
  vec3 col = tint.rgb * (sunIs * c * s * 1.25 + skyOn(m) * ao * 1.05);
  // Wool takes the light at its edge.
  float rim = pow(1. - abs(dot(m, v)), 3.);
  col += rim * skyAt(vec3(m.x, .2, m.z)) * (.05 + tint.rgb * .7) * ao + rim * s * sunIs * .12 * max(dot(-v, sun) * .5 + .5, 0.);
  col = mix(col, vec3(1.35, 1.3, 1.2), max(smoothstep(0., .9, gone) * .55, step(.001, gone) * smoothstep(.16, .0, grain)));
  gl_FragColor = vec4(mist(col, p), 1.);
}`,
  folk,
);
const mesh = new THREE.Mesh(geometry, material);
mesh.frustumCulled = false;
scene.add(mesh);

let count = 0;
export const crowd = {
  begin() {
    count = 0;
  },
  /** One person, for this picture. All but the place have a usual value. */
  add(x, y, z, yaw, { height = 0.66, child = 0, stoop = 0, sit = 0, phase = 0, stride = 0, left = 0, right = 0, tone = 0.3, grey = 0, skin = 0.2, scarf = 0, skirt = 0, hair = 0, nod = 0, dyed = 1, gone = 0 } = {}) {
    if (count >= MOST || height < 0.01) return;
    const i = count++ * 4;
    buffers.at.array.set([x, y, z, yaw], i);
    buffers.body.array.set([height, child, stoop, sit], i);
    buffers.move.array.set([phase, stride, left, right], i);
    buffers.dress.array.set([tone, grey, skin, scarf], i);
    buffers.more.array.set([skirt, hair, nod, dyed], i);
    buffers.gone.array[i / 4] = gone;
  },
  end() {
    geometry.instanceCount = count;
    for (const one of Object.values(buffers)) one.needsUpdate = true;
  },
};
