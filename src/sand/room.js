// The true size of it all: a small box on a shelf, somebody's books, a window, and a cat.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { clamp, isCalm, mix, smooth } from "../../shared/together/film.js";
import { LOW, sea, SIZE } from "./beach.js";
import { ball, egg, limb, paint, sculpt } from "./sculpt.js";
import { GLSL, scene, world } from "./stage.js";

const FLOOR = -7;
const BACK = -66;
const RIM = 0.95;
const own = { on: { value: 0 }, screen: { value: 0 }, eyes: { value: 0 }, look: { value: new THREE.Vector2(0, -0.3) } };
/** The light in the room: the small tower, the moon in the window, a lamp in the next room. */
const ROOM = `
uniform float on;
vec3 roomLight(vec3 p, vec3 n){
  vec3 v = lampAt - p; float d = length(v); v /= d;
  vec3 c = GOLD * 1.5 * (max(dot(n, v), 0.) * .85 + .15) / (1. + d * d * .0045);
  vec3 g = vec3(pool.x, 2.8, pool.y) - p; float e = length(g); g /= e;
  c += TEAL * .85 * (max(dot(n, g), 0.) * .85 + .15) / (1. + e * e * .0055);
  c += vec3(.070,.115,.19) * pow(max(dot(n, normalize(vec3(-.62,.55,-.35))), 0.), .8) * 1.3;
  c += vec3(.95,.42,.16) * .22 * max(dot(n, normalize(vec3(.75,.35,.55))), 0.);
  c += vec3(.012,.017,.026);
  return c * on;
}
/** How much of the light a place under and beside the box gets. */
float beside(vec3 p){ vec2 q = max(abs(p.xz - vec2(0., -1.)) - vec2(12.6, 8.6), 0.); return mix(.10, 1., smoothstep(0., 9., length(q))); }`;
const VERTEX = "attribute vec3 color; varying vec3 at, n, c, o; void main(){ vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; o = position; n = mat3(modelMatrix) * normal; c = color; gl_Position = projectionMatrix * viewMatrix * p; }";
const stuff = (body, options = {}) => new THREE.ShaderMaterial({ uniforms: { ...world, ...sea, ...own }, vertexShader: VERTEX, fragmentShader: `varying vec3 at, n, c, o; ${GLSL} ${ROOM} uniform float level; ${body}`, ...options });
const all = new THREE.Group();
const add = (shape, material, x = 0, y = 0, z = 0, color = [1, 1, 1]) => {
  const one = new THREE.Mesh(shape.attributes.color ? shape : paint(shape, color), material);
  one.position.set(x, y, z);
  all.add(one);
  return one;
};
const plain = stuff(`void main(){ vec3 m = normalize(n) * (gl_FrontFacing ? 1. : -1.), to = normalize(eye - at); vec3 l = roomLight(at, m); float e = pow(max(1. - max(dot(m, to), 0.), 0.), 4.); gl_FragColor = vec4(c * l * (.92 + .12 * texture2D(noise, at.xy * .07 + at.z * .05).r) + l * e * .10, 1.); }`, { side: THREE.DoubleSide });

// The shelf. Old oak, oiled.
const wood = stuff(`
vec3 grain(vec2 p){ float w = texture2D(noise, p * vec2(.0035,.055)).r; float r = sin((p.y * 1.1 + w * 9. + texture2D(noise, p * vec2(.0011, .012)).a * 16.)); float f = texture2D(noise, p * vec2(.012, .5)).g; return mix(vec3(.150,.070,.028), vec3(.29,.155,.068), .5 + .38 * r) * (.80 + .3 * f) * (.8 + .4 * w); }
void main(){ vec3 m = normalize(n), to = normalize(eye - at); vec2 p = abs(m.y) > .5 ? at.xz : at.xy; vec3 b = grain(p); vec3 l = roomLight(at, m) * (abs(m.y) > .5 ? beside(at) : .55);
  vec3 r = reflect(-to, m); float e = .04 + .5 * pow(max(1. - max(dot(m, to), 0.), 0.), 4.);
  // The small light lies in the varnish.
  vec3 v = normalize(lampAt - at), g = normalize(vec3(pool.x, 3.5, pool.y) - at);
  vec3 s = GOLD * pow(max(dot(r, v), 0.), 26.) * 1.4 + TEAL * pow(max(dot(r, g), 0.), 14.) * .55; gl_FragColor = vec4(b * l * 1.9 + s * e * on * step(.5, m.y) * 1.6, 1.); }`);
add(new RoundedBoxGeometry(420, 7, 92, 3, 0.8), wood, 0, FLOOR - 3.5, -20);
const wall = stuff(`void main(){ vec3 m = vec3(0.,0.,1.); vec3 l = roomLight(at, m); float w = texture2D(noise, at.xy * .012).r * .5 + texture2D(noise, at.xy * .05).a * .3; gl_FragColor = vec4(vec3(.30,.27,.25) * l * (.75 + .5 * w) * mix(.35, 1., smoothstep(${(FLOOR).toFixed(1)}, 12., at.y)), 1.); }`);
add(new THREE.PlaneGeometry(700, 320), wall, 0, 70, BACK);

// The window, and in it the other houses. Some have a small tower of their own.
add(new THREE.PlaneGeometry(74, 84), stuff(`
float disc(vec2 p, float r, float b){ return smoothstep(r + b, r - b, length(p)); }
void main(){ vec2 p = o.xy; vec3 c = mix(vec3(.040,.080,.120), vec3(.006,.014,.034), smoothstep(-24., 40., p.y));
  c += vec3(.35,.45,.55) * (disc(p - vec2(-17., 25.), 3.0, 1.0) * .9 + exp(-length(p - vec2(-17., 25.)) * .11) * .16);
  for (int i = 0; i < 26; i++) { float f = float(i); vec2 s = vec2(rand(vec2(f, 3.)) - .5, rand(vec2(f, 9.))) * vec2(74., 50.) + vec2(0., 2.); c += vec3(.5,.6,.7) * disc(p - s, .12, .22) * .5; }
  float h1 = -7. + 7. * sin(p.x * .055 + 1.) + 3. * sin(p.x * .13); c = mix(c, vec3(.010,.022,.034), smoothstep(.6, -.6, p.y - h1));
  float h2 = -20. + 5. * sin(p.x * .07 + 3.6) + 1.5 * sin(p.x * .21); c = mix(c, vec3(.004,.010,.016), smoothstep(.7, -.7, p.y - h2));
  for (int i = 0; i < 44; i++) { float f = float(i); vec2 s = vec2((rand(vec2(f, 1.)) - .5) * 72., 0.); bool near_ = rand(vec2(f, 5.)) > .45; s.y = near_ ? -20. + 5. * sin(s.x * .07 + 3.6) + 1.5 * sin(s.x * .21) - 2. - rand(vec2(f, 7.)) * 15. : -7. + 7. * sin(s.x * .055 + 1.) + 3. * sin(s.x * .13) - 1.5 - rand(vec2(f, 7.)) * 9.;
    float size = near_ ? .62 : .36; float k = rand(vec2(f, 11.)); vec3 w = vec3(1.,.56,.20) * (.55 + .5 * k);
    c += w * disc(p - s, size, size * .55) * .85 + w * exp(-length(p - s) * 1.3) * .10;
    if (k > .60) { vec2 q = p - s - vec2(0., size * 2.); float beat = .6 + .4 * sin(time * 1.3 + f * 1.9); c += TEAL * exp(-length(q * vec2(1.5, .8)) * 1.6) * .75 * beat + GOLD * exp(-abs(q.y - .9) * 3.4) * exp(-abs(q.x) * .55) * .65 * beat; } }
  gl_FragColor = vec4(c * on, 1.); }`), -48, 42, BACK + 0.6);
for (const [w, h, x, y] of [[82, 4, 0, 44], [82, 4, 0, -44], [4, 92, -39, 0], [4, 92, 39, 0], [2, 84, 0, 0], [76, 2, 0, 8]]) add(new RoundedBoxGeometry(w, h, 4, 2, 0.5), plain, -48 + x, 42 + y, BACK + 2, [0.4, 0.37, 0.33]);
add(new RoundedBoxGeometry(92, 2.6, 9, 2, 0.5), plain, -48, -5 + 1, BACK + 4.5, [0.4, 0.37, 0.33]);

// Books. Nobody straightens them.
{
  const tones = [[0.30, 0.075, 0.045], [0.07, 0.13, 0.17], [0.40, 0.29, 0.14], [0.10, 0.17, 0.10], [0.36, 0.32, 0.26], [0.22, 0.06, 0.09], [0.06, 0.08, 0.15], [0.42, 0.19, 0.06]];
  let x = -84;
  for (let i = 0; i < 11; i++) {
    const [w, h, d] = [4 + ((i * 7) % 5) * 0.9, 33 + ((i * 5) % 7) * 2.1, 24 + ((i * 3) % 4)];
    const tilt = i === 10 ? 0.22 : 0;
    const tone = tones[i % tones.length];
    const one = add(paint(new RoundedBoxGeometry(w, h, d, 2, 0.45), (px, py) => (Math.abs(Math.abs(py) - h * 0.36) < 0.5 || Math.abs(py - h * 0.3) < 0.25 ? [0.62, 0.42, 0.16] : tone)), plain, x + w / 2 + (tilt ? 4.6 : 0), FLOOR + h / 2 - (tilt ? 0.25 : 0), -34 + ((i * 11) % 5) * 0.7);
    one.rotation.z = tilt;
    x += w + 0.25;
  }
}
// The cup of somebody who likes tea.
{
  const cup = new THREE.Group();
  const shape = paint(new THREE.LatheGeometry([[0.001, 0], [0.052, 0], [0.058, 0.012], [0.062, 0.115], [0.0595, 0.1175], [0.056, 0.115], [0.053, 0.09], [0.001, 0.09]].map(([a, b]) => new THREE.Vector2(a, b)), 64), (x, y) => (y > 0.107 ? [0.05, 0.16, 0.42] : Math.hypot(x) < 0.0535 && y > 0.085 && y < 0.095 ? [0.2, 0.07, 0.02] : [0.72, 0.71, 0.66]));
  const glaze = stuff(`void main(){ vec3 m = normalize(n) * (gl_FrontFacing ? 1. : -1.), to = normalize(eye - at); vec3 l = roomLight(at, m); vec3 r = reflect(-to, m), v = normalize(lampAt - at); float e = pow(max(1. - max(dot(m, to), 0.), 0.), 4.); gl_FragColor = vec4(c * l + (GOLD * pow(max(dot(r, v), 0.), 60.) * 1.6 + l * e * .3) * on, 1.); }`, { side: THREE.DoubleSide });
  cup.add(new THREE.Mesh(shape, glaze), new THREE.Mesh(paint(new THREE.TorusGeometry(0.036, 0.0075, 14, 40).translate(-0.07, 0.06, 0), [0.72, 0.71, 0.66]), glaze));
  cup.scale.setScalar(118);
  cup.position.set(-31, FLOOR, 0);
  cup.rotation.y = 0.35;
  all.add(cup);
}

// An illustration of the very same signed post on Nora’s phone. Its URL will
// outlive the file. The signed contents are kept separately in photograph.js.
const face = Object.assign(document.createElement("canvas"), { width: 624, height: 1350 });
// Y points down on the canvas and up in the room. Equal positive
// quarter-turns leave the type upright when the phone reaches the eye.
const LANDSCAPE = Math.PI / 2;
const picture = new THREE.CanvasTexture(face);
picture.anisotropy = 8;
let language;
function post(lang) {
  if (lang === language) return;
  language = lang;
  const c = face.getContext("2d");
  c.save();
  c.translate(face.width, 0);
  c.rotate(LANDSCAPE);
  const background = c.createLinearGradient(0, 0, 1350, 620);
  background.addColorStop(0, "#10262e");
  background.addColorStop(1, "#122029");
  c.fillStyle = background;
  c.fillRect(0, 0, 1350, 624);
  c.strokeStyle = "#487078";
  c.lineWidth = 3;
  c.beginPath();
  c.roundRect(41, 38, 1268, 552, 50);
  c.stroke();

  // A miniature of the lighthouse to come.
  const beam = c.createLinearGradient(151, 110, 229, 139);
  beam.addColorStop(0, "#ffd695");
  beam.addColorStop(1, "#dcb35900");
  c.fillStyle = beam;
  c.beginPath();
  c.moveTo(143, 125);
  c.lineTo(220, 92);
  c.lineTo(220, 145);
  c.fill();
  c.fillStyle = "#84cabb";
  c.fill(new Path2D("M119 175L129 128H153L163 175Z M124 103L141 90L158 103Z"));
  c.fillStyle = "#f4cc84";
  c.fillRect(132, 108, 18, 14);
  c.fillStyle = "#f8edd6";
  c.font = "600 63px Fraunces, serif";
  c.fillText(lang === "de" ? "Noras App" : "Nora’s app", 233, 155);
  c.textAlign = "right";
  c.fillStyle = "#a6ceca";
  c.font = "450 51px 'Plex Sans', sans-serif";
  c.fillText(lang === "de" ? "9. Juli 2025" : "9 July 2025", 1220, 151);
  c.textAlign = "left";
  c.fillStyle = "#f4e6d3";
  c.font = "450 84px Fraunces, serif";
  c.fillText(lang === "de" ? "Hier stand das Wasser." : "The water rose this high.", 109, 316, 1128);
  c.fillStyle = "#8cd9c9";
  c.font = "430 57px 'Plex Sans', sans-serif";
  c.fillText("https://tal.example/07.png", 110, 405);
  c.fillStyle = "#f4cc84";
  c.strokeStyle = "#f4cc84";
  c.lineWidth = 6;
  c.lineCap = c.lineJoin = "round";
  c.beginPath();
  c.moveTo(115, 503);
  c.lineTo(129, 517);
  c.lineTo(155, 485);
  c.stroke();
  c.font = "500 51px 'Plex Sans', sans-serif";
  c.fillText(lang === "de" ? "Signierter Beitrag auf dem Handy" : "Signed post on this phone", 182, 521);
  c.restore();
  picture.needsUpdate = true;
}
const phone = new THREE.Group();
{
  const [w, h] = [9.6, 20.8];
  const glass_ = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({
    uniforms: { ...world, ...own, picture: { value: picture } },
    vertexShader: "varying vec2 u; varying vec3 at, n; void main(){ u = uv; vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }",
    fragmentShader: `varying vec2 u; varying vec3 at, n; uniform sampler2D picture; uniform float screen; ${GLSL} ${ROOM}
void main(){ vec2 q = abs(u - .5) * vec2(${w.toFixed(1)}, ${h.toFixed(1)}) - vec2(${(w / 2 - 1).toFixed(2)}, ${(h / 2 - 1).toFixed(2)}); if (length(max(q, 0.)) > 1.) discard;
  vec3 c = pow(texture2D(picture, u).rgb, vec3(2.12)) * 1.04 + vec3(.005,.007,.010); vec3 l = roomLight(at, normalize(n)); gl_FragColor = vec4(c * screen + l * .03, 1.); }`,
  }));
  glass_.position.z = 0.56;
  phone.add(new THREE.Mesh(paint(new RoundedBoxGeometry(w + 0.7, h + 0.7, 1.05, 4, 0.5), [0.05, 0.055, 0.06]), plain), glass_);
  phone.position.set(33.5, FLOOR + 10.5, -16.5);
  phone.rotation.set(-0.27, -0.47, 0, "YXZ");
  all.add(phone);
}
const LEANS = { at: phone.position.clone(), turn: phone.quaternion.clone() };
const TILT = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.05, -0.12, LANDSCAPE + 0.02, "YXZ"));
const inHand = new THREE.Vector3();
const turned = new THREE.Quaternion();

// The box: a small computer below, a beach on top.
add(new RoundedBoxGeometry(SIZE.x + 1.1, 5.4, SIZE.z + 1.1, 5, 1.0), stuff(`void main(){ vec3 m = normalize(n), to = normalize(eye - at); vec3 l = roomLight(at, m); float e = pow(max(1. - max(dot(m, to), 0.), 0.), 3.); vec3 b = vec3(.030,.036,.042);
  float slot = smoothstep(.10, .05, abs(mod(o.x, .62) - .31)) * step(abs(o.y + .5), .85) * step(5.4, o.x) * step(o.x, 10.2) * step(.9, m.z); b *= 1. - .85 * slot;
  vec3 x = b * l * 1.6 + l * e * .14 + TEAL * .05 * smoothstep(1.4, 2.7, o.y) * on; vec2 q = o.xy - vec2(-9.6, -.5); x += step(.9, m.z) * TEAL * (smoothstep(.24, .15, length(q)) * 1.7 + exp(-length(q) * 2.6) * .22) * on; gl_FragColor = vec4(x, 1.); }`), 0, FLOOR + 2.7 + 0.15, LOW.z + SIZE.z / 2);
for (const [x, z] of [[-10, -7.4], [10, -7.4], [-10, 5.4], [10, 5.4]]) add(new THREE.CylinderGeometry(0.7, 0.7, 0.5, 16), plain, x, FLOOR + 0.2, z, [0.02, 0.02, 0.02]);
// It needs power, like everything: a cable, a socket with a switch that glows.
const glows = (color, power) => stuff(`void main(){ vec3 m = normalize(n), to = normalize(eye - at); gl_FragColor = vec4(vec3(${color}) * ${power} * (.55 + .6 * max(dot(m, to), 0.)) * on, 1.); }`);
const CABLE = [0.045, 0.045, 0.05];
const cable = (points, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((one) => new THREE.Vector3(...one))), 60, r, 10);
/** Beside the box, or in front of it where the window is narrow. */
export const SOCKET = { wide: [-20.5, 13], tall: [-8.5, 18] };
const sockets = Object.entries(SOCKET).map(([shape, [x, z]]) => {
  const from = all.children.length;
  add(new RoundedBoxGeometry(11, 2.6, 5, 4, 0.7), plain, x, FLOOR + 1.3, z, [0.62, 0.6, 0.55]);
  add(new RoundedBoxGeometry(2.2, 0.7, 3, 3, 0.25), glows("1.,.22,.05", "1.5"), x - 3.6, FLOOR + 2.7, z);
  add(new THREE.CylinderGeometry(1.75, 1.9, 0.3, 32), plain, x + 1.6, FLOOR + 2.7, z, [0.3, 0.29, 0.27]);
  add(new RoundedBoxGeometry(2.3, 3, 2.3, 4, 0.6), plain, x + 1.6, FLOOR + 4.1, z, CABLE);
  add(cable([[x + 1.6, FLOOR + 5.4, z], [x + 2.4, FLOOR + 7.2, z - 0.6], [x + 5.6, FLOOR + 3.6, z - 2.5], ...(shape === "wide" ? [[x + 6.4, FLOOR + 0.5, z - 5], [-13.8, FLOOR + 0.5, 3.5], [-12.2, FLOOR + 1.8, 1]] : [[x + 6, FLOOR + 0.5, z - 5], [-1.5, FLOOR + 0.5, 11], [-1.5, FLOOR + 1.8, 7.4]])], 0.42), plain, 0, 0, 0, CABLE);
  return { shape, parts: all.children.slice(from) };
});
/** A second small disk, for the backup. */
const spare = new THREE.Group();
{
  const put = (shape, material, x, y, z, color = [1, 1, 1]) => {
    const one = new THREE.Mesh(paint(shape, color), material);
    one.position.set(x, y, z);
    spare.add(one);
  };
  put(new RoundedBoxGeometry(8.4, 2.4, 12, 4, 0.6), plain, 0, 1.2, 0, [0.16, 0.2, 0.24]);
  put(new RoundedBoxGeometry(6.4, 0.2, 9.6, 2, 0.1), plain, 0, 2.42, 0, [0.24, 0.29, 0.34]);
  // It blinks while the words go over.
  put(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 20).rotateX(Math.PI / 2), glows("1.,.62,.2", "(1.1 + 1.1 * sin(time * 11.))"), -2.4, 1.2, 6.05);
  put(cable([[-4.2, 1.2, -2], [-6, 0.8, -2.2], [-7.6, 1.3, -2.6], [-9.4, 2.2, -3]], 0.36), plain, 0, 0, 0, CABLE);
  spare.visible = false;
  all.add(spare);
}
const BOTTOM = FLOOR + 5.5;
const BED = `float coastAt(float x){ return -4.6 + .35 * sin(x * .42 + .6); } float bedAt(vec2 p){ return max(-2.5, .052 * (p.y - coastAt(p.x))) + .028 * sin(p.x * .5 + 1.3 * sin(p.y * .35)) * sin(p.y * .62 + .4); }`;
const cut = stuff(`${BED}
void main(){ vec2 p = at.xz; float b = bedAt(p), w = level + .03 * sin(p.x * .9 + time * .9) * step(b, level); float top = max(b, w); if (at.y > top) discard;
  vec2 q = vec2(p.x + p.y * 1.3, at.y); vec3 c_; vec3 glow_ = TEAL * .55 / (1. + dot(p - pool.xy, p - pool.xy) * .03) + GOLD * lamp * .10;
  if (at.y < b) { float s = at.y + (texture2D(noise, q * vec2(.021, .05)).r - .5) * 1.6; float layer = smoothstep(.35, .65, texture2D(noise, vec2(.37, s * .16)).r); float g = texture2D(noise, q * .9).g, g2 = texture2D(noise, q * .33 + .2).g; c_ = mix(vec3(.20,.115,.052), vec3(.50,.34,.18), layer) * (.45 + .6 * g + .35 * g2); c_ *= mix(1., .55, smoothstep(-.9, -.1, at.y - b + .0) * 0. + smoothstep(level + .5, level - .3, at.y)); c_ *= (roomLight(at, normalize(n)) * 1.9 + glow_ * on * .5 * smoothstep(-1.5, .2, at.y)); }
  else { float d = w - at.y; c_ = (vec3(.01,.10,.10) * .6 + glow_ * .55 * exp(-d * .8)) * on; c_ += vec3(.5,.9,.85) * .28 * smoothstep(.05, .0, d) * on; }
  gl_FragColor = vec4(c_, 1.); }`);
for (const [w, x, z, turn] of [[SIZE.x, 0, LOW.z + SIZE.z, 0], [SIZE.z, LOW.x + SIZE.x, LOW.z + SIZE.z / 2, Math.PI / 2], [SIZE.z, LOW.x, LOW.z + SIZE.z / 2, -Math.PI / 2], [SIZE.x, 0, LOW.z, Math.PI]]) add(new THREE.PlaneGeometry(w, 4.4), cut, x, BOTTOM + 2.2, z).rotation.y = turn;
{
  const high = RIM - BOTTOM;
  const pane = stuff(`void main(){ vec3 m = normalize(n), to = normalize(eye - at); float f = pow(max(1. - abs(dot(m, to)), 0.), 4.); float rim = smoothstep(${(high / 2 - 0.12).toFixed(2)}, ${(high / 2 - 0.03).toFixed(2)}, o.y); vec3 l = roomLight(at, vec3(0.,1.,0.));
    float sheen = smoothstep(.45, .55, fract((o.x * .5 + o.y * 1.1) * .042 + .12)) * smoothstep(.75, .65, fract((o.x * .5 + o.y * 1.1) * .042 + .12)); vec3 c_ = l * (.012 + f * .5 + rim * .7 + sheen * .05) + TEAL * rim * .22 * on; gl_FragColor = vec4(c_, .03 + rim * .3 * on); }`, { side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
  for (const [w, x, z, turn] of [[SIZE.x + 0.3, 0, LOW.z + SIZE.z + 0.15, 0], [SIZE.z + 0.3, LOW.x + SIZE.x + 0.15, LOW.z + SIZE.z / 2, Math.PI / 2], [SIZE.z + 0.3, LOW.x - 0.15, LOW.z + SIZE.z / 2, Math.PI / 2], [SIZE.x + 0.3, 0, LOW.z - 0.15, 0]]) {
    const one = add(new THREE.BoxGeometry(w, high, 0.16), pane, x, BOTTOM + high / 2, z);
    one.rotation.y = turn;
    one.renderOrder = 12;
  }
}

// ---------------------------------------------------------------------------------------------------------------- the cat
const [FOX, DARK, MILK, PINK] = [[0.62, 0.27, 0.085], [0.34, 0.115, 0.03], [0.80, 0.70, 0.58], [0.62, 0.25, 0.2]];
const blend = (a, b, k) => a.map((v, i) => mix(v, b[i], clamp(k)));
const SHELLS = isCalm ? 18 : 22;
/** Fur: the same skin many times, each a little further out, and on each fewer hairs. */
const fur = (long, fine) => new THREE.ShaderMaterial({
  uniforms: { ...world, ...own, hair: { value: long }, breath: { value: 0 } },
  vertexShader: `attribute vec3 color; varying vec3 at, n, c, o; varying float h; uniform float hair, breath;
void main(){ h = float(gl_InstanceID) / ${(SHELLS - 1).toFixed(1)}; vec3 m = normal; vec3 p = position * (1. + vec3(.2, 1., .6) * breath); vec3 comb = normalize(vec3(p.x * .02, -.55, -.75)); comb -= m * dot(comb, m); vec3 q = p + (m + comb * h * .85) * hair * h;
  vec4 w = modelMatrix * vec4(q, 1.); at = w.xyz; o = position; n = mat3(modelMatrix) * normalize(m + comb * h * .35); c = color; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: `varying vec3 at, n, c, o; varying float h; ${GLSL} ${ROOM}
float r3(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
void main(){ vec3 q = o * ${fine.toFixed(2)}; vec3 i = floor(q); vec3 f = fract(q) - .5; float r = r3(i); float tall = .35 + .65 * r;
  if (h > .02 && (h > tall || length(f) > .72 * (1. - h / tall) + .14)) discard;
  vec3 m = normalize(n), to = normalize(eye - at); vec3 l = roomLight(at, m); float e = pow(max(1. - max(dot(m, to), 0.), 0.), 2.5);
  vec3 v = lampAt - at; float back = pow(max(1. - max(dot(m, to), 0.), 0.), 2.) * max(dot(normalize(v), -to) * .5 + .5, 0.);
  vec3 x = c * (.68 + .55 * r3(i + 5.)) * l * mix(.28, 1.25, h) * 1.35; x += c * (roomLight(at, normalize(v)) * back * .55 + l * e * .55) * h;
  gl_FragColor = vec4(x, 1.); }`,
});
const furry = (shape, long, fine) => {
  const material = fur(long, fine);
  const one = new THREE.InstancedMesh(shape, material, SHELLS);
  one.frustumCulled = false;
  one.breath = material.uniforms.breath;
  return one;
};
const AT = new THREE.Vector3(10, 9.4, -19);
let cat;
/** Kneads the cat. It takes a moment, so it is done while nothing else happens. */
function kneadCat() {
  if (cat) return;
  const stripes = (x, y, z) => smooth((Math.sin(Math.abs(x) * 1.55 + Math.sin(y * 0.6) * 0.8) - 0.15) * 1.6) * smooth((y - 1.5) / 3) * smooth((6.4 - Math.abs(x)) / 2);
  const face = (x, y, z) => blend(blend(FOX, DARK, stripes(x, y, z) * 0.85 + smooth((Math.sin(y * 1.9 + Math.abs(x) * 0.7) - 0.45) * 2) * smooth((Math.abs(x) - 5.2) / 1.5) * 0.7), MILK, smooth((-1.0 - y + z * 0.12) / 1.7) * 0.92);
  const head = furry(sculpt([
    [egg(0, 0, 0, 8.3, 7.0, 7.2), face], [egg(-4.1, -2.7, 3.0, 4.5, 3.7, 3.8), face, 2], [egg(4.1, -2.7, 3.0, 4.5, 3.7, 3.8), face, 2], [egg(0, -1.0, 5.4, 2.5, 2.6, 3.0), face, 2], [ball(-1.6, -3.1, 6.7, 2.15), MILK, 0.8], [ball(1.6, -3.1, 6.7, 2.15), MILK, 0.8], [egg(0, -5.0, 5.2, 2.6, 1.7, 2.2), MILK, 0.8],
  ], [-10.5, -9, -9.5], [10.5, 9, 11], 0.46), 0.85, 8.5);
  const ear = sculpt([[limb([0, 0, 0], [0.9, 6.2, -0.4], 3.1, 0.45), (x, y, z) => (z > 0.7 && y > 0.4 ? PINK : y > 4.9 ? DARK : FOX)]], [-3.8, -3.6, -3.8], [4.4, 7.4, 3.8], 0.42);
  for (let i = 0; i < ear.attributes.position.count; i++) ear.attributes.position.setZ(i, ear.attributes.position.getZ(i) * 0.5 - (ear.attributes.position.getZ(i) > 0 ? 0.75 : 0));
  const ears = [-1, 1].map((side) => {
    const one = furry(ear, 0.4, 9);
    one.position.set(side * 5.0, 5.0, -0.6);
    one.scale.x = side;
    one.rotation.set(-0.1, side * 0.22, -side * 0.2);
    one.material.side = THREE.DoubleSide;
    return one;
  });
  const coat = (x, y, z) => blend(blend(FOX, DARK, smooth((Math.sin(x * 0.52 + Math.sin(y * 0.24 + z * 0.1) * 1.3) - 0.1) * 1.6) * 0.8), MILK, smooth((-9 - y) / 4) * 0.7);
  const body = furry(sculpt([
    [limb([3, -4, -11], [30, -1.5, -22], 10.5, 13.8), coat], [egg(41, -4, -19, 14, 11.6, 12.5), coat, 6], [limb([-4, -7, -9], [-3, -7, -3], 5.4, 4.4), coat, 4],
  ], [-15, -17.5, -38], [58, 15, 5], 1.02), 1.4, 4.6);
  const toes = (x, y, z) => blend(FOX, MILK, (z - 3.4) / 1.6);
  const paws = [-1, 1].map((side) => {
    const one = furry(sculpt([[limb([0, 0, -6], [0, 0, 6.6], 2.9, 2.5), toes], ...[-1.5, 0, 1.5].map((x) => [egg(x, -0.35, 8.3 - Math.abs(x) * 0.35, 1.05, 1.35, 1.5), MILK, 0.5])], [-4, -3.8, -10], [4, 3.8, 11], 0.4), 0.42, 9);
    one.position.set(side * 8.6, -6.2, 0);
    one.rotation.y = -side * 0.1;
    return one;
  });
  // Shut, an eye is only a line.
  const shut = [-1, 1].map((side) => {
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-2.2, 0.5, -0.5), new THREE.Vector3(0, -1.9, 0.9), new THREE.Vector3(2.2, 0.5, -0.5));
    const one = new THREE.Mesh(paint(new THREE.TubeGeometry(curve, 24, 0.2, 6), [0.09, 0.03, 0.012]), plain);
    one.position.set(side * 3.75, 0.45, 7.5);
    one.rotation.set(-0.05, side * 0.42, side * 0.12);
    return one;
  });
  const tail = furry(sculpt([
    [limb([0, 0, 0], [3, -1, 12], 2.9, 2.8), coat], [limb([3, -1, 12], [-4, -1.6, 23], 2.8, 2.6), coat, 2], [limb([-4, -1.6, 23], [-17, -1.8, 26], 2.6, 1.7), (x) => (x < -11 ? DARK : FOX), 2],
  ], [-22, -6, -5], [8, 5, 31], 0.75), 1.5, 3.6);
  tail.position.set(50, -11.3, -20);
  const nose = new THREE.Mesh(sculpt([[egg(0, 0, 0, 0.92, 0.62, 0.5), PINK], [limb([0, -0.3, 0.1], [0, -1.3, 0.1], 0.13), [0.2, 0.07, 0.05]]], [-1.2, -1.7, -0.8], [1.2, 0.9, 0.8], 0.13), plain);
  nose.position.set(0, -1.35, 9.15);
  const hairs = [];
  for (const side of [-1, 1]) for (let i = 0; i < 5; i++) {
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(side * 2.4, -2.7 - i * 0.28, 7.8), new THREE.Vector3(side * 8, -1.2 - i * 0.9, 8.4), new THREE.Vector3(side * (13 - i * 0.4), -2.6 - i * 1.5, 6.4));
    hairs.push(new THREE.Mesh(paint(new THREE.TubeGeometry(curve, 14, 0.045, 4), [1.6, 1.5, 1.4]), plain));
  }
  const eyes = [-1, 1].map((side) => {
    const one = new THREE.Mesh(paint(new THREE.SphereGeometry(2.45, 48, 32), [1, 1, 1]), new THREE.ShaderMaterial({
      uniforms: { ...world, ...own, side: { value: side } },
      vertexShader: "varying vec3 o, at, n; void main(){ o = position; vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }",
      fragmentShader: `varying vec3 o, at, n; uniform float eyes, side; uniform vec2 look; ${GLSL} ${ROOM}
void main(){ if (o.z < 0.) discard; vec2 p = vec2(o.x * side, o.y) / 2.45; p.y -= p.x * .22; float up = .90 * (1. - p.x * p.x * 1.08) * eyes, low = -.78 * (1. - p.x * p.x * 1.08) * mix(1., .9, eyes);
  float cutUp = mix(low + .02, up, eyes); float in_ = smoothstep(-.015, .03, cutUp - p.y) * smoothstep(-.015, .03, p.y - low);
  vec2 q = (vec2(o.x, o.y) / 2.45 - look * vec2(.34, .30)); float r = length(q);
  vec3 iris = mix(vec3(.62,.80,.10), vec3(.05,.42,.20), smoothstep(.15, .85, r)); float ray = texture2D(noise, vec2(atan(q.y, q.x) * .64, r * .10)).r; iris *= .5 + .95 * ray; iris *= smoothstep(.98, .72, r);
  float slit = smoothstep(.05, .0, abs(q.x) - .23 * sqrt(max(0., 1. - q.y * q.y * 1.55))) * step(abs(q.y), .81); vec3 e = mix(iris * 1.05, vec3(.002), slit);
  e += TEAL * pow(max(1. - r, 0.), 2.) * .10; 
  // In each eye stands the small tower.
  vec2 g = q - vec2(-.24, .16); e += GOLD * exp(-length(g * vec2(1., 1.)) * 17.) * 3.2 + vec3(1.,.95,.8) * smoothstep(.06, .03, length(g)) * 2.4; vec2 t = g + vec2(0., .20); e += TEAL * smoothstep(.02, .0, abs(t.x) - .035 - max(-t.y, 0.) * .3) * smoothstep(.17, .13, abs(t.y)) * .9;
  vec3 lid = vec3(.42,.17,.055) * roomLight(at, normalize(n)) * .9; float line_ = smoothstep(.12, .0, abs(p.y - cutUp)); lid *= 1. - .8 * line_ ; vec3 x = mix(lid, e * on, in_); x *= mix(1., smoothstep(-.02, .22, cutUp - p.y), in_ * .75);
  gl_FragColor = vec4(x, 1.); }`,
    }));
    one.position.set(side * 3.75, 0.75, 4.95);
    one.rotation.set(-0.12, side * 0.30, 0);
    return one;
  });
  const skull = new THREE.Group().add(head, ...ears, nose, ...hairs, ...eyes, ...shut);
  const whole = new THREE.Group().add(skull, body, tail, ...paws);
  whole.position.copy(AT);
  scene.add(whole);
  cat = { whole, skull, head, ears, body, tail, eyes, shut, twitch: 0, next: 3 };
  whole.visible = false;
}
all.visible = false;
scene.add(all);

export const room = {
  post,
  own,
  show(is, shape) {
    kneadCat();
    all.visible = cat.whole.visible = is;
    for (const one of sockets) for (const part of one.parts) part.visible = one.shape === shape;
  },
  /** Somebody comes with a small second disk and puts it beside the box, k from 0 to 1. */
  backup(k, isTall) {
    const [x, z, turn] = isTall ? [9.5, 15.5, -0.9] : [21.5, 1.5, -0.16];
    spare.visible = k > 0;
    spare.position.set(mix(60, x, k), FLOOR, mix(22, z, k));
    spare.rotation.y = turn - (1 - k) * 0.7;
  },
  /** The phone comes from the shelf before the eye, k from 0 to 1, on its side and as wide as `part` of the window, at `u`, `v` of it. */
  hold(k, eye, { u, v, part }) {
    const high = 2 * Math.tan((eye.fov * Math.PI) / 360);
    const far = 20.8 / (part * high * eye.aspect);
    inHand.set((u - 0.5) * high * eye.aspect * far, (0.5 - v) * high * far, -far).applyQuaternion(eye.quaternion).add(eye.position);
    phone.position.lerpVectors(LEANS.at, inHand, k);
    phone.quaternion.slerpQuaternions(LEANS.turn, turned.copy(eye.quaternion).multiply(TILT), k);
  },
  step(dt, time) {
    if (!cat?.whole.visible) return;
    const breath = Math.sin(time * 1.15);
    cat.body.breath.value = breath * 0.011;
    cat.skull.position.y = breath * 0.09;
    cat.skull.rotation.set(0.10 + (1 - own.eyes.value) * 0.05, -0.12, 0.05);
    if ((cat.next -= dt) < 0) (cat.twitch = 1), (cat.next = 3 + Math.random() * 4), (cat.which = Math.random() < 0.5 ? 0 : 1);
    cat.twitch = Math.max(0, cat.twitch - dt * 2.4);
    cat.ears.forEach((one, i) => (one.rotation.z = -(i ? 1 : -1) * 0.2 + (i === cat.which ? Math.sin(cat.twitch * 16) * 0.2 * cat.twitch : 0)));
    const open = own.eyes.value;
    cat.eyes.forEach((one) => (one.position.z = 4.95 - 2.6 * (1 - smooth(open * 3))));
    cat.shut.forEach((one) => (one.visible = open < 0.2));
    cat.tail.rotation.y = Math.sin(time * 0.8) * 0.05 + Math.max(0, Math.sin(time * 0.37)) ** 6 * 0.28;
  },
};
