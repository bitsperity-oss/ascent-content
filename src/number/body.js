// The open hand and the one it belongs to. Shape, shadow and hollows come finished out of bake/hand.mjs.
import * as THREE from "three";
import { SHADOWS, sands } from "./crystals.js";
import { GLSL } from "./stage.js";

async function skin(address, unit) {
  const data = await (await fetch(address)).arrayBuffer();
  const [corners, count] = new Uint32Array(data, 0, 2);
  const all = new THREE.InterleavedBuffer(new Uint8Array(data, 8, corners * 12), 12);
  const [short, byte] = [new Int16Array(data, 8, corners * 6), new Int8Array(data, 8, corners * 12)];
  const [at, n] = [new Float32Array(corners * 3), new Float32Array(corners * 3)];
  for (let i = 0; i < corners; i++) for (let k = 0; k < 3; k++) (at[i * 3 + k] = short[i * 6 + k] / unit), (n[i * 3 + k] = byte[i * 12 + 6 + k] / 127);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(at, 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(n, 3));
  const light = new Uint8Array(corners * 4);
  for (let i = 0; i < corners; i++) for (let k = 0; k < 3; k++) light[i * 4 + k] = all.array[i * 12 + 9 + k];
  geometry.setAttribute("light", new THREE.BufferAttribute(light, 4, true));
  geometry.setIndex(new THREE.BufferAttribute(new Uint16Array(data.slice(8 + corners * 12, 8 + corners * 12 + count * 2)), 1));
  return geometry;
}

export const flesh = {
  ...sands,
  there: { value: 0 }, // 0: the hand is still in the dark
  warm: { value: new THREE.Vector4(0, 0.4, 0, 0) }, // the light of the one grain: where (in centimetres), how strong
  isPerson: { value: 0 },
};
const material = (isPerson) => new THREE.ShaderMaterial({
  uniforms: { ...flesh, isPerson: { value: isPerson } },
  vertexShader: `attribute vec4 light; varying vec3 place, n_; varying vec4 baked;
void main(){ place = position; n_ = normal; baked = light; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
  fragmentShader: `${GLSL}
${SHADOWS}
uniform float key, fill_, there, isPerson; uniform vec4 warm; uniform vec3 eye;
varying vec3 place, n_; varying vec4 baked;
void main(){
  vec3 v = normalize(eye * .08 - place);
  vec3 n = normalize(n_);
  vec3 base; float rough = 1., soft = 0.;
  if (isPerson < .5) {
    // Skin: fine lines that cross, a little shine where it is moist, red where light goes through.
    vec2 p = place.xz;
    vec2 g = vec2(n2(p * .55) - n2(p * .55 + vec2(.008, 0.)), n2(p * .55) - n2(p * .55 + vec2(0., .008))) * 2.2;
    g += vec2(n2(p * vec2(.21, .9)) - n2(p * vec2(.21, .9) + vec2(.01, 0.)), n2(p * vec2(.9, .21)) - n2(p * vec2(.9, .21) + vec2(0., .01))) * .9;
    n = normalize(n + vec3(g.x, 0., g.y));
    float mottled = n2(p * .06 + .2) * .6 + n2(p * .19 + .7) * .4;
    base = mix(vec3(.50, .30, .20), vec3(.72, .47, .34), mottled);
    base = mix(base, vec3(.80, .40, .30), .35 * smoothstep(.2, 1.2, place.y)); // the tips are a little redder
    base *= 1. - (warm.w > .001 ? .24 : .34) * smoothstep(.1, 1., baked.z) * (1. - .75 * smoothstep(3.6, 5.5, place.z));
    soft = 1.;
  } else {
    float kind = baked.z * 255. / 40.;
    base = kind < .5 ? vec3(.062, .070, .092) : kind < 1.5 ? vec3(.36, .27, .17) : kind < 2.5 ? vec3(.36, .14, .075) : kind < 3.5 ? vec3(.62, .37, .26) : vec3(.10, .07, .05);
    float weave = n2(place.xy * .9) * .5 + n2(place.zy * 1.1) * .5;
    base *= .62 + .76 * weave;
  }
  float sunny = baked.x * (isPerson < .5 ? shaded(place / .08, .01) : 1.);
  float open = baked.y * baked.y * .85 + .15 * baked.y;
  float facing = dot(n, sun);
  float wrap = soft * .22;
  float direct = max((facing + wrap) / (1. + wrap), 0.);
  vec3 red = mix(vec3(1.), vec3(1.25, .80, .62), soft * smoothstep(.45, .0, facing));
  vec3 c = base * LIGHT * red * direct * sunny * key * .86;
  c += base * vec3(.10, .115, .155) * fill_ * open * (.5 + .5 * n.y) * 1.5;
  c += base * vec3(.42, .27, .15) * open * max(-n.y * .6 + .25, 0.) * .5 * key * step(.5, isPerson); // the sand gives light back
  vec3 h = normalize(sun + v);
  float edge = pow(1. - max(dot(n, v), 0.), 4.);
  c += LIGHT * pow(max(dot(n, h), 0.), 26.) * sunny * .22 * key * soft;
  c += LIGHT * edge * smoothstep(-.2, .8, facing) * baked.x * .55 * key;
  if (warm.w > .001) {
    vec3 to = warm.xyz - place; float d = dot(to, to); vec3 l = to / sqrt(d);
    float w = max((dot(n, l) + .35) / 1.35, 0.);
    c += base * vec3(1., .56, .24) * warm.w * w / (.30 + d * .62) * (.35 + .65 * open) * 1.05;
    c += vec3(1., .20, .05) * warm.w * soft * .10 / (.6 + d * .4) * (1. - w * .6);
  }
  gl_FragColor = vec4(c * there, 1.);
}` });

export const handScene = new THREE.Scene();
export const body = new THREE.Group();
export const ready = Promise.all([skin("hand.bin", 1000), skin("person.bin", 300), fetch("shadow.bin").then((r) => r.arrayBuffer())]).then(([hand, person, shadow]) => {
  body.add(new THREE.Mesh(hand, material(0)));
  const one = new THREE.Mesh(person, material(1));
  body.add(one);
  body.one = one;
  handScene.add(body);
  const texture = new THREE.DataTexture(new Uint8Array(shadow), 256, 256, THREE.RGFormat);
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
});
