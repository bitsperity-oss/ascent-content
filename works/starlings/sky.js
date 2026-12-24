// The window onto the marsh, and the evening over it.
export const canvas = document.querySelector("canvas");
export const gl = canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance" });

export function program(vertex, fragment, out) {
  const made = gl.createProgram();
  for (const [type, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, `#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D;\n${text}`);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(made, shader);
  }
  if (out) gl.transformFeedbackVaryings(made, out, gl.INTERLEAVED_ATTRIBS);
  gl.linkProgram(made);
  if (!gl.getProgramParameter(made, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(made));
  const at = {};
  for (let i = 0; i < gl.getProgramParameter(made, gl.ACTIVE_UNIFORMS); i++) {
    const { name } = gl.getActiveUniform(made, i);
    at[name.replace("[0]", "")] = gl.getUniformLocation(made, name);
  }
  return { made, at };
}

/** The colours of the evening in every direction. `sun` points to it, `night` goes from 0 to 1. */
export const EVENING = `
uniform vec3 sun; uniform float night;
vec3 evening(vec3 d) {
  float up = max(d.y, 0.), side = dot(normalize(d.xz + 1e-5), normalize(sun.xz)) * .5 + .5;
  float near_ = pow(side, 2.2);
  vec3 low  = mix(mix(vec3(.80,.53,.55), vec3(1.02,.60,.27), near_), mix(vec3(.16,.16,.31), vec3(.86,.34,.20), near_), night);
  vec3 mid  = mix(mix(vec3(.62,.50,.64), vec3(.96,.58,.47), near_), mix(vec3(.09,.12,.27), vec3(.34,.19,.36), near_), night);
  vec3 high = mix(vec3(.20,.27,.48), vec3(.025,.045,.13), night);
  vec3 c = mix(low, mid, smoothstep(0., .20, up));
  c = mix(c, high, smoothstep(.08, .78, up));
  float to = max(dot(d, sun), 0.);
  c += vec3(1.,.34,.09) * (pow(to, 14.) * .20 + pow(to, 160.) * .34) * (1. - night * .85);
  return c;
}
`;

const NOISE = `
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + 1.), f.x), f.y); }
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return s; }
`;

const CORNERS = `out vec2 at; void main() { vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.); at = p; gl_Position = vec4(p, 0., 1.); }`;
if (!gl.getExtension("EXT_color_buffer_float")) gl.getExtension("EXT_color_buffer_half_float");

/** Paints something slow once, to be looked up from then on. */
function bake(size, text) {
  const map = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, map);
  gl.texStorage2D(gl.TEXTURE_2D, Math.log2(size) + 1, gl.RGBA16F, size, size);
  for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.MIRRORED_REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  const wide = gl.getExtension("EXT_texture_filter_anisotropic");
  if (wide) gl.texParameteri(gl.TEXTURE_2D, wide.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  const frame = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, map, 0);
  gl.viewport(0, 0, size, size);
  const painter = program(CORNERS, `${NOISE} in vec2 at; out vec4 color; void main() { ${text} }`);
  gl.useProgram(painter.made);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(frame);
  gl.deleteProgram(painter.made);
  gl.generateMipmap(gl.TEXTURE_2D);
  return map;
}
// The marsh, 1400 metres wide: how deep in the water, how thick the reeds. And the clouds.
const marsh = bake(2048, `vec2 p = (at * .5 + .5) * 1400.;
  vec2 bend = vec2(fbm(p * .006 + 3.), fbm(p * .006 + 11.));
  float pools = fbm(p * .010 + bend * 2.4), river = abs(fbm(p * .0042 + 20.) - .47);
  color = vec4(clamp(max((pools - .515) / .015, (.024 - river) / .006), -4., 4.), fbm(p * .05), noise(p * vec2(1.7, .55) * .6), 1.);`);
const clouds = bake(1024, `vec2 p = at * 10.; color = vec4(fbm(p * vec2(.50, 2.3) + fbm(p * vec2(.9, 1.7)) * 1.1), 0., 0., 1.);`);
export function bindMaps() {
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_2D, marsh);
  gl.activeTexture(gl.TEXTURE3);
  gl.bindTexture(gl.TEXTURE_2D, clouds);
}

/** Where the marsh is open water, 0 to 1. */
export const MARSH = `
uniform sampler2D marsh;
float water(vec2 p) { return smoothstep(-1., 1., texture(marsh, p / 1400.).r); }
`;

const full = program(
  CORNERS,
  `${EVENING}${NOISE}${MARSH}
uniform sampler2D clouds;
in vec2 at; out vec4 color;
uniform vec3 eye, right, up, ahead; uniform vec2 lens; uniform float time;
vec3 dome(vec3 d, float isMirror) {
  vec3 c = evening(d);
  if (d.y > .004) {
    // Long thin clouds, lit from below by the sun that is nearly gone.
    vec2 p = d.xz / (d.y + .10);
    float turn = 2.2; p = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * p;
    float streak = textureLod(clouds, (p + vec2(time * .010, 0.)) / 20. + .5, 0.).r;
    float cloud = smoothstep(.44, .80, streak) * smoothstep(.0, .16, d.y) * (1. - smoothstep(.55, .95, d.y));
    float side = dot(normalize(d.xz), normalize(sun.xz)) * .5 + .5;
    vec3 lit = mix(mix(vec3(.80,.50,.60), vec3(1.10,.62,.42), side), mix(vec3(.08,.09,.18), vec3(.55,.18,.20), side * side), night);
    c = mix(c, lit, cloud * .62);
  }
  float to = dot(d, sun);
  // The disc, flattened a little by the air.
  vec3 flat_ = normalize(vec3(d.x, (d.y - sun.y) * 1.16 + sun.y, d.z));
  float disc = smoothstep(.99945, .99958, dot(flat_, sun));
  c = mix(c, vec3(1.3, .97, .74), disc * (1. - night * .6) * step(0., d.y + isMirror));
  if (night > .3 && isMirror < .5) {
    vec2 g = vec2(atan(d.z, d.x) * 90., d.y * 110.); vec2 i = floor(g); float s = hash(i);
    c += step(.982, s) * smoothstep(.20, .0, length(fract(g) - .5 - (fract(s * 7e3) - .5) * .5)) * fract(s * 913.) * 1.5 * (night - .3) * vec3(.8,.85,1.) * smoothstep(.12, .5, d.y);
  }
  return c;
}
void main() {
  vec3 d = normalize(ahead + right * at.x * lens.x + up * at.y * lens.y);
  vec3 c;
  // Far trees stand along the horizon.
  float round_ = atan(d.z, d.x);
  float trees = .0045 + .0085 * fbm(vec2(round_ * 26., 1.)) + .010 * smoothstep(.55, .8, fbm(vec2(round_ * 5., 4.)));
  vec3 haze = evening(normalize(vec3(d.x, .015, d.z)));
  if (d.y > 0.) {
    c = dome(d, 0.);
    c = mix(c, haze * vec3(.52,.47,.56), smoothstep(trees + .0012, trees - .0012, d.y) * .86);
  } else {
    float far = eye.y / max(-d.y, .0008);
    vec2 p = eye.xz + d.xz * far;
    float w = water(p);
    float fine = exp(-far * .004);
    vec2 ripple = (vec2(noise(p * .9 + time * .5), noise(p * .9 + 40. - time * .4)) - .5) * .035 * fine;
    vec3 mirrored = dome(normalize(vec3(d.x + ripple.x, max(-d.y, .006) + abs(ripple.y), d.z + ripple.y)), 1.);
    vec4 ground = texture(marsh, p / 1400.);
    float reeds = ground.g * .6 + ground.b * .4 * fine + noise(p * 3.1) * .22 * fine;
    vec3 grass = mix(vec3(.16,.105,.115), vec3(.46,.29,.19), reeds);
    grass = mix(grass, grass * vec3(.40,.42,.70) + vec3(.022,.014,.045), night); grass += evening(normalize(vec3(sun.x, .1, sun.z))) * .10 * reeds;
    // Reeds stand higher than the water, and are lit along the edge that looks at the sun.
    vec2 toSun = normalize(sun.xz);
    float edge = clamp(water(p + toSun * 2.6) - w, 0., 1.) * (1. - w);
    grass += vec3(.75,.38,.16) * edge * .55 * (1. - night) * fine;
    float shade = clamp(water(p) - water(p + toSun * 3.4), 0., 1.);
    vec3 wet = mirrored * vec3(.92,.90,.95) * (1. - shade * .55);
    c = mix(grass, wet, w);
    float mist = 1. - exp(-far * .0011 - max(0., 20. - eye.y) * .004);
    c = mix(c, haze * mix(vec3(.93,.90,.95), vec3(.8), night), clamp(mist, 0., 1.));
    c = mix(c, haze * vec3(.52,.47,.56), smoothstep(-trees * .35, 0., d.y) * .55);
  }
  c += (hash(gl_FragCoord.xy + fract(time) * 61.) - .5) * .018;
  color = vec4(c, 1.);
}`,
);

export const view = { w: 1, h: 1, isTall: false, eye: [0, 50, 90], right: [1, 0, 0], up: [0, 1, 0], ahead: [0, 0, -1], lens: [1, 1], see: new Float32Array(16) };
let ratio = Math.min(devicePixelRatio, 2);
let isHeld = false;
export function fit() {
  view.w = innerWidth;
  view.h = innerHeight;
  view.isTall = view.h > view.w;
  canvas.width = Math.round(view.w * ratio);
  canvas.height = Math.round(view.h * ratio);
}
/** For the preview: every pixel, however long it takes. */
export function sharpen() {
  isHeld = true;
  ratio = 2;
  fit();
}

let spent = 0;
let seen = 0;
/** Lowers the resolution when pictures take too long. Says when that alone is not enough. */
export function measure(dt) {
  if (isHeld || dt > 0.2) return false;
  spent += dt;
  if (++seen < 45) return false;
  const slow = spent / seen;
  spent = seen = 0;
  if (slow < 0.025) return false;
  if (ratio <= 0.8) return true;
  ratio = Math.max(0.75, ratio * 0.8);
  fit();
  return false;
}

export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const unit = (a) => {
  const l = Math.hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

/** Sets the camera: where it is, where it looks, how it leans, how wide it sees (as a tangent). */
export function look(eye, ahead, lean, wide) {
  const flat = unit(cross(ahead, [0, 1, 0]));
  const top = cross(flat, ahead);
  const [c, s] = [Math.cos(lean), Math.sin(lean)];
  const right = [0, 1, 2].map((i) => flat[i] * c + top[i] * s);
  const up = [0, 1, 2].map((i) => top[i] * c - flat[i] * s);
  const lens = [(wide * view.w) / view.h, wide];
  const [near, far] = [0.3, 3000];
  Object.assign(view, { eye, ahead, right, up, lens });
  const rows = [right.map((v) => v / lens[0]), up.map((v) => v / lens[1]), ahead.map((v) => (v * (far + near)) / (far - near)), ahead];
  const add_ = [-dot(rows[0], eye), -dot(rows[1], eye), -dot(rows[2], eye) - (2 * far * near) / (far - near), -dot(ahead, eye)];
  for (let r = 0; r < 4; r++) {
    for (let k = 0; k < 3; k++) view.see[k * 4 + r] = rows[r][k];
    view.see[12 + r] = add_[r];
  }
}

export function paintSky({ sun, night, time }) {
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.disable(gl.DEPTH_TEST);
  gl.disable(gl.BLEND);
  gl.useProgram(full.made);
  for (const name of ["eye", "right", "up", "ahead"]) gl.uniform3fv(full.at[name], view[name]);
  gl.uniform2fv(full.at.lens, view.lens);
  gl.uniform3fv(full.at.sun, sun);
  gl.uniform1f(full.at.night, night);
  gl.uniform1f(full.at.time, time);
  bindMaps();
  gl.uniform1i(full.at.marsh, 2);
  gl.uniform1i(full.at.clouds, 3);
  gl.bindVertexArray(null);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
