// Every word of the film. English and German are each written for themselves.
/** What the narrator says, in the order of the film. shared/together/speak.py makes the sound of each. */
export const told = ["fake", "trust", "idea", "stepOne", "empty", "lie", "stepTwo", "why", "stepThree", "clock", "name", "take", "next"];

export const SPOKEN = {
  en: {
    title: "Say Something",
    fake: "This morning Ida showed me a post from Jonas. Somebody’s changed just the last character.",
    trust: "A statement becomes a question. On a screenshot they look equally convincing.",
    idea: "What if you could tell exactly what Jonas wrote?",
    stepOne: "Here are his words. The bridge is up. Jonas signs that exact sentence with his private key. Watch the signature take shape as a knot.",
    empty: "Wait a moment. Can you see a bridge anywhere?",
    lie: "There’s only water. The knot still holds. A false statement can carry a perfectly good signature.",
    stepTwo: "Now we’ll change the full stop to a question mark.",
    why: "Every letter is the same. Yet the signature no longer fits. Even the full stop counts.",
    stepThree: "Ida’s phone can check for itself. It needs the message, the signature, and the public key Ida knows belongs to Jonas.",
    clock: "On Nostr, even the time is signed. What if Jonas set his clock wrong yesterday?",
    clockRead: "On Noster, even the time is signed. What if Jonas set his clock wrong yesterday?",
    name: "The key connects the two. Ida changes apps. She finds the same post again. And she can check it there too.",
    take: "A signature tells Ida if someone changed the message. For the truth, she’ll have to walk down to the river.",
    next: "Does Jonas have to trust every app with his private key just to write a message?",
    s1: "Sign it", s2: "Any change shows", s3: "Anybody can check",
    sentence: { text: "The bridge is up.", at: 16, to: "?" },
    ago: "just now",
    stranger: "a stranger",
    record: "Someone edited the screenshot.",
    replies: [["ida", "Ida Holm", "Is it safe to cross?"], ["tomas", "Tomás Rivera", "I’ll go look."]],
    proof: "the proof goes here",
    yours: "Jonas’s words",
    signature: "signature",
    device: "Jonas’s device",
    secret: "Jonas’s private key",
    stays: "it stays on this device",
    fails: "The signature no longer fits.",
    devices: ["Ida’s device", "Tomás’s device", "Amara’s device"],
    fits: "Jonas’s key fits.",
    changed: "Somebody changed this.",
    apps: ["a chat app", "a photo app", "a music app"],
    who: "Jonas’s name",
    contacts: "his contacts",
    key: "Jonas’s key",
    give: "Jonas, your key?",
    holds: ({ text }) => `${text} The signature fits.`,
    broken: ({ text }) => `${text} The signature does not fit these words.`,
    truth: [
      "The sentence on the lantern got a real fingerprint and a real signature, made on Jonas’s device with the same mathematics Nostr uses (NIP-01 and BIP-340). Nothing was sent, and the key is gone when you close this.",
      "The knot is drawn from the 64 bytes of that signature, which covers every single character. Whenever the knot came undone, the real check had just said no. The three copies in the boats were each checked for themselves.",
      "The people and the post are invented. The threads from the letters and the two app windows are only drawn. The 48 sentences over the bay were each really signed here, with a key of its own.",
      "In this example Jonas’s device reads 06:10. Correcting its signed time by half an hour breaks the signature. A valid signature alone can’t prove what time it was, who was holding the device or whether the bridge is open.",
      "Nostr NIP-01 specifies the signed fields. NIP-09 lets an author request deletion. Other people can still keep copies.",
    ],
  },
  de: {
    title: "Sag etwas",
    fake: "Heute Morgen zeigt Ida mir diesen Beitrag von Jonas. Nur das letzte Zeichen hat jemand ausgetauscht.",
    trust: "Aus einer Behauptung wird eine Frage. Auf einem Bildschirmfoto sieht beides gleich echt aus.",
    idea: "Wie wäre es, wenn jedes Wort seine eigene Spur hinterließe?",
    stepOne: "Hier sind seine Worte. Der Steg steht. Mit seinem privaten Schlüssel unterschreibt Jonas genau diesen Satz. Wir machen die Unterschrift als Knoten sichtbar.",
    empty: "Einen Augenblick. Siehst du den Steg irgendwo?",
    lie: "Da ist nur Wasser. Der Knoten hält trotzdem. Auch eine falsche Nachricht kann eine gültige Unterschrift tragen.",
    stepTwo: "Und jetzt machen wir aus dem Punkt ein Fragezeichen.",
    why: "Kein einziger Buchstabe hat sich geändert. Trotzdem passt die Unterschrift nicht mehr. Selbst der Punkt gehört dazu.",
    stepThree: "Idas Gerät kann das selbst prüfen. Es braucht die Nachricht, die Unterschrift und den öffentlichen Schlüssel, den Ida von Jonas kennt.",
    clock: "Bei Nostr gehört sogar die Uhrzeit zum unterschriebenen Text. Aber was, wenn Jonas die Uhr gestern schon falsch gestellt hat?",
    clockRead: "Bei Noster gehört sogar die Uhrzeit zum unterschriebenen Text. Aber was, wenn Jonas die Uhr gestern schon falsch gestellt hat?",
    name: "Der Schlüssel ist die Verbindung. Ida wechselt die App. Sie findet denselben Beitrag wieder. Und kann ihn dort genauso prüfen.",
    take: "Die Unterschrift verrät, ob jemand die Nachricht verändert hat. Für die Wahrheit muss Ida selbst zum Fluss.",
    next: "Muss Jonas jeder App seinen privaten Schlüssel anvertrauen, wenn er etwas schreiben will?",
    s1: "Unterschreiben", s2: "Jede Änderung fällt auf", s3: "Jeder kann prüfen",
    sentence: { text: "Der Steg steht.", at: 14, to: "?" },
    ago: "gerade eben",
    stranger: "ein Fremder",
    record: "Jemand hat das Bildschirmfoto bearbeitet.",
    replies: [["ida", "Ida Holm", "Kann ich da schon rüber?"], ["tomas", "Tomás Rivera", "Ich schau nach."]],
    proof: "hier kommt der Beweis hin",
    yours: "Jonas’ Satz",
    signature: "Unterschrift",
    device: "Jonas’ Gerät",
    secret: "Jonas’ privater Schlüssel",
    stays: "er bleibt auf diesem Gerät",
    fails: "Die Unterschrift passt nicht mehr.",
    devices: ["Idas Gerät", "Tomás’ Gerät", "Amaras Gerät"],
    fits: "Jonas’ Schlüssel passt.",
    changed: "Das hat jemand verändert.",
    apps: ["eine Chat-App", "eine Foto-App", "eine Musik-App"],
    who: "Jonas’ Name",
    contacts: "seine Kontakte",
    key: "Jonas’ Schlüssel",
    give: "Jonas, deinen Schlüssel?",
    holds: ({ text }) => `${text} Die Unterschrift passt.`,
    broken: ({ text }) => `${text} Die Unterschrift passt nicht zu diesen Worten.`,
    truth: [
      "Der Satz auf der Laterne hat einen echten Fingerabdruck und eine echte Unterschrift bekommen, auf deinem Gerät und mit derselben Mathematik wie bei Nostr (NIP-01 und BIP-340). Verschickt wurde nichts, und der Schlüssel ist weg, sobald du das hier schließt.",
      "Der Knoten ist aus den 64 Bytes dieser Unterschrift gezeichnet, und sie gilt für jedes einzelne Zeichen. Immer wenn er aufging, hatte die echte Prüfung gerade Nein gesagt. Auch die drei Kopien in den Booten wurden jede für sich geprüft.",
      "Die Leute und der Beitrag sind erfunden. Die Fäden von den Buchstaben und die beiden App-Fenster sind nur gemalt. Die 48 Sätze über der Bucht sind hier wirklich unterschrieben worden, jeder mit einem eigenen Schlüssel.",
      "Im Beispiel zeigt Jonas’ Uhr 06:10. Wenn wir die Zeit nach dem Unterschreiben um eine halbe Stunde berichtigen, scheitert die Prüfung. Wer das Gerät in der Hand hatte, wie spät es wirklich war und ob der Steg steht, bleibt offen.",
      "Nostr NIP-01 legt fest, welche Felder unterschrieben werden. Über NIP-09 kann Jonas um Löschung bitten. Wer eine Kopie hat, kann sie behalten.",
    ],
  },
};

/** Whose hand writes how. */
const PEOPLE = [
  ["Nora Lind", "Shadows"],
  ["Mira Aydın", "Handlee"],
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
