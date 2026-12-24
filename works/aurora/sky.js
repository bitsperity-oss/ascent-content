// The picture. Curtains of light stand as real cloth in the air, so that they overlap in their folds as true ones do;
// the land below has no light of its own and only shows what the sky gives it.
export const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const canvas = document.querySelector("canvas");
const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
gl.getExtension("EXT_color_buffer_float");
gl.getExtension("EXT_color_buffer_half_float");
gl.getExtension("OES_texture_float_linear");

export const RIBBONS = 5; // four songs and the quiet arc that is always there
export const POINTS = 256;
const SHELLS = 5;

const NOISE = `
float hash(float p){ p = fract(p * .1031); p *= p + 33.33; return fract(p * (p + p)); }
float hash2(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(hash(i), hash(i + 1.), f); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash2(i), hash2(i + vec2(1,0)), f.x), mix(hash2(i + vec2(0,1)), hash2(i + vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * n2(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }`;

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
  const places = new Map();
  return {
    use(values) {
      gl.useProgram(made);
      let unit = 0;
      for (const [name, value] of Object.entries(values)) {
        if (!places.has(name)) places.set(name, gl.getUniformLocation(made, name));
        const at = places.get(name);
        if (value instanceof WebGLTexture) {
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, value);
          gl.uniform1i(at, unit++);
        } else if (typeof value === "number") gl.uniform1f(at, value);
        else if (value.length === 16) gl.uniformMatrix4fv(at, false, value);
        else if (value.isList) gl.uniform1fv(at, value);
        else gl[`uniform${value.length}f`](at, ...value);
      }
    },
  };
}
const FULL = "out vec2 uv; void main(){ uv = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.; gl_Position = vec4(uv * 2. - 1., 0., 1.); }";

// ---------------------------------------------------------------- the curtains

const curtain = program(
  `uniform sampler2D song; uniform mat4 view; uniform float time, bloom, calm; uniform float bright[${RIBBONS}], alive[${RIBBONS}];
flat out float ribbon, shell; out float along, up, strength, seed;
${NOISE}
const float D = 100.;
vec3 stand(float s, float r, float k){
  vec4 p = texture(song, vec2((s * ${POINTS - 1}. + .5) / ${POINTS}., (r + .5) / ${RIBBONS}.));
  float wild = alive[int(r)] * (1. + bloom * .8), t = time * calm;
  float w = s * p.w * .55 + r * 17.3; // how far along the cloth, in its own measure
  float near = D + wild * (13. * sin(w * 1.1 + t * .16 + r) + 7. * sin(w * 2.7 - t * .27) + 2.6 * sin(w * 6.3 + t * .55)) + k * 1.7;
  float a = p.x + wild * (.060 * sin(w * 1.9 - t * .19 + 2. * r) + .030 * sin(w * 4.7 + t * .33) + .010 * sin(w * 11. - t * .7)) + k * .004;
  float h = tan(p.y) * D + wild * (2.6 * sin(w * 1.4 + t * .22 + 1.) + 1.2 * sin(w * 3.9 - t * .4));
  return vec3(sin(a) * near, h, -cos(a) * near);
}
void main(){
  int col = gl_VertexID / 2; float s = float(col) / 640.; up = float(gl_VertexID & 1);
  int id = gl_InstanceID; float r = float(id / ${SHELLS}), k = float(id % ${SHELLS}) - 2.;
  vec4 p = texture(song, vec2((s * ${POINTS - 1}. + .5) / ${POINTS}., (r + .5) / ${RIBBONS}.));
  vec3 at = stand(s, r, k);
  ribbon = r; shell = k; strength = p.z * bright[int(r)]; along = s * p.w * 5.; seed = r * 31.7 + k * 3.1;
  float tall = (30. + 36. * p.z + 30. * bloom) * (r > 3.5 ? .8 : 1.) * (.72 + .5 * n1(along * .35 + time * .12 * calm + seed));
  // Every ray follows the field of the earth, so that they all lean to one point far above the head.
  vec3 field = normalize(vec3(0., 1., .30 + bloom * .30));
  gl_Position = view * vec4(at + field * tall * up, 1.);
}`,
  `flat in float ribbon, shell; in float along, up, strength, seed; out vec4 colour;
uniform float time, bloom, calm, sung[${RIBBONS}], voice[${RIBBONS}]; uniform float headWide;
${NOISE}
void main(){
  float t = time * calm;
  float fine = n1(along * 9. + seed * 7. + t * .9), mid = n1(along * 2.3 + seed + t * .45), wide = n1(along * .6 - t * .13 + seed);
  float rays = .16 + 1.5 * pow(fine * .45 + mid * .55, 2.2) * (.45 + 1.1 * wide);
  float foot = smoothstep(0., .035 + .03 * mid, up);
  float body = foot * (exp(-up * (4.6 - 1.7 * mid)) + .20 * exp(-up * 1.9)) * smoothstep(1., .72, up);
  // Oxygen glows green, higher up red; at the lower hem nitrogen burns pink when much comes down.
  int r = int(ribbon + .5);
  vec3 main_ = r == 0 ? vec3(.10, 1., .42) : r == 1 ? vec3(.06, .86, .80) : r == 2 ? vec3(.46, .42, 1.) : r == 3 ? vec3(1., .34, .62) : vec3(.10, .80, .40);
  vec3 high = r == 1 ? vec3(.20, .22, 1.) : r == 2 ? vec3(.80, .12, .85) : r == 3 ? vec3(.95, .10, .25) : vec3(.50, .10, .62);
  vec3 c = mix(main_, high, smoothstep(.10, .62, up + .12 * (wide - .5)));
  c = mix(c, vec3(1., .22, .70), exp(-pow((up - .035) / .04, 2.)) * smoothstep(.45, 1.1, strength + bloom * .7) * .75);
  c = mix(c, vec3(1., .07, .20), smoothstep(.16, .55, up) * bloom * .85);
  float head = voice[r] * exp(-pow((along - sung[r]) / headWide, 2.));
  float s = strength * (1. + head * 3.4);
  colour = vec4(c * rays * body * s * (1. + head * .5) * .165 * (1. - bloom * .38), 1.) + vec4(vec3(.75, 1., .88) * head * body * rays * .13 * strength, 0.);
}`,
);

// ---------------------------------------------------------------- the stars

const stars = program(
  FULL,
  `in vec2 uv; out vec4 colour; uniform vec2 size; uniform float time, calm, zoom;
${NOISE}
void main(){
  vec2 p = (uv - vec2(.5, .15)) * size / size.y / zoom;
  float a = time * .0022 * calm; vec2 pole = vec2(.12, .95); vec2 q = p - pole; q = mat2(cos(a), -sin(a), sin(a), cos(a)) * q;
  vec3 c = mix(vec3(.0035,.010,.021), vec3(.0008,.0022,.0075), smoothstep(.0, .9, uv.y));
  float milky = exp(-pow((q.x * .82 + q.y * .57 + .28 + .10 * (fbm(q * 3.) - .5)) * 5.2, 2.));
  float dust = fbm(q * 7. + 3.);
  c += milky * (vec3(.003,.004,.009) + vec3(.020,.016,.022) * pow(dust, 2.) * 1.3) * smoothstep(.2, .6, fbm(q * 4.2 + 9.) + .15);
  for (int k = 0; k < 3; k++) {
    float cells = float(k == 0 ? 17 : k == 1 ? 43 : 97);
    vec2 g = q * cells, i = floor(g), f = fract(g) - .5; float h = hash2(i + float(k) * 57.);
    float is = step(k == 2 ? .86 - milky * .5 : k == 1 ? .90 - milky * .2 : .95, h);
    vec2 off = (vec2(hash2(i + 11.), hash2(i + 23.)) - .5) * .92;
    float d = length(f - off) * size.y * zoom / cells, wide = (k == 0 ? 1.35 : k == 1 ? .95 : .75) * max(1., size.y / 900.);
    float twinkle = 1. - .45 * calm * n1(time * (2. + h * 3.) + h * 100.);
    vec3 tint = mix(vec3(1., .78, .58), vec3(.70, .84, 1.), hash2(i + 5.));
    c += is * tint * exp(-d * d / (wide * wide)) * twinkle * (k == 0 ? .85 : k == 1 ? .26 : .075) * (.4 + .6 * hash2(i + 71.));
  }
  colour = vec4(c, 1.);
}`,
);

const soften = program(
  FULL,
  `in vec2 uv; out vec4 colour; uniform sampler2D picture; uniform vec2 step_;
void main(){ vec4 c = texture(picture, uv) * .227; for (int i = 1; i < 5; i++) { float w = i == 1 ? .1945 : i == 2 ? .1216 : i == 3 ? .0541 : .0162; c += (texture(picture, uv + step_ * float(i)) + texture(picture, uv - step_ * float(i))) * w; } colour = c; }`,
);

// ---------------------------------------------------------------- the land

const land = program(
  FULL,
  `in vec2 uv; out vec4 colour;
uniform sampler2D sky, glow, wide, shapes; uniform vec2 size; uniform float time, calm, horizon, shore, energy, dark, ratio; uniform vec2 hut; uniform vec3 gives, givesLeft, givesRight;
${NOISE}
vec3 above(vec2 p){ return texture(sky, p).rgb + texture(glow, p).rgb * .30 + texture(wide, p).rgb * .28; }
float ridge(float x, float k){
  float h = k < .5 ? .125 : k < 1.5 ? .066 : .026, f = k < .5 ? 1.55 : k < 1.5 ? 2.7 : 6.5, o = 3.72 + k * 9.1;
  float s = 0., a = 1., q = x * f + o; for (int i = 0; i < 6; i++) { float r = 1. - abs(2. * n1(q) - 1.); s += a * r * r; q = q * 2.13 + 1.3; a *= .40; }
  return h * (.10 + s * .62) * (k < .5 ? .62 + .60 * smoothstep(-.8, .5, x) : k < 1.5 ? 1.15 - .5 * smoothstep(-.6, .4, x) : 1.);
}
vec3 mountains(vec2 p, vec3 c, out bool isLand){
  isLand = false;
  float x = (p.x - .5) * size.x / size.y, y = p.y - horizon;
  vec3 air = texture(wide, vec2(p.x, horizon + .25)).rgb;
  for (int i = 0; i < 3; i++) {
    float k = float(i), top = ridge(x, k); if (y > top) continue; isLand = true;
    float down = top - y;
    // Below each peak runs an edge that wanders on its way down: one side has the light, the other the shadow.
    float u = x + (n2(vec2(x * 7. + k * 3., down * 26.)) - .5) * (.012 + down * .85) + (n2(vec2(x * 24., down * 70.)) - .5) * (.004 + down * .22);
    float e = .0045, slope = (ridge(u + e, k) - ridge(u - e, k)) / (2. * e);
    float side = smoothstep(-.42, .42, -slope + (fbm(vec2(u * 30., down * 22.)) - .5) * .5);
    float steep = smoothstep(.22, .62, abs(slope) + (fbm(vec2(u * 52. + k * 7., down * 90.)) - .5) * .75 - down * 1.4);
    float snow = 1. - steep * .82;
    vec3 light = mix(givesRight * .55, givesLeft * 1.45, side) * (.8 + .3 * n2(vec2(x * 30., down * 60.)));
    float shade = mix(.28, 1., side);
    vec3 s = vec3(.0024,.0050,.0105) * (.6 + 2.6 * snow * shade) + light * shade * (.012 + .21 * snow) * (k < .5 ? .62 : k < 1.5 ? .8 : .5);
    if (k > 1.5) s *= .45 + .3 * step(.5, n1(x * 260.) ) ; // the far wood on the shore
    c = s + (air * .060 + vec3(.0018,.0042,.0085)) * (k < .5 ? 1.3 : k < 1.5 ? .75 : .3) * exp(-max(y, 0.) * 17.);
  }
  c += (air * .10 + gives * .012) * exp(-abs(y) * 60.) * (.5 + .9 * fbm(vec2(x * 3. + time * .02 * calm, y * 18.)));
  return c;
}
void main(){
  vec2 p = uv; vec3 c; bool isLand;
  if (p.y > horizon) c = mountains(p, above(p), isLand);
  else {
    // The lake holds the sky upside down.
    float deep = (horizon - p.y) / horizon, x = (p.x - .5) * size.x / size.y;
    float far = 1. / (.06 + deep);
    vec2 w = vec2(x * far * 5., far * 9.);
    float wave = (n2(w * vec2(1., 1.4) + vec2(time * .10, time * .32) * calm) - .5) + .5 * (n2(w * vec2(2.6, 3.7) - vec2(time * .16, time * .4) * calm) - .5);
    float lift = (horizon - p.y) * (1. + .05 * deep);
    vec3 sum = vec3(0.);
    for (int i = 0; i < 6; i++) {
      float j = (float(i) + hash2(gl_FragCoord.xy + float(i) * 7.)) / 6. - .5;
      vec2 q = vec2(p.x + wave * .010 * (1. + 3. * deep), horizon + lift * 1.45 + wave * .040 * (.25 + deep) + j * .05 * (.2 + deep));
      sum += mountains(q, above(q), isLand);
    }
    c = sum / 6. * mix(vec3(.80,.86,.90), vec3(.40,.47,.55), deep) + vec3(.0006,.0014,.0026);
    c += gives * .010 * smoothstep(.62, .9, n2(w * vec2(.7, 2.4) + time * .05 * calm)) * (1. - deep);
  }
  // The snow in front, blue in its hollows.
  float x = (p.x - .5) * size.x / size.y;
  float bank = shore * (.62 + .26 * n1(x * 1.7 + 4.2) + .12 * n1(x * 5.1 + 1.) + .28 * smoothstep(.15 * ratio, .75 * ratio, abs(x + .02)));
  float in_ = bank - p.y;
  if (in_ > 0.) {
    float e = .006, far = 1. / (.35 + in_ / shore), h0 = n2(vec2(x * 3.1, p.y * 13. * far)) + .22 * n2(vec2(x * 11., p.y * 40.)), h1 = n2(vec2((x + e) * 3.1, p.y * 13. * far)) + .22 * n2(vec2((x + e) * 11., p.y * 40.)), h2 = n2(vec2(x * 3.1, (p.y + e) * 13. * far)) + .22 * n2(vec2(x * 11., (p.y + e) * 40.));
    vec2 n = vec2(h0 - h1, h0 - h2) / e * .06;
    vec3 light = mix(givesLeft, givesRight, clamp(.5 - n.x * 1.6 + x / ratio * .5, 0., 1.));
    float lit = clamp(.62 + n.y * .8 + n.x * .5, .18, 1.5);
    vec3 s = vec3(.0032,.0068,.0135) + light * .30 * lit;
    s += light * step(.9965, hash2(floor(gl_FragCoord.xy / 1.5))) * 1.1 * (.5 + .5 * sin(time * 2. * calm + hash2(floor(gl_FragCoord.xy / 1.5) + 3.) * 50.));
    s += light * exp(-in_ * 130.) * .30;
    s *= mix(1.15, .40, smoothstep(0., shore, in_));
    vec2 hut_ = (p - hut) * vec2(size.x / size.y, 1.); s += vec3(1., .42, .12) * .16 * exp(-dot(hut_ * vec2(1., 2.1), hut_ * vec2(1., 2.1)) * 260.) * (.5 + lit);
    c = mix(c, s, smoothstep(0., 2.5 / size.y, in_));
  }
  // Trees, a hut and somebody who sings: black, with snow on their shoulders and one warm window.
  vec4 thing = texture(shapes, vec2(p.x, 1. - p.y));
  vec3 side = mix(givesLeft, givesRight, p.x);
  vec3 dress = vec3(.0012,.0022,.0042) + side * .012 + thing.r * (vec3(.003,.006,.012) + side * .26);
  dress += thing.g * vec3(3.2, 1.35, .38);
  c = mix(c, dress / 1., thing.a);
  c *= 1.55 * (1. - dark);
  // Bright light keeps its colour nearly to the end and only then turns white.
  float peak = max(c.r, max(c.g, c.b)), kept = 1. - exp(-peak * 1.25); c = mix(c / max(peak, 1e-4) * kept, vec3(kept), smoothstep(.9, 4.5, peak) * .45);
  c = pow(max(c, 0.), vec3(1. / 2.2)); c = mix(c, c * c * (3. - 2. * c), .5);
  vec2 d = uv - .5; c *= 1. - dot(d, d) * .55;
  c += (hash2(gl_FragCoord.xy + fract(time) * 71.) - .5) * .018;
  colour = vec4(c, 1.);
}`,
);

const hutAt = { x: 0, y: 0 };
/** Paints trees, hut and singer once per size: red is snow, green is the light of a window. */
function paintShapes(w, h, dpr) {
  const sheet = new OffscreenCanvas(Math.round(w * dpr), Math.round(h * dpr));
  const c = sheet.getContext("2d");
  c.scale(dpr, dpr);
  let seed = 5;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const tree = (x, foot, tall) => {
    const rows = Math.round(9 + tall / 26);
    c.fillStyle = "#000";
    c.fillRect(x - tall * 0.012, foot - tall * 0.2, tall * 0.024, tall * 0.22);
    for (let i = 0; i < rows; i++) {
      const k = i / rows;
      const y = foot - tall * 0.09 - tall * 0.9 * (1 - k) ** 1.02 + tall * 0.03;
      const wide = tall * (0.018 + 0.20 * k ** 0.86) * (0.84 + random() * 0.3);
      const drop = tall * (0.05 + 0.075 * k);
      for (const side of [-1, 1]) {
        const reach = wide * (0.84 + random() * 0.32);
        c.fillStyle = "#000";
        c.beginPath();
        c.moveTo(x, y - drop * 0.95);
        c.quadraticCurveTo(x + side * reach * 0.42, y - drop * 0.1, x + side * reach, y + drop * 0.62);
        c.quadraticCurveTo(x + side * reach * 0.62, y + drop * 0.52, x + side * reach * 0.48, y + drop * 0.86);
        c.quadraticCurveTo(x + side * reach * 0.26, y + drop * 0.5, x, y + drop * 0.8);
        c.fill();
        // Snow lies on the upper side of each branch.
        c.fillStyle = `rgba(255,0,0,${0.5 + random() * 0.45})`;
        c.beginPath();
        c.moveTo(x + side * reach * 0.05, y - drop * 0.66);
        c.quadraticCurveTo(x + side * reach * 0.42, y - drop * 0.16, x + side * reach * 0.97, y + drop * 0.58);
        c.quadraticCurveTo(x + side * reach * 0.5, y + drop * (0.12 + random() * 0.14), x + side * reach * 0.12, y - drop * 0.2);
        c.fill();
      }
    }
  };
  const isTall = w / h < 0.9;
  const ground = (x) => h - (isTall ? 0.118 : 0.092) * h - Math.abs(x / w - 0.5) * h * 0.05;
  const list = isTall ? [[-0.03, 0.30], [0.085, 0.215], [0.17, 0.12], [0.90, 0.17], [1.02, 0.27]] : [[0.015, 0.46], [0.085, 0.31], [0.135, 0.39], [0.185, 0.19], [0.225, 0.13], [0.80, 0.15], [0.90, 0.27], [0.955, 0.42], [1.01, 0.34]];
  for (const [x, tall] of list) tree(x * w, ground(x * w) + h * 0.02, tall * h);

  // The hut
  const s = Math.min(h * 0.075, w * 0.13);
  const [hx, hy] = [isTall ? w * 0.755 : w * 0.725, ground(isTall ? w * 0.755 : w * 0.725) + h * 0.004];
  c.fillStyle = "#000";
  c.fillRect(hx - s * 0.62, hy - s * 0.62, s * 1.24, s * 0.7);
  c.beginPath();
  c.moveTo(hx - s * 0.86, hy - s * 0.55);
  c.lineTo(hx, hy - s * 1.22);
  c.lineTo(hx + s * 0.86, hy - s * 0.55);
  c.fill();
  c.fillRect(hx + s * 0.3, hy - s * 1.36, s * 0.17, s * 0.5);
  c.fillStyle = "rgba(255,0,0,.95)";
  c.beginPath();
  c.moveTo(hx - s * 0.93, hy - s * 0.53);
  c.quadraticCurveTo(hx - s * 0.42, hy - s * 1.02, hx, hy - s * 1.33);
  c.quadraticCurveTo(hx + s * 0.42, hy - s * 1.02, hx + s * 0.93, hy - s * 0.53);
  c.lineTo(hx + s * 0.84, hy - s * 0.52);
  c.lineTo(hx, hy - s * 1.16);
  c.lineTo(hx - s * 0.84, hy - s * 0.52);
  c.fill();
  Object.assign(hutAt, { x: (hx - s * 0.12) / w, y: 1 - (hy + s * 0.12) / h });
  c.fillStyle = "rgb(0,205,0)";
  for (const [a, b] of [[-0.3, -0.48], [-0.1, -0.48], [-0.3, -0.29], [-0.1, -0.29]]) c.fillRect(hx + a * s, hy + b * s, s * 0.17, s * 0.16);

  // Somebody stands on the shore with the head laid back.
  const m = Math.min(h * 0.095, w * 0.17);
  const x = w * (isTall ? 0.36 : 0.375);
  const y = ground(x) + h * 0.012;
  const draw = (colour, points, shut = true) => {
    c.beginPath();
    c.moveTo(x + points[0][0] * m, y - points[0][1] * m);
    for (const [ax, ay, bx, by] of points.slice(1)) bx === undefined ? c.lineTo(x + ax * m, y - ay * m) : c.quadraticCurveTo(x + ax * m, y - ay * m, x + bx * m, y - by * m);
    c[shut ? "fillStyle" : "strokeStyle"] = colour;
    shut ? c.fill() : c.stroke();
  };
  // Legs, a coat that is wider below, arms, a scarf in the wind, and a hood that looks up.
  draw("#000", [[-0.12, 0.3], [-0.115, 0], [-0.015, 0], [-0.005, 0.3]]);
  draw("#000", [[0.0, 0.3], [0.02, 0], [0.125, 0], [0.12, 0.3]]);
  draw("#000", [[-0.2, 0.2], [-0.17, 0.5, -0.135, 0.7], [-0.05, 0.79, 0.02, 0.78], [0.1, 0.77, 0.135, 0.69], [0.17, 0.48, 0.195, 0.2], [0, 0.155, -0.2, 0.2]]);
  draw("#000", [[-0.1, 0.72], [-0.235, 0.62, -0.225, 0.37], [-0.165, 0.36], [-0.14, 0.52, -0.07, 0.6]]);
  draw("#000", [[0.1, 0.72], [0.235, 0.62, 0.225, 0.37], [0.165, 0.36], [0.14, 0.52, 0.07, 0.6]]);
  draw("#000", [[0.08, 0.74], [0.2, 0.75, 0.3, 0.68], [0.36, 0.64, 0.44, 0.67], [0.36, 0.59, 0.29, 0.61], [0.18, 0.66, 0.08, 0.66]]);
  c.beginPath();
  c.ellipse(x - m * 0.012, y - m * 0.875, m * 0.108, m * 0.122, -0.3, 0, 7);
  c.fill();
  draw("#000", [[0.06, 0.95], [0.16, 0.9, 0.12, 0.76], [0.02, 0.76]]);
  c.lineWidth = Math.max(1, m * 0.028);
  c.lineCap = "round";
  c.strokeStyle = "rgba(255,0,0,.85)";
  c.beginPath();
  c.ellipse(x - m * 0.012, y - m * 0.875, m * 0.108, m * 0.122, -0.3, Math.PI * 1.05, Math.PI * 1.9);
  c.stroke();
  draw("rgba(255,0,0,.6)", [[-0.205, 0.5], [-0.19, 0.66, -0.1, 0.735]], false);
  draw("rgba(255,0,0,.6)", [[0.205, 0.5], [0.19, 0.66, 0.1, 0.735]], false);
  return sheet;
}

// ---------------------------------------------------------------- the pipe

const texture = (filter = gl.LINEAR) => {
  const made = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, made);
  for (const [name, value] of [[gl.TEXTURE_MIN_FILTER, filter], [gl.TEXTURE_MAG_FILTER, filter], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, name, value);
  return made;
};
const target = () => ({ picture: texture(), frame: gl.createFramebuffer(), w: 1, h: 1 });
const [skyView, small, smallB, tiny, tinyB, light] = Array.from({ length: 6 }, target);
const size = (one, w, h) => {
  [one.w, one.h] = [Math.max(1, Math.round(w)), Math.max(1, Math.round(h))];
  gl.bindTexture(gl.TEXTURE_2D, one.picture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, one.w, one.h, 0, gl.RGBA, gl.HALF_FLOAT, null);
  gl.bindFramebuffer(gl.FRAMEBUFFER, one.frame);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, one.picture, 0);
};
const songs = texture();
export const cloth = new Float32Array(POINTS * RIBBONS * 4); // azimuth, height, loudness, length
const shapes = texture();
const empty = gl.createVertexArray();
gl.bindVertexArray(empty);

export const view = { w: 1, h: 1, fov: 1, wide: 1, horizon: 0.27, matrix: new Float32Array(16) };
let ratio = Math.min(devicePixelRatio || 1, 2);
export function fit() {
  [view.w, view.h] = [innerWidth, innerHeight];
  canvas.width = Math.round(view.w * ratio);
  canvas.height = Math.round(view.h * ratio);
  const isTall = view.w / view.h < 0.9;
  view.horizon = isTall ? 0.265 : 0.285;
  view.fov = isTall ? 1.12 : 0.98;
  view.wide = Math.atan(Math.tan(view.fov / 2) * (view.w / view.h));
  size(skyView, canvas.width, canvas.height);
  for (const one of [small, smallB]) size(one, canvas.width / 4, canvas.height / 4);
  for (const one of [tiny, tinyB]) size(one, canvas.width / 24, canvas.height / 24);
  size(light, 3, 1);
  gl.bindTexture(gl.TEXTURE_2D, shapes);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paintShapes(view.w, view.h, Math.min(ratio, 2)));
}

let isHeld = false;
/** For the preview: every pixel, however long it takes. */
export function sharpen() {
  isHeld = true;
  ratio = 2;
}

let spent = 0;
let counted = 0;
export function measure(dt) {
  if (isHeld) return;
  spent += dt;
  if (++counted < 45) return;
  if (spent / counted > 0.03 && ratio > 0.6) {
    ratio = Math.max(0.6, ratio * 0.78);
    fit();
  }
  spent = counted = 0;
}

/** The camera stands on the ground and looks up; the horizon lies where the land wants it. */
const rise = () => Math.tan(view.fov / 2) * (1 - 2 * view.horizon);
function aim() {
  const f = 1 / Math.tan(view.fov / 2);
  const [near, far] = [1, 1000];
  // A shifted lens instead of a tilted head keeps the horizon straight and the rays upright.
  view.matrix.set([f / (view.w / view.h), 0, 0, 0, 0, f, 0, 0, 0, -(1 - 2 * view.horizon) * -1, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]);
}
/** From a place on the screen to a place in the sky, and back. */
export const toSky = (x, y) => {
  const t = Math.tan(view.fov / 2);
  const across = ((x / view.w) * 2 - 1) * t * (view.w / view.h);
  const up = (1 - (y / view.h) * 2) * t + rise();
  return { a: Math.atan(across), e: Math.atan(up * Math.cos(Math.atan(across))) };
};

const draw = (to, one, values, blend) => {
  gl.bindFramebuffer(gl.FRAMEBUFFER, to?.frame ?? null);
  gl.viewport(0, 0, to?.w ?? canvas.width, to?.h ?? canvas.height);
  if (blend) gl.enable(gl.BLEND), gl.blendFunc(gl.ONE, gl.ONE);
  else gl.disable(gl.BLEND);
  one.use(values);
};
const list = (values) => Object.assign(Float32Array.from(values), { isList: true });
const felt = new Float32Array(12);
export const gives = [0, 0, 0];
let calmed;

/** `ribbons` say how bright and alive each is, and where along it somebody sings. */
export function paint(time, { ribbons, bloom, dark }) {
  const calm = isCalm ? 0.4 : 1;
  aim();
  gl.bindTexture(gl.TEXTURE_2D, songs);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, POINTS, RIBBONS, 0, gl.RGBA, gl.FLOAT, cloth);
  draw(skyView, stars, { size: [canvas.width, canvas.height], time, calm, zoom: 1 });
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  draw(skyView, curtain, { song: songs, view: view.matrix, time, calm, bloom, "bright[0]": list(ribbons.map((r) => r.bright)), "alive[0]": list(ribbons.map((r) => r.alive)), "sung[0]": list(ribbons.map((r) => r.sung)), "voice[0]": list(ribbons.map((r) => r.voice)), headWide: 0.9 }, true);
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 1282, SHELLS * RIBBONS);

  const blur = (from, a, b, w) => {
    draw(a, soften, { picture: from.picture, step_: [w / a.w, 0] });
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    draw(b, soften, { picture: a.picture, step_: [0, w / a.h] });
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  blur(skyView, small, smallB, 1.4);
  blur(smallB, tiny, tinyB, 1.6);
  // What the sky gives to the snow, left, everywhere and right, measured on three pixels.
  draw(light, soften, { picture: tinyB.picture, step_: [0.02, 0.09] });
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (!calmed) calmed = { buffer: gl.createBuffer(), sync: undefined };
  if (!calmed.sync) {
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, calmed.buffer);
    gl.bufferData(gl.PIXEL_PACK_BUFFER, 48, gl.STREAM_READ);
    gl.readPixels(0, 0, 3, 1, gl.RGBA, gl.FLOAT, 0);
    calmed.sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
  } else if (gl.clientWaitSync(calmed.sync, 0, 0) !== gl.TIMEOUT_EXPIRED) {
    const read = new Float32Array(12);
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, calmed.buffer);
    gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, read);
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    gl.deleteSync(calmed.sync);
    calmed.sync = undefined;
    for (let i = 0; i < 12; i++) felt[i] += (read[i] - felt[i]) * 0.16;
  }
  const part = (i) => [felt[i * 4], felt[i * 4 + 1], felt[i * 4 + 2]].map((v) => v * 1.5);
  const all = part(0).map((v, i) => (v + part(1)[i] + part(2)[i]) / 3);
  gives.splice(0, 3, ...all);
  draw(null, land, { sky: skyView.picture, glow: smallB.picture, wide: tinyB.picture, shapes, size: [canvas.width, canvas.height], time, calm, horizon: view.horizon, shore: view.w / view.h < 0.9 ? 0.165 : 0.15, energy: bloom, dark, ratio: view.w / view.h, gives: all, hut: [hutAt.x, hutAt.y], givesLeft: part(0), givesRight: part(2) });
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
canvas.addEventListener("webglcontextlost", (event) => event.preventDefault());
canvas.addEventListener("webglcontextrestored", () => location.reload());
