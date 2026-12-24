// The hands: holding, pulling, cutting. Whoever does nothing is shown after a while how it goes.
import * as THREE from "three";
import { clamp } from "./geo.js";
import { now, skip } from "./direct.js";
import { snd } from "./sound.js";
import { $, cam, cv, H, V3, W } from "./stage.js";
import { t } from "./words.js";

/** The pointer: its place, whether it is down (d), and its place from -1 to 1 (mx, my). */
export const ptr = { x: 0, y: 0, d: false, mx: 0, my: 0 },
  ring = $("#ring"),
  ray = new THREE.Raycaster();
/** The place in the picture under the pointer, on the plane at depth z. */
export const flat = (z = 0) => {
  ray.setFromCamera(new THREE.Vector2((ptr.x / W) * 2 - 1, 1 - (ptr.y / H) * 2), cam);
  const o = ray.ray.origin,
    d = ray.ray.direction,
    t = (z - o.z) / d.z;
  return [o.x + d.x * t, o.y + d.y * t];
};
/** Where a place in the picture is on the screen. */
export const where = (p) => {
  const v = new V3(...p).project(cam);
  return [((v.x + 1) * W) / 2, ((1 - v.y) * H) / 2];
};
/** Resolves when the person held for d seconds. f hears how far it is, from 0 to 1. */
export const hold = (label, d, at, f) =>
  new Promise((res) => {
    let p = 0,
      idle = 0;
    now.gate = {
      at,
      label,
      frame(dt) {
        const on = ptr.d || idle > 11;
        idle += ptr.d ? 0 : dt;
        p = clamp(p + (on ? dt / d : -dt * 0.5));
        ring.style.setProperty("--p", p);
        ring.classList.toggle("held", on);
        snd.hum(p, on);
        f?.(p, on, dt);
        if (p >= 1) {
          now.gate = null;
          snd.hum(0, false);
          res();
        }
      },
    };
  });
/** Resolves when the person moved something and let go. auto shows it to those who do not. */
export const pull = (label, at, move, ok, auto) =>
  new Promise((res) => {
    let idle = 0,
      moved = false;
    now.gate = {
      at,
      label,
      frame(dt) {
        idle += dt;
        ring.classList.toggle("held", ptr.d);
        ring.style.setProperty("--p", 0);
        if (idle > 12 && !moved) {
          now.gate = null;
          Promise.resolve(auto?.()).then(res);
        }
        if (moved && !ptr.d && idle > 0.75 && ok()) {
          now.gate = null;
          res();
        }
      },
      move(e) {
        if (ptr.d) {
          moved = true;
          idle = 0;
          move(e);
        }
      },
      key(dx, dy) {
        moved = true;
        idle = 0;
        move(null, dx, dy);
      },
    };
  });
cv.onpointerdown = (e) => {
  cv.setPointerCapture(e.pointerId);
  ptr.x = e.clientX;
  ptr.y = e.clientY;
  ptr.d = true;
  snd.start();
  if (now.gate) {
    now.gate.down?.();
    now.gate.move?.(e);
  } else {
    skip();
  }
};
cv.onpointermove = (e) => {
  ptr.mx = (e.clientX / innerWidth) * 2 - 1;
  ptr.my = (e.clientY / innerHeight) * 2 - 1;
  ptr.x = e.clientX;
  ptr.y = e.clientY;
  now.gate?.move?.(e);
};
// Some phones allow sound only when the finger leaves the glass.
cv.onpointerup = cv.onpointercancel = () => {
  ptr.d = false;
  snd.start();
  now.gate?.up?.();
};
addEventListener("keydown", (e) => {
  if (e.target.tagName === "BUTTON") return;
  if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    if (!ptr.d) {
      ptr.d = true;
      snd.start();
      if (!now.gate) skip();
    }
  }
  const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
  if (k) {
    e.preventDefault();
    now.gate?.key?.(...k);
  }
});
addEventListener("keyup", (e) => {
  if (e.key === " " || e.key === "Enter") ptr.d = false;
});

/** The gold ring that shows where the hand belongs. */
export function drawRing() {
  const { gate } = now;
  ring.hidden = !gate;
  cv.classList.toggle("on", !!gate);
  if (!gate) return;
  const [x, y] = ptr.d ? [ptr.x, ptr.y] : gate.at();
  ring.style.transform = `translate(${x}px,${y}px)`;
  ring.lastChild.textContent = t(gate.label);
  ring.lastChild.style.top = y > H * 0.56 ? "-34px" : "112px";
}
