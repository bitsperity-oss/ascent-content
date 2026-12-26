// The sea from very high above: thousands of islands to the edge of the world, and over the roofs the same small book.
// A model of independent verification. Positions, connections and count are illustrative.
import * as THREE from "three";
import { camera, isSmall, useSky, world } from "./stage.js";

export const NODES = 20000;
const LINKS = 8;
const R = 950;
const CELL = 13;
const GRID = 72;

const dice = (() => { let s = 99; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
const OWNERS = [new THREE.Color(0.1, 0.52, 0.5), new THREE.Color(1.0, 0.45, 0.04)];
export const HOME = { x: 7.5, z: -4.5 };

function islands() {
  const cells = new Float32Array(GRID * GRID * 4);
  const list = [];
  for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) {
    const [cx, cz] = [(i - GRID / 2 + 0.5) * CELL, (j - GRID / 2 + 0.5) * CELL];
    let [x, z] = [cx + (dice() - 0.5) * CELL * 0.62, cz + (dice() - 0.5) * CELL * 0.62];
    const far = Math.hypot(x, z);
    let r = 0.55 + dice() ** 2.6 * 2.7;
    if (dice() < 0.34 || far < 11) r = 0;
    // Our island stands next to the place where the stone lies.
    if (Math.floor(HOME.x / CELL + GRID / 2) === i && Math.floor(HOME.z / CELL + GRID / 2) === j) [x, z, r] = [HOME.x, HOME.z, 2.1];
    cells.set([x, z, r, dice()], (j * GRID + i) * 4);
    if (r > 0 && far < (GRID / 2) * CELL) list.push({ x, z, r });
  }
  return { cells, list };
}

export function createHigh() {
  const { cells, list } = islands();
  const map = new THREE.DataTexture(cells, GRID, GRID, THREE.RGBAFormat, THREE.FloatType);
  map.needsUpdate = true;

  // As many houses on an island as it has room for
  const room = list.reduce((sum, { r }) => sum + r ** 1.5, 0);
  const at = new Float32Array(NODES * 3);
  const own = [];
  for (const one of list) for (let k = Math.round((one.r ** 1.5 / room) * NODES * 1.02) + 1; k > 0 && own.length < NODES; k--) own.push(one);
  while (own.length < NODES) own.push(list[Math.floor(dice() * list.length)]);
  own.forEach(({ x, z, r }, i) => {
    const [a, d] = [dice() * 6.283, Math.sqrt(dice()) * r * 0.74];
    at.set([x + Math.cos(a) * d, 0.10 + dice() * 0.1, z + Math.sin(a) * d], i * 3);
  });

  // The one that is there before all the others: on our island, on the side of the eye
  let first = 0;
  for (let i = 0, best = Infinity; i < NODES; i++) {
    const far = Math.hypot(at[i * 3] - HOME.x, at[i * 3 + 2] - HOME.z - 0.7);
    if (far < best) [best, first] = [far, i];
  }

  // Whom each of them knows: some in the neighbourhood, the others anywhere in the world.
  const links = new Uint16Array(NODES * LINKS);
  for (let i = 0; i < NODES; i++) for (let k = 0; k < LINKS; k++) links[i * LINKS + k] = k < 5 ? Math.min(NODES - 1, Math.max(0, i + Math.round((dice() - 0.5) * 60))) : Math.floor(dice() * NODES);
  const back = Array.from({ length: NODES }, () => []);
  for (let i = 0; i < NODES; i++) for (let k = 0; k < LINKS; k++) back[links[i * LINKS + k]].push(i);

  /** One tells all it knows, and they tell all they know: when has everybody heard it, and over how many mouths? */
  function spread(start, isNear) {
    const when = new Float32Array(NODES).fill(Infinity);
    const steps = new Uint8Array(NODES);
    if (isNear) {
      // The first time it goes from island to island, like a wave
      for (let i = 0; i < NODES; i++) when[i] = i === first ? -9 : 0.25 + Math.hypot(at[i * 3] - HOME.x, at[i * 3 + 2] - HOME.z) / 80 + dice() * 0.5;
      return { when, steps: 0, last: 5 };
    }
    when[start] = 0;
    const slots = [[start]];
    let last = 0;
    for (let slot = 0; slot < slots.length; slot++) {
      for (const i of slots[slot] ?? []) {
        if (Math.floor(when[i] * 50) !== slot) continue;
        last = when[i];
        for (const j of [...links.subarray(i * LINKS, i * LINKS + LINKS), ...back[i]]) {
          const far = Math.hypot(at[i * 3] - at[j * 3], at[i * 3 + 2] - at[j * 3 + 2]);
          const t = when[i] + 0.09 + dice() * 0.07 + far * 0.00042;
          if (t >= when[j]) continue;
          when[j] = t;
          steps[j] = steps[i] + 1;
          (slots[Math.floor(t * 50)] ??= []).push(j);
        }
      }
    }
    return { when, steps: steps.reduce((a, b) => Math.max(a, b), 0), last };
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(at, 3));
  const heard = new THREE.BufferAttribute(new Float32Array(NODES), 1);
  g.setAttribute("heard", heard);
  const now = { value: 0 }, broadcast = { value: 1e6 };
  const tones = { value: [OWNERS[0].clone(), OWNERS[0].clone()] };
  const uniforms = { ...world, now, broadcast, tones, pixel: { value: 800 }, shown: { value: 1 }, before: { value: 0 } };
  const houses = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: `attribute float heard; uniform float now, pixel, shown, time, before, broadcast; uniform vec3 eye, tones[2]; varying vec3 tint; varying float big, flash, fade, origin;
void main(){
  vec3 p = position; float r2 = dot(p.xz, p.xz); p.y += sqrt(${(R * R).toFixed(1)} - r2) - ${R.toFixed(1)} + .32;
  // A book waiting for its first entry has a date far in the future.
  // Never exponentiate that delay. Zero times infinity would give an
  // undefined point size and could paint over the entire island.
  float since = now - heard;
  vec4 v = viewMatrix * vec4(p, 1.); float far = -v.z;
  vec3 c = vec3(0., -${R.toFixed(1)}, 0.);
  float over = dot(normalize(p - c), eye - c) - ${R.toFixed(1)};
  float visible = shown * max(before, smoothstep(0., .25, since));
  if (visible <= 0. || far <= .05 || over < 0.) {
    tint = vec3(0.); fade = 0.; flash = 0.; big = 0.; origin = 0.;
    gl_PointSize = 1.; gl_Position = vec4(0., 0., 2., 1.);
    return;
  }
  float arrived = step(0., since);
  tint = mix(tones[0], tones[1], arrived);
  flash = arrived * exp(-max(0., since) * 2.4);
  fade = visible * exp(-far * .0016);
  gl_Position = projectionMatrix * v;
  float s = pixel * .23 / far; big = smoothstep(8., 15., s);
  // Briefly show the first page at reading size. Once its neighbours
  // have heard, every copy has equal size, brightness and authority.
  origin = gl_VertexID == ${first} ? 1. - smoothstep(.02, 1.25, now - broadcast) : 0.;
  float size = max(s, pixel * .0085) * (1. + flash * .9);
  gl_PointSize = min(256., mix(size, pixel * .208, origin));
}`,
    fragmentShader: `varying vec3 tint; varying float big, flash, fade, origin;
// Two leaves, the leather binding, a line of ink and a gold seal.
vec4 firstPage(vec2 p){
  float x = abs(p.x);
  float u = min(x / .79, 1.);
  float y = p.y - .104 * sin(3.141593 * u) + .032;
  float edge = max(x - .79, abs(y) - .466);
  float sheet = 1. - smoothstep(-.012, .012, edge);
  float boards = 1. - smoothstep(.022, .047, max(x - .79, abs(y + .034) - .47));
  vec3 leather = mix(vec3(.085, .035, .018), vec3(.84, .40, .095), smoothstep(.46, .5, abs(y)));
  vec3 paper = vec3(1.16, 1.01, .73) * (.79 + .18 * cos(4.5 * u - 1.4) - .37 * exp(-x * 23.));
  float writing = step(.125, x) * step(x, .666) * step(abs(y), .286);
  float line = 1. - smoothstep(.042, .12, abs(fract(y * 7. + .5) - .5));
  paper = mix(paper, vec3(.11, .13, .12), writing * line * .73);
  float seal = length(p - vec2(.418, .097));
  paper = mix(paper, tint * .42, 1. - smoothstep(.181, .2, seal));
  float gold = 1. - smoothstep(.007, .019, abs(seal - .154));
  vec2 q = abs(p - vec2(.418, .097));
  gold += 1. - smoothstep(.009, .015, q.x * q.y * 5. + (q.x + q.y) * .095);
  paper = mix(paper, vec3(2.35, 1.35, .37), clamp(gold, 0., 1.));
  vec3 glow = vec3(1.4, .94, .34) * exp(-dot(p,p) * 4.5) * (1. - boards);
  return vec4(mix(leather, paper, sheet) * boards + glow, boards);
}
void main(){
  vec2 p = (gl_PointCoord - .5) * vec2(2., -2.); float r = length(p); if (r > 1.) discard;
  // Near by it is a small open book, far away a light
  float u = abs(p.x) / .92, sheet = 1. - step(1., u); float bow = .14 * sin(min(u, 1.) * 3.14159); float in_ = sheet * (1. - smoothstep(.56, .62, abs(p.y - bow + .04)));
  vec3 c = vec3(.98, .92, .78) * (.62 + .5 * smoothstep(.0, .35, u)); c = mix(c, tint * 1.25, step(.0, p.x) * step(abs(p.y - bow + .16), .22) * step(.16, u) * step(u, .86));
  c = mix(c, vec3(.25, .22, .3), step(p.x, 0.) * step(.1, u) * step(u, .8) * step(.5, fract((p.y - bow) * 4.5)) * .55);
  vec4 near = vec4(c * (.72 + flash * .8), 1.) * in_; near += vec4(1., .75, .4, 0.) * exp(-r * r * 4.) * (1. - in_) * .3;
  float dot_ = exp(-r * r * 5.); vec4 far = vec4((mix(vec3(1., .72, .38), tint * 1.5 + .15, .55)) * dot_ * (2.4 + flash * 5.), dot_ * .55);
  vec4 page = mix(far, near, big);
  if (origin > 0.) page = mix(page, firstPage(p), origin);
  gl_FragColor = page * fade;
}`,
  }));
  houses.frustumCulled = false;
  const over = new THREE.Scene();
  over.add(houses);

  const material = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: { ...world, map: { value: map }, back: { value: new THREE.Matrix4() }, stone: { value: 1 }, cover: { value: 1 }, hour: { value: 1 }, now },
    vertexShader: "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",
    fragmentShader: `varying vec2 uv_; uniform sampler2D noise, map, surface, light; uniform mat4 back; uniform vec3 eye, sun; uniform float time, stone, cover, now, hour;
float n2(vec2 p){ return texture2D(noise, p).r; }
const float R = ${R.toFixed(1)}; const vec3 C = vec3(0., -${R.toFixed(1)}, 0.);
float ball(vec3 o, vec3 d, float r){ vec3 v = o - C; float b = dot(v, d), q = b * b - dot(v, v) + r * r; return q < 0. ? -1. : -b - sqrt(q); }
vec3 airOf(vec3 d){
  float y = d.y, a = max(dot(d, sun), 0.);
  vec3 c = mix(vec3(.98, .72, .46), vec3(.30, .52, .78), smoothstep(-.12, .20, y)); c = mix(c, vec3(.05, .16, .42), smoothstep(.12, .75, y));
  vec3 late = mix(vec3(.98, .34, .20), vec3(.30, .16, .40), smoothstep(-.06, .10, y)); late = mix(late, vec3(.020, .045, .14), smoothstep(.06, .42, y));
  c = mix(late * mix(.35, 1., pow(max(dot(normalize(d.xz), normalize(sun.xz)), 0.), 1.5)), c, hour);
  return c * .9 + vec3(1., .62, .28) * (pow(a, 5.) * .35 + pow(a, 40.) * .8) + vec3(1., .85, .6) * smoothstep(.9994, .9998, a) * 30.;
}
void main(){
  vec4 e = back * vec4(uv_ * 2. - 1., 1., 1.); vec3 ray = normalize(e.xyz / e.w - eye);
  float t = ball(eye, ray, R); vec3 air = airOf(ray), c = air;
  float limb = 1.;
  if (t > 0.) {
    vec3 p = eye + ray * t, up = normalize(p - C); vec2 q = p.xz;
    float lod = log2(1. + t * .05);
    // the open sea
    float wide = n2(q * .004) * .6 + n2(q * .017 + .3) * .4;
    vec3 s = textureLod(surface, q * .23, lod).rgb + textureLod(surface, q.yx * .071, max(lod - 1.7, 0.)).rgb * 2.; float close_ = (1. - smoothstep(6., 60., t)); s += (textureLod(surface, q * .9 + .3, lod).rgb * .8 + textureLod(surface, q.yx * 2.7 + time * .01, lod).rgb * .5) * close_; vec3 n = normalize(up + vec3(-s.y, 0., -s.z) * .34 / (1. + t * .008));
    vec3 water = mix(vec3(.004, .060, .150), vec3(.008, .125, .215), wide);
    float shoal = 0.; vec3 land = vec3(0.); float isLand = 0., foam = 0.;
    vec2 cell = floor(q / ${CELL.toFixed(1)} + ${(GRID / 2).toFixed(1)});
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec4 k = texelFetch(map, ivec2(clamp(cell + vec2(i, j), 0., ${(GRID - 1).toFixed(1)})), 0);
      if (k.z <= 0.) continue;
      vec2 v = q - k.xy; float l = length(v) / k.z;
      vec2 u = v / max(length(v), .00001) * .11 + k.w * 7.;
      float coast = l + (n2(u) - .5) * .75 + (n2(q * .19 + k.w) - .5) * .28 + (n2(q * .8) - .5) * .08;
      shoal = max(shoal, (1. - smoothstep(1.0, 2.15, coast)) * (.75 + .5 * n2(q * .33 + k.w)));
      foam = max(foam, (1. - smoothstep(.0, .09, abs(coast - 1.86 + (n2(q * .5) - .5) * .25))) * smoothstep(.35, .7, n2(q * .9 + time * .004)));
      float in_ = 1. - smoothstep(.985, 1.02, coast);
      if (in_ > 0.) {
        vec2 g = vec2(n2(q * .9 + .02) - n2(q * .9 - .02), n2(q * .9 + vec2(-.02, .02)) - n2(q * .9 + vec2(.02, -.02))) * 5.;
        float high = 1. - smoothstep(.0, .9, coast); vec3 m = normalize(up + vec3(g.x, 0., g.y) * high * 1.3 + vec3(v.x, 0., v.y) / k.z * .55 * high);
        vec3 col = mix(vec3(.93, .82, .60), mix(vec3(.10, .24, .055), vec3(.33, .43, .10), n2(q * 1.7)), 1. - smoothstep(.80, .93, coast + (n2(q * 2.3) - .5) * .2));
        land = col * (vec3(.22, .27, .36) + vec3(1.35, 1.02, .66) * max(dot(m, sun), 0.) * 1.35); isLand = max(isLand, in_);
      }
    }
    water = mix(water, vec3(.02, .52, .52), clamp(shoal, 0., 1.) * .85); water = mix(water, vec3(.50, .80, .68), smoothstep(.72, 1.12, shoal) * .55);
    // The stone, on the floor of all this
    { vec2 v = q + ray.xz / ray.y * 1.6 + s.yz * .16; float r = length(v) * (1. + .05 * (n2(v / max(length(v), .00001) * .1) - .5) + .02 * s.x); float soft = .22;
      float ring = (1. - smoothstep(4.7 - soft, 4.7 + soft, r)) * smoothstep(1.05 - soft, 1.05 + soft, r);
      float net = pow(n2(q * .45 + time * .012) * n2(q * .37 - time * .01) * 2.4, 2.);
      vec3 pale = mix(vec3(.30, .72, .70), vec3(.86, .95, .80), .30 + .5 * n2(v * .16)) * (.72 + .7 * net) * (.62 + .42 * textureLod(light, v * .085, lod * .6).g) * (.8 + .4 * n2(v * .55));
      water = mix(water, vec3(.012, .30, .38), exp(-pow(max(r - 4.6, 0.) * .55, 2.)) * .8 * stone);
      pale *= mix(1.9, 1., hour); water = mix(water, pale, ring * .86 * stone); water = mix(water, vec3(.004, .10, .20), (1. - smoothstep(.7, 1.05, r)) * .7 * stone); }
    vec3 back_ = reflect(ray, n); back_.y = abs(back_.y); float bounce = .02 + .98 * pow(1. - clamp(dot(-ray, n), 0., 1.), 5.);
    c = mix(water * 1.15, min(airOf(back_), vec3(6.)), min(bounce, .75)); c += vec3(1., .72, .42) * pow(max(dot(n, normalize(sun - ray)), 0.), 260.) * mix(3.2, 1.3, close_);
    c = mix(c, vec3(1., .96, .88) * 1.05, foam * .75); c = mix(c, land, isLand);
    c *= mix(vec3(.20, .24, .36), vec3(1.), hour);
    limb = max(dot(-ray, up), 0.); c = mix(c, mix(vec3(.30, .13, .19), vec3(.82, .72, .62), hour), (1. - exp(-t * .0021)) * .82); c += vec3(1., .66, .36) * pow(max(dot(ray, sun), 0.), 6.) * .20;
  } else {
    float edge = length(cross(ray, eye - C)) - R; c = mix(air, mix(vec3(1., .46, .30), vec3(1., .86, .70), hour), .55 * exp(-max(edge, 0.) * .10));
  }
  // Clouds in five thin sheets, one over the other, so that they have a height
  float clear = 1.; vec3 sum = vec3(0.);
  for (int i = 0; i < 6; i++) {
    float h = 5.4 - float(i) * .45; float tc = ball(eye, ray, R + h); if (tc < 0. || (t > 0. && tc > t)) continue;
    vec2 q = (eye + ray * tc).xz; float k = float(i) / 5.;
    vec2 w = q + vec2(time * .12, 0.); float a = n2(w * .0062) * .62 + n2(w * .021 + .3) * .27 + n2(w * .075) * .13;
    vec2 to = sun.xz * 1.3; float b = n2((w + to) * .0062) * .62 + n2((w + to) * .021 + .3) * .27 + n2((w + to) * .075) * .13;
    float open_ = smoothstep(5., 26., length(q)) * .20; // it is clear over the stone
    float is = smoothstep(.60 + (1. - k) * .10 + .20 - open_, .76 + (1. - k) * .10 + .20 - open_, a) * cover * smoothstep(1.5, 9., tc);
    vec3 light = mix(vec3(.50, .50, .62), vec3(1.25, 1.02, .80), clamp(.55 + (a - b) * 6. + (1. - k) * .3, 0., 1.)); light = mix(light, vec3(.95, .78, .64), 1. - exp(-tc * .002)); light *= mix(vec3(.42, .24, .36), vec3(1.), hour);
    sum += clear * is * .62 * light; clear *= 1. - is * .62;
  }
  c = c * clear + sum;
  gl_FragColor = vec4(max(c, 0.), 1.);
}`,
  });

  let turn = 0;
  return {
    links: LINKS,
    houses: uniforms,
    look: material.uniforms,
    at: (i) => [at[i * 3], at[i * 3 + 1], at[i * 3 + 2]],
    /** Only one of them has a book. */
    alone() {
      broadcast.value = 1e6;
      heard.array.fill(1e9);
      heard.array[first] = -9;
      heard.needsUpdate = true;
      uniforms.before.value = 0;
      return [at[first * 3], at[first * 3 + 1], at[first * 3 + 2]];
    },
    /** Everybody hears it. Gives back over how many mouths it went at most, and how long it took on this stage. */
    tell(isNear = false) {
      const { when, steps, last } = spread(Math.floor(dice() * NODES), isNear);
      if (isNear) broadcast.value = now.value;
      else uniforms.before.value = 1;
      heard.array.set(when.map((t) => t + now.value));
      heard.needsUpdate = true;
      // The colours of the two owners in the village
      if (!isNear) tones.value[1].copy(OWNERS[(turn = 1 - turn)]), tones.value[0].copy(OWNERS[1 - turn]);
      return { steps, last, reached: when.reduce((n, t) => n + (t < Infinity), 0) };
    },
    show(is) {
      useSky(is ? { material, over, before: () => material.uniforms.back.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).invert() } : undefined);
    },
    isSmall,
  };
}
