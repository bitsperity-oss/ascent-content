// Tens of thousands of starlings. Each one lives on the graphics card and knows only what its neighbours do:
// all birds are added up in a coarse grid of air, and every bird reads the cells around itself.
import { EVENING, gl, MARSH, program, view } from "./sky.js";

const CELL = 3; // metres
const [NX, NY, NZ] = [64, 32, 64];
const [ACROSS, DOWN] = [8, 4]; // the 32 layers lie side by side in one picture
export const MOST = 42000;

const GRID = `
const float CELL = ${CELL}.; const vec3 N = vec3(${NX}., ${NY}., ${NZ}.); const vec2 TILES = vec2(${ACROSS}., ${DOWN}.);
uniform vec3 corner;
vec2 tile(float layer) { return vec2(mod(layer, TILES.x), floor(layer / TILES.x)); }
`;

const COUNT = program(
  `${GRID}
layout(location = 0) in vec4 place; layout(location = 1) in vec4 going; out vec4 flow; out vec4 fear;
void main() {
  vec3 c = floor((place.xyz - corner) / CELL);
  bool isOut = any(lessThan(c, vec3(0.))) || any(greaterThanEqual(c, N)) || place.w < -.5;
  vec2 p = (tile(c.y) * N.xz + c.xz + .5) / (TILES * N.xz);
  gl_Position = isOut ? vec4(9.) : vec4(p * 2. - 1., 0., 1.); gl_PointSize = 1.;
  flow = vec4(going.xyz, 1.); fear = vec4(max(0., place.w - .62), 0., 0., 1.);
}`,
  `in vec4 flow; in vec4 fear; layout(location = 0) out vec4 a; layout(location = 1) out vec4 b; void main() { a = flow; b = fear; }`,
);

const STEP = program(
  `${GRID}
layout(location = 0) in vec4 place; layout(location = 1) in vec4 going;
out vec4 toPlace; out vec4 toGoing;
uniform sampler2D flowing, fearing;
uniform float broad, haste, dt, time, fright, giant, beat, pour, rise; uniform vec3 anchor, hunter, rush, big, bigAhead, roost; uniform int many;
float rand(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
vec3 ball(float n) {
  float a = rand(n) * 6.2832, z = rand(n + 7.1) * 2. - 1., r = pow(rand(n + 3.7), .4);
  return vec3(cos(a) * sqrt(1. - z * z), z, sin(a) * sqrt(1. - z * z)) * r;
}
vec4 cells(sampler2D map, vec3 p) {
  vec3 c = clamp((p - corner) / CELL, vec3(.5), N - .5);
  float layer = clamp(c.y - .5, 0., N.y - 1.001), i = floor(layer);
  vec2 size = TILES * N.xz;
  return mix(textureLod(map, (tile(i) * N.xz + c.xz) / size, 0.), textureLod(map, (tile(min(i + 1., N.y - 1.)) * N.xz + c.xz) / size, 0.), layer - i);
}
/** The flock hangs along a line that never stops writhing. */
vec3 line(float s, float t) {
  float turn = t * .13 + sin(t * .07) * 1.4, a = (s - .5) * 2.;
  vec3 p = vec3(a * 36. * broad, 10. * sin(a * 2.6 + t * .47) + 6. * sin(a * 5. - t * .61), 13. * sin(a * 2.2 - t * .39));
  p.y += a * 9. * sin(t * .23);
  return vec3(p.x * cos(turn) - p.z * sin(turn), p.y, p.x * sin(turn) + p.z * cos(turn));
}
/** One great bird out of all of them. */
vec3 shape(float n, float who) {
  vec3 side = normalize(cross(bigAhead, vec3(0, 1, 0))), top = cross(side, bigAhead);
  vec3 b = ball(n); vec3 p;
  if (who < .20) p = vec3(b.x * 7.4, b.y * 6., b.z * 20.);
  else if (who < .245) p = vec3(b.x * 4.2, b.y * 4. + 1.5, b.z * 4.6 - 20.);
  else if (who < .255) p = vec3(b.x * 1.0, b.y * 1.2 - (1. - rand(n + 4.)) * 1.2, -25. - rand(n + 2.) * 3.);
  else if (who < .33) { float l = rand(n + 5.), w = rand(n + 6.) * 2. - 1.; p = vec3(w * (3.5 + l * 11.), b.y * 1.2, 15. + l * 20. * (1. - .18 * w * w)); }
  else {
    float u = pow(rand(n + 5.), 1.12), v = rand(n + 6.), s = rand(n + 8.) < .5 ? -1. : 1.;
    float wrist = .42;
    float span = u * 74.;
    float front = u < wrist ? -9. - u / wrist * 9. : -18. + pow((u - wrist) / (1. - wrist), 1.5) * 36.;
    float deep = u < wrist ? 35. - u * 10. : mix(31., 5., pow((u - wrist) / (1. - wrist), .85));
    // Long feathers at the end of the wing.
    float tip = smoothstep(.62, .95, u); float finger = abs(fract(u * 19.) - .5) * 2.;
    float along = v * deep * mix(1., .42 + .75 * finger, tip * .8);
    float lift = sin(beat - u * 1.1);
    p = vec3(s * (2. + span * (1. - .10 * abs(lift))), 0., front + along);
    p.y = 3. + span * (.10 + .52 * lift) * (.35 + .65 * u) + b.y * 1.3;
  }
  p *= mix(.42, 1., step(.99, broad));
  return big + side * p.x + top * p.y - bigAhead * p.z;
}
void main() {
  vec3 p = place.xyz, v = going.xyz; float fear = place.w, own = going.w, n = own * 977. + 1.;
  float who = rand(n + 11.);
  // Asleep in the reeds, until the next evening.
  if (fear < -.5) {
    if (rise > rand(n + 21.)) { fear = 0.; v = vec3(rand(n) - .5, 1.6, rand(n + 1.) - .5) * 9.; }
    toPlace = vec4(p, fear); toGoing = vec4(v, own); gl_Position = vec4(9.); return;
  }
  vec4 near_ = cells(flowing, p); vec4 scare = cells(fearing, p);
  float count = max(near_.a, .001); vec3 with_ = near_.xyz / count;
  vec3 e = vec3(CELL, 0., 0.);
  vec3 crowd = vec3(cells(flowing, p + e.xyy).a - cells(flowing, p - e.xyy).a, cells(flowing, p + e.yxy).a - cells(flowing, p - e.yxy).a, cells(flowing, p + e.yyx).a - cells(flowing, p - e.yyx).a);
  float share = float(many) / 30000.;

  float s = rand(n + 13.);
  float drift = abs(fract(s + time * .006 * (.4 + rand(n + 17.))) * 2. - 1.); // to and fro along the line
  float swell = .55 + .45 * sin(drift * 8. - time * .43);
  vec3 off = ball(n) * vec3(1., .74, 1.) * (2.6 + 10.5 * pow(sin(drift * 3.1416), .7) * swell);
  float spin = time * (.25 + .3 * rand(n + 19.));
  off.xz = mat2(cos(spin), sin(spin), -sin(spin), cos(spin)) * off.xz;
  vec3 goal = anchor + line(drift, time) + off;
  float pull = .52, most = 19., least = 8., follow = 1.7;
  most = mix(most, 62., haste); pull = mix(pull, 1.5, haste);
  float isBig = smoothstep(rand(n + 23.) * .5, .5 + rand(n + 23.) * .5, giant);
  goal = mix(goal, shape(n, who), isBig);
  pull = mix(pull, 5.5, isBig); most = mix(most, 74., isBig); least = mix(least, 0., isBig); follow = mix(follow, .0, isBig);

  float leaves = smoothstep(0., .05, pour - rand(n + 29.) * .86);
  if (leaves > 0.) {
    // Down in a turning rope, into one bed of reeds.
    float down = clamp(p.y / 60., 0., 1.); vec2 from = p.xz - roost.xz; float r = length(from) + .01;
    vec2 round_ = vec2(-from.y, from.x) / r;
    float wide = 2. + 30. * down * down;
    vec2 to = roost.xz + (from / r * .85 + round_ * .62) * wide * (.35 + .8 * rand(n + 31.));
    vec3 funnel = vec3(to.x, p.y - 12. - 9. * (1. - down), to.y);
    goal = mix(goal, funnel, leaves); pull = mix(pull, 1.9, leaves); most = mix(most, mix(25., 50., smoothstep(45., 110., r)), leaves); follow = mix(follow, .5, leaves);
  }

  vec3 to = goal - p; float away = length(to);
  vec3 push = to / max(away, .001) * min(away, 30.) * pull;
  push += (with_ - v) * follow * step(1.5, count);
  push -= crowd * mix(.62, .10, isBig) / share * smoothstep(1., 7., count / share);
  vec3 q = p * .06 + time * .16;
  push += vec3(sin(q.y * 2.1 + q.z), sin(q.z * 1.7 + q.x) * .6, sin(q.x * 1.9 + q.y)) * 5. * (1. - isBig);
  push += (vec3(rand(n + floor(time * 3.)), rand(n + 40. + floor(time * 3.)), rand(n + 80. + floor(time * 3.))) - .5) * 9. * (1. - isBig * .7);
  // The great bird holds itself in the air. Damping keeps its shape.
  push -= v * isBig * 2.9;

  // The falcon. They fly out of its way, to the side.
  vec3 from = p - hunter; float speed = length(rush); vec3 way = rush / max(speed, .01);
  float ahead = clamp(dot(from, way), 0., speed * .5); vec3 side = from - way * ahead; float gap = length(side);
  float scared = smoothstep(fright, fright * .25, gap) * step(-.35, dot(from, way) / fright);
  push += side / max(gap, .05) * scared * (120. + speed * 5.);
  most += scared * 16.;

  // Fear runs from neighbour to neighbour, faster than any of them flies. Whoever had it is deaf to it for a moment.
  fear = max(0., fear - dt * .75);
  if (fear < .06 && (scare.r / max(scare.a, .5) > .035 && scare.a > .8 || scared > .45)) fear = 1.;

  push.y += smoothstep(9., 2., p.y) * 46. * (1. - leaves);
  v += clamp(push, -190., 190.) * dt;
  float quick = length(v); v *= clamp(quick, least, most) / max(quick, .001);
  if (isBig < .5 && leaves < .5) v.y *= 1. - dt * .7;
  p += v * dt;
  if (leaves > .5 && p.y < 2.2) { fear = -1.; p.y = 1.5; }
  toPlace = vec4(p, fear); toGoing = vec4(v, own); gl_Position = vec4(9.);
}`,
  `out vec4 c; void main() { c = vec4(0.); }`,
  ["toPlace", "toGoing"],
);

const BIRD = `
const vec3 MESH[18] = vec3[18](
  vec3(0,0,-.36), vec3(-.065,0,-.04), vec3(.065,0,-.04), vec3(-.065,0,-.04), vec3(.075,0,.34), vec3(.065,0,-.04),
  vec3(.03,0,-.15), vec3(.25,0,-.19), vec3(.03,0,.05), vec3(.25,0,-.19), vec3(.56,0,.07), vec3(.03,0,.05),
  vec3(-.03,0,-.15), vec3(-.03,0,.05), vec3(-.25,0,-.19), vec3(-.25,0,-.19), vec3(-.03,0,.05), vec3(-.56,0,.07));
layout(location = 0) in vec4 place; layout(location = 1) in vec4 going;
uniform mat4 see; uniform vec3 eye; uniform float time, mirror, pixel, chaos;
out vec3 at_; out vec4 look_; out float thin;
float rand(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
void main() {
  float n = going.w * 977. + 1.;
  vec3 c = place.xyz, v = going.xyz; c.y *= mirror; v.y *= mirror;
  vec3 ahead = normalize(v + vec3(1e-4)), side = normalize(cross(ahead, vec3(0,1,0)) + 1e-5);
  float bank = max(place.w, 0.); bank = sin(min(1., bank * 1.25) * 3.1416) * 1.25 * (rand(n) < .5 ? -1. : 1.) + (rand(n + 2.) - .5) * .7;
  vec3 top = cross(side, ahead); vec3 s = side * cos(bank) + top * sin(bank), t = top * cos(bank) - side * sin(bank);
  vec3 m = MESH[gl_VertexID];
  float gust = step(.30, rand(n + 5. + floor(time * .8 + rand(n) * 9.)));
  float flap = sin(time * (62. + 9. * rand(n + 3.)) * .5 + rand(n) * 40.) * mix(.18, .95, gust);
  m.y += abs(m.x) * flap; m.x *= 1. - .22 * abs(flap);
  float far = distance(c, eye), size = .70, small = max(1., far * pixel * 2.7 / size);
  thin = 1. / pow(small, .85) * smoothstep(3., 9., far);
  vec3 p = c + (s * m.x + t * m.y - ahead * m.z) * size * small;
  at_ = p; look_ = vec4(t, max(place.w, 0.)); look_.w = max(place.w, 0.) + (rand(n + 51.) < chaos ? 4. : 0.);
  gl_Position = place.w < -.5 ? vec4(9.) : see * vec4(p, 1.);
}
`;
const DRAW = program(BIRD, `${EVENING}${MARSH}
in vec3 at_; in vec4 look_; in float thin; out vec4 color; uniform vec3 eye; uniform float mirror;
void main() {
  vec3 d = at_ - eye; float far = length(d); d /= far;
  vec3 air = evening(normalize(vec3(d.x, abs(d.y) + .02, d.z)));
  float isGlint = step(3.5, look_.w); float fear = look_.w - isGlint * 4.;
  vec3 n = normalize(look_.xyz); float facing = abs(dot(n, normalize(sun + -d)));
  vec3 ink = vec3(.075,.050,.085) * (1. - night * .7);
  ink += vec3(.95,.52,.22) * pow(facing, 7.) * .30 * (1. - night) * clamp(1.4 - dot(d, sun), 0., 1.);
  ink = mix(ink, vec3(1.35,.80,.30), isGlint * (.35 + .65 * pow(facing, 2.)) * (1. - night));
  float veil = 1. - exp(-far * .0022);
  float solid = thin * (1. + .5 * min(fear, 1.));
  if (mirror < 0.) {
    vec3 hit = eye + d * (eye.y / max(-d.y, .001));
    solid *= water(hit.xz) * .55;
    ink = mix(ink, air, .25);
  }
  if (solid < .02) discard;
  color = vec4(mix(ink, air, veil), min(1., solid));
}`);

// The one that was picked: a white one.
const SPARK = program(
  `layout(location = 0) in vec4 place; uniform mat4 see; uniform float glow, pixels;
void main() { gl_Position = place.w < -.5 ? vec4(9.) : see * vec4(place.xyz, 1.); gl_PointSize = pixels * (1. + 1.2 / max(1., gl_Position.w * .03)); }`,
  `uniform float glow; out vec4 color;
void main() { vec2 p = gl_PointCoord * 2. - 1.; float r = length(p);
  float star = exp(-r * r * 60.) * 1.6 + exp(-r * 6.5) * .55 + exp(-abs(p.x) * 34.) * exp(-abs(p.y) * 6.) * .4 + exp(-abs(p.y) * 34.) * exp(-abs(p.x) * 6.) * .4;
  star *= glow * smoothstep(1., .6, r); color = vec4(vec3(1.,.96,.88) * min(star, 1.), min(star, 1.)); }`,
);

const buffers = [0, 1].map(() => gl.createBuffer());
const arrays = buffers.map(() => gl.createVertexArray());
const feeds = buffers.map(() => gl.createTransformFeedback());
const drawn = buffers.map(() => gl.createVertexArray());
let now = 0;
export let many = 0;
export function fewer() {
  many = Math.max(6000, Math.round(many * 0.75));
}

const maps = [0, 1].map(() => {
  const map = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, map);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, NX * ACROSS, NZ * DOWN);
  for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
  for (const kind of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, kind, gl.LINEAR);
  return map;
});
// Phones can add up in half floats, and that is all that is needed here.
if (!gl.getExtension("EXT_color_buffer_float")) gl.getExtension("EXT_color_buffer_half_float");
const frame = gl.createFramebuffer();
gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
maps.forEach((map, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, map, 0));
gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
gl.bindFramebuffer(gl.FRAMEBUFFER, null);

export function hatch(count, [x, y, z]) {
  many = Math.min(MOST, count);
  const all = new Float32Array(MOST * 8);
  for (let i = 0; i < MOST; i++) {
    const a = Math.random() * 6.283;
    const r = Math.sqrt(Math.random()) * 30;
    all.set([x + Math.cos(a) * r, y + (Math.random() - 0.5) * 18, z + Math.sin(a) * r, 0, Math.random() * 9 - 4.5, Math.random() * 2, Math.random() * 9 - 4.5, (i + 0.5) / MOST], i * 8);
  }
  buffers.forEach((buffer, i) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, all, gl.DYNAMIC_COPY);
    for (const [array, each] of [[arrays[i], 0], [drawn[i], 1]]) {
      gl.bindVertexArray(array);
      for (const [slot, offset] of [[0, 0], [1, 16]]) {
        gl.enableVertexAttribArray(slot);
        gl.vertexAttribPointer(slot, 4, gl.FLOAT, false, 32, offset);
        gl.vertexAttribDivisor(slot, each);
      }
    }
    gl.bindVertexArray(null);
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, feeds[i]);
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, buffer);
  });
  gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
  gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, null);
  gl.bindBuffer(gl.ARRAY_BUFFER, null);
}

const set = ({ at }, values) => {
  for (const [name, value] of Object.entries(values)) {
    if (at[name] === undefined) continue;
    if (value.length === 16) gl.uniformMatrix4fv(at[name], false, value);
    else if (value.length === 3) gl.uniform3fv(at[name], value);
    else gl.uniform1f(at[name], value);
  }
};

export function fly(dt, state) {
  const corner = [state.middle[0] - (NX * CELL) / 2, state.middle[1] - (NY * CELL) / 2, state.middle[2] - (NZ * CELL) / 2];
  gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
  gl.viewport(0, 0, NX * ACROSS, NZ * DOWN);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.useProgram(COUNT.made);
  set(COUNT, { corner });
  gl.bindVertexArray(arrays[now]);
  gl.drawArrays(gl.POINTS, 0, many);
  gl.disable(gl.BLEND);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  gl.useProgram(STEP.made);
  set(STEP, { corner, dt, ...state });
  gl.uniform1i(STEP.at.many, many);
  maps.forEach((map, i) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, map);
  });
  gl.uniform1i(STEP.at.flowing, 0);
  gl.uniform1i(STEP.at.fearing, 1);
  gl.enable(gl.RASTERIZER_DISCARD);
  gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, feeds[1 - now]);
  gl.beginTransformFeedback(gl.POINTS);
  gl.drawArrays(gl.POINTS, 0, many);
  gl.endTransformFeedback();
  gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
  gl.disable(gl.RASTERIZER_DISCARD);
  gl.bindVertexArray(null);
  now = 1 - now;
}

export function paintFlock({ sun, night, time, chaos, glow }) {
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE);
  gl.bindVertexArray(drawn[now]);
  gl.useProgram(DRAW.made);
  const pixel = (2 * view.lens[1]) / view.h;
  gl.uniform1i(DRAW.at.marsh, 2);
  set(DRAW, { see: view.see, eye: view.eye, sun, night, time, chaos, pixel, mirror: -1 });
  gl.drawArraysInstanced(gl.TRIANGLES, 0, 18, Math.round(many / 2));
  gl.enable(gl.DEPTH_TEST);
  set(DRAW, { mirror: 1 });
  gl.drawArraysInstanced(gl.TRIANGLES, 0, 18, many);
  if (glow > 0.01) {
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST);
    gl.depthMask(false);
    gl.useProgram(SPARK.made);
    set(SPARK, { see: view.see, glow, pixels: (gl.drawingBufferHeight / view.h) * 54 });
    gl.bindVertexArray(arrays[now]);
    gl.drawArrays(gl.POINTS, 0, 1);
    gl.depthMask(true);
    gl.enable(gl.DEPTH_TEST);
  }
  gl.bindVertexArray(null);
  gl.disable(gl.BLEND);
}

/** Where the picked one is right now. Asked seldom, because the card has to stop for it. */
const answer = new Float32Array(3);
export function picked() {
  gl.bindBuffer(gl.COPY_READ_BUFFER, buffers[now]);
  gl.getBufferSubData(gl.COPY_READ_BUFFER, 0, answer);
  gl.bindBuffer(gl.COPY_READ_BUFFER, null);
  return [...answer];
}
