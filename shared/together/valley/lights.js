// Windows and lanterns: thousands of single lights, each with its place, its moment and its pool of light on the ground.
import * as THREE from "three";
import { gorgeAt, houses, people, PLACES, randomOf } from "./land.js";
import { paint, target, world } from "./paint.js";

const NEVER = 1e9;
/** A ring of joy that runs through the valley: x, z, how far, how strong. */
export const joy = { value: new THREE.Vector4(0, 0, 0, 0) };
/** Goes up whenever the spread is played anew. */
let change = 0;
export const points = { size: { value: 1 }, joy, lanterns: { value: 1 }, windows: { value: 1 } };

const HEAD = `attribute vec4 from, to, own; uniform float size, lanterns, windows; uniform vec4 joy; varying vec4 hue; varying float big;`;
const LIGHT = `
float gladly(vec3 p){ float d = distance(p.xz, joy.xy) - joy.z; return joy.w * exp(-d * d / (d > 0. ? 900. : 16000.)); }
/** xyz where it is, w how bright. own: litAt or how far from the lamp, how long it is on its way, a number of its own, 0 for a window and 1 for a lantern */
vec4 light(){
  if (own.w < .5) {
    float on = lamp * (1. - step(own.x, wave));
    // Just before it goes out it flickers.
    float close = smoothstep(70., 0., own.x - wave) * step(1., wave); on *= 1. - close * step(.4, hash(vec2(own.z, floor(time * 24.))));
    on += smoothstep(to.w, to.w + 1.3, now);
    return vec4(to.xyz, on * from.w * windows * (1. + .06 * sin(time * (1.3 + own.z) + own.z * 80.)));
  }
  float t = clamp((now - own.x) / own.y + 1., 0., 1.); float e = t * t * (3. - 2. * t);
  vec3 p = mix(from.xyz, to.xyz, e); p.y += 1.15 + sin(e * PI) * .5;
  float on = step(own.x - own.y, now) * lanterns; float s = own.z * 60.;
  p.xz += vec2(sin(time * .7 + s), cos(time * .53 + s * 1.7)) * .5;
  p.y += min(gladly(p), 1.) * 1.1;
  on *= .45 + 1.1 * fract(own.z * 91.7) * fract(own.z * 91.7);
  float flick = 1. + .10 * sin(time * (6. + own.z * 5.) + s) + .06 * sin(time * 13. + s * 3.);
  return vec4(p, on * flick * (1. + 2.4 * smoothstep(.75, 0., abs(now - own.x))));
}`;

export function makeLights(renderer) {
  const random = randomOf(77);
  const [from, to, own] = [[], [], []];
  const { mast } = PLACES;
  // Windows: a few on every side of a house, a hand's breadth in front of the wall
  const windowOf = [];
  houses.forEach(({ x, y, z, turn, size: [w, h, d], kind }, i) => {
    const [c, s] = [Math.cos(turn), Math.sin(turn)];
    const many = kind === "tower" ? 1 : 3 + Math.floor(random() * 4);
    for (let k = 0; k < many; k++) {
      const side = random() < 0.62 ? [(random() - 0.5) * w * 0.8, (random() < 0.86 ? 1 : -1) * (d / 2 + 0.3)] : [(random() < 0.5 ? 1 : -1) * (w / 2 + 0.3), (random() - 0.5) * d * 0.7];
      const px = x + side[0] * c + side[1] * s;
      const pz = z - side[0] * s + side[1] * c;
      const up = kind === "tower" ? h - 3 : 1.3 + 2.7 * Math.floor(random() * Math.max(1, h / 2.9));
      from.push(0, 0, 0, 0.16 + random() ** 3 * 1.5);
      to.push(px, y + up, pz, NEVER);
      own.push(Math.hypot(px - mast.x, pz - mast.z) * (0.94 + random() * 0.12), 0, random(), 0);
      windowOf.push(i);
    }
  });
  const windowMany = windowOf.length;
  for (const { x, y, z } of people) {
    from.push(x, y, z, 0);
    to.push(x, y, z, 0);
    own.push(NEVER, 1, random(), 1);
  }
  const g = new THREE.BufferGeometry();
  const attribute = (list) => new THREE.BufferAttribute(new Float32Array(list), 4);
  const [aFrom, aTo, aOwn] = [attribute(from), attribute(to), attribute(own)];
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array((from.length / 4) * 3), 3));
  g.setAttribute("from", aFrom);
  g.setAttribute("to", aTo);
  g.setAttribute("own", aOwn);

  const shown = new THREE.Points(g, paint({
    uniforms: points,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    head: HEAD,
    vertex: `${LIGHT}
    void main(){ vec4 l = light(); at = l.xyz; if (mirrored > .5 && at.y < .1) l.w = 0.;
      vec3 warm = own.w < .5 ? mix(vec3(1., .40, .10), vec3(1., .66, .30), fract(own.z * 7.7)) : mix(vec3(1., .42, .10), vec3(1., .58, .20), fract(own.z * 5.3));
      vec4 v = viewMatrix * vec4(at, 1.); float d = -v.z; float px = size * projectionMatrix[1][1];
      float real = px * (own.w < .5 ? 1.0 : .34) / d; // how large the thing itself is, in pixels
      float glad = gladly(at);
      big = clamp(real * 4.6 + 1.9 * size / 800., 2.1, own.w < .5 ? 12. : 150.);
      float far = 1. / (1. + d * .00042);
      float strong = own.w < .5 ? .95 * smoothstep(60., 170., d) : 1.7 * smoothstep(5., 16., d) + .3;
      hue = vec4(warm, l.w * (mirrored > .5 ? .42 : 1.) * strong * far * (1. + glad * 2.6) * mix(1., 9. / (big * big) * 2., smoothstep(12., 60., big)));
      gl_Position = projectionMatrix * v; gl_Position.z -= .0009 * gl_Position.w * step(20., d); gl_PointSize = big * (1. + min(glad, 1.) * .5);
      if (l.w < .004 || d < .5) gl_Position = vec4(9., 9., 9., 1.); }`,
    fragment: `void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard; float core = exp(-r * 9.), halo = (1. - r) * exp(-r * 2.4) * .14;
      gl_FragColor = vec4(mix(hue.rgb, vec3(1., .82, .52), core * .35) * (core + halo) * hue.a, 1.); }`,
  }));
  shown.frustumCulled = false;
  shown.renderOrder = 5;

  // The same lights from straight above, as pools on the ground. This is how thousands of them light the walls and the mist.
  const pools = target(1024, 1126, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  world.pools.value = pools.texture;
  const above = new THREE.Scene();
  const pool = new THREE.Points(g, paint({
    uniforms: points,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    blending: THREE.AdditiveBlending,
    head: HEAD,
    vertex: `${LIGHT}
    void main(){ vec4 l = light(); vec2 m = onMap(l.xyz); gl_Position = vec4(m * 2. - 1., 0., 1.); big = own.w < .5 ? 9. : 8.; gl_PointSize = big;
      hue = vec4(own.w < .5 ? vec3(1., .56, .24) : vec3(1., .52, .19), l.w * (own.w < .5 ? .055 : .16) * (1. + gladly(l.xyz) * 1.6)); if (l.w < .004) gl_Position = vec4(9., 9., 9., 1.); }`,
    fragment: `void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard; gl_FragColor = vec4(hue.rgb * hue.a * (1. - r) * (1. - r) / (.35 + r * 3.), 1.); }`,
  }));
  pool.frustumCulled = false;
  above.add(pool);
  const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  let stillFor = 0;
  let was = "";
  function drawPools() {
    // Nothing to do while nobody carries anything anywhere.
    const { lamp, wave, now } = world;
    const is = [lamp.value.toFixed(2), wave.value.toFixed(0), now.value.toFixed(2), joy.value.w.toFixed(2), points.lanterns.value.toFixed(2), change].join();
    stillFor = is === was ? stillFor + 1 : 0;
    was = is;
    if (stillFor > 2) return;
    renderer.setRenderTarget(pools);
    renderer.setClearColor(0x000000, 1);
    renderer.clear();
    renderer.render(above, flat);
  }

  // Small figures under the lanterns, for the ones one comes close to
  const crowd = makeCrowd(aTo, aOwn, windowMany);

  return { shown, crowd, drawPools, spread: makeSpread({ aFrom, aTo, aOwn, windowMany, windowOf }) };
}

function makeCrowd(aTo, aOwn, start) {
  const [position, normal, part] = [[], [], []];
  const ring = (outline, sides, kind) => {
    for (let i = 1; i < outline.length; i++) for (let k = 0; k < sides; k++) {
      const [[r0, y0], [r1, y1]] = [outline[i - 1], outline[i]];
      const [a, b] = [(k / sides) * Math.PI * 2, ((k + 1) / sides) * Math.PI * 2];
      const lean = (r0 - r1) / Math.hypot(r0 - r1, y1 - y0);
      for (const [r, y, w] of [[r0, y0, a], [r1, y1, b], [r0, y0, b], [r0, y0, a], [r1, y1, a], [r1, y1, b]]) {
        position.push(Math.cos(w) * r, y, Math.sin(w) * r);
        normal.push(Math.cos(w), lean, Math.sin(w));
        part.push(kind);
      }
    }
  };
  ring([[0.3, 0], [0.2, 0.95], [0.21, 1.28], [0.06, 1.42]], 6, 0);
  ring([[0.04, 1.4], [0.13, 1.56], [0.03, 1.72]], 6, 1);
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute("part", new THREE.Float32BufferAttribute(part, 1));
  const many = aTo.count - start;
  const spot = new Float32Array(many * 4);
  for (let i = 0; i < many; i++) spot.set([aTo.getX(start + i), aTo.getY(start + i), aTo.getZ(start + i), aOwn.getZ(start + i)], i * 4);
  const lit = new THREE.InstancedBufferAttribute(new Float32Array(many).fill(NEVER), 1);
  g.setAttribute("spot", new THREE.InstancedBufferAttribute(spot, 4));
  g.setAttribute("litAt", lit);
  g.instanceCount = many;
  const mesh = new THREE.Mesh(g, paint({
    uniforms: { ...points, crowdNear: { value: 12 } },
    head: "attribute vec4 spot; attribute float part, litAt; uniform float crowdNear; varying vec3 up; varying vec4 it;",
    vertex: `void main(){ float s = spot.w; float d = distance(spot.xyz, cameraPosition); vec3 p = position * (.88 + .24 * fract(s * 31.)); float a = s * 40.; mat2 r = mat2(cos(a), sin(a), -sin(a), cos(a)); p.xz = r * p.xz * (1. + .25 * fract(s * 17.));
      up = normal; up.xz = r * up.xz; at = p + spot.xyz; it = vec4(s, part, smoothstep(litAt - .6, litAt, now), position.y);
      gl_Position = d > 620. || d < crowdNear ? vec4(9., 9., 9., 1.) : projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragment: `void main(){ vec3 n = normalize(up); float h = fract(it.x * 53.); vec3 k = h < .3 ? vec3(.23, .075, .045) : h < .55 ? vec3(.045, .075, .14) : h < .8 ? vec3(.20, .15, .06) : vec3(.10, .12, .09);
      if (it.y > .5) k = mix(vec3(.30, .19, .13), vec3(.11, .06, .04), step(.6, fract(it.x * 19.)));
      vec3 c = k * lit(at, n, .8); float a = it.x * 60.; vec3 v = normalize(vec3(sin(a), .1, cos(a)));
      c += k * FLAME * it.z * (.35 + 2.2 * max(dot(n, v), 0.)) * exp(-pow((it.w - 1.) * 1.5, 2.)); c += k * poolOn(at, 0.) * .5;
      gl_FragColor = vec4(c, 1.); }`,
  }));
  mesh.frustumCulled = false;
  mesh.userData.litAt = lit;
  return mesh;
}

/**
 * The light goes from one to the next. It is really played through person by person: everybody is lit by somebody who stands within reach and
 * has light already, never across the gorge. Nobody's light gets less by it.
 */
function makeSpread({ aFrom, aTo, aOwn, windowMany, windowOf }) {
  const REACH = 27;
  const many = people.length;
  const cells = new Map();
  const key = (x, z) => Math.floor(x / REACH) * 4096 + Math.floor(z / REACH);
  people.forEach(({ x, z }, i) => {
    const k = key(x, z);
    if (!cells.has(k)) cells.set(k, []);
    cells.get(k).push(i);
  });
  const around = people.map(({ x, z, side }, i) => {
    const all = [];
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      for (const n of cells.get(key(x + a * REACH, z + b * REACH)) ?? []) {
        if (n === i) continue;
        const other = people[n];
        const d = Math.hypot(other.x - x, other.z - z);
        if (d < REACH && other.side === side) all.push([n, d * (0.55 + 0.9 * (((i * 7919 + n * 104729) % 997) / 997))]);
      }
    }
    return all;
  });
  const at = new Float64Array(many).fill(Infinity);
  const giver = new Int32Array(many).fill(-1);
  const hands = new Int32Array(many);
  const fixed = new Set();
  // Who is nearest to a house brings the light to its windows.
  const neighbour = houses.map(({ x, z }) => {
    let [best, who] = [1e9, 0];
    people.forEach((one, i) => {
      const d = (one.x - x) ** 2 + (one.z - z) ** 2;
      if (d < best) [best, who] = [d, i];
    });
    return who;
  });
  let order = new Float64Array(0);
  /** The pace: metres in a second, and it doubles every `double` seconds, because everybody who has light gives it on. */
  const pace = { from: 0, speed: 5, double: 2.6, most: 90 };
  const later = (t, d) => {
    const speed = Math.min(pace.most, pace.speed * 2 ** (Math.max(0, t - pace.from) / pace.double));
    const next = t + d / speed;
    return next;
  };
  function play() {
    const now = world.now.value;
    const heap = [];
    const push = (t, i) => {
      let k = heap.length;
      heap.push([t, i]);
      while (k > 0) {
        const up = (k - 1) >> 1;
        if (heap[up][0] <= heap[k][0]) break;
        [heap[up], heap[k]] = [heap[k], heap[up]];
        k = up;
      }
    };
    const pop = () => {
      const [first] = heap;
      const last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        for (let k = 0; ; ) {
          const [l, r] = [2 * k + 1, 2 * k + 2];
          let low = k;
          if (l < heap.length && heap[l][0] < heap[low][0]) low = l;
          if (r < heap.length && heap[r][0] < heap[low][0]) low = r;
          if (low === k) break;
          [heap[low], heap[k]] = [heap[k], heap[low]];
          k = low;
        }
      }
      return first;
    };
    for (let i = 0; i < many; i++) {
      if (!fixed.has(i) && at[i] > now) at[i] = Infinity;
      if (at[i] < Infinity) push(at[i], i);
    }
    while (heap.length) {
      const [t, i] = pop();
      if (t > at[i]) continue;
      for (const [n, d] of around[i]) {
        if (fixed.has(n)) continue;
        const next = later(t, d);
        if (next >= at[n] - 1e-9 || (at[n] <= now && at[n] < Infinity)) continue;
        at[n] = next;
        giver[n] = i;
        hands[n] = hands[i] + 1;
        push(next, n);
      }
    }
    show();
  }
  function show() {
    change++;
    const { litAt } = lights;
    for (let i = 0; i < many; i++) {
      const k = windowMany + i;
      const t = at[i] === Infinity ? NEVER : at[i];
      aOwn.array[k * 4] = t;
      const g = giver[i];
      if (g >= 0 && t < NEVER) {
        aFrom.setXYZ(k, people[g].x, people[g].y, people[g].z);
        aOwn.array[k * 4 + 1] = Math.max(0.35, Math.min(2.2, t - at[g]));
      }
      if (litAt) litAt.array[i] = t;
    }
    aOwn.needsUpdate = aFrom.needsUpdate = true;
    if (litAt) litAt.needsUpdate = true;
    const house = lights.house;
    houses.forEach((one, h) => (house.array[h] = at[neighbour[h]] === Infinity ? NEVER : at[neighbour[h]] + 0.8 + one.seed * 2.6));
    house.needsUpdate = true;
    for (let w = 0; w < windowMany; w++) aTo.array[w * 4 + 3] = house.array[windowOf[w]] + (aOwn.array[w * 4 + 2] - 0.3);
    aTo.needsUpdate = true;
    order = Float64Array.from(at).sort();
  }
  const lights = {
    litAt: undefined,
    house: undefined,
    pace,
    people,
    at,
    /** Who stands nearest to a spot, on one side if one is given. */
    nearest(x, z, side = 0) {
      let [best, who] = [1e9, 0];
      people.forEach((one, i) => {
        if (side && one.side !== side) return;
        const d = (one.x - x) ** 2 + (one.z - z) ** 2;
        if (d < best) [best, who] = [d, i];
      });
      return who;
    },
    /** Gives light to somebody at a time, and from there it goes on by itself. */
    give(who, when = world.now.value) {
      at[who] = Math.min(at[who], when);
      fixed.add(who);
      play();
    },
    /** Everybody within r metres of a spot who does not have light yet and stands near somebody who has gets it now. Says how many. */
    touch(x, z, r) {
      const now = world.now.value;
      const all = [];
      people.forEach((one, i) => {
        if (at[i] <= now + 0.05 || (one.x - x) ** 2 + (one.z - z) ** 2 > r * r) return;
        all.push(i);
      });
      if (!all.length || !people.some((one, i) => at[i] <= now && (one.x - x) ** 2 + (one.z - z) ** 2 < (r + 60) ** 2 && one.side === people[all[0]].side)) return 0;
      for (const i of all) {
        at[i] = now + 0.03 + Math.hypot(people[i].x - x, people[i].z - z) * 0.012;
        const near = around[i].filter(([n]) => at[n] <= now).sort((a, b) => a[1] - b[1])[0];
        giver[i] = near ? near[0] : giver[i];
        hands[i] = near ? hands[near[0]] + 1 : 1;
        fixed.add(i);
      }
      play();
      return all.length;
    },
    /** Everybody has light since long ago. */
    all() {
      at.fill(-100);
      show();
    },
    none() {
      at.fill(Infinity);
      fixed.clear();
      giver.fill(-1);
      show();
    },
    count(now = world.now.value) {
      let [low, high] = [0, order.length];
      while (low < high) {
        const middle = (low + high) >> 1;
        if (order[middle] <= now) low = middle + 1;
        else high = middle;
      }
      return low;
    },
    /** When the last one gets it. */
    get done() {
      for (let i = order.length - 1; i >= 0; i--) if (order[i] < Infinity) return order[i];
      return 0;
    },
    /** How many hands the longest chain has. */
    get longest() {
      return hands.reduce((a, b) => Math.max(a, b), 0);
    },
    sideOf: (x, z) => (x < gorgeAt(z) ? -1 : 1),
  };
  return lights;
}
