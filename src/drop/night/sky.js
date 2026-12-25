// The sky: clouds with a moon behind them, painted once per picture for eye and lake, and stars that turn when somebody pulls.
import * as THREE from "three";
import { AIR, before, isSmall, pass, scene, size, VERTEX, world } from "./stage.js";

/** The sky from north-west over north to south-east and round again, straight up at the upper edge. */
const painted = new THREE.WebGLRenderTarget(isSmall ? 896 : 1536, isSmall ? 320 : 512, { type: THREE.HalfFloatType, depthBuffer: false });
painted.texture.wrapS = THREE.RepeatWrapping;
painted.texture.generateMipmaps = true;
painted.texture.minFilter = THREE.LinearMipmapLinearFilter;
export const turn = { value: 0 }; // of the stars round their pole, in radians
export const trail = { value: 0 }; // how long they are drawn out
export const POLE = new THREE.Vector3(-0.12, 0.72, -0.68).normalize();
const across = new THREE.Vector3(0.93, 0.2, 0.35).normalize(); // the Milky Way stands upright on this

world.sky = { value: painted.texture };
export const HEAVEN = `
uniform sampler2D sky;
vec2 skyPlace(vec3 d){ return vec2(atan(d.x, -d.z) / 6.2831853 + .5, asin(clamp(d.y, 0., 1.)) / 1.5707963); }
vec4 skyAt(vec3 d, float blur){ vec2 p = skyPlace(d); return textureLod(sky, vec2(p.x, max(p.y, .004)), blur); }`;

const paint = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: { ...world, turn, pole: { value: POLE }, across: { value: across } },
  vertexShader: VERTEX,
  fragmentShader: `varying vec2 uv_; uniform float turn; uniform vec3 pole, across;
${AIR}
vec3 spin(vec3 v, vec3 k, float a){ return v * cos(a) + cross(k, v) * sin(a) + k * dot(k, v) * (1. - cos(a)); }
float cloudAt(vec2 p){
  vec2 w = texture2D(noise, p * .21 + drift * .010).rg - .5;
  p += w * .55;
  float n = texture2D(noise, p * .30 + drift * .020).r * .52 + texture2D(noise, p * .74 + vec2(drift * .034, 0.)).g * .27 + texture2D(noise, p * 1.9 + drift * .050).b * .14 + texture2D(noise, p * 4.6 + drift * .070).a * .07;
  return n;
}
void main(){
  float a = (uv_.x - .5) * 6.2831853, h = uv_.y * 1.5707963;
  vec3 d = vec3(sin(a) * cos(h), sin(h), -cos(a) * cos(h));
  float m = max(dot(d, moon), 0.);
  vec3 c = mix(vec3(.015,.028,.058), vec3(.0028,.0056,.0150), pow(d.y, .55));
  // The Milky Way, and the dark river in it.
  vec3 s = spin(d, pole, -turn);
  float belt = dot(s, across); vec3 b1 = normalize(cross(across, vec3(0.,0.,1.))), b2 = cross(across, b1); vec2 q = vec2(atan(dot(s, b1), dot(s, b2)) * .32, belt * .42);
  float dust = texture2D(noise, q * 1.3).g * .55 + texture2D(noise, q.yx * 3.7).r * .3 + texture2D(noise, q * 9.).b * .15;
  float river = smoothstep(.10, .0, abs(belt + .02 + (dust - .5) * .16));
  float way = exp(-pow(belt / .20, 2.)) * (.35 + 1.1 * smoothstep(.32, .72, dust)) * (1. - .72 * river * smoothstep(.35, .6, dust));
  c += (vec3(.040,.046,.074) + vec3(.060,.040,.036) * smoothstep(.13, .0, abs(belt))) * way * way * 1.9;
  c += SILVER * (.030 * pow(m, 6.) + .10 * pow(m, 60.));
  // Clouds on a ceiling, so they get small and dense towards the edge of the land.
  vec2 p = d.xz / (d.y + .16);
  float n = cloudAt(p);
  vec2 to = moon.xz / (moon.y + .16) - p; float far = length(to);
  float toward = cloudAt(p + to / (far + .01) * .10);
  float low = mix(.98, .30, cover), thick = smoothstep(low, low + .34, n);
  thick = max(thick, cover * .35 * smoothstep(.22, .0, d.y));
  float thin = 1. - smoothstep(.0, .95, thick);
  float rim = clamp((n - toward) * 5.5 + .28, 0., 1.);
  vec3 cloud = vec3(.0085,.0125,.021) + vec3(.016,.022,.036) * n;
  cloud += SILVER * rim * (.050 + .40 * pow(m, 7.) + .55 * pow(m, 40.)) * (.25 + .75 * thin);
  cloud += SILVER * .30 * pow(m, 90.) * (.35 + .65 * thin);
  c = mix(c, cloud, thick * .97);
  c = mix(c, mistColour(d), .85 * exp(-d.y * 10.));
  gl_FragColor = vec4(c, thick);
}`,
});
// It changes slowly, so every other picture is enough.
let turnOf = 0;
before.push(() => {
  if (turnOf++ % 2 === 0) pass(paint, painted);
  trails.visible = trail.value > 0.002;
});

const dome = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
  depthWrite: false,
  depthTest: false,
  uniforms: { ...world },
  vertexShader: "varying vec3 ray; void main(){ vec4 p = inverse(projectionMatrix) * vec4(position.xy, 1., 1.); ray = transpose(mat3(viewMatrix)) * (p.xyz / p.w); gl_Position = vec4(position.xy, 1., 1.); }",
  fragmentShader: `varying vec3 ray; ${AIR}${HEAVEN}
void main(){
  vec3 d = normalize(ray); vec4 s = skyAt(d, 0.); vec3 c = s.rgb;
  float m = dot(d, moon);
  // Its face, with the grey seas everybody knows.
  float disc = smoothstep(.99968, .99974, m);
  vec3 side = normalize(cross(moon, vec3(0.,1.,0.))); vec2 f = vec2(dot(d, side), dot(d, cross(side, moon))) / .0245;
  float seas = .62 + .5 * smoothstep(.35, .62, texture2D(noise, f * .12 + .37).r);
  float through = pow(1. - s.a * .93, 2.);
  c += vec3(.93,.96,1.) * disc * seas * (.62 * through + .04);
  c += SILVER * .16 * exp(-(1. - m) * 1500.) * (.4 + through) + vec3(.10,.065,.040) * exp(-pow((1. - m) * 420. - 1.2, 2.)) * s.a;
  gl_FragColor = vec4(c, 1.);
}`,
}));
dome.frustumCulled = false;
dome.renderOrder = -10;
scene.add(dome);

// Stars, brighter ones much rarer, and more of them along the Milky Way.
const COUNT = isSmall ? 6000 : 11000;
const TRAILS = isSmall ? 14 : 22;
const [still, starry] = [new THREE.BufferGeometry(), new THREE.InstancedBufferGeometry()];
let trails;
{
  let seed = 5;
  const random = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
  const places = new Float32Array(COUNT * 3);
  const looks = new Float32Array(COUNT * 4);
  const v = new THREE.Vector3();
  for (let i = 0; i < COUNT; i++) {
    do {
      v.set(random() * 2 - 1, random() * 2 - 1, random() * 2 - 1);
    } while (v.lengthSq() > 1 || v.lengthSq() < 0.01 || (random() > 0.35 + 0.65 * Math.exp(-((v.normalize().dot(across) / 0.2) ** 2))));
    v.toArray(places, i * 3);
    const bright = Math.min(3.2, 0.085 * (1 - random() * 0.9995) ** -0.62);
    const warm = random();
    looks.set([warm < 0.2 ? 1.15 : 0.86, 0.95, warm < 0.2 ? 0.78 : 1.18, bright], i * 4);
  }
  starry.setAttribute("position", new THREE.InstancedBufferAttribute(places, 3));
  starry.setAttribute("look", new THREE.InstancedBufferAttribute(looks, 4));
  starry.setAttribute("late", new THREE.BufferAttribute(Float32Array.from({ length: TRAILS }, (_, i) => (i + 1) / (TRAILS + 1)), 1));
  starry.instanceCount = COUNT;
  starry.setDrawRange(0, TRAILS);
  const material = new THREE.ShaderMaterial({
    uniforms: { ...world, turn, trail, pole: { value: POLE }, size },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `attribute float late; attribute vec4 look; uniform float turn, trail; uniform vec3 pole; uniform vec2 size; varying vec3 c; varying float round;
${AIR}${HEAVEN}
vec3 spin(vec3 v, vec3 k, float a){ return v * cos(a) + cross(k, v) * sin(a) + k * dot(k, v) * (1. - cos(a)); }
void main(){
  vec3 d = spin(position, pole, turn - trail * late);
  vec4 v = viewMatrix * vec4(d, 0.); gl_Position = projectionMatrix * vec4(v.xyz, 1.); gl_Position.z = gl_Position.w * .9999;
  float dim = late > 0. ? smoothstep(0., .004, trail) * (1. - late) : 1.;
  float flicker = 1. + .30 * sin(time * (3. + fract(look.w * 71.) * 5.) + look.w * 900.) * exp(-max(d.y, 0.) * 2.5);
  float gone = d.y < .005 ? 0. : 1. - skyAt(d, 0.).a;
  float glare = 1. - .8 * pow(max(dot(d, moon), 0.), 9.) * (.4 + cover * .6);
  float bright = look.w * flicker * dim * gone * gone * smoothstep(0., .07, d.y) * glare * mix(1., .55, isMirror);
  float px = size.y / 800. * mix(1., .85, isMirror);
  gl_PointSize = (late > 0. ? 1.6 : clamp(1.5 + bright * 2.6, 1.5, 7.)) * px;
  c = look.rgb * bright * (late > 0. ? .5 : 1.25); if (bright < .004 || (late > 0. && trail < .002)) gl_Position = vec4(2., 2., 2., 1.); }`,
    fragmentShader: "varying vec3 c; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(c * exp(-r * r * 3.2) * 1.5, 1.); }",
  });
  // Drawn out only while somebody pulls.
  still.setAttribute("position", new THREE.BufferAttribute(places, 3));
  still.setAttribute("look", new THREE.BufferAttribute(looks, 4));
  still.setAttribute("late", new THREE.BufferAttribute(new Float32Array(COUNT), 1));
  for (const shape of [still, starry]) {
    const stars = new THREE.Points(shape, material);
    stars.frustumCulled = false;
    stars.renderOrder = -9;
    scene.add(stars);
    if (shape === starry) trails = stars;
  }
}
