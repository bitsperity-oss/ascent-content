// What lies over the picture as a page: the post of somebody, its forger's pointer, the phone with the key, app windows, copied photos.
import * as THREE from "three";
import { createPerson } from "../../shared/together/people.js";
import { paper } from "./lantern.js";
import { renderer } from "./stage.js";

export const make = (tag, className = "", text) => {
  const box = Object.assign(document.createElement(tag), { className });
  if (text !== undefined) box.textContent = text;
  return box;
};

/** The paper of the lantern as a picture for the page. */
{
  const { data, width } = paper.image;
  const sheet = Object.assign(document.createElement("canvas"), { width: 512, height: 512 });
  const context = sheet.getContext("2d");
  const picture = context.createImageData(512, 512);
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 512; x++) {
      const [i, k] = [(y * 512 + x) * 4, (y * 2 * width + x * 2) * 4];
      const tone = 0.86 + 0.2 * (data[k] / 255 - 0.4) - 0.12 * (data[k + 1] / 255);
      picture.data.set([250 * tone, 240 * tone, 222 * tone, 255], i);
    }
  }
  context.putImageData(picture, 0, 0);
  document.documentElement.style.setProperty("--paper", `url(${sheet.toDataURL("image/webp", 0.8)})`);
}

/** Photographs of the people of the bay, taken once at the beginning. Gives an address for each name. */
export function photograph(names, size = 288) {
  const studio = new THREE.Scene();
  const sun = new THREE.DirectionalLight(0xffd9b0, 2.9);
  sun.position.set(0.9, 1.1, 1.5);
  const back = new THREE.DirectionalLight(0x86a8ff, 1.6);
  back.position.set(-1.2, 0.8, -1);
  studio.add(new THREE.HemisphereLight(0xc4d4ff, 0x6a5040, 1.5), sun, back);
  const target = new THREE.WebGLRenderTarget(size, size, { samples: 4 });
  const eye = new THREE.PerspectiveCamera(24, 1, 0.1, 20);
  const data = new Uint8Array(size * size * 4);
  const photos = {};
  for (const who of names) {
    const person = createPerson({ who, props: false });
    person.pose("stand", 1, { seconds: 0 });
    studio.add(person.group);
    for (let i = 0; i < 8; i++) person.update(0.05);
    studio.updateMatrixWorld(true);
    const head = person.head(new THREE.Vector3());
    eye.position.set(head.x + 0.42, head.y + 0.03, head.z + 1.5);
    eye.lookAt(head.x, head.y - 0.05, head.z);
    const before = renderer.getClearAlpha();
    renderer.setClearColor(0x000000, 0);
    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.render(studio, eye);
    renderer.readRenderTargetPixels(target, 0, 0, size, size, data);
    renderer.setRenderTarget(null);
    renderer.setClearColor(0x000000, before);
    const canvas = Object.assign(document.createElement("canvas"), { width: size, height: size });
    const context = canvas.getContext("2d");
    const picture = context.createImageData(size, size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const [i, k] = [(y * size + x) * 4, ((size - 1 - y) * size + x) * 4];
        const a = data[k + 3] / 255;
        // Behind them the light of an afternoon.
        const sky = [mixed(232, 158, y / size), mixed(206, 176, y / size), mixed(170, 186, y / size)];
        for (let c = 0; c < 3; c++) picture.data[i + c] = 255 * (data[k + c] / 255) ** (1 / 2.2) * a + sky[c] * (1 - a);
        picture.data[i + 3] = 255;
      }
    }
    context.putImageData(picture, 0, 0);
    photos[who] = canvas.toDataURL("image/webp", 0.88);
    studio.remove(person.group);
    person.dispose();
  }
  target.dispose();
  return photos;
}
const mixed = (a, b, k) => a + (b - a) * k;

const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 14.6 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 14.6 12 20 12 20z"/></svg>';
const BUBBLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14v10.5h-8L7 19.4v-3.9H5z"/></svg>';
const POINTER = '<svg viewBox="0 0 24 30" aria-hidden="true"><path d="M3 2v21l5.4-4.6 3.5 8.2 3.9-1.7-3.5-8L19.600 16z"/></svg>';
const face = (photo) => Object.assign(document.createElement("img"), { src: photo, alt: "", draggable: false });

/** The post that everybody knows from every app. */
export function createPost(photos) {
  const box = make("article", "post");
  document.body.append(box);
  let letters = [];
  return {
    box,
    fill({ text, ago, record, replies }) {
      const head = make("header");
      const name = make("div", "name");
      name.append(make("b", "", "Jonas Weidt"), make("small", "", ago));
      const picture = make("span", "face");
      picture.append(face(photos.jonas));
      head.append(picture, name, make("i", "dots"));
      const words = make("p", "words");
      letters = [...text].map((letter) => make("span", "", letter));
      words.append(...letters);
      const foot = make("footer");
      foot.innerHTML = `${HEART}<b>12</b>${BUBBLE}<b>0</b>`;
      const known = make("p", "record", record);
      const list = make("div", "replies");
      for (const [who, by, said] of replies) {
        const reply = make("p", "reply");
        const line = make("span");
        line.append(make("b", "", by), said);
        reply.append(face(photos[who]), line);
        list.append(reply);
      }
      const sheet = make("div", "sheet");
      sheet.append(head, words, foot);
      box.replaceChildren(known, sheet, list);
    },
    count(likes, replies) {
      const [a, b] = box.querySelectorAll("footer b");
      [a.textContent, b.textContent] = [likes, replies];
    },
    part: (query) => box.querySelector(query),
    spot(i) {
      const r = letters[i].getBoundingClientRect();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    },
    change(i, to) {
      letters[i].textContent = to;
      letters[i].className = "forged";
    },
  };
}

/** The pointer of somebody else, with a name on it. */
export function createPointer() {
  const box = make("div", "pointer");
  box.innerHTML = POINTER;
  const name = make("span");
  box.append(name);
  document.body.append(box);
  const at = { x: 0, y: 0 };
  return {
    at,
    box,
    call: (text) => (name.textContent = text),
    put(x, y, press = 0) {
      Object.assign(at, { x, y });
      box.style.transform = `translate(${x}px, ${y}px) scale(${1 - press * 0.16})`;
    },
    show: (isShown) => box.classList.toggle("shown", isShown),
  };
}

/** A phone, dark but for the key in it. */
export function createDevice() {
  const box = make("div", "device");
  box.append(make("i", "key"));
  document.body.append(box);
  return box;
}

export function createWindow(className = "") {
  const box = make("section", `app ${className}`);
  const name = make("b");
  box.append(name);
  document.body.append(box);
  return { box, name };
}

export function createPrints(photo) {
  const box = make("div", "prints");
  for (let i = 0; i < 4; i++) {
    const print = make("figure");
    print.append(face(photo), make("figcaption", "", "Jonas Weidt"));
    print.style.setProperty("--i", i);
    box.append(print);
  }
  document.body.append(box);
  return box;
}
