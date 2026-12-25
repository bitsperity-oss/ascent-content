// The picture: everything is drawn twice, once as the lake mirrors it and once as the eye sees it, and then printed like film.
import * as THREE from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

export const isSmall = Math.min(screen.width, screen.height) < 600;
export const canvas = document.querySelector("#night");
export const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setClearColor(0x000000, 1);
renderer.autoClear = true;
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(36, 1, 1.5, 9000);
const mirrored = new THREE.PerspectiveCamera();
mirrored.matrixAutoUpdate = mirrored.matrixWorldAutoUpdate = false;

// The world in metres: x to the east, y up from the lake when it is full, -z to the north, where the wall stands.
export const HIGH = 860;
export const WIDE = 420;
export const WALL = -1100;
export const FOOT = WALL + 76;
export const MOON = new THREE.Vector3(0.3, 0.488, -1).normalize();
/** Where its light seems to come from on the rock: from the side, so that every ledge throws a shadow. */
export const GLEAM = new THREE.Vector3(0.74, 0.62, 0.36).normalize();

/** Four kinds of clouds of noise in one picture that repeats. */
export const noise = (() => {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  let seed = 11;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < 4; k++) {
    const sum = new Float32Array(size * size);
    for (let cells = 8, weight = 1; cells <= 128; cells *= 2, weight *= 0.54) {
      const grid = Float32Array.from({ length: cells * cells }, random);
      for (let y = 0; y < size; y++) {
        const v = (y / size) * cells;
        const j = Math.floor(v);
        const b = (v - j) ** 2 * (3 - 2 * (v - j));
        const [r0, r1] = [(j % cells) * cells, ((j + 1) % cells) * cells];
        for (let x = 0; x < size; x++) {
          const u = (x / size) * cells;
          const i = Math.floor(u);
          const a = (u - i) ** 2 * (3 - 2 * (u - i));
          const i1 = (i + 1) % cells;
          sum[y * size + x] += weight * ((grid[r0 + i] * (1 - a) + grid[r0 + i1] * a) * (1 - b) + (grid[r1 + i] * (1 - a) + grid[r1 + i1] * a) * b);
        }
      }
    }
    let [low, high] = [9, -9];
    for (const v of sum) [low, high] = [Math.min(low, v), Math.max(high, v)];
    sum.forEach((v, i) => (data[i * 4 + k] = (255 * (v - low)) / (high - low)));
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
})();

/** What everything here knows. */
export const world = {
  time: { value: 0 },
  drift: { value: 0 }, // how far the clouds have gone, faster when time runs
  cover: { value: 0.72 }, // clouds, 0 to 1
  noise: { value: noise },
  eye: { value: new THREE.Vector3() },
  moon: { value: MOON },
  gleam: { value: GLEAM },
  level: { value: -56 }, // of the lake
  isMirror: { value: 0 },
  roar: { value: 1 }, // how much water comes down, 1 at the beginning
  spray: { value: 1 }, // how much of it hangs in the air
  star: { value: new THREE.Vector4(0, HIGH * 0.42, WALL + 6, 0) }, // the light behind the water and how bright it is
  lamp: { value: new THREE.Vector4(0, -900, 0, 0) }, // the lantern of the one who watches
  haze: { value: 1 },
  shade: { value: null },
  shadeFrom: { value: new THREE.Matrix4() },
};

export const AIR = `
uniform float time, drift, cover, level, isMirror, roar, spray, haze;
uniform sampler2D noise; uniform vec3 eye, moon, gleam; uniform vec4 star, lamp;
const vec3 SILVER = vec3(.68,.81,1.);
const vec3 GOLD = vec3(1.,.66,.26);
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
/** Holes in the clouds wander over the land as light. */
float lightHere(vec3 p){ vec2 q = (p.xz + p.y * vec2(-.6, .3)) * .00022 + vec2(drift * .02, drift * .006);
  float n = texture2D(noise, q).g * .7 + texture2D(noise, q * 2.7).r * .3; return mix(1., .10 + 1.5 * smoothstep(.36, .68, n), cover); }
/** The clouds are kind: they let most of it through where the water is. */
float flag(vec3 p){ return mix(1., .30 + .85 * exp(-pow((p.x - 60.) / 620., 2.)), smoothstep(-300., -900., p.z)); }
vec3 mistColour(vec3 ray){ float m = max(dot(ray, moon), 0.); return vec3(.020,.034,.062) * (1. + .5 * cover) + SILVER * (.050 * pow(m, 3.) + .05 * pow(m, 14.)); }
/** One broken pixel would glitter all over the lake. */
vec3 whole(vec3 c){ return any(isnan(c)) || any(isinf(c)) ? vec3(0.) : max(c, 0.); }
vec3 throughAir(vec3 c, vec3 p){
  c = whole(c);
  vec3 v = p - eye; float far = length(v); vec3 ray = v / far;
  const float B = 1. / 260.;
  float d = ray.y * B; d = abs(d) < 1e-6 ? 1e-6 : d;
  float lay = .00030 * haze * exp(-max(eye.y - level, 0.) * B) * (1. - exp(-far * d)) / d;
  // A thin layer on the water, thickest under the wall.
  float e_ = ray.y / 46.; e_ = abs(e_) < 1e-5 ? 1e-5 : e_; float low_ = .00042 * haze * exp(-max(eye.y - level, 0.) / 46.) * (1. - exp(-min(far * e_, 60.))) / e_;
  // The cloud of spray that hangs over the foot of the fall.
  vec3 q = (eye - vec3(0., level + 40., ${(FOOT + 60).toFixed(1)})) / vec3(330., 240., 300.), r = v / vec3(330., 240., 300.);
  float a = dot(r, r), b = dot(q, r) / a, s = clamp(-b, 0., 1.); float near = dot(q + r * s, q + r * s);
  float cut = .5 + .5 * clamp((1. + b) * sqrt(a) * 1.4, -1., 1.);
  float wisp = .55 + .9 * texture2D(noise, vec2(atan(ray.x, -ray.z) * 1.7, ray.y * 1.9 - time * .010) + time * .004).b;
  float cloud = spray * 1.25 * exp(-near * 1.7) * cut * wisp;
  c = mix(c, mistColour(ray), 1. - exp(-lay - min(max(low_, 0.), 3.)));
  return mix(c, SILVER * .23 * (.65 + .6 * smoothstep(-100., 500., p.y)) + GOLD * star.w * .10 * exp(-near * 2.), (1. - exp(-cloud)));
}`;

export const VERTEX = "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
export const pass = (material, to) => {
  quad.material = material;
  renderer.setRenderTarget(to);
  renderer.render(quad, flat);
};
const target = (options) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, ...options });
const picture = target({ samples: 2 });
export const mirror = target({ depthBuffer: true });
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.7, 0.55);

export const lens = { picture: { value: picture.texture }, time: world.time, light: { value: 1 }, shape: { value: 1 } };
const print = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: lens,
  vertexShader: VERTEX,
  fragmentShader: `varying vec2 uv_; uniform sampler2D picture; uniform float time, light, shape;
vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec2 d = uv_ - .5; vec2 e = d * vec2(min(shape, 1.), 1.); float r = dot(e, e);
  vec3 c = vec3(texture2D(picture, uv_ - d * r * .0026).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + d * r * .0026).b);
  c *= 1. - smoothstep(.10, .8, r) * .42;
  c = film(c * 1.85 * light);
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .22);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .020, 1.);
}`,
});

export const size = { value: new THREE.Vector2(1, 1) };
/** Point sprites are measured in pixels: this many for one at the distance of one metre. */
export const focal = { value: 1 };
const share = isSmall ? 0.54 : 0.46;
export function fit({ W, H, ratio }) {
  renderer.setPixelRatio(ratio);
  renderer.setSize(W, H, false);
  const [w, h] = [Math.round(W * ratio), Math.round(H * ratio)];
  picture.setSize(w, h);
  mirror.setSize(Math.round(w * share), Math.round(h * share));
  bloom.setSize(w / 3, h / 3);
  camera.aspect = W / H;
  lens.shape.value = W / H;
  size.value.set(w, h);
}

const flip = new THREE.Matrix4();
/** Things that are not to be seen in the mirror, the lake above all. */
export const onlyDirect = [];
export const before = [];
export const whenMirrored = [];
let pictures = 0;
const mirroredFrom = new THREE.Vector3();
function reflectWorld() {
  mirroredFrom.copy(world.eye.value);
  for (const one of whenMirrored) one();
  // The same eye below the water, looking up.
  const y = world.level.value;
  flip.set(1, 0, 0, 0, 0, -1, 0, 2 * y, 0, 0, 1, 0, 0, 0, 0, 1);
  mirrored.matrixWorld.multiplyMatrices(flip, camera.matrixWorld);
  mirrored.matrixWorldInverse.copy(mirrored.matrixWorld).invert();
  mirrored.projectionMatrix.copy(camera.projectionMatrix);
  mirrored.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
  for (const one of onlyDirect) one.visible = false;
  const high = world.eye.value.y;
  world.eye.value.y = 2 * y - high;
  world.isMirror.value = 1;
  focal.value = (mirror.height / 2) * camera.projectionMatrix.elements[5];
  renderer.setRenderTarget(mirror);
  renderer.render(scene, mirrored);
  for (const one of onlyDirect) one.visible = !one.isAway;
  world.eye.value.y = high;
  world.isMirror.value = 0;
}
export function draw(dt, over) {
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  world.eye.value.setFromMatrixPosition(camera.matrixWorld);
  if (over) {
    over(picture);
  } else {
    for (const one of before) one(dt);
    // On a mirror nobody sees that it is one picture late, unless the eye jumps.
    if (pictures++ % 2 === 0 || mirroredFrom.distanceTo(world.eye.value) > 5) reflectWorld();
    focal.value = (picture.height / 2) * camera.projectionMatrix.elements[5];
    renderer.setRenderTarget(picture);
    renderer.render(scene, camera);
  }
  bloom.render(renderer, null, picture, dt, false);
  pass(print, null);
}
