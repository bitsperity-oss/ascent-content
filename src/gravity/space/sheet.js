// The one sheet of paper: soft, folded in four, lit from one side, and it lets a little light through.
import * as THREE from "three";
import { noise } from "../print.js";
import { drawSheet, H, W } from "./drawing.js";

const canvas = document.createElement("canvas");
const texture = new THREE.CanvasTexture(canvas);
texture.colorSpace = THREE.NoColorSpace;
texture.anisotropy = 8;
export const sheet = {
  drawing: { value: texture },
  noise: { value: noise },
  lampAt: { value: new THREE.Vector3(3, 3, 2) },
  lamp: { value: 1 },
  /** Light from all sides, once others are there. */
  round: { value: 0 },
  /** Pale light of the stars, for the time when nobody else is there. */
  pale: { value: 0 },
  curl: { value: 1 },
  time: { value: 0 },
  glow: { value: 0 },
  shown: { value: 1 },
};
export function write(notes) {
  drawSheet(canvas, notes);
  texture.needsUpdate = true;
}
const SHAPE = `uniform float curl, time;
vec3 shape(vec2 p){
  float z = 0.;
  z += curl * (.055 * sin(p.x * 2.3 + p.y * 1.1 + time * .55) + .035 * sin(p.y * 3.7 - time * .8 + p.x));
  z += curl * .10 * pow(max(0., p.x * .8 + p.y * 1.1 - .55), 2.) * 1.6 + curl * .07 * pow(max(0., -p.x * .9 - p.y * 1.2 - .58), 2.) * 2.;
  // The folds never went out again.
  z += .0062 * (abs(fract((p.x / ${(W / H).toFixed(4)} + .5) * 2.) - .5) - .25) * 2. - .0050 * (abs(fract((p.y + .5) * 2. + .5) - .5) - .25) * 2.;
  return vec3(p, z);
}`;
export const paper = new THREE.Mesh(
  new THREE.PlaneGeometry(W / H, 1, 72, 52),
  new THREE.ShaderMaterial({
    uniforms: sheet,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    vertexShader: `varying vec2 at; varying vec3 where, face;
${SHAPE}
void main(){
  vec2 p = position.xy; vec3 a = shape(p), b = shape(p + vec2(.01, 0.)), c = shape(p + vec2(0., .01));
  at = uv; face = normalize(mat3(modelMatrix) * cross(b - a, c - a)); vec4 w = modelMatrix * vec4(a, 1.); where = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
}`,
    fragmentShader: `varying vec2 at; varying vec3 where, face; uniform sampler2D drawing, noise; uniform vec3 lampAt; uniform float lamp, round, glow, shown, pale;
void main(){
  // Worn edges
  vec2 e = min(at, 1. - at) * vec2(${(W / H).toFixed(3)}, 1.); float worn = (texture2D(noise, at * 3.).b - .4) * .010 + (texture2D(noise, at * 11.).g - .5) * .004;
  float edge = min(e.x, e.y) - max(worn, 0.); float a = smoothstep(0., .0016 + fwidth(edge), edge); if (a < .01) discard;
  vec3 c = texture2D(drawing, at).rgb;
  // Seen small, a pencil line would fade into the paper: it is drawn harder then.
  vec3 bare = vec3(.93, .87, .74); float small = fwidth(at.x) * ${W.toFixed(1)};
  c = bare * pow(c / bare, vec3(1. + clamp(small - 1., 0., 4.) * .34)); c *= c;
  vec3 n = normalize(face), v = normalize(cameraPosition - where); if (dot(n, v) < 0.) { n = -n; c = mix(vec3(.80, .70, .52), c, .28); }
  float rough = texture2D(noise, at * 5.).r - .5; float fine = texture2D(noise, at * 23.).g - .5;
  n = normalize(n + (rough * .16 + fine * .13) * vec3(.7, .3, .5));
  vec3 l = lampAt - where; float d = length(l); l /= d;
  float front = max(dot(n, l), 0.), behind = max(dot(-n, l), 0.);
  float fall = 1. / (1. + d * d * .035);
  vec3 lit = vec3(1., .74, .46) * lamp * fall * (pow(front, .8) * 1.9 + behind * .6) + vec3(.030, .038, .062);
  lit += vec3(1., .58, .25) * round + vec3(.40, .47, .62) * pale * (.35 + 1.1 * pow(abs(dot(n, normalize(vec3(-.45, .75, .5)))), 1.6));
  // The folds are worn and pale.
  float fold = exp(-pow(abs(at.x - .5) * 260., 1.)) + exp(-pow(abs(at.y - .5) * 200., 1.)) + .6 * exp(-abs(at.x - .25) * 300.) + .6 * exp(-abs(at.x - .75) * 300.);
  c = mix(c, vec3(.90, .82, .66), clamp(fold, 0., 1.) * .35);
  vec3 sum = c * lit + vec3(1., .66, .32) * glow * c;
  gl_FragColor = vec4(sum, a * shown);
}`,
  }),
);
paper.frustumCulled = false;
/** The light at the heart of the ring, that the sheet turns into. */
export const heart = { light: { value: 0 }, screen: { value: 1.6 }, size: { value: 1 } };
export const core = new THREE.Mesh(
  new THREE.PlaneGeometry(2, 2),
  new THREE.ShaderMaterial({
    uniforms: heart,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: "varying vec2 at; uniform float size; void main(){ at = position.xy; vec4 c = modelViewMatrix * vec4(0., 0., 0., 1.); c.xy += position.xy * 5. * size; gl_Position = projectionMatrix * c; }",
    fragmentShader: `varying vec2 at; uniform float light; void main(){ float r = length(at); if (r > 1. || light < .003) discard;
  float rays = exp(-abs(at.x) * 90.) * exp(-abs(at.y) * 9.) + exp(-abs(at.y) * 90.) * exp(-abs(at.x) * 9.);
  vec3 c = vec3(1., .90, .72) * exp(-r * r * 900.) * 8. + vec3(1., .62, .26) * (exp(-r * 17.) * 1.3 + rays * .9) + vec3(1., .36, .08) * exp(-r * 6.) * .16;
  gl_FragColor = vec4(c * light * (1. - r), 1.); }`,
  }),
);
core.frustumCulled = false;
