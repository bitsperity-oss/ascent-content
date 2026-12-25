// Words in the picture. They follow the thing they name and never leave the window.
import { clamp } from "../../../shared/together/film.js";

export function createLabels(film, eye) {
  const all = new Set();
  const isLow = () => film.H < 500 && !film.isTall;
  const labels = {
    isLow,
    /** put: () => { x, y } in pixels. say: () => { b, small, bar }. A bar from 0 to 1 shows how much there is. */
    add(put, say, className = "") {
      const box = Object.assign(document.createElement("div"), { className: `name ${className}` });
      const [b, bar, small] = ["b", "i", "small"].map((tag) => document.createElement(tag));
      box.append(b, bar, small);
      document.body.append(box);
      const one = { box, put, say, b, bar, small, isGone: false };
      all.add(one);
      labels.lay();
      requestAnimationFrame(() => requestAnimationFrame(() => one.isGone || box.classList.add("shown")));
      return one;
    },
    drop(...some) {
      for (const one of some.flat()) {
        if (!one || one.isGone) continue;
        one.isGone = true;
        one.box.classList.remove("shown");
        setTimeout(() => (one.box.remove(), all.delete(one)), 500);
      }
    },
    clear() {
      for (const one of all) (one.isGone = true), one.box.remove(), all.delete(one);
    },
    lay() {
      for (const one of all) {
        const { b = "", small = "", bar } = one.say();
        if (one.text !== b + small) {
          one.text = b + small;
          one.b.textContent = b;
          one.small.textContent = small;
          one.small.hidden = !small;
          one.half = 0;
        }
        one.bar.hidden = bar === undefined;
        if (bar !== undefined) one.bar.style.setProperty("--is", clamp(bar, 0, 1.6).toFixed(3));
        one.half ||= one.box.offsetWidth / 2 + 8;
        one.high ||= one.box.offsetHeight / 2 + 8;
        const { x, y } = one.put();
        one.box.style.transform = `translate(${clamp(x, one.half, Math.max(one.half, film.W - one.half)).toFixed(1)}px, ${Math.max(y, one.high).toFixed(1)}px) translate(-50%, -50%)`;
      }
    },
    /** A place in the world, moved by some pixels of a screen that is 800 high. */
    at: (place, dx = 0, dy = 0) => () => {
      const p = eye.on(typeof place === "function" ? place() : place);
      const unit = Math.min(film.W, film.H) / 800;
      return { x: p.x + dx * unit, y: p.y + dy * unit };
    },
    /** A place in the window itself, in parts of it. */
    spot: (x, y) => () => ({ x: film.W * x, y: film.H * y }),
  };
  return labels;
}
