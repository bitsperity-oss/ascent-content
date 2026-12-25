// The thunderclouds: a volume that is marched through, lit from inside by the flashes, and the rain that hangs under it.
import * as THREE from "three";
import { dice } from "./dice.js";
import { GLSL, LAMPS, world } from "./world.js";

export const BASE = 560;

/** A block of noise without seams: soft in red, billows in green, small billows in blue. */
function block() {
  const size = 64;
  const data = new Uint8Array(size ** 3 * 4);
  const random = dice(5);
  const smooth = (f) => f * f * (3 - 2 * f);
  const soft = new Float32Array(size ** 3);
  for (let cells = 4, part = 1; cells <= 32; cells *= 2, part *= 0.5) {
    const grid = Float32Array.from({ length: cells ** 3 }, random);
    const at = (x, y, z) => grid[((z % cells) * cells + (y % cells)) * cells + (x % cells)];
    const step = cells / size;
    for (let z = 0, o = 0; z < size; z++) {
      const k = Math.floor(z * step), c = smooth(z * step - k);
      for (let y = 0; y < size; y++) {
        const j = Math.floor(y * step), b = smooth(y * step - j);
        for (let x = 0; x < size; x++, o++) {
          const i = Math.floor(x * step), a = smooth(x * step - i);
          const low = (at(i, j, k) * (1 - a) + at(i + 1, j, k) * a) * (1 - b) + (at(i, j + 1, k) * (1 - a) + at(i + 1, j + 1, k) * a) * b;
          const high = (at(i, j, k + 1) * (1 - a) + at(i + 1, j, k + 1) * a) * (1 - b) + (at(i, j + 1, k + 1) * (1 - a) + at(i + 1, j + 1, k + 1) * a) * b;
          soft[o] += part * (low * (1 - c) + high * c);
        }
      }
    }
  }
  const billows = (cells) => {
    const points = Array.from({ length: cells ** 3 }, () => [random(), random(), random()]);
    const out = new Float32Array(size ** 3);
    const step = cells / size;
    for (let z = 0, o = 0; z < size; z++) {
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++, o++) {
          const [u, v, w] = [x * step, y * step, z * step];
          const [i, j, k] = [Math.floor(u), Math.floor(v), Math.floor(w)];
          let near = 9;
          for (let r = -1; r <= 1; r++) for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) {
            const one = points[(((k + r + cells) % cells) * cells + ((j + q + cells) % cells)) * cells + ((i + p + cells) % cells)];
            const [a, b, c] = [i + p + one[0] - u, j + q + one[1] - v, k + r + one[2] - w];
            near = Math.min(near, a * a + b * b + c * c);
          }
          out[o] = 1 - Math.min(1, Math.sqrt(near));
        }
      }
    }
    return out;
  };
  const [large, middle, small] = [4, 8, 16].map(billows);
  let low = 9, high = 0;
  for (const v of soft) (low = Math.min(low, v)), (high = Math.max(high, v));
  for (let o = 0; o < soft.length; o++) {
    data[o * 4] = (255 * (soft[o] - low)) / (high - low);
    data[o * 4 + 1] = 255 * (large[o] * 0.62 + middle[o] * 0.38);
    data[o * 4 + 2] = 255 * (middle[o] * 0.45 + small[o] * 0.55);
    data[o * 4 + 3] = 255;
  }
  const texture = new THREE.Data3DTexture(data, size, size, size);
  texture.format = THREE.RGBAFormat;
  texture.wrapS = texture.wrapT = texture.wrapR = THREE.RepeatWrapping;
  texture.magFilter = texture.minFilter = THREE.LinearFilter;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  return texture;
}

export const sky = new THREE.ShaderMaterial({
  transparent: true,
  depthTest: false,
  depthWrite: false,
  uniforms: { ...world, block: { value: block() }, back: { value: new THREE.Matrix4() }, calmer: { value: 0 }, frame: { value: 0 } },
  vertexShader: "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",
  fragmentShader: `precision highp sampler3D;
varying vec2 uv_;
uniform sampler3D block; uniform mat4 back; uniform float calmer, frame;
${GLSL}
const float BASE = ${BASE}., TOP = 1900.;
float thick(vec3 p, bool fine){
  vec3 q = p + vec3(time * 9., 0., time * 2.);
  float big = texture(block, q / 2900.).r;
  vec3 warp = q + 90. * (texture(block, q / 1300.).rgb - .5);
  float lump = texture(block, warp * vec3(1., 1.25, 1.) / 1500.).g;
  float under = BASE + 60. - 210. * (big - .34) - 240. * (lump - .30);
  float low = smoothstep(under - 10., under + 90., p.y);
  float shape = lump * .62 + big * .55;
  float d = low * smoothstep(.28 + calmer * .16, .60 + calmer * .10, shape);
  if (d < .001) return 0.;
  // Billows are cut into its edges, large ones and small ones on them.
  float cut = 1. - texture(block, warp / 640.).g;
  if (fine) cut = cut * .52 + (1. - texture(block, warp / 250. + .3).b) * .30 + (1. - texture(block, q / 105.).b) * .20;
  cut *= .82;
  return clamp((d - cut) / (1. - cut), 0., 1.);
}
float curtain(vec3 p, float seed){
  float x = p.x * .0011 + seed + time * .0035;
  float a = texture2D(noise, vec2(x, seed + p.y * .00004)).r;
  float b = texture2D(noise, vec2(x * 7. + p.y * .0007, seed * 3. + p.y * .00016)).g;
  return smoothstep(.40, .92, a) * (.45 + .8 * b);
}
void main(){
  vec4 at = back * vec4(uv_ * 2. - 1., 1., 1.);
  vec3 ray = normalize(at.xyz / at.w - eye);
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * mod(frame, 32.), vec2(.06711056, .00583715))));
  float y = max(ray.y, 0.);
  // The strip of far sky between the sea and the storm.
  vec3 c = mix(vec3(.066,.080,.130), vec3(.018,.022,.048), smoothstep(0., .24, y));
  float along = texture2D(noise, vec2(ray.x / max(-ray.z, .1) * .23 + .1, .37)).r;
  c *= mix(.42 + .9 * along, 1., smoothstep(.0, .3, y));
  c = mix(vec3(.030,.036,.062) + glow * .5 * VIOLET, c, smoothstep(-.004, .035, ray.y + along * .012));
  c += glow * VIOLET * .5 * exp(-y * 5.);

  float clear = 1.; vec3 lay = vec3(0.);
  // Rain, in four curtains one behind the other.
  if (wet > .01) for (int i = 0; i < 4; i++) {
    float z = -640. - 560. * float(i) * (1. + .3 * float(i));
    if (ray.z > -.02) break;
    float t = (z - eye.z) / ray.z; vec3 p = eye + ray * t;
    if (p.y > BASE || p.y < -20.) continue;
    float a = curtain(p, 1.7 + float(i) * 2.31) * (.17 + .06 * float(i)) * wet * smoothstep(BASE + 60., BASE - 240., p.y);
    vec3 l = vec3(.026,.030,.054) + glow * .55 * mix(vec3(1.), VIOLET, .6);
    for (int k = 0; k < ${LAMPS}; k++) {
      if (k >= lampCount) break;
      vec3 v = lampAt[k].xyz - p; float d = length(v);
      l += lampIs[k] * mix(vec3(1.), VIOLET, .7) * 16000. / (d * d + 90000.) * exp(-d * .0006);
    }
    lay += clear * a * l; clear *= 1. - a;
  }
  if (ray.y > .012) {
    float t0 = max((BASE - 170. - eye.y) / ray.y, 0.), t1 = min((TOP - eye.y) / ray.y, t0 + 3400.);
    t0 = min(t0, 6500.);
    float far = 1., dt = (t1 - t0) / 34., through = 1.; vec3 sum = vec3(0.);
    for (int i = 0; i < 34; i++) {
      float t = t0 + (float(i) + j) * dt;
      vec3 p = eye + ray * t;
      float d = thick(p, true);
      if (d < .004) continue;
      float h = clamp((p.y - BASE) / (TOP - BASE), 0., 1.);
      vec3 l = mix(vec3(.018,.020,.042), vec3(.070,.078,.135), h);
      l *= 1.25 - d * .75;
      l += glow * mix(VIOLET, vec3(1.), .25) * .16;
      for (int k = 0; k < ${LAMPS}; k++) {
        if (k >= lampCount) break;
        vec3 lamp = lampIs[k];
        vec3 v = lampAt[k].xyz - p; float r = length(v); v /= r;
        // Billows between the light and here take some of it, and that gives them their form.
        float seen = k < 2 && r < 1300. ? .07 + 1.9 * exp(-1.9 * (thick(p + v * min(34., r * .5), true) + thick(p + v * min(95., r * .7), false))) : .6;
        vec3 tint = mix(vec3(1.05, 1., 1.02), VIOLET, clamp(1. - exp(-r / 330.), 0., .92));
        l += lamp * tint * seen * 8200. / (r * r + 14000. + lampAt[k].w * lampAt[k].w) * exp(-r * .0021);
      }
      float a = 1. - exp(-d * dt * .045);
      float haze = exp(-t * .00022);
      l = mix(vec3(.022,.026,.048) + glow * .25 * VIOLET, l, haze);
      sum += through * a * l; through *= 1. - a;
      if (through < .02) break;
    }
    lay += clear * sum; clear *= mix(through, 1., 0.);
  }
  // Every picture is laid over the ones before, which takes the grain out of it.
  gl_FragColor = vec4(lay + clear * c, .38);
}`,
});
