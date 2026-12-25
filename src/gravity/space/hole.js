// Every pixel sends its ray back into space and lets it be bent, step by step: long steps far out, short ones near the hole.
import { full, noise } from "../print.js";
import { space } from "./optics.js";

export const hole = {
  ...space,
  noise: { value: noise },
  milky: { value: null },
  /** The eye: right, up and forward as columns, and the half width and height of the picture at distance 1. */
  turn: { value: null },
  open: { value: null },
  steps: { value: 90 },
  fine: { value: 0.1 },
  /** Turns of the disk since the beginning, times the root of the mass. */
  spun: { value: 0 },
  gas: { value: 1 },
  inner: { value: 3 },
  outer: { value: 11.5 },
  stars: { value: 1 },
  ring: { value: 0 },
  /** The angle one pixel covers. */
  pixel: { value: 0.001 },
};

export const holeMaterial = full(
  `
uniform sampler2D noise, milky; uniform mat3 turn; uniform vec2 open; uniform vec3 eye;
uniform float pixel, time, heavy, steps, fine, spun, gas, inner, outer, stars, ring;
float hash(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
vec3 cells(vec3 d, float many, float share, float size, float bright){
  vec3 a = abs(d); vec2 q; float face;
  if (a.x > a.y && a.x > a.z) { q = d.yz / a.x; face = d.x > 0. ? 1. : 2.; }
  else if (a.y > a.z) { q = d.xz / a.y; face = d.y > 0. ? 3. : 4.; }
  else { q = d.xy / a.z; face = d.z > 0. ? 5. : 6.; }
  q *= many; vec2 i = floor(q); vec2 f = q - i;
  float h = hash(vec3(i, face)); if (h > share) return vec3(0.);
  float k = h / share;
  vec2 c = .3 + .4 * vec2(hash(vec3(i, face + 11.)), hash(vec3(i, face + 23.)));
  float r = length(f - c) / (many * size);
  float twinkle = .82 + .18 * sin(time * (1.3 + k * 2.) + k * 90.);
  float m = bright * pow(k, 7.) + bright * .045;
  vec3 tint = mix(vec3(1., .74, .48), vec3(.66, .80, 1.), hash(vec3(i, face + 31.)));
  return tint * m * twinkle * (exp(-r * r * 3.5) + .05 * exp(-r * 1.1));
}
vec3 sky(vec3 d){
  // The real Milky Way, turned so that it stands behind the hole like a slope.
  vec3 m = vec3(d.x * .5 + d.y * .62 - d.z * .605, d.y * .70 + d.z * .714 - d.x * .0, d.x * .866 - d.y * .36 + d.z * .35);
  m = normalize(m);
  vec2 at = vec2(atan(m.z, m.x) / 6.2831853 + .5, asin(clamp(m.y, -1., 1.)) / 3.14159265 + .5);
  vec3 way = textureLod(milky, at, 0.).rgb; way *= way;
  vec3 c = mix(vec3(dot(way, vec3(.33))), way, .4) * vec3(.250, .235, .29) * .40;
  c += vec3(.0011, .0016, .0036);
  c += cells(d, 26., .50, .0011, 4.) + cells(d.zxy, 58., .42, .00075, 1.1);
  return c * stars;
}
// Threads of glowing dust. Each radius goes round at its own pace, so they are drawn out into spirals; two states take turns before they get too thin.
float threads(float r, float a, float spin, float blur){
  a = fract(a - spin); float l = log(r);
  float broad = textureLod(noise, vec2(a * 2., l * 1.1), 1.).r;
  // Seen from far or flat the finest threads run into each other.
  float thin = textureLod(noise, vec2(a, l * 7.), max(blur - 1.6, 0.)).g;
  float hair = mix(textureLod(noise, vec2(a * 3. + .3, l * 25.), max(blur, 0.)).b, .5, smoothstep(1.5, 4., blur));
  float knots = textureLod(noise, vec2(a * 9., l * 5.), 0.).a;
  float v = broad * .55 + thin * .8 + hair * .5 + knots * .28;
  return pow(smoothstep(.70, 1.66, v), 1.35) * (.45 + hair * 1.3);
}
vec4 disk(vec3 p, float turning, float blur){
  float r = length(p.xz);
  if (r < inner * .9 || r > outer * 1.3) return vec4(0.);
  float a = atan(p.z, p.x) / 6.2831853;
  float pace = 1. / pow(r, 1.5) / 6.2831853;
  float wind = 26., u = spun / wind, k = fract(u), j = fract(u + .5);
  float one = threads(r, a, pace * (k - .5) * wind, blur), two = threads(r, a + .37, pace * (j - .5) * wind, blur);
  float t = mix(two, one, smoothstep(.1, .9, 1. - abs(k * 2. - 1.)));
  float edge = smoothstep(inner * .93, inner * 1.12, r) * (1. - smoothstep(outer * .42, outer * 1.25, r));
  // Hotter towards the inside, and the side that comes towards us is brighter and whiter (Doppler).
  float orbit = sqrt(heavy * .5) / pow(r, 1.5);
  float shift = sqrt(max(1. - 1.5 * heavy / r, .02)) / max(1. - orbit * turning, .25);
  float heat = pow(inner / r, .8) * shift;
  vec3 tint = mix(vec3(.62, .10, .012), vec3(1., .36, .07), smoothstep(.18, .52, heat));
  tint = mix(tint, vec3(1., .60, .24), smoothstep(.5, 1.05, heat));
  tint = mix(tint, vec3(1., .88, .70), smoothstep(1.1, 1.7, heat));
  float bright = pow(inner / r, 1.5) * pow(shift, 2.7);
  float dense = edge * t;
  return vec4(tint * dense * bright * 3.0 * gas, clamp(dense * .95 + edge * .22, 0., .93) * gas);
}
void main(){
  vec3 d = turn * vec3((at * 2. - 1.) * open, 1.); d = normalize(d);
  float far = length(eye); vec3 c = eye / far;
  vec3 v = d - c * dot(d, c) * (1. - sqrt(max(1. - heavy / far, .01)));
  vec3 p = eye; vec3 l = cross(p, v); float h = dot(l, l);
  float whole = sqrt(max(dot(v, v) - heavy * h / (far * far * far), .01));
  float turning = l.y / whole;
  vec3 sum = vec3(0.); float clear = 1.; bool isGone = false;
  float r = far; vec3 pull = -1.5 * heavy * h * p / pow(r, 5.);
  float near = far;
  for (int i = 0; i < 160; i++) {
    if (float(i) >= steps) break;
    float go = clamp(fine * (r - heavy * .55), .015 + .02 * heavy, 6.) / length(v);
    v += pull * go * .5; vec3 q = p + v * go; float s = length(q);
    pull = -1.5 * heavy * h * q / (s * s * s * s * s); v += pull * go * .5;
    if (gas > .001) {
      if (p.y * q.y < 0.) {
        vec3 hit = mix(p, q, p.y / (p.y - q.y));
        // How many cells of the finest noise lie under one pixel here.
        float slant = abs(q.y - p.y) / length(q - p);
        float blur = log2(pixel * length(hit - eye) / max(slant, .02) * 25. * 256. / length(hit.xz));
        vec4 g = disk(hit, turning, blur);
        sum += clear * g.rgb; clear *= 1. - g.a;
      }
      // A thin warm haze over and under it, summed exactly along the step.
      float rr = length((p.xz + q.xz) * .5);
      if (rr < outer * 1.6 && rr > inner * .7) {
        float high = .10 + rr * .035; float ya = p.y / high, yb = q.y / high;
        float fa = sign(ya) * (1. - exp(-abs(ya))), fb = sign(yb) * (1. - exp(-abs(yb)));
        float part = abs(yb - ya) > 1e-3 ? high * abs(fb - fa) / abs(q.y - p.y) : exp(-abs(ya));
        float amount = part * length(q - p) * pow(inner / rr, 2.) * smoothstep(inner * .7, inner * 1.3, rr) * (1. - smoothstep(outer * .5, outer * 1.6, rr));
        sum += clear * vec3(1., .42, .11) * amount * .075 * gas;
      }
    }
    p = q; near = min(near, s);
    if (s < heavy * 1.02) { isGone = true; break; }
    if (s > r && s > 14. && s > far * .8) break;
    if (clear < .02) break;
    r = s;
  }
  if (!isGone && near > heavy * 1.0) sum += clear * sky(normalize(v));
  gl_FragColor = vec4(sum, 1.);
}`,
  hole,
);
