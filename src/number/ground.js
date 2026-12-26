// The sand from a hand's breadth to a whole planet: one ball, cut by every ray, so that one can fall away from it without a seam.
// Dunes, ripples and grains lie on it at every size, each fades out where it gets too small to be seen.
import * as THREE from "three";
import { GLSL, VERTEX, camera, tile, world } from "./stage.js";

export const RADIUS = 6.371e6;
/** The ground lies under the hand by so many metres. */
export const LOW = 0.3;

/** The map of the Earth. Where the hand is, there lies the coast of dunes west of the Nile, with the sea to the north. */
const earth = new THREE.TextureLoader().load("earth.webp");
earth.wrapS = THREE.RepeatWrapping;
earth.generateMipmaps = false;
earth.minFilter = THREE.LinearFilter;
export const EARTH = `
uniform sampler2D earth;
vec4 land(vec3 e){ return textureLod(earth, vec2(atan(e.y, e.x) / 6.2831853 + .5, .5 + asin(clamp(e.z, -1., 1.)) / 3.14159265), 0.); }
/** Metres to the coast, inland is positive. */
float coastal(float red){ float k = red * 2. - 1.; return sign(k) * k * k * 1.2e6; }`;
export { earth };

export const ground = {
  ...world,
  eye: { value: new THREE.Vector3() }, // in metres from the ground under the hand
  back: { value: new THREE.Matrix4() },
  turned: { value: new THREE.Matrix3() },
  there: { value: 1 },
  key: { value: 1 },
  dry: { value: 0 }, // 1: the seas have become sand too
  person: { value: null }, // the shadow of the one who sits there
  alone: { value: 1 }, // whether somebody sits there
  lamps: { value: 1 },
  valleys: tile("valleys.webp"),
  earth: { value: earth },
  small: { value: 0.001 }, // how wide a pixel is, in radians
};
export const surface = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  transparent: true,
  premultipliedAlpha: true,
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneMinusSrcAlphaFactor,
  uniforms: ground,
  vertexShader: VERTEX,
  fragmentShader: `precision highp float;
varying vec2 uv_;
${GLSL}
uniform vec3 eye; uniform mat4 back; uniform mat3 turned;
uniform float there, key, dry, alone, small, lamps; uniform sampler2D person, valleys;
${EARTH}
const float R = ${RADIUS.toExponential()};
const mat3 HOME_ = mat3(vec3(-0.56614, 0.80943, 0.15593), vec3(0.74596, 0.42258, 0.51476), vec3(0.35077, 0.40774, -0.84304));
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

/** Slope and light of one kind of sand. wide: how many metres one picture covers. */
void add(sampler2D kind, vec2 p, float wide, float turn, vec2 off, float steep, float weight, inout vec2 slope, inout float light){
  if (weight < .004) return;
  mat2 m = rot(turn);
  vec2 q = m * p / wide + off;
  // Two pieces of the same picture take turns, so that the eye finds no repetition.
  vec2 far = q * .37 + .21;
  float k = smoothstep(.40, .60, n2(q * .23 + off));
  vec3 a = texture(kind, q).rgb, b = texture(kind, q * .83 + .47).rgb;
  vec3 c = mix(a, b, k);
  slope += (c.rg * 2. - 1.) * steep * weight * m;
  light *= mix(1., c.b, weight);
}
/** Long dunes: the same sand, drawn out by a wind that does not turn. */
void draw_(sampler2D kind, vec2 p, float wide, float turn, float long_, vec2 off, float steep, float weight, inout vec2 slope, inout float light){
  if (weight < .004) return;
  mat2 m = rot(turn);
  vec2 q = m * p / wide; q.y /= long_;
  vec3 a = texture(kind, q + off).rgb, b = texture(kind, q * .71 + off.yx).rgb;
  vec3 c = mix(a, b, smoothstep(.40, .60, n2(q * .31 + off)));
  slope += ((c.rg * 2. - 1.) * vec2(1., 1. / long_)) * steep * weight * m;
  light *= mix(1., c.b, weight);
}
/** Noise that stays smooth however close one looks. */
float soft(vec2 p){
  vec2 i = floor(p), f = p - i; f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y);
}
/** Noise that has the same strength at every size: rows of it, only as fine as the pixel allows. */
float fractal(vec2 p, float from, float to, float pixel){
  float sum = 0., all = 0., wide = to;
  for (int i = 0; i < 11; i++) {
    if (wide < from) break;
    float w = smoothstep(pixel * 1.5, pixel * 8., wide);
    if (w <= 0.) break;
    vec2 q = p / wide;
    sum += (soft(q * 3. + float(i) * 7.317) - soft(vec2(float(i) * 7.317))) * w * wide; // nothing at the place where the hand is
    wide *= .37;
  }
  return sum;
}
void main(){
  vec4 to = back * vec4(uv_ * 2. - 1., 1., 1.);
  vec3 d = normalize(turned * (to.xyz / to.w));
  // The ball, cut so that nothing is lost although it is a billion times as large as what we see of it.
  float b = dot(d, eye) + d.y * R;
  float c0 = dot(eye.xz, eye.xz) + eye.y * eye.y + 2. * eye.y * R;
  float cut = b * b - c0;
  float height = c0 / (R + sqrt(R * R + c0));
  if (b > 0. || cut < 0.) {
    // Past the edge: only a breath of air, lit from the side.
    float miss = b > 0. ? 1e9 : sqrt(max(dot(eye, eye) + 2. * eye.y * R + R * R - b * b, 0.)) - R;
    vec3 edge = normalize(eye + vec3(0., R, 0.) - d * b);
    float glow = b > 0. ? 0. : exp(-max(miss, 0.) / (R * .012)) * smoothstep(-.25, .6, dot(edge, sun));
    glow *= smoothstep(2e4, 3e6, height);
    // From down here the far sky keeps a trace of light where the sun is.
    float low = exp(-max(d.y, 0.) * 9.) * pow(max(dot(normalize(vec3(d.x, 0., d.z)), normalize(vec3(sun.x, 0., sun.z))), 0.), 3.) * (1. - smoothstep(1e3, 2e5, height));
    gl_FragColor = vec4(((mix(vec3(1., .80, .52) * .42, vec3(.22, .50, 1.3) * 1.15, 1. - dry)) * glow + vec3(1., .70, .40) * low * .30) * key, 0.) * there;
    return;
  }
  float far = c0 / (-b + sqrt(cut));
  vec3 p = eye + d * far;
  vec3 n = normalize(vec3(p.x, p.y + R, p.z));
  float across = length(p.xz);
  vec2 arc = across > 1e3 ? p.xz * (R * atan(across, R + p.y) / across) : p.xz;
  float graze = max(dot(n, -d), .0);
  float pixel = far * small / max(graze, .06);

  // ---- the shape of the sand, from the grain to seas of dunes
  vec2 slope = vec2(0.); float light = 1.;
  float calm = 1. - .75 * smoothstep(9., 0., abs(arc.y + 19. - arc.x * .06)) * step(arc.y, 0.); // the wet edge is smooth
    float away = length(arc);
  #define GONE(from, to) (1. - smoothstep(from, to, pixel))
  float patch_ = smoothstep(.25, .7, soft(arc * .4 + .3));
  float flat_ = smoothstep(5., 60., length(arc - vec2(1., 3.))); // it is flat where somebody sits
  add(grains, arc, .052, 0., vec2(.13, .71), 1.1, GONE(.00025, .0011) * .9, slope, light);
  add(ripples, arc + vec2(.3, 0.) * n2(arc * .07), 2.6, -.12, vec2(.4, .1), .60, GONE(.007, .055) * (.35 + .5 * patch_) * calm, slope, light);
  add(dunes, arc, 15., .34, vec2(.91, .23), .34, GONE(.05, .30) * smoothstep(3., 13., away) * .75 * calm, slope, light);
  add(dunes, arc, 62., -.10, vec2(.11, .52), .40, GONE(.12, .9) * flat_ * .8 * calm, slope, light);
  add(dunes, arc, 330., -.42, vec2(.31, .18), .70, GONE(1.1, 6.) * flat_ * (.3 + .7 * smoothstep(-34., 60., arc.y)), slope, light);
  draw_(dunes, arc, 3100., .62, 4.5, vec2(.71, .28), .85, GONE(7., 45.) * smoothstep(150., 1200., away) * .8, slope, light);
  add(valleys, arc, 34000., .9, vec2(.62, .37), .85, GONE(40., 260.) * smoothstep(1500., 12000., away) * .9, slope, light);
  add(valleys, arc, 2.7e5, 2.3, vec2(.17, .83), .70, GONE(340., 2400.) * smoothstep(2e4, 1.1e5, away) * .8, slope, light);
  add(valleys, arc, 2.2e6, .4, vec2(.83, .55), .42, GONE(4000., 26000.) * .45 * smoothstep(1e5, 6e5, away), slope, light);
  // The steps of the one who came here.
  if (pixel < .05) {
    vec2 q = arc - vec2(-.17, .55);
    float way = q.y; // from behind, out of the dunes
    float line = q.x - .9 * sin(way * .21) - .012 * way * way * .3;
    float step_ = .66, id = floor(way / step_);
    float side = mod(id, 2.) * 2. - 1.;
    vec2 f = vec2(line - side * .10, (fract(way / step_) - .5) * step_);
    f = rot(-side * .16) * f;
    float shoe = length(f * vec2(1. / .055, 1. / .14)) ;
    float on = smoothstep(.55, .9, way) * smoothstep(60., 40., way) * alone * (1. - smoothstep(.012, .05, pixel));
    float dip = smoothstep(1.35, .75, shoe) * on;
    vec2 push = normalize(f * vec2(330., 51.) + 1e-4) * smoothstep(.45, .95, shoe) * smoothstep(1.5, 1.05, shoe) * on;
    slope += push * .75;
    light *= 1. - .62 * smoothstep(1.15, .7, length((f - vec2(-.018, -.012)) * vec2(1. / .055, 1. / .14))) * on;
    slope *= 1. - .4 * dip;
  }
  // ---- the sea
  float shore = arc.y + 19. - arc.x * .06; // below nothing is water
  float bay = fractal(arc, 3., 2.6e5, pixel);
  vec3 e_ = HOME_ * n;
  vec4 map = land(e_);
  float inland = mix(shore + bay * .42, coastal(map.r) + bay * .16, smoothstep(2e4, 1.6e5, away));
  float edge = max(pixel * 1.2, .35);
  float swash = sin(time * .55 + arc.x * .021) * 1.1 + n2(arc * .04 + time * .01) * 2.4;
  float sea = smoothstep(edge, -edge, inland + swash * (1. - smoothstep(4., 60., pixel)));
  // The seas dry out from the dark side on.
  float front = n2(arc * 1.6e-7 + .13) * .8 + n2(arc * 6.1e-7) * .2;
  float isDry = smoothstep(front - .16, front + .16, dry * 1.4 - .2);
  sea *= 1. - isDry;
  float swell = 0.;
  if (sea > .001) {
    // Waves are laid on like dunes, of three sizes that follow the eye.
    vec2 e = vec2(0.); float k = 1.;
    add(ripples, arc + vec2(time * .7, time * .25), 46., .5, vec2(.2), .5, GONE(.12, .9), e, k);
    add(ripples, arc + vec2(time * 1.6, 0.), 520., .15, vec2(.5), .5, GONE(1.4, 9.), e, k);
    add(ripples, arc, 7000., .65, vec2(.8), .42, GONE(18., 130.), e, k);
    add(ripples, arc, 1.1e5, .3, vec2(.1), .34, GONE(300., 2000.), e, k);
    add(ripples, arc, 1.9e6, .5, vec2(.6), .26, GONE(5e3, 4e4), e, k);
    vec3 m = normalize(n - normalize(vec3(n.y, -n.x, 0.)) * e.x - vec3(0., 0., 1.) * e.y);
    swell = pow(max(dot(m, sun), 0.), 2.2) * k;
  }

  vec3 up = n;
  vec3 east = normalize(vec3(n.y, -n.x, 0.)), south = cross(east, n);
  vec3 s = normalize(up - east * slope.x - south * slope.y);
  float day = smoothstep(-.02, .30, dot(n, sun));
  float direct = max(dot(s, sun), 0.) * light * smoothstep(-.06, .12, dot(n, sun));
  // Dark minerals and pale ones lie in bands.
  float bands = fractal(arc + 31., 2., 6e6, pixel) / max(pixel * 600., 1.);
  float tone = clamp(.5 + bands * 1.4, 0., 1.);
  vec3 sand = mix(vec3(.60, .47, .33), vec3(1., .90, .74), .35 + .65 * tone);
  // From far away the planet has dark and pale countries, and long veils of dust.
  float land_ = smoothstep(6e4, 2e6, height);
  float blue = 1. - dry; // the air and the clouds go with the sea
  if (land_ > 0.) {
    float country = soft(arc / 2.3e6 + 3.3) * .5 + soft(arc / 8.1e5 + 1.7) * .3 + soft(arc / 2.4e5) * .2;
    vec3 desert = mix(vec3(.62, .43, .25), vec3(1., .80, .54), smoothstep(.25, .75, country));
    vec3 wood = mix(vec3(.055, .105, .035), vec3(.20, .23, .085), smoothstep(.3, .7, country));
    float grows = smoothstep(.18, .62, map.g + (country - .5) * .34);
    vec3 alive_ = mix(mix(desert, wood, grows), vec3(1.05, 1.08, 1.12), smoothstep(.35, .6, map.b + (country - .5) * .3));
    // When all of it is sand, one still sees where the seas have been.
    vec3 bare = mix(vec3(1., .80, .53), vec3(1., .92, .74), country) * mix(.42, 1., smoothstep(-2.2e5, 2e4, coastal(map.r))) * (.72 + .5 * country);
    sand = mix(sand, mix(bare, alive_, 1. - isDry), land_);
  }
  float grit = 1.;
  if (pixel < .004) grit = mix(1., .72 + .56 * hash(floor(arc / .0009)), GONE(.00025, .0011) * .5);
  float wet = smoothstep(7., 0., inland + swash) * (1. - smoothstep(2., 30., pixel)) * (1. - isDry);
  sand *= 1. - .55 * wet;
  vec3 c = sand * grit * (LIGHT * direct * mix(direct, 1., .45) * mix(3.9, 2.3, land_) + vec3(.075, .088, .125) * (.35 + .65 * s.y) * (.25 + .75 * light) * (.05 + .8 * day));
  // The unlit face of a dune picks up light from its sunlit neighbour.
  // Leave the wet edge, continental relief and the night side alone.
  float lee = (1. - smoothstep(.02, .38, direct)) * (1. - wet) * day;
  c += vec3(.14, .094, .061) * sand * lee * flat_ * (1. - land_) * (.48 + .52 * light);
  // Single grains flash.
  float flash = 0.;
  if (pixel < .02) { vec2 cell = floor(arc / max(pixel * 1.6, .0011)); flash = step(.9985, hash(cell + floor(dot(d, vec3(7., 3., 5.)) * 9.))) * light * (1. - smoothstep(.006, .02, pixel)); }
  c += LIGHT * flash * 1.7;
  vec3 h = normalize(sun - d);
  c += LIGHT * wet * pow(max(dot(normalize(up + vec3(slope.x, 0., slope.y) * .02), h), 0.), 90.) * 1.6;
  if (alone > .5 && pixel < .2) {
    vec2 q = (arc + 1.5) / 5.;
    if (q.x > 0. && q.y > 0. && q.x < 1. && q.y < 1.) {
      vec2 his = texture(person, q).rg;
      c *= mix(1., his.r, .93) * mix(.35, 1., his.g);
    }
  }
  if (sea > .001) {
    float t = time * .5;
    vec2 w = (vec2(n2(arc * .021 + t * .011), n2(arc * .023 - t * .013 + .4)) - .5) * .16 * (1. - smoothstep(6., 60., pixel));
    w += (vec2(n2(arc * .16 + t * .05), n2(arc * .17 - t * .06 + .7)) - .5) * .22 * (1. - smoothstep(.4, 3., pixel));
    w += (vec2(n2(arc * .0011 + t * .0007), n2(arc * .0013 + .2)) - .5) * .10 * (1. - smoothstep(200., 1500., pixel));
    vec3 m = normalize(n + east * w.x + south * w.y);
    float glitter = pow(max(dot(m, h), 0.), mix(420., 60., smoothstep(.5, 400., pixel)));
    float mirror = .02 + .98 * pow(1. - max(dot(m, -d), 0.), 5.);
    float shelf = smoothstep(-60. - pixel * 14., 0., inland);
    vec3 water = mix(vec3(.003, .018, .044), vec3(.024, .085, .095), shelf * .7) * (.3 + .7 * day);
    water += (LIGHT * .15 * swell + vec3(.03, .10, .17) * swell) * day * (.35 + .9 * soft(arc / max(pixel * 170., 60.)));
    water += LIGHT * glitter * 2.4 * day + vec3(.10, .085, .07) * mirror * day;
    // The surf: a few lines that come in one behind the other.
    float roll = 0.;
    float q = -inland - swash;
    for (int i = 0; i < 4; i++) {
      float line = float(i) * 9. + 2.5 - fract(t * .16) * 9.;
      if (line < 0.) line = 0.;
      float ragged = (n2(vec2(arc.x * .045, float(i) * .3 + t * .012)) - .5) * 7.;
      roll += smoothstep(1.7, .0, abs(q - line - ragged)) * exp(-line * .045) * (.35 + .9 * n2(arc * .31 + float(i)));
    }
    float lace = smoothstep(.45, .75, n2(arc * .12 + t * .01)) * smoothstep(14., 0., q) * .5;
    float white = clamp(roll + lace, 0., 1.) * (1. - smoothstep(2., 26., pixel));
    white += smoothstep(-pixel * 2.2, 0., inland) * smoothstep(1.5, 26., pixel) * .55 * (1. - smoothstep(900., 6000., pixel));
    water = mix(water, vec3(.92, .88, .80) * (.10 + 1.1 * max(dot(n, sun), 0.) * day), clamp(white, 0., .9));
    if (land_ > 0.) {
      vec3 open_ = mix(vec3(.005, .026, .080), vec3(.012, .095, .160), smoothstep(-1.3e5, 0., coastal(map.r)));
      open_ = open_ * (LIGHT * .35 + .65) * day * (2.0 + .9 * swell) + LIGHT * glitter * .3 * day;
      open_ = mix(open_, vec3(1.9, 2., 2.15) * max(dot(n, sun), 0.), smoothstep(.45, .7, map.b));
      water = mix(water, open_, land_);
    }
    c = mix(c, water, sea);
  }
  if (lamps > .001 && pixel > .5 && pixel < 400.) {
    // Two villages with a dark gorge between them.
    for (int i = 0; i < 2; i++) {
      vec2 mid = i == 0 ? vec2(-420., 640.) : vec2(-1010., 1010.);
      vec2 q = (arc - mid) / 210.;
      float in_ = exp(-dot(q, q) * 2.);
      if (in_ < .02) continue;
      float cell = max(26., pixel * 2.);
      vec2 id = floor(arc / cell); vec2 f = fract(arc / cell) - .5 - (vec2(hash(id), hash(id + 7.)) - .5) * .5;
      float lampLit = step(1. - in_ * .75, hash(id + 3.));
      c += vec3(1., .55, .18) * lampLit * exp(-dot(f, f) * 26. * min(1., cell / 26.)) * 5. * lamps * (1. - smoothstep(60., 400., pixel));
      c += vec3(1., .5, .16) * in_ * .16 * lamps;
    }
  }
  c = c * key * mix(.40, .30, smoothstep(1e6, 1e7, height));
  // Clouds in long bands, turned by the ball under them.
  float over = smoothstep(4e5, 3.5e6, height) * smoothstep(.02, .5, blue);
  if (over > 0.) {
    vec3 w = pow(abs(e_), vec3(4.)); w /= w.x + w.y + w.z;
    vec2 a = e_.yz * vec2(1., 1.5), b_ = e_.xz * vec2(1., 1.5), g = e_.xy;
    #define THREE_(k, o) (n2(a * k + o) * w.x + n2(b_ * k + o) * w.y + n2(g * k + o) * w.z)
    float bend = THREE_(.22, .3), twist = THREE_(.41, .8);
    a += vec2(bend, twist) * .5 - .4; b_ += vec2(bend, twist) * .5 - .4; g += vec2(bend, twist) * .5 - .4;
    float cloud = THREE_(.37, .1 + time * .0006) * .50 + THREE_(.93, .5) * .27 + THREE_(2.3, .2) * .15 + THREE_(5.9, .7) * .08;
    cloud += .10 * exp(-pow(e_.z / .10, 2.)) + .09 * smoothstep(.55, .8, abs(e_.z)) - .11 * exp(-pow((abs(e_.z) - .40) / .13, 2.));
    float white_ = smoothstep(.495, .68, cloud) * over;
    vec3 lit_ = LIGHT * vec3(.92, 1., 1.12) * day * (.35 + .65 * max(dot(n, sun), 0.)) * (.75 + .5 * smoothstep(.55, .8, cloud));
    c = mix(c, lit_ * .62 * key, white_ * .93);
  }
  // The rim of the ball: long light and air, blue as long as there is water.
  float air = pow(1. - graze, 3.) * smoothstep(2e4, 3e6, height);
  float lit = smoothstep(-.25, .45, dot(n, sun));
  c += mix(vec3(1., .78, .50) * .10, vec3(.24, .52, 1.25) * .62, blue) * air * lit * key;
  c += vec3(.03, .075, .19) * .30 * blue * smoothstep(2e5, 4e6, height) * lit * key;
  // From down here the far beach goes into haze.
  float haze = (1. - exp(-far / mix(2600., 60000., smoothstep(10., 3000., height)))) * (1. - smoothstep(6e3, 9e4, height));
  c = mix(c, vec3(.12, .115, .115) * key * (.35 + .9 * pow(max(dot(normalize(vec3(d.x, 0., d.z)), normalize(vec3(sun.x, 0., sun.z))), 0.), 2.)), haze * .8);
  gl_FragColor = vec4(c, 1.) * there;
}`,
});
/** The eye for the ground, in metres from the place under the hand. */
export function lookDown(pixels) {
  ground.eye.value.copy(camera.position);
  ground.eye.value.y += LOW;
  ground.back.value.copy(camera.projectionMatrixInverse);
  ground.turned.value.setFromMatrix4(camera.matrixWorld);
  ground.small.value = (2 * Math.tan((camera.fov * Math.PI) / 360)) / pixels;
}
