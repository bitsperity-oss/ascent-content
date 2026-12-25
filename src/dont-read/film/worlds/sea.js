// The sea stands in the word up to the middle. It sloshes, runs over the edge, down the page, and takes the ink with it.
import { pass, THREE, VERTEX, world } from "../stage.js";
import { PAPER, paper } from "../page.js";
import { createPortal } from "./portal.js";

const SEE = `
uniform float surge;
float sharp(float x){ float s = .5 + .5 * sin(x); return 1. - sqrt(1. - s * .999); }
float swell(vec2 p){
  vec2 q = p + (texture2D(noise, p * .05 + time * .004).rg - .5) * .9;
  float a = sharp(q.y * 2.6 + q.x * .5 + time * 1.15) * .62;
  a += sharp(q.y * 4.7 - q.x * 2.3 + time * 1.7) * .25;
  a += sharp(q.y * 7.3 + q.x * 5.1 + time * 2.3) * .13;
  return a;
}
float ripple(vec2 p){ return texture2D(noise, p * .21 + vec2(time * .021, time * .034)).r * .6 + texture2D(noise, p * .53 - vec2(time * .043, -time * .03)).g * .4; }
float sea(vec2 p){ return swell(p) * .20 + ripple(p) * .055; }
const vec3 SUNWAY = normalize(vec3(.30, .16, -1.));
vec3 air(vec3 d){
  float y = max(d.y, 0.); float s = max(dot(d, SUNWAY), 0.);
  vec3 c = mix(vec3(.80,.36,.17), vec3(.30,.27,.38), smoothstep(0., .22, y)); c = mix(c, vec3(.03,.12,.30), smoothstep(.12, .75, y));
  vec2 q = d.xz / (y + .16); float cloud = smoothstep(.46, .82, texture2D(noise, q * .055 + time * .0015).r * .7 + texture2D(noise, q * .16).g * .3);
  c = mix(c, mix(vec3(.24,.15,.24), vec3(1.0,.42,.22), pow(s, 3.)), cloud * .72 * smoothstep(.01, .10, y));
  c += vec3(1.8,.85,.35) * pow(s, 14.) * .22 + vec3(5.,3.2,1.5) * smoothstep(.9990, .9995, s);
  return c;
}
float line_(float x){ return -.24 + surge * .20 + sin(x * 2.1 + time * 1.3) * .035 * (1. + surge) + sin(x * 4.9 - time * 2.2) * .016 + sin(x * 11. + time * 3.7) * .005 + x * sin(time * .9) * .07; }
/** A whale from the side, long 2, head to the left. */
float whale(vec2 p, float w){
  float u = clamp((p.x + 1.) * .5, 0., 1.);
  float bend = sin(w - u * 2.6) * .10 * u * u + .03 * u; p.y -= bend;
  float half_ = .205 * pow(sin(pow(u, .52) * PI), .8) * (1. - .28 * u) + .012 * (1. - u);
  float d = abs(p.y + .035 * sin(u * 3.)) - half_;
  if (p.x < -1.) d = length(p + vec2(1., 0.)); d = max(d, p.x - 1.);
  vec2 f = p - vec2(.98, 0.); float lift = sin(w - 2.7) * .5; f = turn(-lift * .6) * f; float fluke = max(abs(f.x - .10) - .10 + abs(f.y) * .16, abs(f.y) - .19 * smoothstep(-.02, .2, f.x)); d = min(d, fluke);
  vec2 g = turn(.75 + .12 * sin(w * .7)) * (p - vec2(-.42, -.13)); d = min(d, max(abs(g.y) - .055 * (1. - g.x * 2.), max(-g.x, g.x - .44)));
  vec2 k = p - vec2(.38, .11); d = min(d, max(abs(k.x - k.y * .7) - .06 + k.y * .7, max(-k.y - .03, k.y - .07)));
  return d;
}
vec3 seen(vec2 h, vec3 ray){
  float line = line_(h.x), up = h.y - line; vec3 c;
  vec3 e = vec3(-ray.xy / ray.z * -.9 + vec2(0., .50), 1.15);
  vec3 rd = normalize(vec3(h - e.xy, -e.z));
  if (up > 0.) {
    c = air(rd); vec3 p = vec3(h.x, h.y - line, 0.); float t_ = 0., last = 0.; bool hit = false;
    if (rd.y < .07) {
      for (int k = 0; k < 46; k++) { vec3 q = p + rd * t_; float gap = q.y - (sea(q.xz * 1.6) - .10) * smoothstep(0., .5, -q.z); if (gap < .002 * (1. + t_)) { hit = true; break; } last = t_; t_ += max(gap * .62, .008 + t_ * .012); if (t_ > 26.) break; }
      if (!hit && rd.y < 0.) { hit = true; t_ = min(-p.y / rd.y, 26.); }
      if (hit) {
        vec3 q = p + rd * t_; vec2 w = q.xz * 1.6; float e2 = .012 + t_ * .006, m = sea(w);
        vec3 n = normalize(vec3(m - sea(w + vec2(e2, 0.)), e2 / 1.15, m - sea(w + vec2(0., e2))));
        n = normalize(mix(n, vec3(0., 1., 0.), smoothstep(4., 26., t_) * .7));
        float fres = .03 + .97 * pow(1. - max(dot(n, -rd), 0.), 5.);
        vec3 r = reflect(rd, n); r.y = abs(r.y) + .02;
        float top = smoothstep(.05, .17, m), glassy = pow(max(dot(rd, SUNWAY) * .5 + .5, 0.), 3.);
        vec3 body = vec3(.004,.060,.078) + vec3(.02,.42,.34) * top * (.25 + glassy * .75);
        c = mix(body, air(normalize(r)), fres * .85);
        c += vec3(6.,3.4,1.5) * pow(max(dot(normalize(r), SUNWAY), 0.), 420.) + vec3(1.6,.8,.35) * pow(max(dot(normalize(r), SUNWAY), 0.), 26.) * .20;
        float foam = smoothstep(.62, .86, swell(w) + (ripple(w * 3.) - .5) * .55); c = mix(c, vec3(1.05,.88,.80), foam * .75 * exp(-t_ * .10));
        c = mix(c, air(normalize(vec3(rd.x, .012, rd.z))), 1. - exp(-t_ * t_ * .006));
      }
    }
  } else {
    float deep = -up; vec3 to = rd;
    c = mix(vec3(.045,.40,.40), vec3(.006,.10,.17), smoothstep(0., .7, deep)); c = mix(c, vec3(.002,.022,.06), smoothstep(.5, 1.5, deep));
    // Shafts of sun
    float a = (h.x - .35 + to.x * .3) / (deep + 1.15); float shaft = texture2D(noise, vec2(a * .33 + time * .008, time * .012)).r * texture2D(noise, vec2(a * .9 - time * .013, .3)).g;
    c += vec3(.55,.95,.72) * smoothstep(.18, .62, shaft) * exp(-deep * 1.35) * .5;
    // The whale comes past, far in there.
    float go = mod(t * .085 + .18, 1.6); vec2 w = (h - vec2(1.75 - go * 2.9 + to.x * .4, -.52 + sin(t * .4) * .04)) / .66; w = turn(.06 + .05 * sin(t * .5)) * w; float d = whale(w, t * 1.5);
    float body = smoothstep(.02, -.02, d); float lightOn = smoothstep(-.16, .17, w.y) ;
    float dapple = texture2D(noise, w * .35 + time * .02).g * texture2D(noise, w * .5 - time * .027).r;
    vec3 skin = mix(vec3(.10,.30,.36), vec3(.012,.075,.115), smoothstep(-.10, .02, w.y)) + vec3(.35,.75,.65) * lightOn * smoothstep(.14, .42, dapple) * .55 + vec3(.2,.6,.6) * smoothstep(-.05, 0., d) * .16 * lightOn;
    c = mix(c, mix(skin, c, .26), body);
    // Small ones, and silver
    for (int k = 0; k < 14; k++) { float s = float(k); vec2 q = h - vec2(mod(s * .37 + time * .10 * (1. + .3 * hash(vec2(s, 2.))), 2.6) - 1.3, -.30 - .28 * hash(vec2(s, 1.)) + .03 * sin(time * 2. + s) ); q.x += .02 * sin(time * 9. + s + q.x * 40.) * q.x; float f = max(abs(q.y) - .012 * (1. - pow(abs(q.x) / .05, 2.)), abs(q.x) - .05); c = mix(c, vec3(.75,1.05,1.) * (.4 + .6 * step(0., sin(time * 3. + s * 2.))), smoothstep(.004, -.004, f) * .8 * exp(-deep * .6)); }
    // Air in it
    for (int k = 0; k < 9; k++) { float s = float(k), y = fract(hash(vec2(s, 7.)) + time * (.10 + .09 * hash(vec2(s, 3.)))); vec2 q = h - vec2(hash(vec2(s, 9.)) * 2. - 1. + sin(time * 3. + s) * .012, line - (1. - y) * 1.1); float r = .010 + .014 * hash(vec2(s, 5.)); float b = length(q) - r; c += vec3(.8,1.,.95) * (smoothstep(.005, 0., abs(b)) * .5 + smoothstep(r * .5, 0., length(q - vec2(-r, r) * .35)) * .9); }
    c += vec3(.8,1.,.9) * exp(-deep * 26.) * .7;
  }
  c = mix(c, vec3(1.7,1.75,1.6), smoothstep(.013, .0, abs(up)) * .8);
  return c * 1.02;
}`;

const SIZE = [384, 512];
export function createSea(i, word, page) {
  const surge = { value: 0 };
  const { mesh, uniforms } = createPortal(i, word, SEE, { surge });
  const options = { type: THREE.HalfFloatType, depthBuffer: false };
  let [now, next] = [0, 1].map(() => new THREE.WebGLRenderTarget(...SIZE, options));
  const ink = new THREE.WebGLRenderTarget(...SIZE, { depthBuffer: false });
  const step = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: { ...uniforms, before: { value: null }, ink: { value: ink.texture }, dt: { value: 1 / 60 }, pour: { value: 0 }, water: { value: null } },
    vertexShader: VERTEX,
    fragmentShader: `varying vec2 uv_; uniform sampler2D before, ink; uniform float dt, pour, surge; ${PAPER}
void main(){
  vec2 p = pool.xy + (uv_ * 2. - 1.) * pool.zw, one = 1. / vec2(textureSize(before, 0)), em = .5 / pool.zw;
  vec4 s = texture2D(before, uv_);
  float above = texture2D(before, uv_ + vec2(0., 2.5) * one).r, h = max(s.r, above);
  float rough = texture2D(noise, p * .10).r * .7 + texture2D(noise, p * .37).g * .3;
  // Thin water sticks to the paper, thick water runs, and it looks for the smooth way.
  float fast = 9.5 * smoothstep(.03, .42, h) * (.35 + 1.1 * rough);
  vec2 slope = vec2(texture2D(before, uv_ + vec2(2.5, 0.) * one).r - texture2D(before, uv_ - vec2(2.5, 0.) * one).r, 0.);
  float lean = texture2D(noise, p * .10 + vec2(.02, 0.)).r - texture2D(noise, p * .10 - vec2(.02, 0.)).r;
  vec2 v = vec2(-slope.x * 5.5 - lean * 7. * smoothstep(.05, .3, h), -fast);
  vec4 b = texture2D(before, uv_ - v * dt * em);
  vec4 soft = (texture2D(before, uv_ + vec2(1.5, 0.) * one) + texture2D(before, uv_ - vec2(1.5, 0.) * one) + texture2D(before, uv_ + vec2(0., 1.5) * one) + texture2D(before, uv_ - vec2(0., 1.5) * one)) * .25;
  float water_ = mix(b.r, soft.r, .035), dye = mix(b.g, soft.g, .02 * smoothstep(.02, .2, h));
  float d = outside(p, ${i}); vec2 q = p - holeAt[${i}].xy;
  float low = smoothstep(-.1, -.55, q.y / holeAt[${i}].z) * smoothstep(.55, .0, abs(d - .1)) * step(-.5, d);
  water_ += pour * low * dt * (2.2 + 5. * smoothstep(.35, .8, texture2D(noise, vec2(p.x * .09 + time * .02, time * .05)).r));
  water_ = max(water_ - dt * (.018 + .02 * water_ + .5 * smoothstep(.34, .06, uv_.y)), 0.);
  float word = texture2D(ink, uv_).r, left = s.b, take = min(left, dt * 1.1 * smoothstep(.04, .3, water_));
  dye += take * word * 5.5; left -= take;
  dye *= 1. - dt * .06 * smoothstep(.1, .4, water_);
  gl_FragColor = vec4(min(water_, 1.4), dye, left, max(s.a - dt * .012, smoothstep(.01, .10, water_)));
}`,
  });
  let isReady = false;
  let owed = 0;
  let t = 0;
  function ready() {
    isReady = true;
    paper.pool.value.set(word.x, word.y - word.radius * 0.5 - 4.5, 10.5, 14);
    page.printInto(ink, paper.pool.value.toArray());
    const fresh = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: VERTEX, fragmentShader: "void main(){ gl_FragColor = vec4(0., 0., 1., 0.); }" });
    pass(fresh, now);
    pass(fresh, next);
  }
  return {
    parts: [mesh],
    light: [0.5, 0.95, 0.95],
    get surge() { return surge.value; },
    /** `force` from 0 to 1: how much it wants out. */
    tick(dt, force) {
      if (!isReady) ready();
      t += dt;
      uniforms.t.value = t;
      const swell = Math.max(0, Math.sin(t * 1.25 - 0.9)) ** 3;
      surge.value += (force * (0.5 + 2.4 * swell) - surge.value) * Math.min(1, dt * 3.2);
      step.uniforms.pour.value = Math.max(0, surge.value - 0.55) * 1.9;
      owed = Math.min(owed + dt, 0.06);
      while (owed > 1 / 60) {
        owed -= 1 / 60;
        step.uniforms.before.value = now.texture;
        pass(step, next);
        [now, next] = [next, now];
      }
      paper.water.value = now.texture;
      paper.wet.value = 1;
      void world;
    },
  };
}
