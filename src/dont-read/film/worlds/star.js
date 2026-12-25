// A star is behind the page. First it shines through the paper, then it is there, and the letters around it go up as sparks.
import { THREE, world } from "../stage.js";
import { PAPER, paper } from "../page.js";
import { createPortal } from "./portal.js";

const SEE = `
float cells(vec2 p){ vec2 w = vec2(texture2D(noise, p * .7 + time * .010).r, texture2D(noise, p * .7 - time * .012).g) - .5; float a = texture2D(noise, p + w * .16).b, b = texture2D(noise, p * 2.6 + w * .22 + time * .006).r; return a * .62 + b * .38; }
vec3 seen(vec2 h, vec3 ray){
  vec2 q = h * 1.02 - ray.xy / ray.z * -.35; float r = length(q), a = atan(q.y, q.x); vec3 c = vec3(.05,.010,.003);
  const float R = .66;
  // Corona: threads of gas that stand out from the edge and sway.
  float x = max(r - R, 0.); float thread = texture2D(noise, vec2(a / 6.2832 * 3., r * .35 - time * .030)).r * .6 + texture2D(noise, vec2(a / 6.2832 * 8. + .3, r * .5 - time * .05)).g * .4;
  c += (vec3(3.2,1.05,.22) * exp(-x * 9.) + vec3(1.1,.26,.05) * exp(-x * 3.4)) * (.25 + 1.5 * thread * thread);
  // Arches that rise and fall back
  for (int k = 0; k < 4; k++) { float s = float(k); float at_ = s * 1.7 + .5 + .1 * sin(time * .11 + s); vec2 o = vec2(cos(at_), sin(at_)) * R; vec2 d = (q - o); float grow = .5 + .5 * sin(time * (.23 + .05 * s) + s * 2.2); float rad = .085 + .13 * grow; vec2 f = vec2(dot(d, vec2(-sin(at_), cos(at_))), dot(d, vec2(cos(at_), sin(at_)))); f.y *= .72; float e = abs(length(f) - rad); float w = texture2D(noise, vec2(atan(f.y, f.x) * .4 - time * .05, s * .3)).r; c += vec3(3.4,.85,.20) * exp(-e * (46. - 18. * w)) * step(-.03, f.y) * (.4 + w) * grow; }
  if (r < R) { float z = sqrt(R * R - r * r) / R; vec3 n = vec3(q / R, z); n.xz = turn(time * .035) * n.xz; vec2 m = vec2(atan(n.x, n.z), asin(clamp(n.y, -1., 1.))) * .52;
    float g = cells(m), big = texture2D(noise, m * .28 + .1).r; float spot = smoothstep(.70, .80, big);
    float t_ = g * 1.05 + .16 - spot * .55 + pow(z, .6) * .18; vec3 s = mix(vec3(.50,.045,.004), vec3(2.6,.62,.06), smoothstep(.25, .58, t_)); s = mix(s, vec3(4.2,1.7,.34), smoothstep(.55, .85, t_)); s += vec3(4.,2.4,.9) * smoothstep(.86, 1.05, t_);
    s *= .46 + .40 * z; s += vec3(2.8,.75,.12) * pow(1. - z, 2.2) * .9; c = mix(c, s, smoothstep(R, R - .012, r)); }
  return c * (.25 + .75 * life) * vec3(.40,.36,.34);
}`;

export function createStar(i, word, page, loose) {
  const { mesh, uniforms } = createPortal(i, word, SEE);
  // Light that stands in the air in front of the hole
  const beams = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    uniforms: { ...uniforms, strong: { value: 0 } },
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `varying vec2 q; void main(){ q = position.xy * 2.; vec3 at = vec3(${word.x.toFixed(4)}, ${word.y.toFixed(4)}, 3.) + vec3(position.xy * ${(word.radius * 9).toFixed(3)}, 0.); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragmentShader: `varying vec2 q; uniform float strong, time; uniform sampler2D noise;
void main(){ float r = length(q), a = atan(q.y, q.x) / 6.2832; float s = texture2D(noise, vec2(a * 2., time * .012)).r * texture2D(noise, vec2(a * 5. + .2, -time * .02)).g; s = smoothstep(.12, .55, s);
 float f = smoothstep(1., .1, r) * smoothstep(.13, .26, r); gl_FragColor = vec4(vec3(1.2,.55,.18) * s * f * f * strong * .20, 1.); }`,
  }));
  beams.frustumCulled = false;
  beams.renderOrder = 20;
  const MANY = 190;
  const wanted = page.letters
    .map((letter, k) => ({ k, letter, far: Math.hypot((letter.x - word.x) / 1.2, letter.y - word.y) }))
    .filter(({ far, letter }) => letter.size === 1 && far > word.radius * 0.95)
    .sort((a, b) => a.far - b.far)
    .slice(0, MANY * 2)
    .filter(() => Math.random() < 0.6)
    .slice(0, MANY)
    .map(({ k, letter, far }, n) => ({ k, letter, n, start: 2.2 + (far - word.radius) * 0.62 + Math.random() * 1.6, side: Math.random() * 2 - 1, fast: 0.7 + Math.random() * 0.8, spin: Math.random() * 9 }));
  const first = loose.take(MANY);
  let t = 0;
  let sparks = 0;
  const [q, e] = [new THREE.Quaternion(), new THREE.Euler()];
  return {
    parts: [mesh, beams],
    light: [1.0, 0.42, 0.13],
    get sparks() { return sparks; },
    onSpark: () => {},
    /** `before` 0 to 1: how much it shines through while the page is still whole. `strong`: how hot the page gets. */
    tick(dt, open, before, strong) {
      mesh.visible = open > 0;
      beams.visible = strong > 0.01;
      const flicker = 1 + 0.05 * Math.sin(world.time.value * 13) * Math.sin(world.time.value * 7.3);
      paper.heat.value.set(word.x, word.y, Math.max(before * 0.5, strong * 0.72) * flicker, word.radius * (0.5 + 0.35 * before + 0.62 * strong * Math.min(1, t / 4)));
      if (open <= 0) return;
      t += dt;
      uniforms.t.value = t;
      uniforms.life.value = Math.min(1, t / 1.6);
      beams.material.uniforms.strong.value = strong * Math.min(1, t / 2) * flicker;
      for (const one of wanted) {
        const s = (t - one.start) / 3.4;
        if (s < 0 || one.isMissing) continue;
        if (s > 1 || strong < 0.02) {
          if (one.isGone) loose.hide(first + one.n);
          if (s > 1) continue;
          if (!one.isGone) continue;
        }
        if (!one.isGone) {
          if ((one.isMissing = page.isGone(one.k))) continue;
          one.isGone = true;
          sparks++;
          page.more.setY(one.k, 1);
          page.more.needsUpdate = true;
          this.onSpark(sparks, one.letter.x);
        }
        const up = s * s * 9 * one.fast + s * 2;
        const wind = Math.sin(s * 5 + one.spin) * 1.1 * s + one.side * s * 2.4;
        e.set(s * 5 * one.fast + 0, s * 4 * one.side, s * 6 * one.side);
        loose.set(first + one.n, one.letter.x + 0.25 + wind, one.letter.y + 0.25 + up, 0.3 + s * 5.5 * one.fast, 1 - s * 0.55, q.setFromEuler(e), one.letter.cell, 0, 1 - Math.max(0, s - 0.65) / 0.35, 1.7 - s * 1.5);
      }
    },
  };
}
