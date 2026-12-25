// Words that belong to a thing in the picture, and the two small cards. HTML, so that every language is sharp.
import { clamp } from "../../shared/together/film.js";

const labels = [];
/** `put(film)` says where the middle of the words stands, `lines()` what they say: first what it is, then more about it. */
export function label(put, lines, className = "") {
  const box = Object.assign(document.createElement("p"), { className: `tag ${className}` });
  document.body.append(box);
  const one = { box, put, lines };
  labels.push(one);
  fill(one);
  requestAnimationFrame(() => requestAnimationFrame(() => one.isGone || box.classList.add("shown")));
  return one;
}
function fill({ box, lines }) {
  box.replaceChildren(...lines().map((text, i) => Object.assign(document.createElement(i ? "small" : "b"), { textContent: text })));
}
/** Other words at the same thing. */
export function change(one, lines, className) {
  one.lines = lines;
  fill(one);
  if (className) one.box.classList.add(className);
}
export function quiet(...ones) {
  for (const one of ones) {
    if (!one || one.isGone) continue;
    one.isGone = true;
    one.box.classList.remove("shown");
    setTimeout(() => (one.box.remove(), labels.splice(labels.indexOf(one), 1)), 700);
  }
}
export function layLabels(film) {
  for (const { box, put } of labels) {
    const { x, y } = put(film);
    const half = box.offsetWidth / 2 + 14;
    box.style.transform = `translate(${clamp(x, half, Math.max(half, film.W - half))}px, ${y}px) translate(-50%, -50%)`;
  }
}
export const nameAgain = () => labels.forEach(fill);

const make = (tag, className, ...children) => {
  const one = Object.assign(document.createElement(tag), { className });
  one.append(...children);
  return one;
};
/** A card of the film: the app in which the relay is added, or what lies in the relay. A finger of light presses `.press` on it; it is a picture, nothing to touch. */
export function card(className, ...children) {
  const box = make("div", `card ${className}`, ...children);
  document.body.append(box);
  requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add("shown")));
  return box;
}
export { make };
export async function press(film, box) {
  const it = box.querySelector(".press");
  it.classList.add("aimed");
  await film.wait(0.55);
  it.classList.add("pressed");
  await film.wait(0.3);
  it.classList.remove("aimed", "pressed");
}
export function putAway(box) {
  box.classList.remove("shown");
  setTimeout(() => box.remove(), 700);
}
