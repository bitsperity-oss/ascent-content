// What can be read in the picture: names, the card with the word, the page of the book and the phone.
// Each hangs on a point of the picture and follows it. const one = hang("name", () => point, { text: () => words.of("ida") });
import { sha256 } from "@noble/hashes/sha2.js";
import { clamp } from "../../shared/together/film.js";

const place = document.querySelector("#papers");
const hung = new Set();

/** The picture of a code, as phones read them. It is only drawn: its dots come from the lock of the payment, but no phone could read it. */
export const picture = Object.assign(document.createElement("canvas"), { width: 290, height: 290 });
export function drawCode(lock) {
  const pen = picture.getContext("2d");
  const [n, dot, edge] = [25, 10, 20];
  const bits = [0, 1, 2].flatMap((i) => [...sha256(Uint8Array.of(i, ...lock))]);
  pen.fillStyle = "#fbf4e4";
  pen.fillRect(0, 0, 290, 290);
  pen.fillStyle = "#15172a";
  const put = (x, y, w = 1, h = w) => pen.fillRect(edge + x * dot, edge + y * dot, w * dot, h * dot);
  const isEye = (x, y) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
  for (let i = 0; i < n * n; i++) {
    const [x, y] = [i % n, Math.floor(i / n)];
    if (!isEye(x, y) && (bits[(i >> 3) % bits.length] >> (i & 7)) & 1) put(x, y);
  }
  for (const [x, y] of [[0, 0], [n - 7, 0], [0, n - 7]]) {
    put(x, y, 7);
    pen.fillStyle = "#fbf4e4";
    put(x + 1, y + 1, 5);
    pen.fillStyle = "#15172a";
    put(x + 2, y + 2, 3);
  }
}

/** The sign on the locks: a flower whose petals, turns and colours come from the lock itself, the SHA-256 of the word. */
export const emblem = Object.assign(document.createElement("canvas"), { width: 256, height: 256 });
export function drawEmblem(lock) {
  const pen = emblem.getContext("2d");
  const petals = 5 + (lock[0] % 4);
  const [dark, light] = [["#3b2a86", "#e8663c"], ["#8c1f3f", "#2f7f8f"], ["#17577a", "#e0912c"], ["#26603f", "#b8417c"]][lock[1] % 4];
  const [wide, point] = [22 + (lock[2] % 12), 0.35 + (lock[3] / 255) * 0.4];
  pen.fillStyle = "#fbf1da";
  pen.fillRect(0, 0, 256, 256);
  pen.translate(128, 128);
  for (let i = 0; i < petals; i++) {
    pen.rotate((Math.PI * 2) / petals);
    pen.fillStyle = dark;
    pen.beginPath();
    pen.moveTo(0, -16);
    pen.bezierCurveTo(wide * 1.6, -100 * point, wide, -98, 0, -106);
    pen.bezierCurveTo(-wide, -98, -wide * 1.6, -100 * point, 0, -16);
    pen.fill();
  }
  pen.fillStyle = "#fbf1da";
  pen.beginPath();
  pen.arc(0, 0, 38, 0, 7);
  pen.fill();
  pen.fillStyle = light;
  pen.beginPath();
  pen.arc(0, 0, 27, 0, 7);
  pen.fill();
  pen.setTransform(1, 0, 0, 1, 0, 0);
}

const make = (tag, className, textContent = "") => Object.assign(document.createElement(tag), { className, textContent });
/**
 * Hangs something up. at: gives { x, y, k }, k is how large it is. text: gives the words, asked again when the language changes.
 * build(box, fill): for papers with more than one line in them; fill(element, text) keeps an element filled.
 */
export function hang(kind, at, { text, build, lean = 0, late = 0 } = {}) {
  const box = make("div", `paper ${kind}`);
  const inner = make("div", "in");
  inner.style.setProperty("--lean", `${lean}deg`);
  box.append(inner);
  const one = { box, inner, at, filled: [], isName: kind === "name" };
  const fill = (element, what) => {
    one.filled.push(() => (element.textContent = what()));
    element.textContent = what();
    return element;
  };
  if (text) fill(inner, text);
  build?.(inner, fill);
  place.append(box);
  hung.add(one);
  setTimeout(() => box.classList.add("shown"), 30 + late * 1000);
  return one;
}
export function takeDown(...many) {
  for (const one of many) {
    if (!one || one.isGone) continue;
    one.isGone = true;
    one.box.classList.remove("shown");
    setTimeout(() => (one.box.remove(), hung.delete(one)), 500);
  }
}
export function refill() {
  for (const one of hung) for (const fill of one.filled) fill();
}
/** Names below `low` would stand on the narrator's line, so they are left out. */
export function layPapers(W, H, low) {
  for (const { box, at, isName } of hung) {
    const { x, y, k = 1 } = at();
    // Whoever has left the picture takes the name along.
    box.style.visibility = x < -30 || x > W + 30 || (isName && y > low) ? "hidden" : "";
    const half = (box.offsetWidth * k) / 2 + 6;
    const left = half * 2 > W ? W / 2 : clamp(x, half, W - half);
    box.style.transform = `translate(${left.toFixed(1)}px, ${clamp(y, 6, H).toFixed(1)}px) scale(${k.toFixed(3)}) translate(-50%, -50%)`;
  }
}

/** The page of the book: a clock, and many short lines that fill up. isLater: a page from much later, without the clock. */
export function pageOf(at, words, { isLater = false } = {}) {
  const lines = [];
  const one = hang(isLater ? "page later" : "page", at, {
    lean: -1.5,
    build(inner, fill) {
      fill(inner.appendChild(make("b", "")), () => words.of(isLater ? "book" : "page"));
      const clock = inner.appendChild(make("p", "clock"));
      clock.innerHTML = '<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle r="10"/><path class="hand" d="M0 0V-7.5"/><path d="M0 0V-4.5" transform="rotate(130)"/></svg>';
      fill(clock.appendChild(make("span", "")), () => words.of("minutes"));
      const rows = inner.appendChild(make("div", "rows"));
      for (let i = 0; i < 72; i++) lines.push(rows.appendChild(make("i", "")));
      fill(inner.appendChild(make("strong", "full")), () => words.of("full"));
    },
  });
  one.fillUp = (k) => {
    lines.forEach((line, i) => line.classList.toggle("on", i < k * lines.length));
    one.box.classList.toggle("isFull", k >= 1);
  };
  return one;
}
/** A button that hangs in the picture. */
export function buttonOf(at, text, press) {
  return hang("press", at, {
    build(inner, fill) {
      const button = fill(inner.appendChild(make("button", "")), text);
      button.type = "button";
      button.onclick = press;
    },
  });
}
/** The card with the word. brief: without the line over it. */
export function cardOf(at, words, text) {
  const one = hang("card", at, {
    lean: -1.5,
    build(inner, fill) {
      fill(inner.appendChild(make("small", "")), () => words.of("secret"));
      fill(inner.appendChild(make("b", "")), text);
    },
  });
  one.show = (is) => one.box.classList.toggle("shown", is);
  one.brief = () => one.box.classList.add("brief");
  return one;
}
export function phoneOf(at, words) {
  let now = "scans";
  const one = hang("phone", at, {
    lean: 2,
    build(inner, fill) {
      const screen = inner.appendChild(make("div", "screen"));
      const frame = screen.appendChild(make("div", "frame"));
      const code = frame.appendChild(Object.assign(document.createElement("canvas"), { width: 290, height: 290 }));
      code.getContext("2d").drawImage(picture, 0, 0);
      frame.append(make("i", "beam"));
      const dots = screen.appendChild(make("div", "dots"));
      for (let i = 0; i < 3; i++) dots.append(make("i", ""));
      screen.appendChild(make("div", "tick")).innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.6 4.6L19 7.4"/></svg>';
      fill(screen.appendChild(make("p", "")), () => words.of({ scans: "scan", waits: "wait", done: "done" }[now]));
    },
  });
  one.show = (is) => {
    one.box.dataset.is = now = is;
    for (const fill of one.filled) fill();
  };
  one.show("scans");
  return one;
}
