// The beginning: a star in the hand.
import { become, dust, star } from "./cloud.js";
import { hush, out, say, shot, sleep } from "./direct.js";
import { hold } from "./hands.js";
import { snd } from "./sound.js";
import { calm, eye, H, L, W } from "./stage.js";

export async function theStar() {
  snd.chord([55, 110, 164.8, 220]);
  dust.size.value = 0.012;
  dust.amp.value = 0.035;
  become(star, 0);
  Object.assign(eye, { x: 0, y: 0, z: 9, lx: 0, ly: 0, lz: 0, fov: 40 });
  shot({ z: 3.1 }, 2.6, out);
  await sleep(1.3);
  say("holdIt", 0);
  await hold("hold", 1.7, () => [W / 2, H / 2], (p) => {
    dust.squeeze.value = p * 0.85;
    dust.amp.value = 0.035 + p * 0.05;
    dust.spin.value = p * p * 14;
    eye.fov = 40 - p * 13;
    eye.shake = calm ? 0 : p * p * 0.03;
    L.ab.value = p * 0.03;
  });
  hush();
}
