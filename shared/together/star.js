import { dusk } from "./dusk.js";
import { sound } from "./sound.js";
// The light that goes through all works. It lies over the page, so it does not matter what a work is drawn with.
import { clamp, isCalm, mix, smoother } from "./film.js";

const night = Object.assign(document.createElement("div"), { id: "together-night" });
const star = Object.assign(document.createElement("img"), { id: "together-star", src: "star.webp", alt: "", draggable: false });
document.body.append(night, star);
dusk(night);

/** Where the star stands at the beginning and the end of every work, in pixels. size is its height from tip to tip. */
export const home = () => ({ x: innerWidth / 2, y: innerHeight * 0.42, size: Math.min(innerWidth, innerHeight) * 0.3 });

/** The star of the page, which was there before the film. It goes as soon as this one shines in its place. */
let waiting = document.querySelector("#together-wait");
function relieve() {
  const old = waiting;
  waiting = null;
  if (!old) return;
  old.style.opacity = 0;
  setTimeout(() => old.remove(), 500);
}

let at = { ...home(), light: 0, turn: 0 };
/** Puts the star somewhere by hand: x, y, size in pixels, light from 0 to 1, turn in radians. */
export function place(next) {
  at = { ...at, ...next };
  // The picture has some air around the tips.
  star.style.transform = `translate(${at.x}px, ${at.y}px) rotate(${at.turn}rad) scale(${Math.max(0.0001, at.size / 86)})`;
  star.style.opacity = at.light;
  star.style.visibility = at.light > 0.003 ? "visible" : "hidden";
  if (waiting && at.light > 0.97) relieve();
}
place({});
const between = (from, to, k, bend) => {
  const arc = Math.sin(k * Math.PI) * bend;
  return { x: mix(from.x, to.x, k) + arc * (to.y - from.y) * 0.35, y: mix(from.y, to.y, k) - arc * Math.abs(to.x - from.x) * 0.35, size: from.size * (to.size / from.size) ** k };
};

/**
 * The first moments of a work: the star alone in the dark, then it flies to its place in the picture and is gone into it, while the dark lifts.
 * `to` is a point { x, y, size } or a function that gives one, asked in every step, so it can follow something that moves.
 */
export async function opening(film, { to = home, hold = 1.0, seconds = 1.7, bend = 0.6, stays = false } = {}) {
  void sound.shore();
  // Whoever had to wait for the film has seen the star long enough.
  if (performance.now() > 3500) hold *= 0.3;
  const target = () => (typeof to === "function" ? to() : to);
  await film.during(0.5, (k) => place({ ...home(), light: k, turn: 0, size: home().size * mix(0.86, 1, smoother(k)) }));
  await film.during(hold, (k) => place({ ...home(), light: 1, size: home().size * (1 + Math.sin(k * Math.PI) * (isCalm ? 0 : 0.05)) }));
  await film.during(isCalm ? 0.9 : seconds, (k) => {
    const e = smoother(k);
    place({ ...between(home(), target(), isCalm ? (k < 0.5 ? 0 : 1) : e, bend), light: isCalm ? Math.abs(k * 2 - 1) : 1, turn: isCalm ? 0 : e * Math.PI * 0.5 });
    night.style.opacity = 1 - smoother(clamp((k - 0.25) / 0.75));
  });
  night.style.opacity = 0;
  if (!stays) await film.during(0.5, (k) => place({ ...target(), light: 1 - k }));
}

/** The last moments: the star comes out of the picture at `from`, goes to its place, and it gets dark around it. */
export async function closing(film, { from = home, seconds = 2.2, bend = -0.5 } = {}) {
  void sound.shore(true);
  const start = typeof from === "function" ? from() : from;
  await film.during(0.6, (k) => place({ ...start, light: smoother(k), turn: 0 }));
  await film.during(isCalm ? 1 : seconds, (k) => {
    const e = smoother(k);
    place({ ...between(start, home(), isCalm ? (k < 0.5 ? 0 : 1) : e, bend), light: isCalm ? Math.abs(k * 2 - 1) : 1, turn: isCalm ? 0 : e * Math.PI * 0.5 });
    night.style.opacity = smoother(clamp(k / 0.8));
  });
  place({ ...home(), light: 1, turn: 0 });
  night.style.opacity = 1;
}

/** Without the opening, for a work that is opened at a spot in the middle. */
export function skip() {
  relieve();
  night.style.opacity = 0;
  place({ light: 0 });
}
