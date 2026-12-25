// The seed lies in the earth under the last paragraph. It sprouts out of the word and climbs over the whole page to the light.
import { THREE, world } from "../stage.js";
import { PAPER, paper } from "../page.js";
import { createPortal } from "./portal.js";

const SEE = `
uniform float sprout;
vec3 seen(vec2 h, vec3 ray){
  vec2 to = -ray.xy / ray.z; vec2 q = h - to * .35; float top = .34 + .035 * sin(q.x * 5.) + .05 * (texture2D(noise, vec2(q.x * .3, .1)).r - .5);
  vec3 sky = mix(vec3(.95,.98,.62), vec3(.35,.62,.42), smoothstep(top, 1.1, h.y)) * .72; float bokeh = 0.;
  for (int k = 0; k < 9; k++) { float s = float(k); vec2 o = vec2(hash(vec2(s, 1.)) * 2.2 - 1.1 + sin(time * .1 + s) * .04, .42 + .6 * hash(vec2(s, 2.))) + to * 1.2; float r = .07 + .09 * hash(vec2(s, 3.)); bokeh += smoothstep(r, r - .02, length(h - o)) * (.10 + .10 * hash(vec2(s, 4.))); }
  sky += vec3(.8,.9,.35) * bokeh;
  // Grass at the edge
  float gx = q.x * 34., id = floor(gx), f = fract(gx) - .5; float gh = .05 + .10 * hash(vec2(id, 3.)); float y = q.y - top; f += y * (hash(vec2(id, 5.)) - .5) * 5. + sin(time * 1.3 + id) * y * 1.2; vec3 c = sky; c = mix(c, vec3(.10,.26,.03) * (.6 + y * 9.), smoothstep(.5, .3, abs(f) * (1. + y / gh * 2.)) * step(y, gh));
  if (y < 0.) { float g = texture2D(noise, q * .55).r, s = texture2D(noise, q * 1.7).a, big = texture2D(noise, q * .21 + .3).g; c = mix(vec3(.105,.050,.024), vec3(.028,.013,.008), smoothstep(0., 1.1, -y)) * (.55 + .8 * g + .4 * s); c += vec3(.20,.14,.05) * exp(y * 22.);
    // Stones, and threads of old roots
    for (int k = 0; k < 7; k++) { float n = float(k); vec2 o = vec2(hash(vec2(n, 11.)) * 2.2 - 1.1, top - .25 - 1.05 * hash(vec2(n, 13.))); vec2 d = turn(n) * (q - o); d.y *= 1.5; float r = .05 + .06 * hash(vec2(n, 17.)); r *= .85 + .3 * texture2D(noise, d * 1.2 + n).r; float l = length(d); c = mix(c, vec3(.16,.13,.11) * (.35 + .75 * smoothstep(-r, r, dot(q - o, vec2(-.5, .8)))) * (.8 + .4 * g), smoothstep(r, r - .012, l)); }
    float hairs = exp(-abs(texture2D(noise, q * vec2(.5, .22) + 7.).r - .5) * 95.); c += vec3(.20,.13,.07) * hairs * smoothstep(-.05, -.3, y) * .35;
    // Roots: they feel their way down first.
    for (int k = 0; k < 5; k++) { float n = float(k), go = clamp(sprout * 1.7 - n * .16, 0., 1.), long_ = (n < .5 ? .82 : .42 + .1 * n); vec2 d = q - vec2(0., -.10); float side_ = n < .5 ? 0. : (mod(n, 2.) * 2. - 1.) * (.30 + .10 * n); float yy = -d.y; float xx = side_ * yy * (1.1 - .5 * yy) + sin(yy * 13. + n * 2.) * .022; float w = .017 * (1. - yy / (long_ * go + .001)) + .003; c = mix(c, vec3(.92,.86,.68) * (.55 + .5 * smoothstep(w, -w, d.x - xx)), smoothstep(w, w * .5, abs(d.x - xx)) * step(0., yy) * step(yy, long_ * go)); }
    // The seed, open
    vec2 d = turn(-.45) * (q - vec2(0., -.03)); float half_ = .017 + sprout * .024; float l = length(d * vec2(1., 1.7)); float shell = l - .105; vec3 husk = mix(vec3(.30,.13,.045), vec3(.72,.40,.16), smoothstep(-.1, .12, dot(d, vec2(-.5, .8)))) * (.85 + .3 * sin(d.x * 160.) * .4); c = mix(c, husk, smoothstep(.006, -.006, shell)); c = mix(c, vec3(.80,.95,.42), smoothstep(half_ * .55, half_ * .2, abs(d.y - .01)) * smoothstep(.09, .07, abs(d.x)) * min(sprout * 5., 1.));
    // The shoot goes up
    float sy = (q.y + .03) / max(sprout * 1.1, .001), sx = sin(q.y * 7.) * .03 * smoothstep(-.03, .2, q.y); c = mix(c, vec3(.62,.84,.32) * (.6 + .6 * smoothstep(.02, -.02, q.x - sx)), smoothstep(.022, .015, abs(q.x - sx)) * step(0., sy) * step(sy, 1.)); }
  else { float sx = sin(q.y * 7.) * .03; c = mix(c, vec3(.42,.70,.16) * (.6 + .6 * smoothstep(.02, -.02, q.x - sx)), smoothstep(.022, .015, abs(q.x - sx)) * step(.35, sprout)); }
  return c;
}`;

/** `through` are the places the shoot passes on its way up. */
export function createSeed(i, word, sheet) {
  const sprout = { value: 0 };
  const { mesh, uniforms } = createPortal(i, word, SEE, { sprout });
  const grown = { value: 0 };
  const stems = [];
  const half = sheet.column / 2;
  // The main shoot winds its way up between the holes, and side shoots leave it.
  const wayUp = [new THREE.Vector3(word.x, word.y + 0.4, -0.6), new THREE.Vector3(word.x + 0.2, word.y + word.radius * 0.55, 1.2)];
  const top = 3.5;
  const steps = 15;
  for (let k = 1; k <= steps; k++) {
    const y = word.y + word.radius * 0.9 + ((top - word.y - word.radius * 0.9) * k) / steps;
    let x = word.x * (1 - k / 5) * (k < 5 ? 1 : 0) + Math.sin(k * 0.95 + 0.4) * half * 0.62 * Math.min(1, k / 3);
    // It goes around what is open.
    for (const hole of sheet.words) {
      const [dx, dy] = [x - hole.x, y - hole.y];
      const [a, b] = [hole.radius * 1.42, hole.radius * 1.12];
      if (hole !== word && (dx / a) ** 2 + (dy / b) ** 2 < 1) x = hole.x + Math.sign(dx || 1) * a * Math.sqrt(Math.max(0, 1 - (dy / b) ** 2));
    }
    wayUp.push(new THREE.Vector3(x, y, 0.55 + 0.35 * Math.sin(k * 2.1)));
  }
  const main = new THREE.CatmullRomCurve3(wayUp);
  const long = main.getLength();
  stems.push({ curve: main, from: 0, long, thick: 0.17 });
  const leaves = [];
  const flowers = [];
  const random = (() => { let s = 4711; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
  const UP = new THREE.Vector3(0, 0, 1);
  for (let k = 1; k < 17; k++) {
    const u = 0.08 + (k / 17) * 0.88;
    const [p, d] = [main.getPointAt(u), main.getTangentAt(u)];
    const side = k % 2 ? 1 : -1;
    const out = new THREE.Vector3().crossVectors(UP, d).multiplyScalar(side);
    const reach = 2.4 + random() * 3.4;
    const points = [p];
    for (let s = 1; s <= 4; s++) {
      const a = s / 4;
      points.push(p.clone().addScaledVector(out, reach * Math.sin(a * 1.45)).addScaledVector(d, reach * (0.75 * a + 0.35 * a * a)).add(new THREE.Vector3(0, 0, 0.7 * Math.sin(a * 3) + 0.25 * a)));
    }
    const curve = new THREE.CatmullRomCurve3(points);
    const own = curve.getLength();
    stems.push({ curve, from: u * long, long: own, thick: 0.085 });
    for (const a of [0.42, 0.7, 0.93]) leaves.push({ curve, u: a, at: u * long + own * a, side: a === 0.7 ? -side : side, size: 1.25 + random() * 0.7, turn: random() });
    if (k % 3 === 1 || k > 14) flowers.push({ p: curve.getPointAt(1), at: u * long + own + 1.5, size: 1.0 + random() * 0.45, turn: random() * 6 });
  }
  for (let k = 0; k < 44; k++) {
    const u = 0.05 + (k / 44) * 0.93;
    leaves.push({ curve: main, u, at: u * long, side: k % 2 ? 1 : -1, size: 1.1 + random() * 0.9, turn: random() });
  }

  // Stems as tubes that grow along themselves
  const [spot, normal, grow, index] = [[], [], [], []];
  const ROUND = 7;
  for (const { curve, from, long: own, thick } of stems) {
    const pieces = Math.max(10, Math.round(own * 3.2));
    const frames = curve.computeFrenetFrames(pieces);
    const base = spot.length / 3;
    for (let s = 0; s <= pieces; s++) {
      const p = curve.getPointAt(s / pieces);
      for (let r = 0; r <= ROUND; r++) {
        const a = (r / ROUND) * Math.PI * 2;
        const n = frames.normals[s].clone().multiplyScalar(Math.cos(a)).addScaledVector(frames.binormals[s], Math.sin(a));
        spot.push(p.x, p.y, p.z);
        normal.push(n.x, n.y, n.z);
        grow.push(from + (own * s) / pieces, thick * (1 - (0.55 * s) / pieces));
        if (s < pieces && r < ROUND) {
          const c = base + s * (ROUND + 1) + r;
          index.push(c, c + 1, c + ROUND + 1, c + ROUND + 1, c + 1, c + ROUND + 2);
        }
      }
    }
  }
  const tube = new THREE.BufferGeometry();
  tube.setAttribute("position", new THREE.Float32BufferAttribute(spot, 3));
  tube.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  tube.setAttribute("grow", new THREE.Float32BufferAttribute(grow, 2));
  tube.setIndex(index);
  const shared = { ...uniforms, grown };
  const stem = new THREE.Mesh(tube, new THREE.ShaderMaterial({
    uniforms: shared,
    vertexShader: `attribute vec2 grow; uniform float grown; varying vec3 at, vN; varying float s; ${PAPER}
void main(){ float left = grown - grow.x; s = grow.x; vN = normal; at = position + normal * grow.y * smoothstep(0., 7., left) * (1. + .10 * sin(grow.x * 3.)); at += lie(at.xy) - vec3(at.xy, 0.);
 gl_Position = left <= 0. ? vec4(2., 2., 2., 1.) : isShadow > .5 ? shadowClip(at) : projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragmentShader: `varying vec3 at, vN; varying float s; uniform float grown; ${PAPER}
void main(){ if (s > grown) discard; if (isShadow > .5) { gl_FragColor = vec4(at.z, 0., 0., 1.); return; } vec3 n = normalize(vN), v = normalize(eye - at); float k = max(dot(n, KEY), 0.);
 vec3 c = mix(vec3(.20,.36,.06), vec3(.55,.78,.22), smoothstep(6., 0., grown - s)) * (.25 + 1.05 * k) + vec3(.06,.08,.03); c += vec3(.8,.9,.6) * pow(max(dot(n, normalize(KEY + v)), 0.), 40.) * .25; gl_FragColor = vec4(c * mix(1., .8, dim), 1.); }`,
  }));

  // Leaves unroll where the shoot has been
  const plate = new THREE.PlaneGeometry(1, 1, 8, 10);
  plate.translate(0, 0.5, 0);
  const leafy = (list, place) => {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", plate.attributes.position);
    g.setIndex(plate.index);
    const [a, b] = [new Float32Array(list.length * 4), new Float32Array(list.length * 4)];
    list.forEach((one, k) => {
      const [p, d] = place(one);
      a.set([p.x, p.y, p.z, one.size], k * 4);
      b.set([d.x, d.y, one.at, one.turn], k * 4);
    });
    g.setAttribute("place", new THREE.InstancedBufferAttribute(a, 4));
    g.setAttribute("way", new THREE.InstancedBufferAttribute(b, 4));
    g.instanceCount = list.length;
    return g;
  };
  const leaf = new THREE.Mesh(leafy(leaves, ({ curve, u, side }) => {
    const d = curve.getTangentAt(u);
    const a = Math.atan2(d.y, d.x) + side * (0.75 + random() * 0.4);
    return [curve.getPointAt(u), { x: Math.cos(a), y: Math.sin(a) }];
  }), new THREE.ShaderMaterial({
    uniforms: shared,
    side: THREE.DoubleSide,
    alphaToCoverage: true,
    vertexShader: `attribute vec4 place, way; uniform float grown; varying vec3 at, vN; varying vec2 q; varying float young; ${PAPER}
vec3 shape(vec2 p, float o){ float w = p.x, y = p.y; float a = (1. - o) * 2.4 + .16 * sin(time * 1.1 + way.w * 9.) ; float up = .22 + .5 * (1. - o); float bend = -.55 * y * y * o + y * up; return vec3(w * (.72 * o + .06), y, bend + abs(w) * (.30 + a * .8) * (1. - .2 * y) + .03 * sin(y * 16.) * abs(w) * 2.); }
void main(){ float o = smoothstep(0., 7., grown - way.z); young = 1. - o; q = position.xy; float s = place.w * (.15 + .85 * o); vec2 f = way.xy, r = vec2(f.y, -f.x);
 vec3 p = shape(position.xy, o), px = shape(position.xy + vec2(.02, 0.), o) - p, py = shape(position.xy + vec2(0., .02), o) - p; vec3 n = normalize(cross(px, py));
 at = place.xyz + vec3(r * p.x + f * p.y, p.z) * s; at.z += .08; at += lie(at.xy) - vec3(at.xy, 0.); vN = normalize(vec3(r * n.x + f * n.y, n.z));
 gl_Position = grown < way.z ? vec4(2., 2., 2., 1.) : isShadow > .5 ? shadowClip(at) : projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragmentShader: `varying vec3 at, vN; varying vec2 q; varying float young; ${PAPER}
void main(){ float y = q.y, wide = .5 * pow(sin(3.14159 * pow(clamp(y, 0., 1.), .72)), .85) * (1. - .22 * y); float e = wide - abs(q.x) - .010 * abs(sin(y * 44.)); if (e < 0.) discard; if (isShadow > .5) { gl_FragColor = vec4(at.z, 0., 0., 1.); return; }
 vec3 n = normalize(vN), v = normalize(eye - at); if (dot(n, v) < 0.) n = -n; float vein = smoothstep(.022, .0, abs(q.x)) + .7 * smoothstep(.10, .0, abs(fract((y - abs(q.x) * .8) * 8.) - .5) * .6) * smoothstep(0., .05, abs(q.x));
 vec3 c = mix(vec3(.085,.235,.035), vec3(.42,.66,.13), young * .8 + .22 * texture2D(noise, at.xy * .1).r); c = mix(c, c * 1.5 + vec3(.05,.07,.01), vein * .55);
 float k = max(dot(n, KEY), 0.), thru = max(dot(-n, KEY), 0.); vec3 o = c * (vec3(1.3,1.25,1.1) * k + vec3(.30,.36,.40)) + c * vec3(1.6,1.7,.5) * thru * .8; o += vec3(.9,1.,.85) * pow(max(dot(n, normalize(KEY + v)), 0.), 34.) * .22; o *= 1. - .3 * smoothstep(.06, 0., e);
 gl_FragColor = vec4(o * mix(1., .8, dim), clamp(e / max(fwidth(e), .001), 0., 1.)); }`,
  }));
  const bloom = new THREE.Mesh((() => {
    const list = flowers.flatMap((one) => Array.from({ length: 5 }, (_, k) => ({ ...one, turn: one.turn + (k * Math.PI * 2) / 5 })));
    return leafy(list, ({ p, turn }) => [p, { x: Math.cos(turn), y: Math.sin(turn) }]);
  })(), new THREE.ShaderMaterial({
    uniforms: shared,
    side: THREE.DoubleSide,
    alphaToCoverage: true,
    vertexShader: `attribute vec4 place, way; uniform float grown; varying vec3 at, vN; varying vec2 q; ${PAPER}
vec3 shape(vec2 p, float o){ float y = p.y; float lift = mix(1.45, .32, o); return vec3(p.x * (.25 + .62 * o), y * cos(lift) + .02, y * sin(lift) - .30 * y * y * o + p.x * p.x * .55); }
void main(){ float o = smoothstep(0., 9., grown - way.z); q = position.xy; float s = place.w * (.2 + .8 * o); vec2 f = way.xy, r = vec2(f.y, -f.x); vec3 p = shape(position.xy, o), px = shape(position.xy + vec2(.02, 0.), o) - p, py = shape(position.xy + vec2(0., .02), o) - p; vec3 n = normalize(cross(px, py));
 at = place.xyz + vec3(r * p.x + f * p.y, p.z) * s; at.z += .30; vN = normalize(vec3(r * n.x + f * n.y, n.z)); gl_Position = grown < way.z ? vec4(2., 2., 2., 1.) : isShadow > .5 ? shadowClip(at) : projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragmentShader: `varying vec3 at, vN; varying vec2 q; ${PAPER}
void main(){ float y = q.y, wide = .5 * pow(sin(3.14159 * pow(clamp(y * .98 + .01, 0., 1.), 1.35)), .55) + .02; float e = wide - abs(q.x); if (y > .93) e = min(e, (1. - y) * 2. + abs(q.x) * .6 - .05); if (e < 0.) discard; if (isShadow > .5) { gl_FragColor = vec4(at.z, 0., 0., 1.); return; }
 vec3 n = normalize(vN), v = normalize(eye - at); if (dot(n, v) < 0.) n = -n; float k = max(dot(n, KEY), 0.); vec3 c = mix(vec3(.98,.96,.93), vec3(.98,.55,.62), smoothstep(.55, .0, y) * .85 + .12 * smoothstep(.02, 0., abs(sin(q.x * 40.)) * .1)); c = mix(c, vec3(1.,.80,.16), smoothstep(.16, .08, y));
 gl_FragColor = vec4(c * (vec3(1.05,1.02,.98) * k + vec3(.34,.33,.38)) * mix(1., .85, dim), clamp(e / max(fwidth(e), .001), 0., 1.)); }`,
  }));
  for (const one of [stem, leaf, bloom]) {
    one.frustumCulled = false;
    one.renderOrder = 8;
    one.layers.enable(1);
  }
  let t = 0;
  return {
    parts: [mesh, stem, leaf, bloom],
    light: [0.42, 0.55, 0.16],
    long: long + 12,
    grown,
    tick(dt, open, isGrowing) {
      mesh.visible = open > 0;
      if (open <= 0.2) return;
      t += dt;
      uniforms.t.value = t;
      sprout.value = Math.min(1, sprout.value + dt * 0.42);
      if (isGrowing && sprout.value > 0.35) grown.value = Math.min(this.long, grown.value + dt * (2.5 + Math.min(8.5, grown.value * 0.9)));
      void world, paper;
    },
  };
}
