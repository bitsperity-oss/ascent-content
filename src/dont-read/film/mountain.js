// The page stands up. A sheet of paper, thousands of letters on it, one height for both, and at night both are glass.
import { createGlass } from "./glass.js";
import { bake, createNet, EM, heightAt, LAND, SUN } from "./shape.js";
import { THREE, world } from "./stage.js";
import { quad, set, TYPE_FRAGMENT, TYPE_VERTEX, typeUniforms, widthOf } from "./type.js";

export const LANTERNS = 8;
const works = new THREE.TextureLoader().load("works.webp");
works.colorSpace = THREE.SRGBColorSpace;
works.anisotropy = 8;
export const mountain = {
  rise: { value: 0 }, // 0 flat, 1 stands
  night: { value: 0 }, // 0 paper, 1 glass; it runs down from the summit
  written: { value: 0 }, // how far from the question the letters have come, in units
  star: { value: 0 }, // the light over the summit
  pulse: { value: -1 }, // a ring of light that runs down from the summit
  lampAt: { value: Array.from({ length: LANTERNS }, () => new THREE.Vector4(0, 0, -99, 0)) },
  eye: { value: new THREE.Vector3() },
  works: { value: works }, // the pictures of the works, 4 x 3
  // The two open windows that are nearest: where they stand and how much light they give, which way they stand and what they show, how large
  paneAt: { value: [0, 1].map(() => new THREE.Vector4(0, 0, -99, 0)) },
  paneWay: { value: [0, 1].map(() => new THREE.Vector4(1, 0, 0, 0)) },
  paneSize: { value: [1, 1] },
  pixels: { value: 400 }, // half the height of the picture
  shape: { value: 1 },
  shift: { value: new THREE.Vector2() }, // so that the fibres of both sheets lie in one another
};
/** Where the question stands, in units. */
export const ASK = { x: 0, y: -9.6 };

export const GROUND = `
uniform sampler2D form, light, noise; uniform float rise, night, time;
const float EM = ${EM}.;
vec2 landOf(vec2 p){ return (p / EM - vec2(${LAND.x}., ${LAND.y}.)) / vec2(${LAND.w}., ${LAND.h}.); }
/** How far the ground has come up here: first the summit, then outward, and it swings a little past its place. */
float upAt(vec2 p){
  float t = clamp(rise * 1.75 - length(p / EM * vec2(.8, 1.)) * .062, 0., 1.);
  float e = t * t * (3. - 2. * t);
  return e + sin(t * 3.14159) * sin(t * 9.) * .035;
}
float heightOf(vec2 p){
  float up = upAt(p), t = clamp(rise * 1.75 - length(p / EM * vec2(.8, 1.)) * .062, 0., 1.);
  float wave = sin(t * 3.14159) * (sin(p.x * .09 + rise * 9.) * sin(p.y * .13 - rise * 14.)) * .9;
  return (texture2D(form, landOf(p)).r * up) * smoothstep(-12.9, -11.6, p.y / EM) * EM + wave * smoothstep(0., .1, rise);
}
/** 0 paper, 1 glass, and in between the front that runs down. */
float glassAt(vec2 p, float h){
  float far = 8.6 - h / EM + min(length(p / EM) * .28, 4.) + (texture2D(noise, p * .006).r - .5) * 1.6;
  return clamp((night * 15. - far) / 1.6 + .0, 0., 1.);
}`;

/** What a window throws on the ground: its own picture, soft and drawn out, like the light of a tall window. */
const SPILL = `
uniform sampler2D works; uniform vec4 paneAt[2], paneWay[2]; uniform float paneSize[2];
vec3 spillAt(vec3 at){
  vec3 sum = vec3(0.);
  for (int i = 0; i < 2; i++) {
    if (paneAt[i].w <= 0.) continue;
    vec3 q = at - paneAt[i].xyz; vec2 r = paneWay[i].xy; float s = paneSize[i];
    float front = dot(q.xy, vec2(r.y, -r.x)), u = dot(q.xy, r) / (1.32 * s), v = (abs(front) * .62 + abs(q.z) * .75) / (.82 * s);
    float side = smoothstep(.56 + .30 * v, .40 - .10 * v, abs(u)) * exp(-v * 1.5) * (front > 0. ? 1. : .45);
    if (side < .003) continue;
    sum += textureLod(works, (paneWay[i].zw + clamp(vec2(u / (1. + v * .5) + .5, v * .8), vec2(.08), vec2(.92))) / vec2(4., 3.), 3.2 + v * 1.5).rgb * side * paneAt[i].w;
  }
  return sum;
}`;

export const SKY = `
vec3 skyOf(vec3 d, float night){
  float y = d.z;
  // The day is made of paper as well: a white that turns to evening while it stands up.
  vec3 day = mix(vec3(.98,.80,.66), vec3(.66,.72,.86), smoothstep(-.02, .26, y));
  day = mix(day, vec3(.22,.36,.62), smoothstep(.12, .75, y));
  float s = max(dot(normalize(d), vec3(${SUN.x}, ${SUN.y}, .12)), 0.);
  day += vec3(1.,.62,.32) * pow(s, 5.) * .22;
  vec3 dark = mix(vec3(.0012,.0075,.034), vec3(.0004,.0014,.0070), smoothstep(-.05, .5, y));
  dark += vec3(.002,.018,.075) * exp(-abs(y) * 11.);
  return mix(day, dark, night);
}`;

export function createMountain() {
  const baked = bake();
  const uniforms = { ...mountain, ...baked, time: world.time, noise: world.noise, blank: { value: 0 } };
  const group = new THREE.Group();

  const back = new THREE.Mesh(new THREE.SphereGeometry(3000, 24, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    uniforms,
    vertexShader: `varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); }`,
    fragmentShader: `varying vec3 d; uniform float night, rise; ${SKY}
void main(){ vec3 c = skyOf(normalize(d), smoothstep(.0, .75, night)); gl_FragColor = vec4(mix(vec3(.96,.925,.875), c, smoothstep(.12, .7, rise)), 1.); }`,
  }));
  back.renderOrder = -10;
  back.frustumCulled = false;
  group.add(back);

  const { spots, index } = createNet();
  const net = new THREE.BufferGeometry();
  net.setAttribute("position", new THREE.Float32BufferAttribute(spots.flatMap(([x, y]) => [x * EM, y * EM, 0]), 3));
  net.setAttribute("crest", new THREE.Float32BufferAttribute(spots.map(([, , crest]) => crest), 1));
  net.setIndex(index);
  const sheet = new THREE.Mesh(net, new THREE.ShaderMaterial({
    uniforms,
    side: THREE.DoubleSide,
    vertexShader: `attribute float crest; varying vec3 at; ${GROUND}
void main(){ at = vec3(position.xy, heightOf(position.xy)); if (crest > 0.) at.z += (max(crest, texture2D(form, landOf(position.xy)).r) - texture2D(form, landOf(position.xy)).r) * upAt(position.xy) * EM; gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragmentShader: `varying vec3 at; uniform float star, pulse; uniform vec3 eye; uniform vec2 shift; uniform vec4 lampAt[${LANTERNS}];
${GROUND}
${SPILL}
${SKY}
const vec3 SUN = vec3(${SUN.x}, ${SUN.y}, ${SUN.z});
void main(){
  vec2 m = landOf(at.xy);
  vec4 f = texture2D(form, m), l = texture2D(light, m);
  float up = upAt(at.xy), g = glassAt(at.xy, at.z);
  vec3 v = eye - at; float far = length(v); v /= far;
  vec3 n = normalize(vec3(-f.gb * up, 1.));
  float edge = f.a, shine = l.b;

  // Paper
  vec4 fibre = texture2D(noise, (at.xy + shift) * .23), wide = texture2D(noise, (at.xy + shift) * .021);
  float near = smoothstep(90., 20., far);
  vec3 c = vec3(0.);
  if (g < 1.) {
  vec3 np = normalize(n + vec3(fibre.r - .5, fibre.g - .5, 0.) * .10 * near + vec3(wide.g - .5, wide.b - .5, 0.) * .10 * up);
  float sun = max(dot(np, SUN), 0.), shade = mix(1., l.r, up);
  vec3 paper = vec3(.971,.936,.884) * (.985 + .03 * fibre.a * near) * (.985 + .03 * wide.r * near);
  vec3 lit = vec3(1.42,1.04,.74) * sun * shade + vec3(.20,.27,.46) * mix(1., l.g * l.g, up) * (.5 + .5 * np.z) + vec3(.16,.09,.07) * (1. - l.g) * up;
  // Light goes through the thin fold.
  lit += vec3(.40,.17,.08) * exp(-edge * 7.) * up * shine;
  c = paper * mix(vec3(1.), lit, smoothstep(0., .35, rise) * .97);
  }

  // Glass
  if (g > 0.) {
    vec3 glass = vec3(0.);
    float lift = clamp(at.z / (EM * 8.), 0., 1.);
    // A sheet of light hangs from every ridge, bright where it hangs and dark where the inside begins.
    float e = edge * mix(1.35, .55, lift * lift), flat_ = 1. - clamp(dot(n, v), 0., 1.);
    vec3 hang = vec3(.0003,.006,.046) * exp(-e * 1.2) + vec3(.001,.060,.42) * exp(-e * 4.2) + vec3(.04,.32,.95) * exp(-e * 11.);
    float face = .10 + .90 * smoothstep(-.35, .9, dot(n, normalize(vec3(-.62, -.35, .5))));
    glass += vec3(.0003,.0032,.020) + hang * shine * face * (.55 + 1.5 * lift) + vec3(.16,.42,.90) * pow(lift, 2.4) * face * exp(-e * .7);
    // Seen from the side a pane is all edge.
    glass += vec3(.05,.30,.95) * pow(flat_, 4.) * (.10 + lift * .9);
    // Valleys drink the light.
    glass *= .45 + .55 * smoothstep(0., .25, l.a);
    // The sky lies in it, at a flat angle most of all.
    float fres = pow(1. - clamp(dot(n, v), 0., 1.), 4.);
    vec3 r = reflect(-v, n); glass += skyOf(r, 1.) * (.05 + fres * 1.3) + vec3(.02,.07,.2) * fres * .5;
    // The star: warm on what looks up to it.
    vec3 to = vec3(0., 0., 8.35 * EM) - at; float d2 = dot(to, to) / (EM * EM); to = normalize(to);
    vec3 gold = vec3(1.5,.72,.24);
    float warm = (.3 + .7 * max(dot(n, to), 0.)) / (.35 + d2 * .9);
    glass += star * (gold * warm * .55 + gold * pow(max(dot(r, to), 0.), 40.) * .5 * lift + vec3(.9,.8,.85) * exp(-edge * 9.) * shine / (1. + d2 * .5));
    if (pulse >= 0.) { float w2 = length(at / EM - vec3(0., 0., 8.)) - pulse; glass += vec3(.35,.75,1.4) * exp(-w2 * w2 * 5.) * (.08 + .8 * exp(-edge * 7.)) * exp(-pulse * .16); }
    // Lanterns stand on it: a pool on the surface and a deeper one in the glass.
    vec3 pool = vec3(0.);
    for (int i = 0; i < ${LANTERNS}; i++) { vec3 q = lampAt[i].xyz - at; float dd = dot(q, q); vec3 dir = q / sqrt(dd + .001);
      pool += lampAt[i].w * vec3(1.6,.80,.30) * (.25 + .75 * max(dot(n, dir), 0.)) * (1.2 / (1.5 + dd * .55) + .09 / (1. + dd * .07)); }
    glass += pool / (1. + pool.r * 1.3);
    glass += spillAt(at) * (.25 + .75 * smoothstep(.0, .5, n.z)) * 1.15;
    // Dust of ice in the surface
    glass += vec3(.5,.8,1.2) * pow(fibre.a, 14.) * near * (.15 + hang.b);
    glass *= mix(.07, 1., smoothstep(-.2, 2.6, at.z / EM + 1.2 * smoothstep(-9., -4., at.y / EM)));
    glass += vec3(.0008,.0045,.019);
    float front = g * (1. - g) * 4.;
    c = mix(c * mix(1., .2, g), glass, g) + vec3(.35,.8,1.5) * front * (.5 + 1.8 * pow(fibre.b, 3.)) * .9;
  }
  // Air
  float air = 1. - exp(-pow(far / (EM * mix(34., 31., night)), 2.4));
  vec3 veil = skyOf(normalize(vec3(-v.xy, .02)), smoothstep(0., .75, night));
  c = mix(c, veil, air * smoothstep(.1, .6, rise));
  gl_FragColor = vec4(c, 1.);
}`,
  }));
  sheet.frustumCulled = false;
  sheet.renderOrder = -5;
  const glass = createGlass(uniforms);
  group.add(sheet, glass);

  return { group, uniforms, glass };
}

/** Writes the mountain full. `lines` are the sentences, `keep` a box around the question that stays free. */
export function writeMountain(uniforms, lines, keep, rowEm = 1.62) {
  const isSmall = innerWidth < 700;
  const side = isSmall ? 7.6 : 9.4;
  const letters = [];
  let turn = 7;
  const random = () => ((turn = (turn * 16807) % 2147483647) / 2147483647);
  let pile = [];
  const next = () => {
    if (pile.length === 0) pile = lines.map((line) => [random(), line]).sort((a, b) => a[0] - b[0]).map(([, line]) => line);
    return pile.pop();
  };
  const gap = 0.95;
  const sets = new Map(lines.map((line) => [line, { letters: set(line), long: widthOf(line) }]));
  const middle = ASK.y * EM;
  let row = 0;
  for (let y = middle - (isSmall ? 8 : 4) * EM; y < 1.6 * EM; y += rowEm) {
    row++;
    let x = -side * EM - random() * 30;
    while (x < side * EM) {
      let line = next();
      if (y < middle + keep.up && y > middle - keep.down && x < -keep.side && x + sets.get(line).long > -keep.side) {
        // The last one before the question is one that fits.
        const room = -keep.side - x;
        line = lines.reduce((best, one) => (sets.get(one).long <= room && sets.get(one).long > (best ? sets.get(best).long : 0) ? one : best), "");
        if (line) x = -keep.side - sets.get(line).long - 0.01;
        else { x = keep.side; continue; }
      }
      const { letters: glyphs, long } = sets.get(line);
      const isFree = y < middle + keep.up && y > middle - keep.down && x < keep.side && x + long > -keep.side;
      if (isFree) { x = keep.side; continue; }
      const tone = random();
      for (const [dx, cell] of glyphs) letters.push(x + dx, y, cell, tone);
      x += long + gap;
    }
  }
  // In fields, so that nobody draws what lies behind the camera.
  const fields = new Map();
  for (let i = 0; i < letters.length; i += 4) {
    const name = `${Math.floor(letters[i] / 46)} ${Math.floor(letters[i + 1] / 24)}`;
    if (!fields.has(name)) fields.set(name, []);
    fields.get(name).push(letters[i], letters[i + 1], letters[i + 2], letters[i + 3]);
  }
  const text = new THREE.Group();
  const material = letterMaterial(uniforms);
  for (const field of fields.values()) {
    const mesh = lettersOf(field, material);
    let [x0, x1, y0, y1] = [1e9, -1e9, 1e9, -1e9];
    for (let i = 0; i < field.length; i += 4) [x0, x1, y0, y1] = [Math.min(x0, field[i]), Math.max(x1, field[i]), Math.min(y0, field[i + 1]), Math.max(y1, field[i + 1])];
    let top = 0;
    for (let x = x0; x <= x1; x += 5) for (let y = y0; y <= y1; y += 5) top = Math.max(top, heightAt(x / EM, y / EM) * EM);
    mesh.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3((x0 + x1) / 2, (y0 + y1) / 2, top / 2 + 3), Math.hypot(x1 - x0, y1 - y0, top + 9) / 2 + 2);
    mesh.frustumCulled = true;
    text.add(mesh);
  }
  return text;
}

/** One line of its own, larger, that is written letter by letter. `gold`: at night it shines like a lantern. */
export function writeLine(uniforms, text, y, size, isGold = false) {
  const long = widthOf(text) * size;
  const typed = { value: 0 };
  const gold = { value: isGold ? 1 : 0 };
  const letters = set(text).flatMap(([x, cell, i]) => [x * size - long / 2, y, cell, -(i + 1)]);
  const mesh = lettersOf(letters, letterMaterial({ ...uniforms, typed, big: { value: size }, gold }));
  mesh.renderOrder = 3;
  return { mesh, typed, gold, long, many: text.length };
}

function lettersOf(letters, material) {
  const g = quad();
  g.setAttribute("place", new THREE.InstancedBufferAttribute(new Float32Array(letters), 4));
  g.instanceCount = letters.length / 4;
  const mesh = new THREE.Mesh(g, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  return mesh;
}
function letterMaterial(uniforms) {
  return new THREE.ShaderMaterial({
    uniforms: { typed: { value: 0 }, big: { value: 1 }, gold: { value: 0 }, ...uniforms, ...typeUniforms },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -6,
    vertexShader: `attribute vec4 place; varying float tone; varying vec4 tint; vec3 at; float here; uniform float written, typed, big, star, pulse, gold; uniform vec3 eye; uniform vec4 lampAt[${LANTERNS}]; ${GROUND} ${SPILL} ${TYPE_VERTEX}
void main(){
  cellOf(place.z, position.xy);
  // They come from the question outwards, sentence by sentence, each letter falls into its place.
  float turn = length((place.xy / EM - vec2(${ASK.x}., ${ASK.y})) * vec2(.8, 1.)) + place.w * 1.1;
  here = clamp((written - turn) * 1.6, 0., 1.);
  if (place.w < 0.) here = step(-place.w, typed);
  float e = 1. - pow(1. - here, 3.);
  vec2 p = place.xy + cornerOf(position.xy) * big;
  at = vec3(p, heightOf(p) + .035 + .06 * smoothstep(0., .2, rise) + (1. - e) * (2.5 + 5. * max(place.w, 0.))); tone = place.w;
  // Everything a letter knows about the light it knows as a whole. The points only ask whether there is ink.
  gl_Position = vec4(2., 2., 2., 1.); tint = vec4(0.); if (here <= 0.) return;
  float far = length(eye - at), g = glassAt(at.xy, at.z), lift = at.z / (EM * 8.);
  float a = mix(.88, .30 + .5 * smoothstep(120., 20., far) + .25 * star, g) * smoothstep(0., .5, here);
  a *= mix(1., exp(-pow(far / (EM * 21.), 2.)), smoothstep(.2, .7, rise));
  a *= mix(1., smoothstep(-.1, 1.4, at.z / EM + 1.2 * smoothstep(-9., -4., at.y / EM)), g);
  if (tone >= 0. && a < .012) return;
  gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.);
  vec3 bright = vec3(0.);
  if (tone < 0.) bright = mix(vec3(.35,.62,1.), vec3(2.6,1.45,.50), gold) * (.12 + .78 * smoothstep(0., .5, gold));
  else if (g > 0.) {
    vec2 m = landOf(at.xy); vec4 f = texture2D(form, m), l = texture2D(light, m);
    bright = mix(vec3(.10,.42,1.05), vec3(.55,.85,1.25), exp(-f.a * 3.) * l.b) * (.22 + .75 * lift + .5 * smoothstep(.8, 1., tone));
    bright *= .7 + 1.2 * smoothstep(80., 12., far); float warm = 0.;
    for (int i = 0; i < ${LANTERNS}; i++) { vec3 q = lampAt[i].xyz - at; warm += lampAt[i].w / (1. + dot(q, q) * .09); }
    bright += vec3(1.9,.95,.36) * warm / (1. + warm * .5) + spillAt(at) * 1.9;
    vec3 to = vec3(0., 0., 8.3) - at / EM; bright += star * vec3(1.6,.95,.5) / (.8 + dot(to, to) * 1.5);
    if (pulse >= 0.) { float w = length(to + vec3(0.,0.,-.3)) - pulse; bright += vec3(.8,1.2,1.7) * exp(-w * w * 6.) * exp(-pulse * .12) * 1.6; }
  }
  tint = vec4(mix(tone < 0. ? vec3(.014,.015,.025) : vec3(.045,.047,.068), bright, g), a);
}`,
    fragmentShader: `varying float tone; varying vec4 tint; ${TYPE_FRAGMENT}
void main(){
  vec2 ink = inkOf(.004); if (ink.x < .01) discard;
  gl_FragColor = vec4(tint.rgb, tone < 0. ? pow(ink.x, .72) * .985 : ink.x * tint.a);
}`,
  });
}
