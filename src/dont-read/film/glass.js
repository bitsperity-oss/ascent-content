// What makes the mountain glass: panes one sees through. From every ridge a sheet of light hangs down, and where the slope in
// front hides it, it still shines through. Thin folds run down the slopes, and every ridge is a line of light.
import { ALL, EM, fieldAt, OWN, walk } from "./shape.js";
import { THREE } from "./stage.js";

const SEEN = `uniform float night, star, pulse; varying float reach;
float glassNow(vec3 at){ return clamp((night * 15. - (8.6 - at.z + length(at.xy) * .28)) / 1.6, 0., 1.); }`;
const additive = { transparent: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, polygonOffset: true };
/** Once where it can be seen, and once, fainter, where something of glass stands in front of it. */
const both = (geometry, { uniforms, ...shaders }, [open, hidden], order) =>
  [open, hidden].map((strong, i) => {
    if (!strong) return undefined;
    const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({ ...additive, ...shaders, uniforms: { ...uniforms, strong: { value: strong }, inside: { value: i } }, depthFunc: i ? THREE.GreaterDepth : THREE.LessEqualDepth, polygonOffsetFactor: i ? -1 : -2, polygonOffsetUnits: i ? -20 : -40 }));
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    return mesh;
  }).filter(Boolean);

export function createGlass(uniforms) {
  const group = new THREE.Group();
  let seed = 9;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const build = (names) => {
    const lists = Object.fromEntries(Object.keys(names).map((name) => [name, []]));
    const index = [];
    return {
      add: (values) => Object.entries(values).forEach(([name, v]) => lists[name].push(...v)),
      get many() { return lists.position.length / 3; },
      index,
      done() {
        const g = new THREE.BufferGeometry();
        for (const [name, size] of Object.entries(names)) g.setAttribute(name, new THREE.Float32BufferAttribute(lists[name], size));
        g.setIndex(index);
        return g;
      },
    };
  };
  const grid = (net, base, rows, columns) => {
    for (let i = 0; i < rows - 1; i++) for (let j = 0; j < columns - 1; j++) {
      const c = base + i * columns + j;
      net.index.push(c, c + 1, c + columns, c + columns, c + 1, c + columns + 1);
    }
  };

  // The sheets that hang inside
  const curtains = build({ position: 3, normal: 3, look: 3 });
  const DOWN = [0, 0.12, 0.3, 0.55, 0.95, 1.5];
  for (const { line, steep } of OWN) {
    const steps = walk(line, 0.3);
    for (const side of [-1, 1]) {
      const base = curtains.many;
      for (const [x, y, z, shine, wx, wy] of steps) {
        const k = steep / (z * 0.85 + 0.35);
        for (const d of DOWN) {
          const h = z * Math.exp(-d * k);
          const n = new THREE.Vector3(-wy * side * h * k, wx * side * h * k, 1).normalize();
          curtains.add({ position: [x - wy * side * d, y + wx * side * d, h], normal: n.toArray(), look: [d, shine, z / 8] });
        }
      }
      grid(curtains, base, steps.length, DOWN.length);
    }
  }
  group.add(...both(curtains.done(), {
    uniforms,
    vertexShader: `attribute vec3 look; varying vec3 vLook, n, v; uniform vec3 eye; ${SEEN}
void main(){ vLook = look; n = normal; v = eye - position * ${EM}.; reach = glassNow(position); gl_Position = reach <= 0. ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(position * ${EM}., 1.); }`,
    fragmentShader: `varying vec3 vLook, n, v; uniform float strong; ${SEEN}
void main(){ float far = length(v), flat_ = 1. - abs(dot(normalize(n), v / far)), d = vLook.x;
 vec3 c = vec3(.001,.045,.30) * exp(-d * 1.2) + vec3(.01,.20,.85) * exp(-d * 5.);
 flat_ = max(flat_, 0.); c *= vLook.y * (.10 + 1.7 * flat_ * flat_ * flat_) * (.12 + 1.2 * vLook.z * vLook.z) * smoothstep(1.5, .5, d) * mix(.45, 1., smoothstep(50., 190., far));
 c += star * vec3(.9,.45,.16) * exp(-d * 2.) * pow(max(0., vLook.z), 5.) * .35;
 gl_FragColor = vec4(c * strong * reach, 1.); }`,
  }, [0, 0.75], -4));

  // The folds that run down the slopes
  const folds = build({ position: 3, look: 4 });
  const [ALONG, ACROSS] = [15, 6];
  for (const { line } of OWN.slice(0, 12)) {
    for (const side of [-1, 1]) {
      let wait = 0.15 + random() * 0.4;
      for (const [x, y, z, shine, wx, wy] of walk(line, 0.12)) {
        if ((wait -= 0.12) > 0 || z < 1.1 || shine < 0.15) continue;
        wait = 0.42 + random() * 0.75;
        const long = (0.9 + random() * 1.7) * (0.55 + z / 9);
        const slant = (random() - 0.32) * 1.1;
        const bend = (random() - 0.5) * 0.5;
        const wide = 0.22 + random() * 0.5;
        const spread = random() < 0.5 ? -1 : 1;
        const bright = shine * (0.35 + 0.65 * random());
        const base = folds.many;
        for (let i = 0; i < ALONG; i++) {
          const u = i / (ALONG - 1);
          for (let j = 0; j < ACROSS; j++) {
            const w = j / (ACROSS - 1);
            const l = long * u * (1 - 0.15 * w);
            const shift = slant * l + bend * l * l * 0.5 + spread * w * wide * (0.12 + u);
            const [px, py] = [x - wy * side * l + wx * shift, y + wx * side * l + wy * shift];
            folds.add({ position: [px, py, fieldAt(px, py)[0] + 0.012], look: [u, w, bright, z / 8] });
          }
        }
        grid(folds, base, ALONG, ACROSS);
      }
    }
  }
  group.add(...both(folds.done(), {
    uniforms,
    vertexShader: `attribute vec4 look; varying vec4 vLook; varying vec3 v; uniform vec3 eye; ${SEEN}
void main(){ vLook = look; v = eye - position * ${EM}.; reach = glassNow(position); gl_Position = reach <= 0. || look.z * (.10 + look.w) < .05 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(position * ${EM}., 1.); }`,
    fragmentShader: `varying vec4 vLook; varying vec3 v; uniform float strong; ${SEEN}
void main(){ float u = clamp(vLook.x, 0., 1.), w = clamp(vLook.y, 0., 1.); float thin = max(fwidth(w), .004);
 float fade = smoothstep(0., .04, u) * pow(max(0., 1. - u), 1.3);
 float line = exp(-pow(abs(w) / (thin * 1.3), 2.)) * min(1., .03 / thin + .35);
 vec3 c = mix(vec3(.015,.17,.70), vec3(.20,.42,.85), vLook.w * vLook.w) * (exp(-w * 3.6) * smoothstep(1., .55, w) * .30 + line * .55);
 gl_FragColor = vec4(c * vLook.z * fade * (.10 + 1.0 * vLook.w) * strong * reach, 1.); }`,
  }, [1.35, 0.6], -3));

  // The ridges: a soft line that always looks at the eye, however far it is
  const lines = build({ position: 3, way: 3, look: 3, calm: 1 });
  ALL.forEach(({ line }, r) => {
    const steps = walk(line, r < OWN.length ? 0.1 : 0.3);
    const base = lines.many;
    // At its ends and at a peak it has no wide light, which would stand out like wings.
    const spikes = steps.flatMap(([, , z], i) => (i === 0 || i === steps.length - 1 || (z > steps[i - 1][2] && z >= steps[i + 1][2]) ? [i] : []));
    for (const [i, [x, y, z, shine, wx, wy]] of steps.entries()) {
      const calm = Math.min(1, Math.min(...spikes.map((k) => Math.hypot(steps[k][0] - x, steps[k][1] - y, steps[k][2] - z))) / 1.1);
      // With points in the middle, or the line would swing with the triangles of its wide light.
      for (const side of [-1, 0, 1]) lines.add({ calm: [calm * calm * (3 - 2 * calm)], position: [x, y, z + 0.004], way: [wx, wy, 0], look: [side, shine, r < OWN.length ? 1 : 0.45] });
    }
    grid(lines, base, steps.length, 3);
  });
  const g = lines.done();
  // Which way it climbs, from its neighbour
  const [at, way] = [g.attributes.position, g.attributes.way];
  for (let i = 0; i < at.count; i++) {
    const other = i + 3 < at.count && Math.hypot(at.getX(i + 3) - at.getX(i), at.getY(i + 3) - at.getY(i)) < 0.4 ? i + 3 : i - 3;
    const sign = other > i ? 1 : -1;
    const long = Math.hypot(at.getX(other) - at.getX(i), at.getY(other) - at.getY(i)) || 1;
    way.setXYZ(i, (sign * (at.getX(other) - at.getX(i))) / long, (sign * (at.getY(other) - at.getY(i))) / long, (sign * (at.getZ(other) - at.getZ(i))) / long);
  }
  group.add(...both(g, {
    uniforms,
    vertexShader: `attribute vec3 way, look; attribute float calm; varying float vCalm; varying vec3 vLook; varying float off, half_, above, wide, lift; uniform vec3 eye; uniform float pixels, shape, inside; ${SEEN}
void main(){ vec3 p = position * ${EM}.; vec4 a = projectionMatrix * viewMatrix * vec4(p, 1.), b = projectionMatrix * viewMatrix * vec4(p + way * .5, 1.);
 vec2 t = b.xy / b.w - a.xy / a.w; t.x *= shape; vec2 n = normalize(vec2(-t.y, t.x) + 1e-7);
 // Half as wide as a letter, and never thinner than a pixel and a half. Around it lies its light.
 float world = projectionMatrix[1][1] / a.w; half_ = max(world * .085, .85 / pixels); above = n.y * look.x; float glow = max(world * (inside > 0. || look.z < 1. ? .6 : mix(1.2, 9., smoothstep(-.1, .25, above))), half_ * 4.); wide = glow; vCalm = calm; lift = position.z / 8.;
 off = look.x * glow; // It lies on the edge and not in it: seen from the eye it is a little nearer than it is.
 vec4 c = projectionMatrix * viewMatrix * vec4(p + normalize(eye - p) * min(.9, length(eye - p) * .05), 1.); a.z = c.z / c.w * a.w; a.xy += n * vec2(1. / shape, 1.) * off * a.w; vLook = look; reach = glassNow(position); gl_Position = reach <= 0. || a.w < .6 ? vec4(2., 2., 2., 1.) : a; }`,
    fragmentShader: `varying float vCalm; varying vec3 vLook; varying float off, half_, above, wide, lift; uniform float strong, inside; ${SEEN}
void main(){ float r = abs(off), k = r / half_; float line = exp(-k * k * .9), glow = exp(-k * .42), far = exp(-r / wide * 2.6); float end = smoothstep(1., .5, abs(vLook.x)); glow *= end; far *= end;
 vec3 c = mix(vec3(.10,.42,1.15), vec3(.75,.92,1.2), vLook.y * vLook.y) * line * .85 + vec3(.015,.17,.80) * glow * (.12 + .22 * smoothstep(-.3, .6, above)) + mix(vec3(.008,.10,.55), vec3(.10,.26,.70), vLook.y * vLook.y) * far * vCalm * smoothstep(-.1, .5, above) * (.24 + .60 * lift * lift);
 gl_FragColor = vec4(c * vLook.y * vLook.z * strong * reach, 1.); }`,
  }, [1, 0.2], -2));
  return group;
}
