// The lights somebody throws, and the few who have a name: Newton's pull, step by step, each with the thread of light it draws behind it.
import * as THREE from "three";
import { LANTERN } from "./lanterns.js";
import { LENS, space } from "./optics.js";

const MANY = 56;
const LONG = 44;
/** The pull of the middle on everybody. With it the lanterns of the disk go round as well: spun grows by its root. */
export const pull = { strength: 14, slow: 1 };

const list = [];
export const guests = list;
let now = 0;
/** state: held (by the hand), free, orbit, led (the film moves it), gone */
export function invite({ at, speed = new THREE.Vector3(), state = "free", tint = [1, 0.62, 0.24], size = 1, light = 1, ring = 3.4 + Math.random() * 4.2, trail = 1, onCatch } = {}) {
  if (list.length >= MANY) list.splice(list.findIndex((one) => one.state === "orbit" && !one.isKept) || 0, 1);
  const one = { p: at.clone(), v: speed.clone(), state, tint, size, light, ring, trail, onCatch, shown: 0, path: [], last: 0, born: now, isCaught: false, closest: 1e9, spin: 1 };
  list.push(one);
  return one;
}
const [a, t] = [new THREE.Vector3(), new THREE.Vector3()];
export function moveGuests(dt, spun) {
  now += dt;
  const strong = pull.strength;
  for (let k = list.length - 1; k >= 0; k--) {
    const one = list[k];
    one.shown += ((one.state === "gone" ? 0 : 1) - one.shown) * (1 - Math.exp(-dt * (one.state === "gone" ? 1.6 : 5)));
    if (one.state === "gone" && one.shown < 0.01) {
      list.splice(k, 1);
      continue;
    }
    if (one.state === "free" || one.state === "gone") {
      const steps = 4;
      const h = (dt * pull.slow) / steps;
      for (let i = 0; i < steps; i++) {
        const r = one.p.length();
        a.copy(one.p).multiplyScalar(-strong / (r * r + 0.5) ** 1.5);
        one.v.addScaledVector(a, h);
        // The dust of the others slows it down and takes it along.
        if (one.state === "free") {
          const near = one.isCaught ? 0.9 : r < 9 ? 0.16 : 0;
          if (near) {
            t.set(-one.p.z, 0, one.p.x).multiplyScalar(Math.sqrt(strong / r) / r);
            // Towards the ring where it belongs
            t.addScaledVector(one.p, ((one.ring - r) / r) * (one.isCaught ? 0.55 : 0));
            one.v.lerp(t, 1 - Math.exp(-h * near));
            one.v.y -= one.p.y * h * 1.5;
          }
        }
        one.p.addScaledVector(one.v, h);
      }
      const r = one.p.length();
      if (one.state === "free") {
        if (!one.isCaught && (r > one.closest + 0.05 || r < 2.4) && one.closest < 11 && now - one.born > 0.3) {
          one.isCaught = true;
          one.onCatch?.(one);
        }
        one.closest = Math.min(one.closest, r);
        if (one.isCaught && Math.abs(r - one.ring) < 0.12 && Math.abs(one.v.dot(one.p)) / r < 0.16) {
          one.state = "orbit";
          one.r = r;
          one.phase = Math.atan2(one.p.z, one.p.x) - spun / r ** 1.5;
        }
        if (r > 30) one.state = "gone";
      }
    } else if (one.state === "orbit") {
      one.r += (one.ring - one.r) * (1 - Math.exp(-dt * 0.6)) * 0;
      const angle = one.phase + spun / one.r ** 1.5;
      one.p.set(Math.cos(angle) * one.r, one.p.y * Math.exp(-dt), Math.sin(angle) * one.r);
    }
    if (now - one.last > 0.022) {
      one.last = now;
      one.path.unshift(one.p.clone());
      if (one.path.length > LONG) one.path.pop();
    }
  }
}

const seat = { at: new Float32Array(MANY * 4), tint: new Float32Array(MANY * 4) };
const quads = new THREE.InstancedBufferGeometry();
quads.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
quads.setIndex([0, 1, 2, 0, 2, 3]);
quads.setAttribute("place", new THREE.InstancedBufferAttribute(seat.at, 4).setUsage(THREE.DynamicDrawUsage));
quads.setAttribute("tone", new THREE.InstancedBufferAttribute(seat.tint, 4).setUsage(THREE.DynamicDrawUsage));
const lamps = new THREE.Mesh(
  quads,
  new THREE.ShaderMaterial({
    uniforms: space,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec4 place, tone; uniform vec2 screen; uniform float time; varying vec2 at; varying vec3 tint; varying float wide;
${LENS}
void main(){
  float angle, phi; vec3 axis; vec3 d = see(place.xyz, 0., angle, axis, phi); float away = max(length(place.xyz - eye), .4);
  vec4 c = projectionMatrix * viewMatrix * vec4(eye + d * away, 1.);
  wide = max(.36 * place.w * projectionMatrix[1][1] * screen.y * .5 / away, 9. * place.w * screen.y / 800.);
  tint = tone.rgb * tone.a * (.93 + .07 * sin(time * 5. + place.w * 40.)); at = position.xy;
  c.xy += position.xy * wide * 3.4 / screen * c.w; gl_Position = tone.a < .004 ? vec4(2., 2., 2., 1.) : c;
}`,
    fragmentShader: `varying vec2 at; varying vec3 tint; varying float wide;
${LANTERN}
void main(){ float r = length(at); gl_FragColor = vec4(lantern(at * 1.8, wide * 1.9, tint, 0.) + tint * (exp(-r * 6.) - .0025) * .10 * step(r, 1.), 1.); }`,
  }),
);
lamps.frustumCulled = false;

const points = new Float32Array(MANY * LONG * 2 * 3);
const nexts = new Float32Array(MANY * LONG * 2 * 3);
const hows = new Float32Array(MANY * LONG * 2 * 4);
const lines = new THREE.BufferGeometry();
for (const [name, data, n] of [["position", points, 3], ["next", nexts, 3], ["how", hows, 4]]) lines.setAttribute(name, new THREE.BufferAttribute(data, n).setUsage(THREE.DynamicDrawUsage));
{
  const index = [];
  for (let g = 0; g < MANY; g++) for (let i = 0; i + 1 < LONG; i++) index.push(...[0, 1, 2, 2, 1, 3].map((k) => (g * LONG + i) * 2 + k));
  lines.setIndex(index);
}
const trails = new THREE.Mesh(
  lines,
  new THREE.ShaderMaterial({
    uniforms: space,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 next; attribute vec4 how; uniform vec2 screen; varying vec4 v;
${LENS}
vec4 put(vec3 p){ float angle, phi; vec3 axis; vec3 d = see(p, 0., angle, axis, phi); return projectionMatrix * viewMatrix * vec4(eye + d * max(length(p - eye), .4), 1.); }
void main(){
  vec4 a = put(position), b = put(next); vec2 d = (b.xy / b.w - a.xy / a.w) * screen; d = length(d) > 1e-3 ? normalize(d) : vec2(1., 0.);
  float w = (1. - how.y) * 3.4 * how.w * screen.y / 800. + .6;
  a.xy += vec2(-d.y, d.x) * how.x * w / screen * 2. * a.w;
  v = vec4(how.x, how.y, how.z, 1.); gl_Position = a;
}`,
    fragmentShader: `varying vec4 v; void main(){ float fade = pow(1. - v.y, 1.8) * v.z; gl_FragColor = vec4(mix(vec3(1., .30, .05), vec3(1., .72, .36), pow(1. - v.y, 3.)) * fade * (1. - v.x * v.x) * 1.5, 1.); }`,
  }),
);
trails.frustumCulled = false;
export const guestGroup = new THREE.Group().add(trails, lamps);

export function showGuests() {
  for (let g = 0; g < MANY; g++) {
    const one = list[g];
    if (!one) {
      seat.tint[g * 4 + 3] = 0;
      hows.fill(0, g * LONG * 8, (g + 1) * LONG * 8);
      continue;
    }
    seat.at.set([one.p.x, one.p.y, one.p.z, one.size], g * 4);
    seat.tint.set([...one.tint, one.light * one.shown * 1.5], g * 4);
    let last = one.p;
    for (let i = 0; i < LONG; i++) {
      const p = i === 0 ? one.p : (one.path[i - 1] ?? last);
      const q = one.path[i] ?? p;
      for (const s of [0, 1]) {
        const n = (g * LONG + i) * 2 + s;
        points.set([p.x, p.y, p.z], n * 3);
        nexts.set([q.x, q.y, q.z], n * 3);
        hows.set([s * 2 - 1, i / (LONG - 1), one.light * one.shown * one.trail, one.size], n * 4);
      }
      last = p;
    }
  }
  for (const name of ["place", "tone"]) quads.attributes[name].needsUpdate = true;
  for (const name of ["position", "next", "how"]) lines.attributes[name].needsUpdate = true;
}
