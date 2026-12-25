// The hand: a surface out of hand.bin that bends around its bones, made of something between marble and skin. And the snow it lies in.
import { HANDS } from "./bones.js";
import { GLSL, scene, solid, THREE, world } from "./stage.js";

const LOW = [-4.5, -6.7];
const WIDE = [7.2, 11.6];
/** The pond: the hole that is being cut (where, how far around, how open) and how much of it there is. */
export const pond = { hole: { value: new THREE.Vector4(-3.75, -5.1, 0, 0) }, much: { value: 0 } };
export const hand = { curl: { value: 0 }, water: { value: -9 }, wetAt: { value: new THREE.Vector4(0, 0, 0, 0) }, wetWide: { value: 1.4 }, ring: { value: new THREE.Vector4(0, 0, 9, 0) } };

const axes = HANDS.map(({ joints }, f) => {
  const way = new THREE.Vector3(joints[3][0] - joints[0][0], 0, joints[3][2] - joints[0][2]).normalize();
  return way.cross(f === 4 ? new THREE.Vector3(0.75, 0.66, 0).normalize() : new THREE.Vector3(0, 1, 0)).normalize();
});
const joints = HANDS.flatMap((one) => one.joints.slice(0, 3).map((p) => new THREE.Vector3(...p)));
const bends = { joints: { value: joints }, axes: { value: axes }, ...hand };

const BEND = `
uniform vec3 joints[15], axes[5]; uniform float curl;
vec3 about(vec3 v, vec3 a, float t){ return v * cos(t) + cross(a, v) * sin(t) + a * dot(a, v) * (1. - cos(t)); }
void bend(inout vec3 p, inout vec3 n, vec4 skin){
  int f = int(skin.x + .5); float s = skin.y * 3.;
  vec3 a = axes[f]; float most = (f == 4 ? .62 : 1. + float(f) * .10) * skin.z;
  for (int k = 2; k >= 0; k--) {
    float w = smoothstep(float(k) - (k == 0 ? -.10 : .22), float(k) + (k == 0 ? .62 : .22), s);
    float t = curl * most * w * (k == 0 ? .26 : k == 1 ? .42 : .30);
    vec3 j = joints[f * 3 + k];
    p = j + about(p - j, a, t); n = about(n, a, t);
  }
}`;

let heights;
let across;
let down;
/** How high the palm is at a place, for the water, the people and the drops. */
export function palmAt(x, z) {
  if (!heights) return -0.5;
  const u = Math.min(across - 1.001, Math.max(0, ((x - LOW[0]) / WIDE[0]) * across - 0.5));
  const v = Math.min(down - 1.001, Math.max(0, ((z - LOW[1]) / WIDE[1]) * down - 0.5));
  const [i, j] = [Math.floor(u), Math.floor(v)];
  const [a, b] = [u - i, v - j];
  const at = (p, q) => heights[q * across + p] / 4000;
  return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
}
const smooth = (a, b, x) => ((x = Math.min(1, Math.max(0, (x - a) / (b - a)))), x * x * (3 - 2 * x));
/** How high the snow lies. The same sum stands in the shader. */
export function snowAt(x, z) {
  const near = Math.exp(-(((x - 0.2) / 4.2) ** 2) - ((z + 0.6) / 6.2) ** 2);
  let y = -0.86 + 0.42 * near + 0.1 * Math.sin(x * 0.31 + z * 0.17) + 0.09 * Math.sin(z * 0.43 - x * 0.12 + 1.3);
  y += 0.62 * smooth(2.3, 5.2, z);
  y += 0.34 * Math.exp(-(((x - 2.9) / 1.0) ** 2) - ((z + 0.2) / 2.2) ** 2);
  // Far away it rises, one ridge behind the other.
  const far = Math.hypot(x, z + 8);
  if (far > 44) y += smooth(44, 100, far) * (5 + 4.5 * Math.sin(x * 0.055 + 1) + 3 * Math.sin(x * 0.13 + z * 0.05) + 1.2 * Math.sin(x * 0.31 + z * 0.11));
  return y - 0.9 * Math.exp(-(((z + 19 + 1.6 * Math.sin(x * 0.12)) / 3.4) ** 2));
}
/** The ground under a foot, on the snow or on the hand. */
export const footAt = (x, z) => Math.max(snowAt(x, z), palmAt(x, z));

const SNOW = `
float snowAt(vec2 p){
  float x = p.x, z = p.y;
  float near = exp(-pow((x - .2) / 4.2, 2.) - pow((z + .6) / 6.2, 2.));
  float y = -.86 + .42 * near + .1 * sin(x * .31 + z * .17) + .09 * sin(z * .43 - x * .12 + 1.3);
  y += .62 * smoothstep(2.3, 5.2, z);
  y += .34 * exp(-pow((x - 2.9) / 1., 2.) - pow((z + .2) / 2.2, 2.));
  float far = length(p + vec2(0., 8.));
  y += smoothstep(44., 100., far) * (5. + 4.5 * sin(x * .055 + 1.) + 3. * sin(x * .13 + z * .05) + 1.2 * sin(x * .31 + z * .11));
  return y - .9 * exp(-pow((z + 19. + 1.6 * sin(x * .12)) / 3.4, 2.));
}`;

export async function buildHand() {
  const data = await (await fetch("hand.bin")).arrayBuffer();
  let at = 16;
  const [points, corners, w, h] = new Uint32Array(data, 0, 4);
  const take = (Kind, count) => {
    const part = new Kind(data, at, count);
    at += Math.ceil(part.byteLength / 4) * 4;
    return part;
  };
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(Float32Array.from(take(Int16Array, points * 3), (v) => v / 4000), 3));
  geometry.setAttribute("facing", new THREE.BufferAttribute(take(Int8Array, points * 4), 4, true));
  geometry.setAttribute("skin", new THREE.BufferAttribute(Float32Array.from(take(Uint8Array, points * 4), (v, i) => (i % 4 ? v / 255 : v)), 4));
  geometry.setIndex(new THREE.BufferAttribute(take(Uint16Array, corners), 1));
  [heights, across, down] = [take(Int16Array, w * h), w, h];

  // The shade the hand lays around itself on the snow, by how much of the sky it hides.
  const near = new Float32Array(w * h);
  for (let k = 0; k < h; k++) for (let i = 0; i < w; i++) {
    const [x, z] = [LOW[0] + ((i + 0.5) / w) * WIDE[0], LOW[1] + ((k + 0.5) / h) * WIDE[1]];
    near[k * w + i] = heights[k * w + i] / 4000 > snowAt(x, z) ? 1 : 0;
  }
  for (let r = 0; r < 3; r++) for (const step of [1, w]) {
    const from = near.slice();
    for (let i = 0; i < near.length; i++) {
      let sum = 0;
      for (let k = -5; k <= 5; k++) sum += from[Math.min(near.length - 1, Math.max(0, i + k * step))];
      near[i] = sum / 11;
    }
  }
  const shade = new THREE.DataTexture(Uint8Array.from(near, (v) => v * 255), w, h, THREE.RedFormat);
  Object.assign(shade, { magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter, needsUpdate: true, unpackAlignment: 1 });

  const skin = solid(
    `attribute vec4 facing; attribute vec4 skin; varying vec3 p, n; varying vec4 more; ${BEND}
void main(){ p = position; p.z += max(p.z - 3.4, 0.) * 5.; n = facing.xyz; bend(p, n, skin); more = vec4(max(facing.w, 0.), skin.x, skin.y, skin.z); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    `varying vec3 p, n; varying vec4 more; uniform float water, wetWide; uniform vec4 wetAt, ring;
void main(){
  vec3 m = normalize(n), v = normalize(eye - p);
  // The fine grain of skin, as a sculptor would leave it.
  vec3 w = pow(abs(m), vec3(4.)); w /= w.x + w.y + w.z;
  vec2 e = vec2(.008, 0.);
  #define GRAIN(q) (texture2D(noise, (q) * .9).b * .5 + texture2D(noise, (q) * 2.7).a * .28)
  vec2 q = p.xz;
  float g0 = GRAIN(q);
  vec2 slope = vec2(GRAIN(q + e.xy) - g0, GRAIN(q + e.yx) - g0) / e.x;
  m = normalize(m - vec3(slope.x, 0., slope.y) * .011 * w.y);
  float ao = clamp(more.x, .5, 1.); ao = mix(ao, ao * ao, .35);
  float s = min(sunAt(p, normalize(n)), smoothstep(-.02, .22, dot(normalize(n), sun)));
  vec3 light = throughIce(p);
  float c = dot(m, sun);
  // Light goes a little way into it and comes out warm, most where it turns away from the sun.
  vec3 wrap = vec3(.42, .22, .13);
  vec3 into = max((c + wrap) / (1. + wrap), 0.); into *= into;
  vec3 warm = mix(vec3(1.), vec3(1.10, .86, .72), smoothstep(.65, .0, abs(c)) * .8);
  vec3 skin_ = vec3(.90, .795, .715);
  skin_ *= .955 + .09 * texture2D(noise, p.xz * .13 + p.y * .1).r;
  // Blood shows at the tips, in the folds and in patches.
  float tip = smoothstep(.70, .98, more.z) * more.w;
  float patch_ = smoothstep(.45, .8, texture2D(noise, p.xz * .21 + p.y * .13 + .6).b);
  skin_ *= mix(vec3(1.), vec3(1.02, .80, .74), clamp(tip * .85 + patch_ * .28, 0., 1.));
  skin_ = mix(skin_, skin_ * vec3(.96, .58, .48), clamp(pow(1. - ao, 1.15) * .95, 0., 1.));
  vec3 bounce = mix(vec3(1.), vec3(1.14, .86, .76), (1. - ao));
  vec3 col = skin_ * (sunIs * into * mix(vec3(s), vec3(1.), vec3(.05,.02,.012)) * light * warm + skyOn(m) * ao * bounce);
  col *= mix(vec3(.90, .965, 1.09), vec3(1.), smoothstep(-.25, .30, c) * mix(.35, 1., s));
  col += skin_ * vec3(.085, .030, .022) * max(1. - s, smoothstep(.22, -.12, c)) * ao;
  // What shines on it.
  vec3 h = normalize(sun + v); float f = edgeOn(dot(m, v));
  col += sunIs * s * pow(max(dot(m, h), 0.), 34.) * .10 * light;
  col += mix(skyLow, skyHigh, .35) * (.02 + .30 * f) * ao * .5;

  // Water that has gathered: it darkens the skin, bends it, and mirrors the sky.
  float wave = (texture2D(noise, p.xz * .22 + time * .010).r + texture2D(noise, p.xz * .31 - time * .013).g - 1.) ;
  float rim = length((p.xz - wetAt.xy) * vec2(1., .92)) - wetWide * (1. + .34 * (texture2D(noise, p.xz * .08 + 3.).r - .5));
  float deep = -rim * .22; { float h_ = water + .06 - p.y, k_ = .10, m_ = max(k_ - abs(h_ - deep), 0.) / k_; deep = min(h_, deep) - m_ * m_ * k_ * .25; }
  if (deep > -.03 && n.y > .1) {
    float is = smoothstep(-.004, .006, deep);
    float edge = exp(-pow((deep - .012) / .014, 2.));
    vec2 t = vec2(texture2D(noise, p.xz * .22 + time * .010 + e.yx * .8).r - texture2D(noise, p.xz * .22 + time * .010).r, texture2D(noise, p.xz * .22 + time * .010 + e.xy * .8).r - texture2D(noise, p.xz * .22 + time * .010).r) * 5.;
    vec3 o = normalize(vec3(t.x * .25, 1., t.y * .25) + m * edge * .9);
    { vec2 rr = p.xz - ring.xy; float l = length(rr); o = normalize(o + vec3(rr.x, 0., rr.y) / max(l, .01) * sin((l - ring.z) * 42.) * exp(-pow((l - ring.z) * 9., 2.)) * ring.w * .5); }
    float fr = .02 + .98 * edgeOn(dot(o, v));
    float net = pow(1. - abs(texture2D(noise, p.xz * .30 + time * .012 + wave * .04).r + texture2D(noise, p.zx * .27 - time * .010).g - 1.), 14.);
    vec3 under = col * mix(vec3(.93, .95, .96), vec3(.58, .74, .78), clamp(deep * 8., 0., 1.)) * (.86 + net * 1.25 * s);
    vec3 on = under * (1. - fr) + skyAt(reflect(-v, o)) * fr + sunIs * pow(max(dot(o, h), 0.), 420.) * 12. * s;
    on *= 1. - .42 * exp(-pow((deep - .001) / .005, 2.));
    on += edge * .10 * s;
    col = mix(col, on, is);
  }
  gl_FragColor = vec4(mist(col, p), 1.);
}`,
    bends,
  );
  const mesh = new THREE.Mesh(geometry, skin);
  mesh.frustumCulled = false;
  scene.add(mesh);

  // Snow: fine squares near the hand, wide ones far away.
  const [COLS, ROWS] = [220, 220];
  const place = new Float32Array((COLS + 1) * (ROWS + 1) * 3);
  const bend = (t) => Math.sign(t) * (Math.abs(t) * 9 + 116 * Math.abs(t) ** 4);
  for (let k = 0; k <= ROWS; k++) for (let i = 0; i <= COLS; i++) {
    const [x, z] = [bend((i / COLS) * 2 - 1), bend((k / ROWS) * 2 - 1) - 2];
    place.set([x, snowAt(x, z), z], (k * (COLS + 1) + i) * 3);
  }
  const ground = new THREE.BufferGeometry();
  ground.setAttribute("position", new THREE.BufferAttribute(place, 3));
  const faces = [];
  for (let k = 0; k < ROWS; k++) for (let i = 0; i < COLS; i++) {
    const a = k * (COLS + 1) + i;
    faces.push(a, a + COLS + 1, a + 1, a + 1, a + COLS + 1, a + COLS + 2);
  }
  ground.setIndex(faces);
  const snow = new THREE.Mesh(ground, solid(
    "varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",
    `${SNOW} uniform sampler2D shade; uniform vec4 hole; uniform float much; varying vec3 p;
void main(){
  vec2 q = p.xz; float far = length(p - eye);
  vec2 e = vec2(.03 + far * .002, 0.);
  #define BUMP(q) (snowAt(q) + (texture2D(noise, (q) * .021).r * .30 + texture2D(noise, (q) * .10).r * .07 + texture2D(noise, (q) * .55).b * .012 + texture2D(noise, (q) * 2.3).a * .0035) * mix(1., .55, land.y))
  float y = BUMP(q);
  vec3 m = normalize(vec3(y - BUMP(q + e.xy), e.x, y - BUMP(q + e.yx)));
  vec3 v = normalize(eye - p);
  float s = sunAt(p, vec3(0., 1., 0.));
  vec2 at = (q - vec2(${LOW[0].toFixed(1)}, ${LOW[1].toFixed(1)})) / vec2(${WIDE[0].toFixed(1)}, ${WIDE[1].toFixed(1)});
  float ao = at.x > 0. && at.y > 0. && at.x < 1. && at.y < 1. ? 1. - .62 * texture2D(shade, at).r : 1.;
  float c = max(dot(m, sun), 0.);
  // Snow
  vec3 white = vec3(.93, .95, .97);
  vec3 col = white * (sunIs * s * mix(c, .62, .30) * 1.04 + skyOn(m) * ao * vec3(.93, 1., 1.08));
  col += white * (1. - s) * vec3(.0, .012, .04);
  float spark = step(.9965, hash(floor(q * 95.))) * pow(max(hash(floor(q * 95.) + floor(v.xz * 34.)), 0.), 7.);
  col += spark * s * sunIs * 2.6 * exp(-far * .11);
  // The pond, and what is cut out of it.
  if (much > .001 && q.y < -2.) {
    vec2 o = (q - vec2(-4.7, -5.3)) / (vec2(2.75, 1.75) * sqrt(much));
    float rim = 1. - length(o) + (texture2D(noise, q * .09).r - .5) * .5, is = smoothstep(-.02, .05, rim);
    if (is > 0.) {
      vec3 flat_ = normalize(vec3((texture2D(noise, q * .16).g - .5) * .05, 1., (texture2D(noise, q * .16 + .5).g - .5) * .05));
      float fr = .05 + .95 * edgeOn(dot(flat_, v)), net = abs(texture2D(noise, q * .13).g - .5), fine = abs(texture2D(noise, q * .41 + .2).r - .5);
      vec3 blue = mix(vec3(.16, .46, .58), vec3(.52, .78, .85), smoothstep(.0, .5, texture2D(noise, q * .22).b)) ;
      blue += vec3(.55, .62, .64) * (smoothstep(.022, .0, net) + .5 * smoothstep(.018, .0, fine));
      vec2 r = q - hole.xy; float l = length(r), a = mod(atan(r.y, r.x) + 1.9, 6.2832) / 6.2832;
      float cut = exp(-pow((l - .72) / .022, 2.)) * step(a, hole.z);
      blue = mix(blue, vec3(.02, .10, .14), cut * .95);
      blue += vec3(.8) * exp(-pow((l - .77) / .03, 2.)) * step(a, hole.z) * .7;
      float wat = smoothstep(.73, .715, l + (texture2D(noise, q * .8).b - .5) * .012) * hole.w;
      vec3 o2 = normalize(vec3((texture2D(noise, q * .4 + time * .05).r - .5) * .3, 1., (texture2D(noise, q * .4 - time * .04).g - .5) * .3));
      blue = mix(blue, vec3(.012, .075, .105) + vec3(.05, .16, .19) * smoothstep(.45, .72, l), wat);
      flat_ = normalize(mix(flat_, o2, wat));
      vec3 c_ = blue * (sunIs * s * .72 + .45) * (1. - fr) + skyAt(reflect(-v, flat_)) * fr + sunIs * s * pow(max(dot(flat_, normalize(sun + v)), 0.), mix(160., 500., wat)) * mix(.9, 5., wat);
      col = mix(col, c_, is);
    }
  }
  // Grass
  float blades = texture2D(noise, q * .62).a * .5 + texture2D(noise, q.yx * 2.1).b * .5, field = texture2D(noise, q * .023).r;
  vec3 young = mix(vec3(.36, .45, .20), vec3(.56, .60, .32), field), gold = mix(vec3(.66, .50, .24), vec3(.80, .69, .42), field);
  vec3 grass = mix(young, gold, land.z) * (.62 + .66 * blades);
  float dots = step(.988, hash(floor(q * 17.))) * step(.45, field) * exp(-far * .03);
  grass = mix(grass, vec3(1., .96, .90), dots * (1. - land.z));
  vec3 green = grass * (sunIs * s * (.30 + .8 * c) * 1.06 + skyOn(m) * ao * .95) + grass * sunIs * s * pow(max(dot(-v, sun), 0.), 3.) * .7;
  // Snow goes from the open ground first and stays longest in the hollows.
  float thaw = texture2D(noise, q * .045).r * .55 + texture2D(noise, q * .21).b * .30 + clamp((y + .9) * .35, 0., .15);
  float bare = smoothstep(land.x - .10, land.x + .06, thaw * .92 + .04) * land.y;
  col = mix(col, green, bare);
  // The river
  float bed = -.98 - y + .04 * (texture2D(noise, q * .05).r - .5);
  if (q.y < -10. && bed > -.05) {
    float is = smoothstep(-.01, .03, bed);
    float open = land.w;
    vec2 flow = vec2(time * .05, 0.);
    vec3 o = normalize(vec3((texture2D(noise, q * vec2(.07, .22) + flow).r - .5) * .34, 1., (texture2D(noise, q * vec2(.09, .30) + flow * .7).g - .5) * .50));
    o = normalize(mix(vec3(0., 1., 0.), o, open * .55 + .04));
    float fr = .04 + .96 * edgeOn(dot(o, v));
    vec3 h = normalize(sun + v);
    vec3 under = mix(vec3(.60, .76, .82), vec3(.10, .34, .38), open);
    vec3 river = under * (.55 + .5 * s) * (1. - fr) + skyAt(reflect(-v, o)) * fr * .92 + sunIs * s * pow(max(dot(o, h), 0.), mix(60., 420., open)) * mix(.4, 5., open);
    float cracks = smoothstep(.035, .0, abs(texture2D(noise, q * .035).g - .5)) * (1. - open);
    river = mix(river, vec3(1.02, 1.06, 1.08), cracks * .7);
    col = mix(col, river, is);
  }
  gl_FragColor = vec4(mist(col, p), 1.);
}`,
    { shade: { value: shade }, ...pond },
  ));
  snow.userData.noShadow = true;
  snow.frustumCulled = false;
  snow.renderOrder = 50;
  scene.add(snow);
}
