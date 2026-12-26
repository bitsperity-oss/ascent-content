import { print, smooth, clamp } from "../../shared/together/print.js";
import { performanceOf } from "../../shared/together/typeset.js";
import { throughGlass } from "./frost.js";
import { twoMarkets } from "./market.js";
import { annual, books, periods } from "./figures.js";

// Attacks of the ten plucked notes on the recording, in seconds.
// They are edit marks, relative to the film clock so a pause holds both.
const handoffs = [0.78, 1.2, 1.68, 2.2, 2.77, 3.71, 4.17, 4.65, 5.25, 5.69];

export async function seasons(film, words, teller, sound, question) {
  const state = {
    winter: 0, save: 0, spring: 0, pay: 0, convert: 0, calculate: 0, unit: 0, roles: 0,
    overlap: 0, speed: 0, passes: 0, people: 0, book: 0, bids: 0, sold: 0, depth: 0,
    chart: 0, years: 0, compare: 0, rise: 0, calendar: 0, days: 0, large: 0, earlier: 0, later: 0,
    order: 0, centre: 0, first: 0, second: 0, jumps: periods.map(p => p.jumps), medians: periods.map(p => p.median),
    annual, lastPrices: books.map((offers) => offers.at(-1)),
  };
  film.shop = state;
  const read = performanceOf(film, teller, words);
  const scene = print(film, "seasons", (frame) => {
    const de = words.language === "de";
    if (state.roles < 1) throughGlass(frame, state, de);
    if (state.roles > 0) twoMarkets(frame, state, de);
  });
  const progress = (name, seconds, ease = smooth) => film.during(seconds, (k) => (state[name] = ease(k)));
  const act = (name) => (film.state.act = name);
  await scene.fade(1, 1.2);
  film.state.inShop = true;
  await question;
  act("winter");
  void sound.cue("winter");
  sound.mood("night", { open: 590, loud: 0.1, seconds: 2 });
  const young = read("young", [["Wie wird", "How does"]]);
  await young.until(0, 0.65);
  await progress("winter", 4.6);
  await young.done;
  const save = read("save", [["legt Sats", "sets some sats"]]);
  await save.until(0);
  void sound.cue("token", { late: 1.65, pan: -0.18 });
  await progress("save", 3.7);
  await save.done;
  act("shop");
  const pay = read("bread", [["ihr Brot", "bread"]]);
  await progress("spring", 2.2);
  await pay.until(0, 0.4);
  void sound.cue("crust", { level: 0.54, pan: 0.32 });
  await progress("pay", 1.45);
  await pay.done;
  const unit = read("unit", [["rechnet jedes", "converts"], ["Später", "Later"], ["Recheneinheit", "unit of account"]]);
  await unit.until(0, 0.36);
  await progress("convert", Math.max(1.42, unit.times[1] - unit.times[0] - 0.12));
  await unit.until(1, 0.25);
  void sound.cue("page", { pan: 0.3 });
  await progress("calculate", Math.max(3.2, (unit.times[2] - unit.times[1]) * 0.86), (k) => k);
  await unit.until(2, 0.91);
  sound.note("glass", 74, { loud: 0.11, wet: 1.18 });
  await progress("unit", 0.72);
  await unit.done;
  act("roles");
  const roles = read("path", [["Reihenfolge", "different order"]]);
  void sound.air({ from: 450, to: 1500, loud: 0.07, seconds: 2.8 });
  await progress("roles", 3);
  await roles.until(0, 0.35);
  await progress("overlap", 2.05);
  await roles.done;
  act("velocity");
  const speed = read("speed", [["Nora und", "Nora and"], ["Und immer", "And still"]]);
  await progress("speed", 0.9);
  await speed.until(0, 0.58);
  void sound.cue("toss");
  const last = handoffs.at(-1);
  await film.during(last, (k) => {
    const time = k * last;
    const i = handoffs.findIndex((at) => at > time);
    if (i < 0) state.passes = handoffs.length;
    else {
      const start = i === 0 ? 0 : handoffs[i - 1];
      state.passes = i + smooth(clamp((time - start) / (handoffs[i] - start)));
    }
  });
  state.passes = handoffs.length;
  await speed.until(1);
  await progress("people", 0.9);
  await speed.done;
  act("depth");
  const depth = read("depth", [["Jemand verkauft", "Someone sells"], ["Drüben", "Over there"]]);
  await progress("book", 0.87);
  await depth.until(0, 0.2);
  await progress("bids", Math.max(3.3, depth.times[1] - depth.times[0] + 0.78), (k) => k);
  await depth.done;
  const impact = read("impact", [["Markttiefe", "market depth"]], 1.2);
  for (let i = 0; i < 3; i++) sound.note("wood", [69, 66, 57][i], { loud: 0.12, late: 0.92 + i * 0.94, wet: 0.57 });
  await progress("sold", 2.92, (k) => k);
  await impact.until(0, 0.6);
  await progress("depth", 0.86);
  await impact.done;
  act("volatility");
  const measure = read("measure", [["Wir messen", "We measure"]]);
  void sound.cue("waves", { level: 0.9 });
  await progress("chart", 0.96);
  await measure.until(0, 0.65);
  await progress("years", 5.36, (k) => k);
  await measure.done;
  teller.ready("days", "jumps", "typical", "median");
  const sample = read("sample", [["Schwankung", "volatility"], ["Aber schau", "But look"]], 1.9);
  await sample.until(0, 0.56);
  await progress("compare", 0.81);
  await sample.until(1, 0.19);
  sound.note("bowl", 69, { loud: 0.12, wet: 0.8 });
  await progress("rise", 0.87);
  await sample.done;

  // Return to the same observations. One change can move the annual
  // spread a long way without shifting the middle of the daily moves.
  act("days");
  const days = read("days", [["mehr als", "more than"]]);
  void sound.cue("fireflies");
  void progress("calendar", 1.25);
  await progress("days", 3.13, (k) => k);
  await days.until(0, .73);
  await progress("large", 1.21);
  await days.done;
  const jumps = read("jumps", [["126", "126"], ["43", "43"]], 1.32);
  await jumps.until(0, .34);
  await progress("earlier", .78);
  await jumps.until(1, .34);
  await progress("later", .78);
  await jumps.done;

  act("middle");
  const typical = read("typical", [["Sortieren", "sort"], ["Median", "median"]]);
  await typical.until(0, .64);
  await progress("order", Math.max(2.94, typical.times[1] - typical.times[0] - .44), k => k);
  await typical.until(1, .77);
  await progress("centre", 1.21);
  await typical.done;
  const median = read("median", [["1,59", "1.59"], ["1,42", "1.42"]], 1.6);
  await median.until(0, .26);
  await progress("first", .72);
  await median.until(1, .26);
  await progress("second", .72);
  await median.done;
  film.state.inShop = false;
  await scene.fade(0, 1.42);
  scene.remove();
}
