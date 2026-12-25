// The last drop, seen from as near as an eye can get: a lens of water on the edge of the rock, with the whole night upside down in it.
import * as THREE from "three";
import { AIR, before, lens, pass, VERTEX, world } from "./stage.js";
import { HEAVEN } from "./sky.js";

export const bead = {
  middle: { value: 0.4 }, // of the drop, the edge is at 1.2
  round: { value: 0.7 }, // its radius
  shake: { value: 0 }, // longer or flatter than round
  small: { value: new THREE.Vector2(9, 0.12) }, // the tiny one that follows it
  gold: { value: 1 },
  near: { value: 1 },
  tilt: { value: 0 },
};
const macro = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: { ...world, ...bead, shape: lens.shape },
  vertexShader: VERTEX,
  fragmentShader: `varying vec2 uv_; uniform float middle, round, shake, gold, near, tilt, shape; uniform vec2 small;
#define round_ round
${AIR}${HEAVEN}
float edge(vec3 p){
  float big = textureLod(noise, p.xz * .021 + .31, .6).r - .5, mid = textureLod(noise, p.xz * .09 + p.y * .02, .6).g - .5, fine = textureLod(noise, p.xz * .33 + p.y * .05, .6).b - .5;
  float y = 1.22 + .20 * p.x * p.x / (1. + .16 * abs(p.x)) + .10 * p.z * p.z + (big * 1.7 + mid * .55 + fine * .14) * smoothstep(.15, 2.2, length(p.xz)) + mid * .05;
  return (y - p.y) * .62; }
float ball(vec3 p){ vec3 q = p - vec3(0., middle, 0.); q.xz /= 1. - shake * .5; q.y /= 1. + shake;
  // Heavier below than above, as a hanging drop is.
  q.xz *= 1. + .16 * clamp(q.y / round, -1., 1.); return (length(q) - round) * .86; }
float both(float a, float b, float k){ float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * h * k * (1. / 6.); }
float world_(vec3 p){ float a = ball(p); a = min(a, length(p - vec3(.02, small.x, 0.)) - small.y); return both(a, edge(p), 1.05); }
vec3 slope(vec3 p){ const vec2 e = vec2(.004, -.004); return normalize(e.xyy * world_(p + e.xyy) + e.yyx * world_(p + e.yyx) + e.yxy * world_(p + e.yxy) + e.xxx * world_(p + e.xxx)); }
/** What lies round the drop: sky, hills, and the lake that shows the sky once more. */
vec3 around(vec3 d, float blur){
  float y = d.y + .10; vec3 up = normalize(vec3(d.x, abs(y) + .015, d.z));
  vec3 c = skyAt(up, blur).rgb * .85; float m = max(dot(up, moon), 0.);
  c += SILVER * (2.6 * smoothstep(.9990, .9996, m) * exp(-blur) + .16 * pow(m, 180.)) * (y > 0. ? 1. : .5);
  float a = atan(d.x, -d.z); float hill = .055 + .16 * texture2D(noise, vec2(a * .16 + .2, .3)).r * smoothstep(-.1, 1.4, abs(a + .2)) + .03 * texture2D(noise, vec2(a * .9, .6)).g;
  float s = .012 + blur * .008; float land = smoothstep(hill + s, hill - s, abs(y));
  c = mix(c * (y > 0. ? 1. : .72), vec3(.006,.010,.018) + mistColour(d) * .35 * smoothstep(hill, 0., abs(y)), land);
  // Lights along the shore.
  float along = a * 26.; float id = floor(along); vec2 q = vec2(fract(along) - .5 + (hash(vec2(id, 9.)) - .5) * .5, (abs(y) - .008 - .03 * hash(vec2(id, 5.))) * 26. / 6.28 * 3.); float r = dot(q, q);
  c += GOLD * step(.58, hash(vec2(id, 3.))) * exp(-r * 90.) * 1.6 * (y > 0. ? 1. : .5) * step(blur, 1.);
  return c; }
/** Lights far behind the drop are discs, as in every lens that looks at something near. */
vec3 discs(vec2 p, float s, float seed){ vec2 q = p * s, i = floor(q); vec3 c = vec3(0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 k = i + vec2(x, y); float h = hash(k + seed), h2 = hash(k + seed + 7.3), h3 = hash(k + seed + 17.);
    if (h < .62) continue; vec2 o = k + .5 + (vec2(h2, h3) - .5) * .8; float r = length(q - o) / (.20 + .16 * h3); float d = smoothstep(1., .86, r) * (.55 + .45 * smoothstep(.5, 1., r));
    c += mix(SILVER, vec3(1.,.86,.66), step(.8, h2)) * d * (h - .62) * (.6 + .4 * sin(time * (1. + h2 * 2.) + h3 * 40.)); } return c; }
void main(){
  vec2 p = (uv_ * 2. - 1.) * vec2(shape, 1.); float fit_ = shape < 1. ? mix(1.55, 1., shape) : 1.;
  p *= .30 * fit_ * near; p.y += .035;
  vec3 from = vec3(0., .12, 9.), ray = normalize(vec3(p, -1.)); float c_ = cos(tilt), s_ = sin(tilt); ray.yz = mat2(c_, s_, -s_, c_) * ray.yz;
  vec3 c = around(ray, 4.2) * .62;
  vec2 far_ = vec2(atan(ray.x, -ray.z), ray.y); c += discs(far_ + 3., 7., 1.) * .16 * smoothstep(-.02, .2, ray.y) + discs(far_ + 9., 9., 5.) * .10 * smoothstep(-.14, -.26, ray.y);
  c += GOLD * discs(vec2(far_.x, abs(far_.y + .10) + .02) + 21., 15., 9.) * exp(-pow((abs(far_.y + .10) - .02) / .032, 2.)) * (far_.y > -.10 ? .85 : .45);
  // The glow behind everything, where the moon stands.
  c += SILVER * .06 * exp(-dot(p - vec2(.16, .12), p - vec2(.16, .12)) * 14.);
  float t = 6.2, d = 1.; vec3 at;
  for (int i = 0; i < 90; i++) { at = from + ray * t; d = world_(at); if (d < .0012 || t > 13.) break; t += d * .92; }
  float drop = min(ball(at), length(at - vec3(.02, small.x, 0.)) - small.y), rock_ = edge(at);
  if (d < .006) {
    vec3 n = slope(at); float glass = smoothstep(.02, .20, rock_ - max(drop, 0.) * .35);
    float face = max(dot(n, -ray), 0.), mirror_ = .02 + .98 * pow(1. - face, 5.);
    vec3 back = around(reflect(ray, n), .6) * mirror_;
    vec3 h = normalize(-ray + normalize(vec3(.55, .62, .25))); float spark = pow(max(dot(n, h), 0.), 420.) * 3.2 + pow(max(dot(n, normalize(-ray + normalize(vec3(-.7, .25, .3)))), 0.), 160.) * .22;
    // Wet stone.
    vec3 q = at * vec3(1., 1.4, 1.); float grain_ = texture2D(noise, q.xy * .23 + q.z * .1).r * .6 + texture2D(noise, q.xz * .9 + q.y).g * .4;
    vec3 u = normalize(n + (vec3(texture2D(noise, q.xy * .7).r, texture2D(noise, q.xy * .7 + .4).g, texture2D(noise, q.xz * .7).b) - .5) * .5);
    vec3 stone = vec3(.020,.023,.028) * (.35 + grain_) * (.6 + SILVER * 3.2 * max(dot(u, normalize(vec3(.62, -.12, -.35))), 0.)) + around(reflect(ray, u), 2.5) * (.10 + .9 * pow(1. - max(dot(u, -ray), 0.), 4.)) * .55;
    stone += SILVER * pow(max(dot(u, normalize(-ray + normalize(vec3(.6, .25, -.5)))), 0.), 40.) * .30;
    vec3 seen = stone;
    if (glass > .01) {
      vec3 in_ = refract(ray, n, 1. / 1.333), b = at - n * .02; float s = .03; bool isStone = false;
      for (int i = 0; i < 34; i++) { float e = -world_(b + in_ * s); if (e < .002) break; s += max(e, .01); if (edge(b + in_ * s) < -.02) { isStone = true; break; } }
      vec3 out_ = b + in_ * s, m = -slope(out_);
      if (isStone) seen = stone * .8 + vec3(.004,.006,.010);
      else { vec3 r1 = refract(in_, m, 1.322), g1 = refract(in_, m, 1.333), b1 = refract(in_, m, 1.346); if (dot(g1, g1) < .01) { r1 = g1 = b1 = reflect(in_, m); }
        seen = vec3(around(normalize(r1 + 1e-5), .3).r, around(normalize(g1 + 1e-5), .3).g, around(normalize(b1 + 1e-5), .3).b) * .94; }
      // The light that has gone through the whole night lives in it now.
      vec3 mid_ = vec3(0., middle - round * .08, 0.); float w = dot(mid_ - b, in_); vec3 v = (b + in_ * w - mid_) / round; float l = length(v);
      float tips = exp(-pow(abs(v.x * v.y) * 420., .5)) * exp(-l * 5.);
      seen += gold * (GOLD * (.035 * exp(-l * l * 4.) + 1.1 * exp(-l * 26.)) + mix(GOLD, vec3(1.,.93,.78), .5) * tips * 1.25);
      seen = seen * (1. - mirror_) + back;
    }
    c = mix(stone, seen, glass) + SILVER * spark * mix(.35, 1., glass);
  }
  // Its shine in the air.
  float o = length(p - vec2(0., (middle - .12) / 9.)); c += gold * GOLD * (.022 * exp(-o * 16.) + .008 * exp(-o * 5.));
  gl_FragColor = vec4(c, 1.);
}`.replaceAll("#define round_ round\n", "").replaceAll(/\bround\b/g, "wide").replaceAll(/\bsmall\b/g, "tiny"),
});
macro.uniforms.wide = bead.round;
macro.uniforms.tiny = bead.small;

/** Draws the drop in place of the world. */
export function overWorld(picture) {
  before[0]();
  pass(macro, picture);
}

