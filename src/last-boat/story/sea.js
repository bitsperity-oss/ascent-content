// The water: a net that is fine near the eye, with waves that hands, boats and rocks have a say in.
import * as THREE from "three";
import { rocks } from "./things.js";
import { GLSL, LIGHTS, scene, world } from "./stage.js";

const WAVES = [[0.18, 0.26, 17, 1.0], [-0.09, 0.2, 11, 0.62], [0.3, -0.05, 7.3, 0.34], [-0.24, 0.3, 4.6, 0.2]].map(([x, z, long, high]) => {
  const l = Math.hypot(x, z);
  const k = (Math.PI * 2) / long;
  return { x: (x / l) * k, z: (z / l) * k, w: Math.sqrt(9.8 * k) * 0.62, high: high * 0.42 };
});
export const swell = { value: 1 };
export function seaAt(x, z, time) {
  return WAVES.reduce((sum, { x: kx, z: kz, w, high }) => sum + Math.sin(kx * x + kz * z + w * time) * high, 0) * swell.value * Math.min(1, Math.max(0.3, (14 - z) / 30));
}

const shape = new THREE.PlaneGeometry(1, 1, 200, 260);
const { position } = shape.attributes;
for (let i = 0; i < position.count; i++) {
  const v = 0.5 - position.getY(i);
  const z = 26 - 430 * v ** 2.1 - 30 * v;
  position.setXYZ(i, position.getX(i) * (130 + (26 - z) * 1.6), 0, z);
}
const f = (n) => n.toFixed(5);
export const sea = new THREE.ShaderMaterial({
  side: THREE.DoubleSide,
  uniforms: { ...world, swell, rocks: { value: rocks.map(() => new THREE.Vector4()) }, wake: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) } },
  vertexShader: `uniform float time, swell; varying vec3 at; varying vec2 lean;
void main(){ vec3 p = position; float s = 0.; vec2 g = vec2(0.); float a;
${WAVES.map(({ x, z, w, high }) => `a = ${f(x)} * p.x + ${f(z)} * p.z + ${f(w)} * time; s += sin(a) * ${f(high)}; g += vec2(${f(x)}, ${f(z)}) * cos(a) * ${f(high)};`).join("\n")}
float calm = swell * clamp((14. - p.z) / 30., .3, 1.); p.y = s * calm; lean = g * calm; at = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
  fragmentShader: `varying vec3 at; varying vec2 lean; uniform vec4 rocks[${rocks.length}], wake[6]; uniform float swell;
${GLSL}
void main(){
  vec3 to = eye - at; float far = length(to); to /= far;
  vec2 p = at.xz; float fine = 1. / (1. + far * .016);
  vec2 a = p * vec2(.018, .030) + time * vec2(.006, .011), b = p * vec2(.047, .078) - time * vec2(.010, .017), d = p * vec2(.15, .22) + time * vec2(.03, .021);
  vec2 g = (texture2D(noise, a).rg - .5) * .62 + (texture2D(noise, b).gb - .5) * .46 + (texture2D(noise, d).br - .5) * .30 * fine;
  g *= .55 + .45 * swell; vec3 n = normalize(vec3(-lean.x - g.x, 1., -lean.y - g.y));
  vec3 flatN = normalize(vec3(n.x * .4, 1., n.z * .4));
  float edge = pow(1. - max(dot(n, to), 0.), 4.);
  vec3 r = reflect(-to, n); r.y = abs(r.y);
  vec3 deep = mix(vec3(.004,.016,.020), vec3(.030,.075,.095), dawn);
  vec3 c = deep * (1. + lean.y * 1.4) + skyAt(normalize(r + vec3(0., .05, 0.))) * (.07 + .85 * edge);
  if (dawn > .01) c += dawn * vec3(1.5, .62, .22) * pow(max(dot(normalize(vec3(r.x, r.y * .5, r.z)), SUN), 0.), 130.);
  // Every light lies on the water as a long broken path.
  for (int i = 0; i < ${LIGHTS}; i++) {
    vec3 v = lightAt[i] - at; float l = length(v); v /= l;
    vec3 q = normalize(vec3(r.x, r.y * .62, r.z)); vec3 u = normalize(vec3(v.x, v.y * .62, v.z));
    c += lightIs[i] * (pow(max(dot(q, u), 0.), 170.) * mix(.48, .16, dawn) / (1. + l * .045) + .030 * max(dot(n, v), 0.) / (.6 + l * l * .05));
  }
  float cone; vec3 pool = lampOn(at, n, cone);
  vec3 v = normalize(lampAt - at);
  c += pool * (vec3(.20,.22,.17) * (.6 + 1.2 * smoothstep(-.1, .25, g.x + g.y)) + .55 * pow(max(dot(normalize(v + to), n), 0.), 22.) + .10 * smoothstep(.0, .5, g.x + g.y + .1));
  c += LAMP * lamp * pow(max(dot(normalize(vec3(r.x, r.y * .5, r.z)), normalize(vec3(v.x, v.y * .5, v.z))), 0.), 90.) * .16;
  // Foam where the sea meets stone, on the crests and behind the boats.
  float speck = n2(p * .33 + time * .013) * .55 + n2(p * .90 - time * .021) * .45, foam = 0.;
  for (int i = 0; i < ${rocks.length}; i++) {
    vec2 q = (p - rocks[i].xy) / vec2(1., .8); float o = length(q) - rocks[i].z * (.93 + .16 * n2(q * .05 + float(i) * .3)) - lean.y * 2.2;
    foam += smoothstep(2.6, .0, o) * smoothstep(.40, .72, speck + .22 * sin(o * 2.6 + time * 1.3) * smoothstep(3., 0., o));
  }
  float shore = smoothstep(9.5, 14., p.y + (n2(vec2(p.x * .02, .5)) - .5) * 7.);
  foam += shore * smoothstep(.46, .72, speck + .16 * sin(p.y * 1.7 - time * 1.1)) * .8;
  foam += smoothstep(.16, .42, -lean.y + (speck - .5) * .5) * .5 * swell;
  for (int i = 0; i < 6; i++) {
    vec2 q = p - wake[i].xy; float s = sin(wake[i].z), k = cos(wake[i].z);
    vec2 w = vec2(q.x * k - q.y * s, -(q.x * s + q.y * k)); // x to the side, y behind the stern
    float go = wake[i].w; if (w.y > -3.4 && w.y < 26.) { float spread = .9 + max(w.y, 0.) * .20; foam += go * exp(-pow((abs(w.x) - spread) / (.35 + max(w.y, 0.) * .05), 2.)) * exp(-max(w.y, 0.) * .10) * smoothstep(.25, .65, speck) * 1.2; }
  }
  vec3 white = vec3(.60,.66,.68) * lit(at, flatN);
  c = mix(c, white * 1.15, clamp(foam, 0., 1.) * .78);
  if (ring.w > 0.) { float o = length(p - ring.xy) - ring.z; c += vec3(1.,.72,.38) * exp(-o * o * .30) * ring.w * (.16 + .5 * speck * speck); }
  gl_FragColor = vec4(c, 1.);
}`,
});
const water = new THREE.Mesh(shape, sea);
water.frustumCulled = false;
scene.add(water);
