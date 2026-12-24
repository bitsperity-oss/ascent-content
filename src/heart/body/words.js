const all = {
  en: {
    press: "Press.",
    loose: "And let go. Only then does it fill.",
    faster: "Faster. Almost two a second.",
    slower: "Slower. It has to fill.",
    release: "Let go all the way.",
    stay: "Don't stop.",
    look: "You are reaching her head.",
    twitch: "That one wasn't you.",
    now: "Let go now.",
    beats: "She does it herself.",
    two: "There were two.",
    end: "That was your rhythm.\nIt is the one that saves lives.",
    soundOn: "sound on",
    soundOff: "sound off",
    help: "A heart. Press and let go, with a finger, the mouse or the space bar, about two times a second.",
  },
  de: {
    press: "Drück.",
    loose: "Und lass los. Erst dann füllt es sich.",
    faster: "Schneller. Fast zweimal in der Sekunde.",
    slower: "Langsamer. Es muss sich füllen.",
    release: "Lass ganz los.",
    stay: "Hör nicht auf.",
    look: "Du erreichst ihren Kopf.",
    twitch: "Der war nicht von dir.",
    now: "Jetzt lass los.",
    beats: "Sie macht es selbst.",
    two: "Es waren zwei.",
    end: "Das war dein Takt.\nEs ist der, der Leben rettet.",
    soundOn: "Ton an",
    soundOff: "Ton aus",
    help: "Ein Herz. Drück und lass los, mit dem Finger, der Maus oder der Leertaste, fast zweimal in der Sekunde.",
  },
};

export let words = all.en;
export function speak(wanted) {
  const language = wanted.map((name) => name.toLowerCase().split("-")[0]).find((name) => name in all) ?? "en";
  words = all[language];
  document.documentElement.lang = language;
}
