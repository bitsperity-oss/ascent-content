// Four cuts from the model mint to the two wallets. At no point does
// the mint learn the name on a phone. Keep these layers jump-safe.
import { isCalm, print, smooth } from "../../shared/together/print.js";
import { performanceOf } from "../../shared/together/typeset.js";
import { onDesk } from "./pieces.js";

export async function till(key, { go, film, sound, teller, words, state, serial, total }) {
  const say = performanceOf(film, teller, words);
  const scene = {
    key, total, serial: serial ?? "5db3", newSerial: state.nextSerial ?? "963b",
    pass: 0, duplicate: 0, match: 0, used: 0, safe: 0, open: 0, glint: 0, known: 0, lost: 0,
  };
  film.paper = scene;
  const shot = print(film, "cashu-" + key, (frame) => onDesk(frame, scene, words.language === "de"));
  const draw = (field, duration) => go.during(duration, (k) => (scene[field] = smooth(k)));
  const cue = (name, level, pan = 0) => void sound.cue(name, { level, pan });
  try {
    await go.on(shot.fade(1, 0.74));
    film.reading = true;
    if (key === "hand") {
      const line = say(key, [["Tomás", "Tomás"], ["Datei", "file"]], 1.27);
      await go.on(line.until(0, 0.12));
      cue("envelope", 0.61, 0.21);
      await draw("pass", 1.34);
      await go.on(line.until(1));
      cue("crease", 0.55, -0.24);
      await draw("duplicate", 0.75);
      await go.on(line.done);
    } else if (key === "copy") {
      const line = say(key, [["Dieselbe", "Same number"], ["Schon", "Already"], ["erfolgreiche", "successful"]], 1.12);
      await go.on(line.until(0, 0.14));
      await draw("match", 0.4);
      await go.on(line.until(1));
      cue("wood", 0.77);
      await draw("used", 0.32);
      await go.on(line.until(2));
      cue("unseal", 0.64, 0.22);
      await draw("safe", 0.85);
      await go.on(line.done);
    } else if (key === "drawer") {
      const line = say(key, [["Wo wäre", "Where would"], ["niemandem", "nobody’s"]], 1.1);
      await go.on(line.until(0, 0.2));
      cue("drawer", 0.8);
      await draw("open", 1.36);
      if (!isCalm) go.beside(draw("glint", 3.18));
      await go.on(line.until(1));
      await draw("known", 1.02);
      await go.on(line.done);
    } else {
      const line = say(key, [["entwerten", "cancel"]], 1.23);
      await go.on(line.until(0));
      cue("wood", 0.6, -0.12);
      await draw("lost", 0.55);
      await go.on(line.done);
    }
    film.reading = false;
    await go.on(shot.fade(0, 0.75));
  } finally {
    if (film.paper === scene) {
      film.reading = false;
      delete film.paper;
    }
    shot.remove();
  }
}
