// The standing stone. It is whole outside and can be opened for the eye; inside, something bright fills it, and that gets less from the middle outwards.
// It is made of eleven pieces from the beginning, which fit without a gap until the end.
import * as THREE from "three";
import { clamp, mix, smooth } from "../../../shared/together/film.js";
import { Clay, dice, paint, V } from "./clay.js";
import { heightAt, HILL, noise, own, world } from "./land.js";

const { sin, cos, PI, hypot, abs, max, min, floor } = Math;
export const TALL = 4.9;
const [AROUND, ALONG] = [72, 56];
/** The middle from which it is hollowed out. */
const CORE = V(0, TALL * 0.46, 0);
/** The outside: a round of angle a (0 is the front) at height t from 0 to 1. */
function skin(a, t, to = V()) {
  const wide = mix(1.18, 0.62, smooth(t * 0.95)) * (1 + 0.1 * sin(t * 5 + 0.6)) * (t > 0.9 ? Math.sqrt(max(0, 1 - ((t - 0.9) / 0.1) ** 2 * 0.985)) : 1);
  const [x, z] = [sin(a), cos(a)];
  const face = 1 + (noise(x * 1.6 + 20, z * 1.6 + t * 2.4 + 5) - 0.5) * 0.34 + (noise(x * 5 + 60, z * 5 + t * 9 + 5) - 0.5) * 0.1;
  // Slightly square, and it leans
  const square = 1 / (Math.abs(x) ** 3 + Math.abs(z) ** 3) ** (1 / 3);
  return to.set(x * wide * face * mix(1, square, 0.55) * 1.04 + (t - 0.3) * 0.16, t * TALL - 0.35, z * wide * face * mix(1, square, 0.55) * 0.74);
}
const STONE_SKIN = `float grain(vec3 p){ return soft(p.xy * 7. + p.z * 5.) * .6 + n2(p.zy * 60. + p.x * 40.) * .25 + n2(p.xy * 21.) * .15; }`;
const LIGHTS = `vec3 lit(vec3 n, vec3 p){ vec3 l = sky * (.8 + .6 * n.y) + moonIs * (max(dot(n, moonTo), 0.) * 1.6 + pow(max(dot(n, moonTo) * .5 + .5, 0.), 2.) * .25);
  vec3 eye = normalize(cameraPosition - p); l += moonIs * pow(1. - max(dot(n, eye), 0.), 3.) * 1.3 * smoothstep(-.3, .6, dot(n, moonTo));
  for (int i = 0; i < 6; i++) { vec3 to = lamps[i].xyz - p; float d2 = dot(to, to); l += WARM * lamps[i].w * (max(dot(n, to / sqrt(d2)), 0.) * .8 + .15) / (1.2 + d2 * .55); }
  vec3 to = rideAt - p; float d2 = dot(to, to); return l + WARM * ride * max(dot(n, to / sqrt(d2)), 0.) * 26. / (16. + d2); }`;

export function createStone() {
  const group = new THREE.Group();
  group.position.set(HILL.x, heightAt(HILL.x, HILL.z), HILL.z);
  const uniforms = { open: { value: 0 }, hollow: { value: 0 }, shine: { value: 1 }, knock: { value: new THREE.Vector4(0, 0, 0, 0) }, crack: { value: 0 }, cut: { value: 0 } };

  // Which piece a patch of the skin belongs to: the nearest of eleven seeds.
  const luck = dice(41);
  const seeds = [];
  for (let i = 0; i < 11; i++) seeds.push([(i * 2.4 + luck()) % (PI * 2), 0.08 + (i / 11) * 0.88]);
  const near = (a, t) => {
    let [best, first, second] = [0, 9, 9];
    seeds.forEach(([b, u], i) => {
      let d = abs(a - b) % (PI * 2);
      d = min(d, PI * 2 - d);
      const far = hypot(d * 0.95, (t - u) * TALL * 0.86) + (noise(a * 3 + i, t * 16) - 0.5) * 0.35;
      if (far < first) [second, first, best] = [first, far, i];
      else if (far < second) second = far;
    });
    return [best, second - first];
  };
  // Shaken a little, so that it breaks ragged and not in steps
  const corner = (i, j) => { const k = i % AROUND; const free = j > 0 && j < ALONG ? 0.72 : 0; return skin(((i + (noise(k * 0.9 + 3, j * 0.9 + 70) - 0.5) * free * 2) / AROUND) * PI * 2, (j + (noise(k * 0.9 + 40, j * 0.9 + 7) - 0.5) * free * 2) / ALONG); };
  const pieces = seeds.map(() => ({ outside: [], up: [], edge: [], inner: [] }));
  const [of, gaps] = [[], []];
  for (let j = 0; j < ALONG; j++) for (let i = 0; i < AROUND; i++) { const [k] = near(((i + 0.5) / AROUND) * PI * 2, (j + 0.5) / ALONG); of.push(k); }
  for (let j = 0; j <= ALONG; j++) for (let i = 0; i <= AROUND; i++) {
    // How close a corner is to a border between two pieces
    let is = 0;
    const mine = of[max(0, min(ALONG - 1, j)) * AROUND + (i % AROUND)];
    for (const [di, dj] of [[-1, 0], [0, -1], [-1, -1]]) { const jj = max(0, min(ALONG - 1, j + dj)); if (of[jj * AROUND + ((i + di + AROUND) % AROUND)] !== mine) is = 1; }
    gaps.push(is);
  }
  const net = new THREE.BufferGeometry();
  {
    const points = [];
    const index = [];
    for (let j = 0; j <= ALONG; j++) for (let i = 0; i <= AROUND; i++) { const p = corner(i, j); points.push(p.x, p.y, p.z); }
    for (let j = 0; j < ALONG; j++) for (let i = 0; i < AROUND; i++) { const a = j * (AROUND + 1) + i; index.push(a, a + 1, a + AROUND + 1, a + 1, a + AROUND + 2, a + AROUND + 1); }
    net.setAttribute("position", new THREE.Float32BufferAttribute(points, 3)).setIndex(index);
    net.computeVertexNormals();
  }
  const normals = net.attributes.normal;
  const HOLE = 0.86;
  const inside = (p) => p.clone().sub(CORE).multiplyScalar(HOLE).add(CORE);
  for (let j = 0; j < ALONG; j++) for (let i = 0; i < AROUND; i++) {
    const k = of[j * AROUND + i];
    const { outside, up, edge, inner } = pieces[k];
    const id = [[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]];
    const p = id.map(([a, b]) => corner(a, b));
    const n = id.map(([a, b]) => { const o = b * (AROUND + 1) + a; return V(normals.getX(o), normals.getY(o), normals.getZ(o)); });
    const g = id.map(([a, b]) => gaps[b * (AROUND + 1) + a]);
    const face = (list, ns, kind) => { for (const m of [0, 1, 2, 1, 3, 2]) { outside.push(list[m].x, list[m].y, list[m].z); up.push(ns[m].x, ns[m].y, ns[m].z); edge.push(kind ? 0 : g[m]); inner.push(kind); } };
    face(p, n, 0);
    const q = p.map(inside);
    face([q[1], q[0], q[3], q[2]], [n[1], n[0], n[3], n[2]].map((one) => one.clone().negate()), 1);
    // The broken sides, where the neighbour is another piece
    const wall = (a, b, di, dj) => {
      const jj = j + dj;
      const other = jj < 0 || jj >= ALONG ? k : of[jj * AROUND + ((i + di + AROUND) % AROUND)];
      if (other === k) return;
      const flat = V().crossVectors(p[b].clone().sub(p[a]), q[a].clone().sub(p[a])).normalize();
      face([p[a], p[b], q[a], q[b]], [flat, flat, flat, flat], 1);
    };
    wall(0, 1, 0, -1);
    wall(2, 3, 0, 1);
    wall(0, 2, -1, 0);
    wall(1, 3, 1, 0);
  }
  const shell = own({
    side: THREE.DoubleSide, uniforms,
    vertexShader: "attribute float edge; attribute float inner; varying vec3 rest, at_, up_; varying float edge_, inner_; void main(){ rest = position; edge_ = edge; inner_ = inner; at_ = (modelMatrix * vec4(position, 1.)).xyz; up_ = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",
    fragmentShader: `uniform float open, hollow, shine, crack, cut; uniform vec4 knock; varying vec3 rest, at_, up_; varying float edge_, inner_; ${STONE_SKIN} ${LIGHTS}
    void main(){
      // The front opens for the eye: everything before the middle steps aside, from the heart of the stone outwards.
      float away = length((rest - vec3(.0, ${CORE.y.toFixed(3)}, 0.)) * vec3(1.5, .62, 0.)) + (soft(rest.xy * 9.) - .47) * .5;
      if (cut > .5 && rest.z > 0. && away < open * 2.3) discard;
      vec3 n = normalize(up_) * (gl_FrontFacing ? 1. : -1.); vec3 p = rest;
      float g = grain(p); vec2 e = vec2(.012, 0.); vec3 b = vec3(grain(p + e.xyy) - g, grain(p + e.yxy) - g, grain(p + e.yyx) - g) / e.x; n = normalize(n - b * .055);
      vec3 c = mix(vec3(.20, .215, .225), vec3(.42, .43, .42), g) * (.62 + .75 * smoothstep(.3, .62, soft(p.xy * 2.1 + p.z)));
      // Lichen, and snow on every ledge
      c = mix(c, vec3(.38, .36, .17), smoothstep(.56, .63, soft(p.zy * 3.7 + 9.)) * .6 * (1. - inner_));
      c = mix(c, vec3(.84, .9, .96), smoothstep(.42, .72, n.y + (g - .5) * .5) * (1. - inner_));
      // Veins of gold
      c = mix(c, vec3(1., .66, .24), smoothstep(.03, .006, abs(soft(p.xy * vec2(1.5, 1.1) + p.z * 1.2 + 20.) - .48)) * .8 * (1. - inner_));
      if (inner_ > .5) c = mix(vec3(.13, .075, .055), vec3(.30, .13, .07), g);
      vec3 light = lit(n, at_);
      c *= light;
      if (inner_ > .5) c *= .8;
      float line = smoothstep(1. - crack * .75, 1., edge_ + (g - .5) * .5); c *= 1. - line * .95 * step(.001, crack);
      // Where the light of the inside breaks through the edge of the opening
      float rim = smoothstep(.16, .0, away - open * 2.3) * step(0., rest.z) * cut * step(.01, open); c += vec3(1., .74, .38) * rim * .5 * shine * (1. - hollow * .8);
      float d = length(rest - knock.xyz); c += vec3(1., .82, .55) * knock.w * (exp(-d * d * 60.) * .8 + exp(-pow((d - (1. - knock.w) * 1.4) * 9., 2.)) * .22);
      gl_FragColor = vec4(mix(c, distant(normalize(at_ - cameraPosition)), 1. - exp(-length(at_ - cameraPosition) * haze)), 1.); }`,
  });
  const middle = pieces.map(({ outside }) => { const c = V(); for (let i = 0; i < outside.length; i += 3) c.add(V(outside[i], outside[i + 1], outside[i + 2])); return c.multiplyScalar(3 / outside.length); });
  const bodies = pieces.map(({ outside, up, edge, inner }, i) => {
    const body = new THREE.BufferGeometry();
    body.setAttribute("position", new THREE.Float32BufferAttribute(outside, 3)).setAttribute("normal", new THREE.Float32BufferAttribute(up, 3)).setAttribute("edge", new THREE.Float32BufferAttribute(edge, 1)).setAttribute("inner", new THREE.Float32BufferAttribute(inner, 1));
    const mesh = new THREE.Mesh(body, shell);
    mesh.matrixAutoUpdate = false;
    group.add(mesh);
    let reach = 0;
    for (let k = 0; k < outside.length; k += 3) reach = max(reach, hypot(outside[k] - middle[i].x, outside[k + 1] - middle[i].y, outside[k + 2] - middle[i].z));
    return { mesh, home: middle[i], at: middle[i].clone(), v: V(), turn: new THREE.Quaternion(), spin: V(), reach, rests: false };
  });

  // The cut through the middle: rho runs from 0 in the heart to 1 at the outline.
  const face = new THREE.BufferGeometry();
  {
    const [points, rho, index] = [[], [], []];
    const line = [];
    for (let j = 0; j <= ALONG; j++) line.push(skin(PI / 2, j / ALONG));
    for (let j = ALONG; j >= 0; j--) line.push(skin(-PI / 2, j / ALONG));
    line.push(line[0].clone());
    const rings = 16;
    for (let r = 0; r <= rings; r++) for (const p of line) { const k = r / rings; points.push(mix(CORE.x, p.x, k), mix(CORE.y, p.y, k), 0); rho.push(k); }
    for (let r = 0; r < rings; r++) for (let i = 0; i < line.length - 1; i++) { const a = r * line.length + i; index.push(a, a + 1, a + line.length, a + 1, a + line.length + 1, a + line.length); }
    face.setAttribute("position", new THREE.Float32BufferAttribute(points, 3)).setAttribute("rho", new THREE.Float32BufferAttribute(rho, 1)).setIndex(index);
  }
  const RIPPLE = "float edgeOf(vec2 p){ return hollow * (.985 + (soft(p * 2.7) - .47) * .30 * smoothstep(0., .25, hollow)); }";
  const section = new THREE.Mesh(face, own({
    side: THREE.DoubleSide, uniforms,
    vertexShader: "attribute float rho; varying float rho_; varying vec3 rest, at_; void main(){ rho_ = rho; rest = position; at_ = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",
    fragmentShader: `uniform float open, hollow, shine; varying float rho_; varying vec3 rest, at_; ${STONE_SKIN} ${LIGHTS} ${RIPPLE}
    void main(){ if (rho_ < edgeOf(rest.xy)) discard; float g = grain(rest); float crust = smoothstep(.90, .95, rho_ + (g - .5) * .05);
      float vein = soft(vec2(rest.x * 3. + rest.y * 1.2, rest.y * .7) * 2.3 + soft(rest.xy * 2.) * 4.);
      vec3 metal = mix(vec3(.90, .60, .28), vec3(.98, .88, .68), smoothstep(.36, .62, vein)) * (.4 + .6 * g);
      vec3 c = metal * (shine * (.85 + .15 * sin(time * 1.1 + rest.y)) + .25 * lit(vec3(0., 0., 1.), at_).g * 3.);
      c = mix(c, mix(vec3(.2, .21, .22), vec3(.42), g) * lit(vec3(0., 0., 1.), at_), crust);
      // The side of the hollow is copper.
      c += vec3(.62, .17, .05) * smoothstep(.07, .0, rho_ - edgeOf(rest.xy)) * step(.02, hollow) * (.6 + shine * .5);
      gl_FragColor = vec4(c, 1.); }`,
  }));
  const pit = new THREE.Mesh(net, own({
    side: THREE.DoubleSide, uniforms,
    vertexShader: "uniform float hollow; varying vec3 rest, at_, up_; void main(){ vec3 core = vec3(0., " + CORE.y.toFixed(3) + ", 0.); rest = position; up_ = -normal; at_ = (modelMatrix * vec4(core + (position - core) * hollow * 1.02, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",
    fragmentShader: `uniform float hollow, shine; varying vec3 rest, at_, up_; ${STONE_SKIN} ${LIGHTS} ${RIPPLE}
    void main(){ if (rest.z > .02) discard; float g = grain(rest * hollow); vec3 c = mix(vec3(.22, .07, .035), vec3(.56, .22, .10), g); vec3 n = normalize(up_);
      gl_FragColor = vec4(c * (lit(n, at_) * .9 + vec3(.6, .3, .12) * shine * .30 * smoothstep(-1.1, .1, rest.z)), 1.); }`,
  }));
  group.add(section, pit);

  // Dust when it falls
  const puffs = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), own({
    transparent: true, depthWrite: false,
    vertexShader: "varying vec2 at; varying float on; void main(){ at = uv - .5; on = instanceMatrix[1][1]; vec4 v = viewMatrix * vec4(instanceMatrix[3].xyz, 1.); v.xy += position.xy * instanceMatrix[0][0]; gl_Position = projectionMatrix * v; }",
    fragmentShader: "varying vec2 at; varying float on; void main(){ float d = length(at) + (soft(at * 9. + on * 3.) - .47) * .22; gl_FragColor = vec4(sky * 2.6 + moonIs * .55 + WARM * lamps[0].w * .01, smoothstep(.5, .1, d) * on * .5); }",
  }), 40);
  puffs.frustumCulled = false;
  puffs.renderOrder = 7;
  const clouds = Array.from({ length: 40 }, () => ({ at: V(0, -99, 0), v: V(), t: 9, long: 1, wide: 1 }));
  group.add(puffs);
  let nextPuff = 0;
  const puff = (x, y, z, strong = 1) => { const one = clouds[nextPuff++ % 40]; const a = luck() * PI * 2; one.at.set(x + cos(a) * 0.3, y, z + sin(a) * 0.3); one.v.set(cos(a) * strong * (0.5 + luck()), 0.35 + luck() * 0.8, sin(a) * strong * (0.5 + luck()) * 0.7); one.t = 0; one.long = 1.8 + luck() * 1.8; one.wide = 0.8 + luck() * 1.4; };
  const m = new THREE.Matrix4();
  const turned = new THREE.Quaternion();
  const axis = V();

  const stone = {
    group, uniforms, isBroken: false, landed: [], puff,
    hit(x, y, strength = 1) { const p = skin(Math.atan2(x, 1), y / TALL); uniforms.knock.value.set(p.x, p.y, p.z, strength); return p.add(group.position); },
    /** It gives way: every piece falls on its own. */
    fall() {
      stone.isBroken = true;
      bodies.forEach((one, i) => {
        const out = V(one.home.x, 0, one.home.z).normalize();
        const high = one.home.y / TALL;
        one.v.set(out.x * (1.2 + luck() * 0.9) * (0.4 + high), luck() * 0.4, out.z * (1 + luck() * 0.8) * (0.4 + high));
        one.spin.set(out.z, (luck() - 0.5) * 0.6, -out.x).multiplyScalar(0.7 + luck() * 1.3);
        one.late = high * 0.35 + luck() * 0.12 + (i % 3) * 0.05;
        // The back stays, a little out of place, and to the front it is open: everybody sees that it is empty.
        if (one.home.y < (one.home.x + one.home.z > 0.15 ? 0.7 : 2.7)) one.rests = true, one.turn.setFromAxisAngle(V(out.z, 0, -out.x), 0.05 + luck() * 0.05), one.at.addScaledVector(out, 0.06);
        one.hits = one.lies = 0;
        one.out = out;
      });
    },
    mend() {
      stone.isBroken = false;
      for (const one of bodies) one.at.copy(one.home), one.turn.identity(), one.v.set(0, 0, 0), (one.rests = false);
      uniforms.crack.value = 0;
    },
    step(dt) {
      uniforms.knock.value.w *= Math.exp(-dt * 2.6);
      uniforms.cut.value = uniforms.open.value > 0.001 ? 1 : 0;
      section.visible = pit.visible = uniforms.open.value > 0.001 && !stone.isBroken;
      stone.landed.length = 0;
      const gap = uniforms.crack.value;
      for (const [i, one] of bodies.entries()) {
        if (stone.isBroken && !one.rests) {
          if ((one.late -= dt) > 0) { m.compose(one.at, one.turn, V(1, 1, 1)); }
          else for (let s = 0; s < 3; s++) {
            const h = dt / 3;
            one.v.y -= 9.81 * h;
            one.at.addScaledVector(one.v, h);
            const speed = one.spin.length();
            if (speed > 0.001) one.turn.premultiply(turned.setFromAxisAngle(axis.copy(one.spin).divideScalar(speed), speed * h));
            // A piece rests on roughly half of its reach; it bounces once and digs into the snow.
            const floor_ = heightAt(group.position.x + one.at.x, group.position.z + one.at.z) - group.position.y + one.reach * 0.3 * (1 - one.lies) - 0.03 * one.lies;
            if (one.hits) { one.lies = min(1, one.lies + h * 1.5); one.turn.slerp(one.flat, 1 - Math.exp(-h * 14 * one.lies)); }
            if (one.at.y < floor_) {
              one.at.y = floor_;
              const hard = abs(one.v.y);
              if (hard > 0.8 && one.hits < 3) { stone.landed.push(min(1, hard / 7)); for (let k = 0; k < 4; k++) puff(one.at.x, one.at.y - one.reach * 0.3, one.at.z, 0.7 + hard * 0.2); }
              if (!one.hits++) {
                // In the end a piece lies on its back like a bowl, as steep as the hill is there.
                const [x, z] = [group.position.x + one.at.x + one.v.x * 0.3, group.position.z + one.at.z + one.v.z * 0.3];
                one.flat = new THREE.Quaternion().setFromUnitVectors(one.out, V(heightAt(x + 0.4, z) - heightAt(x - 0.4, z), -0.8, heightAt(x, z + 0.4) - heightAt(x, z - 0.4)).normalize());
              }
              one.v.y = hard * 0.16;
              one.v.x *= 0.62; one.v.z *= 0.62;
              one.spin.multiplyScalar(0.55);
              if (one.lies >= 1) one.rests = true;
            }
          }
        }
        if (!stone.isBroken) one.at.copy(one.home).add(axis.set(one.home.x, (one.home.y - 1) * 0.12, one.home.z).multiplyScalar(gap * 0.035 * (0.6 + (i % 4) * 0.25)));
        m.compose(one.at, one.turn, V(1, 1, 1));
        one.mesh.matrix.copy(m).multiply(new THREE.Matrix4().makeTranslation(-one.home.x, -one.home.y, -one.home.z));
        one.mesh.matrixWorldNeedsUpdate = true;
      }
      clouds.forEach((one, i) => {
        one.t += dt;
        const k = one.t / one.long;
        one.at.addScaledVector(one.v, dt);
        one.v.multiplyScalar(Math.exp(-dt * 1.6));
        const e = m.identity().elements;
        const on = k < 1 ? smooth(k * 6) * (1 - k) : 0;
        e[0] = on > 0 ? one.wide * (0.6 + k * 1.8) : 0;
        e[5] = on;
        e[12] = group.position.x + one.at.x; e[13] = group.position.y + one.at.y; e[14] = group.position.z + one.at.z;
        puffs.setMatrixAt(i, m);
      });
      puffs.instanceMatrix.needsUpdate = true;
    },
  };
  stone.step(0);
  return stone;
}

/** The small stone, knee-high, polished by all the hands that touch it. */
export function createPebble() {
  const body = new THREE.IcosahedronGeometry(1, 5);
  const { position } = body.attributes;
  const p = V();
  for (let i = 0; i < position.count; i++) {
    p.fromBufferAttribute(position, i);
    const k = 1 + (noise(p.x * 1.4 + 30, p.y * 1.4 + p.z + 30) - 0.5) * 0.3;
    position.setXYZ(i, p.x * k * 0.46, max(-0.3, p.y * k * 0.62) + 0.3, p.z * k * 0.42);
  }
  body.computeVertexNormals();
  const uniforms = { touch: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 0, 0)) } };
  const mesh = new THREE.Mesh(body, own({
    uniforms,
    vertexShader: "varying vec3 rest, at_, up_; void main(){ rest = position; up_ = mat3(modelMatrix) * normal; at_ = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",
    fragmentShader: `uniform vec4 touch[8]; varying vec3 rest, at_, up_; ${STONE_SKIN} ${LIGHTS}
    void main(){ vec3 n = normalize(up_); vec3 p = rest * 1.7; float g = grain(p); vec2 e = vec2(.012, 0.); n = normalize(n - vec3(grain(p + e.xyy) - g, grain(p + e.yxy) - g, grain(p + e.yyx) - g) / e.x * .018);
      vec3 c = mix(vec3(.17, .185, .2), vec3(.34, .35, .36), g); float vein = smoothstep(.035, .0, abs(soft(rest.xy * 3.1 + rest.z * 2.) - .5)); c = mix(c, vec3(.75, .52, .22), vein * .55);
      vec3 l = lit(n, at_); vec3 eye = normalize(cameraPosition - at_); c = c * l + moonIs * pow(max(dot(reflect(-eye, n), moonTo), 0.), 24.) * .35;
      for (int i = 0; i < 6; i++) { vec3 to = normalize(lamps[i].xyz - at_); c += WARM * lamps[i].w * .02 * pow(max(dot(reflect(-eye, n), to), 0.), 30.); }
      for (int i = 0; i < 8; i++) { float d = distance(at_, touch[i].xyz); float w = touch[i].w; c += vec3(1., .78, .45) * w * (exp(-d * d * 120.) * .9 + exp(-pow((d - (1. - w) * .6) * 18., 2.)) * .3); }
      gl_FragColor = vec4(c, 1.); }`,
  }));
  let next = 0;
  return { mesh, touch(at, strong = 1) { uniforms.touch.value[next++ % 8].set(at.x, at.y, at.z, strong); }, step(dt) { for (const one of uniforms.touch.value) one.w *= Math.exp(-dt * 2.4); } };
}
export { Clay, clamp, floor, paint, world };
