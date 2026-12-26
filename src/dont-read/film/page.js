// The most boring page in the world, and what is behind its words. Lengths are in em: one em is the size of its letters.
import { DESK, folio } from "./folio.js";
import { noise, renderer, THREE, world } from "./stage.js";
import { quad, set, TYPE_FRAGMENT, TYPE_VERTEX, typeUniforms, widthOf } from "./type.js";

export const HOLES = 6;
export const LINE = 1.62;
const PETALS = 9;
const SLOT = 512;

export const paper = {
  holeAt: { value: Array.from({ length: HOLES }, () => new THREE.Vector4(0, 0, 1, 0)) }, // x, y, radius, seed
  open: { value: new Float32Array(HOLES) }, // 0 whole, 1 open
  glow: { value: Array.from({ length: HOLES }, () => new THREE.Vector4(0, 0, 0, 0)) }, // light that comes out of the hole
  press: { value: new THREE.Vector4(0, 0, 0, 0) }, // where a finger or something behind it pushes the page: x, y, how far, how wide
  beat: { value: new THREE.Vector4(0, 0, 0, 0) }, // the heart: x, y, how far it pushes, how far the wave has run
  dent: { value: new THREE.Vector4(0, 0, 0, 1) }, // gravity: x, y, how strongly it bends, radius
  heat: { value: new THREE.Vector4(0, 0, 0, 1) }, // the star: x, y, how hot, how far
  shadow: { value: null },
  region: { value: new THREE.Vector4(0, 0, 10, 10) }, // what the picture of shadows covers: middle and half its sides
  isShadow: { value: 0 },
  water: { value: null },
  pool: { value: new THREE.Vector4(0, 0, 1, 1) }, // what the picture of water covers
  wet: { value: 0 },
  eye: { value: new THREE.Vector3() },
  aside: { value: 0 }, // 1: the letters of the page are gone
  dim: { value: 0 }, // 1: the lamp over the page is low, and what is in the holes shines
};
export const KEY = new THREE.Vector3(-0.42, 0.62, 0.66).normalize();

const WAVES = [[2, 0.1], [3, 0.075], [5, 0.05], [9, 0.026], [17, 0.017], [31, 0.012]];
export const rimAt = (angle, seed, radius) => radius * WAVES.reduce((sum, [times, part], k) => sum + part * Math.sin(angle * times + seed * (k + 1.7) * 2.3), 1);
export const WIDER = 1.2;

export const PAPER = `
uniform vec4 holeAt[${HOLES}], glow[${HOLES}]; uniform float open[${HOLES}];
uniform vec4 press, beat, dent, heat, region, pool; uniform float isShadow, wet, time, dim; uniform sampler2D shadow, noise, water; uniform vec3 eye;
const vec3 KEY = vec3(${KEY.x}, ${KEY.y}, ${KEY.z});
float rimAt(float a, float seed){ return 1. ${WAVES.map(([times, part], k) => `+ ${part} * sin(a * ${times}. + seed * ${((k + 1.7) * 2.3).toFixed(4)})`).join(" ")}; }
/** How far outside of a hole a point lies, less than nothing inside. */
float outside(vec2 p, int i){ vec2 q = (p - holeAt[i].xy) / vec2(${WIDER}, 1.); return length(q) - holeAt[i].z * rimAt(atan(q.y, q.x), holeAt[i].w); }
/** Where a point of the page really is. */
vec3 lie(vec2 p){
  vec3 o = vec3(p, 0.);
  if (abs(dent.z) > .0001) { vec2 v = p - dent.xy; float r = length(v) + .001; float R = dent.w;
    o.xy -= v / r * dent.z * R * R * .62 / sqrt(r * r + R * R * .35) * exp(-r * .035); o.z -= dent.z * 3.4 * exp(-r * r / (R * R * 3.2)); }
  { vec2 v = p - press.xy; o.z += press.z * exp(-dot(v, v) / (press.w * press.w)); }
  if (beat.w > 0.) { float r = length(p - beat.xy); float x = r - beat.w; o.z += beat.z * exp(-r * .055) * exp(-x * x * .16); o.z += beat.z * .8 * exp(-r * r * .012); }
  for (int i = 0; i < ${HOLES}; i++) if (open[i] > 0.) { float d = max(outside(p, i), 0.); o.z += smoothstep(0., .5, open[i]) * .55 * exp(-d * 1.1); }
  return o;
}
vec4 shadowClip(vec3 p){ vec2 q = p.xy - KEY.xy / KEY.z * p.z; return vec4((q - region.xy) / region.zw, 1. - clamp(p.z, 0., 30.) / 15., 1.); }
/** How much of the light arrives at a point of the page: sharp where something touches it, soft where it hangs high. */
float litAt(vec2 p, vec2 pixel){
  vec2 u = (p - region.xy) / region.zw * .5 + .5;
  if (u.x < .01 || u.y < .01 || u.x > .99 || u.y > .99) return 1.;
  float turn = fract(sin(dot(pixel, vec2(12.9898, 78.233))) * 43758.5) * 6.283;
  float high = 0., many = 0.;
  for (int k = 0; k < 10; k++) { float a = turn + float(k) * 2.4, r = sqrt((float(k) + .5) / 10.) * 1.5; float h = texture2D(shadow, u + vec2(cos(a), sin(a)) * r / region.zw * .5).r; if (h > .03) { high += h; many += 1.; } }
  if (many < 1.) return 1.;
  high /= many; float wide = .05 + min(high * .34, 1.7), dark = 0.;
  for (int k = 0; k < 18; k++) { float a = turn + float(k) * 2.4, r = sqrt((float(k) + .5) / 18.) * wide; dark += step(.03, texture2D(shadow, u + vec2(cos(a), sin(a)) * r / region.zw * .5).r); }
  return 1. - dark / 18. * mix(.62, .30, smoothstep(0., 7., high));
}
vec3 paperAt(vec2 p, float near){ vec4 a = texture2D(noise, p * .23), b = texture2D(noise, p * .021); return vec3(.925,.918,.90) * (.985 + .03 * a.a * near) * (.985 + .03 * b.r * near); }`;

/** Sets the page. Gives back its letters, the words that can be opened and how large it is. */
export function layout({ head, text, ask }, column) {
  const letters = []; // x, y, cell, seed, size
  const words = [];
  let y = 0;
  const put = (line, x, size) => {
    for (const [dx, cell] of set(line)) letters.push({ x: x + dx * size, y, cell, size });
  };
  const left = -column / 2;
  put(head, left, 1.75);
  const stop = { x: left + (widthOf(head) - widthOf(".") * 0.55) * 1.75, y: 0.1 };
  y -= LINE * 1.9;
  const space = widthOf(" ");
  for (const paragraph of text) {
    let x = left;
    for (const raw of paragraph.split(" ")) {
      const isKey = raw.startsWith("*");
      const word = raw.replaceAll("*", "");
      const long = widthOf(word);
      if (x + long > -left && x > left) {
        x = left;
        y -= LINE;
      }
      if (isKey) {
        const plain = word.replace(/[.,:]/g, "");
        words.push({ text: plain, x: x + widthOf(plain) / 2, y: y + 0.25, wide: widthOf(plain), from: letters.length, many: plain.length });
      }
      put(word, x, 1);
      x += long + space;
    }
    y -= LINE * 1.75;
  }
  return { letters, words, stop, column, low: y + LINE, ask };
}

const VERTEX = `varying vec3 at, vN; varying vec2 p; ${PAPER}
void main(){ p = position.xy; at = lie(p); vec3 a = lie(p + vec2(.05, 0.)) - at, b = lie(p + vec2(0., .05)) - at; vN = normalize(cross(a, b)); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`;

export function createPage(sheet) {
  const group = new THREE.Group();
  const uniforms = { ...paper, time: world.time, noise: { value: noise } };
  const { words } = sheet;

  // How large may each hole become without eating the next one?
  words.forEach((word, i) => {
    let radius = 5.6;
    words.forEach((other, k) => k !== i && (radius = Math.min(radius, Math.hypot((other.x - word.x) / WIDER, other.y - word.y) * 0.5 - 0.25)));
    word.radius = Math.max(3.4, radius);
    // It stays off the end of the page, where the sentence of the next one still has to be read.
    word.seed = 1 + i * 1.37;
    paper.holeAt.value[i].set(word.x, word.y, word.radius, word.seed);
  });

  // The sheet
  const plane = new THREE.PlaneGeometry(170, 150, 480, 420);
  plane.translate(0, sheet.low / 2, 0);
  const page = new THREE.Mesh(plane, new THREE.ShaderMaterial({
    uniforms: { ...uniforms, ...folio },
    alphaToCoverage: true,
    vertexShader: VERTEX,
    fragmentShader: `varying vec3 at, vN; varying vec2 p; ${PAPER} ${DESK}
void main(){
  float up = 0.; float rim = 9.; vec3 spill = vec3(0.); vec4 fine = texture2D(noise, p * .9), rough = texture2D(noise, p * .31);
  for (int i = 0; i < ${HOLES}; i++) { if (open[i] <= 0.) continue; float d = outside(p, i); if (d < rim) { rim = d; up = smoothstep(.2, .55, open[i]); }
    float r = max(d, 0.); vec2 to = normalize(p - holeAt[i].xy);
    spill += glow[i].rgb * (exp(-r * 1.3) * .34 + .10 * exp(-r * .20)) * smoothstep(.1, .9, open[i]) * (.7 + .3 * dot(to, -KEY.xy)); }
  // The skin of the paper goes a little farther back than the paper: a white, woolly edge.
  float torn = rim + (fine.r - .5) * .22 + (rough.g - .5) * .16 + (1. - up) * .06;
  if (torn < -.02) discard;
  vec3 n = normalize(vN);
  vec4 a = texture2D(noise, p * .23), b = texture2D(noise, p * .47 + 3.3);
  float near = smoothstep(95., 22., length(eye - at));
  n = normalize(n + vec3(a.r - .5, a.g - .5, 0.) * .065 * near + vec3(b.b - .5, b.r - .5, 0.) * .055 * near);
  float light = dot(n, KEY) / KEY.z, lit = litAt(at.xy, gl_FragCoord.xy);
  vec3 c = oldBook(paperAt(p, near), p);
  float wool = smoothstep(.34, .0, torn) * up;
  c = mix(c, vec3(.965,.955,.935) * (.80 + .4 * fine.a), wool * .85);
  c *= mix(vec3(1.), vec3(1.05,1.02,.98) * light, .9) * mix(vec3(.60,.66,.80), vec3(1.), lit);
  // A dark line where the paper turns up.
  c *= 1. - .16 * exp(-pow(abs(torn - .55) / .35, 2.)) * up;
  c *= mix(vec3(1.), vec3(.50,.50,.54), dim);
  c += spill * c;
  // Light from behind comes through.
  if (heat.z > 0.) { float r = length((p - heat.xy) / vec2(1.15, 1.)); float through = exp(-r * r / (heat.w * heat.w));
    c = mix(c, c * vec3(1.05,.74,.40), min(heat.z * through * 1.2, 1.)) + vec3(.62,.27,.07) * heat.z * through * (.5 + .7 * a.r) * (.5 + .5 * a.a);
    float singe = exp(-max(torn, 0.) * 2.2) * smoothstep(0., .3, heat.z) * step(rim, 8.) * smoothstep(heat.w * 1.6, heat.w * .4, r); c *= mix(vec3(1.), vec3(.32,.15,.07), singe * .85); c += vec3(5.,1.3,.18) * exp(-max(torn, 0.) * 13.) * singe * (.5 + .9 * texture2D(noise, p * .3 + time * .11).r); }
  if (wet > 0.) {
    vec2 w = (p - pool.xy) / pool.zw * .5 + .5;
    if (w.x > 0. && w.y > 0. && w.x < 1. && w.y < 1.) {
      vec4 s = texture2D(water, w); vec2 rest = smoothstep(vec2(0.), vec2(.10), w) * smoothstep(vec2(1.), vec2(.90), w); s.rga *= rest.x * rest.y; vec2 e = 1. / vec2(textureSize(water, 0));
      vec2 slope = vec2(texture2D(water, w + vec2(e.x, 0.)).r - texture2D(water, w - vec2(e.x, 0.)).r, texture2D(water, w + vec2(0., e.y)).r - texture2D(water, w - vec2(0., e.y)).r);
      float film = smoothstep(.01, .10, s.r);
      vec3 wn = normalize(vec3(-slope * 7., 1.));
      // The ink that ran out of the words: blue and black part on the way.
      float ink = s.g; vec3 stain = exp(-ink * vec3(2.7, 2.05, 1.25) * (.75 + .5 * fine.a));
      c *= mix(vec3(1.), vec3(.80,.815,.82), smoothstep(0., .5, s.a) * .8);
      c *= stain;
      c *= mix(vec3(1.), vec3(.78,.95,.965), film * min(s.r * 1.6, 1.));
      vec3 v = normalize(eye - at), h = normalize(v + KEY);
      c += film * (pow(max(dot(wn, h), 0.), 260.) * 2.2 + pow(max(dot(wn, normalize(v + vec3(.5,.35,.75))), 0.), 60.) * .22) * vec3(1.,.98,.94);
      c += film * vec3(.55,.75,.85) * pow(1. - clamp(dot(wn, v), 0., 1.), 3.) * .7;
      c *= 1. - .34 * film * smoothstep(.02, .30, length(slope)) * step(0., dot(slope, vec2(.4, -.6)));
    }
  }
  gl_FragColor = vec4(c, clamp((torn + .02) / max(fwidth(torn), .001), 0., 1.));
}`,
  }));
  page.frustumCulled = false;
  page.renderOrder = 5;
  group.add(page);

  // The letters
  const g = quad();
  const many = sheet.letters.length;
  const place = new Float32Array(many * 4);
  const more = new THREE.InstancedBufferAttribute(new Float32Array(many * 2), 2).setUsage(THREE.DynamicDrawUsage);
  sheet.letters.forEach(({ x, y, cell, size }, i) => {
    place.set([x, y, cell, (i * 0.61803) % 1], i * 4);
    more.setXY(i, size, 0);
  });
  g.setAttribute("place", new THREE.InstancedBufferAttribute(place, 4));
  g.setAttribute("more", more);
  g.instanceCount = many;
  const flatness = { value: 0 }; // 1 prints the letters into a picture instead
  const frame = { value: new THREE.Vector4() };
  const print = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, ...typeUniforms, flatness, frame },
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -8,
    vertexShader: `attribute vec4 place; attribute vec2 more; uniform float flatness, aside; uniform vec4 frame; varying vec3 at; varying vec2 p; varying float shown, seed; ${PAPER} ${TYPE_VERTEX}
void main(){
  cellOf(place.z, position.xy); seed = place.w;
  p = place.xy + cornerOf(position.xy) * more.x; shown = 1. - more.y;
  if (flatness > .5) { at = vec3(p, 0.); gl_Position = vec4((p - frame.xy) / frame.zw, 0., 1.); return; }
  shown *= 1. - aside;
  for (int i = 0; i < ${HOLES}; i++) if (open[i] > 0. && outside(place.xy + vec2(.25, .2), i) < .12) shown = 0.;
  at = lie(p); at.z += .02;
  gl_Position = shown <= 0. ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(at, 1.);
}`,
    fragmentShader: `uniform float flatness; varying vec3 at; varying vec2 p; varying float shown, seed; ${PAPER} ${TYPE_FRAGMENT}
void main(){
  vec2 ink = inkOf(flatness * .01 + .010);
  if (flatness > .5) { gl_FragColor = vec4(ink.x); return; }
  if (ink.x < .01) discard;
  vec3 c = vec3(.030,.033,.052); float a = pow(ink.x, .72) * .95 * shown;
  c *= mix(vec3(1.), vec3(1.1), litAt(at.xy, gl_FragCoord.xy));
  if (wet > 0.) { vec2 w = (p - pool.xy) / pool.zw * .5 + .5; if (w.x > 0. && w.y > 0. && w.x < 1. && w.y < 1.) { vec4 s = texture2D(water, w); vec2 rest = smoothstep(vec2(0.), vec2(.10), w) * smoothstep(vec2(1.), vec2(.90), w); s.b = mix(1., s.b, rest.x * rest.y); a *= mix(1., .10 + .9 * s.b, wet); c = mix(c, vec3(.08,.11,.22), 1. - s.b); } }
  if (heat.z > 0.) { float r = length((p - heat.xy) / vec2(1.15, 1.)); float t = heat.z * exp(-r * r / (heat.w * heat.w)); float e = smoothstep(.25, .75, t * 1.7 + (seed - .5) * .35); c = mix(c, vec3(4.2,1.05,.13), e); a *= 1. - smoothstep(.62, .98, t * 1.55 + (seed - .5) * .5); }
  gl_FragColor = vec4(c, a);
}`,
  });
  const letters = new THREE.Mesh(g, print);
  letters.frustumCulled = false;
  letters.renderOrder = 6;
  group.add(letters);

  // What is printed on the pieces that curl up
  const ink = new THREE.WebGLRenderTarget(SLOT * 3, SLOT * 2, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const alone = new THREE.Scene();
  const nobody = new THREE.Camera();
  /** Prints the letters of a part of the page into a picture. */
  function printInto(target, [x, y, w, h]) {
    flatness.value = 1;
    frame.value.set(x, y, w, h);
    alone.add(letters);
    renderer.setRenderTarget(target);
    renderer.render(alone, nobody);
    group.add(letters);
    flatness.value = 0;
  }
  function printPieces() {
    renderer.setRenderTarget(ink);
    renderer.setClearColor(0, 0);
    ink.scissorTest = true;
    words.forEach(({ x, y, radius }, i) => {
      ink.viewport.set((i % 3) * SLOT, Math.floor(i / 3) * SLOT, SLOT, SLOT);
      ink.scissor.copy(ink.viewport);
      renderer.setRenderTarget(ink);
      renderer.clear();
      printInto(ink, [x, y, radius * 1.6, radius * 1.6]);
    });
  }

  // The pieces: each hangs on the rim and rolls itself up from the tear.
  const [across, along] = [12, 24];
  const spot = [];
  const hinge = [];
  const way = [];
  const own = [];
  const index = [];
  const loose = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
  words.forEach((word, i) => {
    const random = loose(77 + i * 991);
    const cuts = Array.from({ length: PETALS }, (_, k) => ((k + 0.5 + (random() - 0.5) * 0.5) / PETALS) * Math.PI * 2);
    const rim = (angle) => {
      const r = rimAt(angle, word.seed, word.radius);
      return [word.x + Math.cos(angle) * r * WIDER, word.y + Math.sin(angle) * r];
    };
    const tears = cuts.map((angle) => {
      const [a, b] = [rim(angle), [word.x + Math.cos(angle) * word.wide * 0.52, word.y + Math.sin(angle) * 0.12 + (random() - 0.5) * 0.14]];
      const [nx, ny] = [-(b[1] - a[1]), b[0] - a[0]];
      const long = Math.hypot(nx, ny);
      const [k1, k2, k3] = [random() * 6, random() * 6, random() * 6];
      return (s) => {
        const off = (Math.sin(s * 5 + k1) * 0.34 + Math.sin(s * 13 + k2) * 0.12 + Math.sin(s * 31 + k3) * 0.05) * Math.min(1, s * 4) * Math.min(1, (1 - s) * 5);
        return [a[0] + (b[0] - a[0]) * s + (nx / long) * off, a[1] + (b[1] - a[1]) * s + (ny / long) * off];
      };
    });
    for (let k = 0; k < PETALS; k++) {
      const [from, to] = [cuts[k], k + 1 < PETALS ? cuts[k + 1] : cuts[0] + Math.PI * 2];
      const [one, two] = [tears[k], tears[(k + 1) % PETALS]];
      const middle = rim((from + to) / 2);
      const tip = [(one(1)[0] + two(1)[0]) / 2, (one(1)[1] + two(1)[1]) / 2];
      const long = Math.hypot(tip[0] - middle[0], tip[1] - middle[1]);
      const d = [(tip[0] - middle[0]) / long, (tip[1] - middle[1]) / long];
      const [delay, curl] = [random(), 0.82 + random() * 0.42];
      const base = spot.length / 3;
      for (let v = 0; v <= along; v++) {
        for (let u = 0; u <= across; u++) {
          const [a, s] = [u / across, v / along];
          const [p, q, h] = [one(s), two(s), rim(from + (to - from) * a)];
          const flat = [0, 1].map((j) => p[j] + (q[j] - p[j]) * a + (h[j] - (one(0)[j] + (two(0)[j] - one(0)[j]) * a)) * (1 - s) ** 2);
          // The first row reaches back under the page.
          const under = v === 0 ? 0.5 : 0;
          spot.push(flat[0] - d[0] * under, flat[1] - d[1] * under, 0);
          hinge.push(h[0], h[1], (flat[0] - h[0]) * d[0] + (flat[1] - h[1]) * d[1] - under, long);
          way.push(d[0], d[1], delay, curl);
          const wide = Math.hypot(q[0] - p[0], q[1] - p[1]);
          own.push(i, Math.min(a, 1 - a) * wide, (1 - s) * long, k);
          if (u < across && v < along) {
            const c = base + v * (across + 1) + u;
            index.push(c, c + 1, c + across + 1, c + across + 1, c + 1, c + across + 2);
          }
        }
      }
    }
  });
  const skin = new THREE.BufferGeometry();
  skin.setAttribute("position", new THREE.Float32BufferAttribute(spot, 3));
  skin.setAttribute("hinge", new THREE.Float32BufferAttribute(hinge, 4));
  skin.setAttribute("way", new THREE.Float32BufferAttribute(way, 4));
  skin.setAttribute("own", new THREE.Float32BufferAttribute(own, 4));
  skin.setIndex(index);
  const petals = new THREE.Mesh(skin, new THREE.ShaderMaterial({
    uniforms: { ...uniforms, ink: { value: ink.texture } },
    side: THREE.DoubleSide,
    alphaToCoverage: true,
    vertexShader: `attribute vec4 hinge, way, own; varying vec3 at; varying vec2 p; varying vec4 vOwn; varying float vOpen; varying vec3 vN; ${PAPER}
void main(){
  int i = int(own.x + .5); float o = open[i]; p = position.xy; vOwn = own; vOpen = o;
  // First the tear runs from the word to the rim, then the pieces roll up one after the other.
  float go = smoothstep(.16 + way.z * .22, .74 + way.z * .26, o);
  float swing = sin(time * (1.1 + way.z) + way.z * 20.) * .05 * go;
  float whole = go * (3.55 * way.w + swing), lift = go * .30 + smoothstep(0., .2, o) * .05;
  float q = max(hinge.z, 0.), x = 0., z = 0., step_ = q / 14., f = 0.;
  for (int k = 0; k < 14; k++) { float t = (float(k) + .5) * step_ / hinge.w; f = lift + whole * pow(t, 1.35) * (1. + .35 * t * go); x += cos(f) * step_; z += sin(f) * step_; }
  vN = vec3(-way.xy * sin(f), cos(f));
  vec2 aside = position.xy - hinge.xy - way.xy * hinge.z;
  vec3 root = lie(hinge.xy);
  at = root + vec3(aside * (1. - .10 * go * q / hinge.w) + way.xy * (x + min(hinge.z, 0.)), z + min(hinge.z, 0.) * .12 - .012);
  // In the first moment it only trembles.
  at.z += smoothstep(0., .12, o) * (1. - go) * .35 * (q / hinge.w) * (1. + sin(time * 31. + own.w * 2.) * .2);
  vec4 c = isShadow > .5 ? shadowClip(at) : projectionMatrix * viewMatrix * vec4(at, 1.);
  gl_Position = o <= 0. ? vec4(2., 2., 2., 1.) : c;
}`,
    fragmentShader: `varying vec3 at; varying vec2 p; varying vec4 vOwn; varying float vOpen; varying vec3 vN; uniform sampler2D ink; ${PAPER}
void main(){
  int i = int(vOwn.x + .5);
  vec4 fine = texture2D(noise, p * .9), rough = texture2D(noise, p * .31);
  // The tear itself: it opens from the word outwards, and its edges are wool.
  float run = smoothstep(0., .42, vOpen) * 9. - vOwn.z;
  float side_ = min(vOwn.y, vOwn.z + .3), torn = side_ - (.05 + .13 * fine.r + .10 * rough.g) * smoothstep(-.4, .8, holeAt[i].z - vOwn.z + run - 5.) * smoothstep(0., .25, vOpen);
  if (torn < 0.) discard;
  if (isShadow > .5) { gl_FragColor = vec4(at.z, 0., 0., 1.); return; }
  vec3 n = normalize(vN), v = normalize(eye - at); bool isFront = gl_FrontFacing; if (dot(n, v) < 0.) n = -n;
  vec4 a = texture2D(noise, p * .23), b = texture2D(noise, p * .47 + 3.3);
  n = normalize(n + vec3(a.r - .5, a.g - .5, 0.) * .10 + vec3(b.b - .5, b.r - .5, 0.) * .10);
  vec2 q = (p - holeAt[i].xy) / (holeAt[i].z * 1.6) * .5 + .5;
  float word = texture2D(ink, (vec2(mod(float(i), 3.), floor(float(i) / 3.)) + clamp(q, .002, .998)) / vec2(3., 2.)).r;
  vec3 c = paperAt(p, 1.);
  float key = max(dot(n, KEY), 0.), back = max(dot(-n, KEY), 0.);
  c = isFront ? mix(c, c * vec3(.035,.038,.06), pow(word, .72) * .94) : mix(c * vec3(.985,.975,.955), c * vec3(.62,.62,.66), word * .20);
  float wool = smoothstep(.30, .02, torn) * smoothstep(.05, .3, vOpen);
  c = mix(c, vec3(.97,.96,.94) * (.80 + .4 * fine.a), wool * .85);
  float deep = (1. - .30 * smoothstep(1.2, 0., at.z) * smoothstep(.3, .8, vOpen));
  vec3 lit = vec3(1.22,1.17,1.10) * key + vec3(.30,.33,.40) * (.55 + .45 * n.z) + vec3(.55,.40,.25) * back * .55;
  float flat_ = 1. - smoothstep(.02, .3, vOpen);
  c *= mix(lit * deep, vec3(1.), flat_) * mix(vec3(1.), vec3(.50,.50,.54), dim);
  // What lives in the hole shines on it and through it.
  vec3 to = vec3(holeAt[i].xy, -1.5) - at; float d2 = dot(to, to); to = normalize(to);
  float face = max(dot(n, to), 0.), through = max(dot(-n, to), 0.);
  c += c * glow[i].rgb * (face * .62 + through * .42) * 14. / (10. + d2) * smoothstep(.1, .7, vOpen);
  gl_FragColor = vec4(c, clamp(torn / max(fwidth(torn), .001), 0., 1.));
}`,
  }));
  petals.frustumCulled = false;
  petals.renderOrder = 7;
  petals.layers.enable(1);
  group.add(petals);

  // The shadows: everything above the page, seen along the light.
  const shade = new THREE.WebGLRenderTarget(1024, 1024, { type: THREE.HalfFloatType, format: THREE.RedFormat, minFilter: THREE.LinearFilter });
  paper.shadow.value = shade.texture;
  const sunward = new THREE.Camera();
  sunward.layers.set(1);
  function castShadows(scene) {
    paper.isShadow.value = 1;
    paper.shadow.value = null;
    renderer.setRenderTarget(shade);
    renderer.setClearColor(0, 0);
    renderer.clear();
    renderer.render(scene, sunward);
    paper.shadow.value = shade.texture;
    paper.isShadow.value = 0;
  }
  /** Is a letter no longer on the page, because somebody took it or because it lies in a hole? */
  const isGone = (k) => {
    if (more.getY(k) > 0.5) return true;
    const { x, y } = sheet.letters[k];
    return words.some((word, i) => {
      if (paper.open.value[i] <= 0) return false;
      const [dx, dy] = [(x + 0.25 - word.x) / WIDER, y + 0.2 - word.y];
      return Math.hypot(dx, dy) < rimAt(Math.atan2(dy, dx), word.seed, word.radius) + 0.12;
    });
  };
  return { group, uniforms, isGone, words, letters: sheet.letters, more, printInto, printPieces, castShadows, page };
}
