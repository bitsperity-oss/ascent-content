// Everything that is said. The narrator speaks the lines in `told`, the rest stands in the picture.
/** In the order of the film. shared/together/speak.py makes the sound of each. */
export const told = ["line", "trust", "idea", "stepOne", "stepTwo", "stepThree", "name", "small", "piece", "whole", "change", "fee", "take", "next"];

export const lines = {
  en: {
    title: "The Stone at the Bottom of the Sea",
    line: "What’s actually in your bank account? If you opened a drawer at the bank, you wouldn’t find a bundle of notes with your name on it.",
    trust: "The bank owes you the money. Here it debits forty euros from your account. Who keeps the book if there’s no bank?",
    idea: "On the islands of Yap, great stone discs are a form of wealth. A story tells of one lost in a storm. The family was still wealthy. Their neighbours knew the story of the stone.",
    stepOne: "Let’s leave the stone on the seabed. In our story it belongs to Ida. Everyone in the village writes that down in their own book.",
    stepTwo: "Ida pays Amara with the stone. The news travels from house to house. Everyone checks whether it was Ida’s to give.",
    stepThree: "Now someone else claims the stone. But how is he going to prove it? Every book says Amara.",
    name: "Anyone can check Bitcoin’s records for themselves. You don’t need a list of names. A computer checks the conditions for spending each amount.",
    small: "The smallest unit is a satoshi, or sat for short. Ida’s digital wallet says ten thousand sats.",
    piece: "They came from a single earlier payment. Ida wants to spend three thousand sats at the shop. How much will be left of that original entry?",
    whole: "None of it is left to spend. The whole amount goes in. Two new amounts come out.",
    change: "Three thousand for the shop. Six thousand eight hundred back to Ida as change. What about the missing two hundred?",
    fee: "The difference is the fee. The miner who includes the payment in a valid block can claim it.",
    take: "When Ida checks her balance, her wallet adds up what she can still spend. You can still read the old entry.",
    next: "What if, for just a moment, two books tell two different stories?",
    s1: "Everybody has the book", s2: "Everybody checks", s3: "A lie stands out",
    // In the bank's book
    accounts: "Accounts", you: "You", before: "€ 2,400", spent: "− € 40", after: "€ 2,360",
    // In the books of the village
    stone: "The stone", belongs: "belongs to", ida: "Ida", amara: "Amara", me: "ME", versionA: "Book A", versionB: "Book B", payment: "The payment", included: "Included", later: "Not yet",
    // Next to the things
    empty: "No notes, no coins", bank: "the bank's book", pen: "Only the bank holds the pen",
    worth: "Rai · Yap", sunk: "the stone", village: "the village",
    idaIs: "Ida owns the stone", ownBook: "a book of their own",
    idaPays: "Ida: “I pay Amara with the stone.”", amaraIs: "Amara",
    check: "Was it Ida's to give? Yes.", allHave: "Now every book says: Amara",
    liar: "“The stone is mine now!”", ownSays: "“My book says: Amara.”", refused: "Nobody accepts it",
    oneBook: "a single record", copies: "Each light checks the entry",
    truth: [
      "In The Island of Stone Money (1910), William H. Furness describes a story told to him on Yap about a stone lost in a storm. He did not see the stone. The books, village and people you see here are our invention. Rai also have social and ceremonial meanings.",
      "In this model each household checks the transfer against its own record. That works only while everyone knows the same history. Two different payments based on the same past are a harder problem. The next film asks how computers choose between histories.",
      "The 20,000 lights, positions and connections are illustrative. A validating Bitcoin node checks rules independently. It can discard older block files after validation. Light wallets rely on other computers for some information.",
      "Bitcoin records unspent transaction outputs (UTXOs). One bitcoin is 100,000,000 sats. A transaction refers to an earlier output by transaction ID and position and satisfies its spending conditions. Ida and the shop are labels in our example. Bitcoin does not put those names in the record.",
      "Our one input uses the entire previous output. It creates two new outputs. In this example 10,000 − 3,000 − 6,800 = 200 sats is the fee. It is the difference, never a third output of this payment. The miner can claim it in the block’s special first transaction."
    ],
  },
  de: {
    title: "Der Stein am Meeresgrund",
    line: "Was liegt eigentlich auf deinem Konto? In der Schublade der Bank wirst du kein Bündel Scheine mit deinem Namen finden.",
    trust: "Die Bank schuldet dir das Geld. Hier bucht sie vierzig Euro ab. Wer führt das Buch, wenn es keine Bank gibt?",
    idea: "Auf den Inseln von Yap gelten große Steinscheiben als Reichtum. Eine davon soll im Sturm versunken sein. Die Familie blieb reich. Die anderen kannten die Geschichte des Steins.",
    stepOne: "Lassen wir den Stein am Meeresgrund. In unserer Geschichte gehört er Ida. Und jeder im Dorf schreibt das in sein eigenes Buch.",
    stepTwo: "Ida bezahlt Amara mit dem Stein. Die Nachricht wandert von Haus zu Haus. Jeder schaut nach, ob Ida den Stein überhaupt hergeben durfte.",
    stepThree: "Jetzt ruft jemand, der Stein gehöre ihm. Aber wie will er das belegen? In jedem Buch steht Amara.",
    name: "Bei Bitcoin kann jeder die Einträge selbst prüfen. Dafür braucht man keine Liste mit Namen. Ein Rechner prüft bei jedem Betrag die Bedingungen zum Ausgeben.",
    small: "Die kleinste Einheit heißt Satoshi, kurz Sat. In Idas Wallet, ihrer digitalen Brieftasche, steht zehntausend Sats.",
    smallRead: "Die kleinste Einheit heißt Satoshi, kurz Satt. In Idas Wallet, ihrer digitalen Brieftasche, steht zehntausend Satz.",
    piece: "Die stammen hier aus einer einzigen früheren Zahlung. Dreitausend Sats möchte Ida im Laden ausgeben. Was bleibt von diesem einen Eintrag übrig?",
    pieceRead: "Die stammen hier aus einer einzigen früheren Zahlung. Dreitausend Satz möchte Ida im Laden ausgeben. Was bleibt von diesem einen Eintrag übrig?",
    whole: "Gar nichts davon ist noch verfügbar. Der ganze Betrag wird ausgegeben. Dafür entstehen zwei neue Einträge.",
    change: "Dreitausend für den Laden. Sechstausendachthundert als Wechselgeld für Ida. Und die fehlenden zweihundert?",
    fee: "Die Differenz ist die Gebühr. Wer die Zahlung in einen gültigen Block aufnimmt, kann sie beanspruchen.",
    take: "Wenn Ida jetzt nachsieht, zählt ihre Wallet zusammen, was sie noch ausgeben kann. Der alte Eintrag bleibt lesbar.",
    next: "Und wenn zwei Bücher für einen Moment zwei verschiedene Geschichten erzählen?",
    s1: "Jeder hat das Buch", s2: "Jeder prüft", s3: "Eine Lüge fällt auf",
    accounts: "Konten", you: "Du", before: "2.400 €", spent: "− 40 €", after: "2.360 €",
    stone: "Der Stein", belongs: "gehört", ida: "Ida", amara: "Amara", me: "MIR", versionA: "Buch A", versionB: "Buch B", payment: "Die Zahlung", included: "enthalten", later: "noch offen",
    empty: "Keine Scheine, keine Münzen", bank: "das Buch der Bank", pen: "Nur die Bank hat den Stift",
    worth: "Rai · Yap", sunk: "der Stein", village: "das Dorf",
    idaIs: "Der Stein gehört Ida", ownBook: "ein eigenes Buch",
    idaPays: "Ida: „Der Stein geht an Amara.“", amaraIs: "Amara",
    check: "Hat er Ida gehört? Ja.", allHave: "Jetzt steht in jedem Buch: Amara",
    liar: "„Der Stein gehört jetzt mir!“", ownSays: "„In meinem Buch steht Amara.“", refused: "Keiner glaubt es",
    oneBook: "ein einziger Eintrag", copies: "Jedes Licht prüft den Eintrag",
    truth: [
      "William H. Furness gibt in The Island of Stone Money (1910) eine Erzählung aus Yap wieder. Ein Stein sei bei einem Sturm verloren gegangen. Furness selbst hat ihn nie gesehen. Die Bücher, das Dorf und die Figuren im Film sind erfunden. Rai haben auch soziale und zeremonielle Bedeutung.",
      "Hier prüft jeder Haushalt die Übergabe in seinem eigenen Buch. Das funktioniert, solange alle dieselbe Vorgeschichte kennen. Was passiert bei zwei verschiedenen Zahlungen mit derselben Vorgeschichte? Im nächsten Film gehen wir dieser Frage nach.",
      "Die 20.000 Lichter, ihre Orte und ihre Verbindungen sind ein Modell. Ein Bitcoin-Knoten kann die Regeln selbst prüfen und danach alte Blockdateien löschen. Eine einfache Wallet bezieht manche Informationen von anderen Rechnern.",
      "Was sich ausgeben lässt, sind ungenutzte Ausgänge früherer Zahlungen, kurz UTXOs. Ein Bitcoin hat 100 Millionen Sats. Ein Eingang bezeichnet eine frühere Zahlung und die Position des Ausgangs darin. Dessen Ausgabebedingungen müssen erfüllt sein. Ida und der Laden sind unsere Beschriftungen. Im Datensatz stehen diese Namen nicht.",
      "Der Eingang verbraucht den ganzen alten Ausgang. Zwei neue Ausgänge entstehen. Die Gebühr von 10.000 − 3.000 − 6.800 = 200 Sats ist die Differenz. Einen dritten Ausgang für sie gibt es in dieser Zahlung nicht. Der Miner kann sie in der besonderen ersten Transaktion des Blocks beanspruchen."
    ],
  },
};
