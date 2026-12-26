// One idea to follow from each film. Sources are shared by both languages.
export const fieldnotes = {
  switch: {
    de: {
      question: "Was, wenn alle Lampen dieselbe Leitung haben?",
      simple: "In jedem Haus brennt ein eigenes Licht. Hängen alle Häuser an einer Leitung, kann ein einziger Fehler das ganze Tal verdunkeln.",
      detail: "Facebooks Adressauskunft, das DNS, lief beim Ausfall 2021 noch. Als ihre Rechner den Kontakt zu den Rechenzentren verloren, meldeten sie automatisch die Wege zu sich ab. So war auch die Auskunft selbst unerreichbar.",
      tryIt: "Zwei Freunde bewahren deine Fotos auf. Was ändert sich, wenn beide denselben Speicherdienst nutzen?",
    },
    en: {
      question: "What if every lamp shares one wire?",
      simple: "Every house has its own light. If the houses all draw power from one line, a single fault can darken the valley.",
      detail: "During the 2021 outage, Facebook’s address directory was still running. When its servers lost contact with the data centres, they automatically withdrew the routes leading to them. That made the directory itself unreachable.",
      tryIt: "Two friends keep copies of your photos. What changes if both use the same storage service?",
    },
    sources: [["Meta Engineering · 2021", "https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/"]],
  },
  number: {
    de: {
      question: "Welcher Schlüssel gehört auf die Visitenkarte?",
      simple: "An deinem öffentlichen Schlüssel erkennen dich andere auf Nostr. Mit dem geheimen Schlüssel kann jemand in deinem Namen unterschreiben.",
      detail: "Die ersten Buchstaben geben dir einen Hinweis. Ein npub ist öffentlich, ein nsec bleibt geheim. Ein nprofile kann zum öffentlichen Schlüssel noch Adressen mitliefern, unter denen eine App dein Profil suchen kann.",
      tryIt: "Zwei Profile tragen denselben Namen und dasselbe Foto. Was würdest du mit deiner Freundin persönlich abgleichen?",
    },
    en: {
      question: "Which key goes on your calling card?",
      simple: "People on Nostr recognise you by your public key. Anyone with your secret key can sign in your name.",
      detail: "Look at the first few letters. An npub is public, an nsec is secret. An nprofile can carry your public key along with hints about where an app can find your profile.",
      tryIt: "Two profiles have the same name and photo. What would you compare with your friend in person?",
    },
    sources: [["Nostr · NIP-19", "https://github.com/nostr-protocol/nips/blob/master/19.md"]],
  },
  say: {
    de: {
      question: "Kann eine Unterschrift unter einer Lüge stimmen?",
      simple: "Der Knoten hält auch dann, wenn Jonas flunkert. Die Signatur zeigt, mit welchem Schlüssel jemand genau diese Nachricht unterschrieben hat.",
      detail: "Bei Nostr gehört sogar die angegebene Uhrzeit zur Unterschrift. Ändert jemand die Zeit nachträglich, fällt das auf. Schon beim Schreiben könnte die Uhr aber falsch gegangen sein.",
      tryIt: "Jonas hat seine Nachricht auf gestern datiert. Wer könnte bestätigen, dass sie gestern schon zu lesen war?",
    },
    en: {
      question: "Can a lie have a valid signature?",
      simple: "The knot holds even if Jonas tells a lie. A signature shows which key signed this exact message.",
      detail: "A Nostr signature covers the time on the post, too. Changing the time afterwards breaks the signature. The writer’s clock could have been wrong to begin with.",
      tryIt: "Jonas dated his message yesterday. Who could confirm that it was already there to read yesterday?",
    },
    sources: [["Nostr · NIP-01", "https://github.com/nostr-protocol/nips/blob/master/01.md"]],
  },
  moonstone: {
    de: {
      question: "Wie weit reicht ein einziges Ja?",
      simple: "Moonstone kann für eine App unterschreiben, während dein Schlüssel zu Hause bleibt. Wie viel die App darf, hängt von deiner Freigabe ab.",
      detail: "Auf Nostr kann eine App um Erlaubnis für eine ganze Art von Beiträgen bitten. „Kind 1“ steht für kurze Textbeiträge. Eine dauerhafte Freigabe dafür kann auch den nächsten Text der App abdecken.",
      tryIt: "Eine App soll ein einziges Gedicht veröffentlichen. Welche Erlaubnis wäre dafür zu weit gefasst?",
    },
    en: {
      question: "How far does one yes go?",
      simple: "Moonstone can sign for an app while your key stays at home. What the app can do depends on what you allow.",
      detail: "A Nostr app can ask to sign a whole class of posts. For example, “kind 1” means a short text note. A standing permission for that kind can cover the next note the app writes, too.",
      tryIt: "An app is meant to publish a single poem. Which permission would give it more freedom than it needs?",
    },
    sources: [
      ["Nostr · NIP-46", "https://github.com/nostr-protocol/nips/blob/master/46.md"],
      ["Nostr · NIP-10", "https://github.com/nostr-protocol/nips/blob/master/10.md"],
    ],
  },
  silence: {
    de: {
      question: "Wer hört das letzte offene Fenster?",
      simple: "Ein Relay ist ein Rechner, der Beiträge annimmt und weitergibt. Selbst wenn dort noch eine Kopie liegt, muss deine App wissen, wo sie suchen soll.",
      detail: "Auf Nostr kannst du zwei Listen in einer Nachricht veröffentlichen. Auf deinen Schreibrelays suchen andere nach deinen Beiträgen. An deine Leserelays schicken sie Beiträge, in denen sie dich erwähnen.",
      tryIt: "Die Sängerin zieht ans andere Ende des Tals. Wo müsste sie ihre neue Adresse hinterlassen, damit ihr Publikum sie findet?",
    },
    en: {
      question: "Who can hear the last open window?",
      simple: "A relay is a computer that accepts posts and passes them on. Even if a copy survives there, your app needs to know where to look.",
      detail: "On Nostr you can publish two lists in a single message. Other apps look for your posts on your write relays. They send posts that mention you to your read relays.",
      tryIt: "The singer moves across the valley. Where could she leave her new address so her listeners can find her?",
    },
    sources: [["Nostr · NIP-65", "https://github.com/nostr-protocol/nips/blob/master/65.md"]],
  },
  sand: {
    de: {
      question: "Was bleibt vom Foto, wenn die Flut kommt?",
      simple: "In einem Beitrag steckt oft nur ein Link zum Foto. Beacon kann den ganzen Beitrag aufbewahren, während das Bild selbst woanders liegt.",
      detail: "Nostr erlaubt mehrere Adressen für dasselbe Bild. Fällt der erste Speicherort aus, kann eine App die nächste Adresse versuchen. Dafür muss dort schon jemand eine Kopie abgelegt haben.",
      tryIt: "Stell dir dein Archiv ohne Internet vor. Welches Bild könntest du daraus noch ausdrucken?",
    },
    en: {
      question: "Does the photo survive the tide?",
      simple: "A post often contains just a link to a photo. Beacon can keep the entire post while the picture itself lives somewhere else.",
      detail: "Nostr lets a post list several addresses for the same image. If the first one fails, an app can try the next. Someone has to put a copy there first.",
      tryIt: "Imagine opening your archive with the internet down. Which photos could you still print?",
    },
    sources: [["Nostr · NIP-92", "https://github.com/nostr-protocol/nips/blob/master/92.md"]],
  },
  trade: {
    de: {
      question: "Wie viele Preise passen auf den Marktplatz?",
      simple: "Nora will Schuhe, der Schuster will eine Decke. Nehmen beide Muscheln an, können sie ihre Waren zu verschiedenen Zeiten an verschiedene Menschen verkaufen.",
      detail: "Zehn Waren ergeben 10 × 9 ÷ 2 = 45 Paare. Wenn An- und Verkauf zum gleichen Preis ohne Gebühren möglich sind, reichen zehn Muschelpreise für alle Vergleiche. So dient Geld als Recheneinheit.",
      tryIt: "Auf der Tafel kosten die Schuhe zehn Muscheln, ein Laib kostet zwei. Wie viele Laibe braucht der Schuster, wenn er die Schuhe gegen Brot tauscht?",
    },
    en: {
      question: "How many prices does a market need?",
      simple: "Nora needs shoes. The shoemaker wants a blanket. Accepting shells lets them sell their goods to different people at different times.",
      detail: "Ten goods make 10 × 9 ÷ 2 = 45 pairs. If people can buy and sell at the same prices without fees, ten prices in shells cover every comparison. The shell serves as a unit of account.",
      tryIt: "Shoes cost ten shells, a loaf costs two. How many loaves should the shoemaker get if he swaps the shoes directly for bread?",
    },
    sources: [
      ["Carl Menger · 1892", "https://doi.org/10.2307/2956146"],
      ["Caroline Humphrey · 1985", "https://www.jstor.org/stable/2802221"],
    ],
  },
  hold: {
    de: {
      question: "Wie viel Eis ist wirklich geschmolzen?",
      simple: "Der Schein in der Schublade bleibt gleich. Seine Kaufkraft misst du daran, wie viel du dafür bekommst.",
      detail: "Steigt der Preis eines Korbs von 100 auf 125 Euro, kostet er 25 Prozent mehr. Deine 100 Euro reichen jetzt für vier Fünftel des Korbs. Die Kaufkraft ist also um 20 Prozent gesunken.",
      tryIt: "Welche drei Dinge kaufst du so oft, dass ihre Preise für dich besonders ins Gewicht fallen?",
    },
    en: {
      question: "How much ice has really melted?",
      simple: "The note in the drawer stays the same. Its purchasing power is how much you can buy with it.",
      detail: "If a basket goes from €100 to €125, the price rises by 25 percent. Your €100 now buys four fifths of the basket. That’s a 20 percent loss of purchasing power.",
      tryIt: "Which three things do you buy so often that their prices matter most to you?",
    },
    sources: [
      ["Deutsche Post · 2021", "https://group.dhl.com/de/presse/pressemitteilungen/2021/preiswertes-porto.html"],
      ["Deutsche Post · 2025", "https://group.dhl.com/de/presse/pressemitteilungen/2024/neue-brief-und-paketpreise-ab-januar-2025-bestaetigt.html"],
      ["Destatis · 61111-0001", "https://genesis.destatis.de/datenbank/online/statistic/61111/table/61111-0001"],
      ["Destatis · 12 Kategorien", "https://www.destatis.de/DE/Themen/Wirtschaft/Preise/Verbraucherpreisindex/Tabellen/Verbraucherpreise-12Kategorien.html"],
    ],
  },
  seabed: {
    de: {
      question: "Wo steht dein Kontostand im Buch?",
      simple: "Deine Bitcoin-Wallet zählt Beträge zusammen, die du noch ausgeben kannst. Jeder davon stammt aus einer früheren Zahlung.",
      detail: "Stell dir vor, du hast einmal 10.000 Sats bekommen, winzige Bruchteile eines Bitcoin. Davon gehen 3.000 an den Laden, 6.800 als Wechselgeld an dich und 200 als Gebühr an den Miner. Damit ist der erste Betrag vollständig ausgegeben.",
      tryIt: "Markiere die drei Beträge auf Papier. Welcher davon taucht jetzt in deiner Wallet auf?",
    },
    en: {
      question: "Where does the book show your balance?",
      simple: "Your Bitcoin wallet adds up amounts you can still spend. Each one came from an earlier payment.",
      detail: "Imagine one payment worth 10,000 sats, the tiny units of bitcoin. You could send 3,000 to a shop, take 6,800 back as change and pay a fee of 200. That uses up the entire original amount.",
      tryIt: "Sketch those three amounts on paper. Which one does your wallet count now?",
    },
    sources: [
      ["William H. Furness · 1910", "https://www.gutenberg.org/cache/epub/72830/pg72830-images.html"],
      ["Bitcoin · Transactions", "https://developer.bitcoin.org/devguide/transactions.html"],
      ["Bitcoin · Block chain", "https://developer.bitcoin.org/devguide/block_chain.html"],
    ],
  },
  rewrite: {
    de: {
      question: "Kann das Buch zwei letzte Seiten haben?",
      simple: "Manchmal finden zwei Miner fast gleichzeitig einen gültigen Block. Dann lesen zwei Rechner für kurze Zeit verschiedene letzte Seiten.",
      detail: "Von den gültigen Fassungen setzt sich die mit der meisten Rechenarbeit durch. Dabei kann eine Zahlung vorübergehend ihre Bestätigung verlieren. Jeder weitere Block darüber macht das unwahrscheinlicher, eine feste Garantie gibt es nie.",
      tryIt: "Wie kann die Zahlung fürs Auto auf einmal eine Bestätigung weniger haben, obwohl alle ehrlich waren?",
    },
    en: {
      question: "Can the book have two last pages?",
      simple: "Sometimes two miners find valid blocks almost simultaneously. For a little while, two computers can be reading different last pages.",
      detail: "Of the valid versions, the one with the most accumulated work wins. A payment can temporarily lose its confirmation in the process. Each block on top makes this less likely, with no point of absolute certainty.",
      tryIt: "How could the car payment lose a confirmation even if everyone played fair?",
    },
    sources: [
      ["Bitcoin · Block chain", "https://developer.bitcoin.org/devguide/block_chain.html"],
      ["Bitcoin · Payment processing", "https://developer.bitcoin.org/devguide/payment_processing.html"],
    ],
  },
  drop: {
    de: {
      question: "Wer rechnet hier schon in Sats?",
      simple: "Nora spart Sats für den Winter. Tomás nimmt sie für Brot an, rechnet aber den Europreis täglich um. Für ihn ist der Euro noch die Recheneinheit.",
      detail: "Wertspeicher, Tauschmittel und Recheneinheit sind drei Funktionen. Dass sie sich in dieser Reihenfolge durchsetzen, ist eine These. Dieselbe Münze kann zwischen zwei Menschen oft wechseln. Das verrät wenig darüber, wie viele Kaufangebote es bei einem Verkauf gibt.",
      tryIt: "Der Brotpreis steht in Sats fest. In welcher Einheit plant Tomás sein Geschäft, wenn er Löhne, Miete und Mehl weiter in Euro veranschlagt?",
    },
    en: {
      question: "Who is already thinking in sats?",
      simple: "Nora saves sats for winter. Tomás takes them for bread, but converts a euro price each day. The euro is still his unit of account.",
      detail: "Store of value, medium of exchange and unit of account are three functions. Adopting them in that order is a hypothesis. The same coin can circulate rapidly between two people. That tells you little about how many bids are available when someone sells.",
      tryIt: "The bread price stays fixed in sats. How does Tomás budget for his business if he still plans wages, rent and flour in euros?",
    },
    sources: [
      ["Bitcoin Core · GetBlockSubsidy", "https://github.com/bitcoin/bitcoin/blob/v29.0/src/validation.cpp#L1940-L1953"],
      ["Vijay Boyapati · 2018", "https://vijayboyapati.medium.com/the-bullish-case-for-bitcoin-part-3-of-4-2e2c002593f1"],
      ["Pernice et al. · Velocity", "https://cryptoeconomicsystems.pubpub.org/pub/pernice-cryptocurrencies-velocity/release/6"],
      ["PLOS ONE · Market liquidity", "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0139356"],
      ["Bitstamp · OHLC BTC/USD", "https://www.bitstamp.net/api/"],
      ["Bitstamp · Januar 2015", "https://blog.bitstamp.net/post/relaunch-faq/"],
    ],
  },
  breaks: {
    de: {
      question: "Kann ein voller Laden eine leere Kasse haben?",
      simple: "Die Bäckerei bekommt am Freitag Geld für hundert Brote. Die Mühle will schon am Montag bezahlt werden, vier Tage zu früh für die Bäckerei.",
      detail: "Wer seine Rechnungen pünktlich bezahlen kann, ist liquide. Ob das Geschäft auf Dauer seine Schulden tragen kann, ist eine andere Frage. Ein Kredit kann vier Tage überbrücken, doch wenn die Bäckerei mit jedem Laib Geld verliert, bleibt das Problem.",
      tryIt: "Was ändert sich, wenn die Mühle vier Tage wartet? Und wenn das Mehl dauerhaft mehr kostet als das Brot?",
    },
    en: {
      question: "Can a busy bakery have an empty till?",
      simple: "The baker gets paid on Friday for a hundred loaves. The mill wants its money on Monday, leaving a four-day gap.",
      detail: "Liquidity means being able to pay bills as they fall due. Whether the business can cover its debts in the long run is a separate question. A loan can bridge four days, but the bakery still has a problem if it loses money on every loaf.",
      tryIt: "What changes if the mill waits four days? What if the flour always costs more than the bread sells for?",
    },
    sources: [
      ["Friedman & Schwartz · 1929–33", "https://www.nber.org/system/files/chapters/c9273/c9273.pdf#page=4"],
      ["Cantillon · Essai", "https://www.econlib.org/library/NPDBooks/Cantillon/cntNT.html?chapter_num=25"],
      ["Mises · The Business Cycle", "https://mises.org/online-book/mises-reader/chapter-12-business-cycle"],
      ["Murphy · Antoninianus", "https://wrap.warwick.ac.uk/id/eprint/168637/1/WRAP_Theses_Murphy_2022.pdf#page=171"],
      ["Scientific Reports · 2018", "https://www.nature.com/articles/s41598-018-28990-x"],
      ["Werner · 2014", "https://www.sciencedirect.com/science/article/pii/S1057521914001070"],
      ["US H.6 · M2NS", "https://fred.stlouisfed.org/data/M2NS"],
      ["Maastricht · Art. 104c", "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=celex%3A11992M%2FTXT"],
      ["Maastricht · Protokoll", "https://eur-lex.europa.eu/eli/treaty/teu/pro_5/art_1/sign/deu/pdf"],
      ["Eurostat · 16.03.2004", "https://ec.europa.eu/eurostat/documents/2995521/5145950/2-16032004-AP-EN.HTML.html/6a484ccf-011a-47dc-bc04-1e23b32d16bc?t=1414685302000"],
      ["C-27/04 · 13.07.2004", "https://eur-lex.europa.eu/legal-content/DE/ALL/?uri=CELEX%3A62004CJ0027"],
      ["Bitcoin Core · bad-cb-amount", "https://github.com/bitcoin/bitcoin/blob/v29.0/src/validation.cpp#L2724-L2729"],
    ],
  },
  flash: {
    de: {
      question: "Wann passt kein Brot mehr in den Kanal?",
      simple: "Ein Lightning-Kanal teilt einen festen Betrag zwischen zwei Seiten auf. Wenn Ida Brot kauft, wächst der Anteil des Bäckers und Idas Anteil schrumpft.",
      detail: "Liegt schon alles auf der Seite des Bäckers, kann er über diesen Kanal vorerst nichts mehr empfangen. Beim gemeinsamen Schließen des Kanals steht die letzte Aufteilung im Bitcoin-Buch. Die einzelnen Brotkäufe bleiben außerhalb.",
      tryIt: "Tomás bezahlt über denselben Kanal sein Mehl. Warum kann er danach wieder Geld für Brot empfangen?",
    },
    en: {
      question: "Can a channel run out of room for bread?",
      simple: "A Lightning channel splits a fixed amount between two sides. When Ida buys bread, the baker’s share grows and hers shrinks.",
      detail: "If the baker already has the whole balance on his side, he can’t receive any more through that channel for now. When both sides close the channel together, Bitcoin records the final split. The individual bread purchases stay off the public ledger.",
      tryIt: "Tomás pays for flour through that same channel. Why can he receive money for bread again?",
    },
    sources: [
      ["Lightning Labs · Liquidity", "https://docs.lightning.engineering/the-lightning-network/liquidity/manage-liquidity"],
      ["BOLT 2 · HTLCs", "https://github.com/lightning/bolts/blob/master/02-peer-protocol.md"],
      ["NOAA · Return stroke", "https://www.weather.gov/safety/lightning-science-return-stroke"],
      ["BOLT 7 · Fees", "https://github.com/lightning/bolts/blob/master/07-routing-gossip.md"],
      ["Lightning Labs · HTLC", "https://docs.lightning.engineering/the-lightning-network/multihop-payments/hash-time-lock-contract-htlc"],
      ["Lightning Labs · Channels", "https://docs.lightning.engineering/the-lightning-network/payment-channels/etymology"],
    ],
  },
  hers: {
    de: {
      question: "Wen trifft es, wenn die Mint verschwindet?",
      simple: "Der Stempel allein verrät der Mint nicht, welches Guthaben Ida gehört. Verschwindet die Mint mit allen hinterlegten Bitcoin, trifft das alle, die noch Zettel dieser Mint haben.",
      detail: "Bei einem einzelnen Tausch vertraut Tomás darauf, dass die Mint für seinen alten Schein einen neuen ausgibt. Manche Dienste können eine Anmeldung verlangen. Auch ein seltener Betrag oder die Uhrzeit können Hinweise liefern.",
      tryIt: "Ida hat das Brot schon bezahlt. Tomás hält den Zettel noch, als die Mint verschwindet. Wer trägt jetzt das Risiko?",
    },
    en: {
      question: "Who loses out if the mint disappears?",
      simple: "The stamp alone gives the mint no way to pick out a balance in Ida’s name. If it disappears with all the bitcoin backing its slips, everyone still holding those slips is affected.",
      detail: "In a single swap, Tomás trusts the mint to issue the new note for the old one. Some services may require a login. Timing and unusual amounts can also give clues.",
      tryIt: "Ida has paid for her bread. Tomás still has the slip when the mint disappears. Who bears the risk now?",
    },
    sources: [
      ["Cashu · FAQ", "https://docs.cashu.space/faq"],
      ["Cashu · NUT-00 · pre-v3", "https://github.com/cashubtc/nuts/blob/main/legacy/00.md"],
      ["Cashu · NUT-03 · pre-v3", "https://github.com/cashubtc/nuts/blob/main/legacy/03.md"],
      ["Cashu · NUT-00 · v3", "https://github.com/cashubtc/nuts/blob/main/00.md"],
      ["Cashu · NUT-09", "https://github.com/cashubtc/nuts/blob/main/09.md"],
      ["Cashu · NUT-03", "https://github.com/cashubtc/nuts/blob/main/03.md"],
      ["Cashu · NUT-21", "https://github.com/cashubtc/nuts/blob/main/21.md"],
    ],
  },
  pencil: {
    de: {
      question: "Was fehlt am Preisschild des Bleistifts?",
      simple: "Wird Holz teurer, lohnt es sich für die Fabrik, aus jedem Brett mehr Stifte zu schneiden. So erreicht eine Nachricht aus dem Wald die Werkstatt.",
      detail: "Stell dir vor, die Fabrik verschmutzt einen Fluss. Bezahlt das Dorf flussabwärts für die Reinigung, tauchen diese Kosten womöglich in keinem Stiftpreis auf. Ökonomen nennen das einen externen Effekt.",
      tryIt: "Was würde die Fabrik wohl anders machen, wenn sie selbst für sauberes Wasser sorgen müsste?",
    },
    en: {
      question: "What’s missing from the pencil’s price tag?",
      simple: "As wood gets dearer, the factory has a reason to cut more pencils from each board. A message from the forest reaches the workshop.",
      detail: "Imagine the factory polluted a river. If a village downstream paid for the clean-up, that cost might never appear in the price of a pencil. Economists call this an externality.",
      tryIt: "What might the factory do differently if it had to pay for clean water downstream?",
    },
    sources: [
      ["Read · I, Pencil", "https://fee.org/ebooks/i-pencil/"],
      ["Hayek · 1945", "https://www.econlib.org/library/Essays/hykKnw.html"],
      ["Econlib · Externalities", "https://www.econlib.org/library/Enc/Externalities.html"],
    ],
  },
  gravity: {
    de: {
      question: "Was wiegen zehn gute Bewertungen?",
      simple: "Nora kann prüfen, welcher Schlüssel eine Bewertung für Mira unterschrieben hat. Ob Mira zu ihrem Brückenprojekt passt, muss sie selbst herausfinden.",
      detail: "Zehn unterschriebene Empfehlungen können alle auf denselben Auftrag zurückgehen. Eine einzige Beschreibung einer ähnlichen Arbeit kann Nora mehr verraten. Entscheidend ist, wer was aus eigener Erfahrung kennt.",
      tryIt: "Was würdest du jemanden fragen, der mit Mira schon einmal einen Steg geplant hat?",
    },
    en: {
      question: "How much do ten glowing reviews weigh?",
      simple: "Nora can check which key signed a review of Mira. She still needs to decide whether Mira is a good fit for her bridge.",
      detail: "Ten signed recommendations could all refer to the same job. One account of a similar project might tell Nora more. It matters who saw the work first-hand.",
      tryIt: "What would you ask someone who has already designed a footbridge with Mira?",
    },
    sources: [
      ["GitHub · Pull requests", "https://docs.github.com/en/pull-requests/reference/pull-requests"],
      ["Nostr · NIP-01", "https://github.com/nostr-protocol/nips/blob/master/01.md"],
      ["FTC · Online reviews", "https://consumer.ftc.gov/articles/how-evaluate-online-reviews"],
    ],
  },
  "dont-read": {
    de: {
      question: "Wer ist im Schwarm mein Nachbar?",
      simple: "Wenn der Schwarm auseinanderzieht, rücken die nächsten Vögel weiter weg. Trotzdem können sie Nachbarn bleiben.",
      detail: "Ein Forschungsteam rekonstruierte die Positionen von Staren im Raum. Am besten zu den Daten passte, dass sich ein Vogel im Mittel an den sechs bis sieben nächsten orientiert. Wie viele Meter zwischen ihnen lagen, spielte eine geringere Rolle.",
      tryIt: "Stell dir vor, jeder Vogel achtet nur auf andere im Umkreis von zwei Metern. Was passiert, wenn der Schwarm sich weit auseinanderzieht?",
    },
    en: {
      question: "How far does a starling’s neighbourhood reach?",
      simple: "As the flock spreads out, the nearest birds move farther apart. They can still be one another’s neighbours.",
      detail: "Researchers reconstructed the birds’ positions in three dimensions. Their data suggested that a starling responds to its six or seven nearest neighbours on average. The distance in metres mattered less.",
      tryIt: "Imagine each bird only watched others within two metres. What would happen as the flock spread out?",
    },
    sources: [
      ["Ballerini et al. · PNAS, 2008", "https://pubmed.ncbi.nlm.nih.gov/18227508/"],
      ["NASA · Saturn", "https://science.nasa.gov/saturn/facts/"],
      ["NASA · Stars", "https://science.nasa.gov/universe/stars/"],
      ["NOAA · Waves", "https://oceanservice.noaa.gov/facts/wavesinocean.html"],
      ["NHLBI · Blood flow", "https://www.nhlbi.nih.gov/health/heart/blood-flow"],
      ["Penn State · Germination", "https://extension.psu.edu/seed-and-seedling-biology"],
    ],
  },
  morning: {
    de: {
      question: "Was bleibt, wenn es bei Nora dunkel wird?",
      simple: "Noras Rechner zu Hause hat keinen Strom. Trotzdem kann Mira den alten Plan für den Steg lesen, wenn ihr noch eine Kopie zur Verfügung steht.",
      detail: "Mit Noras öffentlichem Schlüssel kann Mira die Signatur der gespeicherten Nachricht sogar offline prüfen. Für eine Änderung braucht Nora wieder Zugang zu ihrem geheimen Schlüssel. Lesen, prüfen und unterschreiben haben also verschiedene Voraussetzungen.",
      tryIt: "Denk an ein gemeinsames Projekt. Wer könnte heute ohne dich die letzte Fassung finden und prüfen?",
    },
    en: {
      question: "What survives a power cut at Nora’s house?",
      simple: "Nora’s home computer has gone dark. Mira can still read the old bridge plan if she has a copy.",
      detail: "With Nora’s public key, Mira can even verify the saved message’s signature offline. To sign a revision, Nora needs access to her secret key again. Reading, checking and signing each require different things.",
      tryIt: "Think of a project you share. Who could find and verify the latest version without you today?",
    },
    sources: [
      ["Destatis · Kaufkraft und Lohn", "https://www.destatis.de/DE/Themen/Arbeit/Verdienste/Realloehne-Nominalloehne/Methoden/Erlaeuterungen/methodenpapier-nominal-reallohnindex.html"],
      ["Bitcoin · FAQ", "https://bitcoin.org/en/faq#why-do-bitcoins-have-value"],
      ["BOLT 11 · Lightning", "https://github.com/lightning/bolts/blob/master/11-payment-encoding.md"],
      ["National Park Service · Eddies", "https://irma.nps.gov/DataStore/FileSource/Get/2200587?filename=ParkScience13%281%29Winter1993_3-4_SmithAndrews_1704.pdf"],
      ["Nostr · NIP-01", "https://github.com/nostr-protocol/nips/blob/master/01.md"],
      ["Nostr · NIP-46", "https://github.com/nostr-protocol/nips/blob/master/46.md"],
    ],
  },
};
