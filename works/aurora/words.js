const all = {
  en: {
    title: "Sing to the Sky",
    begin: "Sing to it.",
    hum: "Hum anything.",
    hand: "Then play it with your hand.",
    answers: "It answers.",
    whole: "All of this was you.",
    both: "You sang this together.",
    ear: "let it hear you",
    hears: "it hears you",
    soundOn: "sound on",
    soundOff: "sound off",
    sky: "The night sky. Draw on it, or play the keys A to L.",
  },
  de: {
    title: "Sing dem Himmel",
    begin: "Sing ihm etwas vor.",
    hum: "Summ, was du willst.",
    hand: "Dann spiel es mit der Hand.",
    answers: "Er antwortet.",
    whole: "Das alles warst du.",
    both: "Das habt ihr zusammen gesungen.",
    ear: "lass ihn zuhören",
    hears: "er hört dich",
    soundOn: "Ton an",
    soundOff: "Ton aus",
    sky: "Der Nachthimmel. Zeichne darauf oder spiel die Tasten A bis L.",
  },
};

export let words = all.en;
export function speak(wanted) {
  const language = wanted.map((name) => name.toLowerCase().split("-")[0]).find((name) => name in all) ?? "en";
  words = all[language];
  document.documentElement.lang = language;
}
