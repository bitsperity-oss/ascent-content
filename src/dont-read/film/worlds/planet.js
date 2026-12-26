// Gravity: a planet rises out of the word. The lines bend towards it, and letters fall around it until they are its ring.
import { THREE, world } from "../stage.js";
import { PAPER, paper } from "../page.js";
import { orbits, angularSpeed } from "./orbits.js";
import { createPortal } from "./portal.js";

const SEE = `
vec3 seen(vec2 h, vec3 ray){
  vec2 to = -ray.xy / ray.z; vec3 c = vec3(.0025,.0035,.010);
  // The stars behind it are pushed aside by its weight.
  vec2 q = h - to * 1.6; float r = length(h); q += h / (r * r + .12) * .05;
  float dust = texture2D(noise, q * .13 + .2).r * texture2D(noise, q * .31).g; c += vec3(.030,.022,.085) * smoothstep(.10, .6, dust) + vec3(.050,.016,.030) * smoothstep(.45, .8, texture2D(noise, q * .11 + .6).b);
  for (int k = 0; k < 3; k++) { float s = 13. + float(k) * 11.; vec2 g = (h - to * (1.2 + float(k) * .7)) * s; vec2 id = floor(g), f = fract(g) - .5; float a = hash(id + float(k) * 7.); vec2 o = vec2(hash(id + 3.), hash(id + 5.)) - .5; float d = length(f - o * .7);
    c += mix(vec3(1.,.72,.45), vec3(.6,.8,1.25), hash(id + 9.)) * step(.62, a) * (smoothstep(.09, .0, d) * 1.6 + .05 / (1. + d * d * 160.)) * (.4 + .9 * a) * (.75 + .25 * sin(time * 2. + a * 90.)); }
  return c;
}`;
/** How the ring stands: the way out of its plane. */
const TILT = new THREE.Vector3(0.26, 0.76, 0.60).normalize();
const SIDE = new THREE.Vector3(1, 0, 0).addScaledVector(TILT, -TILT.x).normalize();
const AHEAD = new THREE.Vector3().crossVectors(TILT, SIDE).normalize();

export function createPlanet(i, word, page, loose) {
  const { mesh, uniforms } = createPortal(i, word, SEE);
  const [middle, size] = [{ value: new THREE.Vector3() }, { value: 1 }];
  const ball = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), new THREE.ShaderMaterial({
    uniforms: { ...uniforms, middle, size },
    vertexShader: `varying vec3 vN, at; uniform vec3 middle; uniform float size; ${PAPER}
void main(){ vN = position; at = middle + position * size * vec3(1.); gl_Position = isShadow > .5 ? shadowClip(at) : projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragmentShader: `varying vec3 vN, at; uniform vec3 middle; uniform float size; ${PAPER}
void main(){ if (isShadow > .5) { gl_FragColor = vec4(at.z, 0., 0., 1.); return; }
 vec3 n = normalize(vN), v = normalize(eye - at); const vec3 up = vec3(${TILT.x}, ${TILT.y}, ${TILT.z}), sa = vec3(${SIDE.x}, ${SIDE.y}, ${SIDE.z}), sb = vec3(${AHEAD.x}, ${AHEAD.y}, ${AHEAD.z});
 float lat = dot(n, up), lon = atan(dot(n, sb), dot(n, sa)) / 6.2832;
 // Bands of cloud, each with its own wind, that roll up where they rub against each other.
 float wind = sin(lat * 17.) * .10 + sin(lat * 7.) * .05; vec2 q = vec2(lon * 2. + time * (.006 + wind * .06), lat);
 float curl = texture2D(noise, vec2(q.x * 1., q.y * 1.1)).r - .5, fine = texture2D(noise, vec2(q.x * 3., q.y * 4.6 + curl * .30)).g - .5, hair = texture2D(noise, vec2(q.x * 5. + curl * .3, q.y * 19. + fine * .5)).b - .5;
 float band = lat + curl * .075 + fine * .035; float a = .5 + .5 * sin(band * 24. + sin(band * 9.) * 2.), b = .5 + .5 * sin(band * 57. + 1.);
 vec3 c = mix(vec3(.62,.34,.16), vec3(.95,.80,.56), a); c = mix(c, vec3(.42,.17,.085), smoothstep(.55, .95, b) * .42); c = mix(c, vec3(.50,.56,.50), smoothstep(.62, .95, abs(lat)) * .75); c *= 1. + hair * .38 + fine * .3;
 vec2 storm = vec2(fract(q.x * .5 + .2) - .5, lat + .33) * vec2(9., 7.); float s = length(storm); c = mix(c, vec3(.80,.28,.13) * (1. + .25 * sin(s * 14. - time * .6 + atan(storm.y, storm.x) * 2.)), smoothstep(1., .5, s) * .8);
 float day = dot(n, KEY); float l = smoothstep(-.12, .75, day);
 // The ring throws its shadow on it, and it glows a little in its light.
 float k = -dot(at - middle, up) / dot(KEY, up); vec3 hit = at + KEY * k - middle; float r = length(hit) / size; float ring = k > 0. ? smoothstep(1.35, 1.5, r) * smoothstep(3.1, 2.9, r) * (.35 + .45 * texture2D(noise, vec2(r * .9, .5)).r) : 0.;
 c = pow(c, vec3(1.25)); c *= l * (1. - ring) * .92 + vec3(.030,.034,.045) * (.5 - .5 * n.z + .5);
 float rim = pow(1. - max(dot(n, v), 0.), 3.4); c += vec3(.95,.70,.42) * rim * smoothstep(-.25, .5, day) * .55; c += vec3(.9,.88,.84) * .06 * rim;
 gl_FragColor = vec4(c, 1.); }`,
  }));
  const rings = orbits(middle, size, SIDE, AHEAD);
  ball.frustumCulled = false;
  ball.renderOrder = 8;
  ball.layers.enable(1);

  // The letters that will fall: the nearest ones, from all sides.
  const MANY = innerWidth < 700 ? 230 : 330;
  const wanted = page.letters
    .map((letter, k) => ({ k, letter, far: Math.hypot((letter.x - word.x) / 1.35, letter.y - word.y) }))
    .filter(({ far, letter }) => letter.size === 1 && far > word.radius * 0.5 && letter.y > page.words[i + 1].y + 2.2)
    .sort((a, b) => a.far - b.far)
    .slice(0, MANY)
    .map(({ k, letter, far }, n) => {
      const lane = Math.random();
      // Two rings with a gap between them, as the real one has.
      const wide = lane < 0.62 ? 1.5 + (lane / 0.62) * 0.78 : 2.46 + ((lane - 0.62) / 0.38) * 0.52;
      return { k, letter, start: 1.16 + (far - word.radius * 0.5) * 0.105 + Math.random() * 0.9, wide, angle: Math.atan2(letter.y - word.y, letter.x - word.x) + Math.random() * 0.8, off: (Math.random() - 0.5) * 0.07, spin: Math.random() * 6, n };
    });
  const first = loose.take(MANY);
  let t = 0;
  let fallen = 0;
  const [p, q, e, base, own] = [new THREE.Vector3(), new THREE.Quaternion(), new THREE.Euler(), new THREE.Matrix4(), new THREE.Quaternion()];
  base.makeBasis(SIDE, AHEAD, TILT);
  const flat = new THREE.Quaternion().setFromRotationMatrix(base);
  return {
    parts: [mesh, ball, rings.mesh],
    light: [0.5, 0.42, 0.62],
    get fallen() { return fallen; },
    onFall: () => {},
    /** `rest` 0 to 1: it goes back down into the hole. */
    tick(dt, open, rest) {
      mesh.visible = open > 0;
      const isHere = open > 0.25 && rest < 1;
      ball.visible = isHere;
      if (!isHere) {
        rings.move(0);
        for (let n = 0; n < MANY && open > 0; n++) loose.hide(first + n);
        paper.dent.value.set(word.x, word.y, 0, word.radius);
        return;
      }
      t += dt;
      uniforms.t.value = t;
      const rise = 1 - (1 - Math.min(1, t / 2.6)) ** 3;
      const down = rest * rest * (3 - 2 * rest);
      size.value = word.radius * 0.55 * (0.35 + 0.65 * rise);
      const high = (-7 + rise * 12.6) * (1 - down) - 24 * down;
      middle.value.set(word.x, word.y + Math.sin(t * 0.7) * 0.14, high + Math.sin(t * 0.9) * 0.12);
      rings.move(t);
      paper.dent.value.set(word.x, word.y, rise * (0.50 + 0.03 * Math.sin(t * 1.3)) * (1 - down), word.radius);
      for (const one of wanted) {
        const s = t - one.start;
        if (s < 0 || one.isMissing) continue;
        if (!one.isGone) {
          if ((one.isMissing = page.isGone(one.k))) continue;
          one.isGone = true;
          fallen++;
          page.more.setY(one.k, 1);
          page.more.needsUpdate = true;
          this.onFall(fallen, one.letter.x);
        }
        // Kepler: the nearer, the faster.
        const way = size.value * one.wide;
        one.angle += dt * angularSpeed(way);
        p.copy(SIDE).multiplyScalar(Math.cos(one.angle) * way).addScaledVector(AHEAD, Math.sin(one.angle) * way).addScaledVector(TILT, one.off).add(middle.value);
        const come = 1 - (1 - Math.min(1, s / 1.86)) ** 3;
        const [x, y] = [one.letter.x + 0.25, one.letter.y + 0.25];
        // On the way it is swept round the planet.
        const lift = Math.sin(come * Math.PI) * 2.2;
        const place = [x + (p.x - x) * come, y + (p.y - y) * come, (p.z) * come + lift];
        e.set(0, 0, one.angle + Math.PI / 2 + Math.sin(t + one.spin) * 0.25);
        own.copy(flat).multiply(q.setFromEuler(e));
        q.set(0, 0, 0, 1).slerp(own, come);
        // In the shadow of the planet it is dark.
        const [dx, dy, dz] = [place[0] - middle.value.x, place[1] - middle.value.y, place[2] - middle.value.z];
        const along = dx * -0.42 + dy * 0.62 + dz * 0.66;
        const across = Math.sqrt(Math.max(0, dx * dx + dy * dy + dz * dz - along * along));
        const isDark = along < 0 && across < size.value * 1.0;
        loose.set(first + one.n, ...place, 1 - 0.14 * come, q, one.letter.cell, come * (isDark ? 0.03 : 0.8), 1);
      }
      void world;
    },
  };
}
