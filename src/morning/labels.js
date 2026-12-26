// What stands in the picture as writing: names beside the things, first the question of a line, then the tool that answers it.
import { clamp } from "../../shared/together/film.js";
import { THREE } from "../../shared/together/valley.js";

const element = (tag, className = "", text = "") => Object.assign(document.createElement(tag), { className, textContent: text });
const all = new Set();
const v = new THREE.Vector3();
/** Where a thing in the valley is on the page. at(v) puts its place into v. */
export const over = (valley, at) => () => {
  at(v);
  return valley.project(v.x, v.y, v.z);
};
const fill = ({ box, text, isPair }) => {
  const [first, second, more] = text();
  if (isPair) {
    const tool = element("b");
    tool.append(element("i", "", "→"), ` ${second}`);
    box.replaceChildren(element("span", "", first), tool, ...(more ? [element("small", "", more)] : []));
  } else box.replaceChildren(element("b", "", first), ...(second ? [element("small", "", second)] : []));
};
/**
 * put() says where the thing is, text() what stands there and is read again when the language changes. The label stands `up` pixels over it, `side` moves it
 * by half its own width. A pair waits for show() until its second half is seen.
 */
export function label(put, text, { up = 0, side = 0, className = "" } = {}) {
  const isPair = /^(stone|words|money|fast|cash|work|learn)$/.test(text.key);
  const box = element("p", `label ${isPair ? "pair" : ""} ${className}`);
  document.body.append(box);
  const one = { box, put, text, up, side, isPair };
  all.add(one);
  fill(one);
  requestAnimationFrame(() => requestAnimationFrame(() => one.isGone || box.classList.add("shown")));
  return one;
}
/** The answer appears beside the question. */
export const show = (one) => one.box.classList.add("answered");
export const relabel = () => all.forEach(fill);
/** Takes labels away, all of them when none is named. */
export function quiet(...some) {
  for (const one of some.length ? some : all) {
    if (one.isGone) continue;
    one.isGone = true;
    one.box.classList.replace("shown", "gone") || one.box.classList.add("gone");
    setTimeout(() => (one.box.remove(), all.delete(one)), 450);
  }
}
export function layLabels({ W, H, isTall }, dark = 0) {
  // The steps stay free above, the narrator below.
  const [top, low] = [isTall ? 118 : 62, H * (isTall ? 0.62 : H < 500 ? 0.6 : 0.7)];
  for (const { box, put, up, side, isGone } of all) {
    // At a cut, the old labels belong to the old camera. Let them fade
    // in place and retire them in the dark before the new lens opens.
    if (isGone && dark > 0.96) box.hidden = true;
    box.style.filter = dark > 0 ? `opacity(${(1 - dark).toFixed(3)})` : "";
    if (isGone) continue;
    const at = put();
    const [w, h] = [box.offsetWidth, box.offsetHeight];
    const x = clamp(at.x + (side * w) / 2 - w / 2, 10, Math.max(10, W - w - 10));
    box.style.transform = `translate(${x.toFixed(1)}px, ${clamp(at.y - up - h, top, low - h).toFixed(1)}px)`;
  }
}

/** The contract, with both names written under it. The line of a pen is made up like the two who sign. */
const PENS = ["M4 24C10 4 17 3 15 20 14 30 21 24 27 12 30 6 32 22 36 20 42 17 40 9 46 13 52 18 48 24 56 20 66 14 68 6 73 10 78 15 70 26 80 22 90 17 96 14 116 16", "M8 7C4 20 6 28 16 25 24 22 22 14 12 16 M14 6C24 3 30 5 28 9 M34 5C31 16 30 24 35 23 41 21 42 13 45 14 48 16 43 24 49 22 56 18 55 12 60 14 65 17 60 24 68 21 82 14 92 22 114 9"];
const sheet = element("div");
sheet.id = "contract";
sheet.hidden = true;
document.body.append(sheet);
export const contract = {
  show({ title, what, names }) {
    sheet.replaceChildren(element("small", "", title), element("b", "", what), ...names.map((name, i) => {
      const row = element("p");
      row.innerHTML = `<svg viewBox="0 0 120 32" aria-hidden="true"><path pathLength="1" d="${PENS[i]}"/></svg>`;
      row.append(element("span", "", name));
      return row;
    }));
    sheet.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => sheet.classList.add("shown")));
  },
  hide: () => sheet.classList.remove("shown"),
};

/** The name, and under it the three steps with their tools. */
export function makeSum(text) {
  const box = element("div");
  box.id = "sum";
  box.append(element("h1", "", "bitsperity"), ...text().map(([what, tools]) => {
    const one = element("p");
    one.append(element("span", "", what), element("b", "", tools));
    return one;
  }));
  document.body.append(box);
  requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add("shown")));
  return {
    async tell(film, ring) {
      for (const [i, one] of [...box.querySelectorAll("p")].entries()) {
        one.classList.add("shown");
        ring(i);
        await film.wait(0.7);
      }
    },
    hide() {
      box.classList.replace("shown", "gone");
      setTimeout(() => box.remove(), 700);
    },
  };
}
