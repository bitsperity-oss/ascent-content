// Black stone, white air and a glow in the joints. Your tower, block by block, and everybody else's.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const HIGH = 1.5; // one block, joint included
export const WIDE = 4;
export const SHOWN = 72; // blocks of the own tower that exist at a time
const SIGNS = "0123456789abcdef.,";
const LINE = 80; // signs a block can carry: 64 of its hash and 16 for its number

export const air = {
  fogColor: { value: new THREE.Color(0xdcd8d1).convertLinearToSRGB() },
  thick: { value: 0.012 }, // of the air
  sea: { value: -12 }, // below this height everything drowns in white
  time: { value: 0 },
  sun: { value: new THREE.Vector3(-0.55, 0.62, 0.56).normalize() },
};

export async function letters() {
  await document.fonts.load("700 100px Martian");
  const canvas = document.createElement("canvas");
  const [w, h] = [128, 192];
  canvas.width = w * 8;
  canvas.height = h * 4;
  const pen = canvas.getContext("2d");
  pen.fillStyle = "#000";
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.fillStyle = "#fff";
  pen.font = "700 150px Martian";
  pen.textAlign = "center";
  pen.textBaseline = "alphabetic";
  [...SIGNS].forEach((sign, i) => pen.fillText(sign, ((i % 8) + 0.5) * w, (Math.floor(i / 8) + 0.79) * h, w * 0.96));
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.NoColorSpace;
  map.anisotropy = 8;
  map.flipY = false;
  return map;
}

const AIR = `
uniform vec3 fogColor, sun; uniform float thick, sea, time;
float rand(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(rand(i), rand(i + vec2(1, 0)), f.x), mix(rand(i + vec2(0, 1)), rand(i + 1.), f.x), f.y); }
vec3 sky(vec3 d) {
  vec3 c = mix(fogColor, vec3(.45,.594,.71), smoothstep(.02, .62, d.y));
  float to = max(dot(d, normalize(vec3(-.32, .16, -.93))), 0.);
  return c + vec3(.148,.082,.026) * pow(to, 6.);
}
// On a high pass the towers stand in a bank of clouds. Sample the
// layer in world space so the shadows stay with the folds as we turn.
vec3 cloudSea(vec3 ray) {
  vec2 p = (cameraPosition.xz + ray.xz * max(.1, cameraPosition.y - sea) / max(.06, -ray.y)) * .036;
  p += vec2(.021, -.009) * time;
  float ridges = noise(p) * .54 + noise(p * 2.4) * .29 + noise(p * 5.2) * .13 + noise(p * 13.1) * .04;
  float shade = noise(p + vec2(.13, .26)) - noise(p);
  vec3 silver = mix(vec3(.58,.657,.737), vec3(.989,.937,.812), smoothstep(.24, .81, ridges + .31 * shade));
  return mix(sky(ray), silver, .85 * smoothstep(.028,.25,-ray.y));
}
vec3 veil(vec3 c, vec3 p, vec3 eye) {
  vec3 d = p - eye; float far = max(length(d), .001); d /= far;
  float f = 1. - exp(-far * thick);
  float waves = noise(p.xz * .06 + time * .03) * 3. + noise(p.xz * .19 - time * .05) * 1.4;
  float low = 1. - smoothstep(sea - 7. + waves, sea + 5. + waves, p.y);
  vec3 mist = mix(sky(d), fogColor, .48);
  if (low > 0.) mist = mix(mist, cloudSea(d), low);
  return mix(c, mist, clamp(max(f, low), 0., 1.));
}
`;
const STONE = `
vec3 stone(vec3 n, vec3 v, vec3 p, float seed) {
  float grain = noise(p.xy * 7. + seed) * .5 + noise(p.zy * 9. + seed * 2.) * .5, fine = rand(floor(p.xy * 90. + p.zz * 70.));
  vec3 c = vec3(.040,.038,.040) + grain * .020 + fine * .008;
  float to = max(dot(n, sun), 0.), up = n.y * .5 + .5;
  c *= .55 + 2.6 * to + .9 * up;
  float shine = pow(1. - clamp(dot(n, v), 0., 1.), 4.);
  c += sky(reflect(-v, n)) * (.028 + .42 * shine) * (.55 + .45 * up);
  c += vec3(1.,.97,.92) * pow(max(dot(normalize(sun + v), n), 0.), 60.) * .22;
  return c;
}
const vec3 EMBER = vec3(1.02,.33,.03);
`;

const box = () => new RoundedBoxGeometry(WIDE, HIGH - 0.09, WIDE, 3, 0.07);

function instanced(geometry, count, sizes) {
  const made = new THREE.InstancedBufferGeometry();
  made.index = geometry.index;
  made.attributes.position = geometry.attributes.position;
  made.attributes.normal = geometry.attributes.normal;
  for (const [name, size] of Object.entries(sizes)) {
    const attribute = new THREE.InstancedBufferAttribute(new Float32Array(count * size), size);
    attribute.setUsage(THREE.DynamicDrawUsage);
    made.setAttribute(name, attribute);
  }
  made.instanceCount = count;
  return made;
}

const TURN = `mat3 turn(vec2 a) { float c = cos(a.x), s = sin(a.x), k = cos(a.y), t = sin(a.y); return mat3(c, 0., -s, 0., 1., 0., s, 0., c) * mat3(k, t, 0., -t, k, 0., 0., 0., 1.); }`;

/** The own tower. `rows` holds what is written on each block. */
export function ownTower(glyphs) {
  const rows = new Uint8Array(LINE * SHOWN).fill(255);
  const text = new THREE.DataTexture(rows, LINE, SHOWN, THREE.RedFormat, THREE.UnsignedByteType);
  text.needsUpdate = true;
  const geometry = instanced(box(), SHOWN, { place: 4, pose: 4 });
  const material = new THREE.ShaderMaterial({
    uniforms: { ...air, glyphs: { value: glyphs }, text: { value: text }, hole: { value: -1 }, open: { value: 0 }, hot: { value: 0 } },
    vertexShader: `attribute vec4 place, pose; varying vec3 at, on, n, own; varying vec4 state; ${TURN}
void main() { mat3 m = turn(pose.xy); on = position; own = normal; n = m * normal; at = m * position + place.xyz; state = vec4(place.w, pose.z, pose.w, 0.); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
    fragmentShader: `${AIR}${STONE}
varying vec3 at, on, n, own; varying vec4 state; uniform sampler2D glyphs, text; uniform float hole, open, hot;
float sign_(float which, vec2 p) { if (which > 60. || p.x < 0. || p.x > 1. || p.y < 0. || p.y > 1.) return 0.;
  vec2 cell = vec2(mod(which, 8.), floor(which / 8.)); vec2 rim = smoothstep(vec2(.0), vec2(.05), p) * (1. - smoothstep(vec2(.95), vec2(1.), p)); return rim.x * rim.y * textureGrad(glyphs, (cell + clamp(p, .04, .96)) / vec2(8., 4.), dFdx(on.xy + on.zy) * vec2(.55, -.25), dFdy(on.xy + on.zy) * vec2(.55, -.25)).r; }
float at_(float column, float row) { return floor(texelFetch(text, ivec2(int(column), int(floor(row + .5))), 0).r * 255. + .5); }
void main() {
  vec3 v = normalize(cameraPosition - at), m = normalize(n); float row = floor(state.x + .5), heat = state.y, spin = state.z;
  vec3 c = stone(m, v, on + row * 3.7, row);
  float edge = (${HIGH.toFixed(2)} - .09) * .5 - abs(on.y);
  c *= own.y > .7 ? 1.5 : .55 + .45 * smoothstep(0., .22, edge);
  float isZero = 0., ink = 0.;
  if (own.z > .7) {
    // The beginning of the hash, one short line beside the padlock.
    vec2 p = vec2((on.x + .02) / 1.80 * 10., (.17 - on.y) / .34);
    if (p.x > 0. && p.x < 10. && p.y > 0. && p.y < 1.) {
      float column = floor(p.x), which = at_(column, row);
      if (spin > rand(vec2(column, row))) which = floor(rand(vec2(column + floor(time * 24.), row)) * 16.);
      ink = sign_(which, (fract(p) - vec2(.06, .02)) / vec2(.88, .96));
      isZero = 1.; for (float i = 0.; i <= column; i++) { if (at_(i, row) > .5) { isZero = 0.; break; } }
    }
  } else if (own.x > .7 && abs(hole - row) > .5) {
    vec2 p = vec2((1.68 - on.z) / 3.36 * 7., (.38 - on.y) / .76); float which = p.x > 0. && p.x < 7. ? at_(64. + floor(p.x), row) : 255.;
    if (p.y > 0. && p.y < 1.) ink = sign_(which, (vec2(fract(p.x), p.y) - vec2(.05, 0.)) / vec2(.9, 1.)) * .6;
  }
  vec3 cut = mix(vec3(.36,.35,.34), EMBER * mix(.55, 1.25, isZero) + vec3(.18,.13,.04) * isZero, min(1., heat)) * (1. + .5 * max(0., heat - 1.));
  c = mix(c, cut, ink * mix(.62, .96, min(1., heat)));
  // The joint glows and lights the edges of the stone.
  // On top it is the rim that glows, and the middle stays stone, so that somebody can stand there.
  float rim = own.y > .7 ? 1.94 - max(abs(on.x), abs(on.z)) : edge;
  c += EMBER * heat * (exp(-rim * 15.) * .95 + exp(-rim * 4.) * .16) * (.88 + .12 * sin(time * 1.7 + row));
  if (abs(hole - row) < .5 && own.x > .7) {
    vec2 q = abs(vec2(on.z, on.y)) - vec2(.80, .36); float inside = 1. - smoothstep(-.02, .02, max(q.x, q.y)), near_ = exp(-max(max(q.x, q.y), 0.) * 5.);
    float glow = mix(1., .0, open);
    c += EMBER * near_ * hot * .5; c = mix(c, mix(vec3(.012), EMBER * .8, glow), inside);
  }
  c += EMBER * hot * step(abs(hole - row), .5) * (.10 + .22 * noise(on.xy * 3. + time * 2.)) * smoothstep(-1., 1.2, noise(on.zy * 2. - time));
  gl_FragColor = vec4(veil(c, at, cameraPosition) + (rand(gl_FragCoord.xy + fract(time)) - .5) * .012, 1.);
}`,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  const codes = new Map([...SIGNS].map((sign, i) => [sign, i]));
  return {
    mesh,
    material,
    place: geometry.attributes.place,
    pose: geometry.attributes.pose,
    write(row, hash, height = "") {
      for (let i = 0; i < 64; i++) rows[row * LINE + i] = codes.get(hash[i]) ?? 255;
      for (let i = 0; i < 16; i++) rows[row * LINE + 64 + i] = codes.get(height[i]) ?? 255;
      text.needsUpdate = true;
    },
  };
}

/** Everybody else: towers that are all the same. Joints are drawn, and the newest block falls. */
export function otherTowers(count, spread) {
  const spots = [];
  // Sunflower order, so that no direction is empty and nobody stands in the way.
  for (let i = 0; spots.length < count; i++) {
    const a = i * 2.399963;
    const r = 15 + Math.sqrt(i) * spread;
    const x = Math.cos(a) * r + Math.sin(i * 12.9) * spread * 0.22;
    const z = Math.sin(a) * r + Math.sin(i * 78.2) * spread * 0.22;
    // Leave the flight path free at all altitudes. Lowering a neighbour
    // by a few storeys just brought it back into view during the dive.
    const bearing = Math.atan2(x, z);
    if (r < 84 && bearing > -0.23 && bearing < 1.91) continue;
    spots.push([x, z, Math.sin(i * 5.1) * 0.9, r]);
  }
  const shared = { ...air, top: { value: 0 }, fall: { value: 9 }, pulse: { value: 0 }, answer: { value: 0 } };
  const make = (geometry, isNew) => {
    const made = instanced(geometry, count, { spot: 4 });
    spots.forEach((spot, i) => made.attributes.spot.setXYZW(i, ...spot));
    const mesh = new THREE.Mesh(made, new THREE.ShaderMaterial({
      uniforms: shared,
      vertexShader: `attribute vec4 spot; varying vec3 at, n; varying float drop, off; uniform float top, fall; ${TURN}
void main() { mat3 m = turn(vec2(spot.z, 0.)); n = m * normal; vec3 p = position; off = spot.w;
  // The news needs a moment to reach the far ones.
  float t = fall - spot.w * .0042; drop = t;
  ${isNew ? `float h = t < 0. ? 60. : 26. * max(0., 1. - t / .62) * (1. - t / .62) * 1.; h += t > .62 ? .16 * exp(-(t - .62) * 9.) * abs(sin((t - .62) * 22.)) : 0.; p.y += top + h - ${HIGH.toFixed(2)} * .5;` : `p.y = p.y > 0. ? top - ${HIGH.toFixed(2)} - .045 : -45.;`}
  at = m * p + vec3(spot.x, 0., spot.y); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,
      fragmentShader: `${AIR}${STONE}
varying vec3 at, n; varying float drop, off; uniform float top, pulse, answer;
void main() {
  if (${isNew ? "drop < 0." : "false"}) discard;
  vec3 v = normalize(cameraPosition - at), m = normalize(n); float far = distance(cameraPosition, at);
  vec3 c = stone(m, v, at, off);
  float down = top - at.y, y = fract(down / ${HIGH.toFixed(2)}) * ${HIGH.toFixed(2)}, edge = min(y, ${HIGH.toFixed(2)} - y);
  float width = max(fwidth(at.y) * .8, .001), side = step(abs(m.y), .5);
  // Light lies on the tops, and the newest one arrives hot.
  c += (1. - side) * (vec3(.10,.098,.094) + .05 * noise(at.xz * 2.));
  ${isNew ? "c += EMBER * smoothstep(.55, .66, drop) * exp(-max(0., drop - .62) * 1.5) * (1. - side) * 1.1;" : ""}
  // A thud runs down the joints.
  float beat = exp(-abs(down - max(drop - .62, 0.) * 46.) * .10) * step(.62, drop) * exp(-max(drop - .62, 0.) * .9);
  float heat = .62 + beat * 1.6 + answer * exp(-abs(off - (answer < 1. ? answer : 1.) * 400.) * .01);
  float near_ = 1. - smoothstep(40., 260., far);
  c *= mix(1., .6 + .4 * smoothstep(0., .25, edge), side);
  c = mix(c, EMBER, side * min(1., heat * ((1. - smoothstep(.045 - width * .5, .045 + width, edge)) * mix(.42, 1., near_))));
  c += EMBER * side * heat * exp(-edge * 7.) * .26;
  gl_FragColor = vec4(veil(c, at, cameraPosition) + (rand(gl_FragCoord.xy + fract(time)) - .5) * .012, 1.);
}`,
    }));
    mesh.frustumCulled = false;
    return mesh;
  };
  const shaft = new THREE.BoxGeometry(WIDE, 1, WIDE);
  const group = new THREE.Group();
  group.add(make(shaft, false), make(box(), true));
  return { group, shared, spots };
}

/** A payment: a bar of glowing metal that fits into its block. On the one that counts stands its amount, and the first digit can roll. */
export function bar(glyphs) {
  const uniforms = { ...air, glyphs: { value: glyphs }, heat: { value: 1 }, roll: { value: 0 }, slide: { value: 0 }, isPlain: { value: glyphs ? 0 : 1 }, mark: { value: 17 }, ghost: { value: 0 } };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `varying vec3 at, n, on, own; void main() { on = position; own = normal; vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }`,
    fragmentShader: `${AIR}${STONE}
varying vec3 at, n, on, own; uniform sampler2D glyphs; uniform float heat, roll, slide, isPlain, mark, ghost;
void main() {
  // A payment that is said to have never happened has holes.
  if (ghost > 0. && rand(floor(on.xy * 26.) + floor(on.z * 26.)) < ghost) discard;
  vec3 v = normalize(cameraPosition - at), m = normalize(n); float to = max(dot(m, sun), 0.);
  float ripple = noise(on.xy * vec2(1.6, 4.) + time * .35) * .5 + noise(on.xz * 3. - time * .5) * .5;
  vec3 c = EMBER * (.80 + .35 * ripple + .25 * to) + vec3(.10,.22,.04) * (.35 + .65 * to);
  c += vec3(1.,.72,.38) * pow(1. - clamp(dot(m, v), 0., 1.), 2.4) * .45 + vec3(1.) * pow(max(dot(normalize(sun + v), m), 0.), 40.) * .5;
  c = mix(stone(m, v, on, 3.) + EMBER * .16, c, heat);
  if (own.z > .7 && isPlain < .5) {
    float text[6] = float[6](1., 0., mark, 0., 0., 0.);
    vec2 p = vec2((on.x - slide + 1.02) / 2.04 * 6., (.27 - on.y) / .54);
    if (p.x > 0. && p.x < 6. && p.y > 0. && p.y < 1.) {
      float which = text[int(p.x)], y = p.y;
      if (p.x < 1.) { y += roll; which = y > 1. ? 0. : 1.; y = fract(y); }
      vec2 cell = vec2(mod(which, 8.), floor(which / 8.)); float ink = textureLod(glyphs, (cell + vec2(clamp((fract(p.x) - .04) / .92, .02, .98), clamp(y, .02, .98))) / vec2(8., 4.), 1.).r;
      c = mix(c, vec3(.16,.035,.01), ink * .92); }
  }
  gl_FragColor = vec4(veil(c, at, cameraPosition), 1.);
}`,
  });
  return Object.assign(new THREE.Mesh(new RoundedBoxGeometry(3.4, 0.68, 1.56, 3, 0.05), material), { set: uniforms });
}

/** Air all around. */
export function dome(camera) {
  // Always cover the full viewport, including the offset phone lens.
  // Interpolate rays in world space. Only the eye turns the sky.
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { ...air, lens: { value: camera.projectionMatrixInverse } },
    depthWrite: false,
    depthTest: false,
    vertexShader: `uniform mat4 lens; varying vec3 d;
    void main() {
      gl_Position = vec4(position.xy, 0., 1.);
      d = (lens * gl_Position).xyz * mat3(viewMatrix);
    }`,
    fragmentShader: `${AIR} varying vec3 d; void main() { vec3 e = normalize(d); vec3 c = cloudSea(e);
  c = mix(c, vec3(1.,.985,.95), smoothstep(.9975, .9982, dot(e, normalize(vec3(-.32, .16, -.93)))) * .85);
  c += vec3(.10,.085,.06) * pow(max(dot(e, normalize(vec3(-.32, .16, -.93))), 0.), 30.);
  gl_FragColor = vec4(c + (rand(gl_FragCoord.xy + fract(time)) - .5) * .012, 1.); }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;
  return mesh;
}

/** Sparks of the forge and crumbs of the stone. */
export function crumbs(count = 260) {
  const geometry = new THREE.BufferGeometry();
  const place = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
  const kind = new THREE.BufferAttribute(new Float32Array(count * 2), 2);
  geometry.setAttribute("position", place);
  geometry.setAttribute("kind", kind);
  const size = { value: 1 };
  const points = new THREE.Points(geometry, new THREE.ShaderMaterial({
    uniforms: { ...air, size },
    transparent: true,
    depthWrite: false,
    vertexShader: `attribute vec2 kind; varying vec2 k; varying vec3 at; uniform float size; void main() { k = kind; at = position; vec4 p = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; if (kind.x <= 0. || p.z >= -.3) { gl_Position = vec4(0.,0.,2.,1.); gl_PointSize = 1.; return; } gl_PointSize = min(192., size * mix(.035, .042, kind.y) / -p.z); }`,
    fragmentShader: `${AIR}${STONE} varying vec2 k; varying vec3 at; void main() { vec2 p = gl_PointCoord * 2. - 1.; float r = max(abs(p.x), abs(p.y)); if (k.y > .5 ? length(p) > 1. : r > .8) discard;
  gl_FragColor = vec4(veil(k.y > .5 ? mix(EMBER, vec3(1.1,.85,.45), k.x) : vec3(.07), at, cameraPosition), min(1., k.x * 2.5)); }`,
  }));
  points.frustumCulled = false;
  const all = Array.from({ length: count }, () => ({ life: 0, at: [0, 0, 0], go: [0, 0, 0], spark: 1, fade: 1 }));
  let next = 0;
  return {
    points,
    size,
    throw(at, go, spark, seconds) {
      Object.assign(all[next++ % count], { life: 1, at: [...at], go: [...go], spark, fade: 1 / seconds });
    },
    move(dt) {
      all.forEach((one, i) => {
        if (one.life > 0) {
          one.life -= dt * one.fade;
          one.go[1] -= dt * 9;
          for (let k = 0; k < 3; k++) one.at[k] += one.go[k] * dt;
        }
        place.setXYZ(i, ...one.at);
        kind.setXY(i, Math.max(0, one.life), one.spark);
      });
      place.needsUpdate = kind.needsUpdate = true;
    },
  };
}
