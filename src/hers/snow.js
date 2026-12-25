// The field in the moon: snow that keeps every step, the houses around it, the wood and the mountain behind.
import { guest, lampsFor, live } from "./folk.js";
import { isPhone, isPlain, newSet, pixelsOf, renderer, THREE, time } from "./lens.js";

export const MOON = new THREE.Vector3(-0.6, 0.44, -0.66).normalize();
const SPAN = 64; // metres that keep their prints
const HOUSES = 9;

/** The lie of the land, the same in the picture and for the feet. */
export function ground(x, z) {
  const r = Math.hypot(x, z * 1.1);
  const t = Math.min(1, Math.max(0, (r - 25) / 85));
  return 0.17 * Math.sin(x * 0.21 + 1) * Math.cos(z * 0.17) + 0.08 * Math.sin(x * 0.43 + z * 0.31) + 0.035 * Math.sin(z * 0.9 - x * 0.6) + t * t * (3 - 2 * t) * (15 + 7 * Math.sin(x * 0.05) + 8 * Math.sin(z * 0.045 + 1));
}
const GROUND = `
float ground(vec2 p){ float r = length(p * vec2(1., 1.1)), t = clamp((r - 25.) / 85., 0., 1.);
  return .17 * sin(p.x * .21 + 1.) * cos(p.y * .17) + .08 * sin(p.x * .43 + p.y * .31) + .035 * sin(p.y * .9 - p.x * .6) + t * t * (3. - 2. * t) * (15. + 7. * sin(p.x * .05) + 8. * sin(p.y * .045 + 1.)); }`;
const SPARKLE = `
// Crystals: each has a facet of its own that flashes when the moon stands right for the eye.
float flash(vec2 q, vec3 v, float cell){
  vec2 c = q / cell, id = floor(c); vec3 h = hash3(id + cell * 71.); vec2 o = fract(c) - .5 - (h.xy - .5) * .6;
  float turn = sin(dot(v, (hash3(id + 9.) * 2. - 1.)) * 34. + h.z * 6.2832 + time * .25 * h.x);
  return smoothstep(.34, .06, length(o)) * smoothstep(.965, 1., turn) * step(.62, h.y) * (.25 + 1.1 * h.x * h.x);
}
vec3 sparkle(vec2 q, vec3 v, float far, float lit){
  float l = log2(far * .0024 + .003), f = fract(l), a = exp2(floor(l));
  float s = flash(q, v, a) * (1. - f) + flash(q, v, a * 2.) * f;
  vec3 h = hash3(floor(q / a)); return s * lit * mix(vec3(1.), h * 1.6 + .2, .35);
}`;

const lathe = (points, round = 24) => new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), round);
/** Several shapes in one, each moved first. */
function join(parts) {
  const at = [];
  const normal = [];
  const uv = [];
  const faces = [];
  for (const part of parts) {
    const from = at.length / 3;
    at.push(...part.attributes.position.array);
    normal.push(...part.attributes.normal.array);
    uv.push(...part.attributes.uv.array);
    const index = part.index ? part.index.array : Array.from({ length: part.attributes.position.count }, (_, i) => i);
    for (const i of index) faces.push(i + from);
  }
  const all = new THREE.BufferGeometry();
  all.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  all.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  all.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  all.setIndex(faces);
  return all;
}

/** Who stands behind a window: soft shapes on the light. One picture with 4 x 2 of them. */
const shades = (() => {
  const canvas = Object.assign(document.createElement("canvas"), { width: 1024, height: 512 });
  const pen = canvas.getContext("2d");
  pen.fillStyle = "#000";
  pen.fillRect(0, 0, 1024, 512);
  pen.fillStyle = pen.strokeStyle = "#fff";
  pen.lineCap = pen.lineJoin = "round";
  pen.filter = "blur(2.5px)";
  const cell = (i, draw) => {
    pen.save();
    pen.beginPath();
    pen.rect((i % 4) * 256, Math.floor(i / 4) * 256, 256, 256);
    pen.clip();
    pen.translate((i % 4) * 256, Math.floor(i / 4) * 256);
    draw();
    pen.restore();
  };
  const disc = (x, y, a, b = a, turn = 0) => (pen.beginPath(), pen.ellipse(x, y, a, b, turn, 0, 7), pen.fill());
  const bust = (x, y, k, wide = 1) => {
    disc(x, y, 30 * k, 36 * k);
    pen.fillRect(x - 12 * k, y + 20 * k, 24 * k, 40 * k);
    pen.beginPath();
    pen.moveTo(x - 66 * k * wide, 262);
    pen.bezierCurveTo(x - 72 * k * wide, y + 74 * k, x - 40 * k, y + 56 * k, x, y + 50 * k);
    pen.bezierCurveTo(x + 40 * k, y + 56 * k, x + 72 * k * wide, y + 74 * k, x + 66 * k * wide, 262);
    pen.fill();
  };
  const line = (width, ...points) => { pen.lineWidth = width; pen.beginPath(); points.forEach(([x, y], i) => (i ? pen.lineTo(x, y) : pen.moveTo(x, y))); pen.stroke(); };
  cell(0, () => { bust(128, 92, 1.15); disc(128, 48, 20, 17); }); // a woman with a bun, looking
  cell(1, () => { bust(128, 96, 1.2, 1.15); pen.fillRect(84, 60, 88, 10); pen.fillRect(98, 34, 60, 30); }); // a man with a hat, looking
  cell(2, () => { bust(104, 104, 1); disc(182, 176, 44, 17, -0.5); line(20, [120, 176], [170, 196]); }); // somebody with a loaf
  cell(3, () => { bust(96, 84, 1); disc(182, 158, 22, 25); pen.beginPath(); pen.ellipse(182, 232, 40, 52, 0, 0, 7); pen.fill(); }); // a mother and a child
  cell(4, () => { bust(120, 108, 1.05); pen.save(); pen.translate(186, 186); pen.rotate(-0.25); pen.fillRect(-34, -24, 68, 46); pen.restore(); }); // somebody reads
  cell(5, () => { bust(82, 100, 0.95); bust(178, 92, 1); }); // two
  cell(6, () => { bust(120, 116, 1); line(16, [70, 178], [44, 120], [52, 70]); disc(54, 62, 12); }); // somebody waves
  cell(7, () => { pen.fillRect(40, 190, 176, 12); disc(128, 168, 30, 24); line(6, [152, 158], [176, 150]); disc(84, 178, 12, 14); }); // a teapot
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  return texture;
})();

/** Signs over the doors, cut out of iron. */
function signOf(kind) {
  const canvas = Object.assign(document.createElement("canvas"), { width: 256, height: 256 });
  const pen = canvas.getContext("2d");
  pen.strokeStyle = pen.fillStyle = "#fff";
  pen.lineCap = pen.lineJoin = "round";
  const line = (width, ...points) => { pen.lineWidth = width; pen.beginPath(); points.forEach(([x, y], i) => (i ? pen.lineTo(x, y) : pen.moveTo(x, y))); pen.stroke(); };
  if (kind === "doctor") {
    line(13, [128, 34], [128, 226]);
    pen.lineWidth = 15;
    pen.beginPath();
    for (let i = 0; i <= 60; i++) { const t = i / 60; const x = 128 + Math.sin(t * 9.4 + 0.4) * (46 - t * 22); pen.lineTo(x, 62 + t * 140); }
    pen.stroke();
    pen.beginPath(); pen.ellipse(150, 58, 20, 12, -0.4, 0, 7); pen.fill();
    pen.beginPath(); pen.arc(128, 32, 12, 0, 7); pen.fill();
  }
  if (kind === "law") {
    line(12, [128, 40], [128, 212]); line(12, [84, 216], [172, 216]); line(11, [48, 72], [208, 72]);
    for (const x of [48, 208]) { line(5, [x, 72], [x - 30, 148]); line(5, [x, 72], [x + 30, 148]); pen.beginPath(); pen.arc(x, 148, 34, 0, Math.PI); pen.fill(); }
    pen.beginPath(); pen.arc(128, 40, 13, 0, 7); pen.fill();
  }
  if (kind === "bread") {
    pen.lineWidth = 34; pen.beginPath(); pen.moveTo(128, 196); pen.bezierCurveTo(20, 150, 40, 40, 128, 108); pen.bezierCurveTo(216, 40, 236, 150, 128, 196); pen.stroke(); line(24, [92, 130], [150, 200]); line(24, [164, 130], [106, 200]);
  }
  if (kind === "shoes") {
    for (const [x, y, k] of [[86, 96, 1], [150, 130, 1]]) { pen.save(); pen.translate(x, y); pen.scale(k, k); pen.beginPath(); pen.moveTo(-26, -46); pen.lineTo(22, -46); pen.bezierCurveTo(22, -8, 30, 0, 58, 8); pen.bezierCurveTo(80, 18, 72, 44, 50, 44); pen.lineTo(-18, 44); pen.bezierCurveTo(-38, 44, -30, 0, -26, -46); pen.fill(); pen.restore(); }
  }
  if (kind === "seal") {
    pen.beginPath();
    for (let i = 0; i < 8; i++) { const r = i % 2 ? 24 : 104; const a = (i * Math.PI) / 4; pen.lineTo(128 + Math.sin(a) * r, 128 - Math.cos(a) * r); }
    pen.fill();
    pen.lineWidth = 9; pen.beginPath(); pen.arc(128, 128, 116, 0, 7); pen.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  return texture;
}

export function makeField() {
  const moonCamera = new THREE.OrthographicCamera(-38, 38, 38, -38, 1, 190);
  const area = new THREE.Vector4(0, 0, 38, 0);
  const winAt = Array.from({ length: HOUSES }, () => new THREE.Vector4(0, -90, 0, 1));
  const winTo = Array.from({ length: HOUSES }, () => new THREE.Vector4(0, 1, 1, 1));
  const winIs = Array.from({ length: HOUSES }, () => new THREE.Vector3());
  const trace = new THREE.WebGLRenderTarget(isPhone || isPlain ? 3072 : 4096, isPhone || isPlain ? 3072 : 4096, { type: THREE.HalfFloatType, format: THREE.RedFormat, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
  trace.texture.anisotropy = 8;
  const field = newSet({
    key: {
      camera: moonCamera, pixels: pixelsOf(3072), at: new THREE.Vector4(MOON.x, MOON.y, MOON.z, 0), is: new THREE.Vector3(0.62, 0.8, 1.0).multiplyScalar(0.60), soft: 0.0035, bias: 0.05,
      aim(camera) {
        const half = area.z;
        Object.assign(camera, { left: -half, right: half, top: half, bottom: -half });
        camera.updateProjectionMatrix();
        camera.position.set(area.x + MOON.x * 95, MOON.y * 95, area.y + MOON.z * 95);
        camera.up.set(0, 1, 0);
        camera.lookAt(area.x, 0, area.y);
      },
    },
    glow: [0.34, 0.7, 0.95],
    uniforms: {
      trace: { value: trace.texture }, fill: { value: 0 }, winAt: { value: winAt }, winTo: { value: winTo }, winIs: { value: winIs }, glint: { value: 1 },
    },
    air: `
const vec3 MOON = vec3(${MOON.x.toFixed(5)}, ${MOON.y.toFixed(5)}, ${MOON.z.toFixed(5)});
uniform vec4 winAt[${HOUSES}], winTo[${HOUSES}]; uniform vec3 winIs[${HOUSES}];
vec3 skyAt(vec3 d){
  float y = max(d.y, 0.), a = max(dot(d, MOON), 0.);
  vec3 c = mix(vec3(.115,.185,.36), vec3(.016,.034,.098), smoothstep(-.02, .55, y));
  return c + vec3(.24,.34,.55) * pow(a, 7.) * .42 + vec3(.6,.75,1.) * pow(a, 90.) * .35;
}
// What falls out of the windows: the pane thrown onto the snow, with the cross of its bars, softer the farther it lies.
vec3 panes(vec3 p, vec3 n){
  vec3 sum = vec3(0.);
  for (int i = 0; i < ${HOUSES}; i++) {
    vec3 q = p - winAt[i].xyz; vec3 to = vec3(winTo[i].x, 0., winTo[i].y), side = vec3(to.z, 0., -to.x);
    float out_ = dot(q, to); float near_ = 1. - smoothstep(60., 110., dot(q, q)); if (out_ < .01 || near_ <= 0.) continue;
    float x = dot(q, side); vec3 lamp = vec3(0., .55, -1.35); // it burns behind the pane and a little above
    float t = -lamp.z / (out_ - lamp.z); vec2 h = vec2(mix(lamp.x, x, t), mix(lamp.y, q.y, t));
    float b = .035 + .055 * out_; vec2 w = winTo[i].zw;
    float in_ = smoothstep(w.x + b, w.x - b, abs(h.x)) * smoothstep(w.y + b, w.y - b, abs(h.y));
    float bars = (1. - .75 * exp(-pow(h.x / (.045 + b * .3), 2.))) * (1. - .75 * exp(-pow((h.y - .12) / (.045 + b * .3), 2.)));
    float d = length(vec3(x, q.y - lamp.y, out_ - lamp.z));
    vec3 l = normalize(winAt[i].xyz + to * lamp.z + vec3(0., lamp.y, 0.) - p);
    sum += winIs[i] * (in_ * bars * 7.5 + .55 * smoothstep(0., 1.5, out_)) * (max(dot(n, l), 0.) * .8 + .2) * near_ / (1.6 + d * d);
  }
  return sum;
}
vec3 around(vec3 p, vec3 n){
  vec3 c = mix(vec3(.026,.045,.105), vec3(.044,.084,.215), n.y * .5 + .5);
  c += vec3(.05,.08,.15) * max(dot(n, normalize(vec3(MOON.x, .1, MOON.z))), 0.);
  return c + panes(p, n);
}
vec3 mirror(vec3 p, vec3 r, float rough){ return mix(skyAt(r), vec3(.05,.08,.16), smoothstep(.05, -.15, r.y)); }
vec3 veil(vec3 c, vec3 p){
  vec3 v = p - eye; float d = length(v); vec3 r = v / d;
  float low = exp(-max(p.y, 0.) * .10);
  float a = 1. - exp(-pow(d / 185., 1.6) * (.30 + .75 * low));
  vec3 fog = mix(vec3(.075,.125,.265), skyAt(normalize(vec3(r.x, .03, r.z))), .75);
  return mix(c, fog, a);
}`,
  });
  const { many, stuff, paint, thing } = field;
  field.camera.near = 0.5;
  field.camera.far = 1200;
  field.area = area;

  // ------------------------------------------------------------------------------------------------------- the snow
  const TRACE = `
uniform sampler2D trace; uniform float fill, glint;
float pressed(vec2 p, float soft){ return textureLod(trace, vec2(p.x / ${SPAN}. + .5, .5 - p.y / ${SPAN}.), soft + fill * 5.5).r * (1. - smoothstep(.35, 1., fill)); }`;
  const N = isPhone ? 200 : 280;
  const land = new THREE.PlaneGeometry(2, 2, N, N).rotateX(-Math.PI / 2);
  const at = land.attributes.position;
  for (let i = 0; i < at.count; i++) for (const k of ["X", "Z"]) { const v = at[`get${k}`](i); at[`set${k}`](i, Math.sign(v) * (Math.abs(v) * 26 + Math.abs(v) ** 5 * 240)); }
  const snowSurface = `
vec2 q = P.xz; float d = length(eye - P); vec3 v = (eye - P) / d; float k = .06;
vec2 g = vec2(ground(q + vec2(k, 0.)) - ground(q - vec2(k, 0.)), ground(q + vec2(0., k)) - ground(q - vec2(0., k))) / (2. * k);
// Wind has combed it, and it lies in soft cushions.
vec2 w = mat2(.86, .5, -.5, .86) * q; float e = .012;
float r0 = n1(w * vec2(.10, .34) * .32), r1 = n1(w * vec2(.10, .34) * .32 + vec2(e, 0.)), r2 = n1(w * vec2(.10, .34) * .32 + vec2(0., e));
float c0 = n4(q * .021).g, c1 = n4(q * .021 + vec2(e, 0.)).g, c2 = n4(q * .021 + vec2(0., e)).g;
g += (vec2(r1 - r0, r2 - r0) * 1.05 + vec2(c1 - c0, c2 - c0) * 1.6) * smoothstep(130., 20., d);
float grain = smoothstep(26., 4., d); g += (hash3(floor(q * 90.)).xy - .5) * .16 * grain + (vec2(n1(q * .9), n4(q * .9 + 4.).b) - .5) * .10;
float hole = 0., own = 1., deep = 0.;
if (max(abs(q.x), abs(q.y)) < ${SPAN / 2 - 1}.) {
  float lod = max(0., log2(d * .0011 / (${SPAN}. / 4096.))), t = ${(SPAN / 4096).toFixed(5)} * exp2(lod) * 1.2;
  hole = pressed(q, lod);
  vec2 a = vec2(pressed(q + vec2(t, 0.), lod) - pressed(q - vec2(t, 0.), lod), pressed(q + vec2(0., t), lod) - pressed(q - vec2(0., t), lod)) / (2. * t);
  g += a * 1.15;
  // The moon stands low: the rim of a print throws a long blue shadow into it.
  float rise = .60; vec2 dir = normalize(MOON.xz);
  for (int i = 1; i <= 9; i++) { float s_ = float(i) * .045; float up = pressed(q + dir * s_, lod) - hole - s_ * rise; own = min(own, 1. - smoothstep(.0, .035, up)); }
  deep = clamp(-hole * 7., 0., 1.);
}
s.n = normalize(vec3(-g.x, 1., -g.y));
s.color = mix(vec3(.80,.87,.96), vec3(.90,.94,.99), n1(q * .05));
s.rough = .75; s.soft = vec3(.10,.15,.24);
s.ao = 1. - .45 * deep;
float lit = open(P, vec3(0., 1., 0.), MOON) * own;
// Light wanders through snow: a print glows blue from inside.
s.glow = vec3(.010,.035,.10) * deep;
s.glow += sparkle(q, v, d, 1.) * vec3(.85,.93,1.) * (lit * 6. + .06) * glint * (1. - smoothstep(70., 160., d));
// The key light falls less into a print that lies in its own shadow.
s.color *= mix(vec3(.30,.38,.55), vec3(1.), own);
float fr = pow(1. - max(dot(v, vec3(0., 1., 0.)), 0.), 4.); s.glow += vec3(.30,.40,.60) * fr * lit * .10 * pow(max(dot(-v, MOON), 0.), 3.) * 3.;`;
  field.snow = thing(land, stuff({ more: [GROUND, SPARKLE, TRACE], shape: "p.y = ground(p.xz);", surface: snowSurface }), { shadow: false });
  field.snow.frustumCulled = false;

  /** Snow on things: roofs, walls, sills. Rounder than what is under it. */
  const cushion = stuff({ more: SPARKLE, surface: `
float d = length(eye - P); vec3 v = (eye - P) / d; vec2 q = P.xz + P.y * .7;
s.n = normalize(s.n + (vec3(n1(q * .16), n4(q * .16).g, n4(q * .16).b) - .5) * .45 + (hash3(floor(q * 60.)) - .5) * .10 * smoothstep(30., 6., d));
s.color = vec3(.84,.90,.97); s.rough = .75; s.soft = vec3(.10,.15,.24);
s.glow = sparkle(q, v, d, 1.) * vec3(.85,.93,1.) * (3. * step(.1, dot(s.n, MOON)) + .05);` });

  // ----------------------------------------------------------------------------------------------------- the prints
  const stampScene = new THREE.Scene();
  const stampCamera = new THREE.OrthographicCamera(-SPAN / 2, SPAN / 2, SPAN / 2, -SPAN / 2, -1, 1);
  const boot = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation,
    uniforms: { kind: { value: 0 }, seed: { value: 0 }, deep: { value: 1 } },
    vertexShader: "varying vec2 q; void main(){ q = position.xy * 2.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec2 q; uniform float kind, seed, deep;
float round_(vec2 p, vec2 c, vec2 r){ vec2 d = (p - c) / r; return (length(d) - 1.) * min(r.x, r.y); }
float h(vec2 p){ vec3 v = fract(vec3(p.xyx) * .1031); v += dot(v, v.yzx + 33.33); return fract((v.x + v.y) * v.z); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
void main(){
  float d;
  if (kind < .5) { // a boot: ball, heel and the waist between
    float a = round_(q, vec2(.02, .20), vec2(.30, .40)), b = round_(q, vec2(-.02, -.40), vec2(.24, .24));
    float k = clamp(.5 + .5 * (b - a) / .22, 0., 1.); d = mix(b, a, k) - .22 * k * (1. - k);
  } else d = length(q) - .30; // a stick
  d += (n(q * 5. + seed) - .5) * .07;
  float in_ = smoothstep(.035, -.10, d);
  float tread = kind < .5 ? smoothstep(.2, .8, sin(q.y * 30.) * .5 + .5) * smoothstep(-.02, -.12, d) * .13 : 0.;
  float rim = exp(-pow((d - .13) / .085, 2.)) * (.65 + .7 * n(q * 4. + seed + 9.)) * (.8 + .5 * smoothstep(-.6, .9, q.y));
  float crumbs = smoothstep(.72, .9, n(q * 13. + seed)) * exp(-pow((d - .24) / .14, 2.)) * .5;
  float high = (-in_ * (1. - tread) * .150 + (rim + crumbs) * .062) * deep;
  gl_FragColor = vec4(high * smoothstep(1., .82, max(abs(q.x), abs(q.y))), 0., 0., 1.);
}`,
  }));
  stampScene.add(boot);
  const marks = [];
  const nothing = new THREE.Scene();
  let isDirty = true;
  /** Presses a boot (kind 0) or a stick (kind 1) into the snow. */
  field.press = (x, z, turn, { kind = 0, size = 1, deep = 1 } = {}) => marks.push({ x, z, turn, kind, size, deep });
  field.smooth = () => { marks.length = 0; isDirty = true; };
  field.before = () => {
    if (!isDirty && !marks.length) return;
    const auto = renderer.autoClear;
    renderer.autoClear = false;
    renderer.setRenderTarget(trace);
    if (isDirty) renderer.clear();
    isDirty = false;
    trace.texture.generateMipmaps = false;
    while (marks.length) {
      const { x, z, turn, kind, size, deep } = marks.shift();
      boot.position.set(x, -z, 0);
      boot.rotation.z = turn;
      boot.scale.set((kind ? 0.32 : 0.62) * size, (kind ? 0.32 : 0.80) * size, 1);
      boot.material.uniforms.kind.value = kind;
      boot.material.uniforms.seed.value = (x * 7.3 + z * 3.1) % 50;
      boot.material.uniforms.deep.value = deep;
      if (!marks.length) trace.texture.generateMipmaps = true;
      renderer.render(stampScene, stampCamera);
    }
    renderer.setRenderTarget(trace);
    trace.texture.generateMipmaps = true;
    // Rendering nothing makes the smaller copies of the picture as well; far prints are read from those.
    renderer.render(nothing, stampCamera);
    renderer.autoClear = auto;
    renderer.setRenderTarget(null);
  };

  // ----------------------------------------------------------------------------------------------------- the houses
  const timber = (r, g, b) => stuff({ uniforms: { tone: { value: new THREE.Vector3(r, g, b) } }, more: "uniform vec3 tone;", surface: `
float side = abs(N.x) > abs(N.z) ? P.z : P.x; float row = floor(L.y * 3.4); float f = fract(L.y * 3.4);
float grain = n1(vec2(L.x + L.z, L.y * 9.) * .22 + row * .37);
s.color = tone * (.55 + .8 * grain) * (.8 + .4 * hash(vec2(row, 3.)));
s.n = normalize(s.n + vec3(0., (f - .5) * .9, 0.)); s.ao = smoothstep(0., .16, f) * smoothstep(1., .9, f) * .8 + .2; s.rough = .8;
// Snow has blown against the foot of the wall and holds on to the logs.
float snow = smoothstep(.75, .1, L.y + (n1(vec2(side, L.y) * .3) - .5) * 1.1) + smoothstep(.55, .85, f) * smoothstep(.35, .85, n1(vec2(side * .045 + row * .31, row * .13)) + (n1(vec2(side, L.y)) - .5) * .3) * .5;
s.color = mix(s.color, vec3(.82,.88,.96), clamp(snow, 0., 1.)); s.soft = vec3(.1,.13,.2) * clamp(snow, 0., 1.);` });
  const darkWood = stuff({ surface: "s.color = vec3(.075,.045,.030) * (.6 + .8 * n1(vec2(L.x + L.z, L.y) * .8)); s.rough = .7;" });
  const stone = stuff({ surface: "vec2 b = vec2(L.x + L.z, L.y * 2.2) * 2.2; b.x += floor(b.y) * .5; vec2 f = fract(b); s.color = vec3(.16,.13,.13) * (.6 + .7 * hash(floor(b))); s.ao = smoothstep(0., .12, f.x) * smoothstep(0., .16, f.y) * .7 + .3; s.rough = .9;" });
  const iron = stuff({ surface: "s.color = vec3(.03,.03,.035); s.rough = .5; s.metal = .5;" });
  const brassy = stuff({ surface: "s.color = vec3(.9,.6,.25); s.metal = 1.; s.rough = .3; s.glow = vec3(.12,.06,.02);" });
  const block = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);

  function roofShape(w, d, rise, thick, out, isRound) {
    const shape = new THREE.Shape();
    const half = w / 2 + out;
    const low = -out * (rise / (w / 2));
    if (isRound) {
      shape.moveTo(-half, low);
      shape.quadraticCurveTo(-half - 0.1, low + thick * 0.95, -half + 0.35, low + thick * 1.05 + 0.18);
      shape.quadraticCurveTo(-w * 0.2, rise * 0.62 + thick * 1.15, 0, rise + thick * 0.98);
      shape.quadraticCurveTo(w * 0.2, rise * 0.62 + thick * 1.15, half - 0.35, low + thick * 1.05 + 0.18);
      shape.quadraticCurveTo(half + 0.1, low + thick * 0.95, half, low);
      shape.lineTo(0, rise);
    } else {
      shape.moveTo(-half, low); shape.lineTo(0, rise); shape.lineTo(half, low); shape.lineTo(half, low - thick); shape.lineTo(0, rise - thick); shape.lineTo(-half, low - thick);
    }
    shape.closePath();
    const bevel = isRound ? { bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.12, bevelSegments: 5 } : { bevelEnabled: false };
    return new THREE.ExtrudeGeometry(shape, { depth: d, steps: isRound ? 6 : 1, curveSegments: 16, ...bevel }).translate(0, 0, -d / 2);
  }

  const smokes = [];
  function house(i, { wide = 5, deep = 4.6, high = 2.7, rise = 2.1, wood = [1, 1, 1], sign, window: [wx, wy, ww, wh] = [-1.05, 1.5, 1.35, 1.25], door = 1.35, light = [1.0, 0.56, 0.2], shade = 0, hollow = false, box = false }) {
    const one = new THREE.Group();
    const walls = timber(...wood);
    const front = deep / 2;
    if (box) thing(join([block(wide, high, 0.16, 0, high / 2, -front + 0.08), block(wide, high, 0.16, 0, high / 2, front - 0.08), block(0.16, high, deep, -wide / 2 + 0.08, high / 2, 0), block(0.16, high, deep, wide / 2 - 0.08, high / 2, 0)]), walls, { in: one });
    else if (!hollow) thing(block(wide, high, deep, 0, high / 2, 0), walls, { in: one });
    else {
      const [l, r, b, t] = [wx - ww / 2, wx + ww / 2, wy - wh / 2, wy + wh / 2];
      thing(join([block(wide, high, 0.16, 0, high / 2, -front + 0.08), block(0.16, high, deep, -wide / 2 + 0.08, high / 2, 0), block(0.16, high, deep, wide / 2 - 0.08, high / 2, 0),
        block(l + wide / 2, high, 0.16, (l - wide / 2) / 2, high / 2, front - 0.08), block(wide / 2 - r, high, 0.16, (r + wide / 2) / 2, high / 2, front - 0.08), block(ww, b, 0.16, wx, b / 2, front - 0.08), block(ww, high - t, 0.16, wx, (high + t) / 2, front - 0.08)]), walls, { in: one });
    }
    const gable = new THREE.Shape([new THREE.Vector2(-wide / 2, 0), new THREE.Vector2(wide / 2, 0), new THREE.Vector2(0, rise)]);
    // The roof hangs on its left eave, so that it can be opened like the lid of a box.
    const hinge = new THREE.Group();
    hinge.position.set(-wide / 2 - 0.45, high - 0.3, 0);
    one.add(hinge);
    const roof = new THREE.Group();
    roof.position.set(wide / 2 + 0.45, 0.3, 0);
    hinge.add(roof);
    thing(box ? join([0.05 - deep / 2, deep / 2 - 0.2].map((z) => new THREE.ExtrudeGeometry(gable, { depth: 0.15, bevelEnabled: false }).translate(0, 0, z))) : new THREE.ExtrudeGeometry(gable, { depth: deep - 0.1, bevelEnabled: false }).translate(0, 0, -deep / 2 + 0.05), walls, { in: roof });
    thing(roofShape(wide, deep + 0.9, rise, 0.14, 0.55, false), darkWood, { in: roof });
    thing(roofShape(wide, deep + 0.75, rise, 0.42, 0.5, true), cushion, { in: roof });
    // A dormant little window high in the gable.
    thing(block(0.62, 0.62, 0.1, 0, rise * 0.34, front + 0.02), darkWood, { in: roof });
    const stack = thing(block(0.62, 1.9, 0.62, wide * 0.24, rise * 0.62 + 0.55, -deep * 0.18), stone, { in: roof });
    thing(new THREE.SphereGeometry(0.46, 20, 12).scale(1, 0.42, 1), cushion, { at: [wide * 0.24, rise * 0.62 + 1.56, -deep * 0.18], in: roof });
    stack.name = "chimney";
    // The door, its step, the frame.
    thing(join([block(1.0, 1.95, 0.1, door, 1.0, front + 0.03), block(1.22, 0.12, 0.2, door, 2.04, front + 0.06), block(0.12, 2.0, 0.2, door - 0.56, 1.0, front + 0.06), block(0.12, 2.0, 0.2, door + 0.56, 1.0, front + 0.06), block(1.5, 0.16, 0.9, door, 0.08, front + 0.45), ...[-0.3, 0, 0.3].map((x) => block(0.26, 1.86, 0.06, door + x, 1.0, front + 0.09)), block(0.9, 0.12, 0.05, door, 0.45, front + 0.13)]), darkWood, { in: one });
    thing(new THREE.PlaneGeometry(0.34, 0.34), paint({ uniforms: { tone: { value: new THREE.Vector3(...light) } }, more: "uniform vec3 tone;", paint: "vec2 q = abs(U - .5); c = tone * 1.5 * smoothstep(.5, .4, max(q.x, q.y)) * (1. - .8 * smoothstep(.045, .02, min(q.x, q.y))); c = veil(c, P);" }), { at: [door, 1.55, front + 0.125], in: one, shadow: false });
    thing(new THREE.SphereGeometry(0.045, 12, 10), brassy, { at: [door - 0.36, 1.0, front + 0.17], in: one });
    thing(new THREE.SphereGeometry(0.5, 20, 10).scale(1.5, 0.16, 0.95), cushion, { at: [door, 0.15, front + 0.5], in: one });
    // The window: light with somebody in it, bars, a sill with snow.
    const own = { who: { value: shade }, here: { value: 0 }, lit: { value: 1 }, curtain: { value: 0.3 }, tone: { value: new THREE.Vector3(...light) }, shades: { value: shades } };
    if (!hollow) thing(new THREE.PlaneGeometry(ww, wh), paint({ uniforms: own, more: "uniform float who, here, lit, curtain; uniform vec3 tone; uniform sampler2D shades;", paint: `
vec2 u = U; float lamp = exp(-dot((u - vec2(.68,.72)) * vec2(1., 1.1), (u - vec2(.68,.72))) * 2.6);
c = tone * (.72 + 1.7 * lamp) * (.86 + .14 * u.y);
c = mix(c, c * vec3(.62,.46,.36), step(u.y, .30) * .5); // a table, a wall
vec2 a = vec2(u.x - (1. - here) * .95, u.y - .02); vec2 cell = vec2(mod(who, 4.), 1. - floor(who / 4.));
float shade_ = (a.x > .01 && a.x < .99 && a.y > .0 && a.y < .99) ? texture(shades, (cell + a) / vec2(4., 2.)).r : 0.;
c = mix(c, tone * vec3(.10,.07,.07), shade_ * smoothstep(0., .1, here));
float side = min(u.x, 1. - u.x) , fold = .72 + .28 * sin(u.x * 95. + sin(u.y * 5.) * 1.2);
float cloth = smoothstep(curtain * .5 + .015, curtain * .5 - .015, side + .05 * smoothstep(.5, .1, u.y) * sin(u.y * 3.)); c = mix(c, tone * vec3(.95,.62,.5) * .85 * fold, cloth);
float frost = smoothstep(.25, .0, min(side, min(u.y, 1. - u.y)) + n1(u * .6) * .16 - .04); c = mix(c, tone * .5 + vec3(.16,.24,.42), frost * .55);
c *= lit * .92; c = veil(c, P);` }), { at: [wx, wy, front + 0.03], in: one, shadow: false });
    thing(join([block(ww + 0.24, 0.12, 0.16, wx, wy + wh / 2 + 0.05, front + 0.07), block(0.12, wh + 0.1, 0.16, wx - ww / 2 - 0.05, wy, front + 0.07), block(0.12, wh + 0.1, 0.16, wx + ww / 2 + 0.05, wy, front + 0.07), ...(hollow ? [block(0.05, wh, 0.07, wx - ww * 0.29, wy, front + 0.06), block(0.05, wh, 0.07, wx + ww * 0.29, wy, front + 0.06), block(ww, 0.05, 0.07, wx, wy + wh * 0.30, front + 0.06)] : [block(0.055, wh, 0.07, wx, wy, front + 0.06), block(ww, 0.055, 0.07, wx, wy + 0.12, front + 0.06)]), block(ww + 0.4, 0.09, 0.34, wx, wy - wh / 2 - 0.05, front + 0.14)]), darkWood, { in: one });
    thing(new THREE.CapsuleGeometry(0.13, ww + 0.12, 6, 16).rotateZ(Math.PI / 2).scale(1, 0.75, 1.1), cushion, { at: [wx, wy - wh / 2 + 0.05, front + 0.17], in: one });
    if (sign) {
      const x = door + 0.82;
      thing(join([block(0.05, 0.05, 0.95, x, 2.62, front + 0.46), block(0.03, 0.26, 0.03, x, 2.5, front + 0.86), block(0.03, 0.26, 0.03, x, 2.5, front + 0.3)]), iron, { in: one });
      const board = new THREE.Group();
      board.position.set(x + 0.06, 2.42, front + 0.62);
      board.rotation.y = -0.75;
      one.add(board);
      const cut = { cut: { value: signOf(sign) }, lit: (one.signLit = { value: 0.4 }) };
      thing(new THREE.CylinderGeometry(0.52, 0.52, 0.06, 40).rotateX(Math.PI / 2).translate(0, -0.55, 0), stuff({ uniforms: cut, more: "uniform sampler2D cut; uniform float lit;", surface: "vec2 u = vec2(L.x, L.y + .55) / 1.0 + .5; float t = texture(cut, u).r * step(.02, abs(N.z) + abs(N.x)); float r = length(u - .5); s.color = mix(vec3(.035,.045,.060), vec3(.95,.66,.28), max(t, smoothstep(.485, .495, r) * step(r, .52))); s.rough = .4; s.metal = .3; s.glow = vec3(1.,.62,.24) * t * lit;" }), { in: board });
      one.sign = board;
    }
    // Smoke, going straight up because the night is still.
    const smoke = thing(new THREE.PlaneGeometry(1.7, 7, 1, 12).translate(0, 3.5, 0), paint({
      transparent: true, depthWrite: false, uniforms: { own: { value: i * 0.37 } }, more: "uniform float own;",
      shape: "vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); float y = p.y / 7.; vec3 o = m[3].xyz; m = mat4(1.); p = o + r * (p.x * (.25 + y * 1.1) + sin(y * 5. - time * .5 + o.x) * .35 * y) + vec3(.9 * y * y, p.y, 0.);",
      paint: `float y = U.y; float n_ = n1(vec2(U.x * .28, U.y * .7 - time * .055) + own) * .6 + n4(vec2(U.x * .5, U.y * 1.4 - time * .09)).g * .4; alpha = smoothstep(.5, .08, abs(U.x - .5)) * smoothstep(.32, .75, n_) * smoothstep(0., .04, y) * pow(max(1. - y, 0.), 1.5) * .62; c = mix(vec3(.55,.36,.22), vec3(.32,.42,.62), smoothstep(0., .12, y));`,
    }), { at: [wide * 0.24, high + rise * 0.62 + 1.5, -deep * 0.18], in: one, shadow: false, order: 4 });
    smoke.frustumCulled = false;
    smokes.push(smoke);
    field.scene.add(one);
    Object.assign(one, { own, roof, hinge, smoke, index: i, front, doorX: door, win: { x: wx, y: wy, w: ww, h: wh }, light: new THREE.Vector3(...light), glow: 1, wide, high, deep });
    return one;
  }

  const houses = {
    home: house(0, { wood: [0.150, 0.075, 0.045], window: [-0.95, 1.55, 1.75, 1.55], door: 1.5, wide: 5.4, high: 2.9, hollow: true }),
    doctor: house(1, { wood: [0.105, 0.120, 0.135], sign: "doctor", shade: 4, high: 3.0, light: [1.0, 0.7, 0.4] }),
    law: house(2, { wood: [0.125, 0.070, 0.045], sign: "law", shade: 1, wide: 5.6, rise: 2.4, high: 3.2 }),
    night: house(3, { wood: [0.110, 0.045, 0.055], shade: 5, light: [1.0, 0.24, 0.22], wide: 4.6, rise: 1.9 }),
    shoes: house(4, { wood: [0.135, 0.095, 0.065], sign: "shoes", shade: 0, wide: 5.2, light: [1.0, 0.62, 0.3] }),
    bread: house(5, { wood: [0.150, 0.085, 0.045], sign: "bread", shade: 2, wide: 5.0 }),
    office: house(6, { wood: [0.080, 0.070, 0.060], sign: "seal", box: true, shade: 4, wide: 5.6, deep: 5.2, high: 2.8, light: [1.0, 0.6, 0.24] }),
    left: house(7, { wood: [0.120, 0.080, 0.055], shade: 0, wide: 4.4 }),
    right: house(8, { wood: [0.100, 0.085, 0.070], shade: 1, wide: 4.6 }),
  };
  field.houses = houses;

  // In the window of the shop hang the shoes.
  const PLACE = {
    wide: { home: [-14.5, 7.5, 0.95], doctor: [-12.2, -7.5, 0.5], law: [-4.3, -12.8, 0.14], night: [5.0, -12.6, -0.18], shoes: [13.2, -7.2, -0.52], bread: [16.6, 2.2, -0.95], office: [9.5, 9.8, -0.62], left: [-20.5, -1.4, 0.75], right: [21, -12, -0.5] },
    tall: { home: [-6.0, 12.5, 0.62], doctor: [6.2, 6.2, -0.62], law: [-6.4, 0.6, 0.62], night: [6.3, -6.2, -0.55], shoes: [-5.4, -11.8, 0.45], bread: [4.6, -17.8, -0.2], office: [6.6, 17.2, -0.62], left: [-13, -7, 0.7], right: [14, -14, -0.6] },
  };
  /** Puts the houses around the field, for a lying or a standing screen. */
  field.settle = (isTall) => {
    field.isTall = isTall;
    for (const [name, one] of Object.entries(houses)) {
      const [x, z, turn] = PLACE[isTall ? "tall" : "wide"][name];
      one.position.set(x, ground(x, z) - 0.06, z);
      one.rotation.y = turn;
      one.updateMatrixWorld(true);
      const p = one.localToWorld(new THREE.Vector3(one.win.x, one.win.y, one.front + 0.05));
      winAt[one.index].set(p.x, p.y, p.z, 1);
      winTo[one.index].set(Math.sin(turn), Math.cos(turn), one.win.w / 2, one.win.h / 2);
      one.step = one.localToWorld(new THREE.Vector3(one.doorX, 0, one.front + 1.35));
      one.face = new THREE.Vector3(Math.sin(turn), 0, Math.cos(turn));
      one.pane = p;
    }
    plant();
  };

  // Ida's room, which one can look into at the end.
  const { home } = houses;
  {
    const f = home.front;
    const w = home.win;
    const room = new THREE.Group();
    home.add(room);
    const [W, H, D] = [home.wide - 0.4, home.high - 0.1, home.deep - 0.4];
    const box = new THREE.BoxGeometry(W, H, D).translate(0, H / 2 + 0.03, 0);
    field.roomLit = { value: 1 };
    thing(box, paint({ side: THREE.BackSide, uniforms: { on: field.roomLit }, more: "uniform float on;", paint: `
vec3 l = vec3(.55, 2.05, -1.25) - L; float d = dot(l, l); vec3 n = -normalize(N);
float paper_ = .5 + .5 * sin(L.x * 26.) * sin(L.y * 26. + L.x * 3.); float low = smoothstep(.98, .94, L.y), rail = smoothstep(.05, .03, abs(L.y - 1.0));
vec3 wall = mix(vec3(.60,.34,.17) * (.86 + .14 * paper_), vec3(.25,.12,.06) * (.8 + .2 * step(.08, fract(L.x * 2.4))), low); wall = mix(wall, vec3(.34,.17,.08), rail);
if (L.y < .06) wall = vec3(.22,.10,.05); if (L.y > ${(home.high - 0.15).toFixed(2)}) wall = vec3(.30,.18,.10);
c = wall * vec3(1.,.66,.36) * (2.9 / (.75 + d) + .22) * on;` }), { in: room, shadow: false });
    // The boards lie above the snow the house stands in.
    thing(new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2), paint({ uniforms: { on: field.roomLit }, more: "uniform float on;", paint: "vec3 l = vec3(.55, 2.05, -1.25) - L; c = vec3(.30,.14,.065) * (.75 + .5 * n1(L.xz * vec2(.3, 2.6))) * (.45 + .55 * smoothstep(.0, .05, abs(fract(L.x * 3.2) - .5))) * vec3(1.,.66,.36) * (2.9 / (.75 + dot(l, l)) + .22) * on;" }), { at: [0, 0.2, 0], in: room, shadow: false });
    // A shelf with jars, a picture of a bridge, a clock, a hanging lamp.
    const things = stuff({ surface: "s.color = vec3(.30,.15,.07); s.glow = s.color * vec3(1.,.6,.3) * .35; s.rough = .6;" });
    thing(join([block(1.7, 0.06, 0.26, -1.35, 1.92, -D / 2 + 0.16), block(0.7, 0.52, 0.05, 1.2, 1.65, -D / 2 + 0.05)]), things, { in: room, shadow: false });
    const jar = lathe([[0, 0], [0.1, 0], [0.115, 0.05], [0.115, 0.2], [0.075, 0.25], [0.075, 0.29], [0, 0.29]]);
    [["#b8482c", -2.0], ["#d9a441", -1.72], ["#4f7a6a", -1.42], ["#e6d6b4", -1.12], ["#8a3a5a", -0.8]].forEach(([color, x], k) => {
      thing(jar, stuff({ uniforms: { tone: { value: new THREE.Color(color) } }, more: "uniform vec3 tone;", surface: `s.color = tone; s.glow = s.color * vec3(1.,.66,.36) * .5; s.rough = .25; s.coat = .8;` }), { at: [x, 1.95, -D / 2 + 0.17], size: 0.8 + (k % 3) * 0.16, in: room, shadow: false });
    });
    thing(lathe([[0.03, 0.2], [0.07, 0.17], [0.24, 0], [0.23, 0], [0.05, 0.14]]), paint({ side: THREE.DoubleSide, uniforms: { on: field.roomLit }, more: "uniform float on;", paint: "c = mix(vec3(.5,.10,.05), vec3(5.,2.9,1.2), step(N.y, .05)) * on;" }), { at: [0.55, 2.12, -1.0], in: room, shadow: false });
    thing(new THREE.SphereGeometry(0.075, 16, 12), paint({ paint: "c = vec3(9.,5.4,2.4);" }), { at: [0.55, 2.12, -1.0], in: room, shadow: false });
    // The pane: clear in the middle, flowers of frost at the edge.
    thing(new THREE.PlaneGeometry(w.w, w.h), paint({ transparent: true, depthWrite: false, paint: `
vec2 u = U; float side = min(min(u.x, 1. - u.x), min(u.y * .8, (1. - u.y) * 1.3)); float corner = min(u.x, 1. - u.x) + u.y * .8;
float n_ = n1(u * .42) * .6 + n4(u * 1.3).g * .4, fern = 0.;
for (int i = 0; i < 3; i++) { vec2 q = u * (1.1 + float(i) * .9) + float(i) * .37; vec2 bend = vec2(n4(q * .22).r, n4(q * .22).b) - .5; float vein = abs(n4(q * .55 + bend * .8).g - .5); fern += smoothstep(.055, .0, vein) * (.5 - .12 * float(i)); }
float f = smoothstep(.17, .0, side + (n_ - .5) * .20) + smoothstep(.36, .1, corner + (n_ - .5) * .3) * .8; f = min(f, 1.);
c = mix(vec3(.34,.40,.56), vec3(.80,.62,.46), .45) * (.55 + .8 * fern); alpha = f * (.35 + .5 * fern);
vec3 v = normalize(eye - P); vec3 r = reflect(-v, normalize(N)); c += skyAt(r) * .25; alpha = max(alpha, .06); c = veil(c, P);` }), { at: [w.x, w.y, f - 0.02], in: home, shadow: false, order: 6 });
    // A little curtain at each side, and a small tree of candles? No: a cradle that waits.
    const cloth = stuff({ side: THREE.DoubleSide, shape: "p.z += sin(position.x * 46.) * .028 * (1.2 - .4 * uv.y); p.x *= .62 + .38 * pow(abs(uv.y - .32) * 1.5, 1.2);", surface: "s.color = vec3(.62,.16,.12) * (.9 + .1 * sin(L.y * 60.)); s.soft = vec3(.6,.14,.08); s.glow = vec3(.50,.10,.05) * (.30 + .3 * sin(L.x * 46. + 1.)) ; s.rough = .9;" });
    for (const side of [-1, 1]) thing(new THREE.PlaneGeometry(0.42, w.h + 0.1, 40, 14), cloth, { at: [w.x + side * (w.w / 2 - 0.15), w.y, f - 0.2], in: home, shadow: false });
    field.room = room;
  }

  // What one sees when the roof of the office opens: the table one has just been sitting at.
  {
    const { office } = houses;
    const [w, d] = [office.wide - 0.3, office.deep - 0.3];
    const lit = (paintIt) => paint({ side: THREE.DoubleSide, paint: `float d_ = length(L - vec3(-.9, 1.9, .2)); float g = n1(L.xz * vec2(.3, 2.4) + L.y); c = vec3(1.,.60,.29) * 3.8 / (1. + d_ * d_ * .8); ${paintIt}` });
    thing(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2).translate(0, 0.12, 0), lit("c *= vec3(.36,.19,.10) * (.6 + .7 * g) * (.5 + .5 * smoothstep(.0, .06, abs(fract(L.z * 2.2) - .5)));"), { in: office, shadow: false });
    thing(new THREE.BoxGeometry(w, office.high, d).translate(0, office.high / 2, 0), paint({ side: THREE.BackSide, paint: "float d_ = length(L - vec3(-.9, 1.9, .2)); c = vec3(1.,.60,.29) * vec3(.42,.24,.13) * (.7 + .5 * n1(vec2(L.x + L.z, L.y * 6.) * .3)) * 3.6 / (1. + d_ * d_ * .8); if (abs(N.y) > .5) discard;" }), { in: office, shadow: false });
    thing(join([block(3.3, 0.12, 1.7, 0, 0.95, 0.9), block(0.14, 0.9, 1.5, -1.5, 0.45, 0.9), block(0.14, 0.9, 1.5, 1.5, 0.45, 0.9)]), lit("c *= vec3(.34,.15,.07) * (.7 + .6 * g);"), { in: office, shadow: false });
    thing(block(1.5, 0.02, 1.05, 0.25, 1.02, 0.95), lit("c *= vec3(.05,.20,.16);"), { in: office, shadow: false });
    thing(join(Array.from({ length: 12 }, (_, i) => new THREE.PlaneGeometry(0.27, 0.2).rotateX(-Math.PI / 2).rotateY(Math.sin(i * 5) * 0.2).translate(-0.25 + (i % 4) * 0.34, 1.045, 0.65 + Math.floor(i / 4) * 0.28))), lit("c *= vec3(.9,.84,.72); vec2 q = (U - vec2(.7,.5)) * vec2(1.35, 1.); c = mix(c, c * vec3(.08,.14,.5), smoothstep(.27, .24, length(q)));"), { in: office, shadow: false });
    thing(block(0.75, 0.07, 0.75, -1.12, 1.05, 0.85), lit("c *= vec3(.85,.76,.58);"), { in: office, shadow: false });
    thing(new THREE.CylinderGeometry(0.05, 0.36, 0.26, 28, 1, true).translate(-0.9, 1.95, 0.35), paint({ side: THREE.DoubleSide, paint: "c = gl_FrontFacing ? vec3(.02,.14,.10) : vec3(6.,3.4,1.5);" }), { in: office, shadow: false });
    office.openLight = 0;
  }

  // The shoes: knitted, no longer than a thumb.
  field.newShoes = (size = 1) => {
    const pair = new THREE.Group();
    const knit = (r, g, b) => stuff({ uniforms: { yarn: { value: new THREE.Vector3(r, g, b) } }, more: "uniform vec3 yarn;", surface: `
vec2 k = vec2((L.x + L.z) * 26., L.y * 210.); float loop_ = abs(fract(k.x) - .5) * 2.; float weave = sin(k.y + loop_ * 2.2) * .8 + (loop_ - .5) * .25;
s.color = yarn * (.76 + .24 * weave); s.n = normalize(s.n + weave * .3 * vec3(.5,1.,.3) + (hash3(floor(k * 7.)) - .5) * .12); s.rough = .95; s.soft = s.color; s.ao = .75 + .25 * weave;
s.glow = s.color * vec3(1.,.62,.36) * (.30 + .5 * pow(1. - max(dot(s.n, normalize(eye - P)), 0.), 2.));` });
    const cream = knit(0.9, 0.84, 0.72);
    const rose = knit(0.8, 0.26, 0.2);
    for (const side of [-1, 1]) {
      const shoe = new THREE.Group();
      thing(new THREE.SphereGeometry(0.1, 30, 22).scale(0.86, 0.72, 1.45), cream, { at: [0, 0.07, 0.05], in: shoe });
      thing(new THREE.CylinderGeometry(0.078, 0.07, 0.13, 30, 6, true), cream, { at: [0, 0.16, -0.045], in: shoe });
      thing(new THREE.TorusGeometry(0.08, 0.026, 14, 32).rotateX(Math.PI / 2), rose, { at: [0, 0.225, -0.045], in: shoe });
      thing(new THREE.SphereGeometry(0.102, 30, 12, 0, 7, 1.75, 1.4).scale(0.88, 0.7, 1.47), rose, { at: [0, 0.07, 0.05], in: shoe });
      for (const s of [-1, 1]) thing(new THREE.TorusGeometry(0.032, 0.0085, 8, 20).scale(1, 0.7, 1), rose, { at: [s * 0.032, 0.165, 0.045], turn: [0.5, 0, s * 0.45], in: shoe });
      shoe.position.x = side * 0.105;
      shoe.rotation.set(0, side * 0.12, 0);
      pair.add(shoe);
    }
    pair.scale.setScalar(size);
    return pair;
  };

  // ------------------------------------------------------------------------------------------------------- the wood
  const layers = [];
  for (let i = 0; i < 6; i++) {
    const cone = new THREE.ConeGeometry(1.55 - i * 0.235, 1.75 - i * 0.08, 22, 1, true).translate(0, 1.35 + i * 0.86, 0);
    const p = cone.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const a = Math.atan2(p.getX(k), p.getZ(k));
      const r = Math.hypot(p.getX(k), p.getZ(k));
      const jag = 1 + 0.2 * Math.sin(a * 11 + i * 2.2) * (r > 0.4 ? 1 : 0) + 0.08 * Math.sin(a * 5 + i);
      p.setXYZ(k, p.getX(k) * jag, p.getY(k) - r * 0.16 * (1 + 0.6 * Math.sin(a * 11 + i * 2.2)), p.getZ(k) * jag);
    }
    cone.computeVertexNormals();
    layers.push(cone);
  }
  layers.push(new THREE.CylinderGeometry(0.13, 0.2, 1.4, 8).translate(0, 0.6, 0));
  const COUNT = isPhone ? 420 : 760;
  const wood = many(join(layers), stuff({ side: THREE.DoubleSide, more: [SPARKLE, "attribute mat4 stand;"], shape: "m = m * stand;", surface: `
float d = length(eye - P); float up = s.n.y + (n1(P.xz * .4 + P.y * .2) - .5) * .9; float snow = smoothstep(.30, .62, up) * step(1., L.y);
s.color = mix(vec3(.012,.030,.034) * (.6 + n1(P.xy * .7)), vec3(.80,.87,.96), snow); s.rough = .8; s.soft = mix(vec3(.01,.03,.03), vec3(.1,.15,.24), snow); s.ao = .45 + .55 * smoothstep(0., 1.3, length(L.xz));
s.n = normalize(s.n + (vec3(n1(P.xy * .9), n1(P.yz * .9), n1(P.zx * .9)) - .5) * .8);` }), COUNT);
  field.casts(wood);
  const stand = new THREE.InstancedBufferAttribute(new Float32Array(COUNT * 16), 16);
  wood.geometry.setAttribute("stand", stand);
  function plant() {
    let seed = 5;
    const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const isTall = field.isTall;
    let i = 0;
    for (let tries = 0; i < COUNT && tries < 60000; tries++) {
      const a = random() * Math.PI * 2;
      const r = 17 + random() ** 0.62 * 105;
      const [x, z] = [Math.cos(a) * r * (isTall ? 0.72 : 1.12), Math.sin(a) * r - 3];
      const inField = Math.hypot(x / (isTall ? 12.5 : 23), (z + (isTall ? 0 : 1)) / (isTall ? 24 : 17.5)) < 1.03;
      if (inField || (z > 14 && Math.abs(x) < 6 + (z - 14) * 0.55) || z > 46) continue;
      if (Object.values(houses).some((one) => Math.hypot(one.position.x - x, one.position.z - z) < 4.6)) continue;
      // Woods have clearings.
      if (Math.sin(x * 0.11 + 2) * Math.cos(z * 0.13) < -0.35 && r < 60) continue;
      const size = 0.85 + random() * 0.85;
      m.compose(new THREE.Vector3(x, ground(x, z) - 1.25, z), q.setFromEuler(new THREE.Euler((random() - 0.5) * 0.06, random() * 6, (random() - 0.5) * 0.06)), new THREE.Vector3(size, size * (0.95 + random() * 0.5), size));
      m.toArray(stand.array, i++ * 16);
    }
    wood.geometry.instanceCount = i;
    stand.needsUpdate = true;
  }

  // -------------------------------------------------------------------------------------------------- the mountains
  {
    const [cols, rows] = isPhone ? [150, 70] : [230, 110];
    const far = new THREE.PlaneGeometry(900, 330, cols, rows).rotateX(-Math.PI / 2);
    const p = far.attributes.position;
    let seed = 3;
    const grid = Float32Array.from({ length: 64 * 64 }, () => (seed = (seed * 16807) % 2147483647) / 2147483647);
    const n = (x, y) => {
      const [i, j] = [Math.floor(x), Math.floor(y)];
      const [a, b] = [x - i, y - j].map((f) => f * f * (3 - 2 * f));
      const g = (u, v) => grid[(v & 63) * 64 + (u & 63)];
      return (g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b;
    };
    for (let i = 0; i < p.count; i++) {
      const [x, z] = [p.getX(i), p.getZ(i)];
      const back = (165 - z) / 330; // 0 at our side
      let sum = 0;
      for (let k = 0, f = 0.011, s = 1; k < 6; k++, f *= 2.07, s *= 0.47) sum += (1 - Math.abs(n(x * f + 7.3, z * f + 2.1 + k * 9) * 2 - 1)) * s;
      // One summit stands out over the others.
      const peak = Math.exp(-(((x - 70) / 95) ** 2)) * 74 + Math.exp(-(((x + 150) / 80) ** 2)) * 36;
      p.setY(i, Math.max(0, back * 1.7 - 0.1) ** 1.1 * (sum * 46 + peak) * 0.82 - 12 + 6 * back);
    }
    far.computeVertexNormals();
    thing(far, stuff({ surface: `
float steep = 1. - s.n.y; vec2 q = P.xz * .02; s.n = normalize(s.n + (vec3(n1(q), 0., n4(q).g) - .5) * .5);
float rock = smoothstep(.34, .50, steep + (n1(q * 1.7) - .5) * .4); s.color = mix(vec3(.80,.87,.97), vec3(.055,.070,.105), rock);
float wood_ = smoothstep(42., 14., P.y + n1(q * 2.) * 26.); s.color = mix(s.color, vec3(.05,.075,.10), wood_ * .8); s.soft = vec3(.06,.09,.15); s.rough = .9;` }), { at: [0, 6, -300], shadow: false }).frustumCulled = false;
  }
  thing(new THREE.SphereGeometry(900, 48, 32), paint({ side: THREE.BackSide, depthWrite: false, paint: `
vec3 d = normalize(P - eye); c = skyAt(d);
vec3 a = abs(d); vec2 f = a.y > max(a.x, a.z) ? d.xz / a.y : a.x > a.z ? d.yz / a.x + 7. : d.xy / a.z + 19.;
for (int i = 0; i < 3; i++) { float s = 46. + 38. * float(i); vec2 g = f * s, id = floor(g); vec3 h = hash3(id + float(i) * 41.); vec2 o = fract(g) - .5 - (h.xy - .5) * .7; float b = pow(h.z, 9.); float r = length(o) / (.030 + .055 * b);
  c += mix(vec3(.75,.85,1.), vec3(1.,.86,.7), h.x) * exp(-r * r) * (.12 + 2.6 * b) * step(.45, h.z) * smoothstep(-.02, .22, d.y) * (.8 + .2 * sin(time * (2. + 4. * h.x) + h.y * 40.)); }
float m = dot(d, MOON); vec3 u = normalize(cross(MOON, vec3(0.,1.,0.))), w = cross(u, MOON); vec2 q = vec2(dot(d, u), dot(d, w)) / .030; float r = length(q);
float disc = smoothstep(1.02, .97, r) * step(0., m); float sea = smoothstep(.42, .66, n1(q * .11 + .3) * .7 + n4(q * .23).g * .3);
c = mix(c, vec3(3.4,3.5,3.7) * (1. - .42 * sea) * (.8 + .2 * sqrt(max(1. - r * r, 0.))), disc);
// Ice in the air draws a ring around the moon.
float ring = acos(clamp(m, -1., 1.)) - .384; c += vec3(.30,.38,.55) * exp(-pow(ring / (ring > 0. ? .045 : .012), 2.)) * .20;` }), { shadow: false, order: -5 }).frustumCulled = false;

  // ------------------------------------------------------------------------------------------- snow that falls
  field.fall = { value: 0 };
  const flakes = many(new THREE.PlaneGeometry(1, 1), paint({
    transparent: true, depthWrite: false, uniforms: { fall: field.fall }, more: "uniform float fall; varying float seen;",
    shape: `vec3 h = hash3(vec2(float(gl_InstanceID), 3.)), g = hash3(vec2(float(gl_InstanceID), 9.)); float i_ = float(gl_InstanceID);
vec3 box = g.x < .35 ? vec3(9., 7., 9.) : vec3(46., 26., 46.); vec3 at = h * box + vec3(sin(time * (.35 + g.y * .5) + g.z * 40.) * .5 + time * .25, -time * (.75 + .7 * g.y), cos(time * (.3 + g.z * .4) + g.y * 40.) * .5);
vec3 mid = eye - vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) * box.x * .45; at = mod(at - mid + box * .5, box) - box * .5 + mid;
seen = step(g.z, fall) * smoothstep(.6, 1.8, length(at - eye)); m = mat4(1.); m[3] = vec4(at, 1.);
vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u_ = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); p = (r * position.x + u_ * position.y) * (.030 + .045 * h.y) * (box.x > 20. ? 1.8 : 1.);`,
    paint: "float r = length(U * 2. - 1.); c = vec3(.62,.75,1.) * 1.25 + panes(P, vec3(0.,1.,0.)) * .8; alpha = smoothstep(1., .1, r) * seen * .85;",
  }), isPhone ? 1800 : 3600);
  flakes.renderOrder = 12;

  // Lanterns, and the same moon for the people.
  field.lamps = lampsFor(field, [["sky", "#6f93d8", 0.85, "#5f7fbe"], ["moon", "#bcd2ff", 2.4, [MOON.x * 50, MOON.y * 50, MOON.z * 50]], ["lamp", "#ffb067", 0, [0, 0, 0], 9]]);
  field.person = (cast, options) => guest(field, cast, options);

  field.live = (dt) => {
    live(field, dt);
    for (const one of Object.values(houses)) {
      const flick = 1 + 0.03 * Math.sin(time.value * 5 + one.index * 9) * Math.sin(time.value * 2.3 + one.index);
      one.own.lit.value = one.glow * flick;
      winIs[one.index].copy(one.light).multiplyScalar(one.glow * flick);
    }
  };
  field.settle(false);
  return field;
}
