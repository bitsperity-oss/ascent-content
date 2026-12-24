const all = {
  en: {
    begin: "Put something under the rain.",
    rhythm: "Every leak keeps its own time.",
    full: "Full. Tap it to pour it out.",
    whole: "Not a drop on the floor. The roof is playing.",
    soundOn: "sound on",
    soundOff: "sound off",
    things: { bucket: "Bucket", pot: "Copper pot", bowl: "Bowl", jar: "Jam jar", glass: "Wine glass", bell: "Upturned bell" },
    help: (name) => `${name}. Arrow keys move it, Enter pours it out.`,
  },
  de: {
    begin: "Stell etwas unter den Regen.",
    rhythm: "Jedes Loch hat seinen eigenen Takt.",
    full: "Voll. Tipp es an, dann fließt es ab.",
    whole: "Kein Tropfen mehr am Boden. Das Dach spielt.",
    soundOn: "Ton an",
    soundOff: "Ton aus",
    things: { bucket: "Eimer", pot: "Kupfertopf", bowl: "Schale", jar: "Marmeladenglas", glass: "Weinglas", bell: "Umgedrehte Glocke" },
    help: (name) => `${name}. Pfeiltasten bewegen es, Enter leert es aus.`,
  },
};

export let words = all.en;
export function speak(wanted) {
  const language = wanted.map((name) => name.toLowerCase().split("-")[0]).find((name) => name in all) ?? "en";
  words = all[language];
  document.documentElement.lang = language;
}
