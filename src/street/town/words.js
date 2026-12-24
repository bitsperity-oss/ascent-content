const months = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  de: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
};
const all = {
  en: {
    move: "Move the sun.",
    year: "Lift it, and it is summer.",
    find: "On one evening it sets right at the end of the street. Find it.",
    found: "This is the evening.",
    twice: "It comes twice a year.",
    else: "Somewhere else it is another evening.",
    never: "Here the sun does not rise today.",
    always: "Here the sun does not set today.",
    date: (day, month) => `${day} ${months.en[month]}`,
    place: (degrees) => (degrees === 0 ? "Equator" : `${Math.abs(degrees)}° ${degrees > 0 ? "N" : "S"}`),
    latitude: "How far north or south the street lies",
    soundOn: "sound on",
    soundOff: "sound off",
    help: "A street and its sun. Left and right move the hour, up and down the time of year.",
  },
  de: {
    move: "Beweg die Sonne.",
    year: "Heb sie an, und es wird Sommer.",
    find: "An einem Abend geht sie genau am Ende der Straße unter. Finde ihn.",
    found: "Das ist der Abend.",
    twice: "Es gibt ihn zweimal im Jahr.",
    else: "Anderswo ist es ein anderer.",
    never: "Hier geht die Sonne heute nicht auf.",
    always: "Hier geht die Sonne heute nicht unter.",
    date: (day, month) => `${day}. ${months.de[month]}`,
    place: (degrees) => (degrees === 0 ? "Äquator" : `${Math.abs(degrees)}° ${degrees > 0 ? "N" : "S"}`),
    latitude: "Wie weit nördlich oder südlich die Straße liegt",
    soundOn: "Ton an",
    soundOff: "Ton aus",
    help: "Eine Straße und ihre Sonne. Links und rechts verschieben die Stunde, hoch und runter die Jahreszeit.",
  },
};
/** Towns that people know, by how far north they lie. */
export const TOWNS = [[69.6, "Tromsø"], [64.1, "Reykjavík"], [59.3, "Stockholm"], [55.8, "Moscow", "Moskau"], [52.5, "Berlin"], [48.9, "Paris"], [45.4, "Milan", "Mailand"], [40.7, "New York"], [37.6, "Seoul"], [35.7, "Tokyo", "Tokio"], [30, "Cairo", "Kairo"], [25, "Dubai"], [19.1, "Mumbai"], [14.7, "Dakar"], [9, "Addis Ababa", "Addis Abeba"], [4.7, "Bogotá"], [0, "Quito"], [-6.2, "Jakarta"], [-12, "Lima"], [-16.5, "La Paz"], [-22.9, "Rio de Janeiro"], [-26.2, "Johannesburg"], [-33.9, "Sydney"], [-41.3, "Wellington"], [-54.8, "Ushuaia"]];

export let words = all.en;
export let language = "en";
export function speak(wanted) {
  language = wanted.map((name) => name.toLowerCase().split("-")[0]).find((name) => name in all) ?? "en";
  words = all[language];
  document.documentElement.lang = language;
}
