const all = {
  en: {
    begin: "One boat is still out there.",
    follows: "It steers for your light.",
    dark: "The lamp is out.",
    heard: "Somebody heard the bell.",
    home: "Everyone is home.",
    soundOn: "sound on",
    soundOff: "sound off",
    bell: "Ring the bell",
    sea: "The sea at night. Arrow keys turn the lamp. When the lamp is out, Enter rings the bell.",
  },
  de: {
    begin: "Ein Boot ist noch draußen.",
    follows: "Es hält auf dein Licht zu.",
    dark: "Die Lampe ist aus.",
    heard: "Jemand hat die Glocke gehört.",
    home: "Alle sind daheim.",
    soundOn: "Ton an",
    soundOff: "Ton aus",
    bell: "Glocke läuten",
    sea: "Das Meer bei Nacht. Pfeiltasten drehen die Lampe. Ist sie aus, läutet Enter die Glocke.",
  },
};

export let words = all.en;
export function speak(wanted) {
  const language = wanted.map((name) => name.toLowerCase().split("-")[0]).find((name) => name in all) ?? "en";
  words = all[language];
  document.documentElement.lang = language;
}
