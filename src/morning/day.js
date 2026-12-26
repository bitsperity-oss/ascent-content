// The day comes into the valley. The valley itself was made for the night, so here it gets what the sun asks for: shadows that really fall from houses,
// trees and people, light that comes down the slopes, walls that catch the glow of the ground, doors, tiles, dew, clear water.
import { clamp, mix, smooth } from "../../shared/together/film.js";
import { THREE, world } from "../../shared/together/valley.js";

// Colours by the hour of this morning. Between two rows it is mixed.
const TONES = [
  { at: 0, iris: 1.2, zenith: [0.0065, 0.02, 0.066], horizon: [0.034, 0.058, 0.122], glow: [0.42, 0.13, 0.09], band: [0.1, 0.05, 0.085], up: [0.021, 0.041, 0.09], low: [0.012, 0.017, 0.03], sun: [0, 0, 0], clouds: 0.85, starry: 0.3, haze: 4800, mist: 1.25, alp: 0 },
  { at: 1, iris: 0.95, zenith: [0.036, 0.075, 0.235], horizon: [0.3, 0.205, 0.31], glow: [2.0, 0.62, 0.3], band: [0.66, 0.24, 0.24], up: [0.09, 0.115, 0.25], low: [0.08, 0.066, 0.092], sun: [0.5, 0.18, 0.09], clouds: 1, starry: 0.03, haze: 4600, mist: 1.7, alp: 0.45 },
  { at: 2, iris: 0.66, zenith: [0.07, 0.15, 0.4], horizon: [0.6, 0.41, 0.41], glow: [2.7, 1.1, 0.42], band: [0.74, 0.36, 0.24], up: [0.15, 0.18, 0.33], low: [0.15, 0.115, 0.115], sun: [3.9, 1.75, 0.72], clouds: 1, starry: 0, haze: 6200, mist: 1.4, alp: 1 },
  { at: 3, iris: 0.52, zenith: [0.085, 0.2, 0.5], horizon: [0.68, 0.55, 0.48], glow: [2.4, 1.2, 0.5], band: [0.52, 0.33, 0.2], up: [0.19, 0.24, 0.39], low: [0.18, 0.15, 0.13], sun: [5.0, 2.9, 1.42], clouds: 0.95, starry: 0, haze: 8200, mist: 0.8, alp: 1 },
  { at: 4, iris: 0.44, zenith: [0.09, 0.235, 0.6], horizon: [0.62, 0.64, 0.68], glow: [1.2, 0.72, 0.34], band: [0.26, 0.18, 0.11], up: [0.22, 0.3, 0.46], low: [0.18, 0.165, 0.14], sun: [5.2, 3.7, 2.3], clouds: 0.85, starry: 0, haze: 8200, mist: 0.65, alp: 1 },
];
const KEYS = { zenith: "zenith", horizon: "horizon", glow: "glow", band: "band", up: "skyUp", low: "skyLow", sun: "sunIs" };
/** Where the notch in the mountains is, as we see it from the hill. The sun comes up there. */
export const NOTCH = 0.215;

const own = {
  casts: { value: null },
  castIn: { value: new THREE.Matrix4() },
  castOn: { value: 0 },
  castDot: { value: 1 / 2048 },
  castBias: { value: 0.004 },
  /** How many metres the light has come down the slopes ahead of the sun. */
  reach: { value: 0 },
  /** The glow on the high snow before the sun is there. */
  alp: { value: 0 },
  day: { value: 0 },
  glassy: { value: 0 },
  sunWide: { value: 0.99994 },
  /** Which part of the valley stands in the morning light already, seen from the hill: left, right, middle, and whether that counts at all. */
  parts: { value: new THREE.Vector4(0, 0, 0, 0) },
  clear: { value: 0 },
  snowAt: { value: new THREE.Vector3(560, -1300, 210) },
  detail: { value: 1 },
};
export const light = own;

const PART = `/** Left, right and middle of the valley as the eye on the hill sees them. */
float woken(vec3 p){ float b = (p.x - 14.) / max(560. - p.z, 60.) + .015 * sin(p.z * .02 + p.x * .013); float l = 1. - smoothstep(-.17, -.05, b), r = smoothstep(.0, .12, b); return clamp(dot(parts.xyz, vec3(l, r, max(0., 1. - l - r))), 0., 1.); }`;
const HEAD = `uniform sampler2D casts; uniform mat4 castIn; uniform float castOn, castDot, castBias, reach, alp, day, glassy, sunWide, clear, detail; uniform vec4 parts; uniform vec3 snowAt;
${PART}
float underSun(vec3 p){
  vec3 q = (castIn * vec4(p, 1.)).xyz * .5 + .5; vec2 e = abs(q.xy - .5) * 2.; float in_ = smoothstep(1., .92, max(e.x, e.y)) * step(q.z, 1.);
  if (in_ <= 0.) return 1.;
  #ifdef SMALL
  float s = step(q.z - castBias, textureLod(casts, q.xy, 0.).r);
  #else
  vec2 g = q.xy / castDot - .5; vec2 f = fract(g); g = (floor(g) + .5) * castDot; float z = q.z - castBias;
  vec4 h = step(vec4(z), vec4(textureLod(casts, g, 0.).r, textureLod(casts, g + vec2(castDot, 0.), 0.).r, textureLod(casts, g + vec2(0., castDot), 0.).r, textureLod(casts, g + castDot, 0.).r));
  float s = mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y);
  #endif
  return mix(1., s, in_ * castOn); }
`;
const small = Math.min(innerWidth, innerHeight) < 500;
const SUNNY = /float sunny\(vec3 p\)\{[\s\S]*?\n\}/;
/** What is looked for and what stands there instead. `must` names it, so that the tour notices when the valley has changed. */
const all = [
  { must: "sunny", from: SUNNY, to: `${HEAD}float sunny(vec3 p){
  if (sunIs.x < .001) return 0.;
  float s = smoothstep(-6., 5., p.y + reach - texture2D(shadow, onMap(p)).r); if (parts.w > .001) s *= mix(1., woken(p), parts.w);
  return castOn < .5 || s < .01 ? s : s * underSun(p);
}` },
  // Light that comes back from the ground and from the bright mist: walls in the shade are never grey in the morning.
  { must: "bounce", from: "if (sunIs.x > .001) c += sunIs * max(dot(n, sunTo), 0.) * sunny(p);", to: `if (sunIs.x > .001) { c += sunIs * max(dot(n, sunTo), 0.) * sunny(p);
    vec3 away = -normalize(vec3(sunTo.x, 0., sunTo.z)); c += sunIs * vec3(.95, .78, .62) * day * open * (.030 + .052 * max(dot(n, away), 0.) + .03 * max(-n.y, 0.)); }` },
];
const PARTS = {
  land: [
    { must: "alps", from: "vec3 c = k * lit(at, n, open);", to: `float close = smoothstep(150., 12., far);
      if (close > 0.) { vec4 f = texture2D(noise, at.xz * .55), g = texture2D(noise, at.xz * 2.3 + f.rg * .2); float turf = smoothstep(.4, .75, k.g / (k.r + k.b + .001) * 1.35);
        k *= mix(1., (.62 + .76 * f.g) * (.7 + .6 * g.b), close); n = normalize(n + vec3(g.r - .5, 0., g.g - .5) * .8 * close * turf); k += vec3(.030, .034, .006) * close * turf * smoothstep(.45, .8, f.b); }
      k = mix(k, vec3(.70, .77, .88) * (.86 + .28 * texture2D(noise, at.xz * .05).g), smoothstep(snowAt.z, snowAt.z * .62, distance(at.xz, snowAt.xy) + (texture2D(noise, at.xz * .02).r - .5) * 90.) * smoothstep(.6, .3, 1. - n.y));
      // Grass is lighter in the morning than at night
      k *= mix(1., 1.85, day * smoothstep(.30, .42, k.g / (k.r + k.g + k.b + .001)) * smoothstep(.5, .2, k.b)); k *= 1. + .12 * day;
      // The walls of the gorge lie in full light in the morning: darker stone in layers and cracks, so that they do not burn out.
      float wall = day * smoothstep(.22, .50, 1. - n.y) * max(smoothstep(.375, .345, k.g / (k.r + k.g + k.b + .001)), smoothstep(.45, .62, 1. - n.y)) * smoothstep(420., 220., at.y);
      if (wall > .001) { float bend = texture2D(noise, at.xz * .006).r * 9.; float layer = texture2D(noise, vec2((at.x + at.z) * .003, (at.y + bend) * .042)).g; float crack = texture2D(noise, vec2((at.x - at.z) * .045, at.y * .010)).b;
        k *= mix(vec3(1.), vec3(.50, .47, .45) * (.55 + .75 * smoothstep(.32, .68, layer)) * (.70 + .55 * smoothstep(.25, .6, crack)), wall); }
      vec3 c = k * lit(at, n, open);
      // The high snow glows before the valley has seen the sun: the light stands on the other side of the sky.
      float high = smoothstep(560. - 260. * alp, 900. - 330. * alp, at.y); vec3 over = normalize(vec3(.62, .42, .66));
      c += k * alp * high * vec3(2.3, .80, .42) * pow(max(dot(n, over), 0.), .8) * mix(1., .35, day * .6);
      // Somebody climbed it last night, and it was made of glass.
      if (glassy > .001) { float peak = smoothstep(1500., 500., distance(at.xz, vec2(-330., -2330.))) * smoothstep(470., 700., at.y); vec3 to = normalize(cameraPosition - at); float edge = pow(1. - abs(dot(n, to)), 2.2);
        float thin = pow(max(dot(-to, sunTo), 0.), 2.); vec3 glass = vec3(.016, .085, .36) * (1.0 + 2.2 * thin) + vec3(.10, .42, 1.15) * edge * (.6 + 1.0 * thin) + air(reflect(-to, n)) * .13 + sunIs * pow(max(dot(reflect(-to, n), sunTo), 0.), 24.) * .25; float seam = texture2D(noise, vec2(at.x + at.z, at.y * 3.) * .006).g;
        glass *= .62 + .75 * smoothstep(.3, .7, seam); c = mix(c, glass * (.35 + skyUp.b * 2.2) + c * .13, peak * glassy); }` },
  ],
  houses: [
    { must: "windows go out", from: "float on = room.y * step(", to: "float on = room.y * (1. - max(day, parts.w * woken(at)) * .97) * step(" },
    { must: "doors", from: "vec3 c = k * lit(at, n, open);", to: `
      float nearBy = smoothstep(170., 60., distance(at, cameraPosition));
      if (kind < .2 && room.w < .5) {
        float side_ = (hash(vec2(seed, 12.)) - .5) * it.z * .55; vec2 d = abs(vec2(it.x - side_, it.y - 1.62)) - vec2(.52, 1.08); float e = max(d.x, d.y);
        if (hash(vec2(seed, room.z * 9.)) > .42) { vec3 leaf = mix(vec3(.09, .20, .19), vec3(.30, .10, .05), step(.5, hash(vec2(seed, 4.)))); leaf = mix(leaf, vec3(.10, .13, .24), step(.75, hash(vec2(seed, 6.))));
          float plank = .8 + .2 * step(.12, fract(it.x * 4.2)); k = mix(k, vec3(.58, .54, .48), smoothstep(.16, .13, e)); k = mix(k, leaf * plank, smoothstep(.02, -.02, e)); shine *= smoothstep(-.02, .02, e); }
        // Corners and a band of wood, plaster that has seen some winters
        k *= mix(1., .80 + .34 * texture2D(noise, vec2(it.x * .21 + seed * 3., it.y * .55)).b, nearBy); k *= 1. - .25 * smoothstep(1.6, .6, it.y) * nearBy;
        k = mix(k, k * vec3(.62, .56, .50), smoothstep(.22, .16, it.z * .5 - abs(it.x)) * nearBy * .8);
      } else if (kind > .5 && kind < 1.5) { float row = fract(at.y * 3.1), tile_ = hash(vec2(floor(at.y * 3.1), floor((at.x + at.z) * 2.4))); k *= mix(1., (.72 + .5 * tile_) * (.62 + .5 * smoothstep(.0, .35, row)), nearBy); k *= mix(1., 1.35, day); }
      // Under the eaves it is darker.
      if (kind < .2) open *= mix(.62, 1., smoothstep(-.1, 1.1, it.w - it.y));
      vec3 c = k * lit(at, n, open);` },
  ],
  // The lamps of the night go out where the morning has come.
  lights: [{ must: "lamps go out", from: "hue = vec4(warm, l.w *", to: "hue = vec4(warm, (1. - parts.w * woken(at) * .9) * l.w *" }],
  trees: [{ must: "needles", from: "* vec3(.08, .07, .02) * leaf.y;", to: "* vec3(.17, .13, .035) * leaf.y;" }],
  sea: [
    { must: "clear water", from: "vec3 c = deep * (1. - f) + r * f;", to: `
      if (clear > .001) {
        // Shallow and clear: one sees down to the sand, and what lies there.
        float bed = -texture2D(heights, onMap(at)).r; vec3 down = refract(-to, normalize(vec3(n.x * .35, 1., n.z * .35)), .75); float deep_ = clamp(bed, .03, 9.); float way = deep_ / max(-down.y, .25); vec3 b = at + down * way;
        vec3 floor_ = vec3(.50, .42, .27) * (.72 + .5 * texture2D(noise, b.xz * .11).g) * (.9 + .2 * texture2D(noise, b.xz * .9).r); float ripple = sin((b.x + texture2D(noise, b.xz * .05).r * 9.) * 1.6 + b.z * .7); floor_ *= .93 + .07 * ripple;
        floor_ = mix(floor_, vec3(.05, .10, .07), smoothstep(.62, .72, texture2D(noise, b.xz * .017 + .4).b) * .75);
        float net = min(texture2D(noise, b.xz * .23 + time * vec2(.021, .013)).r + texture2D(noise, b.xz * .19 - time * vec2(.017, .022)).g, 1.6); net = pow(1. - abs(net - 1.) * 1.0, 9.);
        vec3 below = floor_ * (skyUp * 1.35 + sunIs * sunny(at) * (.18 + .62 * net) * (.25 + sunTo.y)); vec3 through = exp(-(way + deep_) * vec3(.21, .045, .042));
        deep = mix(deep, below * through + deep * 1.25 * (1. - through), clear); f = mix(f, .02 + .98 * pow(1. - graze, 4.) * .82, clear * smoothstep(9., 2., bed));
      }
      vec3 c = deep * (1. - f) + r * f;` },
    { must: "glitter", from: "h), 0.), 420.) * 5.; }", to: `h), 0.), 420.) * 1.6;
        // Every small wave has a sun of its own.
        vec2 g_ = at.xz * .9; vec2 id = floor(g_); float phase = time * 2.2 + hash(id) * 7.;
        float tw = hash(id + floor(phase));
        float shimmer = smoothstep(.91, 1., tw) * pow(sin(fract(phase) * 3.14159), 2.); float road = pow(max(dot(normalize(vec3(-to.x, .001, -to.z)), normalize(vec3(sunTo.x, 0., sunTo.z))), 0.), 60.);
        c += sunIs * sunny(at) * shimmer * road * smoothstep(900., 200., far) * 1.1 * exp(-dot(fract(g_) - .5, fract(g_) - .5) * 14.); }` },
    { must: "sunlight on water", from: "gl_FragColor = vec4(c, 1.);", to: `
      // A subpixel reflection of the sun in the bay used to flare
      // white for a frame. Roll its energy off before the glow pass.
      if (any(isinf(c)) || any(isnan(c))) c = deep;
      float peak = max(c.r, max(c.g, c.b));
      if (peak > 2.) c *= (2. + 3. * (1. - exp(-(peak - 2.) / 3.))) / peak;
      gl_FragColor = vec4(max(c, vec3(0.)), 1.);` },
  ],
  meadow: [{ must: "dew", from: "c += k * glow * .10 *", to: "c += sunIs * sunny(at) * step(.955, own_dew) * smoothstep(.55, .95, it.z) * (.5 + .5 * sin(time * (1.5 + it.y * 3.) + it.x * 90.)) * .30 * vec3(1., .93, .8); c += k * glow * .10 *" }, { must: "dew", from: "void main(){ vec3 n = normalize(up); vec3 k = mix(vec3(.040, .068, .020)", to: "void main(){ float own_dew = fract(it.x * 37.7 + it.y * 11.3); vec3 n = normalize(up); vec3 k = mix(vec3(.040, .068, .020)" }],
  sky: [
    { must: "sun", from: "c += sunIs * smoothstep(.99994, .99998, s) * 14.;", to: "c += sunIs * smoothstep(sunWide, sunWide + (1. - sunWide) * .45, s) * 11. * vec3(1., .86, .62);" },
  ],
};
export const missing = [];

export function makeDay(valley, others = {}) {
  const { renderer, scene, parts } = valley;
  const done = new WeakSet();
  const change = (material, list = [], isAsked = false) => {
    if (!material?.isShaderMaterial || done.has(material) || !material.fragmentShader.includes("sunny(")) return;
    done.add(material);
    Object.assign(material.uniforms, own);
    if (small) material.defines = { ...material.defines, SMALL: "" };
    for (const { must, from, to } of [...all, ...list]) {
      for (const kind of ["vertexShader", "fragmentShader"]) {
        const text = material[kind];
        const is = typeof from === "string" ? text.includes(from) : from.test(text);
        if (is) material[kind] = text.replace(from, () => to);
        else if (kind === "fragmentShader" && !missing.includes(must) && (list.some((one) => one.must === must) ? isAsked : true)) missing.push(must);
      }
    }
    material.needsUpdate = true;
  };
  change(parts.land.material, PARTS.land, true);
  change(parts.houses.material, PARTS.houses, true);
  change(parts.trees.material, PARTS.trees, true);
  change(parts.sea.material, PARTS.sea, true);
  {
    const { material } = parts.lights;
    change(material);
    const [{ must, from, to }] = PARTS.lights;
    if (!material.vertexShader.includes(from) || !material.vertexShader.includes("woken(")) missing.push(must);
    material.vertexShader = material.vertexShader.replace(from, () => to);
    material.needsUpdate = true;
  }
  const dome = scene.children.find((one) => one.material?.fragmentShader?.includes("galaxy(vec3"));
  change(dome.material, PARTS.sky, true);
  for (const one of others.meadow?.children ?? []) change(one.material, one.material.fragmentShader.includes("Light from behind shines") ? PARTS.meadow : [], true);

  // ---------------------------------------------------------------- the shadow of everything that stands
  const dots = small ? 1024 : 2048;
  const map = new THREE.WebGLRenderTarget(dots, dots, { depthBuffer: true, depthTexture: new THREE.DepthTexture(dots, dots, THREE.UnsignedIntType) });
  own.casts.value = map.depthTexture;
  own.castDot.value = 1 / dots;
  const eye = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 2);
  eye.layers.enableAll();
  const flat = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
  const casters = [];
  const cast = (mesh, material) => {
    if (material) return void casters.push([mesh, material]);
    if (mesh.customDepthMaterial) return void casters.push([mesh, mesh.customDepthMaterial]);
    const m = mesh.material;
    if (!m.isShaderMaterial) return void casters.push([mesh, flat]);
    casters.push([mesh, new THREE.ShaderMaterial({ vertexShader: m.vertexShader, fragmentShader: "void main(){ gl_FragColor = vec4(1.); }", uniforms: m.uniforms, side: THREE.DoubleSide, defines: m.defines })]);
  };
  for (const one of [parts.houses, parts.trees, parts.iron]) cast(one);
  const focus = { x: 0, z: 0, y: 40, wide: 420, deep: 1200, isNew: true };
  const was = new THREE.Vector4();
  let rest = 0;
  const stage = new THREE.Scene();
  stage.matrixWorldAutoUpdate = false;
  const [side, up, v] = [new THREE.Vector3(), new THREE.Vector3(0, 1, 0), new THREE.Vector3()];
  const plain = renderer.render.bind(renderer);
  function drawShadows() {
    const s = world.sunTo.value;
    const isOn = world.sunIs.value.x > 0.02 && s.y > 0.015;
    own.castOn.value = isOn ? 1 : 0;
    if (!isOn) return;
    const moved = Math.abs(was.x - s.x) + Math.abs(was.y - s.y) > 0.0012;
    // People walk, so it has to be drawn anew now and then in any case.
    if (!focus.isNew && !moved && ++rest < focus.every) return;
    rest = 0;
    focus.isNew = false;
    was.set(s.x, s.y, s.z, 0);
    eye.left = -focus.wide;
    eye.right = focus.wide;
    eye.top = focus.wide * (focus.tall ?? 1);
    eye.bottom = -eye.top;
    eye.near = 1;
    eye.far = focus.deep * 2;
    // In whole dots, so that the edges do not swim
    side.crossVectors(up, s).normalize();
    v.set(focus.x, focus.y, focus.z);
    eye.position.copy(v).addScaledVector(s, focus.deep);
    eye.lookAt(v);
    eye.updateMatrixWorld();
    eye.updateProjectionMatrix();
    own.castIn.value.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse);
    own.castBias.value = ((small ? 0.5 : 0.18) + (focus.wide * 2.2) / dots) / (focus.deep * 2);
    const before = casters.map(([mesh]) => [mesh.material, mesh.visible, mesh.parent, mesh.frustumCulled]);
    stage.children = [];
    for (const [mesh, material] of casters) {
      let isSeen = mesh.visible;
      for (let one = mesh.parent; one; one = one.parent) isSeen &&= one.visible;
      if (!isSeen || (mesh.userData.reach && Math.hypot(mesh.userData.x - focus.x, mesh.userData.z - focus.z) > focus.wide * 1.6)) continue;
      mesh.material = material;
      stage.children.push(mesh);
    }
    renderer.setRenderTarget(map);
    plain(stage, eye);
    casters.forEach(([mesh], i) => (mesh.material = before[i][0]));
    stage.children = [];
  }
  focus.every = small ? 6 : 3;

  // The passes over the whole picture belong to the valley and are not handed out, so they are changed when they are drawn for the first time.
  const sun = scene.children.filter((one) => one.isDirectionalLight)[1];
  // What hides others is drawn first: people, houses and trees, then the ground, and the sky only where nothing stands before it.
  parts.land.renderOrder = 0.5;
  dome.renderOrder = 0.9;
  dome.material.depthTest = true;
  let [wide, turn] = [0, 0];
  renderer.render = (what, camera) => {
    if (what === scene && world.mirrored.value > 0.5) {
      // The bay far below hardly changes in the night, so its mirror is drawn in every third picture.
      const { width } = renderer.getRenderTarget();
      if (day.isStill && width === wide && ++turn % 3) return;
      wide = width;
    }
    if (what.material) change(what.material);
    if (what === scene) sun.color.multiplyScalar(day.hill * day.people);
    plain(what, camera);
    if (what === scene) sun.color.setRGB(...world.sunIs.value.toArray());
  };

  const between = (x, y, k) => (x > 0.0005 && y > 0.0005 ? x * (y / x) ** k : x + (y - x) * k);
  const day = {
    focus,
    cast,
    casters,
    change,
    draw: drawShadows,
    /** The eye stands on the hill in the night. */
    isStill: false,
    /** Everything that is lit like the valley and was added later. */
    adopt: (group) => group.traverse((one) => one.material && change(one.material)),
    /** How much of the sun reaches the people of three.js materials, 0 to 1. */
    hill: 1,
    /** They are painted lighter than the ground, so they get less of it. */
    people: 0.42,
    /**
     * tone 0 to 4: the colours, see above. az and el: where the sun stands. reach: how far its light has come down. strong: times the sun.
     */
    set({ tone, az = NOTCH, el = 0.12, reach = 0, strong = 1, mist = 1, glowAz = az }) {
      const i = Math.min(TONES.length - 2, Math.floor(clamp(tone, 0, 4)));
      const [a, b] = [TONES[i], TONES[i + 1]];
      const k = clamp(tone - i);
      valley.setHour(24);
      for (const [from, to] of Object.entries(KEYS)) world[to].value.set(...a[from].map((x, n) => between(x, b[from][n], k)));
      world.sunIs.value.multiplyScalar(strong);
      for (const name of ["iris", "clouds", "starry"]) world[name].value = mix(a[name], b[name], k);
      world.haze.value = 1 / mix(a.haze, b.haze, k);
      world.mist.value = mix(a.mist, b.mist, k) * mist;
      world.sunTo.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
      world.glowTo.value.set(Math.sin(glowAz), 0, -Math.cos(glowAz));
      own.reach.value = reach;
      own.alp.value = mix(a.alp, b.alp, k);
      own.day.value = smooth((tone - 1) / 2);
    },
  };
  return day;
}
