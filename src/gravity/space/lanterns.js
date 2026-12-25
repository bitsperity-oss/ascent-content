// The people of the disk: thousands of small lanterns, each on its own way round. Every one is drawn where its bent light is seen,
// and once more where its light arrives after it went round the other side.
import * as THREE from "three";
import { LENS, space } from "./optics.js";

export const swarm = {
  ...space,
  spun: { value: 0 },
  /** 0: nobody yet, 1: all are there. */
  come: { value: 0 },
  /** 0 to 1: everything falls into the middle. */
  fall: { value: 0 },
  inner: { value: 3 },
  shake: { value: 0 },
  glow: { value: 1 },
  /** A ring of brightness that runs outwards: its radius and its strength. */
  wave: { value: new THREE.Vector2(0, 0) },
};

/** A lantern on a square: at from -1 to 1, wide = its size in pixels. */
export const LANTERN = `
vec3 lantern(vec2 q, float wide, vec3 tint, float soft){
  float r = length(q);
  vec3 halo = tint * (exp(-r * r * 26.) * 1.1 + max(0., exp(-r * 5.2) - .0055) * .34);
  float detail = smoothstep(9., 26., wide) * (1. - soft);
  if (detail < .01) return halo + (tint + vec3(.3, .22, .12) * dot(tint, vec3(.4))) * exp(-r * r * 60.) * 1.1;
  vec2 b = q * 3.6; float x = b.x, y = b.y;
  float half_ = .52 + .10 * sqrt(max(0., 1. - y * y));
  float px = 7.2 / wide;
  float glass = (1. - smoothstep(half_ - px, half_ + px, abs(x))) * (1. - smoothstep(.72 - px, .72 + px, abs(y)));
  float cap = (1. - smoothstep(.40 - px, .40 + px, abs(x) + max(0., abs(y) - .74) * 1.2)) * smoothstep(.70 - px, .70 + px, abs(y)) * (1. - smoothstep(.90 - px, .90 + px, abs(y)));
  float ribs = smoothstep(.05 + px, .05, abs(abs(x) - .30)) * .55 + smoothstep(.04 + px, .04, abs(abs(x) - half_)) * .6;
  float flame = exp(-dot(vec2(x * 2.6, (y + .22) * 1.9), vec2(x * 2.6, (y + .22) * 1.9)));
  vec3 lamp = tint * (.55 + .7 * exp(-dot(b, b) * 1.4)) + (tint * .8 + vec3(.25, .17, .08) * dot(tint, vec3(.4))) * flame * 2.6;
  lamp *= 1. - ribs * .8;
  float grip = smoothstep(.035 + px, .035, abs(length(b - vec2(0., .92)) - .26)) * step(.86, y);
  vec3 c = halo * (1. - glass) * (1. - cap * .9) + lamp * glass + tint * .10 * (cap + grip);
  return mix(halo, c, detail);
}`;

export function createSwarm(count) {
  const seeds = new Float32Array(count * 4);
  const more = new Float32Array(count * 4);
  let seed = 5;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < count; i++) {
    let r;
    do r = 3.12 + 9.4 * random() ** 1.35;
    while (random() > 0.45 + 0.55 * Math.sin(r * 4.1 + Math.sin(r * 1.7) * 2) ** 2);
    seeds.set([r, random() * Math.PI * 2, i / count, random()], i * 4);
    more.set([(random() + random() + random() - 1.5) * 0.030 * r, 0.62 + random() ** 3 * 0.85, random(), random()], i * 4);
  }
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.setAttribute("seed", new THREE.InstancedBufferAttribute(seeds, 4));
  geometry.setAttribute("more", new THREE.InstancedBufferAttribute(more, 4));
  geometry.instanceCount = count;
  const group = new THREE.Group();
  for (const second of [0, 1]) {
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        uniforms: { ...swarm, second: { value: second } },
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `
attribute vec4 seed, more; uniform float spun, come, fall, inner, second, time, shake, glow; uniform vec2 screen, wave;
varying vec2 at; varying vec3 tint; varying float wide, soft;
${LENS}
void main(){
  float k = clamp((come * 1.25 - seed.z) / .25, 0., 1.); float e = 1. - pow(1. - k, 2.2);
  float down = clamp(fall * 1.7 - more.w * .7, 0., 1.); down *= down;
  float r = mix(46., seed.x, e) * (1. - down * .97);
  float a = seed.y + spun / pow(seed.x, 1.5) - pow(1. - e, .8) * 5.4 + down * 9.;
  float y = more.x * mix(5., 1., e) * (1. - down) + sin(time * (.5 + more.z) + seed.y * 7.) * .012 * r;
  r *= 1. + shake * .075 * sin(a * 3. + time * 9. + seed.w * 6.);
  y += shake * .16 * sin(a * 5. - time * 13. + seed.w * 3.);
  vec3 p = vec3(cos(a) * r, y, sin(a) * r);
  float angle, phi; vec3 axis; vec3 d = see(p, second, angle, axis, phi);
  float away = max(length(p - eye), .5);
  vec4 middle = projectionMatrix * viewMatrix * vec4(eye + d * away, 1.);
  // Which way the light left decides how bright it is: the exact shift for a thing on a circle.
  float far = length(eye), b = far * sin(angle) / sqrt(1. - heavy / far), orbit = sqrt(heavy * .5) / pow(max(r, inner), 1.5);
  float shift = sqrt(max(1. - 1.5 * heavy / max(r, inner), .05)) / max(1. - orbit * b * -axis.y * -1., .3);
  float size = .125 * more.y;
  float blur = clamp((5.2 - away) / 4.2, 0., 1.) * .30;
  float scale = projectionMatrix[1][1] * screen.y * .5 / away;
  wide = size * 2. * scale; soft = smoothstep(.02, .10, blur);
  float full_ = (size * 2. + blur * .55) * scale, least = max(full_, second > .5 ? 2.2 : 3.);
  float power = pow(size * 2. * scale / least, 2.) * (soft > 0. ? 1.7 : 1.);
  float heat = clamp(pow(inner / max(r, inner), .55) * shift * .82 + (seed.w - .5) * .34, 0., 1.35);
  tint = mix(vec3(.95, .20, .025), vec3(1., .47, .12), smoothstep(.2, .62, heat));
  tint = mix(tint, vec3(1., .80, .52), smoothstep(.62, 1.2, heat));
  float flicker = .86 + .14 * sin(time * (2. + more.z * 5.) + seed.y * 40.);
  tint *= power * pow(shift, 2.) * flicker * (.95 + .25 * smoothstep(8., 3., r)) * smoothstep(0., .06, k) * (1. - smoothstep(.75, 1., down)) * glow;
  tint *= 1. + wave.y * 5. * exp(-pow((r - wave.x) * .55, 2.)) + shake * .5 * sin(a * 7. + time * 21.);
  if (second > .5) {
    // The second picture is squeezed against the edge of the shadow: as much smaller, as much darker.
    float close = abs(under(phi - .06, r, far) - under(phi, r, far)) / .06 * sin(angle);
    float psi = 6.2831853 - phi, a0 = atan(r * sin(psi), far - r * cos(psi)), a1 = atan(r * sin(psi + .06), far - r * cos(psi + .06));
    float open_ = abs(a1 - a0) / .06 * max(sin(a0), .02);
    tint *= heavy < .05 ? 0. : clamp(close / open_, 0., 1.) * .5;
  }
  at = position.xy;
  middle.xy += position.xy * least * 1.9 / screen * 2. * .5 * middle.w * vec2(1., 1.);
  bool isOut = k <= 0. || angle > 2.2 || away < .55 || max(tint.r, tint.g) < .002;
  gl_Position = isOut ? vec4(2., 2., 2., 1.) : middle;
}`,
        fragmentShader: `varying vec2 at; varying vec3 tint; varying float wide, soft;
${LANTERN}
void main(){
  vec3 c = lantern(at, wide * 1.9, tint, soft);
  // Out of focus: a disc of light with a bright rim.
  float r = length(at); vec3 disc = tint * (smoothstep(.62, .52, r) * (.13 + .12 * smoothstep(.30, .56, r)));
  gl_FragColor = vec4(mix(c, disc, soft), 1.);
}`,
      }),
    );
    mesh.frustumCulled = false;
    group.add(mesh);
  }
  group.setCount = (n) => (geometry.instanceCount = n);
  return group;
}
