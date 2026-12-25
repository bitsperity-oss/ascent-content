// The lake: a black mirror. It shows what stands round it, bends it where a ring goes, and carries the year.
import * as THREE from "three";
import { AIR, camera, FOOT, mirror, onlyDirect, scene, world } from "./stage.js";
import { HEAVEN } from "./sky.js";
import { LIT } from "./land.js";

export const RINGS = 10;
const rings = Array.from({ length: RINGS }, () => new THREE.Vector4(0, 0, 0, 0));
const speeds = Array.from({ length: RINGS }, () => ({ pace: 0, fade: 1, broad: 1 }));
let next = 0;

/** Throws a ring onto the water. strong: 1 is the last drop. pace in metres a second, reach: how far it gets. */
export function ring(x, z, { strong = 0.1, pace = 60, reach = 300, broad = 6 } = {}) {
  const i = next;
  next = (next + 1) % (RINGS - 1);
  rings[i].set(x, z, 0.1, strong);
  speeds[i] = { pace, reach, strong, broad };
}
/** The one ring over the whole lake keeps the last place, and its radius is moved by the film. */
export const great = { at: rings[RINGS - 1], set broad(value) { shine.uniforms.broad.value[RINGS - 1] = value; } };

const signs = document.createElement("canvas");
[signs.width, signs.height] = [1024, 384];
const pen = signs.getContext("2d");
const signPicture = new THREE.CanvasTexture(signs);
signPicture.anisotropy = 8;
let written = "";
export const sign = { value: signPicture };
/** What stands on the water, a year most of the time. */
export function write(text, height = 300) {
  if (text === written) return;
  written = text;
  pen.clearRect(0, 0, 1024, 384);
  pen.font = `380 ${height}px Fraunces, Georgia, serif`;
  pen.letterSpacing = `${height * 0.03}px`;
  pen.textAlign = "center";
  pen.textBaseline = "middle";
  const wide = pen.measureText(text).width;
  if (wide > 980) pen.font = `380 ${(height * 980) / wide}px Fraunces, Georgia, serif`;
  pen.shadowColor = "rgba(255,255,255,.5)";
  pen.shadowBlur = 12;
  pen.fillStyle = "#fff";
  pen.fillText(text, 512, 204);
  signPicture.needsUpdate = true;
}

const shine = new THREE.ShaderMaterial({
  uniforms: {
    ...world,
    mirror: { value: mirror.texture },
    sign,
    signAt: { value: new THREE.Vector3(0, 0.085, 0.16) }, // middle and half width, as the eye measures it
    signIs: { value: 0 },
    rest: { value: 0 }, // 1: nobody pulls, and the number lies still
    rings: { value: rings },
    broad: { value: new Float32Array(RINGS).fill(6) },
    rough: { value: 1 },
    view: { value: new THREE.Matrix4() },
    glow: { value: 0 }, // a drop of gold in the great ring
    still: { value: 0 }, // looked at from above: more mirror than nature gives
  },
  vertexShader: "uniform float level; varying vec3 at; void main(){ at = vec3(position.x, level, position.z); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }",
  fragmentShader: `varying vec3 at; uniform sampler2D mirror, sign; uniform vec3 signAt; uniform vec4 rings[${RINGS}]; uniform float signIs, rest, broad[${RINGS}], rough, glow, still; uniform mat4 view;
${AIR}${HEAVEN}${LIT}
vec2 bumps(vec2 p, float s, vec2 go){ vec2 q = p * s + go; return texture2D(noise, q).rg - .5; }
void main(){
  vec3 to = eye - at; float far = length(to); to /= far; vec2 p = at.xz;
  vec2 foot = p - vec2(0., ${FOOT}.); float r = length(foot); vec2 out_ = foot / (r + .01);
  float fine = exp(-far * .0011);
  // The wind, and the waves the water makes where it falls.
  vec2 g = bumps(p, .0045, vec2(time * .006, time * .004)) * .55 + bumps(p.yx, .021, vec2(-time * .016, time * .012)) * .55;
  g += bumps(p, .085, vec2(time * .035, -time * .03)) * .50 * fine + bumps(p.yx, .31, vec2(time * .07, time * .05)) * .34 * fine * fine;
  g *= .0012 + .16 * rough;
  float w = r + (texture2D(noise, p * .003 + time * .01).b - .5) * 46., go = pow(roar, .45) * exp(-r * .0011);
  g += out_ * (sin(w * .085 - time * 2.6) + .7 * sin(w * .19 - time * 4.1 + 1.) * exp(-r * .001)) * .055 * go;
  // Rings: a steep first wave and two that run after it.
  float line = 0.;
  for (int i = 0; i < ${RINGS}; i++) {
    if (rings[i].w < .0005) continue;
    vec2 v = p - rings[i].xy; float l = length(v), q = (l - rings[i].z) / broad[i];
    if (q > 3. || q < -9.) continue;
    float s = exp(-q * q) * -q * 2. + .55 * exp(-pow(q + 3., 2.)) * -(q + 3.) * 2. + .3 * exp(-pow((q + 6.) * .9, 2.)) * -(q + 6.) * 2.;
    g += v / (l + .01) * s * rings[i].w * .22;
    float crest = exp(-pow(q * 3.2, 2.)) + .16 * exp(-pow(q * .9, 2.)) + .30 * exp(-pow((q + 3.) * 3.4, 2.)) + .10 * exp(-pow((q + 6.) * 3., 2.));
    // It shines where it leans towards the moon, and is hardly there where it leans away.
    float lean = .32 + .68 * pow(.5 + .5 * dot(v / (l + .01), normalize(vec2(.62, .78))), 1.6); lean *= .6 + .8 * texture2D(noise, v / (l + 1.) * .9 + rings[i].z * .0004).r;
    line += crest * lean * rings[i].w * (i == ${RINGS - 1} ? 1. : .35);
  }
  vec3 n = normalize(vec3(-g.x, 1., -g.y));
  vec3 d = reflect(-to, n); d.y = abs(d.y);
  float face = max(dot(n, to), 0.), edge = .025 + .975 * pow(1. - face, 5.);
  edge = mix(edge, max(edge, .62), still);
  // The mirror shows the world where the bent ray meets it. The rougher the water, the longer it is drawn down.
  vec3 seen = vec3(0.);
  float smear = (.004 + .050 * rough) * (1. - still);
  float j = (hash(gl_FragCoord.xy + fract(time) * 37.) - .5) * (1. - still);
  for (int i = 0; i < 5; i++) {
    vec3 e = normalize(vec3(d.x, max(d.y + (float(i) - 2. + j) * smear * .55, .001), d.z));
    vec4 c = view * vec4(e.x, -e.y, e.z, 0.); vec2 u = c.xy / c.w * .5 + .5;
    u.x = clamp(u.x, .004, .996); float in_ = c.w > 0. ? smoothstep(0., .03, u.y) * smoothstep(1., .97, u.y) : 0.;
    vec3 sky_ = in_ < 1. ? skyAt(e, 1.5).rgb : vec3(0.);
    if (still > .99) { seen = 5. * mix(sky_, whole(texture2D(mirror, u).rgb), in_); break; }
    seen += in_ > 0. ? mix(sky_, whole(texture2D(mirror, u).rgb), in_) : sky_;
  }
  seen /= 5.;
  float hole = lightHere(at);
  vec3 c = vec3(.0022,.0050,.0085) * (1. + 1.2 * roar * exp(-r * .002)) + min(seen, vec3(3.)) * edge;
  vec3 h = reflect(-to, n); c += SILVER * hole * pow(max(dot(normalize(vec3(h.x, h.y * .55, h.z)), normalize(vec3(moon.x, moon.y * .55, moon.z))), 0.), 260.) * .8 * rough * cover;
  // White water where it comes down.
  float churn = texture2D(noise, p * .011 + out_ * -time * .035).r * .6 + texture2D(noise, p * .037 - out_ * time * .06).g * .4;
  float half_ = 210. * roar; vec2 k = vec2(max(abs(foot.x) - half_, 0.), foot.y) / (26. + 90. * sqrt(roar)); float foam = exp(-dot(k, k)) * smoothstep(.002, .05, roar);
  c = mix(c, SILVER * (.32 + .5 * churn) * hole, foam * smoothstep(.25, .7, churn + foam * .35));
  float lace = smoothstep(.58, .75, churn) * exp(-r * .0042) * sqrt(roar); c += SILVER * .10 * lace * hole;
  c += (mix(SILVER, vec3(1.,.80,.52), glow) * .55 * still + SILVER * .16 * (1. - still)) * line * (.35 + .65 * edge);
  // Gold runs from the star behind the water to the feet of whoever looks.
  vec3 st = normalize(vec3(star.x, star.y, star.z) - at); vec3 u1 = normalize(vec3(d.x, d.y * .35, d.z)), u2 = normalize(vec3(st.x, st.y * .35, st.z));
  c += GOLD * star.w * pow(max(dot(u1, u2), 0.), 420.) * .23 * exp(-far * .0002);
  // The year, written on the water as if the moon had done it. The rougher the lake, the less it can be read.
  // It stands upright on it like a mirror picture, as large for the eye however high the lake is.
  float away_ = max(eye.z - p.y, 1.); vec2 s = vec2((p.x - eye.x) / away_, (eye.y - level) / away_);
  s = (s - signAt.xy + g * vec2(.30, .75) * signAt.z * mix(1., .10, rest)) / vec2(signAt.z, signAt.z * .375); s = vec2(s.x, -s.y) * .5 + .5;
  if (signIs > .001 && s.x > 0. && s.x < 1. && s.y > 0. && s.y < 1.) { c *= 1. - .6 * signIs * smoothstep(1., .35, length((s - .5) * vec2(2., 2.6))); float a = texture2D(sign, s).a; float broken = .62 + .6 * smoothstep(-.09, .12, g.x + g.y * .7); c += vec3(.86,.92,1.) * a * signIs * mix(1., broken, clamp(rough * 1.6, 0., 1.) * (1. - .85 * rest)) * .34; }
  gl_FragColor = vec4(throughAir(c, at), 1.);
}`,
});
export const water = shine.uniforms;
const lake = new THREE.Mesh(new THREE.CircleGeometry(2100, 96).rotateX(-Math.PI / 2), shine);
lake.frustumCulled = false;
lake.renderOrder = -1; // before the land, that nobody reckons light for the stone below the water
scene.add(lake);
onlyDirect.push(lake);

export function moveLake(dt) {
  water.view.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  for (let i = 0; i < RINGS - 1; i++) {
    const one = rings[i];
    if (one.w <= 0) continue;
    const { pace, reach, strong, broad } = speeds[i];
    one.z += pace * dt;
    one.w = one.z > reach ? 0 : strong * (1 - one.z / reach) ** 1.5;
    water.broad.value[i] = broad * (0.6 + (0.9 * one.z) / reach);
  }
}
