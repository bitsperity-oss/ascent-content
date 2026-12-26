import { mix, print, smooth } from "../../shared/together/print.js";
import { performanceOf } from "../../shared/together/typeset.js";
import { river } from "./eddy.js";
import { bench } from "./bench.js";
import { twoClocks } from "./clocks.js";
import { tools, self, provider, smoothPath, saved } from "./measure.js";

export function observations({ film, sound, words, teller, state }) {
  const read = performanceOf(film, teller, words);
  const plate = (name, paint, model) => print(film, name, (frame) => paint(frame, model, words.language === "de"));
  const draw = (model, key, to, seconds) => {
    const from = model[key];
    return film.during(seconds, (k) => { model[key] = mix(from, to, smooth(k)); });
  };
  let eddy;

  async function turn() {
    const leaf = film.leaf = { voyage: 0 };
    eddy = plate("eddy", river, leaf);
    void sound.cue("eddy", { level: 0.95, pan: -0.07, fade: 1.15 });
    await eddy.fade(1, 0.83);
    film.reading = true;
    await film.during(6.7, (u) => { leaf.voyage = 1 - (1 - u) ** 1.48; });
    await film.wait(0.55);
  }

  async function workbench() {
    state.act = "bench";
    const s = film.bench = {
      case: "question", ask: 0, stroke: 0, hand: 0, evening: 0,
      tag: false, wage: false, valued: false, tools,
    };
    const to = (key, value, seconds) => draw(s, key, value, seconds);
    const dial = plate("sundial", bench, s);
    teller.ready("question", "tool", "price");
    void sound.cue("hours", { fade: 1.64 });
    await dial.fade(1, 1.24);
    eddy.remove();
    const opening = read("question", [["Aber wo", "Where exactly"]], 1.47);
    await opening.until(0, 0.21);
    await to("ask", 1, 0.72);
    await opening.done;

    s.case = "first";
    const at = read("tool", [["Hundert", "hundred"], ["zwanzig", "twenty"], ["fünf Stunden", "five hours"]], 1.35);
    void sound.cue("shave", { level: 0.79, pan: -0.21 });
    void to("stroke", 1, 1.14);
    await at.until(0, 0.16);
    s.tag = true;
    await at.until(1, 0.24);
    s.wage = true;
    await at.until(2, 1.61);
    await to("hand", tools.first.minutes, 2.03);
    await at.done;

    teller.ready("saving", "clocks", "direct");
    const dearer = read("price", [
      ["hundertfünfundzwanzig", "a hundred"], ["Beim selben", "At the same"],
      ["fünfundzwanzig, sind", "to twenty-five"],
    ], 1.47);
    await dearer.until(0);
    s.case = "dearer";
    void sound.cue("token", { level: 0.54, pan: 0.28 });
    await dearer.until(1);
    await Promise.all([to("hand", tools.dearer.minutes, 2.45), to("evening", 1, 2.91)]);
    await dearer.until(2);
    s.case = "raise";
    await Promise.all([to("hand", tools.raise.minutes, 1.89), to("evening", 0, 1.89)]);
    await dearer.done;

    state.act = "savings";
    const outcomes = read("saving", [
      ["Nach allen", "After costs"], ["hundertfünfzig", "hundred and fifty"],
      ["Oder", "Or seventy-five"], ["zweieinhalb", "two and a half"],
    ], 1.87);
    void sound.cue("paths", { level: 0.9, fade: 1.85 });
    await to("hand", 0, 1.15);
    s.case = "high";
    await outcomes.until(0);
    await outcomes.until(1);
    s.valued = true;
    await outcomes.until(2);
    s.case = "low";
    s.valued = false;
    await film.wait(0.35);
    s.valued = true;
    await outcomes.until(3, 0.61);
    await to("hand", tools.low.minutes, 1.54);
    await outcomes.done;
    return dial;
  }

  async function payments(dial) {
    state.act = "clocks";
    const s = film.clocks = {
      elapsed: 0, active: 0, changed: 0, delta: 0, easy: false, a: 1, own: 1,
      self, provider, smoothPath, saved,
    };
    const to = (key, value, seconds) => draw(s, key, value, seconds);
    const pair = plate("twin", twoClocks, s);
    void sound.cue("pendulum", { level: 0.96, fade: 1.54 });
    await pair.fade(1, 1.1);
    dial.remove();
    const running = read("clocks", [
      ["Wie lange", "How long"], ["Und wie", "And how"],
    ], 1.21);
    await running.until(0, 0.46);
    await to("elapsed", 1, 1.74);
    await running.until(1, 0.23);
    await to("active", 1, 1.47);
    await running.done;

    const easier = read("direct", [
      ["zwölf", "twelve"], ["Ist der", "If the other"],
    ], 2.05);
    await easier.until(0, 0.39);
    await to("delta", 1, 0.69);
    await easier.until(1);
    await film.wait(0.55);
    await to("delta", 0, 0.42);
    s.easy = true;
    await to("changed", 1, 1.32);
    await to("delta", 1, 0.55);
    await easier.done;
    film.reading = false;
    return pair;
  }

  return { turn, workbench, payments };
}
