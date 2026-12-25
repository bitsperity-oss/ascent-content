// The end of the hill where we stand, near enough to see every blade: ground, grass, a dry stone wall. Everything lies in layer 1, so the bay does not mirror it.
import * as THREE from "three";
import { clamp, mix, smooth } from "../film.js";
import { heightAt, noise, PLACES, randomOf } from "./land.js";
import { paint } from "./paint.js";

const { x: X, z: Z } = PLACES.hill;
/** How high the meadow is: the hill with small bumps. People stand on this. */
export const meadowAt = (x, z) => heightAt(x, z) + 0.16 + noise(x * 0.5, z * 0.5) * 0.12 + noise(x * 0.16 + 5, z * 0.16) * 0.3 - smooth((Math.max(Math.abs(x - X) - 34, Math.abs(z - Z + 6) - 20, 0) / 8)) * 1.6;
/** The wall: from here to there, and how high one sits on it. */
export const WALL = { from: { x: X - 17, z: Z + 2.2 }, to: { x: X - 1.2, z: Z + 1.0 }, high: 0.62 };
const onWall = (t) => ({ x: mix(WALL.from.x, WALL.to.x, t), z: mix(WALL.from.z, WALL.to.z, t) + Math.sin(t * 5) * 0.35 });
/** A seat on the wall, t from 0 (far left) to 1: { x, y, z }, y is the top. */
export const seatAt = (t) => {
  const { x, z } = onWall(t);
  return { x, y: meadowAt(x, z) + WALL.high, z };
};

export function makeMeadow({ blades = innerWidth < 700 ? 15000 : 26000 } = {}) {
  const random = randomOf(91);
  const parts = [];
  // Ground, half a metre from point to point
  const [w, d] = [88, 58];
  const g = new THREE.PlaneGeometry(w, d, 150, 100).rotateX(-Math.PI / 2).translate(X, 0, Z - 6);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, meadowAt(p.getX(i), p.getZ(i)));
  g.computeVertexNormals();
  parts.push(new THREE.Mesh(g, paint({
    head: "varying vec3 up;",
    vertex: "void main(){ at = position; up = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
    fragment: `void main(){ vec4 a = texture2D(noise, at.xz * .05), b = texture2D(noise, at.xz * .31); vec3 n = normalize(up + vec3(b.g - .5, 0., b.b - .5) * .9);
      vec3 k = mix(vec3(.030, .044, .016), vec3(.085, .082, .036), a.r * .6 + b.r * .4); gl_FragColor = vec4(k * lit(at, n, .8), 1.); }`,
  })));

  // Grass. Three points a blade; it bends in gusts that run over the hill.
  const spot = new Float32Array(blades * 4);
  const own = new Float32Array(blades * 2);
  for (let i = 0; i < blades; i++) {
    // Denser where one is close
    const near = random() < 0.72;
    let [x, z] = near ? [X + (random() - 0.5) * 26, Z + 13 - random() * 20] : [X + (random() - 0.5) * 78, Z + 14 - random() * 42];
    const tuft = noise(x * 0.8, z * 0.8);
    if (tuft < -0.28) [x, z] = [x + 0.4, z + 0.3];
    const isAtWall = z < Z + 3 && Math.abs(z - onWall(clamp((x - WALL.from.x) / (WALL.to.x - WALL.from.x))).z) < 0.42 && x > WALL.from.x && x < WALL.to.x;
    const high = isAtWall ? 0.02 : (0.16 + random() ** 2 * 0.36) * (1 + tuft * 0.9);
    spot.set([x, meadowAt(x, z) - 0.02, z, Math.max(0.05, high)], i * 4);
    own.set([random(), random()], i * 2);
  }
  const blade = new THREE.InstancedBufferGeometry();
  blade.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, -0.32, 0.5, 0, 0.5, 0, 0, 0.32, 0.5, 0, -0.32, 0.5, 0, -0.32, 0.5, 0, 0.32, 0.5, 0, 0, 1, 0], 3));
  blade.setAttribute("spot", new THREE.InstancedBufferAttribute(spot, 4));
  blade.setAttribute("own", new THREE.InstancedBufferAttribute(own, 2));
  blade.instanceCount = blades;
  parts.push(new THREE.Mesh(blade, paint({
    head: "attribute vec4 spot; attribute vec2 own; varying vec3 it; varying vec3 up;",
    vertex: `void main(){ float y = position.y; float a = own.x * 6.283; vec2 side = vec2(cos(a), sin(a)); vec2 to = vec2(-side.y, side.x);
      float gust = texture2D(noise, spot.xz * .021 - vec2(time * .035, time * .012)).r; float sway = (gust - .35) * .85 + sin(time * (2.1 + own.y) + own.x * 40.) * .05;
      vec2 lean = to * (.15 + own.y * .45) + vec2(sway, sway * .25); float wide = mix(.012, .024, own.y) * (1. + distance(spot.xyz, cameraPosition) * .07);
      at = spot.xyz + vec3(side.x * position.x * wide, 0., side.y * position.x * wide) * (1.); at.xz += lean * y * y * spot.w; at.y += y * spot.w * (1. - .22 * dot(lean, lean) * y);
      it = vec3(own, y); up = normalize(vec3(to.x * .5 + lean.x, .75, to.y * .5 + lean.y)); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragment: `void main(){ vec3 n = normalize(up); vec3 k = mix(vec3(.040, .068, .020), vec3(.150, .135, .050), it.x * it.x) * (.25 + 1.1 * it.z); if (it.y > .965 && it.z > .74) k = vec3(.75, .72, .62);
      vec3 to = normalize(at - cameraPosition); vec3 c = k * lit(at, n, .4 + .6 * it.z);
      // Light from behind shines through a blade.
      for (int i = 0; i < 8; i++) { if (nearAt[i].w <= 0.) continue; vec3 v = nearAt[i].xyz - at; float d = dot(v, v); c += k * FLAME * nearAt[i].w * pow(max(dot(to, v / sqrt(d + .001)), 0.), 3.) * .9 / (.4 + d); }
      c += k * sunIs * pow(max(dot(to, sunTo), 0.), 4.) * .9 * sunny(at); c += k * glow * .10 * pow(max(dot(to, normalize(glowTo + vec3(0., .05, 0.))), 0.), 6.);
      gl_FragColor = vec4(c, 1.); }`,
  })));

  // The wall: stones in three rows, none like the other
  const stones = [];
  const long = Math.hypot(WALL.to.x - WALL.from.x, WALL.to.z - WALL.from.z);
  for (let row = 0; row < 5; row++) {
    for (let s = random() * 0.3; s < long; ) {
      const wide = 0.16 + random() ** 1.6 * 0.46;
      const { x, z } = onWall((s + wide / 2) / long);
      for (const deep of [-0.13, 0.15]) stones.push([x, meadowAt(x, z) + 0.05 + row * 0.122 + random() * 0.03, z + deep + (random() - 0.5) * 0.06, wide * 0.55, 0.062 + random() * 0.026, 0.15 + random() * 0.09, (random() - 0.5) * 0.3, (random() - 0.5) * 0.16]);
      s += wide * 0.98;
    }
  }
  const ball = new THREE.IcosahedronGeometry(1, 2);
  const q = ball.attributes.position;
  for (let i = 0; i < q.count; i++) {
    // Between a ball and a box
    const v = [q.getX(i), q.getY(i), q.getZ(i)].map((c) => Math.sign(c) * Math.abs(c) ** 0.42);
    const n = 1 + noise(v[0] * 1.4 + 3, v[1] * 1.4 + v[2]) * 0.16;
    q.setXYZ(i, v[0] * n, v[1] * n, v[2] * n);
  }
  ball.computeVertexNormals();
  const wall = new THREE.InstancedMesh(ball, paint({
    head: "varying vec3 up; varying float own_;",
    vertex: "void main(){ vec4 q = instanceMatrix * vec4(position, 1.); at = q.xyz; up = mat3(instanceMatrix) * (normal / vec3(dot(instanceMatrix[0], instanceMatrix[0]), dot(instanceMatrix[1], instanceMatrix[1]), dot(instanceMatrix[2], instanceMatrix[2]))); own_ = fract(instanceMatrix[3].x * 7.31 + instanceMatrix[3].y * 3.1); gl_Position = projectionMatrix * viewMatrix * q; }",
    fragment: `void main(){ vec4 a = texture2D(noise, vec2(at.x + at.z, at.y) * .7 + own_), b = texture2D(noise, vec2(at.x - at.z, at.y) * 2.6); vec3 n = normalize(normalize(up) + (vec3(a.g, b.r, a.b) - .5) * .7);
      vec3 k = mix(vec3(.10, .098, .10), vec3(.27, .25, .225), own_ * .6 + a.r * .5) * (.55 + .7 * b.g); k = mix(k, vec3(.12, .13, .05), smoothstep(.56, .72, a.b) * smoothstep(.2, .9, n.y));
      float gap = smoothstep(-1., .4, normalize(up).y) * .7 + .3; gl_FragColor = vec4(k * lit(at, n, gap) * gap, 1.); }`,
  }), stones.length);
  const m = new THREE.Object3D();
  stones.forEach(([x, y, z, a, b, c, turn, tilt], i) => {
    m.position.set(x, y, z);
    m.scale.set(a, b, c);
    m.rotation.set(tilt * 0.6, turn, tilt);
    m.updateMatrix();
    wall.setMatrixAt(i, m.matrix);
  });
  parts.push(wall);
  const meadow = new THREE.Group();
  for (const part of parts) {
    part.frustumCulled = false;
    part.layers.set(1);
    meadow.add(part);
  }
  return meadow;
}
