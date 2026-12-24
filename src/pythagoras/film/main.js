// The film: its scenes in order, the clock that drives them, and what it tells Ascent.
import { cloud, dust } from "./cloud.js";
import { theCut } from "./cut.js";
import { advance, big, clear, hush, now } from "./direct.js";
import { theEarth } from "./earth.js";
import { theFinale } from "./finale.js";
import { theFlight, warp } from "./flight.js";
import { clamp, resample, SHAPES } from "./geo.js";
import { drawRing, ptr } from "./hands.js";
import { theRope } from "./rope.js";
import { listenToShape, setShape, theSand } from "./sand.js";
import { snd } from "./sound.js";
import { $, calm, cam, comp, drawSets, eye, G, H, L, rnd, show, size, soften, V3, W } from "./stage.js";
import { theStar } from "./star.js";
import { theTree } from "./tree.js";
import { onSpeak, speak, t } from "./words.js";

/** Each scene by the name its bookmark has. The names stay, because comments carry them. */
const FILM = { star: theStar, rope: theRope, sand: theSand, cut: theCut, tree: theTree, earth: theEarth, time: theFlight, finale: theFinale };
const NAMES = Object.keys(FILM);

let run = 0;
async function play(from, given) {
  const mine = ++run;
  for (let i = from; i < NAMES.length; i++) {
    if (i === from) reset();
    now.scene = i;
    if (NAMES[i] !== "earth") cloud.rotation.y = 0;
    mark(NAMES[i]);
    await FILM[NAMES[i]](i === from ? given : undefined);
    if (mine !== run) return;
  }
  // Ascent goes on to the next work of a playlist now, so the last picture has stood for a while.
  tell("finished");
  $("#end").hidden = false;
}

function reset() {
  clear();
  big(null);
  hush();
  $("#end").hidden = true;
  Object.assign(eye, { roll: 0, fov: 45, shake: 0, drift: 1, fit: 1 });
  for (const name of ["ab", "zoom", "flash", "dark"]) L[name].value = 0;
  dust.squeeze.value = dust.spin.value = 0;
  dust.o.value = 1;
  show();
}

// What the film tells Ascent. Outside of Ascent there is nobody to tell, and it runs all the same.
const tell = (what, ...values) => globalThis.ascent?.[what](...values).catch((error) => console.warn(error.message));
const mark = (spot) => tell("bookmark", spot);

// A spot holds 200 characters, so a shape becomes 44 points of two times two signs.
const POINTS = 44;
const write = (value, from, to) => Math.round(((value - from) / (to - from)) * 1295).toString(36).padStart(2, "0");
const read = (text, from, to) => from + (parseInt(text, 36) / 1295) * (to - from);
listenToShape((shape, th) => {
  const points = shape === SHAPES.square || shape === SHAPES.heart ? [] : resample(shape, POINTS);
  mark(points.length ? `sand-${write(th, 0, 3)}${points.map(([x, y]) => write(x, -0.2, 1.2) + write(y, 0, 1)).join("")}` : "sand");
});

/** Anybody can write a spot into a comment, so nothing in it is taken for granted. */
function go(spot) {
  const [name, drawn = ""] = spot.split("-");
  if (!(name in FILM)) return play(0);
  const [angle, ...rest] = drawn.match(/[0-9a-z]{2}/g) ?? [];
  if (name !== "sand" || rest.length !== POINTS * 2) return play(NAMES.indexOf(name));
  const shape = Array.from({ length: POINTS }, (_, i) => [read(rest[i * 2], -0.2, 1.2), read(rest[i * 2 + 1], 0, 1)]);
  return play(NAMES.indexOf(name), { shape, th: clamp(read(angle, 0, 3), 0.45, 2.7) });
}

function look() {
  const isPortrait = W < H;
  const isWide = NAMES[now.scene] === "rope" || NAMES[now.scene] === "finale";
  const fit = isPortrait ? clamp(((1.02 * H) / W) * 0.72 * (isWide ? 0.62 : 1), 1, 2.3) * eye.fit : 1;
  const drift = calm ? 0 : eye.drift;
  const from = new V3(eye.x - eye.lx, eye.y - eye.ly, eye.z - eye.lz).multiplyScalar(fit);
  const far = from.length();
  from.applyAxisAngle(new V3(0, 1, 0), (Math.sin(G.t.value * 0.23) + ptr.mx) * 0.05 * drift);
  from.y += (Math.sin(G.t.value * 0.31) - ptr.my) * 0.025 * drift * far;
  const shake = () => (rnd() - 0.5) * eye.shake * Math.min(far, 14) * 0.35;
  cam.position.set(eye.lx + from.x + shake(), eye.ly + from.y + shake(), eye.lz + from.z);
  // Whoever asked for less motion gets the same pictures without the tilting and the rushing.
  const roll = calm ? 0 : eye.roll;
  const fov = calm ? clamp(eye.fov, 38, 60) : eye.fov;
  cam.up.set(Math.sin(roll), Math.cos(roll), 0);
  cam.lookAt(eye.lx, eye.ly, eye.lz);
  cam.fov = isPortrait && warp.visible ? Math.min(125, fov * 1.25) : fov;
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
}

function tick(dt) {
  G.t.value += dt;
  L.t.value = G.t.value % 60;
  eye.shake *= Math.exp(-dt * 4.5);
  advance(dt);
  now.gate?.frame(dt);
  drawRing();
  drawSets(dt);
  look();
}

let last = performance.now();
let frames = 0;
let mean = 0;
let byHand = false;
function frame(time) {
  if (byHand) return;
  const dt = (time - last) / 1000;
  last = time;
  tick(Math.min(0.05, dt));
  comp.render();
  if (++frames > 60 && dt < 0.5) {
    mean = mean * 0.95 + dt * 0.05;
    if (mean > 0.026) {
      soften();
      mean = frames = 0;
    }
  }
  requestAnimationFrame(frame);
}

let isLoud = true;
const label = () => {
  $("#snd").textContent = t(isLoud ? "soundOff" : "soundOn");
  $("#end button").textContent = t("onceMore");
};
$("#snd").onclick = () => {
  isLoud = snd.toggle();
  label();
};
$("#end button").onclick = () => play(0);
onSpeak(label);
if (globalThis.ascent) ascent.onLanguages(speak);
else speak(navigator.languages);

addEventListener("resize", size);
size();
setShape(SHAPES.square);
await Promise.race([document.fonts.load("800 40px Archivo"), new Promise((done) => setTimeout(done, 1500))]);
globalThis.ascent?.onSpot(go);
if (run === 0) play(0);
requestAnimationFrame(frame);

/** For taking pictures: runs the film faster than the clock and stops at once. */
globalThis.film = {
  go,
  now,
  async run(seconds) {
    byHand = true;
    for (let at = 0; at < seconds; at += 0.04) {
      tick(0.04);
      for (let i = 0; i < 8; i++) await undefined;
    }
    comp.render();
    // Fading takes real time, and it begins with the next frame.
    for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
  },
};
