// From one change in cutting patterns to a different question about
// the same factory. The quantities change only when the narrator says so.
import { print, smooth } from "../../shared/together/print.js";
import { performanceOf } from "../../shared/together/typeset.js";
import { trays, cuttingPlan } from "./boards.js";
import { gale, banks } from "./water.js";

export async function sawmill({ film, sound, words, teller, action }) {
  const say = performanceOf(film, teller, words);
  const scene = film.mill = {
    rack: 0, output: 0, recut: 0, bill: 0, dearer: 0, saving: 0, work: 0, gain: 0, percent: 0,
    tree: 0, sign: 0, ask: 0, plume: 0, receipt: 0, external: 0, shared: 0, filter: 0, clean: 0,
    before: cuttingPlan(10), after: cuttingPlan(18),
  };
  let last;
  async function cut(name, paint, duration = 0.88) {
    const shot = print(film, name, (frame) => paint(frame, scene, words.language === "de"));
    await shot.fade(1, duration);
    last?.remove();
    last = shot;
    film.reading = true;
  }
  const draw = (field, duration) => film.during(duration, (k) => (scene[field] = smooth(k)));
  const cue = (soundName, level, more = {}) => void sound.cue(soundName, { level, ...more });
  sound.mood("warm", { loud: 0.13, open: 340, seconds: 1.8 });
  teller.ready("boards", "cost", "storm");
  action("boards");
  cue("cuts", 0.92);
  await cut("timber", trays);
  document.body.classList.add("evening");
  const stack = say("boards", [
    ["Holz", "wood"], ["tausend", "thousand"], ["anderen Schnitt", "different cut"],
  ], 1.07);
  await stack.until(0, 0.6);
  cue("plane", 0.58);
  await draw("rack", 1.32);
  await stack.until(1);
  await draw("output", 1.48);
  await stack.until(2);
  cue("page", 0.66);
  await draw("recut", 1.82);
  await stack.done;

  action("cost");
  scene.bill = 1;
  const first = say("cost", [["zwanzig Euro", "twenty euros"], ["zusätzliche Arbeit", "extra work"], ["Vier Euro", "Four euros"]], 1.2);
  await first.until(0);
  scene.saving = 1;
  await first.until(1);
  await draw("work", 0.65);
  await first.until(2);
  await draw("gain", 0.82);
  await first.done;

  action("storm");
  cue("bough", 1.12);
  await cut("wind", gale);
  const storm = say("storm", [["Sturm", "storm"], ["achtzehn", "eighteen"], ["Wie viel", "What are"]], 1.45);
  await storm.until(0, 0.35);
  await draw("tree", 1.14);
  sound.note("wood", 34, { loud: 0.32, wet: 0.8 });
  await storm.until(1, 0.22);
  await draw("sign", 0.78);
  await storm.until(2);
  await draw("ask", 0.7);
  await storm.done;

  action("yield");
  Object.assign(scene, { dearer: 1, saving: 0, gain: 0, work: 0 });
  cue("page", 0.65);
  await cut("same-wood", trays, 0.59);
  scene.saving = 1;
  const second = say("yield", [["zusätzliche Arbeit", "extra work"], ["Jetzt spart", "Now the"], ["zwanzig Prozent", "twenty percent"]], 1.23);
  await second.until(0);
  await draw("work", 0.61);
  await second.until(1);
  await draw("gain", 0.71);
  await second.until(2);
  sound.note("pluck", 66, { loud: 0.27, wet: 0.64 });
  await draw("percent", 0.7);
  await second.done;

  action("pump");
  // The sound carries across the cut, audible before anyone names it.
  cue("pump", 1.15, { pan: -0.22 });
  await cut("downstream", banks, 1.27);
  const water = say("pump", [["verschmutzt", "pollutes"], ["flussabwärts", "downstream"], ["Auf der Rechnung", "That expense"]], 1.18);
  await water.until(0, 0.1);
  cue("stream", 0.62, { pan: 0.32 });
  const drift = draw("plume", Math.max(2.5, (water.times[1] - water.times[0]) * 1.35));
  await water.until(1);
  await draw("external", 0.87);
  await water.until(2, 0.6);
  cue("page", 0.56);
  await draw("receipt", 0.83);
  await Promise.all([water.done, drift]);

  action("common");
  const shared = say("common", [["externe Kosten", "external costs"], ["Messwerte", "measurements"], ["Filter", "filter"]], 1.38);
  await shared.until(0);
  scene.named = true;
  await shared.until(1);
  await draw("shared", 1.01);
  await shared.until(2, 0.42);
  cue("nib", 0.56);
  await draw("filter", 0.87);
  await Promise.all([draw("clean", 3.25), shared.done]);
  film.reading = false;
  await last.fade(0, 1.14);
  document.body.classList.remove("evening");
  last.remove();
}
