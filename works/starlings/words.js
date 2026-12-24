const TEXTS = {
  en: {
    title: "Pick One",
    pick: "Pick one.",
    hold: "Hold to fold your wings.",
    lost: "Which one was it?",
    seven: "Each one only follows the few beside it.",
    giant: "Together they are bigger than you.",
    asleep: "They are asleep. You are still hungry.",
    canvas: "The falcon. The arrow keys steer it, the space bar folds its wings.",
    on: "sound on",
    off: "sound off",
  },
  de: {
    title: "Such dir einen aus",
    pick: "Such dir einen aus.",
    hold: "Halten legt die Flügel an.",
    lost: "Welcher war es?",
    seven: "Jeder folgt nur den paar neben sich.",
    giant: "Zusammen sind sie größer als du.",
    asleep: "Sie schlafen. Du hast noch Hunger.",
    canvas: "Der Falke. Die Pfeiltasten lenken ihn, die Leertaste legt die Flügel an.",
    on: "Ton an",
    off: "Ton aus",
  },
};

export let words = TEXTS.en;
export function speak(languages) {
  const language = languages.map((one) => one.slice(0, 2)).find((one) => TEXTS[one]) ?? "en";
  words = TEXTS[language];
  document.documentElement.lang = language;
  document.title = words.title;
}
