// The rock round the lake: one wall a mountain high in the north, woods and lower ridges everywhere else.
import * as THREE from "three";
import { AIR, before, FOOT, GLEAM, HIGH, isSmall, onlyDirect, renderer, scene, WALL, WIDE, world } from "./stage.js";

const smooth = (a, b, x) => ((x = Math.min(1, Math.max(0, (x - a) / (b - a)))), x * x * (3 - 2 * x));
const mix = (a, b, t) => a + (b - a) * t;
const grain = (() => {
  let seed = 23;
  return Float32Array.from({ length: 4096 }, () => ((seed = (seed * 48271) % 2147483647) / 2147483647) * 2 - 1);
})();
const at3 = (i, j, k) => grain[(Math.imul(i, 73856093) ^ Math.imul(j, 19349663) ^ Math.imul(k, 83492791)) & 4095];
/** Noise from -1 to 1 that is smooth in space. */
export function wave(x, y, z) {
  const [i, j, k] = [Math.floor(x), Math.floor(y), Math.floor(z)];
  let [a, b, c] = [x - i, y - j, z - k];
  a *= a * (3 - 2 * a);
  b *= b * (3 - 2 * b);
  c *= c * (3 - 2 * c);
  const row = (q, r) => mix(at3(i, q, r), at3(i + 1, q, r), a);
  return mix(mix(row(j, k), row(j + 1, k), b), mix(row(j, k + 1), row(j + 1, k + 1), b), c);
}
const folds = (x, y, z) => 1 - Math.abs(wave(x, y, z));

const COLUMNS = isSmall ? 480 : 740;
const [UNDER, UP, BACK] = isSmall ? [16, 120, 36] : [20, 184, 52];
const ROWS = UNDER + UP + BACK;
const places = new Float32Array((COLUMNS + 1) * (ROWS + 1) * 3);
const open = new Float32Array((COLUMNS + 1) * (ROWS + 1)); // how much sky a spot sees

/** The line of the shore when the lake is full. a is 0 in the south and grows to the east. */
export function shoreAt(a) {
  const north = smooth(0.62, 0.3, Math.abs(a - Math.PI));
  const free = 1080 * (1 + 0.13 * Math.sin(a * 2 + 0.9) + 0.05 * Math.sin(a * 5 + 2) + 0.07 * wave(Math.sin(a) * 3.1, 7, Math.cos(a) * 3.1) + 0.03 * wave(Math.sin(a) * 9, 3, Math.cos(a) * 9));
  return mix(free, -WALL / Math.max(0.5, Math.cos(a - Math.PI)), north);
}
export const angleAt = (u) => Math.PI + Math.PI * (0.42 * u + 0.58 * u ** 3);

for (let i = 0; i <= COLUMNS; i++) {
  const a = angleAt((i / COLUMNS) * 2 - 1);
  const [sx, sz] = [Math.sin(a), Math.cos(a)];
  const shore = shoreAt(a);
  const off = Math.abs(a - Math.PI);
  const wall = smooth(1.05, 0.42, off); // 1 in the north, where the rock stands upright
  const south = smooth(1.5, 2.6, off);
  const x0 = sx * shore;
  const notch = smooth(WIDE * 0.62, WIDE * 0.46, Math.abs(x0)) * wall;
  const peaks = folds(sx * 2.3 + 4, 1, sz * 2.3) ** 2;
  const high = mix(mix(330 + 520 * peaks, 70 + 90 * peaks, south), HIGH + 34 + 44 * wave(x0 * 0.006, 2, 0) + (x0 < 0 ? 190 : 20) * smooth(210, 800, Math.abs(x0)) - (x0 > 0 ? 150 * smooth(420, 900, x0) : 0), wall) * (1 - notch) + notch * (HIGH - 26);
  const steep = mix(mix(1.25, 0.42, south), 13, wall ** 3);
  for (let j = 0; j <= ROWS; j++) {
    let y;
    let s;
    if (j <= UNDER) {
      const q = 1 - j / UNDER;
      s = -330 * q ** 1.6;
      y = -75 * (1 - Math.exp(s / mix(95, 34, wall)));
    } else if (j <= UNDER + UP) {
      const q = (j - UNDER) / UP;
      y = high * q;
      s = y / steep + (1 - wall) * 240 * q * q;
    } else {
      const q = (j - UNDER - UP) / BACK;
      s = high / steep + (1 - wall) * 240 + 2600 * q ** 1.7;
      const far = 2600 * q ** 1.7;
      y = high + smooth(0, 260, far) * (folds(sx * (shore + s) * 0.0016, 5, sz * (shore + s) * 0.0016) ** 2 * mix(420, 150, south) - mix(90, 60, south)) - notch * 0 + wall * smooth(20, 700, far) * 30;
    }
    // Behind the fall the water has hollowed the rock out over the ages.
    const cave = smooth(440, 230, Math.abs(x0)) * wall;
    if (y > 0) s = mix(s, y < high - 1 && j <= UNDER + UP ? 62 * (1 - (y / high) ** 3) : s - high / steep, cave);
    else s += 62 * cave;
    let [x, z] = [sx * (shore + s), sz * (shore + s)];
    const up = smooth(0, 60, y);
    // Buttresses, then flutes, then cracks; on the wall they stand out of the rock, on the slopes they lift it.
    const big = wave(x * 0.0042, y * 0.0016, z * 0.0042);
    const mid = folds(x * 0.013 + big, y * 0.0042, z * 0.013) - 0.6;
    const small = folds(x * 0.041, y * 0.014 + big * 2, z * 0.041) - 0.6;
    const fine = wave(x * 0.11, y * 0.07, z * 0.11);
    const shelf = Math.sin(y * 0.052 + big * 7 + x * 0.004) * 0.5 + Math.sin(y * 0.137 + big * 11) * 0.3;
    const calm = 1 - smooth(330, 190, Math.abs(x0)) * wall * 0.62;
    const out = wall * (big * 62 * calm + mid * 44 * calm + small * 17 + fine * 6 + shelf * 9 - smooth(350, 180, Math.abs(x0)) * 30 * smooth(1, 0.94, y / HIGH)) * mix(0.35, 1, up) * smooth(ROWS, ROWS - BACK * 0.6, j + (j > UNDER + UP ? 0 : -999));
    x -= sx * out;
    z -= sz * out;
    if (y > -8) y += (1 - wall) * (mid * 52 + small * 20 + fine * 6) * smooth(-8, 130, y) + wall * fine * 3 * smooth(high, high - 30, y);
    const n = (i * (ROWS + 1) + j) * 3;
    places[n] = x;
    places[n + 1] = y;
    places[n + 2] = z;
    open[n / 3] = 0.42 + 0.5 * Math.min(1, Math.max(0, 0.5 + big * 0.5 + mid * 0.6 + small * 0.55));
  }
}
const index = new Uint32Array(COLUMNS * ROWS * 6);
for (let i = 0, k = 0; i < COLUMNS; i++) {
  for (let j = 0; j < ROWS; j++) {
    const n = i * (ROWS + 1) + j;
    index.set([n, n + ROWS + 1, n + 1, n + 1, n + ROWS + 1, n + ROWS + 2], k);
    k += 6;
  }
}
const shape = new THREE.BufferGeometry();
shape.setAttribute("position", new THREE.BufferAttribute(places, 3));
shape.setAttribute("open", new THREE.BufferAttribute(open, 1));
shape.setIndex(new THREE.BufferAttribute(index, 1));
shape.computeVertexNormals();
{
  // The normals have to look out of the rock, towards the lake and the sky.
  const { normal } = shape.attributes;
  const middle = Math.floor(COLUMNS / 2) * (ROWS + 1) + UNDER + 40;
  if (normal.getZ(middle) < 0) for (let i = 0; i < normal.array.length; i++) normal.array[i] *= -1;
}

// The shadows of the moon do not move in this one night, so they are drawn once.
{
  const side = 2048;
  const dark = new THREE.WebGLRenderTarget(side, side, { type: THREE.FloatType, format: THREE.RedFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const sun = new THREE.OrthographicCamera(-1750, 1750, 1500, -1500, 10, 7000);
  sun.position.copy(GLEAM).multiplyScalar(3400).add(new THREE.Vector3(0, 200, -200));
  sun.lookAt(0, 200, -200);
  sun.updateMatrixWorld();
  world.shadeFrom.value.multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse.copy(sun.matrixWorld).invert());
  const own = new THREE.Scene();
  const cast = new THREE.Mesh(shape, new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: "varying float z; void main(){ gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); z = gl_Position.z * .5 + .5; }", fragmentShader: "varying float z; void main(){ gl_FragColor = vec4(z, 0., 0., 1.); }" }));
  cast.frustumCulled = false;
  own.add(cast);
  const [colour, alpha] = [renderer.getClearColor(new THREE.Color()), renderer.getClearAlpha()];
  renderer.setClearColor(0xffffff, 1);
  renderer.setRenderTarget(dark);
  renderer.clear();
  renderer.render(own, sun);
  renderer.setClearColor(colour, alpha);
  world.shade.value = dark.texture;
  // The big rock gets its share of the moon point by point, once and for all.
  const depth = new Float32Array(side * side);
  renderer.readRenderTargetPixels(dark, 0, 0, side, side, depth);
  renderer.setRenderTarget(null);
  const { normal } = shape.attributes;
  const moonlight = new Float32Array(normal.count);
  const v = new THREE.Vector3();
  for (let i = 0; i < moonlight.length; i++) {
    v.set(places[i * 3] + normal.getX(i) * 5, places[i * 3 + 1] + normal.getY(i) * 5, places[i * 3 + 2] + normal.getZ(i) * 5).applyMatrix4(world.shadeFrom.value);
    const [x, y, z] = [(v.x * 0.5 + 0.5) * side, (v.y * 0.5 + 0.5) * side, v.z * 0.5 + 0.5 - 0.0011];
    let sum = 0;
    for (let k = 0; k < 9; k++) {
      const [p, q] = [Math.floor(x + ((k % 3) - 1) * 2), Math.floor(y + (Math.floor(k / 3) - 1) * 2)];
      sum += p < 0 || q < 0 || p >= side || q >= side || z <= depth[q * side + p] ? 1 : 0;
    }
    moonlight[i] = sum / 9;
  }
  shape.setAttribute("moonlight", new THREE.BufferAttribute(moonlight, 1));
}

/** The surface of the land at a column and a row, for what stands on it. */
export function spot(i, j) {
  const n = i * (ROWS + 1) + j;
  return { at: new THREE.Vector3().fromArray(places, n * 3), up: new THREE.Vector3().fromBufferAttribute(shape.attributes.normal, n) };
}
export const LAND = { COLUMNS, ROWS, UNDER, UP, BACK };

const MOONLIT = `
uniform sampler2D shade; uniform mat4 shadeFrom;
float moonlit(vec3 p, vec3 n){
  vec4 q = shadeFrom * vec4(p + n * 5., 1.); vec3 u = q.xyz * .5 + .5; if (u.x < 0. || u.x > 1. || u.y < 0. || u.y > 1.) return 1.;
  float sum = 0.; for (int i = 0; i < 5; i++) { float a = float(i) * 2.4 + 1., r = sqrt((float(i) + .5) / 5.) * .0016; sum += step(u.z - .0011, texture2D(shade, u.xy + vec2(cos(a), sin(a)) * r).r); }
  return sum / 5.;
}
`;
export const LIT = `${MOONLIT}/** Light that falls on stone: the moon through the clouds, the night, the white water, the star behind it and the lantern. */
float moonHere; // how much of the moon reaches the last spot that was asked for
vec3 lightOn(vec3 p, vec3 n, float sees){
  float hole = lightHere(p); moonHere = moonlit(p, n) * hole;
  vec3 c = SILVER * .92 * max(dot(n, gleam), 0.) * moonHere * flag(p);
  c += vec3(.032,.049,.090) * (.45 + .55 * n.y) * sees * mix(1.15, .85, cover);
  vec3 f = vec3(clamp(p.x, -150. * sqrt(roar), 150. * sqrt(roar)), clamp(p.y, 0., ${HIGH}.), ${FOOT}.) - p; float d = length(f);
  c += SILVER * .30 * sqrt(roar) * (.35 + .65 * max(dot(n, f / d), 0.)) * 90. / (90. + d) * exp(-d * .0032) * hole;
  vec3 s = star.xyz - p; d = length(s); vec3 gold_ =  GOLD * star.w * (.25 + .75 * max(dot(n, s / (d + 1.)), 0.)) * 1500. / (900. + d * d);
  // Behind the water it is dark, but for the star.
  float half_ = 210. * roar + 16.; c *= mix(1., .16, smoothstep(half_ + 14., half_ - 30., abs(p.x)) * smoothstep(${(FOOT - 24).toFixed(1)}, ${(FOOT - 40).toFixed(1)}, p.z) * smoothstep(${HIGH + 2}., ${HIGH - 40}., p.y) * smoothstep(.02, .2, roar));
  s = lamp.xyz - p; d = length(s);
  return c + gold_ + GOLD * lamp.w * (.07 + .93 * max(dot(n, s / d), 0.)) / (.4 + d * d * .16);
}`;

const stony = {
  side: THREE.DoubleSide,
  uniforms: { ...world },
  vertexShader: `varying vec3 at;
#ifdef SHEETS
varying vec2 cell; void main(){ cell = (vec2(gl_VertexID % ${ROWS + 1}, gl_VertexID / ${ROWS + 1}) + .5) / vec2(${ROWS + 1}., ${COLUMNS + 1}.);
#else
attribute float open, moonlight; varying vec3 up_; varying float sees_, moonly_; void main(){ up_ = normal; sees_ = open; moonly_ = moonlight;
#endif
  at = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,
  fragmentShader: `varying vec3 at; vec3 up; float sees, moonly;
#ifdef SHEETS
varying vec2 cell; uniform sampler2D faces, lights;
#else
varying vec3 up_; varying float sees_, moonly_;
#endif
#ifndef SCALE
#define SCALE 1.
#endif
#define BIAS 1.1
${AIR}${LIT.replaceAll("moonlit(p, n) * hole", "moonly * hole")}
vec4 three(vec3 p, vec3 w, float s){ return texture2D(noise, p.zy * s, BIAS) * w.x + texture2D(noise, p.xz * s, BIAS) * w.y + texture2D(noise, p.xy * s, BIAS) * w.z; }
void main(){
#ifdef SHEETS
  vec4 face = texture2D(faces, cell, -.6); up = face.xyz; sees = face.w; moonly = texture2D(lights, cell, -.6).r;
#else
  up = up_; sees = sees_; moonly = moonly_;
#endif
  vec3 n = normalize(up), w = pow(abs(n), vec3(4.)); w /= w.x + w.y + w.z;
  float far = length(eye - at);
  // Cracks run more down than across.
  vec3 p = at * vec3(1., .38, 1.);
  // Four sizes that never repeat together.
  vec4 big = texture2D(noise, p.xy * .00173 + p.z * vec2(.0011, .0006)), a = three(p.zyx * vec3(1., 1.1, .93) + big.rgb * 40., w.zyx, .0067), b = isMirror > .5 ? a.gbra : three(p + big.gbr * 30., w, .0231), c4 = far * SCALE > 900. || isMirror > .5 ? vec4(.5) : three(at, w, .11);
  float near = exp(-far * .0011);
  // Heights in metres, with sharp edges like broken stone; the light sees their slopes.
  float ridge = 1. - abs(a.a * 2. - 1.), shard = 1. - abs(b.a * 2. - 1.);
  // Where the water ran, it has worn the stone smooth: large shapes stay, the small ones are gone.
  float worn = smoothstep(330., 150., abs(at.x) + (a.r - .5) * 160.) * smoothstep(-900., -1040., at.z) * smoothstep(${HIGH + 14}., ${HIGH - 40}., at.y);
  float h_ = SCALE * (big.a * 26. + (ridge * 15. + a.r * 9.) * mix(.62, 1., near) * (1. - .35 * worn) + (shard * 4.6 + b.g * 2.6) * mix(.22, 1., near) * (1. - .75 * worn) + (abs(c4.a - .5) * 1.5 + c4.g * .5) * near * (1. - .5 * worn));
  vec3 dx = dFdx(at), dy = dFdy(at), rx = cross(dy, n), ry = cross(n, dx); float det = dot(dx, rx);
  vec3 bent = abs(det) * n - sign(det) * (dFdx(h_) * rx + dFdy(h_) * ry) * .9;
  n = dot(bent, bent) > 1e-12 ? normalize(bent) : n;
  float crack = smoothstep(.34, .12, ridge) * .6 + smoothstep(.30, .05, shard) * .4;
  vec3 stone = mix(vec3(.070,.077,.092), vec3(.185,.190,.200), a.g * .6 + b.r * .4) * (1. - .5 * crack);
  stone *= .72 + .5 * smoothstep(.3, .7, texture2D(noise, vec2(at.x * .0006 + a.r * .05, at.y * .006)).b);
  // What lies on ledges: snow far up, moss and needles further down.
  float lies = smoothstep(.50, .82, normalize(up).y * .75 + n.y * .25 + (b.g - .5) * .16 + (big.r - .5) * .35);
  float snow = lies * smoothstep(560., 800., at.y + (big.b - .5) * 420.);
  stone = mix(stone, vec3(.040,.050,.048), lies * (1. - smoothstep(470., 640., at.y)) * .6);
  float steepness = normalize(up).y; stone = mix(stone, vec3(.022,.030,.027), smoothstep(.20, .40, steepness + (big.g - .5) * .12) * (1. - smoothstep(430., 600., at.y + a.r * 90.)) * .92);
  stone = mix(stone, vec3(.62,.68,.78), snow);
  // Where the spray reaches, it is wet and dark; where the lake has not come yet, bare lines of old shores.
  float wet = smoothstep(300., 90., abs(at.x) + (a.r - .5) * 160.) * smoothstep(-900., -1040., at.z) * smoothstep(${HIGH + 14}., ${HIGH - 40}., at.y);
  wet = max(wet, smoothstep(2.5, .5, at.y - level + (b.r - .5) * 3.));
  stone *= mix(1., .48, wet);
  float bare = smoothstep(3., -1., at.y);
  stone = mix(stone, vec3(.15,.15,.145) * (.6 + .5 * smoothstep(.2, .8, texture2D(noise, vec2(at.x * .002, at.y * .035)).r)), bare * .9);
  vec3 c = stone * lightOn(at, n, sees * (.6 + .6 * a.g));
  vec3 to = normalize(eye - at), h = normalize(to + gleam);
  c += SILVER * (wet * .55 + .015) * pow(max(dot(n, h), 0.), 26.) * moonHere * (.12 + .88 * roar);
  // A film of water shines broadly, by the moon and by the star.
  vec3 smooth_ = normalize(mix(normalize(up), n, .55)), s = normalize(star.xyz - at); float d = length(star.xyz - at);
  c += worn * exp(-far * .0022) * (SILVER * .050 * pow(max(dot(smooth_, h), 0.), 7.) * (.3 + .7 * moonHere) + GOLD * star.w * .55 * pow(max(dot(smooth_, normalize(to + s)), 0.), 14.) * 2600. / (2600. + d * d));
  gl_FragColor = vec4(throughAir(c, at), 1.);
  // Last of all: what is thrown away earlier leaves its neighbours without slopes.
  if (isMirror > .5 && at.y < level - .3) discard;
}`,
};
/** Stone; change() may alter the shader for a rock that is seen from near. */
export const rock = (change = (code) => code) => new THREE.ShaderMaterial({ ...stony, fragmentShader: change(stony.fragmentShader) });
{
  // How the stone faces and what light reaches it lies in pictures, as fine as it was made. So the mesh may be coarser than the
  // light on it: triangles smaller than a pixel would be paid for many times over.
  const { normal, moonlight } = shape.attributes;
  const faces = new Uint16Array(open.length * 4);
  const half = THREE.DataUtils.toHalfFloat;
  for (let i = 0; i < open.length; i++) faces.set([half(normal.getX(i)), half(normal.getY(i)), half(normal.getZ(i)), half(open[i])], i * 4);
  const sheet = (data, format, type) => {
    const one = new THREE.DataTexture(data, ROWS + 1, COLUMNS + 1, format, type);
    Object.assign(one, { magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, unpackAlignment: 1, needsUpdate: true });
    return { value: one };
  };
  const material = rock();
  material.defines = { SHEETS: 1 };
  material.uniforms = { ...stony.uniforms, faces: sheet(faces, THREE.RGBAFormat, THREE.HalfFloatType), lights: sheet(Uint8Array.from(moonlight.array, (v) => Math.round(v * 255)), THREE.RedFormat, THREE.UnsignedByteType) };
  // In slices round the lake, so that what is behind the eye is not drawn.
  const slices = 14;
  const make = (isCoarse) => {
    // Coarse means four by four, but only up to the edge: from there on every stone draws the line against the sky.
    const edge = isCoarse ? UNDER + UP - 4 : 0;
    const wide = isCoarse ? 4 : 2;
    return Array.from({ length: slices }, (_, k) => {
      const [from, to] = [k, k + 1].map((one) => Math.round((one / slices) * (COLUMNS / 4)) * 4);
      const list = [];
      const at = (i, j) => i * (ROWS + 1) + j;
      for (let i = from; i < to && isCoarse; i += wide) {
        for (let j = 0; j < edge; j += wide) list.push(at(i, j), at(i + wide, j), at(i, j + wide), at(i, j + wide), at(i + wide, j), at(i + wide, j + wide));
        // The seam between the two: a fan from the coarse side to the fine one.
        for (let k = 0; k < wide; k++) list.push(at(i + (k < wide / 2 ? 0 : wide), edge), at(i + k + 1, edge + 1), at(i + k, edge + 1));
        list.push(at(i, edge), at(i + wide, edge), at(i + wide / 2, edge + 1));
      }
      for (let i = from; i < to; i++) for (let j = isCoarse ? edge + 1 : 0; j < ROWS; j++) list.push(at(i, j), at(i + 1, j), at(i, j + 1), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1));
      const slice = new THREE.BufferGeometry();
      slice.setAttribute("position", shape.attributes.position);
      slice.setIndex(new THREE.BufferAttribute(Uint32Array.from(list), 1));
      const box = new THREE.Box3().setFromArray(places.subarray(from * (ROWS + 1) * 3, (to + 1) * (ROWS + 1) * 3));
      slice.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
      const one = new THREE.Mesh(slice, material);
      scene.add(one);
      return one;
    });
  };
  const [near, far] = [make(false), make(true)];
  /** From near, at the wall and at its edge, every stone counts. */
  before.push(() => {
    const { y, z } = world.eye.value;
    const isNear = z < -300 && y > 300 && y < HIGH + 70;
    for (const one of near) one.visible = isNear;
    for (const one of far) one.visible = !isNear;
  });
}

// Firs. Each is a stack of ragged skirts; the far ones have fewer.
function fir(skirts, points) {
  const out = [];
  let seed = skirts * 7 + 1;
  const random = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
  for (let i = 0; i < skirts; i++) {
    const t = i / skirts;
    const [low, top] = [0.07 + t * 0.86, Math.min(1, 0.07 + t * 0.86 + 0.34 * (1 - t * 0.62))];
    const wide = 0.2 * (1 - t) ** 0.82 + 0.012;
    const start = random() * 6;
    const tips = Array.from({ length: points * 2 }, (_, k) => {
      const a = start + (k / points) * Math.PI;
      const r = wide * (k % 2 ? 0.42 : 0.82 + random() * 0.36);
      return [Math.sin(a) * r, low - (k % 2 ? -0.03 : 0.035 + random() * 0.02), Math.cos(a) * r];
    });
    tips.forEach((tip, k) => out.push(0, top, 0, ...tip, ...tips[(k + 1) % tips.length]));
  }
  for (const a of [0, 2.1, 4.2]) out.push(Math.sin(a) * 0.012, 0, Math.cos(a) * 0.012, Math.sin(a + 2.1) * 0.012, 0, Math.cos(a + 2.1) * 0.012, 0, 0.4, 0);
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(out), 3));
  geometry.computeVertexNormals();
  return geometry;
}
const needles = new THREE.ShaderMaterial({
  side: THREE.DoubleSide,
  uniforms: { ...world },
  vertexShader: `attribute vec4 stand; attribute float broad; varying vec3 at, n; varying float v, moonly; uniform float time, roar; ${MOONLIT}
void main(){ float a = stand.x * 12.9 + stand.z; mat2 r = mat2(cos(a), sin(a), -sin(a), cos(a)); vec3 p = position; p.xz = r * p.xz * broad; v = p.y;
  p *= stand.w; p.x += sin(time * 1.3 + a) * p.y * p.y * .0006 * (1. + 2. * roar); at = p + stand.xyz; n = normal; n.xz = r * n.xz; moonly = moonlit(at, vec3(0., 1., 0.)); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
  fragmentShader: `varying vec3 at, n; varying float v, moonly; ${AIR}${LIT.replaceAll("moonlit(p, n) * hole", "moonly * hole")}
void main(){ if (isMirror > .5 && at.y < level) discard; vec3 m = normalize(n + vec3(0., 1e-5, 0.)); if (m.y < 0.) m = -m;
  vec3 c = vec3(.040,.055,.050) * (.45 + .75 * v) * lightOn(at, normalize(m + vec3(0., .3, 0.)), .25 + .75 * v); gl_FragColor = vec4(throughAir(c, at), 1.); }`,
});
export function plant(list, skirts, points) {
  const geometry = fir(skirts, points);
  geometry.setAttribute("stand", new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(({ x, y, z, high }) => [x, y, z, high])), 4));
  geometry.setAttribute("broad", new THREE.InstancedBufferAttribute(new Float32Array(list.map(({ broad = 1 }) => broad)), 1));
  geometry.instanceCount = list.length;
  const wood = new THREE.Mesh(geometry, needles);
  wood.frustumCulled = false;
  scene.add(wood);
  return wood;
}
{
  let seed = 77;
  const random = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
  const list = [];
  const wanted = isSmall ? 2600 : 6000;
  for (let tries = 0; tries < wanted * 9 && list.length < wanted; tries++) {
    const i = Math.floor(random() * COLUMNS);
    const j = UNDER + 1 + Math.floor(random() ** 1.5 * (UP * 0.75 + BACK * 0.4));
    const { at, up } = spot(i, j);
    if (at.y < 2.5 || at.y > 430 || Math.abs(up.y) < 0.3) continue;
    const next = spot(i + 1, j).at;
    at.lerp(next, random());
    if (wave(at.x * 0.006, 1, at.z * 0.006) < -0.35) continue;
    list.push({ x: at.x, y: at.y - 1, z: at.z, high: (13 + random() * 17) * (1 - at.y / 900), broad: 0.85 + random() * 0.5 });
  }
  const parts = 10;
  for (let k = 0; k < parts; k++) {
    const some = list.filter(({ x, z }) => Math.floor(((Math.atan2(x, z) / Math.PI) * 0.5 + 0.5) * parts * 0.9999) === k);
    // Far away a fir is seven pixels high.
    const isFar = some.every(({ x, z }) => Math.hypot(x, z - 985) > 700);
    const wood = plant(some, isFar ? 3 : 4, isFar ? 3 : 5);
    wood.geometry.boundingSphere = new THREE.Box3().setFromPoints(some.map(({ x, y, z }) => new THREE.Vector3(x, y, z))).getBoundingSphere(new THREE.Sphere());
    wood.geometry.boundingSphere.radius += 40;
    wood.frustumCulled = true;
    onlyDirect.push(wood);
  }
}
