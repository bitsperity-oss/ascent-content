// Ground, water, trees, houses, the mast with the great lamp, the waterfall.
import * as THREE from "three";
import { clamp, mix, smooth } from "../film.js";
import { gorgeAt, gorgeWide, heightAt, houses, lanes, noise, paths, PLACES, randomOf, slopeAt } from "./land.js";
import { FLAT, MAP, NEAR, paint, pass, target, world } from "./paint.js";

/** A net over the land that is fine where people live and coarse where only mountains are. */
function net(fine) {
  const wide = Math.round(330 * fine);
  const deep = Math.round(430 * fine);
  const xs = Array.from({ length: wide + 1 }, (_, i) => {
    const t = (i / wide) * 2 - 1;
    return 700 * t + 2100 * Math.sign(t) * Math.abs(t) ** 3.4;
  });
  // From behind us to behind the mountains
  const zs = Array.from({ length: deep + 1 }, (_, i) => {
    const t = i / deep;
    return 860 - 2300 * t - 2300 * t ** 3.2;
  });
  const position = new Float32Array(xs.length * zs.length * 3);
  let n = 0;
  for (const z of zs) for (const x of xs) {
    position[n++] = x;
    position[n++] = heightAt(x, z);
    position[n++] = z;
  }
  const index = new Uint32Array(wide * deep * 6);
  n = 0;
  for (let j = 0; j < deep; j++) for (let i = 0; i < wide; i++) {
    const a = j * (wide + 1) + i;
    const b = a + wide + 1;
    index.set([a, a + 1, b, b, a + 1, b + 1], n);
    n += 6;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(position, 3));
  g.setIndex(new THREE.BufferAttribute(index, 1));
  g.computeVertexNormals();
  return g;
}

/** Lanes, villages and the snow line as a picture seen from above: red lanes, green gardens, blue where trees may stand. */
function drawMaps() {
  const [w, h] = [1024, 1126];
  const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h });
  const pen = canvas.getContext("2d");
  const at = (x, z) => [((x - MAP.left) / MAP.wide) * w, ((z - MAP.back) / MAP.deep) * h];
  const k = w / MAP.wide;
  pen.fillStyle = "rgb(0,0,0)";
  pen.fillRect(0, 0, w, h);
  pen.globalCompositeOperation = "lighter";
  pen.lineJoin = pen.lineCap = "round";
  for (const { x, z } of houses) {
    const [a, b] = at(x, z);
    const r = 34 * k;
    const soft = pen.createRadialGradient(a, b, 0, a, b, r);
    soft.addColorStop(0, "rgba(0,120,0,1)");
    soft.addColorStop(1, "rgba(0,0,0,0)");
    pen.fillStyle = soft;
    pen.fillRect(a - r, b - r, 2 * r, 2 * r);
  }
  const line = (points, wide, strong) => {
    pen.strokeStyle = `rgb(${strong},0,0)`;
    pen.lineWidth = wide * k;
    pen.beginPath();
    for (const [x, z] of points) pen.lineTo(...at(x, z));
    pen.stroke();
  };
  for (const { points } of lanes) line(points.map(({ x, z }) => [x, z + 1.5]), 4, 190);
  for (const name of ["hill", "west", "east"]) line(paths[name], 4, 200);
  for (const name of ["pasture", "lake", "beach"]) line(paths[name], 3.2, 130);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.NoColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.anisotropy = 4;
  return texture;
}

const LAND = `
/** What the ground is made of. rough gives back how much the light plays on it. */
vec3 soil(vec3 p, inout vec3 n, float far, out float open){
  vec2 m = onMap(p); vec3 map = texture2D(maps, m).rgb; open = texture2D(shades, m).r;
  if (m.x < 0. || m.y < 0. || m.x > 1. || m.y > 1.) { map = vec3(0.); open = .9; }
  float near = 1. / (1. + far * .0022);
  vec4 a = texture2D(noise, p.xz * .0037), b = texture2D(noise, p.xz * .021 + .3), c = texture2D(noise, p.xz * .13), e = texture2D(noise, vec2(p.x + p.z, p.y * 1.7) * .012);
  vec3 bump = vec3(b.g - .5, 0., b.b - .5) * .55 + vec3(c.g - .5, 0., c.b - .5) * .8 * near;
  float steep = 1. - n.y;
  float stone = smoothstep(.16, .34, steep + (b.r - .5) * .18);
  n = normalize(n + bump * mix(.35, 1., stone));
  vec3 grass = mix(vec3(.050, .088, .026), vec3(.150, .150, .050), a.r * .7 + c.r * .3);
  // Strips of field around the villages
  float strip = hash(floor(vec2(p.x * .031 + p.z * .012, p.z * .014 - p.x * .004)));
  grass = mix(grass, mix(vec3(.19, .15, .055), vec3(.075, .13, .035), strip), .55 * smoothstep(.12, .0, steep) * smoothstep(160., 60., p.y) * smoothstep(.0, .1, map.g));
  vec3 wood = mix(vec3(.018, .036, .020), vec3(.045, .070, .028), c.g);
  float trees = smoothstep(.46, .62, a.g * .75 + b.g * .25 + smoothstep(60., 210., p.y) * .12) * smoothstep(430., 330., p.y + b.r * 60.) * smoothstep(.12, .0, map.g) * smoothstep(8., 26., p.y);
  vec3 k = mix(grass, wood, trees * .85);
  k = mix(k, mix(vec3(.13, .125, .06), vec3(.09, .10, .055), b.b), smoothstep(250., 420., p.y + b.r * 70.));
  vec3 rock = mix(vec3(.070, .066, .068), vec3(.235, .215, .20), e.r * .6 + c.b * .4) * (.62 + .6 * smoothstep(.35, .65, texture2D(noise, vec2(p.y * .021 + b.r * .22, .37)).g));
  k = mix(k, rock, stone);
  k = mix(k, vec3(.40, .325, .215) * (.8 + .3 * c.r), smoothstep(3.6, 1.6, p.y + b.r * 1.6) * smoothstep(.30, .1, steep));
  k = mix(k, vec3(.30, .26, .20) * (.75 + .4 * c.g), map.r * .85 * smoothstep(.75, .3, stone));
  k = mix(k, k * .55, smoothstep(.9, .1, p.y) * .8);
  // Snow lies where it is high and flat, and in the gullies.
  float snow = smoothstep(395., 520., p.y + (b.r - .5) * 150. + (a.b - .5) * 120.) * smoothstep(.62, .34, steep + (c.r - .5) * .14 * near + (e.g - .5) * .14);
  k = mix(k, vec3(.74, .80, .90), snow);
  return k;
}`;

export function makeGround(renderer, { fine = 1 } = {}) {
  const parts = [];
  const g = net(fine);
  world.maps.value = drawMaps();

  // The land from straight above: its height, for shade, shadows and mist
  const [mw, mh] = [1024, 1126];
  const heights = target(mw, mh, { depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const above = new THREE.OrthographicCamera(MAP.left, MAP.left + MAP.wide, -MAP.back, -MAP.back - MAP.deep, 1, 4000);
  above.position.y = 3000;
  above.rotation.x = -Math.PI / 2;
  above.updateMatrixWorld();
  const only = new THREE.Scene();
  only.add(new THREE.Mesh(g, new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    vertexShader: "varying float y; void main(){ y = position.y; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
    fragmentShader: "varying float y; void main(){ gl_FragColor = vec4(y, y, y, 1.); }",
  })));
  only.children[0].frustumCulled = false;
  renderer.setRenderTarget(heights);
  renderer.render(only, above);
  world.heights.value = heights.texture;

  // How much of the sky each spot sees
  const shades = target(mw / 2, mh / 2);
  pass(renderer, paint({
    depthTest: false,
    vertex: FLAT,
    head: "varying vec2 uv_;",
    fragment: `void main(){ float h = textureLod(heights, uv_, 0.).r; float open = 0.;
      for (int i = 0; i < 12; i++) { float a = float(i) * .5236 + .2; vec2 w = vec2(cos(a), sin(a)); float top = 0.; float d = 5.;
        for (int k = 0; k < 12; k++) { top = max(top, (textureLod(heights, uv_ + w * d / vec2(${MAP.wide}., ${MAP.deep}.), 0.).r - h) / d); d *= 1.55; }
        open += 1. - top / sqrt(1. + top * top); }
      open /= 12.; gl_FragColor = vec4(open * open * (.5 + .5 * open)); }`,
  }), shades);
  world.shades.value = shades.texture;

  // Under which height it is in the shadow of a mountain. Drawn anew when the sun moves.
  const shadow = target(mw / 2, mh / 2);
  world.shadow.value = shadow.texture;
  const shader = paint({
    depthTest: false,
    vertex: FLAT,
    head: "varying vec2 uv_;",
    fragment: `void main(){ vec2 w = normalize(sunTo.xz) * vec2(1., -1.) / vec2(${MAP.wide}., ${MAP.deep}.); float rise = max(sunTo.y, -.05) / length(sunTo.xz);
      float top = -99., d = 7.; for (int k = 0; k < 90; k++) { vec2 q = uv_ + w * d; if (q.y > 1.) break; top = max(top, textureLod(heights, q, d > 500. ? 1. : 0.).r - d * rise); d = d * 1.045 + 5.; }
      gl_FragColor = vec4(top); }`,
  });
  let was = -9;
  function cast() {
    const { x, y } = world.sunTo.value;
    if (world.sunIs.value.x < 0.001 || Math.abs(x + y * 3 - was) < 0.0006) return;
    was = x + y * 3;
    pass(renderer, shader, shadow);
  }

  const land = new THREE.Mesh(g, paint({
    head: "varying vec3 up;",
    vertex: "void main(){ at = position; up = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
    fragment: `${LAND}
    void main(){ if (mirrored > .5 && at.y < -.3) discard; float far = distance(at, cameraPosition); vec3 n = normalize(up); float open; vec3 k = soil(at, n, far, open);
      vec3 c = k * lit(at, n, open);
      c += k * poolOn(at, 0.) * 1.15;
      gl_FragColor = vec4(c, 1.); }`,
  }));
  land.frustumCulled = false;
  parts.push(land);

  // Conifers: three skirts each, so their edges are not smooth
  {
    const random = randomOf(11);
    const at = [];
    const turn = [];
    for (let i = 0; i < 60000 && at.length < 7400 * 4 * fine; i++) {
      const [x, z] = [(random() - 0.5) * 2300, 700 - random() * 2150];
      const y = heightAt(x, z);
      if (y < 9 || y > 420) continue;
      const thick = noise(x * 0.0062 + 40, z * 0.0062) + noise(x * 0.021, z * 0.021) * 0.5 + clamp((y - 60) / 420, 0, 0.3) + (Math.abs(x) > 480 ? 0.14 : 0) - (z > 480 ? 0.12 : 0);
      if (thick < 0.13 || (Math.hypot(x - PLACES.hill.x, z - PLACES.hill.z) < 74)) continue;
      const { steep } = slopeAt(x, z, 5);
      if (steep > 0.95 || Math.abs(x - gorgeAt(z)) < (z < 20 ? gorgeWide(z) + 6 : 0)) continue;
      if (houses.some((one) => Math.abs(one.x - x) < 8 && Math.abs(one.z - z) < 8)) continue;
      at.push(x, y - 0.7, z, (8 + random() * 9) * mix(1, 0.6, clamp((y - 240) / 180)));
      turn.push(random());
    }
    const one = [];
    const side = [];
    for (const [low, high, r] of [[0.1, 0.62, 0.235], [0.36, 0.84, 0.175], [0.6, 1.04, 0.115]]) {
      for (let i = 0; i < 5; i++) {
        const [a, b] = [(i / 5) * Math.PI * 2, ((i + 1) / 5) * Math.PI * 2];
        one.push(Math.cos(a) * r, low, Math.sin(a) * r, 0, high, 0, Math.cos(b) * r, low, Math.sin(b) * r);
        for (const c of [a, (a + b) / 2, b]) side.push(Math.cos(c), 0.45, Math.sin(c));
      }
    }
    const t = new THREE.InstancedBufferGeometry();
    t.setAttribute("position", new THREE.Float32BufferAttribute(one, 3));
    t.setAttribute("normal", new THREE.Float32BufferAttribute(side, 3));
    t.setAttribute("spot", new THREE.InstancedBufferAttribute(new Float32Array(at), 4));
    t.setAttribute("own", new THREE.InstancedBufferAttribute(new Float32Array(turn), 1));
    t.instanceCount = turn.length;
    const trees = new THREE.Mesh(t, paint({
      head: "attribute vec4 spot; attribute float own; varying vec3 up; varying vec2 leaf;",
      vertex: `void main(){ float a = own * 6.28; mat2 r = mat2(cos(a), sin(a), -sin(a), cos(a)); vec3 p = position * vec3(1. + own * .4, 1., 1. + own * .4) * spot.w; p.xz = r * p.xz;
        p.x += sin(time * 1.1 + spot.x * .1) * .012 * p.y * position.y; up = normal; up.xz = r * up.xz; leaf = vec2(own, position.y); at = p + spot.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
      fragment: `void main(){ if (mirrored > .5 && at.y < 0.) discard; vec3 n = normalize(up); vec3 k = mix(vec3(.018, .034, .020), vec3(.040, .062, .026), leaf.x) * (.55 + .75 * leaf.y);
        k = mix(k, vec3(.45, .50, .58), smoothstep(330., 430., at.y + leaf.x * 50.) * .55 * smoothstep(.2, .8, leaf.y));
        float open = texture2D(shades, onMap(at)).r; vec3 c = k * lit(at, n, open * (.5 + .5 * leaf.y)); c += k * poolOn(at, 0.) * (1.2 - leaf.y);
        // Needles let the low sun through at their edges.
        c += sunIs * sunny(at) * pow(max(dot(normalize(at - cameraPosition), sunTo), 0.), 6.) * vec3(.08, .07, .02) * leaf.y;
        gl_FragColor = vec4(c, 1.); }`,
    }));
    trees.frustumCulled = false;
    trees.userData.isFine = true;
    parts.push(trees);
  }

  parts.push(makeHouses(), ...makeMast(), makeFall());
  return { parts, cast, soil: LAND };
}

function makeHouses() {
  // One house, one metre in each direction. part: 0 wall, 1 roof, 2 chimney
  const [position, normal, part, wall] = [[], [], [], []];
  let extra = 0; // 1: a dormer, 2: a balcony. Not every house has them.
  const more = [];
  const face = (points, n, kind, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) => {
    for (const i of points.length === 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) {
      position.push(...points[i]);
      normal.push(...n);
      part.push(kind);
      wall.push(...uv[i]);
      more.push(extra);
    }
  };
  const [a, b] = [-0.5, 0.5];
  // Walls go down to -1, where the foot in the slope is. y from 0 to 1 is the wall, above 1 the roof.
  for (const [p, q, n, w] of [[[a, b], [b, b], [0, 0, 1], 0], [[b, a], [a, a], [0, 0, -1], 0], [[b, b], [b, a], [1, 0, 0], 1], [[a, a], [a, b], [-1, 0, 0], 1]]) {
    face([[p[0], -1, p[1]], [q[0], -1, q[1]], [q[0], 1, q[1]], [p[0], 1, p[1]]], n, 0, [[0, -1 - w * 4], [1, -1 - w * 4], [1, 1 - w * 4], [0, 1 - w * 4]]);
  }
  // Gables left and right, the ridge runs along x
  for (const s of [-1, 1]) face([[s * 0.5, 1, 0.5], [s * 0.5, 1, -0.5], [s * 0.5, 2, 0]], [s, 0, 0], 0.4, [[0, 1], [1, 1], [0.5, 2]]);
  for (const s of [-1, 1]) {
    face([[-0.57, 0.83, s * 0.635], [0.57, 0.83, s * 0.635], [0.57, 2.03, 0], [-0.57, 2.03, 0]], [0, 0.75, s * 0.66], 1);
    face([[-0.57, 0.75, s * 0.635], [0.57, 0.75, s * 0.635], [0.57, 0.83, s * 0.635], [-0.57, 0.83, s * 0.635]], [0, 0, s], 2);
    // The edge of the roof, seen from the gable
    for (const x of [-0.57, 0.57]) face([[x, 0.75, s * 0.635], [x, 0.83, s * 0.635], [x, 2.03, 0], [x, 1.94, 0]], [Math.sign(x), 0, 0], 2);
  }
  for (const [p, q, n] of [[[-1, 1], [1, 1], [0, 0, 1]], [[1, -1], [-1, -1], [0, 0, -1]], [[1, 1], [1, -1], [1, 0, 0]], [[-1, -1], [-1, 1], [-1, 0, 0]]]) {
    face([[0.24 + p[0] * 0.045, 1.4, 0.12 + p[1] * 0.06], [0.24 + q[0] * 0.045, 1.4, 0.12 + q[1] * 0.06], [0.24 + q[0] * 0.045, 2.3, 0.12 + q[1] * 0.06], [0.24 + p[0] * 0.045, 2.3, 0.12 + p[1] * 0.06]], n, 2);
  }
  // A window in the roof, on both sides
  extra = 1;
  for (const s of [-1, 1]) {
    const [l, r, z0, z1, low, high, top] = [-0.27, -0.01, 0.4 * s, 0.08 * s, 1.18, 1.68, 1.84];
    face([[l, low, z0], [r, low, z0], [r, high, z0], [l, high, z0]], [0, 0, s], 3);
    for (const x of [l, r]) face([[x, low, z0], [x, high, z0], [x, top, z1]], [x === l ? -1 : 1, 0, 0], 0.4, [[0, 1], [0.2, 1.5], [0.5, 1.5]]);
    face([[l - 0.03, high - 0.02, z0 + 0.05 * s], [r + 0.03, high - 0.02, z0 + 0.05 * s], [r + 0.03, top + 0.02, z1], [l - 0.03, top + 0.02, z1]], [0, 0.75, s * 0.66], 1);
  }
  // A balcony under the upper windows. Its height is in metres, above the wall's own measure: y 5 stands for the floor of it.
  extra = 2;
  for (const s of [-1, 1]) {
    const [l, r, z0, z1] = [-0.36, 0.36, 0.5 * s, 0.64 * s];
    face([[l, 5, z0], [r, 5, z0], [r, 5, z1], [l, 5, z1]], [0, 1, 0], 2);
    face([[l, 4.8, z1], [r, 4.8, z1], [r, 6, z1], [l, 6, z1]], [0, 0, s], 4);
    for (const x of [l, r]) face([[x, 4.8, z0], [x, 4.8, z1], [x, 6, z1], [x, 6, z0]], [Math.sign(x), 0, 0], 4);
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute("part", new THREE.Float32BufferAttribute(part, 1));
  g.setAttribute("wall", new THREE.Float32BufferAttribute(wall, 2));
  g.setAttribute("extra", new THREE.Float32BufferAttribute(more, 1));
  const spot = new Float32Array(houses.length * 4);
  const size = new Float32Array(houses.length * 4);
  const own = new Float32Array(houses.length * 4);
  const { mast } = PLACES;
  houses.forEach(({ x, y, z, turn, size: [w, h, d], roof, foot, seed, hip = 0 }, i) => {
    spot.set([x, y, z, turn], i * 4);
    size.set([w, h, d, roof], i * 4);
    own.set([seed, foot, Math.hypot(x - mast.x, z - mast.z), hip], i * 4);
  });
  g.setAttribute("spot", new THREE.InstancedBufferAttribute(spot, 4));
  g.setAttribute("size", new THREE.InstancedBufferAttribute(size, 4));
  g.setAttribute("own", new THREE.InstancedBufferAttribute(own, 4));
  /** When the light comes to this house, on the clock of the lanterns. */
  const lit = new THREE.InstancedBufferAttribute(new Float32Array(houses.length).fill(1e9), 1);
  g.setAttribute("litAt", lit);
  g.instanceCount = houses.length;
  const mesh = new THREE.Mesh(g, paint({
    head: "attribute vec4 spot, size, own; attribute vec2 wall; attribute float part, litAt, extra; varying vec3 up; varying vec4 it; varying vec4 room; varying float kind; varying vec2 own_;",
    vertex: `void main(){ vec3 p = position; float r = size.w; kind = part;
      p.x *= mix(1., p.y > 1.5 && part < 1.5 ? .02 : 1., own.w);
      float y = p.y < 0. ? p.y * own.y : p.y < 1. ? p.y * size.y : size.y + (p.y - 1.) * r;
      if (part > 1.5 && own.w > .5) y = size.y;
      float seed_ = own.x * 57.; bool has = extra < .5 || (own.w < .5 && (extra < 1.5 ? fract(seed_) > .45 && r > 2.2 : fract(seed_ * 1.7) > .5 && size.y > 5.6));
      if (extra > 1.5) y = 3.1 + (p.y - 5.) * .85;
      if (!has) { p = vec3(0.); y = -1.; }
      vec3 n = part == 1. && own.w < .5 && has ? normalize(vec3(0., size.z * .5, sign(normal.z) * r)) : normal;
      p = vec3(p.x * size.x, y, p.z * size.z);
      float c = cos(spot.w), s = sin(spot.w); mat3 m = mat3(c, 0., -s, 0., 1., 0., s, 0., c);
      up = m * n; at = m * p + spot.xyz;
      bool across = abs(normal.x) > .5; own_ = wall; it = vec4((wall.x - .5) * (across ? size.z : size.x), y, across ? size.z : size.x, size.y);
      float on = lamp * (1. - step(own.z, wave)) + smoothstep(litAt, litAt + 1.2, now);
      room = vec4(own.x, on, abs(normal.x) * .5 + step(0., normal.x + normal.z) * .25, own.w);
      gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragment: `void main(){ if (mirrored > .5 && at.y < 0.) discard; vec3 n = normalize(up); float seed = room.x; vec3 k; vec3 shine = vec3(0.); float open = min(1., texture2D(shades, onMap(at)).r + .12);
      if (kind < .5) {
        float h = hash(vec2(seed, 3.1));
        k = h < .42 ? vec3(.60, .565, .50) : h < .60 ? vec3(.55, .38, .20) : h < .74 ? vec3(.30, .085, .055) : h < .87 ? vec3(.36, .42, .44) : vec3(.52, .33, .27);
        k *= .78 + .3 * texture2D(noise, vec2(it.x * .05 + seed * 7., it.y * .028)).r;
        if (kind > .2) k *= .9;
        if (it.y < .7) k = vec3(.17, .16, .15) * (.6 + .8 * texture2D(noise, vec2(it.x, it.y) * .16).g); // the foot of stone
        // Beams in the walls of some
        if (hash(vec2(seed, 12.)) > .62 && it.y > .7) { float cell = it.z / max(1., floor(it.z / 2.35)); float x = abs(fract(it.x / cell + .5 * mod(max(1., floor(it.z / 2.35)), 2.)) - .5) * cell; float y = abs(fract((it.y - .55) / 2.7 + .5) - .5) * 2.7;
          float w = fwidth(it.x) + fwidth(it.y); k = mix(k, vec3(.115, .066, .036), max(smoothstep(.10 + w, .10, y), smoothstep(.09 + w, .09, cell * .5 - x))); }
        // Windows in rows
        float many = max(1., floor(it.z / 2.35)); float cw = it.z / many; vec2 c = vec2(it.x / cw + many * .5, (it.y - .55) / 2.7); vec2 id = floor(c); vec2 q = (fract(c) - vec2(.5, .47)) * vec2(cw, 2.7);
        bool isRoom = id.y >= 0. && (id.y + 1.) * 2.7 < it.w + .8 && kind < .2 && room.w < .5;
        float pick = hash(id + seed * 91. + room.z * 37.);
        if (isRoom && pick > .16) {
          vec2 half_ = vec2(.46, .66); vec2 o = abs(q) - half_; float edge = max(o.x, o.y);
          float w = fwidth(q.x) + fwidth(q.y); float in_ = smoothstep(w * .5, -w * .5, edge), frame = smoothstep(w * .5, -w * .5, edge - .11) - in_;
          float bars = 1. - .55 * max(smoothstep(.045 + w * .5, .02, abs(q.x)), smoothstep(.04 + w * .5, .02, abs(q.y - .16)));
          k = mix(k, vec3(.62, .60, .56), frame * .8);
          float shutter = step(.5, hash(vec2(seed, 9.))) * step(abs(abs(q.x) - .72), .22) * step(abs(q.y), .66);
          k = mix(k, mix(vec3(.05, .11, .10), vec3(.08, .10, .17), hash(vec2(seed, 5.))), shutter * .85);
          vec3 v = normalize(at - cameraPosition); vec3 glass = air(reflect(v, n)) * mix(.26, .05, smoothstep(80., 380., distance(at, cameraPosition))) * (1. - .8 * starry);
          float on = room.y * step(.34, hash(id * 3.7 + seed * 13. + room.z * 11.));
          k = mix(k, vec3(.02), in_);
          vec3 warm = mix(vec3(1., .50, .17), vec3(1., .72, .38), hash(id + seed * 5.));
          shine = in_ * (glass + warm * on * bars * (1.0 + .4 * smoothstep(.7, -.6, q.y)) * mix(1., .30, smoothstep(120., 420., distance(at, cameraPosition))));
        }
        if (room.w > .5) { vec2 o = abs(vec2(it.x, it.y - it.w + 3.4)) - vec2(.75, 1.4); k = mix(k, vec3(.02), step(max(o.x, o.y), 0.)); }
      } else if (kind < 1.5) {
        k = mix(vec3(.115, .105, .11), vec3(.27, .105, .062), step(.45, hash(vec2(seed, 7.7)))) * (.65 + .6 * texture2D(noise, at.xz * .09 + seed).g);
        k *= .86 + .14 * sin(at.y * 11.);
      } else if (kind < 2.5) k = mix(vec3(.22, .15, .12), vec3(.13, .075, .042), step(it.y, it.w + .3)); // chimney; beams and floors
      else if (kind < 3.5) {
        // The window in the roof
        vec2 q = abs(own_ - .5); float in_ = step(max(q.x * 1.05, q.y), .36); float bar = 1. - .6 * step(abs(own_.x - .5), .03);
        float on = room.y * step(.45, fract(seed * 23.)); k = mix(vec3(.50, .46, .40), vec3(.02), in_); shine = in_ * bar * on * vec3(1., .56, .22) * mix(.8, .28, smoothstep(60., 300., distance(at, cameraPosition)));
      } else {
        // Boards of a railing, with light through the gaps
        float gap = abs(fract(it.x * 3.2) - .5); if (gap < .10 && own_.y > .16 && own_.y < .86) discard; k = vec3(.17, .095, .05) * (.7 + .5 * texture2D(noise, vec2(it.x, it.y) * .2).r);
      }
      vec3 c = k * lit(at, n, open);
      c += k * poolOn(at, 0.) * (kind < .5 ? .8 * exp(-max(it.y, 0.) * .20) : .10);
      gl_FragColor = vec4(c + shine, 1.); }`,
  }));
  mesh.frustumCulled = false;
  mesh.userData.litAt = lit;
  return mesh;
}

/** A tube through points, thinner at its end. */
export function tube(points, thick, thin = thick, sides = 6) {
  const [position, normal, index] = [[], [], []];
  const [p, q, t, u, w] = Array.from({ length: 5 }, () => new THREE.Vector3());
  points.forEach((point, i) => {
    p.set(...point);
    t.set(...points[Math.min(points.length - 1, i + 1)]).sub(q.set(...points[Math.max(0, i - 1)])).normalize();
    u.set(0.13, 0.2, 1).cross(t).normalize();
    w.crossVectors(t, u);
    const r = mix(thick, thin, i / (points.length - 1));
    for (let k = 0; k < sides; k++) {
      const a = (k / sides) * Math.PI * 2;
      q.copy(u).multiplyScalar(Math.cos(a)).addScaledVector(w, Math.sin(a));
      normal.push(q.x, q.y, q.z);
      position.push(p.x + q.x * r, p.y + q.y * r, p.z + q.z * r);
      if (i) {
        const [a0, b0] = [(i - 1) * sides + k, (i - 1) * sides + ((k + 1) % sides)];
        index.push(a0, b0, a0 + sides, a0 + sides, b0, b0 + sides);
      }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  g.setIndex(index);
  return g;
}
export function join(...all) {
  const [position, normal, index] = [[], [], []];
  for (const g of all) {
    const from = position.length / 3;
    const plain = g.index ? g.index.array : Array.from({ length: g.attributes.position.count }, (_, i) => i);
    for (const v of g.attributes.position.array) position.push(v);
    for (const v of g.attributes.normal.array) normal.push(v);
    for (const i of plain) index.push(i + from);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  g.setIndex(index);
  return g;
}

/** How large the glass of the great lamp is. */
export const GLASS = 10;
function makeMast() {
  const { mast } = PLACES;
  const top = mast.lamp;
  const parts = [];
  // A rock in the bay
  const rock = new THREE.IcosahedronGeometry(1, 5);
  const p = rock.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const a = Math.atan2(v.z, v.x);
    const r = 1 + noise(v.x * 1.6 + 4, v.z * 1.6 + v.y) * 0.5 + noise(v.x * 4 + v.y * 2, v.z * 4) * 0.2 + 0.06 * Math.cos(a * 3);
    p.setXYZ(i, mast.x + v.x * 25 * r, Math.min(15, v.y * 19 * r - 2 + noise(v.x * 9, v.z * 9) * 2.4), mast.z + v.z * 19 * r);
  }
  rock.computeVertexNormals();
  const stone = new THREE.Mesh(rock, paint({
    head: "varying vec3 up;",
    vertex: "void main(){ at = position; up = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
    fragment: `void main(){ if (mirrored > .5 && at.y < -.1) discard; vec3 n = normalize(up + (texture2D(noise, at.xy * .07).rgb - .5) * .9); vec3 k = mix(vec3(.055, .052, .054), vec3(.17, .155, .145), texture2D(noise, vec2(at.x + at.z, at.y * 2.) * .03).r);
      k = mix(k, vec3(.10, .12, .045), smoothstep(.7, .95, n.y) * smoothstep(8., 13., at.y)); k *= .35 + .65 * smoothstep(.2, 2.5, at.y);
      gl_FragColor = vec4(k * (lit(at, n, .9) + poolOn(at, 0.)), 1.); }`,
  }));
  parts.push(stone);

  // The mast: four legs that come together, with crosses between them
  const legs = [];
  const leg = (y) => mix(6.4, 1.3, smooth((y - 10) / 62) * 0.55 + ((y - 10) / (top - 24)) * 0.45);
  const corner = (k, y) => [mast.x + leg(y) * (k & 1 ? 1 : -1) * (k > 1 ? -1 : 1), y, mast.z + leg(y) * (k > 1 ? 1 : -1)];
  const levels = Array.from({ length: 12 }, (_, i) => 10 + (top - 24) * (1 - (1 - i / 11) ** 1.25));
  for (let k = 0; k < 4; k++) {
    legs.push(tube(levels.map((y) => corner(k, y)), 0.62, 0.42, 5));
    for (let i = 1; i < levels.length; i++) {
      const n = (k + 1) % 4;
      legs.push(tube([corner(k, levels[i - 1]), corner(n, levels[i])], 0.17, 0.17, 4), tube([corner(n, levels[i - 1]), corner(k, levels[i])], 0.17, 0.17, 4), tube([corner(k, levels[i]), corner(n, levels[i])], 0.22, 0.22, 4));
    }
  }
  const spin = (outline, sides = 40) => {
    const g = new THREE.LatheGeometry(outline.map(([r, y]) => new THREE.Vector2(r, y)), sides);
    return g.translate(mast.x, 0, mast.z);
  };
  const R = GLASS;
  legs.push(
    tube([[mast.x, top - 20, mast.z], [mast.x, top - R - 1, mast.z]], 1.1, 1.5, 10),
    spin([[0, top - R - 3.4], [3.1, top - R - 3], [3.5, top - R - 1.2], [3.1, top - R + 0.8], [2.6, top - R + 1]]),
    // A hood like a wide hat, a ring for the cables, a tip
    spin([[0.01, top + R + 5.6], [1.0, top + R + 5.2], [1.5, top + R + 3.4], [3.4, top + R + 2.6], [5.2, top + R + 1.2], [R * 1.42, top + R * 0.42], [R * 1.46, top + R * 0.32], [R * 1.36, top + R * 0.36], [5.1, top + R + 0.4], [3.2, top + R * 0.9]]),
    tube([[mast.x, top + R + 5, mast.z], [mast.x, top + R + 11, mast.z]], 0.3, 0.05, 6),
  );
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    legs.push(tube(Array.from({ length: 13 }, (_, k) => {
      const e = mix(-1.28, 0.42, k / 12);
      return [mast.x + Math.cos(a) * Math.cos(e) * (R + 0.7), top + Math.sin(e) * (R + 0.7), mast.z + Math.sin(a) * Math.cos(e) * (R + 0.7)];
    }), 0.16, 0.16, 4));
  }
  const iron = new THREE.Mesh(join(...legs), paint({
    head: "varying vec3 up;",
    vertex: "void main(){ at = position; up = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
    fragment: `void main(){ if (mirrored > .5 && at.y < 0.) discard; vec3 n = normalize(up); vec3 to = normalize(cameraPosition - at); if (dot(n, to) < 0.) n = -n;
      vec3 k = mix(vec3(.055, .060, .062), vec3(.14, .075, .042), texture2D(noise, vec2(at.x + at.z, at.y) * .06).r * .7);
      vec3 c = k * lit(at, n, 1.); vec3 v = lampAt - at; float d = length(v); c += LAMP * lamp * k * 26. * max(dot(n, v / d), 0.) / (4. + d * .8);
      c += air(reflect(-to, n)) * .10 * pow(1. - max(dot(n, to), 0.), 3.);
      gl_FragColor = vec4(c, 1.); }`,
  }));
  parts.push(iron);

  // The glass, with a thread inside that glows
  const glass = new THREE.Mesh(new THREE.SphereGeometry(R, 40, 28).translate(mast.x, top, mast.z), paint({
    transparent: true,
    depthWrite: true,
    side: THREE.FrontSide,
    uniforms: { warmth: world.lampWarmth ??= { value: 1 } },
    head: "uniform float warmth; varying vec3 up;",
    vertex: "void main(){ at = position; up = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
    fragment: `float line(vec2 p, vec2 a, vec2 b){ vec2 v = b - a, w = p - a; return length(w - v * clamp(dot(w, v) / dot(v, v), 0., 1.)); }
    void main(){ vec3 n = normalize(up); vec3 to = normalize(cameraPosition - at); float e = max(dot(n, to), 0.);
      // Where the ray passes the middle: there hangs the thread.
      vec3 side = normalize(cross(vec3(0., 1., 0.), to)); vec3 v = at - lampAt; vec2 q = vec2(dot(v, side), v.y) / ${R}. ;
      float d = 9.; vec2 last = vec2(-.42, .02); for (int i = 1; i <= 8; i++) { vec2 next = vec2(-.42 + float(i) * .105, .06 + (i % 2 == 0 ? -.13 : .15)); d = min(d, line(q, last, next)); last = next; }
      float wire = exp(-pow(d / .030, 2.)); d = min(line(q, vec2(-.42, .02), vec2(-.12, -.9)), line(q, vec2(.42, -.07), vec2(.12, -.9)));
      float hold = exp(-pow(d / .014, 2.));
      vec3 glow_ = mix(vec3(1., .25, .05), vec3(1., .80, .52), min(lamp * 1.2, 1.));
      vec3 c = vec3(.012, .018, .028) * (skyUp * 18.) * (1. - e) + air(reflect(-to, n)) * (.05 + .6 * pow(1. - e, 4.));
      c += glow_ * lamp * (1.7 * e * e + .85 + wire * 26.);
      c += vec3(1., .16, .02) * wire * warmth * 1.6;
      gl_FragColor = vec4(c, clamp(.42 + .58 * lamp + .5 * pow(1. - e, 3.) + wire * .5 + hold * .4, 0., 1.)); }`,
  }));
  glass.renderOrder = 3;
  parts.push(glass);

  // A cable to every house, thin as a hair
  const [position, along, own] = [[], [], []];
  const random = randomOf(3);
  houses.forEach(({ x, y, z, size }) => {
    const a = Math.atan2(z - mast.z, x - mast.x);
    const from = [mast.x + Math.cos(a) * R * 1.44, top + R * 0.34, mast.z + Math.sin(a) * R * 1.44];
    const to = [x, y + size[1] + 1.4, z];
    const far = Math.hypot(x - mast.x, z - mast.z);
    const sag = far * (0.055 + random() * 0.05);
    let last;
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      const next = [mix(from[0], to[0], t), mix(from[1], to[1], t) - Math.sin(t * Math.PI) * sag * (0.7 + 0.3 * t), mix(from[2], to[2], t)];
      if (last) {
        position.push(...last, ...next);
        along.push((i - 1) / 18, t);
        own.push(random(), far, random(), far);
      }
      last = next;
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("along", new THREE.Float32BufferAttribute(along, 1));
  g.setAttribute("own", new THREE.Float32BufferAttribute(own, 2));
  const cables = new THREE.LineSegments(g, paint({
    transparent: true,
    depthWrite: false,
    uniforms: { cable: world.cable ??= { value: 1 }, current: world.current ??= { value: 0 } },
    head: "attribute float along; attribute vec2 own; uniform float cable, current; varying vec3 hue; varying float thin;",
    vertex: `void main(){ at = position; float d = distance(at, lampAt); vec3 v = lampAt - at;
      hue = skyUp * .16 + LAMP * lamp * 620. / (900. + d * d * 1.1) + sunIs * .03;
      float t = along; hue += LAMP * lamp * current * .8 * exp(-pow((fract(t * 1.6 - time * .22 + own.x) - .5) * 14., 2.));
      thin = cable * mix(.55, .20, smoothstep(10., 420., d)) * smoothstep(30., 330., distance(at, cameraPosition)) * (1. - .55 * starry); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragment: "void main(){ gl_FragColor = vec4(hue, thin); }",
  }));
  cables.renderOrder = 2;
  parts.push(cables);
  for (const part of parts) part.frustumCulled = false;
  return parts;
}

/** Water that falls from the lake into the end of the gorge: threads that stretch while they fall. */
function makeFall() {
  const { waterfall } = PLACES;
  const g = new THREE.PlaneGeometry(1, 1, 8, 40);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [s, t] = [p.getX(i), 0.5 - p.getY(i)];
    const y = mix(waterfall.y + 1, waterfall.foot + 2, t);
    p.setXYZ(i, waterfall.x + s * mix(11, 30, t ** 0.7) + Math.sin(t * 9) * 1.8, y, waterfall.z + 6 + 16 * Math.sqrt(t) - Math.abs(s) * 6);
  }
  const fall = new THREE.Mesh(g, paint({
    transparent: true,
    depthWrite: false,
    head: "varying vec2 uv_;",
    vertex: "void main(){ uv_ = uv; at = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
    fragment: `void main(){ float t = 1. - uv_.y; vec2 q = vec2(uv_.x * .55, sqrt(t + .02) * .8 - time * .16);
      float f = texture2D(noise, q).r * .5 + texture2D(noise, q * vec2(3.1, 1.7) + .4).g * .5; float edge = smoothstep(0., .22, uv_.x) * smoothstep(1., .78, uv_.x);
      float a = edge * smoothstep(.28, .62, f + .16 - t * .06) * mix(.95, .55, t);
      a *= smoothstep(0., .035, t + (f - .5) * .05); vec3 c = vec3(.75, .82, .90) * (lit(at, normalize(vec3(0., .35, 1.)), .75) * .8 + skyUp * .5 * (1. + starry * 1.6)) * (.55 + .8 * f);
      gl_FragColor = vec4(c, a); }`,
  }));
  fall.frustumCulled = false;
  return fall;
}

/** The sea, the river in the gorge and the lake. The mirror comes from outside. */
export function makeWater(mirror) {
  const g = new THREE.BufferGeometry();
  const position = [];
  const index = [];
  const [nx, nz] = [90, 120];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) position.push(-1700 + (3600 * i) / nx, 0, 1200 - (1240 * j) / nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const a = j * (nx + 1) + i;
    index.push(a, a + 1, a + nx + 1, a + nx + 1, a + 1, a + nx + 2);
  }
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setIndex(index);
  const uniforms = { mirror: { value: mirror }, screen: { value: new THREE.Vector2(1, 1) }, calm: { value: 1 }, rings: { value: Array.from({ length: 4 }, () => new THREE.Vector4()) } };
  const sea = new THREE.Mesh(g, paint({
    uniforms,
    head: "uniform sampler2D mirror; uniform vec2 screen; uniform float calm; uniform vec4 rings[4];",
    vertex: "void main(){ at = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
    fragment: `
    void main(){
      vec3 to = cameraPosition - at; float far = length(to); to /= far; vec2 p = at.xz;
      float fine = 1. / (1. + far * .004);
      // Breath of wind: smooth and ruffled patches
      float breeze = smoothstep(.34, .70, texture2D(noise, p * .0021 + time * .0009).r * .65 + texture2D(noise, p * .0067 - time * .0014).g * .35);
      vec2 g = (texture2D(noise, p * vec2(.011, .019) + time * vec2(.0021, .0040)).rg - .5) * .50
             + (texture2D(noise, p * vec2(.043, .067) - time * vec2(.0050, .0085)).gb - .5) * .42 * mix(.45, 1., breeze)
             + (texture2D(noise, p * vec2(.17, .23) + time * vec2(.017, .012)).br - .5) * .44 * fine * mix(.4, 1., breeze);
      g *= .20 / calm;
      for (int i = 0; i < 4; i++) { vec2 v = p - rings[i].xy; float r = length(v), k = r - rings[i].z; if (rings[i].w > 0.) g += v / max(r, .1) * sin(k * 1.4) * exp(-k * k * .06) * rings[i].w * .12; }
      vec3 n = normalize(vec3(-g.x, 1., -g.y));
      // Never pass a negative base into the Fresnel power, even after rounding.
      float graze = clamp(dot(n, to), 0., 1.); float f = .035 + .965 * pow(1. - graze, 5.); f = mix(f, 1., .30);
      // A ruffled mirror draws lights out into long streaks towards the eye.
      vec2 uv = gl_FragCoord.xy / screen; vec2 off = vec2(g.x * .30, -abs(g.y) * .20 - g.y * .28);
      float long_ = mix(.010, .034, breeze) / calm; vec3 r = vec3(0.); float sum = 0.; float j = hash(gl_FragCoord.xy + fract(time) * 17.);
      for (int i = 0; i < 9; i++) { float k = (float(i) + j) / 9. * 2. - 1.; float w = 1. - k * k * .8; vec2 q = uv + off + vec2(k * .0012, k * long_); r += texture2D(mirror, clamp(q, .002, .998)).rgb * w; sum += w; }
      r /= sum;
      vec3 deep = mix(vec3(.10, .42, .55), vec3(.05, .20, .36), smoothstep(0., -9., texture2D(heights, onMap(at)).r)) * (skyUp * .30 + sunIs * .022 * max(sunTo.y, 0.) * 2.);
      vec3 c = deep * (1. - f) + r * f;
      if (sunIs.x > .001) { vec3 h = normalize(to + sunTo); c += sunIs * sunny(at) * pow(max(dot(normalize(vec3(n.x * .8, n.y, n.z * .55)), h), 0.), 420.) * 5.; }
      vec3 v = lampAt - at; vec3 h = normalize(to + normalize(v)); c += LAMP * lamp * pow(max(dot(normalize(vec3(n.x, n.y, n.z * .5)), h), 0.), 260.) * .22;
      c += poolOn(at, 1.) * vec3(.05, .055, .05);
      c += nearOn(at, n) * .02;
      // A lantern close to the water draws its own road of light on it
      if (far < 90.) { vec2 g2 = (texture2D(noise, p * vec2(.31, .37) + time * vec2(.03, .021)).rg - .5) * .16 + (texture2D(noise, p * vec2(.93, .81) - time * vec2(.05, .038)).gb - .5) * .11; vec3 m = normalize(vec3(-g.x - g2.x, 1., -g.y - g2.y)); for (int i = 0; i < ${NEAR}; i++) if (nearAt[i].w > 0.) { vec3 w = nearAt[i].xyz - at; float d = length(w); c += FLAME * nearAt[i].w * pow(max(dot(m, normalize(to + w / d)), 0.), 340.) * 1.1 / (1. + d * .25); } }
      // Foam along the shore
      float ground = texture2D(heights, onMap(at)).r; float shore = smoothstep(-1.3, -.05, ground); float lace = texture2D(noise, p * .06 + time * .004).r * .6 + texture2D(noise, p * .21 - time * .008).g * .4;
      float foam = shore * smoothstep(.50, .72, lace + .12 * sin(ground * 6. + time * .9)); c = mix(c, vec3(.62, .68, .72) * (skyUp * 1.0 + lampOn(at, vec3(0., 1., 0.)) * .7 + sunIs * .3 * sunny(at) + poolOn(at, 0.)), foam * .55);
      gl_FragColor = vec4(c, 1.); }`,
  }));
  sea.frustumCulled = false;

  // River and lake have no mirror of their own: they carry the sky.
  const flat = [];
  const add = (x, y, z, w, d) => flat.push(x - w, y, z - d, x - w, y, z + d, x + w, y, z - d, x + w, y, z - d, x - w, y, z + d, x + w, y, z + d);
  const { lake } = PLACES;
  add(lake.x, lake.y - 1.2, lake.z - 6, 128, 104);
  const bank = (z, s) => [gorgeAt(z) + s * 26, Math.max(-3, -z * 0.052 - 2.5) + 2.2, z];
  for (let z = -40; z > -1200; z -= 20) flat.push(...bank(z - 20, -1), ...bank(z, -1), ...bank(z - 20, 1), ...bank(z - 20, 1), ...bank(z, -1), ...bank(z, 1));
  const still = new THREE.BufferGeometry();
  still.setAttribute("position", new THREE.Float32BufferAttribute(flat, 3));
  const inland = new THREE.Mesh(still, paint({
    vertex: "void main(){ at = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
    fragment: `void main(){ vec3 to = normalize(cameraPosition - at); vec2 g = (texture2D(noise, at.xz * .05 + time * vec2(.004, .02)).rg - .5) * .16; vec3 n = normalize(vec3(g.x, 1., g.y));
      float f = .04 + .96 * pow(1. - max(dot(n, to), 0.), 4.); vec3 r = reflect(-to, n); r.y = abs(r.y); float open = texture2D(shades, onMap(at)).r;
      gl_FragColor = vec4((air(r) * f + vec3(.05, .16, .19) * skyUp) * open + sunIs * pow(max(dot(r, sunTo), 0.), 200.) * sunny(at), 1.); }`,
  }));
  inland.frustumCulled = false;
  return { sea, inland, uniforms };
}
