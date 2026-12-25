// Every word of the film. English and German are each written for themselves.
/** What the narrator says, in the order of the film. shared/together/speak.py makes the sound of each. */
export const told = ["fake", "trust", "idea", "stepOne", "stepTwo", "why", "stepThree", "name", "take", "next"];

export const SPOKEN = {
  en: {
    title: "Say Something",
    fake: "Your name, your picture, and a sentence that you never said. Today anybody can fake that in a minute.",
    trust: "Whether a post is really yours, only the platform knows. Everybody else has to believe it.",
    idea: "It would be better if every sentence carried its own proof.",
    stepOne: "You write something, and your device ties a knot around it. That knot is your signature. Only your secret key can tie it.",
    stepTwo: "Now somebody changes a single letter. And the knot no longer holds.",
    why: "Because every single letter is tied in. Change one, and the knot comes undone.",
    stepThree: "Anybody can check that on their own device. All it takes is your public name. No company has to be asked.",
    name: "There is already a network that works like this. It is called Nostr. It belongs to no company, and many different apps use it. If you leave one app, you take your name and your contacts along.",
    take: "Anybody can copy your photo. But without your key, nobody can sign as you.",
    next: "But do you have to give your key to every app for that?",
    s1: "Sign it", s2: "Any change shows", s3: "Anybody can check",
    // What is said, which letter somebody changes, and into what. Then the letter that the film changes itself.
    sentence: { text: "I will not sell my boat.", at: 9, to: "w", more: [11, "t"] },
    ago: "just now",
    stranger: "a stranger",
    record: "What the platform knows: somebody else wrote this.",
    replies: [["ida", "Ida Holm", "But you love that boat!"], ["tomas", "Tomás Rivera", "I'll take it. How much?"]],
    proof: "the proof goes here",
    yours: "your sentence",
    signature: "your signature",
    device: "your device",
    secret: "your secret key",
    stays: "it stays on your device",
    tap: "Tap a letter to change it",
    fails: "The signature no longer fits.",
    devices: ["Ida’s device", "Tomás’s device", "Amara’s device"],
    fits: "Signed by Jonas. It fits.",
    changed: "Somebody changed this.",
    apps: ["a chat app", "a photo app", "a music app"],
    who: "your name",
    contacts: "your contacts",
    key: "your key",
    give: "Your key, please?",
    holds: ({ text }) => `${text} The signature fits.`,
    broken: ({ text }) => `${text} The signature does not fit these words.`,
    truth: [
      "The sentence on the lantern got a real fingerprint and a real signature, made on your device with the same mathematics Nostr uses (NIP-01 and BIP-340). Nothing was sent, and the key is gone when you close this.",
      "The knot is drawn from the 64 bytes of that signature, which covers every single character. Whenever the knot came undone, the real check had just said no. The three copies in the boats were each checked for themselves.",
      "The people and the post are invented. The threads from the letters and the two app windows are only drawn. The 48 sentences over the bay were each really signed here, with a key of its own.",
      "One honest limit: a signature tells you which key has spoken. It does not tell you which person, and not whether it is true. And what is once out in the world, you can only ask to have deleted.",
    ],
  },
  de: {
    title: "Sag etwas",
    fake: "Dein Name, dein Bild und ein Satz, den du nie gesagt hast. So etwas fälscht heute jeder in einer Minute.",
    trust: "Ob ein Beitrag wirklich von dir ist, weiß nur die Plattform. Alle anderen müssen es glauben.",
    idea: "Besser wäre es, wenn jeder Satz seinen Beweis gleich mitbringt.",
    stepOne: "Du schreibst etwas, und dein Gerät knüpft einen Knoten darum. Dieser Knoten ist deine Unterschrift. Knüpfen kann ihn nur dein geheimer Schlüssel.",
    stepTwo: "Jetzt ändert jemand einen einzigen Buchstaben. Und schon hält der Knoten nicht mehr.",
    why: "Denn jeder einzelne Buchstabe ist mit eingeknüpft. Änderst du einen, geht der Knoten auf.",
    stepThree: "Nachprüfen kann das jeder, auf dem eigenen Gerät. Dafür reicht dein öffentlicher Name. Keine Firma muss gefragt werden.",
    name: "Ein Netz, das so funktioniert, gibt es schon. Es heißt Nostr. Es gehört keiner Firma, und viele verschiedene Apps benutzen es. Verlässt du eine App, nimmst du deinen Namen und deine Kontakte einfach mit.",
    take: "Dein Foto kann jeder kopieren. Aber ohne deinen Schlüssel kann niemand als du unterschreiben.",
    next: "Aber musst du dafür jeder App deinen Schlüssel geben?",
    s1: "Unterschreiben", s2: "Jede Änderung fällt auf", s3: "Jeder kann prüfen",
    sentence: { text: "Das ist kein Abschied.", at: 8, to: "m", more: [0, "W"] },
    ago: "gerade eben",
    stranger: "ein Fremder",
    record: "Was die Plattform weiß: Das hat jemand anderes geschrieben.",
    replies: [["ida", "Ida Holm", "Du gehst? Ach nein."], ["tomas", "Tomás Rivera", "Mach’s gut, Jonas!"]],
    proof: "hier kommt der Beweis hin",
    yours: "dein Satz",
    signature: "deine Unterschrift",
    device: "dein Gerät",
    secret: "dein geheimer Schlüssel",
    stays: "er bleibt auf deinem Gerät",
    tap: "Tipp auf einen Buchstaben",
    fails: "Die Unterschrift passt nicht mehr.",
    devices: ["Idas Gerät", "Tomás’ Gerät", "Amaras Gerät"],
    fits: "Von Jonas unterschrieben. Passt.",
    changed: "Das hat jemand verändert.",
    apps: ["eine Chat-App", "eine Foto-App", "eine Musik-App"],
    who: "dein Name",
    contacts: "deine Kontakte",
    key: "dein Schlüssel",
    give: "Deinen Schlüssel, bitte?",
    holds: ({ text }) => `${text} Die Unterschrift passt.`,
    broken: ({ text }) => `${text} Die Unterschrift passt nicht zu diesen Worten.`,
    truth: [
      "Der Satz auf der Laterne hat einen echten Fingerabdruck und eine echte Unterschrift bekommen, auf deinem Gerät und mit derselben Mathematik wie bei Nostr (NIP-01 und BIP-340). Verschickt wurde nichts, und der Schlüssel ist weg, sobald du das hier schließt.",
      "Der Knoten ist aus den 64 Bytes dieser Unterschrift gezeichnet, und sie gilt für jedes einzelne Zeichen. Immer wenn er aufging, hatte die echte Prüfung gerade Nein gesagt. Auch die drei Kopien in den Booten wurden jede für sich geprüft.",
      "Die Leute und der Beitrag sind erfunden. Die Fäden von den Buchstaben und die beiden App-Fenster sind nur gemalt. Die 48 Sätze über der Bucht sind hier wirklich unterschrieben worden, jeder mit einem eigenen Schlüssel.",
      "Und ehrlich: Eine Unterschrift sagt dir, welcher Schlüssel gesprochen hat. Sie sagt dir nicht, welcher Mensch, und auch nicht, ob es stimmt. Und was einmal draußen ist, kannst du nur noch zu löschen bitten.",
    ],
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
