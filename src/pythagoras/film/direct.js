// Direction: movements, pauses, sentences and impacts. The script of each scene is written with these.
import * as THREE from "three";
import { snd } from "./sound.js";
import { $, add, calm, eye, L, scene } from "./stage.js";
import { onSpeak, t } from "./words.js";

/** What runs at this moment. `gate` is what the hands have to do before the film goes on. */
export const now = { moves: [], waits: [], gate: null, scene: 0 };

export const io = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const out = (t) => 1 - (1 - t) ** 4;
export const inn = (t) => t ** 3;
export const lin = (t) => t;
export const back = (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;

/** Moves the numbers of an object to others in d seconds. A new move of the same number replaces the old one. */
export const to = (object, goal, d = 1, ease = io) =>
  new Promise((done) => {
    const names = Object.keys(goal);
    now.moves = now.moves.filter((move) => move.object !== object || !names.some((name) => name in move.goal));
    now.moves.push({ object, goal, from: Object.fromEntries(names.map((name) => [name, object[name]])), d, at: 0, ease, done });
  });
export const shot = (goal, d = 2.5, ease = io) => to(eye, goal, d, ease);
export const sleep = (d, isLine) => new Promise((done) => now.waits.push({ left: d, done, isLine }));

/** Goes on without waiting for the sentence to be read. */
export function skip() {
  const line = now.waits.find(({ isLine }) => isLine);
  if (line) line.left = Math.min(line.left, 0.05);
}

/** A jump empties everything. Scenes that were waiting then never go on. */
export function clear() {
  Object.assign(now, { moves: [], waits: [], gate: null });
}

export function advance(dt) {
  for (const move of [...now.moves]) {
    if (!now.moves.includes(move)) continue;
    move.at = Math.min(1, move.at + dt / move.d);
    const k = move.ease(move.at);
    for (const name in move.goal) move.object[name] = move.from[name] + (move.goal[name] - move.from[name]) * k;
    if (move.at < 1) continue;
    now.moves = now.moves.filter((other) => other !== move);
    move.done();
  }
  for (const wait of [...now.waits]) {
    if ((wait.left -= dt) > 0) continue;
    now.waits = now.waits.filter((other) => other !== wait);
    wait.done();
  }
}

const line = $("#say");
let said;

/** Writes words one after the other. `r:`, `b:` and `g:` before a word colour it, `_` keeps words together. */
function write(text) {
  line.replaceChildren(
    ...text.split(" ").map((word, i) => {
      const [, colour, rest] = /^(?:([rbg]):)?(.*)/.exec(word);
      const span = document.createElement("span");
      if (colour) span.className = colour;
      span.style.setProperty("--i", i);
      span.textContent = `${rest.replaceAll("_", " ")} `;
      return span;
    }),
  );
}

/** Says a sentence from words.js and waits until it is read, or for d seconds. With 0 it stands until hush(). */
export function say(name, d, ...values) {
  said = () => t(name, ...values);
  line.classList.remove("out");
  write(said());
  return d === 0 ? Promise.resolve() : sleep(d ?? Math.max(1.7, 1 + said().length * 0.05), true);
}
export const hush = () => {
  said = undefined;
  line.classList.add("out");
};
onSpeak(() => said && write(said()));

const large = $("#big");
/** Shows something large at the top, or takes it away with null. */
export function big(html, className = "") {
  large.style.opacity = html === null ? 0 : 1;
  if (html === null) return;
  large.className = className;
  large.innerHTML = html;
}

const wave = new THREE.Mesh(
  new THREE.PlaneGeometry(2, 2),
  new THREE.ShaderMaterial({
    ...add,
    depthTest: false,
    uniforms: { o: { value: 0 } },
    vertexShader:
      "varying vec2 q;void main(){q=position.xy;vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.);v.xy+=q*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*v;}",
    fragmentShader: "varying vec2 q;uniform float o;void main(){float d=length(q);gl_FragColor=vec4(1.,.8,.5,o*.5*exp(-pow((d-.86)*26.,2.)));}",
  }),
);
wave.frustumCulled = false;
scene.add(wave);

/** An impact: sound, light, a ring of dust, and a push in the hand. */
export function hit(v = 1) {
  snd.boom(v);
  if (!calm) {
    eye.shake = 0.09 * v;
    L.flash.value = 0.5 * v;
    to(L.flash, { value: 0 }, 0.9, out);
    L.ab.value = 0.035 * v;
    to(L.ab, { value: 0 }, 1.1, out);
  }
  wave.scale.setScalar(0.01);
  wave.material.uniforms.o.value = 1;
  to(wave.scale, { x: 9, y: 9, z: 9 }, 1.3, out);
  to(wave.material.uniforms.o, { value: 0 }, 1.3, out);
  if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(30);
}
