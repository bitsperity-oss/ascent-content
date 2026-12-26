import { print, smooth } from "../../shared/together/print.js";
import { performanceOf } from "../../shared/together/typeset.js";
import { compare, evidence, testimony } from "./survey.js";

export function cuts(film, sound, words, teller, delivery) {
  const say = performanceOf(film, teller, words);
  const scene = film.review = {
    versions: delivery.versions,
    zoom: 0, circle: 0, known: 0,
    reference: 0, proposal: 0, draw: 0, look: 0, photo: 0, match: 0, accept: 0, first: 0,
    ten: 0, same: 0, detail: 0, limit: 0,
  };
  const grow = (name, seconds) => film.during(seconds, (k) => (scene[name] = smooth(k)));
  const cue = (name, level, more) => void sound.cue(name, { level, ...more });
  async function insert(label, paint, show) {
    const shot = print(film, label, (frame) => paint(frame, scene, words.language === "de"));
    await shot.fade(1, 0.81);
    film.reading = true;
    await show();
    film.reading = false;
    await shot.fade(0, 0.84);
    shot.remove();
  }
  return {
    witness() {
      cue("stream", 0.56, { duration: 10, fade: 1.65 });
      return insert("river", evidence, async () => {
        const river = say("river", [["erkennt", "recognises"], ["Linie", "line"], ["Bis hierher", "how high"]], 1.24);
        await river.until(0, 0.61);
        await grow("zoom", 1.64);
        await river.until(1);
        cue("nib", 0.6, { duration: 0.77 });
        await grow("circle", 0.77);
        await river.until(2);
        await grow("known", 0.74);
        await river.done;
      });
    },
    compare() {
      teller.noSteps();
      cue("three-hands", 0.96);
      return insert("versions", compare, async () => {
        const [first, second] = delivery.versions;
        if (delivery.check(first) || first === second) throw new Error("The film needs one incomplete submission");
        const send = say("deliver", [["Zeichnung", "drawing"], ["Nora", "Nora"], ["Uferstein", "rock"]], 1.55);
        await send.until(0, 0.3);
        cue("page", 0.56);
        await grow("proposal", 0.85);
        await send.until(1, 0.28);
        await grow("reference", 0.74);
        await send.until(2, 0.52);
        cue("nib", 0.65, { duration: 0.66 });
        await grow("look", 0.78);
        await send.done;
        const change = say("revise", [["Foto", "photo"], ["trägt", "adds"], ["prüfen", "check"]], 1.46);
        await grow("match", 0.62);
        await change.until(0, 0.8);
        await grow("photo", 1.03);
        await change.until(1, 0.16);
        cue("nib", 0.76);
        await grow("draw", 1.52);
        await change.until(2, 0.8);
        scene.first = 1;
        cue("page", 0.52);
        delivery.approve(second);
        if (!delivery.ready(second) || delivery.ready(first)) throw new Error("Incorrect revision");
        await grow("accept", 0.74);
        await change.done;
      });
    },
    weigh() {
      return insert("reviews", testimony, async () => {
        const line = say("honest", [["Zehn", "Ten short"], ["selben Auftrag", "same job"], ["einem Menschen", "one person"], ["Unterschrift", "signature"]], 1.14);
        await line.until(0, 0.32);
        cue("page", 0.61);
        await grow("ten", 1.09);
        await line.until(1, 0.38);
        await grow("same", 0.81);
        await line.until(2, 0.26);
        cue("page", 0.54, { pan: 0.32 });
        await grow("detail", 0.83);
        await line.until(3);
        await grow("limit", 0.85);
        await line.done;
      });
    },
  };
}
