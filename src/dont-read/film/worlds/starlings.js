// Starlings at dusk. They come out of the word, take the letters off the page and fly them as one flock.
// Each bird knows only its seven nearest neighbours, and nobody leads.
import { THREE, world } from "../stage.js";
import { PAPER, paper } from "../page.js";
import { createPortal } from "./portal.js";

const SEE = `
float reed(vec2 p, float s){ float x = p.x * 26. + s * 17.; float id = floor(x), f = fract(x) - .5; float high = .10 + .22 * hash(vec2(id, s)) ; f += sin(p.y * 9. + id + time * .9) * .16 * p.y / .3; return smoothstep(.10, .04, abs(f) * (1. + 2. * p.y)) * step(p.y, high) + smoothstep(.16, .09, abs(f)) * step(high - .07, p.y) * step(p.y, high); }
vec3 seen(vec2 h, vec3 ray){
  vec2 to = -ray.xy / ray.z; vec2 q = h - to * .7; float y = q.y * .5 + .5;
  vec3 c = mix(vec3(1.35,.52,.16), vec3(.92,.24,.22), smoothstep(.06, .34, y)); c = mix(c, vec3(.34,.13,.32), smoothstep(.26, .68, y)); c = mix(c, vec3(.055,.06,.20), smoothstep(.58, 1.15, y));
  float a = texture2D(noise, vec2(q.x * .10 + time * .002, q.y * .34)).r * .65 + texture2D(noise, vec2(q.x * .23 - time * .003, q.y * .9)).g * .35;
  c = mix(c, vec3(1.5,.60,.28) * (1.25 - y), smoothstep(.50, .78, a) * .75 * smoothstep(.05, .3, y));
  c += vec3(2.4,1.1,.4) * exp(-length((q - vec2(-.28,-.66)) * vec2(1., 1.5)) * 3.6);
  c = mix(c, vec3(5.,2.6,1.1), smoothstep(.115, .108, length(q - vec2(-.28, -.66))));
  // A far flock that did not come out
  // Wetland: a strip of water, black land, reeds close by.
  float land = -.70 + .02 * sin(q.x * 9.) + .014 * sin(q.x * 23.);
  if (q.y < land) { vec2 m = vec2(q.x + (texture2D(noise, vec2(q.x * .3, q.y * 3. + time * .05)).r - .5) * .05, 2. * land - q.y); c = mix(vec3(1.35,.52,.16), vec3(.60,.20,.24), smoothstep(0., .4, land - q.y)) * .55 + vec3(2.4,1.,.35) * exp(-abs(m.x + .28) * 9.) * .5; }
  c = mix(c, vec3(.045,.018,.035), smoothstep(.012, .0, abs(q.y - land - .012)));
  vec2 r = h + to * .1; float dark = reed(r + vec2(0., .93), 1.) + reed(r * .8 + vec2(.2, .86), 2.); c = mix(c, vec3(.016,.008,.02), clamp(dark, 0., 1.));
  return c;
}`;

export function createStarlings(i, word, page, loose) {
  const { mesh, uniforms } = createPortal(i, word, SEE);
  const MANY = innerWidth < 700 ? 330 : 560;
  const [at, go, lean] = [new Float32Array(MANY * 3), new Float32Array(MANY * 3), new Float32Array(MANY)];
  const near = new Int16Array(MANY * 7).fill(-1);
  const letterOf = new Int32Array(MANY).fill(-1);
  const has = new Uint8Array(MANY);
  const born = new Float32Array(MANY);
  for (let k = 0; k < MANY; k++) {
    const angle = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * word.radius * 0.5;
    at.set([word.x + Math.cos(angle) * r, word.y + Math.sin(angle) * r, -9 - Math.random() * 26], k * 3);
    go.set([0, 0, 12], k * 3);
    born[k] = Math.random();
  }
  // One bird: a body, a tail, and two wings of two pieces that beat.
  const g = new THREE.InstancedBufferGeometry();
  // [along, to the side, up], and how far out on the wing a corner lies
  const corner = [];
  const wing = [];
  const add = (...list) => list.forEach(([x, y, z, w]) => { corner.push(x, y, z); wing.push(w); });
  const [beak, back, belly, end] = [[0.5, 0, 0, 0], [0.08, 0, 0.09, 0], [0.08, 0, -0.08, 0], [-0.34, 0, 0.01, 0]];
  for (const s of [-1, 1]) {
    const flank = [0.12, 0.095 * s, 0, 0];
    add(beak, flank, back, beak, belly, flank, back, flank, end, belly, end, flank);
    add(end, [-0.52, 0.10 * s, 0, 0], [-0.5, 0, 0, 0]);
    add([0.24, 0.05 * s, 0.02, 0.05], [0.20, 0.40 * s, 0.02, 0.5], [-0.10, 0.06 * s, 0.02, 0.05]);
    add([0.20, 0.40 * s, 0.02, 0.5], [-0.10, 0.34 * s, 0.02, 0.45], [-0.10, 0.06 * s, 0.02, 0.05]);
    add([0.20, 0.40 * s, 0.02, 0.5], [-0.16, 0.86 * s, 0.02, 1], [-0.10, 0.34 * s, 0.02, 0.45]);
  }
  g.setAttribute("position", new THREE.Float32BufferAttribute(corner, 3));
  g.setAttribute("wing", new THREE.Float32BufferAttribute(wing, 1));
  const [placeA, wayA] = [new THREE.InstancedBufferAttribute(new Float32Array(MANY * 4), 4), new THREE.InstancedBufferAttribute(new Float32Array(MANY * 4), 4)].map((one) => one.setUsage(THREE.DynamicDrawUsage));
  g.setAttribute("place", placeA);
  g.setAttribute("way", wayA);
  g.instanceCount = MANY;
  const birds = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: { ...uniforms },
    side: THREE.DoubleSide,
    vertexShader: `attribute float wing; attribute vec4 place, way; varying vec3 vN, at; varying float vWing; ${PAPER}
void main(){ vec3 f = normalize(way.xyz), s = normalize(cross(vec3(0., 0., 1.), f) + vec3(.0001)), u = cross(f, s); float c = cos(way.w), r = sin(way.w); vec3 s2 = s * c + u * r, u2 = u * c - s * r;
 float fast = 24. + fract(place.w * 7.3) * 8., beat_ = sin(time * fast + place.w * 40.) * smoothstep(-.6, .3, sin(time * 1.7 + place.w * 23.)); vWing = wing;
 vec3 p = position; float a = beat_ * .95 * wing; p.z += sin(a) * abs(p.y) * 1.1; p.y *= cos(a) * .96; p.x -= wing * wing * .06 * beat_;
 p *= .74; at = place.xyz + f * p.x + s2 * p.y + u2 * p.z; vN = u2 - s2 * sign(position.y) * sin(a);
 gl_Position = isShadow > .5 ? shadowClip(at) : projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragmentShader: `varying vec3 vN, at; varying float vWing; ${PAPER}
void main(){ if (isShadow > .5) { gl_FragColor = vec4(at.z, 0., 0., 1.); return; }
 vec3 n = normalize(vN), v = normalize(eye - at); if (dot(n, v) < 0.) n = -n; float k = max(dot(n, KEY), 0.);
 // The feathers are black, and green and violet where the light slides over them.
 vec3 oil = .5 + .5 * cos(6.283 * (dot(n, v) * 1.6 + vec3(.05,.38,.62)));
 vec3 c = vec3(.010,.009,.014) + oil * vec3(.016,.020,.034) * (.3 + k) + vec3(.8,.75,.7) * pow(max(dot(n, normalize(KEY + v)), 0.), 30.) * .16;
 c = mix(c, vec3(.35,.10,.06), smoothstep(-1., -26., at.z) * .8); gl_FragColor = vec4(c, 1.); }`,
  }));
  birds.frustumCulled = false;
  birds.renderOrder = 8;
  birds.layers.enable(1);

  // Which letters will they come for? The ones around, the nearest first.
  const wanted = page.letters
    .map((letter, k) => ({ k, far: Math.hypot((letter.x - word.x) / 1.7, letter.y - word.y) * (0.85 + Math.random() * 0.3), letter }))
    .filter(({ far, letter }) => letter.size === 1 && far > word.radius * 0.72 && letter.y > page.words[i + 1].y + 2.4)
    .sort((a, b) => a.far - b.far)
    .slice(0, Math.floor(MANY * 0.86));
  const first = loose.take(wanted.length);
  wanted.forEach(({ k }, n) => (letterOf[n] = k));

  let t = 0;
  let turnOf = 0;
  let taken = 0;
  let isOver = false;
  const [q, e] = [new THREE.Quaternion(), new THREE.Euler()];
  const list = new Float32Array(7);

  function look(k) {
    list.fill(1e9);
    const [x, y, z] = [at[k * 3], at[k * 3 + 1], at[k * 3 + 2]];
    for (let n = 0; n < MANY; n++) {
      if (n === k) continue;
      const d = (at[n * 3] - x) ** 2 + (at[n * 3 + 1] - y) ** 2 + (at[n * 3 + 2] - z) ** 2;
      if (d >= list[6]) continue;
      let s = 6;
      while (s > 0 && list[s - 1] > d) {
        list[s] = list[s - 1];
        near[k * 7 + s] = near[k * 7 + s - 1];
        s--;
      }
      list[s] = d;
      near[k * 7 + s] = n;
    }
  }
  return {
    parts: [mesh, birds],
    light: [1.25, 0.5, 0.24],
    get taken() { return taken; },
    onTake: () => {},
    /** Where the middle of the flock wants to be; a hand can move it. */
    lure: { x: 0, y: 0, strong: 0 },
    /** `home` 0: they play over the page, 1: they go back into the evening. */
    tick(dt, open, home) {
      const isHere = open > 0.3 && !isOver;
      mesh.visible = open > 0;
      birds.visible = isHere;
      if (!isHere) {
        if (isOver) for (let n = 0; n < wanted.length; n++) loose.hide(first + n);
        return;
      }
      t += dt;
      uniforms.t.value = t;
      for (let s = 0; s < MANY / 3; s++) look((turnOf = (turnOf + 1) % MANY));
      const swing = Math.min(1, t / 5);
      const [mx, my, mz] = [
        word.x + (Math.sin(t * 0.83) * 8.5 + Math.sin(t * 1.9) * 2.5) * swing * (1 - this.lure.strong) + (this.lure.x - word.x) * this.lure.strong,
        word.y + (Math.sin(t * 1.13 + 0.8) * 5.4 + Math.cos(t * 2.3) * 1.4) * swing * (1 - this.lure.strong) + (this.lure.y - word.y) * this.lure.strong,
        3.9 + Math.sin(t * 0.7) * 1.4,
      ];
      let away = 0;
      for (let k = 0; k < MANY; k++) {
        const j = k * 3;
        let [ax, ay, az] = [0, 0, 0];
        let [cx, cy, cz, vx, vy, vz, many] = [0, 0, 0, 0, 0, 0, 0];
        for (let s = 0; s < 7; s++) {
          const n = near[k * 7 + s];
          if (n < 0) continue;
          many++;
          const [dx, dy, dz] = [at[n * 3] - at[j], at[n * 3 + 1] - at[j + 1], at[n * 3 + 2] - at[j + 2]];
          cx += dx; cy += dy; cz += dz;
          vx += go[n * 3]; vy += go[n * 3 + 1]; vz += go[n * 3 + 2];
          const d = Math.max(0.05, dx * dx + dy * dy + dz * dz);
          if (d < 2.4) { const p = -13 * (1 / d - 1 / 2.4) - 5; ax += dx * p; ay += dy * p; az += dz * p; }
        }
        if (many) {
          ax += (cx / many) * 5.5 + (vx / many - go[j]) * 2.6;
          ay += (cy / many) * 5.5 + (vy / many - go[j + 1]) * 2.6;
          az += (cz / many) * 5.5 + (vz / many - go[j + 2]) * 2.6;
        }
        const isOut = at[j + 2] > 0.6;
        const inHole = Math.hypot((at[j] - word.x) / 1.2, at[j + 1] - word.y);
        const goesFor = letterOf[k] >= 0 && !has[k] && t > 1.3 + born[k] * 3.6 && home < 0.5;
        if (home > 0.5) {
          // Through the hole and away, as water finds a drain.
          const isIn = at[j + 2] < 0.4;
          const [tx, ty, tz] = isIn ? [word.x + 1, word.y + 1, -90] : [word.x, word.y, inHole < word.radius * 0.62 ? -12 : 2.6];
          const [dx, dy, dz] = [tx - at[j], ty - at[j + 1], tz - at[j + 2]];
          const d = Math.hypot(dx, dy, dz) + 0.01;
          const s = isIn ? 26 : inHole < word.radius * 0.62 ? 18 : 22;
          ax = ax * 0.18 + ((dx / d) * s - go[j]) * 4.5; ay = ay * 0.18 + ((dy / d) * s - go[j + 1]) * 4.5; az = az * 0.18 + ((dz / d) * s - go[j + 2]) * 4.5;
        } else if (!isOut) {
          ax += (word.x - at[j]) * 7; ay += (word.y - at[j + 1]) * 7; az += 34;
        } else if (goesFor) {
          const { x, y } = page.letters[letterOf[k]];
          const [dx, dy, dz] = [x + 0.25 - at[j], y + 0.25 - at[j + 1], 0.45 - at[j + 2]];
          const d = Math.hypot(dx, dy, dz) + 0.01;
          ax = ax * 0.25 + (dx / d) * 95 - go[j] * 2.2; ay = ay * 0.25 + (dy / d) * 95 - go[j + 1] * 2.2; az = az * 0.25 + (dz / d) * 95 - go[j + 2] * 2.2;
          if (d < 0.75 && page.isGone(letterOf[k])) letterOf[k] = -1;
          else if (d < 0.75) {
            has[k] = 1;
            taken++;
            page.more.setY(letterOf[k], 1);
            page.more.needsUpdate = true;
            this.onTake(taken, x);
            go[j + 2] += 9;
          }
        } else {
          const [dx, dy, dz] = [mx - at[j], my - at[j + 1], mz - at[j + 2]];
          ax += dx * 1.7; ay += dy * 2.2; az += dz * 4.6;
          // A wave of density runs through them.
          const w = Math.sin(at[j] * 0.35 + at[j + 1] * 0.22 - t * 5.2) * 6;
          ax += w * 0.5; az += w;
        }
        // The page is the ground, except where it is torn.
        if (isOut && at[j + 2] < 1.4 && !goesFor && home < 0.5) az += (1.4 - at[j + 2]) * 60;
        const [bx, by] = [go[j], go[j + 1]];
        go[j] += ax * dt; go[j + 1] += ay * dt; go[j + 2] += az * dt;
        const fast = Math.hypot(go[j], go[j + 1], go[j + 2]) + 0.001;
        const keep = Math.min(home > 0.5 ? 30 : 17, Math.max(8.5, fast)) / fast;
        go[j] *= keep; go[j + 1] *= keep; go[j + 2] *= keep;
        const side = (bx * go[j + 1] - by * go[j]) / Math.max(20, bx * bx + by * by) / Math.max(dt, 0.004);
        lean[k] += (Math.max(-1.25, Math.min(1.25, side * 0.22)) - lean[k]) * Math.min(1, dt * 7);
        at[j] += go[j] * dt; at[j + 1] += go[j + 1] * dt; at[j + 2] += go[j + 2] * dt;
        if (home > 0.5 && at[j + 2] < -70) away++;
        placeA.setXYZW(k, at[j], at[j + 1], at[j + 2], born[k]);
        wayA.setXYZW(k, go[j], go[j + 1], go[j + 2], lean[k]);
        if (k < wanted.length && has[k]) {
          e.set(Math.sin(t * 6 + k) * 0.45 - go[j + 1] * 0.03, Math.sin(t * 4.7 + k * 2) * 0.5 + go[j] * 0.03, Math.sin(t * 3.1 + k) * 0.35);
          loose.set(first + k, at[j] - go[j] * 0.012, at[j + 1] - 0.62, at[j + 2] - 0.25, 1, q.setFromEuler(e), wanted[k].letter.cell, 0, at[j + 2] < -40 ? 0 : 1);
        }
      }
      placeA.needsUpdate = wayA.needsUpdate = true;
      if (home > 0.5 && away > MANY * 0.97) isOver = true;
      void world;
    },
    get isOver() { return isOver; },
  };
}
