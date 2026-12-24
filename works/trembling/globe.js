// A globe of porcelain on red lacquer. Every point of it is found by a ray, so its edge has no corners at any size:
// mountains stand up, the sea is a glaze that gets darker where it lies deep, and what breaks is mended with gold.
export const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const canvas = document.querySelector("canvas");
const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
gl.getExtension("EXT_color_buffer_float");
gl.getExtension("EXT_color_buffer_half_float");
export const WAVES = 10;

function program(vertex, fragment) {
  const made = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, `#version 300 es\nprecision highp float;\nprecision highp sampler2D;\n${source}`);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(made, shader);
  }
  gl.linkProgram(made);
  if (!gl.getProgramParameter(made, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(made));
  return { made, at: (name) => gl.getUniformLocation(made, name) };
}

const look = program(
  "void main(){ gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }",
  `out vec4 colour;
uniform sampler2D relief, gold; uniform vec2 size, middle, shove; uniform float unit, level, time, shine, dark, pixel, warm; uniform mat3 turn;
uniform vec4 waves[${WAVES}]; uniform vec2 ages[${WAVES}];
const float PI = 3.14159265, HIGH = .026;
const vec3 KEY = normalize(vec3(-.62, .74, .60));
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 place(vec3 g){ return vec2(atan(g.x, g.z) / (2. * PI) + .5, .5 - asin(clamp(g.y, -1., 1.)) / PI); }
float heightAt(vec3 g, float lod){ float s = (textureLod(relief, place(g), lod).r - .5) * 2.217; return s * pow(abs(s) + .001, .35); }

// The room: a wide window above left, a narrow one at the right, a red floor and dark red walls.
vec3 room(vec3 d){
  vec3 c = mix(vec3(.20,.016,.012), vec3(.045,.006,.007), smoothstep(-.3, .8, d.y));
  c = mix(vec3(.30,.024,.016), c, smoothstep(-.55, .05, d.y));
  vec3 w = normalize(vec3(-.62,.70,.45)); vec3 a = normalize(cross(w, vec3(0,1,0))), b = cross(a, w); float f = dot(d, w);
  if (f > 0.) { vec2 q = vec2(dot(d, a), dot(d, b)) / f; float in_ = smoothstep(.52, .40, abs(q.x)) * smoothstep(.40, .30, abs(q.y)); float bar = 1. - .75 * smoothstep(.030, .014, abs(q.x)) ; c += vec3(7.2,6.8,6.2) * in_ * bar; }
  float strip = smoothstep(.10, .02, abs(d.x - .86 * sqrt(max(1. - d.y * d.y, 0.)))) * smoothstep(.75, .3, abs(d.y - .1)) * step(-.35, d.z); c += vec3(1.5,1.05,.80) * strip;
  c += vec3(.55,.50,.46) * smoothstep(.55, 1., d.y);
  return c;
}
// How the porcelain trembles here: every quake runs round the whole globe as a ring.
vec3 tremble(vec3 n, out float ring){
  vec3 t = vec3(0.); ring = 0.;
  for (int i = 0; i < ${WAVES}; i++) {
    float a = waves[i].w; if (a <= 0.) continue;
    float d = acos(clamp(dot(n, waves[i].xyz), -1., 1.)), front = ages[i].x, o = d - front;
    float wide = 13. - 4. * min(ages[i].y, 1.);
    float e = exp(-o * o * wide * wide * .16) * a;
    vec3 away = normalize(waves[i].xyz - n * dot(n, waves[i].xyz) + 1e-5);
    t += away * cos(o * wide * 2.2) * e; ring += e;
  }
  return t;
}
bool ball(vec3 o, vec3 d, float r, out float near, out float far){ float b = dot(o, d), c = dot(o, o) - r * r, h = b * b - c; if (h < 0.) return false; h = sqrt(h); near = -b - h; far = -b + h; return true; }

vec3 globe(vec3 o, vec3 d, bool isMirror, out float cover){
  float a, b; cover = 0.;
  if (!ball(o, d, 1. + HIGH, a, b)) return vec3(0.);
  float inner, outer; bool isDeep = ball(o, d, 1. - HIGH * 1.25, inner, outer);
  float end = isDeep ? inner : (a + b) * .5;
  int steps = isMirror ? 6 : 26; float dt = (end - a) / float(steps), t = a, lod = isMirror ? 3. : max(0., log2(4096. / (2. * PI) / unit / pixel) + .3); bool isHit = false; vec3 p, g;
  float sea = 1. + HIGH * level;
  float lastGap = 1.;
  for (int i = 0; i <= steps; i++) {
    p = o + d * t; float r = length(p); g = turn * (p / r);
    float gap = r - (1. + HIGH * heightAt(g, lod));
    if (gap < 0.) { t -= dt * (-gap) / max(lastGap - gap, 1e-5); isHit = true; break; }
    lastGap = gap; t += dt;
  }
  if (!isHit && !isDeep) { float na, nb; if (!ball(o, d, sea, na, nb)) return vec3(0.); t = na; }
  p = o + d * t; vec3 n = normalize(p); g = turn * n;
  float h = heightAt(g, lod);
  // How the ground leans
  vec3 east = normalize(cross(vec3(0,1,0), g) + 1e-5), north = cross(g, east); float e = max(.0016, 1.3 / unit / pixel);
  float hx = heightAt(normalize(g + east * e), lod) - heightAt(normalize(g - east * e), lod), hy = heightAt(normalize(g + north * e), lod) - heightAt(normalize(g - north * e), lod);
  vec3 lean = (east * hx + north * hy) * HIGH / (2. * e) * 1.35;
  vec2 q = place(g);
  // Where much broke, only the middle of it is gold, and where little did, a hair of it still is.
  float dust = textureLod(gold, q, lod + .6).r, near_ = textureLod(gold, q, 3.6).r, wide_ = textureLod(gold, q, 5.4).r;
  float m = (dust + near_ * 1.9) / (.55 + wide_ * 2.3); float ex = 1.5 / 4096.;
  vec3 seam = east * (textureLod(gold, q + vec2(ex, 0.), lod).r - textureLod(gold, q - vec2(ex, 0.), lod).r) - north * (textureLod(gold, q + vec2(0., ex * 2.), lod).r - textureLod(gold, q - vec2(0., ex * 2.), lod).r);
  float vein = smoothstep(.44, .60, m);
  vec3 ground = normalize(g - lean * (1. - vein * .5) - seam * (vein * .9 + .3) * .5 / (.5 + dust));
  float ring; vec3 shake = tremble(n, ring);
  vec3 N = normalize(ground * turn + shake * .30);
  float deep = max(level - h, 0.);
  // Light
  float wall = heightAt(g, lod + 4.5);
  float hollow = clamp(1. + (h - wall) * 1.15, .45, 1.25);
  float key = max(dot(N, KEY), 0.);
  if (!isMirror) { vec3 l = turn * KEY; float sh = 1.; for (int i = 1; i < 6; i++) { float s = float(i) * .011; vec3 q = g * (1. + HIGH * h) + l * s; float r = length(q); sh = min(sh, 1. - smoothstep(-.001, .006, 1. + HIGH * heightAt(q / r, lod + .5) - r)); } key *= mix(1., sh, .75 * smoothstep(0., .25, dot(n, KEY) + .1)); }
  float wrap = .5 + .5 * dot(N, KEY);
  float fromFloor = max(-n.y, 0.);
  vec3 light = vec3(2.05,1.95,1.80) * key + vec3(.34,.32,.33) * wrap * wrap + vec3(.10,.09,.10) * (.6 + .4 * n.y) + vec3(.50,.060,.040) * fromFloor * .8 + vec3(.22,.14,.10) * max(dot(N, normalize(vec3(.9,.1,.3))), 0.);
  vec3 clay = vec3(.86,.835,.79) * mix(1., .93, hash(floor(q * 2048.)) * .3);
  vec3 c = clay * light * hollow * .62;
  c += vec3(.24,.10,.06) * pow(1. - max(dot(n, KEY), 0.), 3.) * .10; // light that comes through
  // The glaze lies in the hollows: pale at the shore, deep blue-green far out.
  vec3 V = -d; float edge = 0.; vec3 gloss = normalize(mix(N, n, .38) + shake * .16);
  if (deep > 0.) {
    vec3 through = exp(-deep * vec3(4.6, 3.0, 1.05) * 1.25 - .05);
    float rim = exp(-deep * 16.);
    vec3 under = clay * mix(light, vec3(1.0) * dot(light, vec3(.33)), .3) * mix(hollow, 1., .35) * .60;
    c = under * through + vec3(.004,.016,.075) * (1. - through) * (.3 + dot(light, vec3(.33)));
    c = mix(c, clay * light * .50, rim * .55);
    gloss = normalize(n + shake * .34 + (N - n) * .16);
  }
  float f0 = deep > 0. ? .055 : .062; edge = f0 + (1. - f0) * pow(1. - max(dot(gloss, V), 0.), 5.);
  vec3 R = reflect(d, gloss);
  c += room(R) * edge * (deep > 0. ? 1. : .85);
  // The seams
  float ripe = vein * smoothstep(-.2, 1., 1.);
  if (ripe > 0. && !isMirror || isMirror && ripe > .3) {
    float grain = hash(floor(q * 3000.)) - .5; vec3 G = normalize(N + grain * .10);
    vec3 r = reflect(d, G);
    vec3 metal = vec3(1.,.54,.13) * (room(r) * .55 + vec3(.05,.035,.03) + light * .27);
    c = mix(c, metal, ripe * shine);
    c *= 1. - .45 * smoothstep(.28, .44, m) * (1. - vein) * shine; // the crack beside the gold is dark
    c += vec3(1.,.50,.14) * ripe * warm * .55;
  }
  c += vec3(1.,.80,.50) * ring * .07;
  float facing = dot(normalize(o + d * a), -d);
  cover = isDeep || isHit ? 1. : 1.;
  return c;
}
vec3 see(vec2 at){
  vec2 s = (at - middle) / unit; const float C = 6.5; float tip = .20;
  mat3 nod = mat3(1,0,0, 0,cos(tip),-sin(tip), 0,sin(tip),cos(tip));
  vec3 o = nod * vec3(0,0,C), d = nod * normalize(vec3(s, -C));
  o -= vec3(shove, 0.);
  vec3 floor_ = vec3(0.); float cover; vec3 c;
  c = globe(o, d, false, cover);
  if (cover < .5) {
    // Lacquer: many red layers, and the globe hanging in it upside down.
    float ground = -1.30 - shove.y; float t = (ground - o.y) / d.y;
    vec3 wall = mix(vec3(.225,.018,.013), vec3(.060,.006,.007), smoothstep(-.1, 1.9, length(s * vec2(.62, .8) - vec2(-.35, .42))));
    c = wall;
    if (t > 0. && d.y < 0.) {
      vec3 p = o + d * t; float far = length(p.xz);
      vec3 r = vec3(d.x, -d.y, d.z); float mc; vec3 m = globe(p, r, true, mc);
      float away = length(p.xz + vec2(shove.x, 0.) - vec2(.34, -.22)) ; float shade = 1. - .82 * exp(-pow(away / .86, 2.) * 1.15);
      vec3 red = mix(vec3(.30,.022,.014), vec3(.10,.008,.008), smoothstep(.3, 4.2, length(p.xz - vec2(-.9, .6))));
      float f = .05 + .95 * pow(1. - max(-d.y, 0.), 5.);
      vec3 l = red * (.25 + .95 * shade) + mix(room(r) * .55, m, mc) * (.10 + f * .55);
      c = mix(l, wall, smoothstep(2.2, 7.5, far));
    }
  }
  return c;
}
void main(){
  // The rim gets four looks, so that it is as smooth as glazed clay.
  float rim = abs(length((gl_FragCoord.xy - middle) / unit - shove) - 1.012); vec3 c = vec3(0.);
  if (rim < .034) { for (int i = 0; i < 4; i++) { vec3 one = see(gl_FragCoord.xy + (vec2(i & 1, i >> 1) - .5) * .5 + vec2(.12, -.12) * (float(i & 1) * 2. - 1.)); c += one / (1. + one); } c /= 4.; c = c / (1. - c); }
  else c = see(gl_FragCoord.xy);
  c *= 1. - dark; c = c * 1.18;
  c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14);
  c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
  vec2 v = gl_FragCoord.xy / size - .5; c *= 1. - dot(v, v) * .42;
  c += (hash(gl_FragCoord.xy + fract(time) * 53.) - .5) * .014;
  colour = vec4(c, 1.);
}`,
);

// ---------------------------------------------------------------- the gold

const GOLD = [4096, 2048];
const drop = program(
  `layout(location = 0) in vec3 one; uniform float wide; out float strong; out float squeeze; out vec2 seed;
void main(){ float lat = (.5 - one.y) * 3.14159265; squeeze = max(cos(lat), .12); strong = one.z; seed = one.xy;
gl_Position = vec4(one.x * 2. - 1., one.y * 2. - 1., 0., 1.); gl_PointSize = min(60., (wide + one.z * wide * .9) / squeeze); }`,
  `in float strong, squeeze; in vec2 seed; out vec4 colour; uniform float force, star;
void main(){ vec2 p = (gl_PointCoord - .5) * 2.; p.y /= squeeze; float r = length(p); if (r > 1.) discard;
float a = atan(p.y, p.x), k = fract(seed.x * 917.3 + seed.y * 331.7) * 6.28;
float ray = star > 0. ? pow(abs(cos(a * 1.5 + k)) , 14.) * (1. - r) * 1.3 + smoothstep(.34, .10, r) + pow(abs(cos(a * 2.5 + k * 2.)), 22.) * smoothstep(.7, .1, r) : exp(-r * r * 4.) * (1. - r);
colour = vec4(ray * force * (.4 + strong)); }`,
);
const texture = (filter) => {
  const made = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, made);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return made;
};
const relief = texture(gl.LINEAR_MIPMAP_LINEAR);
const gold = texture(gl.LINEAR_MIPMAP_LINEAR);
gl.texStorage2D(gl.TEXTURE_2D, 8, gl.R16F, ...GOLD);
const frame = gl.createFramebuffer();
gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, gold, 0);
gl.clearColor(0, 0, 0, 1);
gl.clear(gl.COLOR_BUFFER_BIT);
const empty = gl.createVertexArray();
const points = gl.createVertexArray();
const buffer = gl.createBuffer();
gl.bindVertexArray(points);
gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
gl.enableVertexAttribArray(0);
gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

/** Lays gold where the ground broke: [longitude, latitude, strength] each from 0 to 1. */
export function mend(places, { wide, force, isStar = false }) {
  if (places.length === 0) return;
  gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
  gl.viewport(0, 0, ...GOLD);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.useProgram(drop.made);
  gl.uniform1f(drop.at("wide"), wide);
  gl.uniform1f(drop.at("force"), force);
  gl.uniform1f(drop.at("star"), isStar ? 1 : 0);
  gl.bindVertexArray(points);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, places instanceof Float32Array ? places : new Float32Array(places), gl.STREAM_DRAW);
  gl.drawArrays(gl.POINTS, 0, places.length / 3);
  gl.disable(gl.BLEND);
  isStale = true;
}
export function unmend() {
  gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
  gl.clear(gl.COLOR_BUFFER_BIT);
  isStale = true;
}
let isStale = true;

/** The ground, with a copy of its heights to feel where the sea is. */
export async function loadRelief(address) {
  const picture = await createImageBitmap(await (await fetch(address)).blob(), { colorSpaceConversion: "none" });
  gl.bindTexture(gl.TEXTURE_2D, relief);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, picture);
  gl.generateMipmap(gl.TEXTURE_2D);
}

export const view = { w: 1, h: 1, x: 0, y: 0, unit: 1 };
let ratio = Math.min(devicePixelRatio || 1, 2);
export function fit() {
  [view.w, view.h] = [innerWidth, innerHeight];
  canvas.width = Math.round(view.w * ratio);
  canvas.height = Math.round(view.h * ratio);
  const isTall = view.w / view.h < 0.9;
  view.unit = isTall ? Math.min(view.w * 0.43, view.h * 0.3) : Math.min(view.w * 0.3, view.h * 0.325);
  view.x = view.w / 2;
  view.y = view.h * (isTall ? 0.41 : 0.395);
}
let isHeld = false;
/** For the preview: every pixel, however long it takes. */
export function sharpen() {
  isHeld = true;
  ratio = 2;
  fit();
}

let spent = 0;
let counted = 0;
export function measure(dt) {
  if (isHeld) return;
  spent += dt;
  if (++counted < 45) return;
  if (spent / counted > 0.03 && ratio > 0.6) {
    ratio = Math.max(0.6, ratio * 0.8);
    fit();
  }
  spent = counted = 0;
}

const places = new Map();
const waves = new Float32Array(WAVES * 4);
const ages = new Float32Array(WAVES * 2);
export function paint(state) {
  if (isStale) {
    gl.bindTexture(gl.TEXTURE_2D, gold);
    gl.generateMipmap(gl.TEXTURE_2D);
    isStale = false;
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.useProgram(look.made);
  gl.bindVertexArray(empty);
  const at = (name) => places.get(name) ?? places.set(name, look.at(name)).get(name);
  for (const [unit, name, one] of [[0, "relief", relief], [1, "gold", gold]]) {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, one);
    gl.uniform1i(at(name), unit);
  }
  gl.activeTexture(gl.TEXTURE0);
  waves.fill(0);
  state.waves.forEach(({ dir, age, force }, i) => {
    waves.set([...dir, force * Math.exp(-age * 0.9) * Math.min(1, age * 14)], i * 4);
    ages.set([age * 0.85, force], i * 2);
  });
  gl.uniform4fv(at("waves[0]"), waves);
  gl.uniform2fv(at("ages[0]"), ages);
  gl.uniform2f(at("size"), canvas.width, canvas.height);
  gl.uniform2f(at("middle"), view.x * ratio, canvas.height - view.y * ratio);
  gl.uniform2f(at("shove"), ...state.shove);
  gl.uniform1f(at("unit"), view.unit * ratio * state.near);
  gl.uniform1f(at("pixel"), 1);
  for (const name of ["level", "time", "shine", "dark", "warm"]) gl.uniform1f(at(name), state[name]);
  gl.uniformMatrix3fv(at("turn"), false, state.turn);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
canvas.addEventListener("webglcontextlost", (event) => event.preventDefault());
canvas.addEventListener("webglcontextrestored", () => location.reload());
