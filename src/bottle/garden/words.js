const all = {
  en: {
    turn: "Turn it towards the light.",
    tap: "Tap the glass and it rains.",
    sprout: "Something will come up there.",
    on: "It goes on without you.",
    sealed: "closed on",
    away: (time) => `You were away for ${time}.`,
    minutes: (n) => (n === 1 ? "a minute" : `${n} minutes`),
    hours: (n) => (n === 1 ? "an hour" : `${n} hours`),
    days: (n) => (n === 1 ? "a day" : `${n} days`),
    bloom: "It flowered while nobody looked.",
    snail: "Somebody has moved in.",
    soundOn: "sound on",
    soundOff: "sound off",
    glass: "A garden in a bottle. Left and right turn it, up and down raise and lower your eyes, Enter makes it rain where the light falls.",
  },
  de: {
    turn: "Dreh sie zum Licht.",
    tap: "Tipp ans Glas, dann regnet es.",
    sprout: "Da wird etwas wachsen.",
    on: "Es wächst weiter, auch ohne dich.",
    sealed: "verschlossen am",
    away: (time) => `Du warst ${time} weg.`,
    minutes: (n) => (n === 1 ? "eine Minute" : `${n} Minuten`),
    hours: (n) => (n === 1 ? "eine Stunde" : `${n} Stunden`),
    days: (n) => (n === 1 ? "einen Tag" : `${n} Tage`),
    bloom: "Es hat geblüht, als niemand hinsah.",
    snail: "Hier ist jemand eingezogen.",
    soundOn: "Ton an",
    soundOff: "Ton aus",
    glass: "Ein Garten in einer Flasche. Links und rechts drehen sie, hoch und runter heben und senken den Blick, Enter lässt es dort regnen, wo das Licht hinfällt.",
  },
};

export let words = all.en;
export function speak(wanted) {
  const language = wanted.map((name) => name.toLowerCase().split("-")[0]).find((name) => name in all) ?? "en";
  words = all[language];
  document.documentElement.lang = language;
}
