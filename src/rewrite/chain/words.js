const TEXTS = {
  en: {
    title: "Take It Back",
    pull: "10,000 bitcoin for two pizzas. Take them back.",
    wrong: "Now every block after it is wrong.",
    forge: "Hold to forge this one again.",
    tries: (n) => `${n} tries`,
    alone: (t) => `At your speed: about ${t}.`,
    above: (n) => `And ${n} more stand on top of it.`,
    found: "You found it. Now the next one.",
    built: "Everyone else kept building.",
    copies: "And each of them has the whole tower.",
    paid: "The pizzas stay paid.",
    hours: (n) => `${n} hours`,
    days: (n) => `${n} days`,
    canvas: "A tower of blocks. The right arrow key pulls the payment out, the space bar forges the block again.",
    on: "sound on",
    off: "sound off",
  },
  de: {
    title: "Nimm es zurück",
    pull: "10.000 Bitcoin für zwei Pizzen. Hol sie dir zurück.",
    wrong: "Jetzt stimmt kein Block mehr, der danach kam.",
    forge: "Halten, um ihn neu zu schmieden.",
    tries: (n) => `${n} Versuche`,
    alone: (t) => `In deinem Tempo: etwa ${t}.`,
    above: (n) => `Und darauf stehen noch ${n}.`,
    found: "Gefunden. Jetzt der nächste.",
    built: "Alle anderen haben weitergebaut.",
    copies: "Und jeder von ihnen hat den ganzen Turm.",
    paid: "Die Pizzen bleiben bezahlt.",
    hours: (n) => `${n} Stunden`,
    days: (n) => `${n} Tage`,
    canvas: "Ein Turm aus Blöcken. Die Pfeiltaste nach rechts zieht die Zahlung heraus, die Leertaste schmiedet den Block neu.",
    on: "Ton an",
    off: "Ton aus",
  },
};

export let words = TEXTS.en;
let language = "en";
export const number = (n) => Math.round(n).toLocaleString(language);
export function speak(languages) {
  language = languages.map((one) => one.slice(0, 2)).find((one) => TEXTS[one]) ?? "en";
  words = TEXTS[language];
  document.documentElement.lang = language;
  document.title = words.title;
}
