// The people. Small, without faces, each in a cloth of their own colour. They turn to one another, nod and tell with their hands.
// Over a head hangs what it remembers: the stone, and in its hole whoever has it.
import * as THREE from "three";
import { isCalm } from "../../../shared/together/film.js";
import { egg, blend, ball, join, limb, random, skin } from "./nets.js";
import { isSmall, matter, world } from "./stage.js";

const SKIN = [0, 0, 0], CLOTH = [1, 0, 0], HAIR = [2, 0, 0], WREATH = [3, 0, 0];
export function figure(cell = isSmall ? 0.058 : 0.052, { sits = false } = {}) {
  const cloth = (x, y, z) => {
    const t = Math.min(1, Math.max(0, (1.0 - y) / 0.52));
    const fold = 0.012 * Math.sin(Math.atan2(x, z) * 9) * t;
    return Math.max(egg(x, y - 0.72, z, 0.205 + 0.05 * t + fold, 0.62, 0.16 + 0.06 * t + fold) , 0.47 - y, y - 1.0);
  };
  const body = (x, y, z) => {
    const mx = Math.abs(x);
    let d = limb(mx, y, z, 0.085, 0.86, 0, 0.1, 0.44, 0.012, 0.088, 0.06);
    d = blend(d, limb(mx, y, z, 0.1, 0.44, 0.012, 0.105, 0.07, -0.02, 0.062, 0.042), 0.04);
    d = blend(d, limb(mx, y, z, 0.105, 0.04, -0.03, 0.125, 0.03, 0.13, 0.042, 0.034), 0.04);
    d = blend(d, egg(x, y - 1.0, z, 0.165, 0.17, 0.12), 0.08);
    d = blend(d, egg(x, y - 1.24, z - 0.01, 0.185, 0.2, 0.125), 0.1);
    d = blend(d, limb(mx, y, z, 0.05, 1.4, -0.01, 0.17, 1.37, -0.01, 0.06, 0.062), 0.06);
    d = blend(d, limb(x, y, z, 0, 1.38, -0.01, 0, 1.52, 0.005, 0.056, 0.05), 0.04);
    return Math.min(d, cloth(x, y, z));
  };
  const head = (x, y, z) => blend(egg(x, y - 1.63, z - 0.015, 0.098, 0.125, 0.11), ball(x, y - 1.58, z - 0.085, 0.024), 0.05);
  const hair = (x, y, z) => blend(Math.max(egg(x, y - 1.655, z + 0.012, 0.116, 0.122, 0.122), 1.6 - y - 0.12 * Math.max(0, -z) * 5 + Math.max(0, z) * 0.9), ball(x, y - 1.74, z + 0.09, 0.05), 0.05);
  const wreath = (x, y, z) => Math.hypot(Math.hypot(x, z + 0.005) - 0.118, y - 1.69 - z * 0.25) - 0.021 - 0.01 * Math.sin(Math.atan2(x, z) * 15);
  const arm = (x, y, z) => blend(limb(x, y, z, 0.2, 1.36, -0.01, 0.255, 1.08, -0.02, 0.05, 0.04), blend(limb(x, y, z, 0.255, 1.08, -0.02, 0.275, 0.83, 0.05, 0.042, 0.031), egg(x - 0.28, y - 0.76, z - 0.07, 0.026, 0.062, 0.036), 0.03), 0.03);
  // Hair that falls over the shoulders, for those who wear it long
  const long = (x, y, z) => Math.max(blend(egg(x, y - 1.5, z + 0.085, 0.115, 0.26, 0.055), egg(x, y - 1.66, z + 0.03, 0.12, 0.12, 0.115), 0.05), z - 0.035);
  const part = (far, a, b, tone, set, size = cell) => ({ geometry: skin(far, a, b, size, tone), set });
  const torso = skin(body, [-0.33, -0.02, -0.3], [0.33, 1.56, 0.32], cell, (x, y, z) => (cloth(x, y, z) < 0.014 ? CLOTH : SKIN));
  const right = skin(arm, [0.12, 0.66, -0.12], [0.36, 1.46, 0.16], cell * 0.62, () => SKIN);
  const left = right.clone();
  left.scale(-1, 1, 1);
  left.index.array.reverse();
  const n = left.getAttribute("normal");
  void n;
  return join([
    { geometry: torso, set: { part: 0 } },
    { geometry: right, set: { part: 1 } },
    { geometry: left, set: { part: 2 } },
    part(head, [-0.14, 1.46, -0.14], [0.14, 1.8, 0.16], () => SKIN, { part: 3 }, cell * 0.62),
    part(hair, [-0.16, 1.5, -0.18], [0.16, 1.84, 0.16], () => HAIR, { part: 3 }, cell * 0.62),
    part(long, [-0.17, 1.2, -0.18], [0.17, 1.82, 0.08], () => HAIR, { part: 4 }, cell * 0.7),
    part(wreath, [-0.17, 1.6, -0.18], [0.17, 1.78, 0.18], () => WREATH, { part: 3 }, cell * 0.55),
  ], { part: 1 });
}

export const TONES = [[0.86, 0.16, 0.10], [0.95, 0.58, 0.06], [0.05, 0.36, 0.66], [0.10, 0.52, 0.34], [0.80, 0.22, 0.45], [0.46, 0.24, 0.66], [0.93, 0.86, 0.70], [0.04, 0.55, 0.60]];
const SKINS = [[0.36, 0.19, 0.105], [0.43, 0.235, 0.13], [0.30, 0.155, 0.085], [0.49, 0.28, 0.16]];

/** act: how far the arms are up (0 to 1), where the head looks (radians), how deep it nods, how much light the person has. */
export function createFolk(count) {
  const look = [];
  for (let i = 0; i < count; i++) look.push(...TONES[i % TONES.length].map((v) => v * (0.85 + random() * 0.3)), random());
  const face = [];
  for (let i = 0; i < count; i++) face.push(...SKINS[Math.floor(random() * SKINS.length)], random());
  const geometry = figure();
  const attribute = (name, data, size) => geometry.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(data), size));
  attribute("wear", look, 4);
  attribute("face", face, 4);
  attribute("act", new Array(count * 4).fill(0), 4);
  attribute("kind", new Array(count).fill([0, 0, 0, 0.8]).flat(), 4);
  attribute("form", new Array(count).fill([0, 1, 1, 0]).flat(), 4);
  const mesh = new THREE.InstancedMesh(geometry, matter({
    head: `
attribute float part;
attribute vec4 wear, face, act;
attribute vec4 kind;
attribute vec4 form;
varying_ vec4 wear_, face_; varying_ float glow_, grey_;`,
    vertex: `// kind: grey hair, bent back, sitting, how far the left arm goes with the right. form: long hair, broad, large head, stride
grey_ = kind.x; wear_ = wear; face_ = face; glow_ = act.w; tint = color;
float s = face.w * 40.;
if (part > .5 && part < 2.5) { // an arm turns at the shoulder and bends as it rises
  float side = part < 1.5 ? 1. : -1.; float up = act.x * (part < 1.5 ? 1. : kind.w) + .035 * sin(time * 1.3 + s);
  up += act.x * .22 * sin(time * 5.2 + s + side); vec3 o = vec3(side * .2, 1.36, -.01);
  float bend = smoothstep(1.12, 1.02, p.y) * act.x * (part < 1.5 ? 1. : kind.w) * .9; vec3 e = vec3(side * .255, 1.08, -.02);
  mat3 b = mat3(1.,0.,0., 0.,cos(bend),-sin(bend), 0.,sin(bend),cos(bend)); p = b * (p - e) + e; n = b * n;
  float a = up * 1.75, w = side * up * .45;
  mat3 r = mat3(1.,0.,0., 0.,cos(a),-sin(a), 0.,sin(a),cos(a)); mat3 q = mat3(cos(w),sin(w),0., -sin(w),cos(w),0., 0.,0.,1.);
  p = q * r * (p - o) + o; n = q * r * n;
} else if (part > 2.5) {
  float y = act.y; vec3 o = vec3(0., 1.52, 0.); float k = act.z * .5 + .03 * sin(time * .7 + s);
  mat3 r = mat3(cos(y),0.,-sin(y), 0.,1.,0., sin(y),0.,cos(y)); mat3 q = mat3(1.,0.,0., 0.,cos(k),sin(k), 0.,-sin(k),cos(k));
  p = r * q * ((p - o) * form.z) + o; n = r * q * n; if (part > 3.5 && form.x < .5) p = o;
}
if (part < 2.5) p.xz *= form.y;
{ // an old back
  float w = kind.y * smoothstep(.82, 1.15, p.y); vec3 o = vec3(0., .95, 0.); mat3 r = mat3(1.,0.,0., 0.,cos(w),sin(w), 0.,-sin(w),cos(w)); p = r * (p - o) + o; n = r * n;
}
if (kind.z > .5) { // on the ground, with the legs crossed
  float d = .86 - p.y, side = clamp(p.x * 9., -1., 1.);
  if (part < .5 && d > 0.) { float up_ = min(d, .44), low_ = max(d - .44, 0.); p = vec3(p.x * .8 + side * (up_ * .44 - low_ * .78), .27 - .34 * up_ + p.z * .85 + .03, p.z * .3 + up_ * .78 - low_ * .16); n = normalize(n * .6 + vec3(0., .8, .2)); }
  else p.y -= .60;
} else if (part < .5 && p.y < .86) p.z += form.w * sin(time * 11. + s) * sign(p.x) * (.86 - p.y) * .62;
p.x += .018 * sin(time * .9 + s) * p.y; p.z += .012 * sin(time * 1.1 + s * 2.) * p.y;`,
    fragment: `float t = tone.r;
if (t < .5) { c = face_.rgb; shine = .35; soft = .12;
  if (loc.y > 1.54 && loc.z > .05) { vec2 e = vec2(abs(loc.x), loc.y); // eyes and a mouth, no more
    c *= 1. - .85 * smoothstep(.016, .010, length((e - vec2(.037, 1.642)) * vec2(1., .8))); c = mix(c, c * vec3(.62, .36, .34), smoothstep(.008, .004, abs(loc.y - 1.580 - loc.x * loc.x * 7.)) * smoothstep(.036, .028, e.x)); } }
else if (t < 1.5) { c = mix(vec3(dot(wear_.rgb, vec3(.3, .5, .2))), wear_.rgb, .74) * .86; float band = fract(loc.y * 9. + wear_.w); float weave = .86 + .14 * sin(loc.y * 260.) * sin(atan(loc.x, loc.z) * 60.);
  c = mix(c, wear_.w > .5 ? vec3(.92, .86, .72) : c * .35, step(.72, band) * step(.35, wear_.w)); c *= weave; soft = .12; }
else if (t < 2.5) { c = mix(vec3(.018, .014, .013), vec3(.46, .44, .41), grey_); shine = .35; }
else { c = mix(vec3(.95, .82, .30), vec3(.95, .35, .20), step(.6, wear_.w)); c = mix(c, vec3(.14, .34, .10), step(.45, fract(atan(loc.x, loc.z) * 2.4))); soft = .4; if (face_.w > .55) c = mix(vec3(.018, .014, .013), vec3(.46, .44, .41), grey_); }
self *= .72 + .28 * smoothstep(.2, 1.3, loc.y);
glow = wear_.rgb * glow_ * .55 * (.3 + pow(1. - max(dot(n, normalize(eye - at)), 0.), 2.));`,
  }), count);
  mesh.frustumCulled = false;
  const act = geometry.getAttribute("act");
  const [kind, form] = [geometry.getAttribute("kind"), geometry.getAttribute("form")];
  const places = [];
  const m = new THREE.Matrix4();
  const [q, at, size, up] = [new THREE.Quaternion(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(0, 1, 0)];
  return {
    mesh,
    tone: (i) => [look[i * 4], look[i * 4 + 1], look[i * 4 + 2]],
    face: (i) => [face[i * 4], face[i * 4 + 1], face[i * 4 + 2]],
    /** Where the right hand of somebody is. */
    hand(i, out) {
      const { x, y, z, turn, tall, arms } = places[i];
      const bend = arms * 0.9;
      const [a, w] = [arms * 1.75, arms * 0.45];
      out.set(0.275, 0.79, 0.06).sub(size.set(0.255, 1.08, -0.02));
      out.set(out.x, out.y * Math.cos(bend) + out.z * Math.sin(bend), -out.y * Math.sin(bend) + out.z * Math.cos(bend)).add(size).sub(size.set(0.2, 1.36, -0.01));
      out.set(out.x, out.y * Math.cos(a) + out.z * Math.sin(a), -out.y * Math.sin(a) + out.z * Math.cos(a));
      out.set(out.x * Math.cos(w) - out.y * Math.sin(w), out.x * Math.sin(w) + out.y * Math.cos(w), out.z).add(size).multiplyScalar(tall);
      return out.applyAxisAngle(up, turn).add(size.set(x, y, z));
    },
    /** What does not change about somebody. */
    is(i, { grey = 0, bent = 0, sits = 0, left = 0.8, long = 0, broad = 1, head = 1 }) {
      kind.setXYZW(i, grey, bent, sits, left);
      form.setXYZW(i, long, broad, head, 0);
      kind.needsUpdate = form.needsUpdate = true;
    },
    stride(i, k) {
      if (form.getW(i) === k) return;
      form.setW(i, k);
      form.needsUpdate = true;
    },
    set(i, x, y, z, turn, tall = 1, [arms = 0, yaw = 0, nod = 0, glow = 0] = []) {
      places[i] = { x, y, z, turn, tall, arms };
      mesh.setMatrixAt(i, m.compose(at.set(x, y, z), q.setFromAxisAngle(up, turn), size.setScalar(tall)));
      act.setXYZW(i, arms, yaw, nod, glow);
      mesh.instanceMatrix.needsUpdate = act.needsUpdate = true;
    },
  };
}

/** What hangs over the heads. */
export function createPictures(count) {
  const g = new THREE.InstancedBufferGeometry();
  const plane = new THREE.PlaneGeometry(2, 2);
  g.index = plane.index;
  for (const name of ["position", "normal"]) g.setAttribute(name, plane.getAttribute(name));
  g.instanceCount = count;
  const own = {};
  for (const [name, size] of [["spot", 4], ["tint", 4], ["flesh", 4], ["sway", 2]]) g.setAttribute(name, (own[name] = new THREE.InstancedBufferAttribute(new Float32Array(count * size), size)));
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: { ...world, warm: { value: 0 } },
    side: THREE.DoubleSide,
    vertexShader: `attribute vec4 spot, tint, flesh; attribute vec2 sway; uniform float time; varying float has_; varying vec2 u; varying vec4 tint_, flesh_; varying float turn_; uniform float isShade;
void main(){
  // tint.w turns the medal, flesh.w is 1 for the hand of a liar
  u = position.xy; tint_ = tint; flesh_ = flesh; turn_ = cos(tint.w * 3.14159);
  vec4 v = viewMatrix * vec4(spot.xyz, 1.);
  float lies = step(.5, flesh.w), s = spot.x * 7. + spot.z * 3.; has_ = sway.y;
  float roll = sway.x + lies * ${isCalm ? "0." : ".20"} * sin(time * 15. + s), size = spot.w * (1. + .30 * lies + .34 * has_);
  vec2 q = vec2(position.x * abs(turn_), position.y); q = mat2(cos(roll), sin(roll), -sin(roll), cos(roll)) * q;
  v.xy += q * size * 1.12 + lies * ${isCalm ? "0." : ".07"} * spot.w * vec2(sin(time * 37. + s), cos(time * 31. + s * 2.)); v.z += spot.w * position.x * sin(tint.w * 3.14159);
  gl_Position = isShade > .5 || spot.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * v;
  gl_Position.z -= lies * .01 * gl_Position.w; // nobody stands in front of a lie
}`,
    fragmentShader: `varying vec2 u; varying vec4 tint_, flesh_; varying float turn_, has_; uniform sampler2D noise; uniform float warm;
float oval(vec2 p, vec2 r){ return length(p / r) - 1.; }
float stick(vec2 p, vec2 a, vec2 b, float r){ vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)) - r; }
void main(){
  vec2 p = u * 1.12; float a = atan(p.y, p.x), r = length(p), n = texture2D(noise, p * .35 + tint_.xy).r;
  float outer = .97 + .025 * sin(a * 3. + 1.) + .015 * sin(a * 7.), inner = .60;
  if (flesh_.w > .5) { // a word that is not true has thorns, no ring
    float spike = abs(fract(a / 6.28318 * 11. + .5) - .5) * 2.; outer = mix(1.08, .66, pow(spike, .8)); inner = .54;
  }
  if (r > outer) discard;
  vec3 stone = mix(vec3(.60, .50, .36), vec3(.80, .74, .60), n);
  float mid = (inner + outer) * .5, side = (r - mid) / (outer - inner) * 2.;
  vec2 to = p / max(r, .001) * side; stone *= .78 + .42 * dot(to, normalize(vec2(-.4, .8))) * abs(side) + .1;
  vec3 back = tint_.rgb * (1.05 + .5 * (p.y + .3));
  vec3 c;
  if (flesh_.w < .5) { // whoever has it, to the shoulders
    c = back * 1.25 + .10;
    float body = oval(p - vec2(0., -.72), vec2(.42, .52)), head = oval(p - vec2(0., .06), vec2(.185, .225)), hair = oval(p - vec2(0., .13), vec2(.215, .22));
    c = mix(c, flesh_.rgb * 1.5, step(body, 0.)); c = mix(c, vec3(.02), step(hair, 0.) * step(.06, p.y + abs(p.x) * .2)); c = mix(c, flesh_.rgb * 1.7, step(head, 0.) * step(p.y, .16));
  } else { // a hand that says: mine
    c = vec3(.055, .02, .10); vec2 q = p + vec2(0., .04);
    float d = min(oval(q - vec2(0., -.14), vec2(.24, .25)) * .22, stick(q, vec2(-.15, .0), vec2(-.21, .30), .05));
    d = min(d, stick(q, vec2(-.05, .05), vec2(-.07, .42), .052)); d = min(d, stick(q, vec2(.06, .05), vec2(.08, .40), .05)); d = min(d, stick(q, vec2(.16, .0), vec2(.22, .28), .045)); d = min(d, stick(q, vec2(.16, -.2), vec2(.36, .02), .052));
    c = mix(c, vec3(1., .92, .85), smoothstep(.012, -.012, d)); stone *= vec3(.55, .48, .62);
  }
  if (flesh_.w > .5) c = mix(c, mix(vec3(.10, .025, .16), vec3(1., .90, .82), smoothstep(outer - .085, outer - .06, r)), smoothstep(inner - .02, inner + .02, r));
  else { c = mix(c, stone, smoothstep(inner - .02, inner + .02, r)); c = mix(c, vec3(1.25, .86, .30), has_ * smoothstep(outer - .16, outer - .13, r)); }
  c *= 1. - .55 * smoothstep(.05, .0, abs(r - inner - .01)) ;
  gl_FragColor = vec4(c * (1. + warm), 1.);
}`,
  }));
  mesh.frustumCulled = false;
  return {
    mesh,
    set(i, x, y, z, size, tint, flesh, turn, isLie, roll = 0, has = 0) {
      own.sway.setXY(i, roll, has);
      own.sway.needsUpdate = true;
      own.spot.setXYZW(i, x, y, z, size);
      own.tint.setXYZW(i, ...tint, turn);
      own.flesh.setXYZW(i, ...flesh, isLie ? 1 : 0);
      own.spot.needsUpdate = own.tint.needsUpdate = own.flesh.needsUpdate = true;
    },
  };
}
