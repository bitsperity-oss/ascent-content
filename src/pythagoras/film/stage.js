// The camera, the lens and the picture they make. Everything else in the film stands on this.
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
export const $ = (s) => document.querySelector(s),
  calm = matchMedia("(prefers-reduced-motion:reduce)").matches,
  phone = Math.min(innerWidth, innerHeight) < 600,
  V3 = THREE.Vector3,
  PI = Math.PI,
  rnd = Math.random;
export const RED = new THREE.Color(1, 0.16, 0.09),
  BLUE = new THREE.Color(0.08, 0.36, 1),
  GOLD = new THREE.Color(1, 0.62, 0.12),
  WHITE = new THREE.Color(0.8, 0.88, 1);
export const cv = $("#c"),
  R = new THREE.WebGLRenderer({ canvas: cv, powerPreference: "high-performance" });
R.setClearColor(0x010206);
R.toneMapping = THREE.ACESFilmicToneMapping;
R.toneMappingExposure = 1.15;
export const scene = new THREE.Scene(),
  cam = new THREE.PerspectiveCamera(40, 1, 0.02, 900),
  comp = new EffectComposer(R);
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.42, 0.55, 0.3);
// One pass for everything a real lens does: grain, vignette, colour fringe (ab), rush (zoom), flash and fade.
const lens = new ShaderPass({
  uniforms: {
    tDiffuse: { value: null },
    t: { value: 0 },
    ab: { value: 0 },
    zoom: { value: 0 },
    flash: { value: 0 },
    dark: { value: 0 },
    as: { value: 1 },
  },
  vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",
  fragmentShader: `varying vec2 u;uniform sampler2D tDiffuse;uniform float t,ab,zoom,flash,dark,as;
void main(){vec2 d=u-.5;float r=dot(d*vec2(as,1.),d*vec2(as,1.));vec3 c=vec3(0.);float j=fract(sin(dot(u,vec2(12.9,78.2))+t)*43758.5);if(zoom>.002){for(int i=0;i<10;i++){float k=(float(i)+j)/10.;c+=texture2D(tDiffuse,.5+d*(1.-zoom*k*.4)).rgb;}c/=10.;}else c=texture2D(tDiffuse,u).rgb;
float q=(.0025+ab)*(r*2.);c.r=mix(c.r,texture2D(tDiffuse,u-d*q*3.).r,.8);c.b=mix(c.b,texture2D(tDiffuse,u+d*min(q*3.,.5/max(abs(d.x),abs(d.y))-1.)).b,.8);c*=1.-smoothstep(.12,1.1,r)*.75;c+=vec3(1.,.82,.5)*flash*exp(-r*3.);c*=1.-dark;c+=(j-.5)*(.0012+.02*c);gl_FragColor=vec4(c,1.);}`,
});
comp.addPass(new RenderPass(scene, cam));
comp.addPass(bloom);
comp.addPass(lens);
comp.addPass(new OutputPass());
export const L = lens.uniforms;
export let W = 1,
  H = 1;
let dpr = Math.min(devicePixelRatio || 1, phone ? 1.6 : 1.75);
export const G = { t: { value: 0 }, px: { value: 1 } },
  mats = [];
export function size() {
  W = innerWidth;
  H = innerHeight;
  cam.aspect = W / H;
  R.setPixelRatio(dpr);
  R.setSize(W, H, false);
  comp.setPixelRatio(dpr);
  comp.setSize(W, H);
  G.px.value = H * dpr;
  L.as.value = W / H;
  mats.forEach((m) => m.resolution.set(W, H));
}
/** Where the camera is, what it looks at, and how it feels: fit pulls it back on a narrow screen, drift lets it breathe. */
export const eye = { x: 0, y: 0, z: 6, lx: 0, ly: 0, lz: 0, fov: 40, roll: 0, shake: 0, fit: 1, drift: 1 };
export const add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };

/** The sets of the film. Only the ones on screen are drawn, each by its own function. */
const sets = [];
export function set(draw) {
  const group = new THREE.Group();
  group.visible = false;
  scene.add(group);
  sets.push({ group, draw });
  return group;
}
export const show = (...groups) => sets.forEach(({ group }) => (group.visible = groups.includes(group)));
export const drawSets = (dt) => sets.forEach(({ group, draw }) => group.visible && draw(dt));
export const tint = (colour, k) => colour.clone().multiplyScalar(k);

/** A slow machine gets a softer picture instead of a stuttering one. */
export function soften() {
  if (dpr <= 0.75) return;
  dpr *= 0.82;
  size();
}
