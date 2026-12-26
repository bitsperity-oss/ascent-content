// Shots on the treasurer's desk are timed to the spoken take. The fair
// stays in place behind them so the return is to the very same winter.
import { mix, print, smooth } from "../../shared/together/print.js";
import { performanceOf } from "../../shared/together/typeset.js";
import { accounts, aggregate, treaty } from "./ledger.js";
import { workshop, blueprint } from "./timber.js";
import { ownership } from "./valley.js";

const scenes = {
  accounts: {
    draw: accounts, frames: "cash due short term other loss insolvency",
    async perform({ say, grow, cue }) {
      cue("page", { level: 0.62 });
      const today = say("liquid", [
        ["zwanzig Euro", "twenty euros"], ["Dreißig", "thirty"],
        ["Zehn fehlen", "ten short"], ["Liquiditätsproblem", "liquidity problem"],
      ]);
      await today.until(0, 0.5);
      cue("token", { level: 0.66, pan: -0.21 });
      await grow("cash", 0.91);
      await today.until(1, 0.39);
      await grow("due", 0.75);
      await today.until(2, 0.44);
      await grow("short", 0.93);
      await today.until(3, 0.71);
      await grow("term", 0.82);
      await today.done;
      const loss = say("solvent", [
        ["anderer Winter", "different winter"], ["teilweise", "defaults"], ["Überschuldung", "insolvency"],
      ], 1.15);
      await loss.until(0, 0.6);
      cue("page", { level: 0.51, pan: 0.11 });
      await grow("other", 1.43);
      await loss.until(1, 0.22);
      cue("nib", { duration: 1.73, fade: 0.4 });
      await grow("loss", 1.85);
      await loss.until(2, 0.72);
      await grow("insolvency", 0.86);
      await loss.done;
    },
  },
  aggregate: {
    draw: aggregate, frames: "gather list chart draw overall dip",
    async perform({ say, grow, cue }) {
      cue("wheel", { level: 0.86 });
      const stock = say("aggregate", [["Beispiel", "includes cash"], ["Sparguthaben", "savings"]]);
      void grow("gather", Math.max(1.7, stock.times[0] - 0.66));
      await stock.until(0, 0.66);
      await grow("list", Math.max(2.15, stock.times[1] - stock.times[0] + 0.6));
      await stock.done;
      const measured = say("series", [["In den USA", "In the United States"], ["um gut", "forty-five"]], 1.55);
      cue("page", { level: 0.55 });
      await grow("chart", 1.04);
      await measured.until(0, 0.28);
      cue("nib", { level: 0.7, pan: 0.23 });
      await grow("draw", Math.max(4.5, measured.times[1] - measured.times[0] - 0.2));
      await grow("overall", 0.8);
      await measured.done;
      const dip = say("dip", [["Knick", "dip"]], 0.75);
      await dip.until(0);
      await grow("dip", 1.73);
      await dip.done;
    },
  },
  workshop: {
    draw: workshop, frames: "jobs monday friday machine sold rise flip cantillon credit keys available",
    async perform({ say, grow, cue, sound }) {
      cue("workshops");
      const jobs = say("early", [
        ["Gleiche Arbeit", "same work"], ["Montag", "Monday"], ["Freitag", "Friday"],
      ]);
      await jobs.until(0, 0.42);
      cue("hammer", { level: 0.61, pan: -0.34 });
      await grow("jobs", 1.1);
      await jobs.until(1, 0.5);
      cue("page", { pan: -0.38, level: 0.76 });
      await grow("monday", 0.75);
      await jobs.until(2, 0.48);
      cue("page", { pan: 0.38, level: 0.76 });
      await grow("friday", 0.74);
      await jobs.done;
      const price = say("late", [["hundert", "hundred"], ["Am Freitag", "Friday price"]], 1.36);
      await grow("machine", 0.94);
      await price.until(0, 0.22);
      cue("wood", { pan: -0.31, late: 0.98, level: 0.7 });
      await grow("sold", 1.48);
      await price.until(1, 0.15);
      await grow("rise", 1.96);
      await price.done;
      const again = say("reverse", [["tauschen", "change"], ["Jetzt steht", "Now the"], ["Beide", "Both"]], 1.32);
      await Promise.all([grow("rise", 0.87, 0), grow("sold", 1.09, 0)]);
      await again.until(0, 0.4);
      cue("page", { level: 0.62 });
      await grow("flip", 1.69);
      await again.until(1, 0.38);
      cue("wood", { pan: 0.31, late: 0.93, level: 0.7 });
      await grow("sold", 1.46);
      await again.until(2, 0.62);
      await grow("rise", 1.35);
      await again.done;
      sound.mood("night", { open: 790, loud: 0.19, seconds: 2.4 });
      const meaning = say("cantillon", [["Cantillon", "Cantillon"]]);
      await meaning.until(0, 1.25);
      await grow("cantillon", 1.21);
      await meaning.done;
      const next = say("power", [["Sicherheit", "collateral"]]);
      await next.until(0, 0.61);
      cue("drawer", { level: 0.74 });
      await grow("credit", 1.55);
      await next.done;
      const takeover = say("keys", [["landen", "both keys"]]);
      await takeover.until(0, 0.94);
      cue("token", { level: 0.55, late: 1.5, pan: 0.38 });
      await grow("keys", 2.08);
      await takeover.done;
      const both = say("reply", [["Preis", "price"]], 1.68);
      await both.until(0, 0.55);
      cue("hammer", { level: 0.68, pan: -0.26 });
      await grow("available", 2.32);
      await both.done;
    },
  },
  beam: {
    draw: blueprint, frames: "left right gaps wood trace",
    async perform({ say, grow, cue }) {
      const rate = say("rate", [["günstige Kredite", "cheap credit"], ["Bauvorhaben", "projects"]]);
      await rate.until(0, 0.96);
      cue("nib", { pan: -0.31 });
      void grow("left", 3.46);
      await rate.until(1, 0.47);
      cue("nib", { pan: 0.31, level: 0.63 });
      await grow("right", 3.32);
      await rate.done;
      const beam = say("beam", [["Ein einziger", "single beam"]], 1.19);
      await grow("gaps", 0.83);
      await beam.until(0, 0.44);
      cue("wood", { late: 0.39, level: 0.88 });
      await grow("wood", 0.95);
      await grow("trace", 1.56);
      await beam.done;
    },
  },
  treaty: {
    draw: treaty, frames: "deficit debt gdp figures turn court stamp",
    async perform({ say, grow, cue }) {
      cue("chamber", { level: 0.89 });
      const data = say("limits", [["Drei Prozent", "Three percent"], ["Sechzig", "Sixty"], ["Beide", "Both"]]);
      await data.until(0, 0.27);
      cue("nib", { pan: -0.24, level: 0.71 });
      await grow("deficit", 1.2);
      await data.until(1, 0.29);
      await grow("debt", 1.2);
      await data.until(2, 0.46);
      await grow("gdp", 1.07);
      await data.done;
      const council = say("council", [["Im Jahr zweitausenddrei", "In two thousand and three"], ["Europäische", "European Court"]], 1.12);
      await grow("figures", 1);
      await council.until(0);
      cue("page", { level: 0.75 });
      await grow("turn", 1.15);
      await council.until(1, 0.71);
      await grow("court", 1.43);
      await council.done;
      const rule = say("law", [["automatische", "automatic"]], 1.28);
      await rule.until(0, 0.3);
      cue("wood", { pan: 0.28, level: 0.78 });
      await grow("stamp", 0.38);
      await rule.done;
    },
  },
  ownership: {
    draw: ownership, frames: "gather close apart dawn distant fifth saving",
    async perform({ say, grow, cue }) {
      const keys = say("custody", [
        ["einzigen", "single"], ["Zugang", "access"], ["selbst verwahrt", "own keys"],
      ]);
      await keys.until(0, 1.3);
      cue("token", { level: 0.48, late: 1.25 });
      await grow("gather", 1.88);
      await keys.until(1, 0.53);
      await grow("close", 0.7);
      await keys.until(2, 0.37);
      await grow("apart", 2.23);
      await keys.done;
      const fifth = say("productivity", [["weit weg", "a long way"], ["Preisvorteil", "savings"]], 1.49);
      await grow("dawn", 1.12);
      await fifth.until(0, 1.28);
      await grow("distant", 3.78);
      await fifth.until(1, 0.92);
      cue("crust", { level: 0.65, pan: 0.23 });
      await Promise.all([grow("saving", 0.7), grow("fifth", 1.21)]);
      await fifth.done;
    },
  },
};

export async function study(names, { film, sound, teller, words, here }) {
  const read = performanceOf(film, teller, words);
  const say = (key, cues, rest) => {
    here(key);
    return read(key, cues, rest);
  };
  const cue = (name, settings) => void sound.cue(name, settings);
  sound.mood("night", { loud: 0.128, open: 680, seconds: 1.6 });
  let before;
  for (const name of names) {
    const { draw, frames, perform } = scenes[name];
    const state = Object.fromEntries(frames.split(" ").map((frame) => [frame, 0]));
    film.detail = state;
    const shot = print(film, name, (frame) => draw(frame, state, words.language === "de"));
    await shot.fade(1, before ? 1.1 : 0.91);
    before?.remove();
    film.reading = true;
    const grow = (property, seconds, end = 1) => {
      const start = state[property];
      return film.during(seconds, (v) => (state[property] = mix(start, end, smooth(v))));
    };
    await perform({ say, grow, cue, sound });
    before = shot;
  }
  film.reading = false;
  await before.fade(0, 0.87);
  before.remove();
}
