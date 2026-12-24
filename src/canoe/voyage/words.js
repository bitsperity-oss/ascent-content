const all = {
  en: {
    rise: "Hold the bow under the rising star.",
    next: "When it stands too high, another rises from the same place.",
    cloud: "No stars. Keep the swell coming from the right.",
    north: "At home nobody has ever seen this star.",
    climb: "It climbs with every night you sail.",
    up: "Look up.",
    zenith: "Makaliʻi, right above the mast.",
    under: "Your island lies under these stars.",
    west: "Then turn west, and stay under them.",
    bird: "In the morning this bird comes from land.",
    island: "You sat still. The island came.",
    today: "A thousand years later the stars have moved.",
    name: "Now it is Hōkūleʻa that stands above the islands.",
    again: "And a canoe of that name sails by them.",
    soundOn: "sound on",
    soundOff: "sound off",
    help: "A canoe at night. Left and right steer, up and down raise and lower your eyes.",
  },
  de: {
    rise: "Halt den Bug unter den Stern, der aufgeht.",
    next: "Steht er zu hoch, kommt der nächste an derselben Stelle.",
    cloud: "Keine Sterne. Lass die Dünung immer von rechts kommen.",
    north: "Diesen Stern hat zu Hause noch nie jemand gesehen.",
    climb: "Er steigt mit jeder Nacht, die du fährst.",
    up: "Schau nach oben.",
    zenith: "Makaliʻi, genau über dem Mast.",
    under: "Unter diesen Sternen liegt deine Insel.",
    west: "Dann nach Westen, und immer unter ihnen bleiben.",
    bird: "Am Morgen kommt dieser Vogel vom Land.",
    island: "Du bist sitzen geblieben. Die Insel ist gekommen.",
    today: "Tausend Jahre später sind die Sterne gewandert.",
    name: "Jetzt steht Hōkūleʻa über den Inseln.",
    again: "Und ein Kanu, das so heißt, fährt nach ihnen.",
    soundOn: "Ton an",
    soundOff: "Ton aus",
    help: "Ein Kanu bei Nacht. Links und rechts steuern, hoch und runter heben und senken den Blick.",
  },
};

export let words = all.en;
export function speak(wanted) {
  const language = wanted.map((name) => name.toLowerCase().split("-")[0]).find((name) => name in all) ?? "en";
  words = all[language];
  document.documentElement.lang = language;
}
