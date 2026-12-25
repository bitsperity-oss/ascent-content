// What light does in the coin: every point of the picture sends a ray through the melting field, in and out again, and the sun is sent
// through it once more to find where it gathers on the palm.
import { HALF, SIZE, createIce } from "./melt.js";
import { caustic, clear, GLSL, screen, THREE, world } from "./stage.js";

export const ice = createIce();
const data = new Uint16Array(SIZE * SIZE * 2);
const field = new THREE.DataTexture(data, SIZE, SIZE, THREE.RGFormat, THREE.HalfFloatType);
Object.assign(field, { magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter });
let shown = -1;
export function upload() {
  if (shown === ice.changed) return;
  shown = ice.changed;
  const half = THREE.DataUtils.toHalfFloat;
  for (let i = 0; i < SIZE * SIZE; i++) {
    data[i * 2] = half(ice.top[i]);
    data[i * 2 + 1] = half(ice.bot[i]);
  }
  field.needsUpdate = true;
}

export const coin = {
  field: { value: field },
  coinOut: { value: new THREE.Matrix4() },
  /** 0 is ice. 1 is what does not melt. */
  kept: { value: 0 },
  light: { value: 0 },
  shine: { value: 1 },
  /** A gleam that wanders through what stays, 0 to 1 across it. */
  glint: { value: -1 },
  star: { value: new THREE.TextureLoader().load("star.webp") },
};
const FIELD = `
uniform sampler2D field;
const float L = ${HALF.toFixed(2)};
vec2 at_(vec2 p){ return texture2D(field, p / (2. * L) + .5).rg; }
/** The field without corners between its cells. */
vec2 round_(vec2 p){
  vec2 u = (p / (2. * L) + .5) * ${SIZE}. - .5, i = floor(u), f = u - i;
  vec2 w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f * f + 3. * f * f * f) / 6., w3 = f * f * f / 6., w2 = 1. - w0 - w1 - w3;
  vec2 g0 = w0 + w1, g1 = w2 + w3, a = i - 1. + w1 / g0 + .5, b = i + 1. + w3 / g1 + .5;
  #define S(x, y) texture2D(field, vec2(x, y) / ${SIZE}.).rg
  return (S(a.x, a.y) * g0.x + S(b.x, a.y) * g1.x) * g0.y + (S(a.x, b.y) * g0.x + S(b.x, b.y) * g1.x) * g1.y;
}
vec3 normalAt(vec2 p, bool isTop){
  const vec2 e = vec2(.0125, 0.);
  vec2 x = round_(p + e.xy) - round_(p - e.xy), y = round_(p + e.yx) - round_(p - e.yx);
  return isTop ? normalize(vec3(-x.r, .025, -y.r)) : normalize(vec3(-x.g, -.025, -y.g));
}`;

const body = new THREE.Mesh(
  new THREE.BoxGeometry(HALF * 2, 0.74, HALF * 2),
  new THREE.ShaderMaterial({
    uniforms: { ...world, ...screen, ...coin },
    side: THREE.BackSide,
    depthWrite: true,
    transparent: true,
    vertexShader: "varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `${GLSL}${FIELD}
varying vec3 p;
uniform sampler2D behind, star; uniform mat4 view, coinOut; uniform float kept, light, shine, glint;
/** Where a ray is: below zero inside of the ice. */
float inside(vec3 q){ vec2 h = at_(q.xz); return max(q.y - h.r, -h.g - q.y); }
vec3 around(vec3 d){
  vec3 w = normalize(mat3(coinOut) * d);
  vec3 c = skyAt(w);
  // Photographers of glass put something dark beside the lens. Here it is the deep blue behind the one who looks.
  vec2 to = normalize(eye.xz + vec2(.001));
  float card = smoothstep(-.25, .75, dot(normalize(w.xz + 1e-4), to)) * smoothstep(.95, .1, abs(w.y));
  vec3 deep = mix(vec3(.035, .115, .165), vec3(.05, .075, .17), kept);
  c = mix(c, deep, card * .93);
  c = mix(c, vec3(.55, .66, .72), smoothstep(.0, -.5, w.y) * .55);
  return c + sunIs * smoothstep(.9975, .9992, dot(w, sun)) * 26.;
}
/** What lies behind the ice in this direction: the palm, out of the picture that is already there, or the open sky. */
vec3 beyond(vec3 q, vec3 d){
  float low = coinLow - .015;
  if (d.y < -.03) {
    float t = (low - q.y) / d.y; vec3 g = q + d * max(t, 0.);
    if (length(g.xz) < 5.) {
      vec4 s = view * (coinOut * vec4(g, 1.)); vec2 u = s.xy / s.w * .5 + .5;
      vec2 in_ = smoothstep(vec2(0.), vec2(.04), u) * smoothstep(vec2(1.), vec2(.96), u);
      return mix(vec3(.7, .72, .74), texture2D(behind, u).rgb, in_.x * in_.y);
    }
  }
  return around(d);
}
float h3(vec3 q){ return hash(q.xz * 7.13 + q.y * 3.71 + 1.7); }
/** Bubbles on the way from a to a + d * len. */
vec4 bubbles(vec3 a, vec3 d, float len){
  vec4 sum = vec4(0.);
  vec3 cell = vec3(9e9);
  for (int i = 0; i < 16; i++) {
    float t = (float(i) + .5) / 16. * len; vec3 q = a + d * t;
    vec3 k = floor(q / vec3(.105, .16, .105));
    if (k == cell) continue; cell = k;
    float r0 = h3(k), much = texture2D(noise, k.xz * .031 + .2).r;
    if (r0 > mix(.05, .62, smoothstep(.42, .8, much)) * (1. - kept * .55)) continue;
    vec3 c = (k + .25 + .5 * vec3(h3(k + 3.1), h3(k + 5.7), h3(k + 9.2))) * vec3(.105, .16, .105);
    float r = mix(.006, .026, pow(h3(k + 1.9), 3.));
    // Long ones, as the ice pushed them ahead while it froze.
    vec3 s = vec3(1., 1. + 2.4 * step(.6, h3(k + 4.4)), 1.);
    vec3 o = (a - c) / s, e = d / s; float A = dot(e, e), B = dot(o, e), C = dot(o, o) - r * r, D = B * B - A * C;
    if (D < 0.) continue;
    float t0 = (-B - sqrt(D)) / A; if (t0 < 0.) continue;
    if (inside(a + d * t0) > -.004) continue;
    vec3 n = normalize((o + e * t0) / s); float f = 1. - abs(dot(n, normalize(d)));
    vec3 l = around(reflect(d, n));
    vec3 col = mix(l * .75 + .25, l * .30, smoothstep(.35, .95, f)) + sunIs * pow(max(dot(n, normalize(coinSun + vec3(0., .3, 0.))), 0.), 40.) * 2.;
    float al = mix(.35, .95, smoothstep(.2, .9, f)) * (1. - sum.a);
    sum += vec4(col * al, al);
  }
  return sum;
}
/** Sheets where the ice has cracked and light catches on the air between. */
vec4 cracks(vec3 a, vec3 d, float len){
  vec4 sum = vec4(0.);
  for (int j = 0; j < 4; j++) {
    float fj = float(j);
    vec3 n = normalize(vec3(sin(fj * 2.3 + .7), .55 * sin(fj * 4.1 + .3) , cos(fj * 2.3 + .7)));
    vec3 c = vec3(cos(fj * 1.9 + 2.), 0., sin(fj * 2.7 + 1.)) * .42;
    float den = dot(d, n); 
    float before = 0., t = 0.;
    for (int i = 0; i <= 10; i++) {
      float s = float(i) / 10. * len; vec3 q = a + d * s - c;
      vec2 u = vec2(dot(q, normalize(cross(n, vec3(0.,1.,.01)))), q.y);
      float g = dot(q, n) + (texture2D(noise, u * .16 + fj * .23).r - .5) * .42 + (texture2D(noise, u * .7 + fj * .1).b - .5) * .05;
      if (i > 0 && g * before < 0.) {
        t = s - len / 10. * g / (g - before);
        q = a + d * t; u = vec2(dot(q - c, normalize(cross(n, vec3(0.,1.,.01)))), q.y);
        float r = length(vec2(u.x, u.y * 1.3)) + (texture2D(noise, u * .5 + fj * .31).b - .5) * .55;
        float m = smoothstep(.62, .30, r) * (1. - sum.a);
        if (m > .003 && inside(q) < -.006) {
          float rib = texture2D(noise, vec2(r * 1.15, atan(u.y, u.x) * .06 + fj)).a;
          float graze = pow(1. - min(abs(den), 1.), 2.);
          float glint = smoothstep(.55, .85, rib), torn = smoothstep(.35, .75, texture2D(noise, u * vec2(.9, .35) + fj * .7).a);
          vec3 col = mix(around(reflect(d, n)), vec3(1.12, 1.2, 1.24), .55) * (.62 + 1.1 * glint);
          float al = m * torn * (.02 + .30 * graze + .55 * glint * glint);
          sum += vec4(col * al, al);
        }
      }
      before = g;
    }
  }
  return sum;
}
void main(){
  vec3 o = (coinIn * vec4(eye, 1.)).xyz, d = normalize(p - o);
  vec3 a = (vec3(-L, -.37, -L) - o) / d, b = (vec3(L, .37, L) - o) / d, lo = min(a, b), hi = max(a, b);
  float t0 = max(max(lo.x, max(lo.y, lo.z)), 0.), t1 = min(hi.x, min(hi.y, hi.z));
  float dt = (t1 - t0) / 72., t = t0, was = t0; bool isHit = false;
  for (int i = 0; i < 72; i++) { t = t0 + dt * (float(i) + 1.); if (inside(o + d * t) < 0.) { isHit = true; break; } was = t; }
  if (!isHit) discard;
  for (int i = 0; i < 7; i++) { float m = (was + t) * .5; if (inside(o + d * m) < 0.) t = m; else was = m; }
  vec3 q = o + d * t; vec2 h = at_(q.xz); bool isTop = q.y - h.r > -h.g - q.y;
  vec3 n = normalAt(q.xz, isTop);
  // The film of water on it moves a little.
  vec2 film = vec2(texture2D(noise, q.xz * .55 + time * .013).r, texture2D(noise, q.xz * .55 - time * .011 + .4).g) - .5;
  n = normalize(n + vec3(film.x, 0., film.y) * .055 * (1. - kept));
  if (dot(n, d) > 0.) n = normalize(n - d * dot(n, d) * 1.02);
  float base = mix(.022, .055, kept), fr = base + (1. - base) * edgeOn(dot(n, -d));
  vec3 r = reflect(d, n);
  vec3 mirror = around(r);
  float eta = mix(1.31, 1.52, kept);
  vec3 e = refract(d, n, 1. / eta), col = vec3(0.), here = q - n * .004; float all = 0., thru = 1.; bool isOut = false;
  for (int k = 0; k < 3 && !isOut; k++) {
    float st = .045, s = 0., last = 0.; bool isEnd = false;
    for (int i = 0; i < 44; i++) { s += st; if (inside(here + e * s) > 0.) { isEnd = true; break; } last = s; }
    for (int i = 0; i < 6; i++) { float m = (last + s) * .5; if (inside(here + e * m) > 0.) s = m; else last = m; }
    if (k < 2) {
      vec4 bub = bubbles(here, e, s); col += thru * bub.rgb * exp(-all * 1.2); thru *= 1. - bub.a;
      vec4 cr = cracks(here, e, s); float some = 1. - kept * .7; col += thru * cr.rgb * some; thru *= 1. - cr.a * some;
    }
    // The light that lies in the thing that stays.
    if (light > .001) {
      float tm = -here.y / (abs(e.y) < 1e-3 ? 1e-3 : e.y);
      vec3 z = here + e * clamp(tm, 0., s);
      float near = length(z * vec3(1., 2.2, 1.));
      vec4 pic = texture2D(star, z.xz * vec2(1., -1.) / 1.45 + .5);
      col += thru * light * (vec3(1.5, .92, .30) * (exp(-near * 5.) * .55 + exp(-near * 1.6) * .16) + pic.rgb * pic.rgb * pic.a * 1.5 * step(0., tm) * step(tm, s));
    }
    all += s;
    vec3 x = here + e * s; vec2 g = at_(x.xz); bool top_ = x.y - g.r > -g.g - x.y;
    vec3 m = normalAt(x.xz, top_); if (dot(m, e) < 0.) m = normalize(m - e * dot(m, e) * 1.02);
    vec3 f1 = refract(e, -m, eta);
    if (dot(f1, f1) < .01 && k < 2) { e = reflect(e, m); here = x - m * .005; continue; }
    isOut = true;
    if (dot(f1, f1) < .01) f1 = reflect(e, m);
    vec3 f0 = refract(e, -m, eta - .014), f2 = refract(e, -m, eta + .018);
    if (dot(f0, f0) < .01) f0 = f1; if (dot(f2, f2) < .01) f2 = f1;
    vec3 far = vec3(beyond(x, f0).r, beyond(x, f1).g, beyond(x, f2).b);
    vec3 drink = mix(vec3(.95, .26, .13), mix(vec3(.20, .62, 1.95), vec3(2.3, .92, .16), smoothstep(.70, 1.08, length(x.xz * .6 + q.xz * .4))), kept) * all * .82;
    col += thru * far * exp(-drink);
  }
  // Somewhere in the middle it is milky, from air too fine to see.
  float milk = smoothstep(.45, .85, texture2D(noise, q.xz * .13 + .35).r) * (1. - exp(-all * 1.1)) * .10 * (1. - kept);
  col = mix(col, vec3(.86, .95, 1.) * 1.02, milk);
  col = mix(col, mirror, fr * mix(1., .8, kept));
  // A second, blurred gleam: the sun on the wet edge.
  col += sunIs * pow(max(dot(r, coinSun), 0.), 160.) * 1.6 * shine;
  if (glint > 0. && kept > .5) { float w = dot(q.xz, vec2(.8, -.6)) + q.y * .6 - (glint * 2.8 - 1.4); col += (sunIs * .42 + vec3(.10, .15, .24)) * (.55 * exp(-w * w * 70.) + .45 * exp(-w * w * 9.)) * smoothstep(0., .2, glint) * smoothstep(1., .8, glint) * (.4 + fr); }
  vec4 clip = view * (coinOut * vec4(q, 1.));
  gl_FragDepth = clip.z / clip.w * .5 + .5;
  gl_FragColor = vec4(mist(col, (coinOut * vec4(q, 1.)).xyz), 1.);
}`,
  }),
);
body.frustumCulled = false;
body.renderOrder = 2;
clear.add(body);
export { body };

// The sun goes through a fine net over the ice. Where the net is drawn together on the palm it is bright.
const net = new THREE.PlaneGeometry(HALF * 2, HALF * 2, 200, 200);
const cast = (fragmentShader, defines) =>
  new THREE.Mesh(net, new THREE.ShaderMaterial({
    uniforms: { ...world, ...coin, eta: { value: 1.31 }, only: { value: new THREE.Vector3(1, 1, 1) } },
    defines,
    vertexShader: `${FIELD} uniform vec3 coinSun; uniform float coinLow, eta; varying vec2 old; varying float thick;
void main(){
  vec2 p = position.xy; vec2 h = round_(p); thick = h.r + h.g;
  vec3 a = vec3(p.x, max(h.r, 0.), p.y), d = -coinSun; float low = coinLow;
  vec2 from = a.xz + d.xz / d.y * (low - a.y);
  old = from;
#ifdef THROUGH
  vec3 e = refract(d, normalAt(p, true), 1. / eta); float s = (h.r + h.g) / max(-e.y, .2);
  vec3 b = a + e * s; vec2 g = round_(b.xz); b = a + e * max(.0, (a.y + max(g.g, -.05)) / max(-e.y, .2));
  vec3 m = normalAt(b.xz, false); vec3 f = refract(e, -m, eta); if (dot(f, f) < .01) thick = -1.;
  from = b.xz + f.xz / min(f.y, -.15) * (low - .05 - b.y);
#endif
  gl_Position = vec4(from / 2.6, 0., 1.);
}`,
    fragmentShader,
    side: THREE.DoubleSide,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor,
  }));
const mask = cast("varying vec2 old; varying float thick; void main(){ gl_FragColor = vec4(0., 0., 0., smoothstep(-.01, .03, thick)); }", {});
const bent = [[1.296, 1, 0, 0], [1.31, 0, 1, 0], [1.33, 0, 0, 1]].map(([eta, r, g, b]) => {
  const one = cast(`varying vec2 old; varying float thick; uniform vec3 only; uniform float kept;
void main(){ if (thick < .004) discard; vec2 x = dFdx(old), y = dFdy(old); float px = 5.2 / 512.;
  float much = min(abs(x.x * y.y - x.y * y.x) / (px * px), 9.);
  vec3 tint = mix(vec3(.93, .98, 1.), mix(vec3(1.42, .96, .40), vec3(.34, .66, 1.35), smoothstep(.72, 1.05, length(old))), kept) * exp(-thick * .25);
  gl_FragColor = vec4(only * tint * much * .97, 0.); }`, { THROUGH: 1 });
  one.material.uniforms.eta.value = eta;
  one.material.uniforms.only.value.set(r, g, b);
  return one;
});
const light = new THREE.Scene();
light.add(mask, ...bent);
for (const one of light.children) one.frustumCulled = false;
const down = new THREE.Camera();
export function castLight(renderer) {
  renderer.setRenderTarget(caustic);
  renderer.clear();
  renderer.render(light, down);
}

const up = new THREE.Vector3(0, 1, 0);
const spin = new THREE.Quaternion();
/** Puts the coin somewhere: its lowest side touches `at`, it leans by `lean` and is turned by `turn`. */
export function putCoin(at, lean, turn, size = 1) {
  const low = ice.low;
  body.quaternion.setFromUnitVectors(up, lean).multiply(spin.setFromAxisAngle(up, turn));
  body.scale.setScalar(size);
  body.position.copy(lean).multiplyScalar(low * size).add(at);
  body.updateMatrixWorld();
  coin.coinOut.value.copy(body.matrixWorld);
  world.coinIn.value.copy(body.matrixWorld).invert();
  world.coinSun.value.copy(world.sun.value).transformDirection(world.coinIn.value);
  world.coinLow.value = -low;
}
