// The labels of the case: strips of paper with a hole, as on evidence. Each follows the thing it belongs to.
import { clamp } from "../../shared/together/film.js";

const all = [];
let count = 0;
/** put() says where the thing is on the screen, lines() what stands on the label. up: it stands over the thing instead of under it. */
export function tag(put, lines, { kind = "", up = false } = {}) {
  const box = Object.assign(document.createElement("p"), { className: `tag ${kind} ${up ? "up" : ""}` });
  box.style.setProperty("--lean", `${[-1.4, 1, -0.7, 1.5][count++ % 4]}deg`);
  box.append(document.createElement("span"));
  document.body.append(box);
  const one = { box, put, lines, up };
  fill(one);
  all.push(one);
  // Asked for its size, so that the browser has seen it small before it grows.
  void box.offsetWidth;
  box.classList.add("shown");
  return one;
}
function fill({ box, lines }) {
  box.firstChild.replaceChildren(...lines().map((text, i) => Object.assign(document.createElement(i ? "small" : "b"), { textContent: text })));
}
export const refill = () => all.forEach(fill);
/** Writes something else on the same label. */
export function retag(one, lines, kind = "") {
  one.lines = lines;
  fill(one);
  one.box.className = `tag shown ${kind} ${one.up ? "up" : ""}`;
}
export function quiet(...some) {
  for (const one of some) {
    if (!one || one.isGone) continue;
    one.isGone = true;
    one.box.classList.remove("shown");
    setTimeout(() => (one.box.remove(), all.splice(all.indexOf(one), 1)), 500);
  }
}
export const quietAll = () => quiet(...all);
export function layTags(W) {
  for (const { box, put, up } of all) {
    const { x, y } = put();
    const half = box.offsetWidth / 2 + 10;
    box.style.transform = `translate(${clamp(x, half, Math.max(half, W - half)).toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, ${up ? "-100%" : "0"})`;
  }
}
