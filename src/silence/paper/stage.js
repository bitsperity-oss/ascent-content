// Paper in light. Every sheet is a real sheet at a real depth, and one lamp beside the camera throws the shadows:
// the scene is drawn once from the lamp to know what stands in its way, and the further a sheet hangs in front of another, the softer its shadow.
import * as THREE from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

export { THREE };
export const canvas = document.querySelector("#paper");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.autoClear = false;
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(22, 1, 1, 400);

/** Fibres pressed into a sheet: mottling in red, height in green. It repeats without a seam. */
function fibres(size = 512) {
  const flat = document.createElement("canvas");
  flat.width = flat.height = size;
  const pen = flat.getContext("2d");
  let seed = 5;
  const luck = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  pen.fillStyle = "rgb(128,128,0)";
  pen.fillRect(0, 0, size, size);
  const both = (draw) => {
    for (const x of [0, -size, size]) for (const y of [0, -size, size]) {
      pen.save();
      pen.translate(x, y);
      draw();
      pen.restore();
    }
  };
  for (let i = 0; i < 130; i++) {
    const [x, y, r, up] = [luck() * size, luck() * size, 20 + luck() * 60, luck() > 0.5 ? 255 : 0];
    both(() => {
      const cloud = pen.createRadialGradient(x, y, 0, x, y, r);
      cloud.addColorStop(0, `rgba(${up},128,0,.10)`);
      cloud.addColorStop(1, `rgba(${up},128,0,0)`);
      pen.fillStyle = cloud;
      pen.fillRect(x - r, y - r, r * 2, r * 2);
    });
  }
  pen.lineCap = "round";
  for (let i = 0; i < 2600; i++) {
    const [x, y, a, long, bend] = [luck() * size, luck() * size, luck() * 6.3, 6 + luck() * 26, (luck() - 0.5) * 14];
    const up = luck() > 0.45 ? 255 : 0;
    pen.strokeStyle = `rgba(${up},${up},0,${0.05 + luck() * 0.13})`;
    pen.lineWidth = 0.6 + luck() * 1.1;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const draw = () => {
      pen.beginPath();
      pen.moveTo(x, y);
      pen.quadraticCurveTo(x + c * long * 0.5 - s * bend, y + s * long * 0.5 + c * bend, x + c * long, y + s * long);
      pen.stroke();
    };
    if (x < 34 || y < 34 || x > size - 34 || y > size - 34) both(draw);
    else draw();
  }
  const { data } = pen.getImageData(0, 0, size, size);
  for (let i = 0; i < data.length; i += 4) {
    const grain = (luck() - 0.5) * 34;
    data[i] += grain * 0.5;
    data[i + 1] += grain;
  }
  const texture = new THREE.DataTexture(new Uint8Array(data.buffer), size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

const shadow = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, format: THREE.RedFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false });
export const RINGS = 7;
/** What every sheet knows. */
export const world = {
  time: { value: 0 },
  beat: { value: 0 },
  fibre: { value: fibres() },
  shadowMap: { value: shadow.texture },
  shadowAt: { value: new THREE.Matrix4() },
  shadowUnit: { value: new THREE.Vector2(1, 1) },
  lamp: { value: new THREE.Vector3(0, 0, 30) },
  key: { value: new THREE.Color(1, 1, 1) },
  fill: { value: new THREE.Color(0.4, 0.3, 0.5) },
  skyKey: { value: new THREE.Color(1, 1, 1) },
  /** The rings of her voice, pressed into the paper: middle x and y, how wide, how strong. */
  rings: { value: Array.from({ length: RINGS }, () => new THREE.Vector4(0, 0, 0, 0)) },
  ringWide: { value: 0.13 },
  heart: { value: new THREE.Vector4(0, 0, 0, 1) }, // where the sky opens, how bright it is behind it
};

const COMMON = `
uniform float time, ringWide, beat;
uniform vec4 rings[${RINGS}];
uniform vec4 heart;
float ringOf(vec2 p, out vec2 slope){
  float sum = 0.; slope = vec2(0.);
  for (int i = 0; i < ${RINGS}; i++) {
    if (rings[i].w < .002) continue;
    vec2 v = p - rings[i].xy; float d = length(v) + 1e-4;
    float w = ringWide * (1. + rings[i].z * .06);
    float x = (d - rings[i].z) / w;
    float e = exp(-x * x) * rings[i].w;
    sum += e; slope += v / d * (-2. * x * e);
  }
  return sum;
}`;

const FRAGMENT = `
precision highp float;
uniform sampler2D fibre, shadowMap;
uniform mat4 shadowAt;
uniform vec2 shadowUnit;
uniform vec3 lamp, key, fill, skyKey;
varying vec3 P, N, A;
varying vec4 E; // x: shines by itself, y: number of the sheet, z: how much light falls through, w: free
varying vec2 L; // the place on a small thing
${COMMON}
#ifdef DEPTH
void main(){
  #ifdef CUT
  CUT
  #endif
  gl_FragColor = vec4(P.z, 0., 0., 1.);
}
#else
float dither(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
// Looks around a point in a spiral. Each look is turned on by the golden angle: a multiplication and no sine.
const mat2 GOLDEN = mat2(-.737369, .675490, -.675490, -.737369);
float dark(vec2 at){ return texture2D(shadowMap, at).r; }
float litBy(vec3 p){
  vec4 q = shadowAt * vec4(p, 1.);
  vec2 at = q.xy / q.w * .5 + .5;
  vec2 unit = shadowUnit / (lamp.z - p.z);
  float turn = dither(gl_FragCoord.xy) * 6.2832;
  float over = 0., n = 0.;
  vec2 to = vec2(cos(turn), sin(turn));
  for (int i = 0; i < 7; i++) {
    float z = dark(at + to * sqrt((float(i) + .5) / 7.) * unit * .42);
    if (z > p.z + .045) { over += z; n += 1.; }
    to = GOLDEN * to;
  }
  if (n < .5) return 1.;
  float gap = over / n - p.z;
  float wide = clamp(gap * .085, .012, .8);
  // Deep inside a narrow shadow there is nothing left to look for.
  if (n > 6.5 && wide < .3) return 0.;
  float light = 0.;
  to = vec2(cos(turn + 1.), sin(turn + 1.));
  for (int i = 0; i < 10; i++) {
    light += step(dark(at + to * sqrt((float(i) + .5) / 10.) * unit * wide), p.z + .045);
    to = GOLDEN * to;
  }
  return light / 10.;
}
// The table under the stage throws light back from below. A sheet that stands in front keeps it away: that is the soft dark over every ridge.
float openTo(vec3 p){
  float turn = dither(gl_FragCoord.yx + 7.);
  float open = 0.;
  // A straight way stays straight for the lamp: where it begins and where it goes is worked out once.
  vec3 q0 = (shadowAt * vec4(p - vec3(0., .02, 0.), 1.)).xyw, up = (shadowAt * vec4(0., -.30, 1., 0.)).xyw, aside = shadowAt[0].xyw * .7;
  for (int i = 0; i < 7; i++) {
    float k = (float(i) + turn) / 7.;
    float high = .06 + k * k * 4.2;
    float side = fract(float(i) * .618 + turn) - .5;
    vec3 q = q0 + (up + aside * side) * high;
    open += step(dark(q.xy / q.z * .5 + .5), p.z + high + .03);
  }
  return open / 7.;
}
void main(){
  #ifdef CUT
  CUT
  #endif
  // The grain is as fine as the eye is close: two sizes of the same fibres, and the one that fits is shown.
  float zoom = log2(.0125 / max(length(fwidth(P.xy)) * .7, 1e-6));
  float size = .235 * exp2(floor(zoom)), part = smoothstep(.25, .75, fract(zoom));
  vec2 own = vec2(E.y * .377, E.y * .219), up = vec2(-.6, .8) * .0036;
  vec2 at1 = P.xy * size + own, at2 = at1 * 2. + .37;
  vec4 near = mix(texture2D(fibre, at1), texture2D(fibre, at2), part);
  float bump = near.g - mix(texture2D(fibre, at1 + up).g, texture2D(fibre, at2 + up).g, part);
  // No sheet lies quite flat.
  vec2 bow = vec2(sin(P.x * .31 + E.y * 2.1 + P.y * .23), cos(P.y * .37 + E.y * 1.3 - P.x * .17)) * .075;
  vec2 slope; float ring = ringOf(P.xy, slope);
  vec3 n = normalize(normalize(N) + vec3(bow - slope * 1.25, 0.));
  vec3 to = normalize(lamp - P);
  float face = dot(n, to);
  float light = litBy(P);
  float open = openTo(P);
  light *= .45 + .55 * open;
  vec3 paper = A * (1. + (near.r - .5) * .42);
  float warm = clamp(face * 1.12 - .06, 0., 1.4) * (1. + bump * 1.7);
  vec3 c = paper * ((E.z > .6 ? skyKey : key) * light * warm + fill * (.2 + .8 * open) * (.9 - .2 * n.y + bump * .8));
  // The sky behind her shines through the sheets that hang near it.
  float close = heart.z / (heart.z + length(P.xy - heart.xy));
  c += paper * vec3(1., .55, .42) * E.z * close * close * heart.w * (.8 + .5 * (near.r - .5));
  c += (paper * .55 + vec3(.30, .16, .12)) * ring * .62 * (key.r * .7 + .12);
  c = mix(c, A * (1. + (near.r - .5) * .22), E.x);
  #ifdef SHINE
  SHINE
  #endif
  gl_FragColor = vec4(c, 1.);
}
#endif`;

const plain = `
attribute vec3 tint; attribute vec4 extra;
void main(){
  vec4 at = modelMatrix * vec4(position, 1.);
  P = at.xyz; N = mat3(modelMatrix) * normal; A = tint; E = extra; L = uv;
  gl_Position = projectionMatrix * viewMatrix * at;
}`;
/** One kind of paper. `vertex` places it (it sets P, N, A, E, L), `cut` may discard, `shine` may add to c. */
export function paper({ vertex = plain, cut, shine, uniforms = {}, side = THREE.DoubleSide } = {}) {
  const make = (isDepth) => {
    const defines = {};
    if (isDepth) defines.DEPTH = "";
    const material = new THREE.ShaderMaterial({
      side,
      uniforms: { ...world, ...uniforms },
      vertexShader: `varying vec3 P, N, A; varying vec4 E; varying vec2 L;\n${COMMON}\n${vertex}`,
      fragmentShader: Object.keys(defines).map((name) => `#define ${name}\n`).join("") + FRAGMENT.replace("#ifdef CUT\n  CUT\n  #endif", cut ?? "").replace("#ifdef CUT\n  CUT\n  #endif", cut ?? "").replace("#ifdef SHINE\n  SHINE\n  #endif", shine ?? ""),
    });
    return material;
  };
  const material = make(false);
  material.userData.depth = make(true);
  return material;
}
export const plainPaper = paper();

/** Light that hangs in the air around a window or a lantern. at: Float32Array x y z size, is: r g b strength. */
export function createGlow(count) {
  const quad = new THREE.PlaneGeometry(2, 2);
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.index = quad.index;
  geometry.setAttribute("position", quad.attributes.position);
  const at = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4).setUsage(THREE.DynamicDrawUsage);
  const is = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute("at", at);
  geometry.setAttribute("is", is);
  geometry.instanceCount = count;
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: `attribute vec4 at, is; varying vec2 q; varying vec3 c;
void main(){ q = position.xy; c = is.rgb * is.a; vec3 p = at.xyz + vec3(position.xy * at.w, 0.); gl_Position = is.a < .003 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: `varying vec2 q; varying vec3 c; void main(){ float d = length(q); float g = max(0., 1. - d); g = g * g * (.35 + .65 * g) + .5 * exp(-d * d * 34.); gl_FragColor = vec4(c * g, 1.); }`,
  }));
  mesh.frustumCulled = false;
  mesh.userData.isLight = mesh.userData.isHigh = true;
  scene.add(mesh);
  return {
    mesh,
    set(i, x, y, z, size, r, g, b, strength) {
      at.array.set([x, y, z, size], i * 4);
      is.array.set([r, g, b, strength], i * 4);
      at.needsUpdate = is.needsUpdate = true;
    },
  };
}

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const raw = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.2, 0.5, 1.0);
bloom.needsSwap = false;
const last = new THREE.ShaderMaterial({
  depthTest: false, depthWrite: false,
  uniforms: { picture: { value: raw.texture }, time: world.time, dim: { value: 1 }, wide: { value: 1 } },
  vertexShader: "varying vec2 q; void main(){ q = uv; gl_Position = vec4(position.xy, 0., 1.); }",
  fragmentShader: `varying vec2 q; uniform sampler2D picture; uniform float time, dim, wide;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec3 c = texture2D(picture, q).rgb * dim;
  vec2 v = (q - .5) * vec2(min(wide, 1.25), min(1. / wide, 1.25));
  c *= 1. - .62 * smoothstep(.28, .95, length(v));
  // Only what is brighter than paper bends towards white.
  float most = max(c.r, max(c.g, c.b));
  if (most > .72) c *= (.72 + .28 * (1. - exp(-(most - .72) / .28 * .7))) / most * mix(1., 1.02, .5);
  c = mix(12.92 * c, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
  c += (hash(gl_FragCoord.xy + fract(time) * 71.) - .5) * .014;
  gl_FragColor = vec4(c, 1.);
}`,
});
export const dim = last.uniforms.dim;
/** How much the light spills. */
export const spill = (value) => (bloom.strength = value);

const lampCamera = new THREE.PerspectiveCamera();
lampCamera.matrixAutoUpdate = false;
const shown = [];
scene.add(lampCamera);

export function resize({ W, H, ratio }) {
  renderer.setPixelRatio(ratio);
  renderer.setSize(W, H, false);
  const [w, h] = [Math.round(W * ratio), Math.round(H * ratio)];
  raw.samples = ratio > 1.4 ? 2 : 4;
  raw.setSize(w, h);
  bloom.setSize(w / 3, h / 3);
  const most = Math.min(2048, Math.max(w, h) * 1.35);
  shadow.setSize(Math.round(W > H ? most : (most * W) / H), Math.round(W > H ? (most * H) / W : most));
  last.uniforms.wide.value = W / H;
  camera.aspect = W / H;
}

/** `reach`: how far the furthest sheet is, `room`: how far in front of that a sheet may still throw a shadow, `depth`: the depth in the middle of what is looked at, where lamp and camera see the same, `front`: the depth of the nearest sheet. */
export function draw({ depth = -5, near = 1, reach = 90, room = 100, front = 0 } = {}) {
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  const eye = camera.position;
  const far = eye.z - depth;
  // The lamp hangs up on the left, always as far from the camera as it needs for the same shadows.
  const [dx, dy] = [-0.2 * far, 0.27 * far];
  world.lamp.value.set(eye.x + dx, eye.y + dy, eye.z);
  const half = Math.tan((camera.fov * Math.PI) / 360);
  const [hw, hh] = [half * camera.aspect * 1.22, half * 1.22];
  const [x, y] = [-dx / far, -dy / far];
  const p = lampCamera.projectionMatrix;
  const first = Math.max(near, far - room);
  // What hangs deeper than that lies further to the upper left for the lamp, and what stands nearer further to the lower right: it has to look out for both.
  const deepest = far + reach * 0.8;
  const nearest = Math.max(far * 0.4, eye.z - front);
  const left = Math.min(x - hw, (-hw / 1.22) * 1.05 - dx / deepest);
  const top = Math.max(y + hh, (hh / 1.22) * 1.05 - dy / deepest);
  const right = Math.max(x + hw, (hw / 1.22) * 1.05 - dx / nearest);
  const bottom = Math.min(y - hh, (-hh / 1.22) * 1.05 - dy / nearest);
  p.makePerspective(left * first, right * first, top * first, bottom * first, first, reach + far);
  lampCamera.projectionMatrixInverse.copy(p).invert();
  lampCamera.matrixWorld.makeTranslation(world.lamp.value.x, world.lamp.value.y, world.lamp.value.z);
  lampCamera.matrixWorldInverse.copy(lampCamera.matrixWorld).invert();
  lampCamera.matrix.copy(lampCamera.matrixWorld);
  world.shadowAt.value.multiplyMatrices(p, lampCamera.matrixWorldInverse);
  world.shadowUnit.value.set(1 / (right - left), 1 / (top - bottom));

  shown.length = 0;
  scene.traverseVisible((one) => one.isMesh && shown.push(one, one.material));
  // What flies high above the paper throws no shadow: it would only be a smudge far away from it.
  for (let i = 0; i < shown.length; i += 2) {
    if (!shown[i].userData.isLight) shown[i].material = shown[i + 1].userData.depth;
    shown[i].visible = !shown[i].userData.isHigh;
  }
  renderer.setRenderTarget(shadow);
  renderer.setClearColor(new THREE.Color(-60, 0, 0), 1);
  renderer.clear();
  renderer.render(scene, lampCamera);
  for (let i = 0; i < shown.length; i += 2) {
    shown[i].material = shown[i + 1];
    shown[i].visible = true;
  }

  renderer.setRenderTarget(raw);
  renderer.setClearColor(0x000000, 1);
  renderer.clear();
  renderer.render(scene, camera);
  bloom.render(renderer, null, raw, 0, false);
  renderer.setRenderTarget(null);
  quad.material = last;
  renderer.render(quad, flat);
}
