// Who is on the mountain: people with lanterns, and what somebody made, standing open like windows. And the sky above it.
import { createCrowd, createPerson } from "../../../shared/together/people.js";
import { LANTERNS, mountain } from "./mountain.js";
import { along, EM, WAYS } from "./shape.js";
import { noise, pass, THREE, world } from "./stage.js";

const SIZE = 2.3; // letters for one metre of a person

/** The places of the works: [x, y, z in units, size, which picture]. The first six are the way of the film. */
export const PLACES = [
  [-4.6, -5.8, 2.06, 1.1, 9], [-2.3, -4.72, 3.1, 1.05, 2], [-0.3, -3.72, 4.2, 1, 4], [1.2, -2.6, 5.27, 0.95, 0], [-0.42, -1.6, 5.84, 0.85, 1], [-0.12, -0.7, 7.1, 0.6, 5],
  [3.1, -6, 2.45, 0.8, 3], [3.15, -2, 3.85, 0.7, 6], [-3.3, -2.8, 4.1, 0.75, 7], [-2.72, -0.8, 5.18, 0.6, 8], [1.6, -0.3, 5.55, 0.55, 10], [-1.6, -6.4, 2.6, 0.75, 11],
];

export function createClimb() {
  const group = new THREE.Group();
  // The works
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, -0.5, 1, 0, 0.5, 1, 0], 3));
  g.setIndex([0, 1, 2, 2, 1, 3]);
  g.setAttribute("place", new THREE.InstancedBufferAttribute(new Float32Array(PLACES.flatMap(([x, y, z, s]) => [x * EM, y * EM, z * EM, s * EM])), 4));
  g.setAttribute("which", new THREE.InstancedBufferAttribute(new Float32Array(PLACES.map((one) => one[4])), 1));
  const opened = new THREE.InstancedBufferAttribute(new Float32Array(PLACES.length), 1).setUsage(THREE.DynamicDrawUsage);
  g.setAttribute("opened", opened);
  g.instanceCount = PLACES.length;
  // Closed they are a light, open they are a window.
  const [panes, lamps] = [0, 1].map((isLamp) => new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: { isLamp: { value: isLamp }, picture: mountain.works, time: world.time, eye: mountain.eye },
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: !isLamp,
    // It leans back a little, each in its own way, like something people put there by hand.
    vertexShader: `uniform float isLamp; attribute vec4 place; attribute float which, opened; varying vec2 q; varying vec3 vN, v; varying float vOpen, vWhich, wide; uniform float time; uniform vec3 eye;
void main(){ q = position.xy + vec2(.5, 0.); vOpen = opened; vWhich = which; wide = mix(.20, 1.32, smoothstep(.25, 1., opened));
 vec2 to = normalize(eye.xy - place.xy); float turn = sin(which * 2.4 + .6) * .20; to = normalize(mix(vec2(0., -1.), to, .65)); to = vec2(to.x * cos(turn) - to.y * sin(turn), to.x * sin(turn) + to.y * cos(turn)); vec3 r = vec3(-to.y, to.x, 0.);
 float back = isLamp > .5 ? 0. : .13; vec3 up = vec3(-to * sin(back), cos(back)); float roll = isLamp > .5 ? 0. : sin(which * 5.1) * .030; vec3 r2 = r * cos(roll) + up * sin(roll), u2 = up * cos(roll) - r * sin(roll); vN = cross(r2, u2);
 vec3 at = place.xyz + (r2 * position.x * wide + u2 * position.y * .82 * smoothstep(0., .5, opened) + vec3(0., 0., .15 + .012 * sin(time * .8 + which))) * place.w; v = eye - at; gl_Position = opened <= 0. || (isLamp > .5 ? opened > .42 : opened < .17) ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragmentShader: `varying vec2 q; varying vec3 vN, v; varying float vOpen, vWhich, wide; uniform float isLamp; uniform sampler2D picture; uniform float time;
vec3 seen(vec2 u){ float i = floor(vWhich + .5);
 vec2 cell = vec2(mod(i, 4.), 2. - floor(i / 4.));
 vec2 scale = vec2(.25, 1. / 3.);
 return textureGrad(picture, (cell + clamp(u, .004, .996)) * scale, dFdx(u) * scale, dFdy(u) * scale).rgb; }
void main(){
 if (isLamp > .5) { float lamp = 1. - smoothstep(.17, .42, vOpen), r = length(q - .5) * 2.; gl_FragColor = vec4(vec3(3.4,1.75,.62), (exp(-r * r * 14.) + exp(-r * 4.) * .5 * smoothstep(1., .6, r)) * lamp * smoothstep(0., .15, vOpen)); return; }
 // A cut pane: corners taken off, and all around a facet that bends what one sees through it.
 vec2 size = vec2(wide, .82) * .5, p = (q - .5) * size * 2., a = abs(p); vec2 e = size - a; float cut = (e.x + e.y - .085) * .7071; float edge = min(min(e.x, e.y), cut);
 float w = max(fwidth(edge), .0008); float there = smoothstep(-w * .5, w * .5, edge); if (there < .01) discard;
 vec2 out_ = cut < min(e.x, e.y) ? sign(p) * .7071 : e.x < e.y ? vec2(sign(p.x), 0.) : vec2(0., sign(p.y));
 float bevel = 1. - smoothstep(.030 - w * .5, .030 + w * .5, edge);
 vec3 c = seen(q + out_ / (size * 2.) * -(.055 * bevel)) * mix(1.10, .62, bevel);
 // Each facet has its own light, the upper ones that of the stars
 float turned = dot(out_, normalize(vec2(-.55, .83))); c += bevel * (vec3(.05,.20,.58) * (.45 + .55 * turned) + vec3(.55,.80,1.25) * pow(max(turned, 0.), 3.) * .55);
 float inner = exp(-pow(abs(edge - .030) / max(w, .0022), 2.)), outer = exp(-pow(abs(edge - w * .6) / max(w * .9, .0026), 2.));
 c += vec3(.35,.70,1.2) * inner * (.20 + .35 * max(turned, 0.)) + vec3(.55,.85,1.3) * outer * (.45 + .5 * max(turned, 0.));
 // The sky lies on it, a slanted sheen that wanders as one passes.
 vec3 l = normalize(v), n = normalize(vN); float side = dot(l.xy, vec2(-n.y, n.x)); float sheen = q.x + q.y * .42 - .75 + side * 1.6; float flat_ = 1. - min(1., abs(dot(l, n)));
 c += vec3(.10,.22,.48) * (smoothstep(.10, .085, abs(sheen)) * .22 + smoothstep(.030, .018, abs(sheen + .17)) * .16) + vec3(.06,.20,.55) * pow(flat_, 2.5);
 c = mix(vec3(1.7,.95,.40), c, smoothstep(.45, .95, vOpen)); c += vec3(.5,.8,1.) * smoothstep(.10, 0., abs(q.x + q.y * .35 - 1.6 + 1.9 * smoothstep(.6, 1., vOpen))) * .25 * step(vOpen, .999);
 gl_FragColor = vec4(c, there * smoothstep(.17, .42, vOpen)); }`,
  })));
  panes.frustumCulled = lamps.frustumCulled = false;
  panes.renderOrder = 4;
  lamps.renderOrder = 5;
  group.add(panes, lamps);

  // The people
  const many = innerWidth < 700 ? 44 : 84;
  const crowd = createCrowd({ count: many, seed: 5, detail: 0.6 });
  crowd.group.rotation.x = Math.PI / 2;
  crowd.group.scale.setScalar(SIZE);
  group.add(crowd.group);
  let seed = 21;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const walkers = Array.from({ length: many }, (_, i) => {
    const way = i < 30 ? 0 : 1 + (i % (WAYS.length - 1));
    return { way: WAYS[way], u: way === 0 ? 0.12 + 0.84 * ((i + random() * 0.6) / 30) : 0.1 + random() * 0.84, fast: 0.0011 + random() * 0.0012, side: (random() - 0.5) * 0.05, rest: random() * 40, light: 0.7 + random() * 0.5 };
  });
  // Yuki waits at the foot and goes with whoever climbs, a step ahead. At the end the lantern goes up.
  const yuki = walkers[0];
  Object.assign(yuki, { u: 0.06, side: 0.0, light: 1.25, lift: 0 });
  const she = createPerson({ who: "yuki", detail: 0.7 });
  crowd.group.add(she.group);
  crowd.set(0, { size: 0, light: 0 });
  const spots = walkers.map(() => new THREE.Vector3());

  // The sky: galaxies of works, as in Ascent itself, and between them the loose ones
  const stars = [];
  const HUES = [[0.55, 0.75, 1.5], [1.4, 0.75, 0.5], [0.8, 1.25, 0.55], [1.35, 0.55, 0.85], [0.95, 0.75, 1.5], [0.5, 1.25, 1.2], [1.4, 1.1, 0.65]];
  const put = (az, el, size, hue, bright) => {
    // Right over the summit nothing shines yet.
    if (el < 0.02 || (Math.abs(az) < 0.075 && el < 0.24 && size > 1.3)) return;
    stars.push(Math.sin(az) * Math.cos(el), Math.cos(az) * Math.cos(el), Math.sin(el), size, hue[0] * bright, hue[1] * bright, hue[2] * bright, random());
  };
  // Where, how high, how wide, how narrow it seems, how it lies, which colour
  const GALAXIES = [
    [-0.20, 0.52, 0.30, 0.46, 0.5, 0], [0.33, 0.66, 0.21, 0.62, 2.2, 1], [0.24, 0.30, 0.13, 0.42, 1.1, 2], [-0.36, 0.235, 0.12, 0.55, 2.7, 3], [0.02, 0.90, 0.24, 0.5, 0.2, 4],
    [0.30, 0.13, 0.055, 0.5, 0.7, 5], [-0.17, 0.21, 0.05, 0.4, 2.0, 6], [0.62, 0.36, 0.22, 0.4, 2.6, 0], [-0.72, 0.50, 0.26, 0.55, 1.4, 1], [-0.62, 0.16, 0.10, 0.4, 0.4, 5],
  ];
  const share = innerWidth < 700 ? 0.6 : 1;
  GALAXIES.forEach(([az, el, wide, lean, turn, which]) => {
    const many = share * (500 + 5200 * wide);
    for (let i = 0; i < many; i++) {
      const r = random() ** 0.72;
      const a = (i % 2) * Math.PI + r * 5 + (random() + random() + random() - 1.5) * (1.1 - 0.35 * r);
      const [x, y] = [Math.cos(a) * r, Math.sin(a) * r * lean];
      const [cx, cy] = [x * Math.cos(turn) - y * Math.sin(turn), x * Math.sin(turn) + y * Math.cos(turn)];
      const hue = HUES[which].map((v) => (r < 0.22 ? 1.15 : v * 0.8 + 0.25));
      put(az + (cx * wide) / Math.cos(el), el + cy * wide, 0.9 + random() ** 3 * 2.2, hue, (0.35 + random() ** 4 * 3.2) * (1 - 0.45 * r));
    }
  });
  for (let i = 0; i < 9000 * share; i++) {
    const big = random() ** 16;
    put((random() - 0.5) * 3.2, 0.02 + random() ** 1.3 * 1.45, 0.8 + random() ** 4 * 1.4 + big * 5, HUES[Math.floor(random() * 7)].map((v) => 0.55 + v * 0.45), 0.22 + random() ** 5 * 2.2 + big * 2);
  }
  const s = new THREE.InterleavedBuffer(new Float32Array(stars), 8);
  const points = new THREE.BufferGeometry();
  points.setAttribute("position", new THREE.InterleavedBufferAttribute(s, 3, 0));
  points.setAttribute("size", new THREE.InterleavedBufferAttribute(s, 1, 3));
  points.setAttribute("hue", new THREE.InterleavedBufferAttribute(s, 4, 4));
  const sky = { shown: { value: 0 }, pixel: { value: 1 }, hole: { value: new THREE.Vector4(0, 0, 0, 0) }, shape: { value: 1 }, touch: { value: new THREE.Vector3(9, 9, 0) }, time: world.time };
  const heaven = new THREE.Points(points, new THREE.ShaderMaterial({
    uniforms: sky,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    // Nobody is where the dark spot is.
    vertexShader: `attribute float size; attribute vec4 hue; uniform float shown, pixel, time, shape; uniform vec4 hole; uniform vec3 touch; varying vec3 c;
void main(){ vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); p.z = p.w * .99999; vec2 n = p.xy / p.w * vec2(shape, 1.); gl_Position = p;
 float on = smoothstep(hue.w * .7, hue.w * .7 + .3, shown); float tw = .72 + .28 * sin(time * (1. + hue.w * 2.5) + hue.w * 60.); float d = length(n - hole.xy); float free = mix(1., smoothstep(hole.z * .92, hole.z * 1.06, d), hole.w);
 float near_ = touch.z * exp(-pow(length(n - touch.xy) / .16, 2.)); c = hue.rgb * on * tw * free * (1. + near_ * 5.); gl_PointSize = size * pixel * (1.75 + near_ * 1.6) * (.5 + .5 * on); if (free * on <= 0.) gl_Position = vec4(2., 2., 2., 1.); }`,
    fragmentShader: `varying vec3 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(c * (smoothstep(1., .0, d) * .55 + exp(-d * d * 14.) * 1.6), 1.); }`,
  }));
  heaven.frustumCulled = false;
  heaven.renderOrder = 1.6;
  group.add(heaven);
  // The clouds of light they stand in, and the light over the summit
  // They are soft: half as many points are painted, and the sky shows that picture.
  const clouds = new THREE.ShaderMaterial({
    uniforms: { ...sky, noise: { value: noise }, back: { value: new THREE.Matrix4() },
      where: { value: GALAXIES.map(([az, el, wide, lean]) => new THREE.Vector4(az, el, wide, lean)) }, turns: { value: GALAXIES.map((one) => one[4]) }, hues: { value: GALAXIES.map((one) => new THREE.Vector3(...HUES[one[5]])) } },
    depthTest: false,
    depthWrite: false,
    vertexShader: `varying vec2 n; void main(){ n = position.xy; gl_Position = vec4(position.xy, .99999, 1.); }`,
    fragmentShader: `varying vec2 n; uniform mat4 back; uniform float shown, shape; uniform vec4 hole; uniform sampler2D noise; uniform vec4 where[${GALAXIES.length}]; uniform float turns[${GALAXIES.length}]; uniform vec3 hues[${GALAXIES.length}];
void main(){ vec4 a = back * vec4(n, 1., 1.); vec3 d = normalize(a.xyz / a.w); if (d.z < -.02) discard; vec2 q = vec2(atan(d.x, d.y), asin(d.z)); float bend = q.y - .55 - .35 * sin(q.x * 1.3 + .4);
 float c1 = texture2D(noise, q * .17 + .1).r, c2 = texture2D(noise, q * .43 + .4).g, c3 = texture2D(noise, q * 1.1).b; float dust = c1 * .55 + c2 * .3 + c3 * .15; float way = exp(-bend * bend * 9.);
 vec3 c = vec3(.012,.040,.13) * way * smoothstep(.30, .85, dust) * 1.7 + vec3(.060,.022,.10) * smoothstep(.5, .9, c2 * .6 + c1 * .4) * .5 + vec3(.10,.13,.20) * way * smoothstep(.55, .95, dust) * .45;
 c *= 1.7; c *= smoothstep(-.02, .25, d.z);
 for (int i = 0; i < ${GALAXIES.length}; i++) { vec2 g = vec2((q.x - where[i].x) * cos(where[i].y), q.y - where[i].y) / where[i].z; if (dot(g, g) > 1.7) continue; float ct = cos(turns[i]), st = sin(turns[i]); g = vec2(g.x * ct + g.y * st, (-g.x * st + g.y * ct) / where[i].w);
  float r = length(g), th = atan(g.y, g.x); float arm = .5 + .5 * cos(2. * (th - r * 5.)); float mist = texture2D(noise, g * .35 + float(i) * .17).r * .6 + texture2D(noise, g * 1.1).g * .4; float lane = .5 + .5 * cos(2. * (th - r * 5. + .55));
  float body = exp(-r * 3.1) * smoothstep(1.35, .5, r); vec3 hue = mix(vec3(1.25,1.0,.80), hues[i], smoothstep(.0, .42, r));
  c += shown * hue * (body * (.10 + 1.0 * pow(arm, 2.2) * (.35 + 1.1 * mist)) * (1. - .55 * pow(lane, 5.) * smoothstep(.08, .3, r)) * .75 + exp(-r * r * 90.) * .85 + exp(-r * 8.) * .28); }
 float e = length(n * vec2(shape, 1.) - hole.xy); c *= mix(1., smoothstep(hole.z * .8, hole.z * 1.5, e), hole.w); c += vec3(.05,.22,.62) * hole.w * exp(-pow(abs(e - hole.z) / (hole.z * .10), 2.)) * .16;
 gl_FragColor = vec4(c * shown, 1.); }`,
  });
  const cloudy = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false });
  const veil = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { cloudy: { value: cloudy.texture } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `varying vec2 n; void main(){ n = position.xy * .5 + .5; gl_Position = vec4(position.xy, .99999, 1.); }`,
    fragmentShader: `varying vec2 n; uniform sampler2D cloudy; void main(){ gl_FragColor = vec4(texture2D(cloudy, n).rgb, 1.); }`,
  }));
  /** Paints the clouds for the way the camera looks now. */
  function paintClouds(camera, W, H) {
    clouds.uniforms.back.value.copy(camera.matrixWorld).setPosition(0, 0, 0).multiply(camera.projectionMatrixInverse);
    cloudy.setSize(W, H);
    pass(clouds, cloudy);
  }
  veil.frustumCulled = false;
  veil.renderOrder = 1.5;
  group.add(veil);

  const flare = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { star: mountain.star, time: world.time, size: { value: 1 }, noise: { value: noise } },
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `varying vec2 q; uniform float size; void main(){ q = position.xy * 2.6; vec4 v = viewMatrix * vec4(0., 0., ${(8.12 * EM).toFixed(2)}, 1.); v.xy += position.xy * ${(4.8 * EM).toFixed(1)}; gl_Position = projectionMatrix * v; }`,
    fragmentShader: `varying vec2 q; uniform float star, time;
void main(){ float r = length(q); float b = .94 + .06 * sin(time * 1.7); vec2 a = abs(q); float up = q.y > 0. ? 1.25 : .55;
 vec3 c = vec3(1.4,.50,.10) * exp(-r * 2.9) * .55 + vec3(1.6,.75,.25) * exp(-r * 9.) * 1.2 + vec3(5.,3.8,2.4) * exp(-r * r * 260.);
 c += vec3(2.6,1.25,.42) * (exp(-a.y * (62. + a.x * 60.)) * exp(-a.x * 2.1) + exp(-a.x * (62. + a.y * 60.)) * exp(-a.y * 2.2 / up)) * .9 + vec3(4.,3.,1.9) * (exp(-a.y * 150.) * exp(-a.x * 5.) + exp(-a.x * 150.) * exp(-a.y * 5. / up));
 gl_FragColor = vec4(c * star * b * smoothstep(2.6, 1.4, r), 1.); }`,
  }));
  flare.frustumCulled = false;
  flare.renderOrder = 30;
  group.add(flare);

  const lights = new THREE.Group();
  const above = new THREE.HemisphereLight(0x5a86e0, 0x0a1638, 0.55);
  above.position.set(0, 0, 1);
  const cold = new THREE.DirectionalLight(0x7fb2ff, 1.1);
  cold.position.set(-0.5, 0.6, 0.9);
  lights.add(above, cold);
  group.add(lights);
  const order = walkers.map((_, i) => i);
  const windows = PLACES.map((_, i) => i);
  /** Gives the ground the light of the two windows that are open and near. */
  function spill(camera) {
    const far = (i) => (opened.getX(i) < 0.5 ? 1e6 : Math.hypot(PLACES[i][0] * EM - camera.x, PLACES[i][1] * EM - camera.y, PLACES[i][2] * EM - camera.z) / PLACES[i][3]);
    windows.sort((a, b) => far(a) - far(b));
    [0, 1].forEach((k) => {
      const [x, y, z, size, which] = PLACES[windows[k]];
      const strong = Math.max(0, opened.getX(windows[k]) * 2 - 1);
      let [tx, ty] = [camera.x - x * EM, camera.y - y * EM];
      const long = Math.hypot(tx, ty);
      [tx, ty] = [(tx / long) * 0.65, (ty / long) * 0.65 - 0.35];
      const turn = Math.sin(which * 2.4 + 0.6) * 0.2;
      [tx, ty] = [tx * Math.cos(turn) - ty * Math.sin(turn), tx * Math.sin(turn) + ty * Math.cos(turn)];
      const all = Math.hypot(tx, ty);
      mountain.paneAt.value[k].set(x * EM, y * EM, (z + 0.1 * size) * EM, strong);
      mountain.paneWay.value[k].set(-ty / all, tx / all, which % 4, 2 - Math.floor(which / 4));
      mountain.paneSize.value[k] = size * EM;
    });
  }
  return {
    group, panes, sky, veil, paintClouds, crowd,
    open: (i, k) => {
      opened.setX(i, k);
      opened.needsUpdate = true;
    },
    tick(dt, isThere, light, camera, ahead) {
      crowd.group.visible = panes.visible = lamps.visible = isThere;
      if (!isThere) return;
      walkers.forEach((one, i) => {
        let goes = Math.sin(world.time.value * 0.16 + one.rest) > -0.35 && one.u < 0.965;
        if (one === yuki) {
          const step = Math.min(0.055, Math.abs(ahead.u - one.u) * 1.4) * dt;
          goes = Math.abs(ahead.u - one.u) > 0.002;
          one.u += Math.sign(ahead.u - one.u) * Math.min(step, Math.abs(ahead.u - one.u));
          one.lift += (ahead.lift - one.lift) * Math.min(1, dt * 1.5);
        } else if (goes) one.u += one.fast * dt * 1.6;
        const p = along(one.way, one.u);
        const far = Math.hypot(...p.to) || 1;
        const [x, y, z] = [(p.x - (p.to[1] / far) * one.side) * EM, (p.y + (p.to[0] / far) * one.side) * EM, p.z * EM - 0.1];
        spots[i].set(x, y, z + 2.2);
        if (one === yuki) {
          she.group.position.set(x / SIZE, z / SIZE, -y / SIZE);
          she.group.rotation.y = Math.atan2(p.to[0], -p.to[1]);
          she.speed = goes ? 0.9 : 0;
          she.lantern.light = light;
          if (one.lift > 0.02) she.pose("lift", one.lift);
          else she.pose(goes ? "walk" : "stand");
          she.update(dt);
        } else crowd.set(i, { x: x / SIZE, y: z / SIZE, z: -y / SIZE, turn: Math.atan2(p.to[0], -p.to[1]), walk: goes ? 0.6 : 0, light: light * one.light });
      });
      spill(camera);
      crowd.update(dt);
      order.sort((a, b) => spots[a].distanceToSquared(camera) - spots[b].distanceToSquared(camera));
      for (let k = 0; k < LANTERNS; k++) {
        const v = mountain.lampAt.value[k];
        const i = order[k];
        v.set(spots[i].x, spots[i].y, spots[i].z, light * walkers[i].light * (k < LANTERNS - 2 ? 1 : 0.5));
      }
    },
  };
}
