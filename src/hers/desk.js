// The table under a warm lamp: the bank statement, the envelope and its layers, wax, the seal, the slips, the phone. And the mint behind its hatch.
import { guest, lampsFor, live, mitten, wool } from "./folk.js";
import { isPhone, isPlain, newSet, renderer, THREE, time } from "./lens.js";

export const SEAL = 0.47;
export const WAX = { x: 0, z: 0.1 };
const WALL = -4.3;
/** The lines of the bank statement, from above, as parts of its height. */
export const STATEMENT = [0.36, 0.51, 0.66, 0.81];
/** Slip and carbon paper lie so that the seal comes down exactly over the place for the mark. */
export const SLIP_SIZE = SEAL / 0.255;
export const SLIP_X = -0.205 * SLIP_SIZE;
export const CARBON_X = -0.35;
const CARBON_AT = (-CARBON_X).toFixed(3);
const LAMP = new THREE.Vector4(-1.75, 3.7, -1.5, 1);
const lathe = (points, round = 64, steps = 0) => {
  const list = points.map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(steps ? new THREE.SplineCurve(list).getPoints(steps) : list, round);
};

/** The face of the seal as heights: a star of four arms with sharp ridges, a ring of beads, fine rays between. Red: height, green: the star, blue: height, blurred. */
export const relief = (() => {
  const size = 512;
  const high = new Float32Array(size * size);
  const star = new Float32Array(size * size);
  const step = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let j = 0; j < size; j++)
    for (let i = 0; i < size; i++) {
      const [x, y] = [((i + 0.5) / size) * 2 - 1, ((j + 0.5) / size) * 2 - 1];
      const r = Math.hypot(x, y);
      const a = Math.atan2(y, x);
      let [u, v] = [Math.abs(x) / 0.76, Math.abs(y) / 0.76];
      if (v > u) [u, v] = [v, u];
      const wide = 0.2 * Math.max(0, 1 - u) ** 1.18 + 0.004;
      const inside = 1 - v / wide;
      const field = 0.1 * (0.5 + 0.5 * Math.cos(a * 72)) * step(0.16, 0.34, r) * step(0.8, 0.74, r) * step(0, -0.35, inside);
      let h = field;
      if (inside > 0 && u < 1) h = Math.max(h, 0.18 + 0.82 * Math.min(1, inside * 1.05) * (1 - u * 0.55));
      star[j * size + i] = step(-0.06, 0.06, inside) * step(1.02, 0.98, u);
      const bead = Math.PI * 2 / 60;
      const off = Math.hypot((((a + Math.PI * 4) % bead) - bead / 2) * 0.875, r - 0.875);
      if (off < 0.036) h = Math.max(h, 0.62 * Math.sqrt(1 - (off / 0.036) ** 2));
      h = Math.max(h, 0.5 * step(0.022, 0.004, Math.abs(r - 0.8)));
      h = Math.max(h, 0.55 * step(0.03, 0.006, Math.abs(r - 0.955)));
      high[j * size + i] = r > 1 ? 0 : h;
    }
  /** The mean of 19 neighbours along rows (step 1) or columns (step size). The sum wanders along: one comes in, one goes out. */
  const pass = (from, step_, line) => {
    const to = new Float32Array(from.length);
    const wide = 9;
    const at = (k) => Math.min(size - 1, Math.max(0, k)) * step_;
    for (let j = 0; j < size; j++) {
      const start = j * line;
      let sum = 0;
      for (let k = -wide - 1; k < wide; k++) sum += from[start + at(k)];
      for (let i = 0; i < size; i++) to[start + i * step_] = (sum += from[start + at(i + wide)] - from[start + at(i - wide - 1)]) / (wide * 2 + 1);
    }
    return to;
  };
  const blurred = pass(pass(high, 1, size), size, 1);
  const data = new Uint16Array(size * size * 4);
  const half = THREE.DataUtils.toHalfFloat;
  for (let i = 0; i < size * size; i++) data.set([half(high[i]), half(star[i]), half(blurred[i]), 15360], i * 4);
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.HalfFloatType);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
})();

/** Ink on paper: a canvas that a thing carries. Alpha is where ink is. */
export function sheet(wide, high) {
  const canvas = Object.assign(document.createElement("canvas"), { width: wide, height: high });
  const pen = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.premultiplyAlpha = false;
  return { canvas, pen, texture, done: () => (texture.needsUpdate = true) };
}

export const PAPER = `
// Thick paper: clouds in the pulp, long fibres, a little tooth.
vec3 paper(vec2 q, vec3 tone, inout vec3 n){
  float cloud = n1(q * .23) * .6 + n1(q * .9 + 3.) * .4;
  float tooth = n1(q * 5.) - .5, fine = hash(floor(q * 260.)) - .5;
  vec2 g = vec2(n1(q * 3.1 + vec2(.006, 0.)) - n1(q * 3.1), n1(q * 3.1 + vec2(0., .006)) - n1(q * 3.1)) * .8 + vec2(n4(q * 1.1 + vec2(.006, 0.)).g - n4(q * 1.1).g, n4(q * 1.1 + vec2(0., .006)).g - n4(q * 1.1).g);
  n = normalize(n + vec3(-g.x, 0., -g.y) * 1.5 + vec3(fine, 0., fine) * .05);
  float hair = 0.;
  for (int i = 0; i < 3; i++) { vec2 c = q * (5. + float(i) * 2.7) + float(i) * 7.3; vec2 id = floor(c); vec3 h = hash3(id + float(i) * 19.); float a = h.x * 6.28; vec2 d = fract(c) - .5 - (h.yz - .5) * .4; d = mat2(cos(a), -sin(a), sin(a), cos(a)) * d; d.y += d.x * d.x * (h.y - .5) * 3.; hair += smoothstep(.035, .0, abs(d.y)) * smoothstep(.42, .3, abs(d.x)) * step(.55, h.z) * (h.x - .35); }
  return tone * (.80 + .26 * cloud + .10 * tooth + fine * .035 - hair * .17);
}`;
/** A slip: its number in ink, and the seal, pressed through carbon paper: blue, and a little raised. */
export const SLIP = [PAPER, "uniform sampler2D ink, relief; uniform vec2 cell, cells; uniform float own, bend, lit, back, printed;"];
export const SLIP_SHAPE = "p.y += bend * (sin(position.x * 3.1 + own) * .6 + cos(position.z * 4. + own * 2.) * .5) + .10 * bend * position.x * position.x;";
export const SLIP_SURFACE = `
vec2 u = vec2(L.x / 1.0 + .5, .5 - L.z / .75); vec2 q = (vec2(L.x, L.z) - vec2(.205, 0.)) / .255;
s.color = paper(L.xz * 2.2 + own * 3.1, vec3(.79,.73,.62), s.n);
vec2 e = abs(L.xz) / vec2(.5, .375); s.color *= 1. - .12 * smoothstep(.93, 1., max(e.x, e.y));
vec4 t = texture(ink, (cell + u) / cells); t.a = smoothstep(.05, .75, t.a); s.color = mix(s.color, t.rgb * t.rgb * .6, t.a * .9);
vec2 r_ = q * .5 + .5; float in_ = smoothstep(1.02, .98, length(q)); float k = .012;
vec3 f = texture(relief, r_).rgb; vec2 g = vec2(texture(relief, r_ + vec2(k, 0.)).r - texture(relief, r_ - vec2(k, 0.)).r, texture(relief, r_ + vec2(0., k)).r - texture(relief, r_ - vec2(0., k)).r) / (4. * k * .255) * .010;
s.n = normalize(s.n + vec3(-g.x, 0., -g.y) * in_ * printed);
float carbon = in_ * smoothstep(.02, .5, f.r + f.g * .35) * (.62 + .5 * n1(L.xz * 5.2 + own)) * (.62 + .7 * n1(L.xz * 13. + own)) * printed;
s.color = mix(s.color, vec3(.018,.050,.27), clamp(carbon, 0., .93));
s.rough = .85; s.soft = vec3(.38,.27,.16) * .5;
s.glow = vec3(.10,.30,1.) * in_ * f.g * lit * 1.5 + vec3(.05,.12,.35) * exp(-length(q) * 1.4) * lit * .5;
// Held against the lamp the light comes through, and shows the fibres and nothing else.
float through = .75 + .5 * n1(L.xz * 1.1 + own) - .5 * abs(n1(L.xz * 4. + own) - .5); s.glow += vec3(1.,.56,.22) * back * through * (1. - .85 * clamp(carbon + t.a, 0., 1.)) * .75;`;
const WAXED = `
uniform float amount, press, seed, heat; uniform sampler2D relief;
float waxEdge(float a){ float w = sin(a * 3. + seed) * .5 + sin(a * 5. - seed * 1.7) * .32 + sin(a * 8. + seed * 2.3) * .16 + sin(a * 2. + seed * .6) * .4;
  return mix(.40 * sqrt(max(amount, .0001)), .635, press) * (1. + w * mix(.035, .085, press)); }
// fine 0: the shape without its small ridges. Those come from the light alone, because no mesh is fine enough for them.
float waxHigh(vec2 q, float fine){
  float r = length(q), R = waxEdge(atan(q.y, q.x)), t = r / R;
  float dome = .25 * amount * pow(max(1. - t * t, 0.), .5);
  float u = clamp((r - ${SEAL}) / max(R - ${SEAL}, .02), 0., 1.);
  float a = atan(q.y, q.x);
  float rim = (.165 + .022 * sin(a * 4. + seed)) * sqrt(max(1. - pow(u, 2.4), 0.));
  vec2 h_ = texture(relief, q / ${SEAL} * .5 + .5).rb; float floor_ = .045 + .062 * mix(h_.y, h_.x, fine);
  float sealed = mix(floor_, rim, smoothstep(${SEAL} - .012, ${SEAL} + .022, r));
  return mix(dome, sealed, smoothstep(0., 1., press));
}`;

export function makeDesk({ backdrop }) {
  const lamp = new THREE.PerspectiveCamera(84, 1, 0.7, 14);
  const aim = new THREE.Vector3(0.35, 0, 0.35);
  const desk = newSet({
    key: {
      camera: lamp, pixels: isPhone ? 1536 : 2048, at: LAMP, is: new THREE.Vector3(1.0, 0.63, 0.32).multiplyScalar(15.5), soft: 0.02, bias: 0.012,
      to: new THREE.Vector3(), cone: new THREE.Vector2(0.72, 0.4),
      aim(camera) {
        camera.position.set(LAMP.x, LAMP.y, LAMP.z);
        camera.up.set(0, 0, -1);
        camera.lookAt(aim);
        desk.uniforms.keyTo.value.copy(aim).sub(camera.position).normalize();
      },
    },
    glow: [0.3, 0.62, 0.85],
    uniforms: { warm: { value: 1 }, blue: { value: 1 }, gleam: { value: 1 } },
    air: `
uniform float warm, blue, gleam;
vec3 around(vec3 p, vec3 n){
  vec3 c = mix(vec3(.050,.026,.013), vec3(.085,.058,.042), n.y * .5 + .5) * warm;
  c += vec3(.030,.055,.105) * blue * (max(-n.z, 0.) * .9 + n.y * .25 + .25);
  return c + vec3(.10,.055,.026) * warm * max(dot(n, normalize(vec3(-.4, .2, -.3))), 0.);
}
vec3 mirror(vec3 p, vec3 r, float rough){
  vec3 c = mix(vec3(.022,.012,.007), vec3(.050,.028,.015), smoothstep(-.3, .9, r.y)) * warm;
  float soft = .03 + rough * 1.5;
  if (r.z < -.02) {
    float t = (${WALL.toFixed(1)} - p.z) / r.z; vec2 h = p.xy + r.xy * t; float b = soft * (.6 + t * .16);
    float in_ = smoothstep(-b, b, 1.95 - abs(h.x)) * smoothstep(-b, b, h.y - .5) * smoothstep(-b, b, 3.6 - h.y);
    float bars = 1. - exp(-pow(h.x / (.05 + b * .7), 2.)) * .8 * (1. - smoothstep(.1, .9, b));
    c += vec3(.20,.36,.66) * blue * in_ * bars * mix(1.2, .45, clamp(rough, 0., 1.));
  }
  vec3 l = normalize(vec3(${LAMP.x}, ${LAMP.y}, ${LAMP.z}) - p); float a = acos(clamp(dot(r, l), -1., 1.));
  c += vec3(1.,.66,.34) * warm * gleam * smoothstep(.20 + soft, max(.17 - soft, .0), a) * 4.6 / (1. + rough * rough * 60.);
  // The fire behind the one who stamps.
  c += vec3(1.,.36,.09) * warm * .34 * exp(-pow(length(r - normalize(vec3(.75, .35, .8))) / (.28 + soft), 2.));
  return c;
}
vec3 veil(vec3 c, vec3 p){ return c; }`,
  });
  const { many, stuff, paint, thing } = desk;
  desk.camera.near = 0.3;
  desk.camera.far = 90;

  // Wood, along x.
  const WOOD = `
vec3 wood(vec2 q, vec3 a, vec3 b, out float grain){
  float bend = n1(q * vec2(.05, .16)) * 2.2 + n1(q * vec2(.012, .5)) * 1.2;
  float ring = sin((q.y * 2.6 + bend * 2.1) * 6.2832) * .5 + .5; ring *= ring;
  float line = n1(vec2(q.x * .16, q.y * 7.)), pore = smoothstep(.62, .85, n1(vec2(q.x * .5, q.y * 22.)));
  grain = ring * .26 + line * .5 + n1(q * vec2(.03, .8)) * .3 - pore * .3;
  return mix(a, b, smoothstep(.1, .95, grain)) * (1. - pore * .35);
}`;
  const table = stuff({
    more: WOOD,
    surface: `
float g; float plank = floor((P.z + 9.) / 1.55); float seam = abs(fract((P.z + 9.) / 1.55) - .5);
s.color = wood(vec2(P.x + plank * 3.7, P.z), vec3(.050,.020,.010), vec3(.150,.066,.029), g) * (.8 + .4 * hash(vec2(plank, 2.)));
float gap = smoothstep(.5, .492, seam); s.color *= .15 + .85 * gap; s.ao = .4 + .6 * gap;
float worn = n1(P.xz * .11 + 4.);
s.rough = .30 + .25 * worn + .12 * g; s.coat = .55 * smoothstep(.75, .35, worn) * gleam; s.rough = mix(.75, s.rough, gleam);
s.n = normalize(s.n + vec3(0., 0., (g - .5) * .05) + (hash3(floor(P.xz * 200.)) - .5) * .015);`,
  });
  const top = new THREE.PlaneGeometry(26, 14);
  top.rotateX(-Math.PI / 2);
  thing(top, table, { at: [0, 0, 2.6] });

  // The pad under the envelope: dark green leather with a stitched edge.
  const PAD = [3.7, 2.62];
  const pad = new THREE.PlaneGeometry(PAD[0], PAD[1], 60, 44).rotateX(-Math.PI / 2);
  desk.pad = thing(pad, stuff({
    shape: `vec2 e = abs(position.xz) / vec2(${PAD[0] / 2}, ${PAD[1] / 2}); float d = max(e.x, e.y); p.y = .07 * smoothstep(1., .965, d);`,
    surface: `
vec2 h = vec2(${PAD[0] / 2}, ${PAD[1] / 2}) - abs(L.xz); float d = min(h.x, h.y), along = h.x < h.y ? L.z : L.x;
vec2 q = L.xz * 1.7; float a = n1(q * 1.9), b = n1(q * 1.9 + vec2(.006, 0.)), c_ = n1(q * 1.9 + vec2(0., .006));
s.color = mix(vec3(.010,.032,.028), vec3(.026,.064,.052), n1(q * .22) * .8 + a * .2);
s.n = normalize(s.n + vec3(a - b, 0., a - c_) * 2.2 + vec3(h.x < h.y ? sign(L.x) : 0., 0., h.x < h.y ? 0. : sign(L.z)) * smoothstep(.05, .0, d) * .8);
float stitch = smoothstep(.013, .008, abs(d - .1)) * smoothstep(.5, .42, abs(fract(along * 9.) - .5));
s.color = mix(s.color, vec3(.52,.36,.17), stitch); s.rough = mix(.42, .8, stitch); s.coat = .25 * (1. - stitch);
s.ao = 1. - .5 * smoothstep(.03, .0, abs(d - .1)) * (1. - stitch);
s.color += vec3(.35,.22,.08) * smoothstep(.006, .003, abs(d - .16)) * .5;`,
  }), { at: [0, 0.004, 0.14] });

  // An envelope: four flaps, a dent where it was pressed, its own number at the lower right.
  const SIZE = [2.75, 1.8];
  const envelopeShape = (isFine) => new THREE.PlaneGeometry(SIZE[0], SIZE[1], ...(isFine ? [72, 48] : [24, 16])).rotateX(-Math.PI / 2);
  const envelopeShapes = [envelopeShape(false), envelopeShape(true)];
  const flaps = `
float flapTop(vec2 q){ return q.y + ${SIZE[1] / 2} - (1. - sqrt(q.x * q.x + .012) / ${SIZE[0] / 2}) * 1.18 ; }
float flapLow(vec2 q){ return ${SIZE[1] / 2} - q.y - (1. - sqrt(q.x * q.x + .02) / ${SIZE[0] / 2}) * .93; }
float foldHigh(vec2 q){ return smoothstep(.012, -.012, flapTop(q)) * .030 + smoothstep(.012, -.012, flapLow(q)) * .014; }`;
  /** `isFine`: the one that is seen from near. */
  function newEnvelope(isFine) {
    const ink = sheet(880, 576);
    const own = { ink: { value: ink.texture }, tone: { value: new THREE.Vector3(0.74, 0.65, 0.51) }, dent: { value: 0 }, waxed: { value: 0 }, relief: { value: relief } };
    const material = stuff({
      uniforms: own,
      side: THREE.DoubleSide,
      more: [PAPER, flaps, "uniform sampler2D ink; uniform vec3 tone; uniform float dent, waxed;"],
      shape: `vec2 e = abs(position.xz) / vec2(${SIZE[0] / 2}, ${SIZE[1] / 2}); float d = max(e.x, e.y);
p.y = .012 + .075 * (1. - pow(d, 7.)) * (.75 + .25 * cos(position.x * 1.1) * cos(position.z * 1.4)) + foldHigh(position.xz) * .5;
float w = length(position.xz - vec2(${WAX.x}, ${WAX.z})); p.y -= dent * .045 * smoothstep(.95, .3, w); p.y += dent * .02 * smoothstep(.3, .0, abs(w - 1.05));`,
      surface: `
vec2 q = L.xz; float k = .004;
vec2 g = vec2(foldHigh(q + vec2(k, 0.)) - foldHigh(q - vec2(k, 0.)), foldHigh(q + vec2(0., k)) - foldHigh(q - vec2(0., k))) / (2. * k);
float w = length(q - vec2(${WAX.x}, ${WAX.z}));
s.n = normalize(s.n + vec3(-g.x, 0., -g.y) * .5);
s.color = paper(q * 1.4, tone, s.n);
float under = exp(-max(flapTop(q), 0.) / .035) * step(0., flapTop(q)) + .6 * exp(-max(flapLow(q), 0.) / .025) * step(0., flapLow(q)) * step(0., flapTop(q));
s.ao = 1. - .6 * under; s.color *= 1. - .38 * under;
vec2 e = abs(q) / vec2(${SIZE[0] / 2}, ${SIZE[1] / 2}); s.color *= 1. - .16 * smoothstep(.9, 1., max(e.x, e.y));
// Wax soaks a little into the paper around it.
s.color *= mix(vec3(1.), vec3(.72,.42,.33), waxed * smoothstep(.80, .60, w) * .55);
s.ao *= 1. - waxed * .55 * smoothstep(.76, .62, w);
vec4 t = texture(ink, vec2(q.x / ${SIZE[0]} + .5, .5 - q.y / ${SIZE[1]}));
s.color = mix(s.color, t.rgb * t.rgb, t.a * .88);
s.rough = .82; s.soft = vec3(.40,.28,.16) * .6;`,
    });
    const mesh = thing(envelopeShapes[Number(isFine)], material, { at: [0, 0.075, 0.14] });
    const wax = newWax(isFine);
    wax.position.set(WAX.x, 0.079, WAX.z);
    mesh.add(wax);
    return Object.assign(mesh, { own, wax, ink });
  }

  // Wax: a dome while it runs, then what the seal leaves of it.
  const waxShapes = [[20, 64], [64, 160]].map(([rings, round]) => {
    const at = [];
    const faces = [];
    for (let i = 0; i <= rings; i++) for (let j = 0; j <= round; j++) at.push(Math.sin((j / round) * Math.PI * 2) * (i / rings), 0, Math.cos((j / round) * Math.PI * 2) * (i / rings));
    for (let i = 0; i < rings; i++) for (let j = 0; j < round; j++) { const a = i * (round + 1) + j; const b = a + round + 1; faces.push(a, b, a + 1, b, b + 1, a + 1); }
    const shape = new THREE.BufferGeometry();
    shape.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
    shape.setAttribute("normal", new THREE.Float32BufferAttribute(at.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    shape.setAttribute("uv", new THREE.Float32BufferAttribute(new Array((at.length / 3) * 2).fill(0), 2));
    shape.setIndex(faces);
    return shape;
  });
  function newWax(isFine) {
    const own = { amount: { value: 0 }, press: { value: 0 }, seed: { value: 1 }, heat: { value: 1 }, relief: { value: relief } };
    const material = stuff({
      uniforms: own,
      side: THREE.DoubleSide,
      more: [WAXED, "varying vec2 Q;"],
      shape: `float a = atan(position.z, position.x), r = length(position.xz), R = waxEdge(a);
// More rings where the picture is.
float to = mix(r * R, r < .72 ? r / .72 * ${SEAL} : ${SEAL} + (R - ${SEAL}) * (r - .72) / .28, press);
vec2 q = vec2(cos(a), sin(a)) * to; Q = q; p = vec3(q.x, waxHigh(q, 0.) - .004, q.y);`,
      surface: `
float k = .0032; vec2 q = Q; float h = waxHigh(q, 1.);
vec2 g = vec2(waxHigh(q + vec2(k, 0.), 1.) - waxHigh(q - vec2(k, 0.), 1.), waxHigh(q + vec2(0., k), 1.) - waxHigh(q - vec2(0., k), 1.)) / (2. * k);
float r = length(q), R = waxEdge(atan(q.y, q.x));
g *= mix(1., .55, smoothstep(R - .03, R, r));
s.n = normalize(vec3(-g.x, 1., -g.y));
vec3 relf = texture(relief, q / ${SEAL} * .5 + .5).rgb; float in_ = smoothstep(${SEAL}, ${SEAL} - .02, r) * press;
float low = clamp((relf.b - relf.r) * 2.2, 0., 1.) * in_;
s.color = mix(vec3(.150,.004,.007), vec3(.27,.010,.010), clamp(h * 6., 0., 1.));
s.color = mix(s.color, vec3(.36,.020,.014), in_ * relf.g * .4);
s.color *= .92 + .16 * n1(q * 1.3 + seed);
s.ao = (1. - .65 * low) * (1. - .55 * press * smoothstep(.05, .0, abs(r - ${SEAL} + .012)));
s.soft = vec3(.42,.018,.010) * (.35 + 2. * smoothstep(.12, .02, h));
s.rough = mix(.34, .12, heat) + .06 * n1(q * 6.); s.coat = mix(.55, 1.6, heat);
s.n = normalize(s.n + (hash3(floor(q * 150.)) - .5) * .02 * (1. - heat));
s.glow = vec3(.9,.10,.02) * heat * .035;`,
    });
    material.userData.dark.uniforms = material.uniforms;
    const mesh = new THREE.Mesh(waxShapes[Number(isFine)], material);
    mesh.frustumCulled = false;
    desk.casts(mesh);
    mesh.visible = false;
    return Object.assign(mesh, { own });
  }

  // The seal itself: turned walnut, a brass collar, and the face with the star, cut the wrong way round.
  const seal = new THREE.Group();
  const brass = stuff({ surface: "s.color = vec3(.92,.58,.22); s.metal = 1.; s.rough = .20 + .16 * n1(L.xz * 2. + L.y * 3.); s.n = normalize(s.n + (hash3(floor(vec2(atan(L.x, L.z) * 3., L.y * 240.))) - .5) * vec3(.02,.09,.02)); s.color *= .75 + .35 * n1(vec2(atan(L.x, L.z) * .3, L.y * 1.5)); s.ao = .75;" });
  const walnut = stuff({ more: WOOD, surface: "float g; s.color = wood(vec2(L.y * 2.2, atan(L.x, L.z) * .55 + L.x * .3), vec3(.050,.016,.007), vec3(.27,.105,.036), g); s.rough = .24 + .1 * g; s.coat = 1.1;" });
  thing(lathe([[0.001, 0.06], [0.44, 0.06], [0.468, 0.072], [0.47, 0.1], [0.468, 0.2], [0.45, 0.235], [0.36, 0.26], [0.2, 0.33], [0.165, 0.42], [0.175, 0.47], [0.235, 0.5], [0.245, 0.53], [0.235, 0.56], [0.2, 0.58]], 96), brass, { in: seal });
  thing(lathe([[0.19, 0.57], [0.225, 0.62], [0.2, 0.74], [0.215, 0.92], [0.3, 1.12], [0.385, 1.36], [0.4, 1.56], [0.33, 1.76], [0.18, 1.86], [0.001, 1.885]], 72, 80), walnut, { in: seal });
  thing(lathe([[0.001, 1.93], [0.05, 1.925], [0.085, 1.9], [0.09, 1.87], [0.06, 1.85]], 32), brass, { in: seal });
  const face = new THREE.CircleGeometry(0.47, 96).rotateX(Math.PI / 2);
  thing(face, stuff({
    uniforms: { relief: { value: relief }, wet: { value: 0 } },
    more: "uniform sampler2D relief; uniform float wet;",
    surface: `vec2 q = L.xz / .47; float k = .006; vec2 u = q * .5 + .5; float h = texture(relief, u).r;
vec2 g = vec2(texture(relief, u + vec2(k, 0.)).r - h, texture(relief, u + vec2(0., k)).r - h) / k * .11;
s.n = normalize(vec3(g.x, -1., g.y)); s.color = vec3(.95,.62,.25) * (.45 + .55 * (1. - h)); s.metal = 1.; s.rough = .22; s.ao = 1. - .5 * h;`,
  }), { at: [0, 0.058, 0], in: seal });
  desk.scene.add(seal);

  // The ladle that brings the wax, and the thread that runs from it.
  const ladle = new THREE.Group();
  const copper = stuff({ side: THREE.DoubleSide, surface: "s.color = mix(vec3(.80,.32,.16), vec3(.30,.10,.05), smoothstep(.35,.75,n1(L.xz * .9 + L.y))); s.metal = 1.; s.rough = .25; s.n = normalize(s.n + (hash3(floor(L.xz * 60.)) - .5) * .03);" });
  const molten = stuff({ surface: "s.color = vec3(.42,.012,.012); s.soft = vec3(.8,.06,.03); s.rough = .06; s.coat = 1.6; s.glow = vec3(.10,.008,.002);" });
  thing(lathe([[0.001, 0], [0.16, 0.012], [0.25, 0.07], [0.29, 0.18], [0.3, 0.26], [0.32, 0.27], [0.32, 0.285], [0.29, 0.28], [0.27, 0.18], [0.2, 0.07], [0.001, 0.035]], 56), copper, { in: ladle });
  thing(new THREE.CircleGeometry(0.275, 40).rotateX(-Math.PI / 2), molten, { at: [0, 0.2, 0], in: ladle });
  thing(new THREE.CylinderGeometry(0.035, 0.028, 1.5, 16), walnut, { at: [1.28, 0.55, 0], turn: [0, 0, -1.2], in: ladle });
  thing(new THREE.CylinderGeometry(0.02, 0.026, 0.5, 12), brass, { at: [0.45, 0.28, 0], turn: [0, 0, -1.2], in: ladle });
  desk.scene.add(ladle);
  const threadOwn = { flow: { value: 0 } };
  const thread = thing(new THREE.CylinderGeometry(0.03, 0.03, 1, 18, 40, true), stuff({
    uniforms: threadOwn, side: THREE.DoubleSide,
    more: "uniform float flow;",
    shape: "float t = position.y + .5; p.xz *= (.55 + .9 * t * t + .25 * sin(t * 13. + time * 24.) * (1. - t)) * flow; ",
    surface: "s.color = vec3(.42,.012,.012); s.soft = vec3(.9,.07,.03); s.rough = .07; s.coat = 1.6;",
  }));
  thread.visible = false;

  // The lamp: a shade of green enamel on a brass stem, coming in from above.
  const shade = lathe([[0.1, 0.62], [0.13, 0.55], [0.3, 0.5], [0.62, 0.22], [0.78, 0], [0.8, -0.02], [0.77, -0.01], [0.6, 0.19], [0.28, 0.46], [0.1, 0.5]], 72);
  const hood = new THREE.Group();
  hood.position.set(LAMP.x, LAMP.y - 0.1, LAMP.z);
  thing(shade, stuff({ side: THREE.DoubleSide, uniforms: { on: desk.uniforms.warm }, more: "uniform float on;", surface: "float in_ = gl_FrontFacing ? 0. : 1.; in_ = smoothstep(.0, .02, length(vec2(L.x, L.z)) * -.0 + (dot(N, vec3(0., -1., 0.)) > .15 ? 1. : 0.)); s.color = mix(vec3(.008,.055,.040), vec3(.8,.76,.66), in_); s.rough = .2; s.coat = 1.2; s.glow = vec3(1.,.60,.27) * in_ * 5. * on;" }), { in: hood, shadow: false });
  thing(new THREE.SphereGeometry(0.17, 24, 18), paint({ uniforms: { on: desk.uniforms.warm }, more: "uniform float on;", paint: "c = vec3(1.,.72,.42) * 16. * on;" }), { in: hood, at: [0, 0.1, 0], shadow: false });
  thing(new THREE.CylinderGeometry(0.035, 0.035, 4, 12), brass, { in: hood, at: [0, 2.6, 0], shadow: false });
  desk.scene.add(hood);
  // Its light in the air.
  let isLampSeen = true;
  const beam = thing(new THREE.PlaneGeometry(1, 1), paint({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { on: desk.uniforms.warm }, more: "uniform float on;",
    shape: "vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u_ = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); p = (r * position.x + u_ * position.y) * 9.; m = mat4(1.); m[3] = modelMatrix[3];",
    paint: "vec2 q = U * 2. - 1.; float r = length(q); c = vec3(1.,.55,.22) * (.045 * exp(-r * 3.) + .22 * exp(-r * 16.)) * smoothstep(1., .6, r) * on;",
  }), { at: [LAMP.x, LAMP.y - 0.05, LAMP.z], shadow: false, order: 20 });
  beam.frustumCulled = false;
  /** On a standing screen the lamp would hang in the picture: there only its light is seen. */
  desk.lampIsSeen = (isSeen) => (hood.visible = beam.visible = isLampSeen = isSeen);
  /** For things that hover high over the table the lamp goes up, k from 0 to 1, and burns stronger, so that the table stays as bright. */
  desk.raiseLamp = (k) => {
    LAMP.y = 3.7 + 5.8 * k;
    LAMP.z = -1.5 + 2.6 * k;
    desk.key.is.set(1.0, 0.63, 0.32).multiplyScalar(15.5 * (1 + 2.9 * k * (0.4 + 0.6 * k)));
    hood.position.set(LAMP.x, LAMP.y - 0.1, LAMP.z);
    beam.position.set(LAMP.x, LAMP.y - 0.05, LAMP.z);
  };

  // The hatch: a thick frame, a sill with snow on it, and the night behind.
  const plank = stuff({ more: WOOD, surface: "float g; float n_ = floor((P.x + 20.) / .82); float e = abs(fract((P.x + 20.) / .82) - .5); s.color = wood(vec2(P.y + n_ * 2.3, P.x * .8), vec3(.040,.017,.009), vec3(.150,.070,.032), g) * (.75 + .5 * hash(vec2(n_, 5.))); s.color *= .2 + .8 * smoothstep(.5, .48, e); s.rough = .6; s.ao = .8;" });
  const frame = stuff({ more: WOOD, surface: "float g; bool up = abs(N.x) > .7 || L.y > 0. ; s.color = wood(P.xy * vec2(1., 1.) + P.z, vec3(.075,.030,.014), vec3(.26,.125,.055), g); s.rough = .42; s.coat = .4;" });
  const wall = (w, h, x, y) => thing(new THREE.BoxGeometry(w, h, 0.3), plank, { at: [x, y, WALL - 0.15] });
  wall(10, 9, -7.1, 3.5);
  wall(10, 9, 7.1, 3.5);
  wall(4.4, 4, 0, 5.75);
  wall(4.4, 0.55, 0, 0.1);
  const beamOf = (w, h, d, x, y, z) => thing(new THREE.BoxGeometry(w, h, d, 1, 1, 1), frame, { at: [x, y, z] });
  beamOf(0.26, 3.7, 0.62, -2.13, 2.05, WALL);
  beamOf(0.26, 3.7, 0.62, 2.13, 2.05, WALL);
  beamOf(4.7, 0.26, 0.62, 0, 3.78, WALL);
  beamOf(4.9, 0.16, 1.1, 0, 0.36, WALL + 0.1);
  // Snow that lies on the sill outside.
  const drift = new THREE.PlaneGeometry(4.0, 0.7, 90, 14).rotateX(-Math.PI / 2);
  thing(drift, stuff({ shape: "float e = min(1., (2. - abs(position.x)) * 3.) ; p.y = .16 * e * smoothstep(.35, .1, position.z + .12 * sin(position.x * 3.)) * (.7 + .5 * n1(position.xz * .35)); ", surface: "s.color = vec3(.80,.87,.97); s.soft = vec3(.3,.42,.6); s.rough = .6; s.n = normalize(cross(dFdx(P), dFdy(P))); if (s.n.y < 0.) s.n = -s.n; s.n = normalize(s.n + (hash3(floor(P.xz * 70.)) - .5) * .25);" }), { at: [0, 0.43, WALL - 0.3], shadow: false });

  // Outside: a picture of the real field, far out of focus, and people between.
  thing(new THREE.PlaneGeometry(30, 16), paint({ uniforms: { view: { value: backdrop }, blue: desk.uniforms.blue }, more: "uniform sampler2D view;", paint: "vec2 u = U; c = vec3(0.); for (int i = 0; i < 9; i++) { float a = float(i) * 2.4, r = .012 * sqrt(float(i)); c += texture(view, u + vec2(cos(a), sin(a) * 2.) * r, 2.).rgb; } c = c / 9. * .9 * blue;" }), { at: [0, 1.2, -17], shadow: false });

  // The bowl for the coins, and the coins.
  const TRAY = new THREE.Vector3(2.72, 0, -0.75);
  const bowl = stuff({ more: WOOD, side: THREE.DoubleSide, surface: "float g; s.color = wood(L.xz * vec2(1.4, 1.) + L.y, vec3(.10,.040,.016), vec3(.34,.165,.066), g); s.rough = .38; s.coat = .5; s.ao = .55 + .45 * smoothstep(.0, .3, length(L.xz) - .2 + L.y);" });
  desk.bowl = thing(lathe([[0.001, 0.02], [0.42, 0.02], [0.66, 0.1], [0.78, 0.28], [0.8, 0.33], [0.76, 0.34], [0.72, 0.29], [0.6, 0.14], [0.36, 0.08], [0.001, 0.075]], 72, 70), bowl, { at: TRAY.toArray() });
  const coinShape = lathe([[0.001, 0.026], [0.132, 0.026], [0.136, 0.034], [0.158, 0.034], [0.164, 0.026], [0.164, -0.026], [0.158, -0.034], [0.136, -0.034], [0.132, -0.026], [0.001, -0.026]], 48);
  const gold = stuff({ surface: "s.color = vec3(1.,.66,.24) * (.7 + .4 * n1(L.xz * 3.)); s.metal = 1.; s.rough = .26; float a = atan(L.x, L.z); if (abs(N.y) < .3) s.n = normalize(s.n + vec3(cos(a), 0., -sin(a)) * sin(a * 90.) * .5); float h = length(L.xz); s.n = normalize(s.n + vec3(sin(L.x * 60. + sin(L.z * 38.) * 2.), 0., 0.) * .12 * smoothstep(.12, .1, h)); s.glow = vec3(.20,.105,.022) + vec3(.24,.13,.03) * max(N.y, 0.);" });
  const coins = [];
  /** With or without the bowl. While somebody reads, the wood does not shine. */
  desk.clear = (isClear, isRead = false) => {
    desk.uniforms.gleam.value = isRead ? 0.12 : 1;
    for (const one of [desk.bowl, ...coins]) one.visible = !isClear;
  };
  desk.newCoin = () => {
    const coin = thing(coinShape, gold, { at: [0, -5, 0] });
    coins.push(coin);
    return coin;
  };
  /** Where the coin with this number comes to lie. */
  desk.coinHome = (i) => {
    const a = i * 2.4 + 0.4;
    const r = i === 0 ? 0 : 0.12 + 0.24 * Math.sqrt((i % 7) / 7);
    return { x: TRAY.x + Math.cos(a) * r, y: 0.115 + Math.floor(i / 5) * 0.052 + (i % 3) * 0.012, z: TRAY.z + Math.sin(a) * r, tilt: 0.12 * Math.sin(i * 3.1), roll: 0.12 * Math.cos(i * 1.7) };
  };

  // The bank statement: smoother and whiter paper than all the other. A marker runs over the lines that say too much.
  const statementInk = sheet(1024, 1024);
  desk.statementInk = statementInk;
  const seen = { value: new THREE.Vector3() };
  desk.statement = thing(new THREE.PlaneGeometry(2.9, 2.9, 40, 40).rotateX(-Math.PI / 2), stuff({
    uniforms: { ink: { value: statementInk.texture }, seen, rows: { value: new THREE.Vector3(STATEMENT[1], STATEMENT[2], STATEMENT[3]) } }, side: THREE.DoubleSide,
    more: [PAPER, "uniform sampler2D ink; uniform vec3 seen, rows;"],
    shape: "p.y += .012 + .035 * pow(abs(position.x) / 1.45, 4.) + .02 * sin(position.z * 1.6 + 1.) + .02;",
    surface: `
vec2 u = vec2(L.x / 2.9 + .5, .5 - L.z / 2.9);
s.color = mix(paper(L.xz * 1.3 + 2., vec3(.80,.80,.77), s.n), vec3(.70,.70,.67), .4);
for (int i = 0; i < 3; i++) { float x = (u.x - .035) / .93, w = smoothstep(.047, .042, abs(1. - u.y - rows[i] + .012 + .004 * sin(u.x * 21.))) * step(0., x) * smoothstep(seen[i] + .004, seen[i] - .004, x); s.color *= mix(vec3(1.), vec3(1.10,.74,.16), w * .85); }
vec4 t = texture(ink, u); s.color = mix(s.color, t.rgb * t.rgb * .6, smoothstep(.05, .75, t.a) * .94); s.rough = .7; s.soft = vec3(.2,.2,.2);` }));
  desk.seen = seen;

  // What lies in an envelope: the slip, over it the carbon paper. And the back of the envelope under both.
  desk.inside = thing(new THREE.PlaneGeometry(SIZE[0], SIZE[1], 20, 14).rotateX(-Math.PI / 2), stuff({
    side: THREE.DoubleSide, more: PAPER, shape: `vec2 e = abs(position.xz) / vec2(${SIZE[0] / 2}, ${SIZE[1] / 2}); p.y += .03 * pow(max(e.x, e.y), 10.);`,
    surface: `s.color = paper(L.xz * 1.4 + 9., vec3(.70,.60,.46), s.n); vec2 h = vec2(${SIZE[0] / 2}, ${SIZE[1] / 2}) - abs(L.xz); float d = min(h.x, h.y); s.color *= 1. - .25 * smoothstep(.10, .085, d) * smoothstep(.07, .085, d); s.rough = .85; s.soft = vec3(.3,.2,.12);` }));
  const carbonOwn = { relief: { value: relief }, dent: { value: 0 }, lit: { value: 0 } };
  desk.carbon = Object.assign(thing(new THREE.PlaneGeometry(2.0, 1.5, 30, 22).rotateX(-Math.PI / 2), stuff({
    uniforms: carbonOwn, side: THREE.DoubleSide, more: "uniform sampler2D relief; uniform float dent, lit;",
    shape: "p.y += .035 * sin(position.x * 2.3 + 1.) + .03 * cos(position.z * 3.);",
    surface: `
vec2 q = (L.xz - vec2(${CARBON_AT}, 0.)) / ${SEAL}, r_ = q * .5 + .5; float in_ = smoothstep(1.02, .98, length(q)), k = .012; vec3 f = texture(relief, r_).rgb;
vec2 g = vec2(texture(relief, r_ + vec2(k, 0.)).r - texture(relief, r_ - vec2(k, 0.)).r, texture(relief, r_ + vec2(0., k)).r - texture(relief, r_ - vec2(0., k)).r) / (4. * k);
s.color = mix(vec3(.014,.020,.070), vec3(.030,.045,.140), n1(L.xz * .5) * .7 + n1(L.xz * 4.) * .3); s.rough = .38; s.coat = .35; s.soft = vec3(.01,.02,.08);
s.n = normalize(s.n + vec3(n1(L.xz * 1.1) - .5, 0., n1(L.xz * 1.1 + 3.) - .5) * .12 + vec3(g.x, 0., g.y) * in_ * dent * .16);
s.glow = vec3(.10,.30,1.) * in_ * smoothstep(.02, .5, f.r + f.g * .35) * (lit + dent * .10);` })), { own: carbonOwn });
  // The stamp on its way through the layers: a ring of blue light that sinks, and leaves a soft trail.
  const wayOwn = { sunk: { value: 0 }, strong: { value: 0 } };
  desk.way = Object.assign(thing(new THREE.CylinderGeometry(SEAL, SEAL, 1, 64, 1, true).translate(0, -0.5, 0), paint({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: wayOwn, more: "uniform float sunk, strong;",
    paint: "float y = 1. - U.y, d = sunk - y; float trail = step(0., d) * (.10 + .55 * exp(-d * 7.)); float head = exp(-pow(d / .018, 2.)); c = vec3(.12,.34,1.) * (trail * (.7 + .3 * sin(U.x * 6.2832 * 24.)) + head * 1.8) * strong;" }), { shadow: false, order: 15 }), { own: wayOwn });
  desk.way.visible = false;

  // Ida's hands in mittens, and her pencil.
  const wear = { yarn: "#e9dcc4", cloth: "#7a2f4c", over: true };
  desk.hands = [1, -1].map((side) => {
    const hand = mitten(desk, side, wear);
    hand.scale.setScalar(2.1);
    desk.scene.add(hand);
    return hand;
  });
  const pencil = new THREE.Group();
  thing(new THREE.CylinderGeometry(0.055, 0.055, 1.5, 6).translate(0, 1.0, 0), stuff({ surface: "s.color = vec3(.62,.30,.035); s.rough = .3; s.coat = .8;" }), { in: pencil });
  thing(new THREE.CylinderGeometry(0.055, 0.012, 0.2, 24).translate(0, 0.15, 0), stuff({ surface: "s.color = vec3(.62,.42,.24); s.rough = .7;" }), { in: pencil });
  thing(new THREE.CylinderGeometry(0.013, 0.003, 0.05, 12).translate(0, 0.025, 0), stuff({ surface: "s.color = vec3(.03); s.rough = .4;" }), { in: pencil });
  desk.scene.add(pencil);
  desk.pencil = pencil;

  // The spike on which a mint puts every slip that has been used.
  const spike = new THREE.Group();
  thing(lathe([[0.001, 0.09], [0.12, 0.09], [0.34, 0.06], [0.38, 0.03], [0.38, 0], [0.001, 0]], 48), gold, { in: spike });
  thing(new THREE.CylinderGeometry(0.006, 0.036, 1.25, 16).translate(0, 0.7, 0), gold, { in: spike });
  desk.scene.add(spike);
  desk.spike = spike;

  // A telephone. What stands on it is drawn while the film runs, and it shines by itself.
  const rounded = (w, h, r) => {
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2 + r, -h / 2);
    for (const [x, y, from] of [[1, -1, -0.5], [1, 1, 0], [-1, 1, 0.5], [-1, -1, 1]]) shape.absarc(x * (w / 2 - r), y * (h / 2 - r), r, from * Math.PI, (from + 0.5) * Math.PI);
    return shape;
  };
  const phone = new THREE.Group();
  const phoneInk = sheet(560, 1160);
  thing(new THREE.ExtrudeGeometry(rounded(1.24, 2.5, 0.17), { depth: 0.07, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 4, curveSegments: 14 }).rotateX(-Math.PI / 2), stuff({ surface: "s.color = vec3(.012,.014,.022); s.rough = .22; s.coat = 1.2;" }), { at: [0, 0.03, 0], in: phone });
  const front = new THREE.ShapeGeometry(rounded(1.14, 2.36, 0.13), 14);
  const spots = front.attributes.position;
  for (let i = 0; i < spots.count; i++) front.attributes.uv.setXY(i, spots.getX(i) / 1.14 + 0.5, spots.getY(i) / 2.36 + 0.5);
  thing(front.rotateX(-Math.PI / 2), paint({ uniforms: { ink: { value: phoneInk.texture } }, more: "uniform sampler2D ink;", paint: "vec3 t = texture(ink, U).rgb; c = t * t * .95;" }), { at: [0, 0.129, 0], in: phone, shadow: false });
  desk.scene.add(phone);
  Object.assign(desk, { phone, phoneInk });

  // Breath and flakes behind the hatch.
  const puffs = Array.from({ length: 8 }, () => {
    const own = { age: { value: 1 } };
    const puff = thing(new THREE.PlaneGeometry(1.1, 1.1), paint({ uniforms: own, transparent: true, depthWrite: false, more: "uniform float age;", paint: "vec2 q = U * 2. - 1.; float r = length(q); float n_ = n1(U * .35 + vec2(age * .1, -age * .2)); c = vec3(.75,.80,.92) * .9; alpha = smoothstep(1., .1, r) * smoothstep(.25, .8, n_ + .25 * (1. - r)) * .5 * smoothstep(0., .12, age) * pow(max(1. - age, 0.), 1.4);" }), { shadow: false, order: 10 });
    puff.visible = false;
    return Object.assign(puff, { own });
  });
  let nextPuff = 0;
  desk.breathe = (x, y, z) => {
    const puff = puffs[nextPuff++ % puffs.length];
    puff.position.set(x, y, z);
    puff.own.age.value = 0;
    puff.visible = true;
  };
  const flakes = many(new THREE.PlaneGeometry(1, 1), paint({
    transparent: true, depthWrite: false, uniforms: { fall: (desk.fall = { value: 0.25 }) }, more: "uniform float fall; varying float seen;",
    shape: `vec3 h = hash3(vec2(float(gl_InstanceID), 3.)), g = hash3(vec2(float(gl_InstanceID), 9.));
float y = fract(h.y - time * (.05 + .05 * g.x)); vec3 at = vec3((h.x - .5) * 13. + sin(time * (.4 + g.y) + h.z * 40.) * .35, y * 8. - 1.4, -5.2 - h.z * 9.);
seen = step(g.z, fall); m = mat4(1.); m[3] = vec4(at, 1.); p = position * (.035 + .05 * g.y);`,
    paint: "float r = length(U * 2. - 1.); c = vec3(.62,.76,1.) * 1.1; alpha = smoothstep(1., .2, r) * seen * .9;",
  }), 700);

  // Dust that floats in the light of the lamp.
  const dust = many(new THREE.PlaneGeometry(1, 1), paint({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { on: desk.uniforms.warm }, more: "uniform float on; varying float near_;",
    shape: `vec3 h = hash3(vec2(float(gl_InstanceID), 1.)), g = hash3(vec2(float(gl_InstanceID), 5.)); vec3 at = vec3((h.x - .5) * 8., .3 + h.y * 3.4, -2.5 + h.z * 5.5) + sin(time * (.1 + g * .15) + g.yzx * 30.) * .4;
near_ = 1. / (.5 + dot(at - vec3(${LAMP.x},${LAMP.y},${LAMP.z}), at - vec3(${LAMP.x},${LAMP.y},${LAMP.z}))); m = mat4(1.); m[3] = vec4(at, 1.); vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u_ = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); p = (r * position.x + u_ * position.y) * (.010 + .012 * g.z);`,
    paint: "float r = length(U * 2. - 1.); c = vec3(1.,.66,.36) * smoothstep(1., 0., r) * near_ * 1.6 * on;",
  }), 130);

  // Crumbs that jump when the seal comes down.
  const crumbOwn = { age: { value: 9 }, force: { value: 1 } };
  const crumbs = many(new THREE.TetrahedronGeometry(0.015), stuff({
    uniforms: crumbOwn, more: "uniform float age, force;",
    shape: `vec3 h = hash3(vec2(float(gl_InstanceID), 21.)); float a = h.x * 6.2832, v = (.5 + 2.2 * h.y) * force; float t = min(age, .16 + .34 * h.z); vec3 at = vec3(cos(a) * (.62 + v * t), .17 + (1.2 + 2.2 * h.z) * force * t - 6.5 * t * t, sin(a) * (.62 + v * t)); at.y = max(at.y, .15); m = mat4(1.); m[3] = vec4(at + vec3(${WAX.x}, 0., ${WAX.z + 0.14}), 1.); p = position * (.4 + h.z) * step(age, 2.5) * smoothstep(2.5, 1.8, age);`,
    surface: "s.color = vec3(.5,.02,.02); s.rough = .3; s.coat = 1.;",
  }), 30);
  desk.casts(crumbs);
  desk.jump = (force) => ((crumbOwn.age.value = 0), (crumbOwn.force.value = force));

  desk.light(0, [0, 2.6, -6.5], [0.5, 0.95, 1.9]); // the snow outside
  desk.light(1, [3.4, 2.2, 5.4], [2.6, 1.0, 0.32]); // the stove behind
  desk.light(2, [0, -50, 0], [0, 0, 0]);

  // The slips that come back. All numbers on one picture, each slip shows its part of it.
  const ATLAS = [4, 3];
  const slipInk = sheet(2048, 1152);
  desk.slipInk = slipInk;
  desk.SLIP = [1.0, 0.75];
  const slipShape = new THREE.PlaneGeometry(1.0, 0.75, 30, 22).rotateX(-Math.PI / 2);
  desk.slips = Array.from({ length: 12 }, (_, i) => {
    const own = { ink: { value: slipInk.texture }, cell: { value: new THREE.Vector2(i % ATLAS[0], ATLAS[1] - 1 - Math.floor(i / ATLAS[0])) }, cells: { value: new THREE.Vector2(...ATLAS) }, printed: { value: 1 }, relief: { value: relief }, own: { value: i * 1.7 }, bend: { value: 0.016 }, lit: { value: 0 }, back: { value: 0 } };
    const slip = thing(slipShape, stuff({ uniforms: own, side: THREE.DoubleSide, more: SLIP, shape: SLIP_SHAPE, surface: SLIP_SURFACE }), { at: [0, -9, 0] });
    slip.visible = false;
    return Object.assign(slip, { own });
  });

  // Her slip. Its number is there, and nobody can read it, on purpose.
  const ticketInk = sheet(1024, 768);
  desk.ticketInk = ticketInk;
  const ticketOwn = { ink: { value: ticketInk.texture }, cell: { value: new THREE.Vector2() }, cells: { value: new THREE.Vector2(1, 1) }, printed: { value: 0 }, relief: { value: relief }, own: { value: 2.2 }, bend: { value: 0.016 }, lit: { value: 0 }, back: { value: 0 } };
  desk.ticket = Object.assign(thing(slipShape, stuff({ uniforms: ticketOwn, side: THREE.DoubleSide, more: SLIP, shape: SLIP_SHAPE, surface: SLIP_SURFACE }), { size: SLIP_SIZE }), { own: ticketOwn });

  // The glass to read with: brass, a walnut handle, and in the middle the same table, closer.
  const inGlass = new THREE.WebGLRenderTarget(isPhone || isPlain ? 512 : 768, isPhone || isPlain ? 512 : 768, { type: THREE.HalfFloatType, samples: 4 });
  const near = new THREE.PerspectiveCamera(10, 1, 0.3, 60);
  const loupe = new THREE.Group();
  const RIM = 0.62;
  thing(new THREE.TorusGeometry(RIM, 0.055, 22, 90).rotateX(Math.PI / 2), brass, { in: loupe });
  const shaft = new THREE.Group();
  shaft.rotation.y = -0.72;
  loupe.add(shaft);
  thing(new THREE.CylinderGeometry(0.04, 0.05, 0.22, 20).rotateZ(Math.PI / 2), brass, { at: [RIM + 0.13, 0, 0], in: shaft });
  thing(lathe([[0.001, 0], [0.06, 0.005], [0.075, 0.05], [0.07, 0.3], [0.095, 0.7], [0.1, 0.92], [0.07, 1.06], [0.001, 1.09]], 40, 50).rotateZ(-Math.PI / 2), walnut, { at: [RIM + 0.22, 0, 0], in: shaft });
  const glass = thing(new THREE.CircleGeometry(RIM - 0.02, 80).rotateX(-Math.PI / 2), paint({
    uniforms: { view: { value: inGlass.texture } }, more: "uniform sampler2D view;",
    paint: `vec2 q = U * 2. - 1.; float r = length(q); vec2 b = q * (.86 + .14 * r * r);
float k = .012 * r * r; c = vec3(texture(view, (b * (1. + k)) * .5 + .5).r, texture(view, b * .5 + .5).g, texture(view, (b * (1. - k)) * .5 + .5).b);
c *= 1. - .55 * smoothstep(.80, 1., r); c *= 1.06;
vec3 v = normalize(eye - P); vec3 n = normalize(vec3(q.x * .5, 1., q.y * .5)); vec3 m_ = mirror(P, reflect(-v, n), .05); c += m_ * (.035 + .5 * pow(1. - max(dot(n, v), 0.), 5.));
vec3 n2_ = normalize(vec3(-q.x * .6, 1., -q.y * .6)); c += mirror(P, reflect(-v, n2_), .05) * .03;`,
  }), { shadow: false, in: loupe });
  loupe.visible = false;
  desk.scene.add(loupe);
  desk.loupe = loupe;
  desk.before = () => {
    if (!loupe.visible) return;
    const { camera } = desk;
    near.position.copy(camera.position);
    near.up.set(0, 1, 0).applyQuaternion(camera.quaternion);
    const under = loupe.position.clone();
    // What lies on the table below the middle of the glass, seen along the line of the eye.
    const way = under.clone().sub(camera.position);
    under.addScaledVector(way, (under.y - 0.05) / Math.max(0.1, camera.position.y - under.y));
    near.lookAt(under);
    near.fov = (Math.atan(RIM / camera.position.distanceTo(loupe.position)) * 2 * 180) / Math.PI / 1.75;
    near.updateProjectionMatrix();
    near.updateMatrixWorld();
    loupe.visible = false;
    beam.visible = false;
    renderer.setRenderTarget(inGlass);
    renderer.render(desk.scene, near);
    loupe.visible = true;
    beam.visible = isLampSeen;
  };

  desk.newEnvelope = newEnvelope;
  desk.newWax = newWax;
  Object.assign(desk, { seal, ladle, thread, threadOwn, SIZE, WALL, TRAY });
  // The same light once more, for the people behind the hatch.
  desk.lamps = lampsFor(desk, [["sky", "#5f86c8", 0.45, "#6a5a50"], ["lamp", "#ffd6ad", 11, [-0.9, 3.2, -2.6]], ["moon", "#a9c8ff", 4.2, [-4, 5, -10]], ["lamp", "#ffc890", 5, [0.3, 1.0, -2.9], 6]]);
  desk.visitor = (cast) => guest(desk, cast, { size: 2.55 });
  desk.live = (dt) => {
    live(desk, dt);
    crumbOwn.age.value += dt;
    for (const puff of puffs) {
      if (!puff.visible) continue;
      puff.own.age.value += dt / 2.2;
      puff.position.y += dt * 0.25;
      puff.position.z += dt * 0.25;
      puff.scale.setScalar(0.45 + puff.own.age.value * 1.2);
      puff.visible = puff.own.age.value < 1;
    }
    desk.uniforms.lightIs.value[1].x = 2.6 * (0.9 + 0.12 * Math.sin(time.value * 9) * Math.sin(time.value * 3.7));
  };
  return desk;
}
