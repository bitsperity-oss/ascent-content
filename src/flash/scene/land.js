// The bay: a mountain over the sea with two arms of land, wet from the rain, with trees on it.
import * as THREE from "three";
import { clamp, mix, smooth } from "../../../shared/together/film.js";
import { crests, dice, hills, noise } from "./dice.js";
import { GLSL, world } from "./world.js";

const soft = (a, b, k) => {
  const h = clamp(0.5 + (b - a) / (2 * k));
  return mix(b, a, h) - k * h * (1 - h);
};
/** The west face of the mountain is broken into buttresses. */
const ragged = (z) => smooth((-z - 170) / 120) * (120 * (noise(z * 0.013 + 4, 1.3) - 0.5) + 60 * (noise(z * 0.041, 7.7) - 0.5));
/** How far a place is inside the land, in metres. Below nothing is the sea. The mountain is a cape: left of it the view is open to the end of the world. */
function mountain(x, z) {
  const south = 0.0009 * x * x + 46 * (noise(x * 0.011 + 3.1, 0.5) - 0.5) + 16 * (noise(x * 0.043, 8.2) - 0.5) - z;
  const west = x + 205 + ragged(z) + 0.10 * z + 90 * (noise(z * 0.008 + 1.7, 4.4) - 0.5) + 30 * (noise(z * 0.03, 2.2) - 0.5) + smooth((-z - 190) / 110) * (110 * (noise(x * 0.021 + 5, z * 0.012) - 0.5) + 60 * (noise(x * 0.06 + 2, z * 0.03) - 0.5)) - 170 * smooth((-z - 340) / 220);
  return soft(south, west, 60);
}
/** A low arm of land on the near left closes the bay. */
function arm(x, z) {
  const east = -x - 470 + 0.30 * Math.max(0, z - 200) + 120 * (noise(z * 0.007 + 8, 1.1) - 0.5) + 34 * (noise(z * 0.026, 5.7) - 0.5);
  return soft(east, z + 190 + 60 * (noise(x * 0.01, 3.3) - 0.5), 70);
}
export const inland = (x, z) => Math.max(mountain(x, z), arm(x, z));

export function height(x, z) {
  const [m, a] = [mountain(x, z), arm(x, z)];
  const t = Math.max(m, a);
  if (t < -90) return -40;
  const wild = smooth((t - 8) / 150);
  let y;
  if (m >= a) {
    // The slope with the village is steep, and further up there is only rock.
    const side = smooth((x - 190) / 420);
    y = mix(315 * smooth((m + 6) / 330) ** 1.02, 170 * smooth(m / 300), side);
    const up = smooth((m - 40) / 330);
    y += 760 * Math.exp(-(((x + ragged(z) * 0.8 - 300) / 235) ** 2) - ((z + 640) / 230) ** 2) * up;
    y += 340 * Math.exp(-(((x - 620) / 230) ** 2) - ((z + 520) / 260) ** 2) * up;
    const village = smooth((x + 230) / 80) * smooth((290 - x) / 120) * smooth((z + 420) / 90);
    y += (crests(x * 0.0052 + 4, z * 0.0052 + 7, 6) - 0.30) * mix(230, 46, village) * wild + (crests(x * 0.013 + 1, z * 0.013 + 2, 5) - 0.3) * mix(60, 170, smooth((-z - 330) / 150)) * (1 - village) * wild;
  } else y = 105 * smooth(a / 260) * (0.55 + 0.9 * noise(x * 0.004 + 9, z * 0.004)) + (crests(x * 0.007 + 4, z * 0.007 + 7, 5) - 0.3) * 70 * wild;
  y += (hills(x * 0.019, z * 0.019, 5) - 0.47) * mix(6, 30, wild);
  if (t < 0) return t * 0.42 + y * 0.18;
  return Math.max(y, 0.35 + t * 0.05);
}
export function normal(x, z, step = 3) {
  return new THREE.Vector3(height(x - step, z) - height(x + step, z), step * 2, height(x, z - step) - height(x, z + step)).normalize();
}

const SIZE = { x: 1500, near: 660, far: -1050 };
export function buildLand(homes) {
  const [nx, nz] = [430, 330];
  const position = new Float32Array(nx * nz * 3);
  const warm = new Float32Array(nx * nz);
  for (let j = 0, o = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++, o++) {
      const u = (i / (nx - 1)) * 2 - 1;
      const x = Math.sign(u) * (0.42 * Math.abs(u) + 0.58 * Math.abs(u) ** 2.4) * SIZE.x;
      // More of them on the slope with the village.
      const v = j / (nz - 1);
      const z = v < 0.62 ? mix(SIZE.far, -330, (v / 0.24 > 1 ? 1 : v / 0.24)) + (v > 0.24 ? ((v - 0.24) / 0.38) * 350 : 0) : mix(20, SIZE.near, (v - 0.62) / 0.38);
      position[o * 3] = x;
      position[o * 3 + 1] = height(x, z);
      position[o * 3 + 2] = z;
    }
  }
  for (const home of homes) {
    // People have made a flat place for every hut.
    const [flat, wide] = [6.2 * home.size, 11.5 * home.size];
    const reach = 46;
    // Only what lies around it. The points stand in rows and columns, so whole ones can be left out.
    const most = Math.max(reach + 8, wide + 1.6 * home.size);
    const around = [];
    for (let j = 0; j < nz; j++) {
      if (Math.abs(position[j * nx * 3 + 2] - home.z) > most) continue;
      for (let i = 0; i < nx; i++) if (Math.abs(position[i * 3] - home.x) <= most) around.push(j * nx + i);
    }
    for (const o of around) {
      const far = Math.hypot(position[o * 3] - home.x, position[o * 3 + 2] - home.z - 1.6 * home.size);
      if (far < wide) position[o * 3 + 1] = mix(home.y + 0.1 * home.size, position[o * 3 + 1], smooth((far - flat) / (wide - flat)));
    }
    for (const o of around) {
      const [dx, dy, dz] = [position[o * 3] - home.x, position[o * 3 + 1] - home.y - 5, position[o * 3 + 2] - home.z - 8];
      if (Math.abs(dx) > reach || Math.abs(dz) > reach) continue;
      const d2 = dx * dx + dy * dy + dz * dz;
      warm[o] += (80 / (d2 + 130)) * Math.max(0, 1 - Math.sqrt(d2) / reach);
    }
  }
  const index = new Uint32Array((nx - 1) * (nz - 1) * 6);
  for (let j = 0, o = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = j * nx + i;
    for (const point of [a, a + nx, a + 1, a + 1, a + nx, a + nx + 1]) index[o++] = point;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("warm", new THREE.BufferAttribute(warm, 1));
  geometry.setIndex(new THREE.BufferAttribute(index, 1));
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    uniforms: { ...world },
    vertexShader: "attribute float warm; varying vec3 p, n; varying float w; void main(){ p = position; n = normal; w = warm; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",
    fragmentShader: `varying vec3 p, n; varying float w; ${GLSL}
void main(){
  vec3 N = normalize(n);
  float near = 1. / (1. + length(eye - p) * .0016);
  vec2 g = mat2(.80, .60, -.60, .80) * p.xz;
  vec4 a = texture2D(noise, g * .0031), b = texture2D(noise, g * .0193 + p.y * .011), c = texture2D(noise, vec2(p.x * .9 + p.z * .5, p.y * 1.9 + p.x * .3) * .0137);
  float steep = 1. - N.y;
  float rock = smoothstep(.20, .42, steep + (a.r - .5) * .30);
  vec3 bump = vec3(b.r - .5, 0., b.g - .5) * .85 + vec3(c.r - .5, (c.g - .5) * .9, c.b - .5) * rock * 1.1 + vec3(a.g - .5, 0., a.b - .5) * .5;
  N = normalize(N + bump * (.5 + near) * 1.1);
  vec3 grass = mix(vec3(.050,.066,.046), vec3(.095,.105,.070), b.b) * (.6 + .8 * a.r);
  vec3 stone = mix(vec3(.050,.051,.060), vec3(.150,.146,.155), c.r * .7 + b.r * .3) * (.45 + .5 * c.a);
  vec3 col = mix(grass, stone, rock);
  float shore = smoothstep(7., 1., p.y + (a.r - .5) * 6.);
  col = mix(col, vec3(.115,.105,.095), shore * .8);
  vec3 l = col * fallsOn(p, N, .12) * 1.35;
  l += shines(p, N, 26.) * (.05 + .16 * shore + .07 * rock) * (b.a * .8 + .3);
  l += col * vec3(.72,.60,1.) * pow(texture2D(laid, (p.xz - vec2(-1000., -440.)) / vec2(2000., 1160.)).r, 2.) * 6. * (.35 + .65 * max(dot(N, normalize(vec3(.1,.7,.7))), 0.));
  l += (col + .02) * vec3(1., .50, .17) * w * 1.7 * (.45 + .55 * max(N.y * .5 + N.z * .7, 0.));
  gl_FragColor = vec4(l, 1.);
}`,
  }));
  mesh.frustumCulled = false;
  return mesh;
}

/** Firs, as three ragged skirts on a stem. They are what a flash cuts out black. */
export function buildTrees(homes, most = 7500) {
  const position = [], normals = [], tone = [];
  const random = dice(77);
  for (let k = 0; k < 5; k++) {
    const [low, high, wide] = [0.10 + k * 0.17, 0.42 + k * 0.155, 0.235 * (1 - k * 0.175)];
    const n = 9;
    const ring = Array.from({ length: n }, (_, i) => {
      const angle = ((i + (k % 2) * 0.5) / n) * Math.PI * 2;
      const r = wide * (i % 2 ? 0.68 : 1.1) * (0.85 + random() * 0.3);
      return [Math.cos(angle) * r, low - (i % 2 ? 0 : 0.035) + random() * 0.02, Math.sin(angle) * r];
    });
    for (let i = 0; i < n; i++) {
      const [a, b] = [ring[i], ring[(i + 1) % n]];
      position.push(...a, 0, high, 0, ...b);
      for (const p of [a, [(a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2], b]) {
        const l = Math.hypot(p[0], p[2]) || 1;
        normals.push((p[0] / l) * 0.85, 0.5, (p[2] / l) * 0.85);
      }
      tone.push(0.5, 1, 0.5);
    }
  }
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("tone", new THREE.Float32BufferAttribute(tone, 1));
  const spots = [];
  const place = dice(31);
  for (let tries = 0; spots.length < most && tries < most * 14; tries++) {
    const u = place() * 2 - 1;
    const x = Math.sign(u) * Math.abs(u) ** 1.2 * 1000;
    const z = mix(640, -760, place() ** 0.9);
    if (inland(x, z) < 6) continue;
    const y = height(x, z);
    if (y < 7 || y > 560) continue;
    if (noise(x * 0.013 + 40, z * 0.013) < 0.40 + place() * 0.16) continue;
    if (normal(x, z).y < 0.45) continue;
    if (homes.some((home) => Math.hypot(home.x - x, (home.z - z) * (z > home.z ? 0.55 : 1)) < 24)) continue;
    spots.push(x, y - 1.2, z, 9 + place() ** 2 * 15);
  }
  geometry.setAttribute("spot", new THREE.InstancedBufferAttribute(new Float32Array(spots), 4));
  geometry.instanceCount = spots.length / 4;
  const all = geometry.instanceCount;
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    uniforms: { ...world },
    side: THREE.DoubleSide,
    vertexShader: `attribute vec4 spot; attribute float tone; varying vec3 p, n; varying float t; uniform float time;
void main(){
  float a = fract(sin(spot.x * 12.98 + spot.z * 4.1) * 43758.5) * 6.283, c = cos(a), s = sin(a);
  vec3 q = position; q.xz = mat2(c, -s, s, c) * q.xz; n = normal; n.xz = mat2(c, -s, s, c) * n.xz;
  q *= vec3(spot.w * 1.05, spot.w, spot.w * 1.05);
  q.x += q.y * q.y * .0016 * (1.6 + sin(time * 1.7 + spot.x * .02) + .5 * sin(time * 4.1 + spot.z));
  p = q + spot.xyz; t = tone; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,
    fragmentShader: `varying vec3 p, n; varying float t; ${GLSL}
void main(){
  vec3 N = normalize(n);
  float ragged = texture2D(noise, vec2(p.x + p.z, p.y) * .09).r;
  vec3 col = mix(vec3(.020,.034,.028), vec3(.050,.074,.052), ragged) * (.35 + t * .9);
  gl_FragColor = vec4(col * fallsOn(p, N, .25) * 1.4 + shines(p, N, 9.) * .012 * ragged, 1.);
}`,
  }));
  mesh.frustumCulled = false;
  mesh.userData.thin = (share) => (geometry.instanceCount = Math.floor(all * share));
  return mesh;
}

export const seaLook = { mirror: { value: null }, mirrorBy: { value: new THREE.Matrix4() }, heights: { value: null }, sky: { value: null }, skyBy: { value: new THREE.Matrix4() } };
export function buildSea() {
  const size = 256;
  const data = new Float32Array(size * size);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) data[j * size + i] = height(((i + 0.5) / size - 0.5) * 2400, ((j + 0.5) / size) * 1500 - 700);
  const heights = new THREE.DataTexture(data, size, size, THREE.RedFormat, THREE.HalfFloatType);
  const half = new Uint16Array(size * size);
  for (let i = 0; i < data.length; i++) half[i] = THREE.DataUtils.toHalfFloat(clamp(data[i], -60, 900));
  heights.image.data = half;
  heights.magFilter = heights.minFilter = THREE.LinearFilter;
  heights.needsUpdate = true;
  seaLook.heights.value = heights;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000, 1, 1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: { ...world, ...seaLook },
    vertexShader: "varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",
    fragmentShader: `varying vec3 p; ${GLSL}
uniform sampler2D mirror, sky, heights; uniform mat4 mirrorBy, skyBy;
vec3 mirrored(vec3 q){ vec4 a = mirrorBy * vec4(q, 1.); vec2 u = a.xy / a.w * .5 + .5; return vec3(u, 1.); }
void main(){
  vec3 v = p - eye; float d = length(v); v /= d;
  float t = time;
  vec2 q = p.xz + vec2(texture2D(noise, p.xz * .0016 + t * .002).r, texture2D(noise, p.xz * .0016 - t * .002).g) * 60.;
  vec2 s1 = texture2D(noise, q * .0042 + vec2(t * .010, t * .016)).rg - .5;
  vec2 s2 = texture2D(noise, q * .0137 + vec2(-t * .022, t * .031)).gb - .5;
  vec2 s3 = texture2D(noise, q * .051 + vec2(t * .05, t * .07)).br - .5;
  vec2 s4 = texture2D(noise, p.xz * .23 + vec2(-t * .13, t * .11)).ra - .5;
  float fine = exp(-d * .0021);
  vec2 slope = s1 * .16 + s2 * .17 + s3 * .15 * (.3 + fine) + s4 * .13 * fine;
  // Rain beats it rough in patches.
  slope *= .55 + .9 * texture2D(noise, p.xz * .0019 + 3.).r;
  vec3 N = normalize(vec3(slope.x, 1., slope.y));
  float grazing = 1. - max(dot(-v, N), 0.);
  float fresnel = .025 + .975 * pow(grazing, 5.);
  fresnel = min(fresnel, .72);
  vec3 r = reflect(v, N); r.y = abs(r.y);
  vec3 seen = vec3(0.); 
  vec3 lean = vec3(slope.x * .55, 0., slope.y * 1.5) * min(d, 900.) * .34;
  for (int i = 0; i < 5; i++) {
    float k = (float(i) - 2.) * .5;
    vec4 a = mirrorBy * vec4(p + lean * (1. + k * .5) + vec3(0., 0., k * d * .034), 1.);
    vec4 m = texture2D(mirror, clamp(a.xy / a.w * .5 + .5, .002, .998));
    vec3 R = normalize(vec3(r.x, r.y * (1. + k * .28) + .01, r.z));
    vec4 b = skyBy * vec4(R, 0.);
    vec2 u = b.xy / b.w * .5 + .5;
    vec3 above = texture2D(sky, clamp(u, .004, .996)).rgb * (b.w > 0. ? 1. : .4);
    seen += mix(above, m.rgb, m.a) + (1. - m.a) * m.rgb;
  }
  seen /= 5.;
  vec3 c = seen * fresnel * 1.35;
  c += vec3(.030,.052,.075) * fallsOn(p, N, .4) * .55;
  c += shines(p, N, 420.) * .12 + shines(p, N, 60.) * .010;
  float h = texture2D(heights, vec2(p.x / 2400. + .5, (p.z + 700.) / 1500.)).r;
  if (abs(p.x) < 1190. && p.z > -690. && p.z < 790.) {
    float lap = sin(h * 1.1 + t * 1.1 + s2.x * 9.) * .5 + .5;
    float foam = smoothstep(-7., -.4, h) * smoothstep(.35, .8, texture2D(noise, p.xz * .06 + t * .01).r * .6 + lap * .5);
    c = mix(c, vec3(.42,.46,.52) * fallsOn(p, vec3(0.,1.,0.), .5), foam * .75);
  }
  // Every drop that falls in throws up a little light.
  float drops = smoothstep(.80, .95, texture2D(noise, p.xz * .31 + floor(t * 9.) * .37).g) * exp(-d * .006) * wet;
  c += drops * .5 * fallsOn(p, vec3(0.,1.,0.), 1.) * .5;
  gl_FragColor = vec4(c, 1.);
}`,
  }));
  mesh.frustumCulled = false;
  return mesh;
}
