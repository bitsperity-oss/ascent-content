import { print, mix, smooth } from "../../shared/together/print.js";
import { performanceOf } from "../../shared/together/typeset.js";
import { direct, shares, deadlines } from "./harbour.js";
import { LOAF } from "./loaf.js";

const scenes = { direct, shares, deadlines };
export async function inlet(which, { film, sound, teller, words, data, here }) {
  const view = scenes[which];
  const state = {
    price: LOAF, data, channel: data.channel, ends: data.ends,
    left: 0, right: 0, loaf: 0, direction: 0, short: 0, liquidity: 0, detour: 0,
    same: 0, fee: 0, show: 0, move: 0, lives: 0, buffer: 0,
  };
  const page = print(film, which, (frame) => view(frame, state, words.language === "de"));
  const move = (property, seconds, to = 1, ease = smooth) => {
    const start = state[property];
    return film.during(seconds, (v) => (state[property] = mix(start, to, ease(v))));
  };
  const say = performanceOf(film, teller, words);
  const pluck = (note, pan, late = 0) => sound.note("glass", note, { loud: 0.092, pan, late, wet: 1.24, long: 1.06 });
  sound.mood("night", { open: 710, loud: 0.17, seconds: 1.42 });
  film.canal = state;
  await page.fade(1, 0.94);
  film.reading = true;
  if (which === "direct") {
    here("bank");
    void sound.cue("ripple");
    const loaf = say("bank", [["Zehn gehören", "Tomás has"], ["zwei gehören", "Ida has"], ["Das Brot", "The loaf"]], 1.35);
    await loaf.until(0, 0.54);
    for (let j = 0; j < 5; j++) pluck([62, 69, 71, 74, 78][j], 0.49 - 0.106 * j, 0.93 * j / 5);
    await move("right", 1.05);
    await loaf.until(1, 0.3);
    pluck(62, -0.5);
    await move("left", 0.61);
    await loaf.until(2, 0.35);
    void sound.cue("crust", { level: 0.48 });
    await move("loaf", 0.95);
    await loaf.done;
    here("route");
    const turn = say("route", [["Ida fehlen", "Ida is"], ["Liquidität", "liquidity"], ["Aber da", "But there"]], 1.28);
    await move("direction", 0.98);
    await turn.until(0, 0.32);
    await move("short", 0.8);
    await turn.until(1, 0.31);
    await move("liquidity", 0.64);
    await turn.until(2, 0.85);
    await move("loaf", 0.49, 0);
    for (let j = 0; j < 3; j++) pluck([69, 71, 78][j], (j - 1) * 0.33, (j + 0.85) * 0.65);
    await move("detour", 2, 1, (k) => k);
    await turn.done;
  } else if (which === "shares") {
    here("fees");
    const report = say("fees", [["einen Punkt", "one more"], ["Die Anteile", "balances"], ["Summe", "total"]], 1.68);
    await move("show", 1.33);
    await report.until(0, 0.25);
    for (let j = 0; j < 2; j++) {
      const pan = j ? 0.34 : -0.34;
      void sound.cue("token", { level: 0.42, pan, late: j * 0.88 });
    }
    await move("fee", 1.93);
    await report.until(1, 0.54);
    for (let j = 0; j < 3; j++) pluck([69, 66, 62][j], (1 - j) * 0.21, 0.95 * j);
    await move("move", Math.max(2.6, report.times[2] - report.times[1] + 0.56), 1, (k) => k);
    await report.until(2);
    await move("same", 0.82);
    await report.done;
  } else {
    here("time");
    const order = say("time", [["Station davor", "previous stop"]], 1.1);
    for (let j = 0; j < 3; j++) {
      sound.note("wood", [78, 71, 66][j], { late: (j + 1) * 0.8, pan: (1 - j) * 0.35, loud: 0.13 });
    }
    await move("lives", 2.75, 1, (k) => k);
    await order.until(0, 0.46);
    await move("buffer", 2.31);
    await order.done;
  }
  film.reading = false;
  await page.fade(0, 0.88);
  page.remove();
}
