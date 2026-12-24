const all = {
  en: {
    pull: "Pull it up and let go.",
    higher: "Higher.",
    split: "They began a tenth of a millimetre apart.",
    back: "Now pull time back.",
    chance: "None of this was chance.",
    many: "Now three hundred.",
    end: "Nobody else has this picture.",
    keep: "keep the picture",
    leave: "back",
    how: "Hold the picture, or right-click it, to save it.",
    soundOn: "sound on",
    soundOff: "sound off",
    help: "A pendulum with two arms. Drag its light and let go. With the keys, the arrows lift it, Enter lets go, and then left and right move time.",
    caption: (a, b, many) => `${a}°  ${b}°  /  ${many} pendulums, one light`,
  },
  de: {
    pull: "Zieh es hoch und lass los.",
    higher: "Höher.",
    split: "Am Anfang trennte sie ein Zehntelmillimeter.",
    back: "Jetzt zieh die Zeit zurück.",
    chance: "Nichts davon war Zufall.",
    many: "Und jetzt dreihundert.",
    end: "Dieses Bild hat sonst niemand.",
    keep: "Bild behalten",
    leave: "zurück",
    how: "Halt das Bild gedrückt oder klick rechts darauf, dann kannst du es sichern.",
    soundOn: "Ton an",
    soundOff: "Ton aus",
    help: "Ein Pendel mit zwei Armen. Zieh an seinem Licht und lass los. Mit den Tasten heben es die Pfeile, Enter lässt los, danach bewegen links und rechts die Zeit.",
    caption: (a, b, many) => `${a}°  ${b}°  /  ${many} Pendel, ein Licht`,
  },
};

export let words = all.en;
export function speak(wanted) {
  const language = wanted.map((name) => name.toLowerCase().split("-")[0]).find((name) => name in all) ?? "en";
  words = all[language];
  document.documentElement.lang = language;
}
