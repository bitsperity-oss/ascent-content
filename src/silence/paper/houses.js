// Houses with one window each and shutters that really turn on their hinges, and the people who walk between them.
import { circle, cut as cutOut, glue, luck, rgb } from "./cut.js";
import { paper, scene, THREE, world } from "./stage.js";

const FACADE = 1, ROOF = 2, PANE = 3, LEFT = 4, RIGHT = 5, COAT = 6, LEG = 7, BACKLEG = 8, NOTE = 9, ARM = 10;

const window_ = { x: 0, y: 0.56, w: 0.27, h: 0.33 };
const arch = (w, h, y) => `M ${-w} ${y - h} L ${-w} ${y + h * 0.45} Q ${-w} ${y + h} 0 ${y + h} Q ${w} ${y + h} ${w} ${y + h * 0.45} L ${w} ${y - h} Z`;
const box = (x0, y0, x1, y1) => `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${y1} L ${x0} ${y1} Z`;

/** `isPlain`: for the many far ones, without everything one does not see from there. */
function house(kind, isPlain) {
  const [w, eaves, top] = [[0.5, 0.98, 1.42], [0.41, 1.12, 1.72], [0.56, 0.98, 1.26]][kind];
  const { y, w: ww, h } = window_;
  const cut = isPlain ? (shape, ink, how) => cutOut(shape, ink, { ...how, edge: 0, fine: 3 }) : cutOut;
  const pieces = [cut(`M ${-w} -.5 L ${-w} ${eaves} L 0 ${top} L ${w} ${eaves} L ${w} -.5 Z`, "white", { z: 0, thick: 0.05, edge: 0.014, free: FACADE })];
  const over = 0.1;
  const slope = (top - eaves) / w;
  const roof = (side) => `M 0 ${top + 0.11} L ${side * (w + over)} ${eaves - slope * over + 0.09} L ${side * (w + over)} ${eaves - slope * over - 0.05} L 0 ${top - 0.05} Z`;
  if (kind === 2) pieces.push(cut(`M ${-w - 0.09} ${eaves - 0.06} L ${-w * 0.7} ${top + 0.12} L ${w * 0.7} ${top + 0.12} L ${w + 0.09} ${eaves - 0.06} Z`, "white", { z: 0.09, edge: 0.012, free: ROOF }));
  else pieces.push(cut(roof(-1), "white", { z: 0.09, edge: 0.012, free: ROOF }), cut(roof(1), "white", { z: 0.09, edge: 0.012, free: ROOF, shade: () => 0.82 }));
  pieces.push(cut(box(w * 0.42, eaves, w * 0.42 + 0.13, top + 0.12), "white", { z: -0.03, edge: 0.01, free: FACADE, shade: () => 0.8 }));
  pieces.push(cut(arch(ww + 0.045, h + 0.045, y), "white", { z: 0.035, thick: 0.03, edge: 0.01, fine: 6 }));
  pieces.push(cut(arch(ww, h, y), "peach", { z: 0.045, thick: 0.01, edge: 0, fine: 6, free: PANE, map: (px, py) => [px / ww, (py - y) / h] }));
  pieces.push(cut(box(-0.012, y - h, 0.012, y + h), "white", { z: 0.066, thick: 0.015, edge: 0 }), cut(box(-ww, y + 0.06, ww, y + 0.084), "white", { z: 0.066, thick: 0.015, edge: 0 }));
  pieces.push(cut(box(-ww - 0.09, y - h - 0.07, ww + 0.09, y - h - 0.01), "white", { z: 0.11, thick: 0.08, edge: 0.01 }));
  for (const side of [-1, 1]) {
    // Drawn from the hinge inwards, shut.
    const half = `M 0 ${y - h} L 0 ${y + h * 0.45} Q 0 ${y + h * 0.93} ${-side * ww} ${y + h} L ${-side * ww} ${y - h} Z`;
    const free = side < 0 ? LEFT : RIGHT;
    pieces.push(cut(half, "white", { z: 0.02, thick: 0.03, edge: 0.01, fine: 6, free }));
    for (const k of isPlain ? [] : [0, 1, 2, 3]) {
      const at = y - h + 0.08 + k * 0.125;
      pieces.push(cut(box(...(side < 0 ? [0.05, at, ww - 0.05, at + 0.055] : [-ww + 0.05, at, -0.05, at + 0.055])), "white", { z: 0.036, thick: 0.012, edge: 0.008, free, shade: () => 0.84 }));
    }
  }
  return glue(pieces);
}
function person() {
  const cut = cutOut;
  const pieces = [];
  const leg = "M -.045 .3 L -.05 .02 L -.1 .02 L -.1 -.02 L .03 -.02 L .05 .3 Z";
  pieces.push(cut(leg, "dark", { z: -0.05, thick: 0.03, edge: 0, fine: 2, free: BACKLEG }), cut(leg, "dark", { z: 0, thick: 0.03, edge: 0, fine: 2, free: LEG }));
  pieces.push(cut("M -.1 .72 Q -.16 .45 -.2 .22 Q 0 .16 .2 .22 Q .17 .5 .1 .72 Q 0 .78 -.1 .72 Z", "white", { z: 0.05, thick: 0.05, edge: 0.012, fine: 4, free: COAT }));
  pieces.push(cut(circle(-0.02, 0.86, 0.105), "brown", { z: 0.07, thick: 0.04, edge: 0.01, fine: 6 }));
  pieces.push(cut("M -.12 .88 Q -.12 1.0 0 1.0 Q .13 1.0 .12 .8 Q .06 .8 .03 .9 Z", "dark", { z: 0.1, thick: 0.03, edge: 0.006, fine: 5 }));
  pieces.push(cut("M 0 .66 L -.24 .56 L -.25 .5 L 0 .56 Z", "white", { z: 0.12, thick: 0.03, edge: 0.008, fine: 2, free: ARM }));
  pieces.push(cut("M -.36 .42 L -.16 .42 L -.16 .7 L -.36 .7 Z", "cream", { z: 0.16, thick: 0.02, edge: 0.01, fine: 2, free: NOTE }));
  return glue(pieces);
}

export const PLACE = `
attribute vec3 tint; attribute vec4 extra;
attribute vec4 place, mood; attribute vec3 one, two;`;
const HOUSE = `${PLACE}
void main(){
  float part = extra.w; vec3 p = position, n = normal; A = tint; E = vec4(extra.xyz, 0.); L = uv;
  if (part == ${FACADE}.) A = mix(one, vec3(.92), step(normal.z, .95) * .16) * tint;
  if (part == ${ROOF}.) A = mix(two, vec3(.92), step(normal.z, .95) * .16) * tint;
  if (part == ${LEFT}. || part == ${RIGHT}.) {
    A = mix(two, vec3(.92), step(normal.z, .95) * .16) * tint;
    float side = part == ${LEFT}. ? -1. : 1.;
    float turn = mood.x * 2.62, c = cos(turn), s = sin(turn);
    p = vec3(side * ${window_.w} + p.x * c + side * p.z * s * -1., p.y, .075 + abs(p.x) * s + p.z * abs(c));
    n = vec3(n.x * c - side * n.z * s * .6, n.y, max(.2, n.z * abs(c)));
  }
  if (part == ${PANE}.) E = vec4(1., mood.z, mood.y, 9.);
  if (part != ${PANE}.) A *= mix(.62, 1.06, clamp(mood.y, 0., 1.));
  float hit = mood.w;
  p.y *= 1. - hit * .13; p.x *= 1. + hit * .09;
  p.x += p.y * sin(hit * 6.) * .05;
  P = place.xyz + p * place.w; N = n; E.y += mood.z * 7.;
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
}`;
// Behind the pane: a warm room, a lamp, and somebody who sings along.
const ROOM = `
if (E.w > 8.) {
  float on = E.z, seed = fract(E.y * 13.7);
  vec2 q = L; q.x += (seed - .5) * .5;
  float lampD = length(q - vec2(.55, .35));
  vec3 room = mix(vec3(1.25, .56, .22), vec3(1.6, 1.02, .5), smoothstep(-1., 1.2, q.y)) + vec3(1.2, .8, .4) * exp(-lampD * lampD * 5.);
  float bob = sin(beat * 3.14159 + seed * 1.3) * .05;
  vec2 h = q - vec2(-.15, -.2 + bob);
  float head = length(h * vec2(1., .9)) - .27;
  float hair = length(h - vec2(.05 * (seed - .5), .14)) - .27 - .06 * step(.5, seed);
  float body = max(length((h + vec2(0., .95)) * vec2(.85, 1.)) - .62, -1.);
  float who = min(min(head, hair), body);
  float mouth = length((h - vec2(-.06, -.09)) * vec2(1., .8)) - .055 - .035 * bob * 10.;
  vec3 shade = mix(vec3(.24, .07, .12), vec3(.40, .13, .14), smoothstep(-.4, .1, h.y));
  room = mix(room, mix(shade, vec3(1.3, .7, .35), 1. - smoothstep(0., .03, mouth)), 1. - smoothstep(0., .03, who));
  c = mix(vec3(.05, .025, .07), room, on) * (.94 + .12 * near.r);
}`;
const PERSON = `${PLACE}
void main(){
  float part = extra.w; vec3 p = position, n = normal; A = tint; E = vec4(extra.xyz, 0.); L = uv;
  float walk = mood.x, phase = mood.y, carries = mood.z;
  if (part == ${COAT}. || part == ${ARM}.) A = one * tint * (part == ${ARM}. ? .85 : 1.);
  if (part == ${LEG}. || part == ${BACKLEG}.) {
    float a = sin(phase + (part == ${LEG}. ? 0. : 3.14159)) * .62 * walk;
    vec2 v = p.xy - vec2(0., .3); p.xy = vec2(0., .3) + mat2(cos(a), sin(a), -sin(a), cos(a)) * v;
  }
  if (part == ${NOTE}.) { p.xy = mix(vec2(-.26, .5), p.xy, carries); A = vec3(1.5, 1.05, .55); E.x = 1.; if (carries < .02) p *= 0.; }
  if (part == ${ARM}. && carries < .02) p.xy = vec2(p.x * .3, p.y - abs(p.x) * .9);
  float hop = abs(sin(phase)) * .06 * walk + mood.w * .13;
  p.y += hop; p.xy += vec2(-p.y * .10 * walk, 0.);
  p.x *= two.x; n.x *= two.x;
  if (part != ${NOTE}.) A *= two.y;
  P = place.xyz + p * vec3(place.w, place.w, 1.); N = n; 
  gl_Position = place.w < .001 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(P, 1.);
}`;

/** Many of one thing. Every one has a place (x y z size), a mood (four numbers) and two colours. */
export function many(geometry, count, material) {
  const all = new THREE.InstancedBufferGeometry();
  for (const [name, one] of Object.entries(geometry.attributes)) all.setAttribute(name, one);
  const make = (name, size) => {
    const attribute = new THREE.InstancedBufferAttribute(new Float32Array(count * size), size).setUsage(THREE.DynamicDrawUsage);
    all.setAttribute(name, attribute);
    return attribute;
  };
  const own = { place: make("place", 4), mood: make("mood", 4), one: make("one", 3), two: make("two", 3) };
  all.instanceCount = count;
  const mesh = new THREE.Mesh(all, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -20;
  scene.add(mesh);
  return { mesh, ...own, count, used: 0 };
}

const WALLS = ["cream", "grey", "rose", "pale", "peach", "white", "lilac"];
const FAR_WALLS = ["rose", "lilac", "mauve", "grey", "pale", "wine", "mauve"];
const ROOFS = ["ember", "wine", "coral", "plum", "mauve", "gold"];
export function createHouses(most = 760) {
  const material = paper({ vertex: HOUSE, shine: ROOM });
  const kinds = [0, 1, 2, 3, 4, 5].map((kind) => many(house(kind % 3, kind > 2), kind > 2 ? Math.ceil(most / 2.4) : 24, material));
  const random = luck(77);
  const houses = [];
  return {
    houses,
    add({ row, kind = Math.floor(random() * 3), size = 1, ...more }) {
      if (!more.isEarly) kind += 3;
      const own = kinds[kind];
      const i = own.used++;
      const [wall, roof] = [rgb((more.isEarly ? WALLS : FAR_WALLS)[Math.floor(random() * 7)]), rgb(ROOFS[Math.floor(random() * ROOFS.length)])];
      own.one.array.set([wall.r, wall.g, wall.b], i * 3);
      own.two.array.set([roof.r, roof.g, roof.b], i * 3);
      own.one.needsUpdate = own.two.needsUpdate = true;
      const one = { row, kind, i, size, seed: random(), x: 0, y: 0, z: 0, open: 0, light: 0, hit: 0, grow: 1, ...more };
      houses.push(one);
      return one;
    },
    update() {
      for (const one of houses) {
        const own = kinds[one.kind];
        own.place.array.set([one.x, one.y, one.z, one.size * one.grow], one.i * 4);
        own.mood.array.set([one.open, one.light, one.seed, one.hit], one.i * 4);
      }
      for (const own of kinds) {
        own.place.needsUpdate = own.mood.needsUpdate = true;
        own.mesh.geometry.instanceCount = own.used;
      }
    },
    /** The far ones are only drawn when the camera steps back. */
    set isWide(value) {
      for (const own of kinds.slice(3)) own.mesh.visible = value;
    },
  };
}

const COATS = ["coral", "gold", "cream", "ember", "lilac", "peach", "mauve", "grey"];
export function createPeople(count = 90) {
  const own = many(person(), count, paper({ vertex: PERSON }));
  const random = luck(9);
  const people = Array.from({ length: count }, (_, i) => {
    const coat = rgb(COATS[Math.floor(random() * COATS.length)]);
    own.one.array.set([coat.r, coat.g, coat.b], i * 3);
    return { i, x: 0, y: 0, z: 0, size: 0, walk: 0, phase: random() * 6, carries: 0, hop: 0, face: 1, is: "away" };
  });
  return {
    people,
    update() {
      for (const one of people) {
        own.place.array.set([one.x, one.y, one.z, one.size], one.i * 4);
        own.mood.array.set([one.walk, one.phase, one.carries, one.hop], one.i * 4);
        own.two.array.set([one.face, one.tone ?? 1, 0], one.i * 3);
      }
      own.place.needsUpdate = own.mood.needsUpdate = own.two.needsUpdate = own.one.needsUpdate = true;
    },
  };
}

/** Folded birds. They break out where she stands and fly past us. */
export function createBirds(count = 64) {
  const wing = (side) => cutOut(`M 0 .1 L ${side * 0.55} .16 L ${side * 0.98} -.1 L ${side * 0.4} -.12 L 0 -.12 Z`, "white", { z: 0, thick: 0.02, edge: 0, fine: 1, free: side < 0 ? LEFT : RIGHT });
  const own = many(glue([wing(-1), wing(1), cutOut("M 0 .42 L .1 .1 L .07 -.2 L .16 -.46 L 0 -.36 L -.16 -.46 L -.07 -.2 L -.1 .1 Z", "white", { z: 0.05, thick: 0.03, edge: 0.008, fine: 1 })]), count, paper({
    vertex: `${PLACE}
void main(){
  vec3 p = position; A = one * tint * (extra.w == ${LEFT}. ? .84 : 1.); E = vec4(.25, extra.yz, 0.); L = uv;
  float flap = sin(mood.x) * .95 + .2, side = sign(p.x);
  if (extra.w > 0.) { float c = cos(flap), s = sin(flap); p = vec3(p.x * c, p.y, abs(p.x) * s); N = normalize(vec3(-side * s, .1, c)); } else N = normal;
  float a = mood.y, c = cos(a), s = sin(a);
  p.xy = mat2(c, s, -s, c) * p.xy;
  P = place.xyz + p * place.w;
  gl_Position = place.w < .001 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(P, 1.);
}`,
  }));
  const random = luck(31);
  const birds = Array.from({ length: count }, (_, i) => {
    const ink = rgb(["white", "cream", "peach", "rose", "coral", "pale"][Math.floor(random() * 6)]);
    own.one.array.set([ink.r, ink.g, ink.b], i * 3);
    return { a: (i / count) * Math.PI * 2 + random(), fast: 0.75 + random() * 0.6, high: random(), size: 0.42 + random() * 0.4, phase: random() * 6, late: random() * 1.5 };
  });
  let born = -1;
  own.mesh.visible = false;
  own.mesh.userData.isHigh = true;
  return {
    fly(time) {
      born = time;
      own.mesh.visible = true;
    },
    /** from: where she stands. */
    update(time, x, y, z, deep) {
      if (!own.mesh.visible) return;
      let isAny = false;
      birds.forEach((one, i) => {
        const t = time - born - one.late;
        const k = (t * one.fast) / 5.6;
        if (t < 0 || k > 1) return void own.place.array.set([0, 0, 0, 0], i * 4);
        isAny = true;
        const wide = k * (9 + deep * 0.34) * (0.6 + one.high * 0.7);
        const at = one.a + Math.sin(t * 0.7 + one.phase) * 0.35;
        const [bx, by] = [x + Math.cos(at) * wide, y + Math.abs(Math.sin(at)) * wide * 0.72 + Math.sin(k * 3) * 1.4 + 0.3];
        own.place.array.set([bx, by, z - 0.8 + k * k * deep, one.size * Math.min(1, k * 7) * (0.8 + deep * 0.008)], i * 4);
        own.mood.array.set([one.phase + t * (9 + one.high * 3), Math.atan2(Math.sin(at) * 0.6 + 0.35, Math.cos(at)) - Math.PI / 2, 0, 0], i * 4);
      });
      if (!isAny && time - born > 3) own.mesh.visible = false;
      own.place.needsUpdate = own.mood.needsUpdate = own.one.needsUpdate = true;
    },
  };
}
