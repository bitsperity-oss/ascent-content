// The book by the river. Printed ink stays fixed in page coordinates.
// A branch and a flock between the late sun and the window throw their
// shadows on the paper. The word under the last bird is the first tear.
import { isCalm, mix, random, smooth, tau } from "../../../shared/together/print.js";
import { THREE } from "./stage.js";

function surface(w, h) {
  const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h });
  const image = new THREE.CanvasTexture(canvas);
  return { c: canvas.getContext("2d"), image };
}

const ink = surface(1200, 1440);
const tree = surface(1024, 1024);
const flight = surface(512, 512);

export async function printBird() {
  const bird = new Image();
  bird.src = "starling.webp";
  await Promise.all([bird.decode(), document.fonts.load('400 54px Fraunces')]);
  const { c, image } = ink;
  c.drawImage(bird, 73, 24, 1054, 1054 * bird.naturalHeight / bird.naturalWidth);
  c.textAlign = "center";
  c.fillStyle = "#342c26";
  c.font = 'italic 400 62px Fraunces, serif';
  c.fillText("Sturnus vulgaris", 600, 1320);
  c.lineWidth = 2;
  c.strokeStyle = "#947548";
  for (const x of [190, 686]) {
    c.beginPath();
    c.moveTo(x, 1218);
    c.lineTo(x + 324, 1218);
    c.stroke();
  }
  c.save();
  c.translate(600, 1218);
  c.rotate(Math.PI / 4);
  c.strokeRect(-15, -15, 30, 30);
  c.restore();
  image.colorSpace = THREE.SRGBColorSpace;
  image.needsUpdate = true;
  boughs(tree.c);
  tree.image.needsUpdate = true;
}

// Shadow of compound leaves outside. The fresh growth at the ends of the
// twigs moves most. Shadows soften as the branch moves away from the glass.
function boughs(c) {
  const next = random(820);
  function stem(x, y, angle, r, depth) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    const bend = r * (next() - .5) * .5;
    c.lineWidth = .035 * r;
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(r * .55, bend, r, 0);
    c.stroke();
    if (depth) {
      for (let k = 0; k < 3; k++) {
        const a = .45 + k * .27;
        stem(a * r, 2 * a * (1 - a) * bend, (k === 1 ? 1 : -1) * (k === 2 ? .27 : .7 + next() * .52),
          r * (.46 + next() * .25), depth - 1);
      }
    } else {
      for (let k = 0; k < 8; k++) {
        const a = .14 + k * .112;
        c.save();
        c.translate(r * a, 2 * a * (1 - a) * bend);
        c.rotate((k % 2 ? 1 : -1) * (1.34 - .88 * a + next() * .27));
        c.scale(.33 + next() * .24, .12 + next() * .12);
        c.beginPath();
        c.moveTo(0, 0);
        c.quadraticCurveTo(r * .4, -r, r, 0);
        c.quadraticCurveTo(r * .36, r, 0, 0);
        c.fill();
        c.restore();
      }
    }
    c.restore();
  }
  stem(1095, 116, 2.85, 291, 3);
  stem(40, 1098, -1.14, 312, 3);
  stem(-42, 225, .35, 182, 2);
}

const flock = (() => {
  const next = random(289);
  return Array.from({ length: 42 }, (_, i) => ({
    lag: i === 0 ? 0 : next() * .32, side: i === 0 ? 0 : (next() + next() - 1) * 92,
    span: i ? 5.2 + next() * 7.4 : 15.1, rate: next() * 7 + 18, phase: next() * tau,
  }));
})();

// The shadow is a projection. It only appears during the question. The
// three-dimensional birds on the following page use their own flight rules.
function silhouettes(u, time) {
  const { c, image } = flight;
  c.clearRect(0, 0, 512, 512);
  for (const b of flock) {
    const t = u * 1.32 - b.lag;
    if (t <= 0 || t >= 1) continue;
    const a = 1 - t, beat = Math.sin(time * b.rate + b.phase);
    const x = 256 - 320 * a + 40 * Math.sin(t * tau);
    const y = 256 - 122 * a - 42 * Math.sin(1.7 * t * tau) * a + b.side * Math.sqrt(a);
    const heading = Math.atan2(122 + 42 * Math.sin(1.7 * t * tau) - 71.4 * tau * Math.cos(1.7 * t * tau) * a - b.side * .5 / Math.sqrt(a),
      320 + 40 * tau * Math.cos(t * tau));
    c.save();
    c.translate(x, y);
    c.rotate(heading);
    c.scale(b.span, b.span);
    c.globalAlpha = smooth(t * 7) * smooth(a * 6);
    // Head, bill, the tapered tail and the two pointed wings.
    c.beginPath();
    c.moveTo(.76, 0);
    c.lineTo(.46, -.09);
    c.quadraticCurveTo(.36, -.22, .13, -.15);
    c.lineTo(-.72, -.085);
    c.lineTo(-.72, .10);
    c.quadraticCurveTo(.21, .22, .46, .09);
    c.closePath();
    c.fill();
    for (const s of [1, -1]) {
      const reach = s * (.70 + .33 * beat);
      c.beginPath();
      c.moveTo(-.37, 0);
      c.quadraticCurveTo(-.1, reach * .51, -.51 - beat * .12, reach);
      c.quadraticCurveTo(.28, reach * .58, .25, 0);
      c.fill();
    }
    c.restore();
  }
  image.needsUpdate = true;
}

const binding = { value: new THREE.Vector4() };
const sun = { value: new THREE.Vector4(1, 0, 0, 0) };
const key = { value: new THREE.Vector4() };
export const folio = {
  binding, sun, starlingAt: key,
  engraving: { value: ink.image }, branches: { value: tree.image }, passage: { value: flight.image },
};

export function bookSize(sheet) {
  const half = sheet.column / 2 + 3.8;
  const height = 11.6 - sheet.low;
  const y = 4.7 - height / 2;
  const width = Math.min(half * 1.58, height * .67);
  binding.value.set(half, height, y, width);
  const word = sheet.words[2];
  key.value.set(word.x, word.y, word.wide / 2, 0);
  return { y, height, half, width };
}

export function throughWindow(time, question, opened, leaf, paints) {
  const t = isCalm ? 0 : time;
  const pass = isCalm ? 0 : smooth((question + .55) / 8.6);
  if (paints && pass > 0 && pass < 1) silhouettes(pass, t);
  sun.value.set((1 - smooth(opened * 1.6)) * (1 - leaf), t, pass > 0 && pass < 1 ? 1 : 0,
    smooth((question - 4.5) / 2.6));
}

// We start by the binding on a wide screen and by the drawing on a
// phone, where two pages together would make the letters too small.
export function readAcross(desk, aspect, word, elapsed, doubt) {
  const { half, height, y } = desk;
  const spread = smooth((aspect - 1) / .49);
  const portrait = Math.max(2.42 * half, 1.92 * half / Math.max(.32, aspect));
  const first = mix(half * 2.28, half * 4.42, spread);
  const opening = mix(portrait, Math.max(height * 1.16, first / aspect), smooth((aspect - .62) / .42));
  const across = isCalm ? 1 : smooth((elapsed - .65) / 6.8);
  const close = isCalm ? 0 : smooth((doubt + 1.7) / 10.1);
  const reading = Math.max(height * .965, (half * 2 - 3.6) / aspect);
  const study = Math.max(19.2, (half * 2 - 5.3) / aspect);
  return {
    x: mix(-half * (2 - spread) * (1 - across), word.x * .16, close),
    y: mix(y, word.y, close),
    view: mix(mix(opening, reading, across), study, close),
    lean: isCalm ? 0 : mix(.18, .046, across) * (1 - close),
  };
}

// All distances below are in em on the flat sheet. Light and wear belong
// to the material, so they remain registered as the camera gets closer.
export const DESK = `
uniform vec4 binding, sun, starlingAt;
uniform sampler2D engraving, branches, passage;
float roundRect(vec2 p, vec2 span, float r) {
  vec2 q = abs(p) - span + r;
  return length(max(q, vec2(0.))) + min(max(q.x, q.y), 0.) - r;
}
vec3 oldBook(vec3 base, vec2 p) {
  if (sun.x <= 0.) return base;
  float t = sun.y, w = binding.x, h = binding.y;
  vec2 page = p - vec2(-w, binding.z);
  float crease = abs(page.x);
  float left = 1. - smoothstep(-.03, .03, page.x);
  vec2 size = vec2(2. * w, .5 * h);
  float gutter = exp(-crease * .89);
  float bow = 1.3 * gutter + .38 * exp(-crease * .18);
  vec2 edge = page;
  edge.y *= 1. + bow / h;
  vec4 dust = texture2D(noise, p * .095);
  float d = roundRect(edge, size, .24) + .05 * (dust.r - .5);
  float aa = max(.035, fwidth(d));
  // The drawing lies across the fold from the first line of the text.
  vec2 plate = (page - vec2(-w, 0.)) / vec2(binding.w, binding.w * 1.2) + .5;
  vec4 picture = texture2D(engraving, plate);
  float inside = min(min(plate.x, 1. - plate.x), min(plate.y, 1. - plate.y));
  // A warm page with cool shade in the valley of the binding.
  float lower = .90 - .05 * page.y / h;
  vec3 colour = base * vec3(1.,.945,.849) * (lower + .055 * dust.b + .038 * dust.r);
  colour *= mix(vec3(1.), mix(vec3(.016), picture.rgb, .93), picture.a * step(0., inside));
  float foxing = smoothstep(.71,.95,dust.g) * exp(min(d,0.) * .16);
  colour *= 1. - vec3(.12,.28,.41) * foxing;
  colour *= 1. - .45 * gutter - .27 * exp(-crease * 8.) - .12 * left * exp(-crease * .13);
  colour += .05 * base * exp(-abs(crease - 3.4) * .85);
  colour *= 1. - .088 * exp(-abs(d) * 1.8);
  // A fine frame, double ruled at its foot and head. Keep it out of the
  // type on narrow pages.
  float rule = roundRect(page, vec2(size.x - 1.32, size.y - 1.24), .015);
  float line = 1. - smoothstep(.012,.012 + aa, abs(rule));
  colour *= 1. - vec3(.24,.34,.45) * line * smoothstep(1.6,4.2,crease);
  // Two boards bound in moss-green linen, deckled paper and a silk
  // marker. The offset of each layer follows the light from the left.
  float stack = roundRect(edge - vec2(.155,-.39), size + vec2(.25,.36), .32);
  float cover = roundRect(page - vec2(.29,-.58), size + vec2(.61,.67), .66);
  float shadow = roundRect(page - vec2(1.2,-1.7), size + vec2(.62,.67), .7);
  vec2 oak = p + vec2(.2, 1.) * (dust.b - .5) * .27;
  float rings = texture2D(noise, oak * vec2(.004,.069)).r;
  float grain = texture2D(noise, oak * vec2(.017,.42) + rings * .21).g;
  vec3 desk = vec3(.151,.070,.035) * (.44 + .55 * rings + .47 * grain + .26 * dust.b);
  desk *= (.42 + .58 * smoothstep(-2.,4., shadow)) * (.56 + .44 * smoothstep(-.2,.9,cover));
  vec3 cloth = vec3(.032,.122,.098) * (.61 + .55 * dust.a + .43 * exp(-abs(cover) * 6.));
  desk = mix(desk, cloth, 1. - smoothstep(-aa,aa,cover));
  vec3 layers = vec3(.58,.47,.32) * (.77 + .071 * sin(stack * 52. + 2. * dust.r) * (1. - smoothstep(.045,.15,aa)));
  desk = mix(desk, layers, 1. - smoothstep(-aa,aa,stack));
  float ribbon = page.x + 1.74 + .28 * (page.y + size.y);
  float tail = -page.y - size.y + .75 * abs(ribbon);
  float thread = step(0., -page.y) * (1. - smoothstep(.62-aa,.62+aa,abs(ribbon))) * (1. - smoothstep(3.41-aa,3.41+aa,tail));
  desk = mix(desk, vec3(.49,.13,.048) * (.7 + .28 * dust.a + .6 * smoothstep(.42,.54,abs(ribbon))), thread);
  colour = mix(desk, colour, 1. - smoothstep(-aa, aa, d));
  // The window and the branches are projected across the whole spread.
  vec2 sky = page / max(h * 1.5, 65.) + vec2(.56, .48);
  sky.x += .014 * sin(t * .93 + sky.y * 8.) + .009 * sin(t * 1.55 + 5. * sky.x);
  sky.y += .011 * sin(t * 1.23 + sky.x * 6.);
  float leaves = textureLod(branches, sky, 3.9).a;
  vec2 sunbeam = mat2(.88,-.475,.475,.88) * (page + vec2(5. + 1.6 * sin(t * .32),-1.));
  float frame = 1. - smoothstep(.1, 4., min(abs(sunbeam.x + 19.), abs(sunbeam.y - 14.)));
  float rays = .68 + .28 * smoothstep(-40., 25., sunbeam.x);
  float murmur = 0.;
  if (sun.z > 0.) {
    vec2 uv = (p - starlingAt.xy) / 86. + vec2(.5);
    murmur = textureLod(passage,uv,1.26).a;
  }
  float shade = min(.92, .18 * frame + .54 * leaves + .49 * murmur);
  vec3 daylight = mix(vec3(.48,.57,.72), vec3(1.12,1.04,.91), rays);
  colour *= daylight * (1. - vec3(.96,.81,.62) * shade);
  // The reflected sun reaches just the word the narrator has picked.
  vec2 spot = (p - starlingAt.xy) / vec2(starlingAt.z + .7,.94);
  float amber = exp(-dot(spot,spot)) * sun.w;
  colour = colour * (1. - amber * vec3(.04,.19,.44)) + vec3(.31,.14,.012) * amber;
  return mix(base, colour, sun.x);
}`;
