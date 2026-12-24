// The end: the rope again, and what the gut has learnt.
import { become, dust, star } from "./cloud.js";
import { big, hit, hush, out, say, shot, sleep } from "./direct.js";
import { field, guesses, heave, letGo, rope, rs } from "./rope.js";
import { snd } from "./sound.js";
import { eye, show } from "./stage.js";
import { num, t } from "./words.js";

const FIRST = 7.09;
const HEIGHT = Math.sqrt(51 ** 2 - 50 ** 2);
/** How many times too high or too low a guess was. */
const miss = (guess, height) => Math.max(guess / height, height / Math.max(0.1, guess));

export async function theFinale() {
  show(rope);
  Object.assign(rs, { h: 0, bus: -90, tri: 0, tipO: 0 });
  snd.chord([55, 110, 164.8, 220, 277]);
  hit(0.8);
  dust.amp.value = 0.004;
  become(field, 1.8, { swirl: 5, size: 0.055, e: out });
  Object.assign(eye, { x: 0, y: 30, z: 60, lx: 0, ly: 4, lz: 0, fov: 60, roll: 0.1 });
  shot({ y: 3, z: 24, ly: 5.6, fov: 48, roll: 0 }, 2.6, out);
  await say("again");
  await say("twoMore");
  say("howHighNow", 0);
  await heave(false);
  const guess = rs.h;
  hush();
  big(null);
  await letGo(HEIGHT, 8, 28, 48);
  big("10<small>m</small>");
  const before = guesses.first === undefined ? 0 : miss(guesses.first, FIRST);
  const after = miss(guess, HEIGHT);
  if (after < 1.12) await say("spotOn");
  else if (after < before) await say("closer");
  else {
    await say("yourGuess", undefined, num(guess, 1));
    await say("notDouble");
  }
  if (after < before) await say("gutKnows");
  big(null);

  snd.rise(2.2, 0.5);
  shot({ x: 0, y: 0, z: 3.1, lx: 0, ly: 0, fov: 40, fit: 1 }, 2.4);
  become(star, 2.4, { swirl: 3, size: 0.012 });
  await sleep(1.2);
  show();
  dust.amp.value = 0.035;
  await sleep(1.2);
  hush();
  hit(0.9);
  big(t("end"), "last");
  await sleep(4);
}
