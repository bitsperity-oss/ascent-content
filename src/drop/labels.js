// What a thing in the picture is: words that stand next to it and go with it.
import { clamp } from "../../shared/together/film.js";

const labels = [];
/** put() gives { x, y, side } in pixels: side 0 stands over the point, 1 to the right of it, -1 to the left. lines() gives the text, the first line is the strong one. */
export function label(film, put, lines, className = "") {
  const box = Object.assign(document.createElement("p"), { className: `ask ${className}` });
  document.body.append(box);
  const one = { box, put, lines, film };
  labels.push(one);
  fill(one);
  lay(one);
  requestAnimationFrame(() => requestAnimationFrame(() => one.isGone || box.classList.add("shown")));
  return one;
}
export function fill(one) {
  const texts = one.lines().filter((text) => text !== undefined);
  if (one.box.childElementCount !== texts.length) one.box.replaceChildren(...texts.map((_, i) => document.createElement(i ? "small" : "b")));
  texts.forEach((text, i) => one.box.children[i].textContent !== text && (one.box.children[i].textContent = text));
}
export function quiet(...ones) {
  for (const one of ones) {
    if (!one || one.isGone) continue;
    one.isGone = true;
    one.box.classList.remove("shown");
    setTimeout(() => (one.box.remove(), labels.splice(labels.indexOf(one), 1)), 600);
  }
}
/** Something has just changed: the label answers with a blink. */
export function blink({ box }) {
  box.classList.remove("blink");
  void box.offsetWidth;
  box.classList.add("blink");
}
function lay({ box, put, film }) {
  const { x, y, side = 0 } = put();
  const wide = box.offsetWidth;
  const left = side > 0 ? x : side < 0 ? x - wide : x - wide / 2;
  box.style.transform = `translate(${clamp(left, 8, Math.max(8, film.W - wide - 8)).toFixed(1)}px, ${y.toFixed(1)}px) translateY(-50%)`;
}
export function layLabels() {
  for (const one of labels) {
    if (one.isLive) fill(one);
    lay(one);
  }
}
export const relabel = () => labels.forEach(fill);
