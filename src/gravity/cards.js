// What stands in the picture as writing: names beside the people and things, the website, the pictures of the app, and the good name on its key.
import { clamp } from "../../shared/together/film.js";
import { scrawl } from "./signatures.js";

const element = (tag, className = "", text = "") => Object.assign(document.createElement(tag), { className, textContent: text });
export const pen = (event, size = "") => `<svg class="pen ${size}" viewBox="0 0 122 34" aria-hidden="true"><path pathLength="1" d="${scrawl(event)}"/></svg>`;

// ---------------------------------------------------------------------------------------------------------------- names

const tags = new Set();
/**
 * A few words that belong to a thing: `put` says where the thing is on the page, `lines` what stands there. grow: where the words lie seen from there,
 * [-0.5, -1] is over it and [-0.5, 0] below it.
 */
export function tag(film, put, lines, { className = "", grow = [-0.5, -1], event } = {}) {
  const box = element("p", `tag ${className}`);
  [lines()].flat().forEach((text, i) => box.append(element(i ? "small" : "b", "", text)));
  if (event) box.insertAdjacentHTML("beforeend", pen(event));
  document.body.append(box);
  const one = { box, put, lines, grow, isGone: false };
  tags.add(one);
  layTags(film);
  requestAnimationFrame(() => requestAnimationFrame(() => one.isGone || box.classList.add("shown")));
  return one;
}
export function quiet(...all) {
  for (const one of all) {
    if (!one || one.isGone) continue;
    one.isGone = true;
    one.box.classList.remove("shown");
    setTimeout(() => (one.box.remove(), tags.delete(one)), 600);
  }
}
export function layTags({ W, H }) {
  for (const { box, put, grow } of tags) {
    const { x, y } = put();
    const [w, h] = [box.offsetWidth, box.offsetHeight];
    box.style.transform = `translate(${clamp(x + w * grow[0], 10, Math.max(10, W - w - 10)).toFixed(1)}px, ${clamp(y + h * grow[1], 8, H - h - 8).toFixed(1)}px)`;
  }
}

// ---------------------------------------------------------------------------------------------------------------- the website

const COATS = ["#8a4b2c", "#17605a", "#b0741a"];
export const site = Object.assign(element("div"), { id: "site" });
document.body.append(site);
export function writeSite({ name, people }) {
  const bar = element("p", "bar");
  bar.append(element("i"), element("i"), element("i"), element("b", "", name));
  site.replaceChildren(bar, ...people.map(([who, what], i) => {
    const row = element("div", `row${i === 1 ? " hers" : ""}`);
    const face = element("span", "face", who[0]);
    face.style.background = COATS[i];
    const text = element("p");
    text.append(element("b", "", who), element("small", "", what));
    row.append(face, text, element("span", "stars", "★★★★★"));
    return row;
  }));
}

// ---------------------------------------------------------------------------------------------------------------- the search

export const find = Object.assign(element("div"), { id: "find" });
document.body.append(find);
export function writeFind({ name, title, by }) {
  const row = element("div", "hit");
  const text = element("p");
  text.append(element("b", "", title), element("small", "", by));
  row.append(Object.assign(element("img"), { src: "shots/bridge.webp", alt: "" }), text);
  const box = element("p", "box");
  box.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg><span></span><i></i>`;
  find.replaceChildren(element("p", "bar", name), box, row);
}

// ---------------------------------------------------------------------------------------------------------------- the app

export const shot = Object.assign(element("canvas"), { id: "shot" });
shot.setAttribute("role", "img");
/** The picture is there at once: it was loaded and unpacked long before. */
export function showShot(image, what) {
  Object.assign(shot, { width: image.naturalWidth, height: image.naturalHeight });
  shot.getContext("2d").drawImage(image, 0, 0);
  shot.setAttribute("aria-label", what);
}
export const marks = Object.assign(element("div"), { id: "marks" });
document.body.append(shot, marks);
/** A line under the picture: whose signature it is, and the signature. It writes itself when it gets the class `written`. */
export function mark(text, event, side) {
  const box = element("p", `mark ${side}`);
  box.innerHTML = pen(event);
  box.append(element("small", "", text));
  marks.append(box);
  requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add("written")));
  return box;
}

// ---------------------------------------------------------------------------------------------------------------- the good name

export const good = Object.assign(element("div"), { id: "good" });
good.innerHTML = `<div class="key"><svg viewBox="0 0 200 76" aria-hidden="true"><defs><linearGradient id="gold" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="#ffeab8"/><stop offset=".45" stop-color="#f2b044"/><stop offset="1" stop-color="#9a5410"/></linearGradient></defs>
<path fill="url(#gold)" fill-rule="evenodd" d="M38 4c19 0 34 12 37 28h106l11 7-11 7h-7v15h-9V50h-8v9h-9v-9H75C71 65 57 74 38 74 17 74 3 59 3 39S17 4 38 4Zm-8 23a12 12 0 1 0 0 24 12 12 0 0 0 0-24Z"/></svg><b></b></div><span class="thread"></span><div class="copies"><p></p><p></p><p></p></div><div class="plate"><small class="about"></small><b class="word"></b><q></q><span class="sig"></span><em></em></div><small class="many"></small>`;
document.body.append(good);
export const goodPart = (name) => good.querySelector(name);
export function writeGood(words, event) {
  const of = words.of;
  goodPart(".key b").textContent = of("elifKey");
  goodPart(".about").textContent = of("about");
  goodPart(".word").textContent = of("positive");
  goodPart("q").textContent = of("why");
  goodPart(".sig").innerHTML = pen(event) + `<small></small>`;
  goodPart(".sig small").textContent = of("signedNora");
  goodPart("em").textContent = of("unfit");
  goodPart(".many").textContent = of("copies");
}
