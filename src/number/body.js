// The open hand and the one it belongs to. Shape, shadow and hollows come finished out of bake/skin.mjs and bake/hand.mjs.
import * as THREE from "three";
import { SHADOWS, sands } from "./crystals.js";
import { palmMap } from "./palm.js";
import { GLSL } from "./stage.js";

/** `wide`: how many bytes a corner has. The hand brings four more: where it lies on the map of the palm. */
async function skin(address, unit, wide = 12) {
  const data = await (await fetch(address)).arrayBuffer();
  const [corners, count] = new Uint32Array(data, 0, 2);
  const all = new THREE.InterleavedBuffer(new Uint8Array(data, 8, corners * wide), wide);
  const [short, byte] = [new Int16Array(data, 8, (corners * wide) / 2), new Int8Array(data, 8, corners * wide)];
  const [at, n] = [new Float32Array(corners * 3), new Float32Array(corners * 3)];
  for (let i = 0; i < corners; i++) for (let k = 0; k < 3; k++) (at[i * 3 + k] = short[(i * wide) / 2 + k] / unit), (n[i * 3 + k] = byte[i * wide + 6 + k] / 127);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(at, 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(n, 3));
  const light = new Uint8Array(corners * 4);
  for (let i = 0; i < corners; i++) for (let k = 0; k < 3; k++) light[i * 4 + k] = all.array[i * wide + 9 + k];
  geometry.setAttribute("light", new THREE.BufferAttribute(light, 4, true));
  if (wide > 12) {
    const flat = new Float32Array(corners * 2);
    for (let i = 0; i < corners; i++) for (let k = 0; k < 2; k++) flat[i * 2 + k] = short[(i * wide) / 2 + 6 + k] / 10000;
    geometry.setAttribute("lie", new THREE.BufferAttribute(flat, 2));
    geometry.setAttribute("arm", new THREE.BufferAttribute(Float32Array.from({ length: corners }, (_, i) => at[i * 3 + 2]), 1));
  }
  geometry.setIndex(new THREE.BufferAttribute(new Uint16Array(data.slice(8 + corners * wide, 8 + corners * wide + count * 2)), 1));
  return geometry;
}

/** The other hand rests on the other knee, its back to the sky: the same one, mirrored from above to below. */
const REST = [-41.5, -12.6, 10];
function resting(hand) {
  const other = hand.clone();
  const { position, normal, lie, arm } = other.attributes;
  for (let i = 0; i < position.count; i++) {
    position.setXYZ(i, REST[0] + position.getX(i), REST[1] - position.getY(i), REST[2] + position.getZ(i));
    normal.setY(i, -normal.getY(i));
    arm.setX(i, arm.getX(i) + 9); // this sleeve reaches further down
    lie.setXY(i, 5, -3); // beside the map: a back has no lines of a palm
  }
  const index = other.index.array;
  for (let i = 0; i < index.length; i += 3) [index[i], index[i + 1]] = [index[i + 1], index[i]];
  return other;
}

export const flesh = {
  ...sands,
  there: { value: 0 }, // 0: the hand is still in the dark
  warm: { value: new THREE.Vector4(0, 0.4, 0, 0) }, // the light of the one grain: where (in centimetres), how strong
  isPerson: { value: 0 },
  palm: { value: null },
};
const material = (isPerson) => new THREE.ShaderMaterial({
  uniforms: Object.assign({ ...flesh }, { isPerson: { value: isPerson } }),
  vertexShader: `attribute vec4 light; attribute vec2 lie; attribute float arm; varying vec2 lies; varying float along; varying vec3 place, n_; varying vec4 baked;
void main(){ place = position; n_ = normal; baked = light; along = arm; lies = vec2((lie.x + .7) / 1.6, (lie.y + .3) / 2.5); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
  fragmentShader: `${GLSL}
${SHADOWS}
uniform float key, fill_, there, isPerson; uniform vec4 warm; uniform vec3 eye; uniform sampler2D palm;
varying vec2 lies; varying float along; varying vec3 place, n_; varying vec4 baked;
void main(){
  if (isPerson < .5 && along > 18.) discard; // the rest of the arm is in the sleeve
  vec3 v = normalize(eye * .08 - place);
  vec3 n = normalize(n_);
  vec3 base; float rough = 1., soft = 0.;
  if (isPerson < .5) {
    // Skin: an even, warm colour, folds that are only a little deeper in it, and pores that one feels more than sees.
    vec2 p = place.xz, e = vec2(1.6 / 1024., 2.5 / 1024.) * 1.5 / vec2(1.6, 2.5);
    float inner = smoothstep(-.05, .45, n.y) * smoothstep(-.32, -.12, lies.y * 2.5 - .3);
    float fold = texture(palm, lies).r * inner;
    vec2 g = vec2(texture(palm, lies + vec2(e.x, 0.)).r - texture(palm, lies - vec2(e.x, 0.)).r, texture(palm, lies - vec2(0., e.y)).r - texture(palm, lies + vec2(0., e.y)).r) * inner * .55;
    g += vec2(n2(p * .8) - n2(p * .8 + vec2(.006, 0.)), n2(p * .8) - n2(p * .8 + vec2(0., .006))) * .35;
    n = normalize(n + vec3(g.x, 0., g.y));
    float blush = n2(p * .025 + .2);
    base = mix(vec3(.68, .44, .30), vec3(.76, .51, .36), blush);
    base = mix(base, vec3(.78, .44, .34), .45 * smoothstep(1.55, 1.95, lies.y * 2.5 - .3)); // the tips are a little redder
    base *= mix(vec3(1.), vec3(.90, .79, .73), fold);
    soft = 1.;
  } else {
    float kind = baked.z * 255. / 40.;
    base = kind < .5 ? vec3(.062, .070, .092) : kind < 1.5 ? vec3(.36, .27, .17) : kind < 2.5 ? vec3(.36, .14, .075) : kind < 3.5 ? vec3(.62, .37, .26) : vec3(.10, .07, .05);
    float weave = n2(place.xy * .9) * .5 + n2(place.zy * 1.1) * .5;
    base *= .62 + .76 * weave;
  }
  float sunny = baked.x * (isPerson < .5 ? mix(shaded(place / .08, .01), 1., step(.001, warm.w)) : 1.);
  float open = baked.y * baked.y * .85 + .15 * baked.y;
  float facing = dot(n, sun);
  float wrap = soft * .22;
  float direct = max((facing + wrap) / (1. + wrap), 0.);
  vec3 red = mix(vec3(1.), vec3(1.25, .80, .62), soft * smoothstep(.45, .0, facing));
  vec3 c = base * LIGHT * red * direct * sunny * key * .86;
  c += base * mix(vec3(.10, .115, .155), vec3(.155, .118, .108), soft) * fill_ * open * (.5 + .5 * n.y) * 1.5;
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
export const ready = Promise.all([skin("hand.bin", 1000, 16), skin("person.bin", 300), fetch("shadow.bin").then((r) => r.arrayBuffer())]).then(([hand, person, shadow]) => {
  const mine = material(0);
  body.add(new THREE.Mesh(hand, mine), new THREE.Mesh(resting(hand), mine));
  const one = new THREE.Mesh(person, material(1));
  body.add(one);
  body.one = one;
  handScene.add(body);
  flesh.palm.value = palmMap();
  const texture = new THREE.DataTexture(new Uint8Array(shadow), 256, 256, THREE.RGFormat);
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
});
