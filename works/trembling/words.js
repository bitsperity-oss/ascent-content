const all = {
  en: {
    title: "It Never Holds Still",
    begin: "Hold it still.",
    recorded: (day) => `This is ${day}, recorded.`,
    live: "These are the last 24 hours.",
    count: (n) => `${n} times. An ordinary day.`,
    since: "And every strong one since 1970:",
    end: "It was never in one piece.",
    soundOn: "sound on",
    soundOff: "sound off",
    globe: "The Earth. Hold it with the hand or the space bar, turn it with the arrow keys.",
    place: (place) => place,
  },
  de: {
    title: "Sie hält nie still",
    begin: "Halt sie still.",
    recorded: (day) => `Das ist der ${day}, aufgezeichnet.`,
    live: "Das sind die letzten 24 Stunden.",
    count: (n) => `${n} Mal. Ein ganz normaler Tag.`,
    since: "Und jedes starke seit 1970:",
    end: "Sie war nie aus einem Stück.",
    soundOn: "Ton an",
    soundOff: "Ton aus",
    globe: "Die Erde. Halt sie mit der Hand oder der Leertaste, dreh sie mit den Pfeiltasten.",
    // The service names places in English; the direction at least can be said in German.
    place: (place) => place.replace(/^(\d+) km ([NSEW]+) of /, (_, km, way) => `${km} km ${way.replaceAll("E", "O")} von `),
  },
};

export let words = all.en;
export function speak(wanted) {
  const language = wanted.map((name) => name.toLowerCase().split("-")[0]).find((name) => name in all) ?? "en";
  words = all[language];
  document.documentElement.lang = language;
}
