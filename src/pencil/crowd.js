// Everybody else. Behind the few hundred on the paper stand tens of thousands. Nobody drew the rivers that come of their threads: they are only
// what many short ones add up to.
import * as THREE from "three";
import { TOP, landOf } from "./paper.js";
import { GLOBE, material, scene } from "./stage.js";
import { MANY, threads } from "./threads.js";

/** Asks the worker for the crowd. The promise is kept when it stands on the paper. */
export async function makeCrowd(nodes, ask) {
  const { ends, line, people } = await ask({ crowd: { nodes: nodes.map(({ x, z, room }) => ({ x, z, room })), ...landOf(), globe: GLOBE, top: TOP.lat, many: MANY } });
  const lines = threads(ends.length / 4, 3);
  lines.ends.array.set(ends);
  lines.line.array.set(line);
  // Around the middle stand only those one can touch.
  const FREE = 82;
  for (let i = 0; i < ends.length; i += 4) if (Math.hypot(ends[i + 2], ends[i + 3]) < FREE) lines.line.array[i + 1] = 0;
  const kept = [];
  for (let i = 0; i < people.length; i += 3) if (Math.hypot(people[i], people[i + 1]) >= FREE) kept.push(people[i], people[i + 1], people[i + 2]);
  const count = kept.length / 3;
  const geometry = new THREE.BufferGeometry();
  const [at, look] = [new Float32Array(count * 3), new Float32Array(count * 4)];
  const coats = ["#e8a41c", "#e8a41c", "#f0b93a", "#d98a1a", "#b8432e", "#2f5a68", "#3a3a40", "#2f6a68", "#f0e2c4", "#7a4a2c", "#5b6f86", "#c9672e"].map((hue) => new THREE.Color(hue));
  for (let i = 0; i < count; i++) {
    at.set([kept[i * 3], 0, kept[i * 3 + 1]], i * 3);
    const seed = kept[i * 3 + 2];
    const c = coats[Math.floor(((seed * 97.3) % 1) * coats.length)];
    look.set([c.r, c.g, c.b, seed], i * 4);
  }
  geometry.setAttribute("position", new THREE.BufferAttribute(at, 3));
  geometry.setAttribute("look", new THREE.BufferAttribute(look, 4));
  geometry.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(at.length).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  const crowd = material({
    head: "varying vec4 look_; varying vec3 how_;",
    bone: "attribute vec4 look;",
    place: `seed = look.w; look_ = look; vec4 f = falling(position, seed); gone = f.w; at = f.xyz;
    float r = length(position.xz), late = front - r - seed * 9.; float grown = smoothstep(0., 5., late) * (1. + .5 * sin(clamp(late / 9., 0., 1.) * 3.1416));`,
    skin: "",
    // A small figure, drawn in one point: a coat, a head, two legs, and the shadow it throws. Far away it is a dot of its coat.
    light: `vec2 u = (gl_PointCoord - .5) * vec2(2., -2.); float px = how_.x; float turn_ = how_.y;
    vec2 q = turn(turn_) * (u - vec2(0., .02)); vec3 coat = mix(look_.rgb, fract(look_.w * 5.3) < .62 ? vec3(.98,.60,.08) : vec3(.10,.095,.09), smoothstep(.15, .7, gone_) * .82); float a = 0., soft = 2.4 / px;
    if (px < 11. * dot1) { float d = length(u); a = 1. - smoothstep(.45, .95, d); c = coat * (1.2 + .5 * smoothstep(.5, .0, d) * smoothstep(.2, .6, gone_)); }
    else {
      float body = max(abs(q.x) - mix(.30, .15, smoothstep(-.30, .26, q.y)), max(-.32 - q.y, q.y - .30)); float head = length(q - vec2(0., .43)) - .145;
      float hat = max(abs(q.x) - .17, abs(q.y - .54) - .05); float legs = max(abs(abs(q.x) - .085) - .05, max(-.70 - q.y, q.y + .28)); float arms = max(abs(abs(q.x) - .24 - (.2 - q.y) * .12) - .045, max(-.12 - q.y, q.y - .24));
      float d = min(min(body, head), min(min(legs, arms), hat)); a = 1. - smoothstep(-soft, soft, d);
      vec3 skin_ = mix(vec3(.80,.50,.34), vec3(.30,.15,.08), fract(look_.w * 13.)); c = coat; if (legs < 0. || legs == d) c = vec3(.05,.05,.07); if (head <= min(body, hat)) c = skin_; if (hat <= min(body, head)) c = mix(coat.brg, vec3(.75,.55,.2), step(.5, fract(look_.w * 29.))) * .8;
      float side = clamp(.5 - q.x * 2.4 + q.y * .5, 0., 1.); c *= mix(.42, 1.45, side);
      float shade_ = (1. - gone_ * 3.) * smoothstep(.42, .0, length((u - vec2(.22, -.68)) * vec2(1., 3.))) * .42; if (a < .5 && shade_ > a) { c = vec3(.16,.12,.08); a = shade_; }
    }
    alpha = a * how_.z; if (alpha < .02) discard; c *= bright;`,
    transparent: true,
    depthWrite: false,
  });
  crowd.material.vertexShader = crowd.material.vertexShader.replace(/gl_Position = [\s\S]*$/, `
    vec3 up = vec3(0., 1., 0.); vec3 foot = curled(at, up); float own = gather * 1.12 - .12 * seed; float size = 2.5 * (.85 + .3 * hash1(seed * 17.)) * grown * (1. - smoothstep(.88, 1., own));
    p_ = foot + up * size * .42; gl_Position = projectionMatrix * viewMatrix * vec4(p_, 1.);
    float unit = projectionMatrix[1][1] * frame.y * .5 / gl_Position.w; float px = size * unit; float least = (1.7 + 1.3 * step(.93, fract(seed * 71.))) * dot1 * step(.01, grown);
    px = mix(px, min(px, (5. + 9. * pow(hash1(seed * 41.), 5.)) * dot1), smoothstep(.1, .5, gone)); float r_ = length(position.xz), ring = ripple > 0. ? exp(-pow((r_ - ripple) / (6. + ripple * .05), 2.)) : 0.; px *= 1. + ring * .5; look_.rgb = mix(look_.rgb, vec3(1., .62, .12), ring);
    float seen = dot(up, normalize(eye - foot)); gl_PointSize = max(px, least); gl_Position.z -= .0012 * gl_Position.w * clamp(far / 100., .1, 2.);
    if (gl_PointSize < 11. * dot1) gl_PointSize = max(least, gl_PointSize * .52);
    how_ = vec3(gl_PointSize, gone * 9. * (hash1(seed * 3.) - .5) * still, step(.002, size) * mix(1., smoothstep(-.02, .10, seen), step(.02, curl))); }`);
  const mesh = new THREE.Points(geometry, crowd.material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 6;
  mesh.userData = { material: crowd.material };
  scene.add(mesh);
  return count;
}
