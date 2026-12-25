// Words that belong to a thing in the picture: `put` says where the thing is, `lines` what stands there, read again when the language changes.
import { clamp } from "../../shared/together/film.js";

const labels = [];
export function fill({ box, lines }) {
  box.replaceChildren(...lines().map((text, i) => Object.assign(document.createElement(i ? "small" : "b"), { textContent: text })));
}
export function label(put, lines, className = "") {
  const box = Object.assign(document.createElement("p"), { className: `tag ${className}` });
  document.body.append(box);
  const one = { box, put, lines };
  labels.push(one);
  fill(one);
  lay();
  requestAnimationFrame(() => requestAnimationFrame(() => one.isGone || box.classList.add("shown")));
  return one;
}
export function quiet(one) {
  if (!one || one.isGone) return;
  one.isGone = true;
  one.box.classList.remove("shown");
  setTimeout(() => (one.box.remove(), labels.splice(labels.indexOf(one), 1)), 700);
}
export function lay() {
  for (const { box, put } of labels) {
    const { x, y } = put();
    const half = box.offsetWidth / 2 + 12;
    box.style.transform = `translate(${clamp(x, half, Math.max(half, innerWidth - half))}px, ${y}px) translate(-50%, -50%)`;
  }
}
export const refill = () => labels.forEach(fill);
