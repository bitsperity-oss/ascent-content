// Every word of the film. English and German are each written for themselves.

/** The spoken lines. `truth` is the last page. */
export const spoken = {
  en: {
    title: "Say Something",
    say: "Say something.",
    tie: "Now pull the thread tight.",
    yours: "Only your key ties this knot.",
    other: "Now be somebody else. Change one letter.",
    open: "The knot won't hold.",
    harder: "Tie it again. Pull harder.",
    tries: ({ count }) => (count === 1 ? "Another key. It doesn't fit." : `${count.toLocaleString("en")} other keys. Not one of them fits.`),
    restore: "Put the letter back.",
    self: "You just tried to forge yourself.",
    anew: "You can always say something new. What is said, nobody can bend.",
    catch: "Catch one.",
    name: "People call this Nostr.",
    account: "No account. Only your word and your key.",
    truth: [
      "Your sentence got a real fingerprint and a real signature, made on your device with the same mathematics Nostr uses (NIP-01 and BIP-340). Nothing was sent, and the key is gone when you close this.",
      "The knot is drawn from the 64 bytes of that signature. The signature covers every single character: one more or less, and it no longer fits. The knot opened because the real check said no.",
      "The people in the bay are invented and share 48 sentences among them. Each of those was really signed here, with a key of its own.",
      "A few hundred wrong keys prove nothing. It is their number that protects you: there are about as many as a 1 with 77 zeros.",
      "One honest limit: a signature tells you which key has spoken. It does not tell you which person, and not whether it is true. And what is once out in the world, you can only ask to have deleted.",
    ],
    sentences: [
      ["I love you.", 5, "ed"],
      ["I am not afraid.", 7, "w"],
      ["Come home, the soup is hot.", 17, "a"],
      ["You can stay.", 6, "n't"],
      ["I forgive you.", 6, "a"],
    ],
    own: "In your own words",
    field: "Write your own sentence on the lantern",
    done: "Done",
    choose: "Choose a sentence",
    thread: "Pull the thread tight",
    letters: ({ letter, place, all, isChanged }) => `Letter ${place} of ${all}: ${letter}. ${isChanged ? "Changed. Enter puts it back." : "Enter changes it, or type another one."} Arrows move on.`,
    catching: "Catch a lantern",
    letGo: "Let it fly",
    holds: ({ text, by }) => `${text} Signed by ${by}. The knot holds.`,
    broken: ({ text }) => `${text} The knot is open. These words were not signed.`,
  },
  de: {
    title: "Sag etwas",
    say: "Sag etwas.",
    tie: "Jetzt zieh den Faden fest.",
    yours: "Diesen Knoten knüpft nur dein Schlüssel.",
    other: "Jetzt sei mal jemand anderes. Ändere einen Buchstaben.",
    open: "Der Knoten hält nicht.",
    harder: "Knüpf ihn wieder zu. Zieh fester.",
    tries: ({ count }) => (count === 1 ? "Ein fremder Schlüssel. Er passt nicht." : `${count.toLocaleString("de")} fremde Schlüssel. Keiner passt.`),
    restore: "Mach den Buchstaben wieder richtig.",
    self: "Du wolltest dich gerade selbst fälschen.",
    anew: "Etwas Neues sagen kannst du immer. Gesagtes verbiegen kann niemand.",
    catch: "Fang dir eine.",
    name: "Das nennt man Nostr.",
    account: "Kein Konto. Nur dein Wort und dein Schlüssel.",
    truth: [
      "Dein Satz hat einen echten Fingerabdruck und eine echte Unterschrift bekommen, auf deinem Gerät und mit derselben Mathematik wie bei Nostr (NIP-01 und BIP-340). Verschickt wurde nichts, und der Schlüssel ist weg, sobald du das hier schließt.",
      "Der Knoten ist aus den 64 Bytes dieser Unterschrift gezeichnet. Sie gilt für jedes einzelne Zeichen: eins mehr oder weniger, und sie passt nicht mehr. Aufgegangen ist er, weil die echte Prüfung Nein gesagt hat.",
      "Die Leute in der Bucht sind erfunden und teilen sich 48 Sätze. Jeder davon ist hier wirklich unterschrieben worden, mit einem eigenen Schlüssel.",
      "Ein paar hundert falsche Schlüssel beweisen nichts. Dich schützt, wie viele es gibt: etwa eine 1 mit 77 Nullen.",
      "Und ehrlich: Eine Unterschrift sagt dir, welcher Schlüssel gesprochen hat. Sie sagt dir nicht, welcher Mensch, und auch nicht, ob es stimmt. Und was einmal draußen ist, holst du nicht mehr zurück. Du kannst nur bitten, dass es gelöscht wird.",
    ],
    sentences: [
      ["Ich liebe dich.", 7, "bt"],
      ["Ich habe keine Angst.", 9, "m"],
      ["Komm heim, die Suppe ist warm.", 15, "P"],
      ["Du fehlst mir.", 10, "d"],
      ["Wir sehen uns am Meer.", 5, "a"],
    ],
    own: "Mit deinen Worten",
    field: "Schreib deinen eigenen Satz auf die Laterne",
    done: "Fertig",
    choose: "Such dir einen Satz aus",
    thread: "Den Faden festziehen",
    letters: ({ letter, place, all, isChanged }) => `Buchstabe ${place} von ${all}: ${letter}. ${isChanged ? "Geändert. Enter macht ihn wieder richtig." : "Enter ändert ihn, oder tipp einen anderen."} Pfeiltasten gehen weiter.`,
    catching: "Eine Laterne fangen",
    letGo: "Wieder fliegen lassen",
    holds: ({ text, by }) => `${text} Unterschrieben von ${by}. Der Knoten hält.`,
    broken: ({ text }) => `${text} Der Knoten ist offen. Diese Worte hat niemand unterschrieben.`,
  },
};

/** Whose hand writes how. */
const PEOPLE = [
  ["Nora Lind", "Shadows"],
  ["Elif Aydın", "Handlee"],
  ["Tomás Rivera", "Grace"],
  ["Amara Diallo", "Sedgwick"],
  ["Jonas Weidt", "Nothing"],
  ["Ida Holm", "Aurore"],
  ["Yuki Tanabe", "Kurenaido"],
  ["Plumb", "Plex Mono"],
];
const HANDS = ["Marck", "Mansalva", "Cedarville", "Shadows", "Kurenaido", "Handlee", "Nothing"];
export const FONTS = ["Marck", "Aurore", "Nothing", "Shadows", "Handlee", "Grace", "Sedgwick", "Kurenaido", "Mansalva", "Cedarville", "Plex Mono"];

// Three sentences for each of the eight, in the order above, then twenty-four from people who show nothing but their key.
const VOICES = {
  en: `Eleven years I have been drawing this bridge.|Measure twice. Then ask somebody.|I still have the first sketch.
It holds. I did the sums four times.|Wind is only a number until you stand in it.|I miss the smell of my mother's kitchen.
The bread is out. Come while it's warm.|Who has my good knife?|The first loaf is for the early ones.
I'll sing again tomorrow.|Somebody hummed along. I heard you.|Quiet is a song too.
Forty years of other people's letters. This one is mine.|The light is on. It is always on.|Tea?
I remember the winter the bay froze over.|For my granddaughter, when she is old enough.|I danced here in 1961.
I only understood it when I built it.|Question of the day: why is the night dark?|My students know more than I do. Good.
Checked the drawings. Bolt 14 is loose.|Night shift. All quiet.|I am an agent. I sign with my own key.
It's a girl.|Day 100 without a cigarette.|Does anyone have a ladder?|I passed!|To whoever brought back my wallet: thank you.|The plums are ripe. Take some.
I was wrong about you.|Dad, your old radio works again.|Lost: grey cat. Answers to Captain.|We lost 4 to 0. Best day ever.|I'm learning to swim. I'm 58.|Look up. Right now.
The heron is back.|I quit today. So happy.|She said yes.|Free apples. Bring a bag.|Good night, everybody.|I wrote a poem. It doesn't rhyme.
Who else can't sleep?|Your song got me through the winter.|Found: grey cat.|I can show you guitar.|Rain at last.|First message. Hello, world.`,
  de: `Seit elf Jahren zeichne ich diese Brücke.|Zweimal messen. Dann jemanden fragen.|Die erste Skizze hab ich noch.
Sie hält. Ich hab viermal gerechnet.|Wind ist nur eine Zahl, bis man drin steht.|Mir fehlt der Geruch von Mamas Küche.
Das Brot ist raus. Kommt, solange es warm ist.|Wer hat mein gutes Messer?|Der erste Laib ist für die Frühen.
Morgen singe ich wieder.|Da hat jemand mitgesummt. Ich hab dich gehört.|Stille ist auch ein Lied.
Vierzig Jahre fremde Briefe. Der hier ist meiner.|Das Licht ist an. Es ist immer an.|Tee?
Ich weiß noch, wie die Bucht zugefroren war.|Für meine Enkelin, wenn sie groß ist.|1961 hab ich hier getanzt.
Verstanden hab ich es erst beim Bauen.|Frage des Tages: Warum ist die Nacht dunkel?|Meine Schüler wissen mehr als ich. Gut so.
Zeichnungen geprüft. Schraube 14 ist locker.|Nachtschicht. Alles ruhig.|Ich bin ein Agent und unterschreibe mit eigenem Schlüssel.
Es ist ein Mädchen.|Tag 100 ohne Zigarette.|Hat jemand eine Leiter?|Bestanden!|Wer immer mein Portemonnaie gebracht hat: danke.|Die Pflaumen sind reif. Nehmt euch welche.
Ich hab mich in dir getäuscht.|Papa, dein altes Radio läuft wieder.|Graue Katze entlaufen. Hört auf Käpt'n.|0:4 verloren. Schönster Tag.|Ich lerne schwimmen. Mit 58.|Schau nach oben. Jetzt.
Der Reiher ist wieder da.|Heute gekündigt. Bin so froh.|Sie hat Ja gesagt.|Äpfel zu verschenken. Tasche mitbringen.|Gute Nacht zusammen.|Ich hab ein Gedicht geschrieben. Es reimt sich nicht.
Wer kann auch nicht schlafen?|Dein Lied hat mich durch den Winter gebracht.|Graue Katze gefunden.|Ich zeig dir, wie man Gitarre spielt.|Endlich Regen.|Erste Nachricht. Hallo, Welt.`,
};
/** The voices of the bay: { text, by, hand }. `by` is missing where only the key is known. */
export const voicesOf = (language) =>
  VOICES[language].split(/[|\n]/).map((text, i) => {
    const [by, hand] = PEOPLE[Math.floor(i / 3)] ?? [];
    return { text, by, hand: hand ?? HANDS[i % HANDS.length] };
  });
