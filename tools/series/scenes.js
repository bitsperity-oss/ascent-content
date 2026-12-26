// Optional reading after the screening. Every chapter marker addresses
// a spoken passage by key. Both language editions keep their own time.
export const scenes = {
  switch: {
    moments: [
      ["bread", "Die Backstube", "The bakery"],
      ["command", "Ein einziger Befehl", "One command"],
      ["pass", "Zwei Leitungen", "Two lines"],
    ],
    title: ["Zwei Kopien, ein Risiko", "Two copies, one risk"],
    detail: [
      "Nora will jetzt die Zeichnung öffnen. In unserem Modell ist jede Leitung mit 10 % Wahrscheinlichkeit gerade unterbrochen. Fällt die erste aus, wie oft fehlt dann auch die zweite? Bei unabhängigen Leitungen wieder in einem von zehn Fällen. Beide fehlen also mit 10 % × 10 % = 1 % Wahrscheinlichkeit. Ist ein gemeinsamer Schalter die einzige Fehlerquelle, bleibt es bei 10 %.",
      "Nora wants to open the drawing now. In our model each line has a 10% chance of being down at that instant. If one fails, how often is the other down too? With independent lines, once in ten such cases. The chance of losing both is 10% × 10% = 1%. If the only thing that can fail is the switch they share, the risk stays at 10%.",
    ],
    note: [
      "Die Zahlen sind erfunden. Der Ausfall am 4. Oktober 2021 ist dokumentiert. Die entscheidende Frage für Nora ist, welche Stromversorgung, welches Konto und welchen Weg ins Netz beide Kopien gemeinsam haben.",
      "The numbers are illustrative. The outage on 4 October 2021 is documented. Nora needs to know which power supply, account and connection to the network the two copies depend on.",
    ],
  },
  number: {
    moments: [
      ["locked", "Die Tür fällt zu", "The door closes"],
      ["stepOne", "Ein Sandkorn", "A grain of sand"],
      ["twins", "Zweimal Nora", "Two Noras"],
    ],
    title: ["Woran erkennt Amara Nora?", "How does Amara recognise Nora?"],
    detail: [
      "Am Frühstückstisch verknüpft Amara zwei Dinge. Vor ihr sitzt die Nora, die sie kennt. Auf dem Display sieht sie Noras öffentlichen Schlüssel. Damit hat Amara einen persönlichen Ausgangspunkt, um später in jeder passenden App nach derselben Kennung zu suchen.",
      "At breakfast Amara can connect two things. The person sitting opposite her is the Nora she knows. On the screen she sees Nora’s public key. From then on she has a personal point of reference when looking for that identifier in another app.",
    ],
    note: [
      "Eine Kennung ist kopierbar. Der Vergleich gilt dem ganzen Schlüssel. Dieselben ersten Zeichen, dasselbe Foto oder ein vertrauter Name reichen dafür nicht aus. Was eine Unterschrift zusätzlich leistet, zeigt der nächste Film.",
      "An identifier can be copied. Compare the entire key. The same opening characters, a familiar name or the same photograph leave too much room for confusion. The next film shows what a signature adds.",
    ],
  },
  say: {
    moments: [
      ["stepOne", "Der Knoten", "The knot"],
      ["empty", "Blick zum Fluss", "A look at the river"],
      ["clock", "Eine falsch gestellte Uhr", "A clock set wrong"],
    ],
    title: ["Drei Fragen an eine Nachricht", "Three questions for a message"],
    detail: [
      "Passen Schlüssel, Inhalt und Unterschrift zusammen? Ist es der Schlüssel, den Jonas benutzt? Stimmt die Aussage? Die erste Frage beantwortet Idas Gerät. Für die zweite kann Ida den öffentlichen Schlüssel persönlich mit Jonas vergleichen. Für die dritte geht sie zum Fluss.",
      "Do the key, message and signature match? Is this the key Jonas uses? Is the claim true? Ida’s device can answer the first question. For the second, she can compare the public key with Jonas in person. For the third, she visits the river.",
    ],
    note: [
      "Bei Nostr gehören die vom Absender gesetzte Zeit, die Art des Beitrags und seine Verweise zum signierten Inhalt. Eine später verstellte Zeit fällt bei der Prüfung auf. Den tatsächlichen Zeitpunkt einer Beobachtung belegt die Angabe allein noch nicht.",
      "A Nostr signature covers the sender’s timestamp, the kind of message and its tags. A later change of timestamp will fail verification. The original timestamp alone cannot establish when someone observed an event.",
    ],
  },
  moonstone: {
    moments: [
      ["stepOne", "Der Gruß", "A greeting"],
      ["second", "Die Werkstatt", "The workshop"],
      ["once", "Einmal erlauben", "Allow once"],
    ],
    title: ["Wie groß ist die Erlaubnis?", "How broad is the permission?"],
    detail: [
      "Der Gruß an Ida und die Ankündigung eines Verkaufs passen in dieselbe technische Kategorie. Für Nora ist der Unterschied riesig. Drei Entscheidungen helfen ihr beim Freigeben. Welche App fragt? Welche Handlung möchte sie ausführen? Für wie viele Anfragen soll das Ja gelten?",
      "A greeting to Ida and the announcement of a sale fit in the same technical category. To Nora the difference is enormous. Three decisions matter. Which app is asking? What does it want to do? How many requests should this approval cover?",
    ],
    note: [
      "Moonstone kann den Schlüssel für Nora verwahren. So muss sie ihn der anfragenden App nicht geben. Für neue Freigaben muss sie den Rechner mit Moonstone erreichen können. Bereits verbreitete Unterschriften bestehen auch nach dem Entzug des Zugangs weiter.",
      "Moonstone can hold the key for Nora, so the requesting app need not receive a copy. To approve a new request, she needs a way to reach the computer running Moonstone. Revoking access leaves signatures that have already circulated intact.",
    ],
    sources: [["bitsperity · Moonstone", "https://github.com/bitsperity-oss/moonstone"]],
  },
  silence: {
    moments: [
      ["stepOne", "Lichter am Hang", "Lights on the hill"],
      ["one", "Das letzte Fenster", "The last window"],
      ["list", "Amaras Adressliste", "Amara’s list"],
    ],
    title: ["Die Kopie hat eine Adresse", "A copy has an address"],
    detail: [
      "Folge dem Weg in beiden Richtungen. Will Ida etwas von Amara lesen, sucht sie auf den Relays, an die Amara schreibt. Will Ida Amara in einem Beitrag erwähnen, kann ihre App ihn an die Relays senden, auf denen Amara nach solchen Erwähnungen sucht.",
      "Follow the route both ways. To read something by Amara, Ida looks on the relays where Amara writes. When Ida mentions Amara in a post, her app can send it to the relays where Amara looks for such mentions.",
    ],
    note: [
      "NIP-65 beschreibt, wie diese Adressen veröffentlicht werden. Auch die Liste muss Ida erst finden. Im Film hat sie bereits eine Kopie. Wo ein Beitrag angenommen wird und wie lange er dort bleibt, entscheidet der jeweilige Betreiber.",
      "NIP-65 describes how to publish these addresses. Ida still needs to discover the list. In the film she already has a copy. Each relay operator decides what to accept and how long to keep it.",
    ],
  },
  sand: {
    moments: [
      ["stepOne", "Noras Leuchtturm", "Nora’s lighthouse"],
      ["missing", "Eine leere Stelle", "An empty space"],
      ["match", "Ist es dieselbe Datei?", "Is it the same file?"],
    ],
    title: ["Der entscheidende Test ist das Öffnen", "The test is opening the file"],
    detail: [
      "Der Beitrag enthält die Bildadresse. Zusätzlich kann er einen Fingerabdruck der Datei enthalten. Der hilft Nora, die zurückbekommene Kopie zu prüfen. Aus ihm lässt sich das Foto nicht wiederherstellen. Schon ein erneutes Speichern als JPEG kann die Datei verändern, obwohl das Bild noch genau so aussieht.",
      "A post contains the image address. It can also contain a fingerprint of the file. Nora can use that to check the copy she gets back. The fingerprint cannot reconstruct the photograph. Even saving the photograph again as a JPEG can change the file while leaving it looking the same.",
    ],
    note: [
      "Auf Noras Handy liegt noch der signierte Text. Von dort schickt sie ihn auch an Beacon. Für die Wasserlinie braucht sie zusätzlich die Bilddatei. Die hat Jonas separat aufgehoben.",
      "Nora’s phone still holds the signed text. From there she sends a copy to Beacon too. To see the high-water mark she also needs the image file. Jonas has kept it separately.",
    ],
  },
  trade: {
    moments: [
      ["richer", "Ein Brot, ein Krug", "One loaf, one jug"],
      ["edge", "Der letzte Laib", "The last loaf"],
      ["pairs", "45 Paare", "45 pairs"],
    ],
    title: ["Ein Laib, zwei Bewertungen", "One loaf, two valuations"],
    detail: [
      "Tomás vergleicht den Krug mit dem Nutzen, auf den er beim Abgeben eines Laibs verzichtet. Bei zwanzig Broten ist das vielleicht ein Vorrat. Bei einem einzigen ist es sein Abendessen. Der Nutzen der Einheit, über die er gerade entscheidet, heißt Grenznutzen.",
      "Tomás compares the jug with the use he gives up by parting with one loaf. With twenty loaves, that might be a spare. With just one, it could be dinner. Economists call the value of the additional unit to the person making the decision its marginal utility.",
    ],
    note: [
      "Warum teilen wir durch zwei? Brot gegen Krug und Krug gegen Brot sind dasselbe Paar. Zwei Muscheln je Brot, sechs je Krug. 6 ÷ 2 = 3 Brote je Krug. Carl Menger beschreibt einen möglichen Weg zum Geld. Ob eine bestimmte Gesellschaft diesen Weg nahm, ist eine historische Frage.",
      "Why divide by two? A loaf for a jug and a jug for a loaf count as the same pair. At two shells per loaf and six per jug, 6 ÷ 2 gives three loaves per jug. Carl Menger describes one way money might emerge. Whether a particular society followed that path is a question for historians.",
    ],
  },
  hold: {
    moments: [
      ["letters", "19 Briefe", "19 letters"],
      ["drawer", "Der Hunderter", "The €100 note"],
      ["oven", "Das fünfte Brot", "The fifth loaf"],
    ],
    title: ["Drei Maßstäbe für dieselben Euro", "Three ways to measure the same euros"],
    detail: [
      "2021 konnte Ida mit 15,20 € genau 19 Standardbriefe zu je 80 Cent frankieren. 2025 reichen 15,20 € bei 95 Cent für 16. Bei Lebensmitteln und alkoholfreien Getränken stieg der Jahresindex von 103,1 auf 136,2, also um 32,1 %. Ihr eigener Warenkorb kann anders aussehen.",
      "In 2021, €15.20 paid for 19 standard letters at 80 cents each. At 95 cents in 2025, it covered 16. The annual index for food and non-alcoholic drinks rose from 103.1 to 136.2, or 32.1%. Ida’s own spending may look different.",
    ],
    note: [
      "Der Verbraucherpreisindex für Deutschland lag 2002 bei 78,1 und 2025 bei 121,9. Gemessen in Kaufkraft von 2002 entsprechen 100 € im Jahr 2025 rund 64,07 € (100 × 78,1 ÷ 121,9). Die Brote sind ein separates Modell. Bei gleichen Gesamtausgaben und mehr verkauften Laiben sinkt der Preis pro Stück.",
      "Germany’s consumer price index stood at 78.1 in 2002 and 121.9 in 2025. In 2002 purchasing power, €100 in 2025 bought about €64.07 worth of goods (100 × 78.1 ÷ 121.9). The bakery is a separate model. With spending held constant, selling more loaves brings the unit price down.",
    ],
  },
  seabed: {
    moments: [
      ["idea", "Ein versunkener Stein", "The sunken stone"],
      ["name", "Eine Bedingung im Buch", "A condition in the book"],
      ["change", "Wo sind 200 Sats?", "Where are the 200 sats?"],
    ],
    title: ["Der alte Eintrag bleibt lesbar", "The old entry stays legible"],
    detail: [
      "UTXO ist die Abkürzung für einen noch nicht ausgegebenen Ausgang einer Transaktion. Im Beispiel wird ein solcher Ausgang im Wert von 10.000 Sats vollständig verbraucht. Die zwei neuen Ausgänge ergeben 9.800 Sats. 10.000 − 3.000 − 6.800 = 200 Sats Gebühr. Für Ida bleiben 6.800 Sats unter neuen Ausgabebedingungen verfügbar.",
      "UTXO stands for unspent transaction output. In this example one output worth 10,000 sats is spent in full. Two new outputs add up to 9,800 sats. The fee is 10,000 − 3,000 − 6,800 = 200 sats. Ida can still spend 6,800 sats under the conditions of a new output.",
    ],
    note: [
      "William Furness veröffentlichte 1910 eine Erzählung vom versunkenen Stein auf Yap. Ida, Amara und die vielen Bücher gehören zum Film. Bei Bitcoin folgt die Prüfung gemeinsamen, ausdrücklich festgelegten Regeln.",
      "In 1910 William Furness published an account of a sunken stone on Yap. Ida, Amara and the many ledgers belong to the film. On Bitcoin, validation follows explicit rules shared by the participants.",
    ],
  },
  rewrite: {
    moments: [
      ["pace", "Die Uhr der Miner", "The miners’ clock"],
      ["fork", "Zwei letzte Seiten", "Two last pages"],
      ["honest", "Ein Brot oder ein Auto", "A loaf or a car"],
    ],
    title: ["Zehn Minuten sind ein Mittelwert", "Ten minutes is an average"],
    detail: [
      "Nehmen wir an, die Rechenleistung und die Schwierigkeit blieben konstant und die Funde wären unabhängig. Im einfachen Exponentialmodell mit zehn Minuten mittlerer Wartezeit beträgt die Chance, zwanzig Minuten lang keinen Block zu finden, e⁻² ≈ 13,5 %. Auch nach einer langen Pause ist der nächste Block in diesem Modell noch genauso ungewiss.",
      "Assume constant computing power and difficulty, with independent discoveries. In a simple exponential model with a mean wait of ten minutes, the chance of finding no block for twenty minutes is e⁻² ≈ 13.5%. Even after a long pause the next block is just as uncertain in this model.",
    ],
    note: [
      "Ein gefundener Block muss die eigene Zahlung erst enthalten. Eine Bestätigung zählt den Block mit dieser Zahlung mit. Fünf weitere auf demselben Zweig ergeben sechs. Ob man so lange warten will, hängt auch von den Folgen eines Ausfalls ab.",
      "A new block still needs to include the payment. The block containing it counts as the first confirmation. Five more on the same branch make six. How long to wait also depends on what a loss would mean.",
    ],
    sources: [["S. Kasahara · IEICE, 2021 · Fig. 4", "https://doi.org/10.1587/transcom.2021ITI0003"]],
  },
  drop: {
    moments: [
      ["lake", "Bestand und Zufluss", "Stock and flow"],
      ["young", "Drei Rollen für die Sats", "Three roles for sats"],
      ["depth", "Derselbe Verkauf", "The same sale"],
    ],
    title: ["Was die Welle wirklich misst", "What the wave measures"],
    detail: [
      "Ein Verkauf von drei Einheiten trifft auf Gebote für je eine Einheit. Links sind das 100, 99 und 98. Rechts 100, 94 und 81. Die letzten Abschlüsse liegen bei 98 und 81, die durchschnittlichen Verkaufspreise bei 99 und 91⅔. Breiter verteilte Bestände können helfen, wenn daraus mehr ausführbare Angebote entstehen.",
      "A sale of three units meets bids for one unit each. On the left they are 100, 99 and 98. On the right they are 100, 94 and 81. The last trades are at 98 and 81. The average proceeds per unit are 99 and 91⅔. Broader ownership may help if it leads to more orders available to trade.",
    ],
    note: [
      "Jeder Jahreswert beruht auf täglichen BTC/USD-Schlusskursen bei Bitstamp in UTC. Gemessen wird die Stichprobenstreuung von ln(Kurs heute ÷ Kurs gestern) × √365, in Prozent. Von 43,57 % im Jahr 2023 stieg sie 2024 auf 53,06 % und sank 2025 auf 41,94 %. Diese Reihe beschreibt einen Markt. Eine Ursache kann sie allein nicht belegen.",
      "Each annual value uses daily BTC/USD closes on Bitstamp in UTC. We take the sample standard deviation of ln(today’s close ÷ yesterday’s close), multiply by √365 and express it as a percentage. It rose from 43.57% in 2023 to 53.06% in 2024 and fell to 41.94% in 2025. This series describes one market. It cannot establish a cause on its own.",
    ],
  },
  breaks: {
    moments: [
      ["idea", "Zwei Buchungen", "Two entries"],
      ["early", "Wer bekommt die Drehbank?", "Who gets the lathe?"],
      ["limits", "Wer setzt Regeln durch?", "Who enforces a rule?"],
    ],
    title: ["Der Vorsprung vom Montag", "Monday’s advantage"],
    detail: [
      "Zwei Betriebe erhalten für dieselbe Leistung je 100 €. Einer wird bezahlt, bevor die Drehbank 125 € kostet. Kredit kann den Vorsprung vergrößern, wenn die Maschine als Sicherheit dient. Liefert eine dritte Werkstatt rechtzeitig Nachschub, kann der Vorteil verschwinden. Der Cantillon-Effekt erklärt, warum der Weg des Geldes zählt. Eine Konzentration von Eigentum ist eine mögliche Folge.",
      "Two workshops each earn €100 for the same work. One is paid before the lathe costs €125. If the owner uses it as collateral, credit can amplify that head start. Timely supply from a third workshop can erase the advantage. The Cantillon effect explains why the path of new money matters. Concentration of ownership is one possible outcome.",
    ],
    note: [
      "US-Geldmenge M2, Dezemberwerte ohne Saisonbereinigung. Von 2019 bis 2025 stieg sie um 45,4 %, von 2022 bis 2023 sank sie um 2,6 %. Die Baupläne sind ein Modell der österreichischen Konjunkturtheorie. Die Geldreihe allein belegt weder eine Fehlplanung noch eine bestimmte Preisänderung.",
      "US M2, December values without seasonal adjustment, rose 45.4% from 2019 to 2025 and fell 2.6% from 2022 to 2023. The two building plans illustrate Austrian business cycle theory. The money series alone establishes neither misallocation nor a particular change in prices.",
    ],
  },
  flash: {
    moments: [
      ["bank", "Vom falschen Ende aus", "At the wrong end"],
      ["stepTwo", "Drei Schlösser", "Three locks"],
      ["time", "Wer hat noch Zeit?", "Who still has time?"],
    ],
    title: ["Sieben gehen hinein. Fünf kommen an.", "Seven go in. Five arrive."],
    detail: [
      "Ida kann die fünf Lichtpunkte für das Brot im direkten Kanal gerade nicht senden. Auf dem Umweg bindet sie sieben. Die erste Station bindet sechs eigene, die zweite fünf. Nach der Zahlung ändern sich die Anteile der vier Beteiligten um −7, +1, +1 und +5. Die beiden Einser sind die Gebühren. In jedem der drei Kanäle bleiben zwölf Punkte.",
      "Ida cannot send the five lights for the loaf through the direct channel right now. On the route around it she commits seven. The first relay commits six of its own and the second commits five. The four net changes are −7, +1, +1 and +5. Each +1 is a routing fee. Each of the three channels still holds twelve lights.",
    ],
    note: [
      "120, 80 und 40 sind beispielhafte Abstände zum Ablauf in Bitcoin-Blöcken. Die Fristen lassen jeder Station Zeit für ihren eigenen Anspruch, nachdem sie das Geheimnis erfahren hat. Beträge und Gebühren sind für das Modell gewählt. Eine Wallet berücksichtigt auch Reserven und weitere Kanalgrenzen.",
      "The 120, 80 and 40 are example distances to expiry in Bitcoin blocks. The staggered deadlines give each relay time to claim its payment after it learns the secret. Amounts and fees are illustrative. A wallet must also account for reserves and other channel limits.",
    ],
  },
  hers: {
    moments: [
      ["stepTwo", "Kohlepapier im Umschlag", "Carbon paper in the envelope"],
      ["copy", "Die zweite Datei", "The second file"],
      ["drawer", "Keine Schublade für Ida", "No drawer for Ida"],
    ],
    title: ["Was die Mint erfährt", "What the mint learns"],
    detail: [
      "Die zwölf Zettel haben denselben Wert und gehören zum selben Ausgabeschlüssel. An den blinden Signaturen allein erkennt die Mint bei keinem, wem der Zettel gehört. Sie kann eine eingereichte Nummer als verbraucht erkennen. Sie kann damit keinen persönlichen Kontostand nachschlagen. Wer den Zettel ursprünglich erhalten hat, kann ihn längst weitergegeben haben.",
      "The twelve notes have the same value and share an issuing key. For any one of them, the blind signatures alone do not tell the mint who holds the note. It can recognise that a submitted note has been spent. That is different from looking up a personal balance. The person who obtained the note may have passed it on long ago.",
    ],
    note: [
      "Nimmt die Mint die ganze Deckung mit, betrifft das alle noch offenen Scheine dieser Mint. Bei einem bestimmten Tausch kann sie trotzdem die Antwort verweigern. Bei einer verlorenen Antwort ist eine Wiederherstellung mit NUT-09 unter Umständen möglich, sofern die Mint mitwirkt. Der Film führt die klassische Cashu-Variante aus. Die aktuelle Spezifikation beschreibt auch die neue Signaturvariante.",
      "If a mint takes all the reserves, every outstanding note from that mint is affected. It can still withhold the response to a particular swap. In some cases NUT-09 can help recover a lost response if the mint cooperates. The film runs the classic Cashu variant. The current specification also describes the newer signature scheme.",
    ],
  },
  pencil: {
    moments: [
      ["apart", "Bis zum Kaffee", "All the way to the coffee"],
      ["boards", "Ein anderer Schnitt", "A different cut"],
      ["pump", "Unten am Fluss", "Downstream"],
    ],
    title: ["Der Kipppunkt liegt bei zwölf Euro", "The turning point is twelve euros"],
    detail: [
      "Für 1.000 gleich gute Stifte spart der neue Schnitt zwei Bretter und kostet 24 € zusätzliche Arbeit. Bei 10 € je Brett kostet der Wechsel 4 € mehr. Bei 12 € je Brett sind beide Verfahren gleich teuer. Bei 18 € lohnt er sich mit 12 € Ersparnis. Die Holzmenge sinkt um 20 %. Die Zahl der Stifte je Brett steigt von 100 auf 125, also um 25 %.",
      "For 1,000 pencils of equal quality, the new cut saves two boards and costs €24 in extra labour. At €10 a board the switch costs €4 more. At €12 the two methods cost the same. At €18 it saves €12. Wood use falls 20%. Output per board rises from 100 to 125 pencils, a 25% gain.",
    ],
    note: [
      "Wer den Filter bezahlt und wem er nützt, entscheidet mit darüber, ob er eingebaut wird. Offene Messergebnisse machen die Folgen sichtbar. Für eine gemeinsame Lösung müssen sich die Beteiligten auch über Kosten, Zuständigkeit und spätere Kontrollen verständigen.",
      "Who pays for the filter and who benefits matters for whether it gets installed. Open measurements make the impact visible. To act together people still need agreement on cost, responsibility and future checks.",
    ],
  },
  gravity: {
    moments: [
      ["river", "Die helle Linie", "The pale line"],
      ["stepTwo", "Miras Zusage", "Mira’s proposal"],
      ["revise", "Welche Fassung?", "Which revision?"],
    ],
    title: ["Einen Auftrag prüfbar machen", "A job someone can check"],
    detail: [
      "Mira verspricht ein digitales Modell innerhalb von 21 Tagen für 84.000 Sats. Nora fordert eine Ansicht, Maße und die Hochwasserlinie. Im ersten Entwurf fehlt der dritte Punkt. Wer die Rückmeldung, das Foto und beide Fassungen hat, kann nachvollziehen, was Mira geändert hat. Dazu braucht es keine Sternezahl.",
      "Mira offers a digital model in 21 days for 84,000 sats. Nora asks for a view, dimensions and the high-water mark. The first draft misses the third item. Anyone with the feedback, photograph and both versions can see what Mira changed without relying on a star rating.",
    ],
    note: [
      "Der Auftrag auf Horizon, der öffentliche Änderungsvorschlag und die Lightning-Zahlung sind getrennte Schritte. Die gezeichneten Karten verdichten den Ablauf. Die Unterschrift unter dem Modell ersetzt keine bauliche Prüfung. Für den Steg braucht das Tal Fachleute vor Ort.",
      "The job on Horizon, the public change proposal and the Lightning payment are separate steps. The illustrated cards condense the process. A signature on the model cannot replace structural review. The valley needs local specialists for the bridge.",
    ],
  },
  "dont-read": {
    moments: [
      ["flock", "Über den Dächern Roms", "Above Rome"],
      ["radius", "Sieben Nachbarn", "Seven neighbours"],
      ["ask", "Ein Satz vom Fluss", "A sentence from the river"],
    ],
    title: ["Welche Entfernung zählt?", "Which distance matters?"],
    detail: [
      "Wir verdoppeln alle Abstände im Schwarm. Im Kreis mit festem Radius bleiben von sieben Vögeln nur zwei. Eine solche Nachbarschaft heißt metrisch. Ordnen wir die Vögel nach ihrer Entfernung, bleibt die Reihenfolge gleich. Die sieben nächsten sind immer noch dieselben. Diese Nachbarschaft heißt topologisch.",
      "We double every distance in the flock. Just two of the seven birds remain inside the circle of fixed radius. This is a metric neighbourhood. Now rank the birds by distance. They are still in the same order, so the seven nearest are still the same seven birds. This is a topological neighbourhood.",
    ],
    note: [
      "Die Beobachtung in Rom und die Bewegung der Buchstaben sind zwei verschiedene Dinge. Der Film wählt sieben Nachbarn und einfache Bewegungsregeln. Das Forschungsteam ermittelte einen Mittelwert aus dreidimensionalen Daten. Weder der einzelne Vogel noch jeder Schwarm muss sich an eine feste Sieben halten.",
      "The observations in Rome and the letters in motion serve different purposes. The film uses seven neighbours and simple rules of motion. The research team estimated an average from three-dimensional data. Individual birds and other flocks can differ.",
    ],
  },
  morning: {
    moments: [
      ["question", "Die Zeit im Werkzeug", "Time inside a tool"],
      ["clocks", "Die zwei Uhren", "The two clocks"],
      ["tray", "Dasselbe Blech", "The same baking tray"],
    ],
    title: ["Wem gehören die 39 Minuten?", "Whose 39 minutes?"],
    detail: [
      "Idas Werkzeug kostet bei 20 € verfügbarem Stundenlohn zuerst 5 Stunden, dann 6 Stunden und 15 Minuten. Bei 25 € Stundenlohn reichen wieder 5 Stunden. Hat sie beim Kauf nur 75 € gespart, fehlen für das 125-€-Werkzeug 50 €. Zum alten Lohn sind das 2½ Stunden. Auch die Zeit für Verwaltung und Pflege gehört in die Rechnung.",
      "With €20 available per hour worked, Ida’s tool costs five hours at first, then six hours and fifteen minutes. At €25 per hour it is back to five hours. If her savings are worth only €75 when she buys the €125 tool, the €50 shortfall costs 2½ hours at the old wage. Administration and upkeep take time too.",
    ],
    note: [
      "Beim Bezahlen messen die Uhren Wartezeit und eigene Arbeit getrennt. Beim Steg sind es 40 Minuten minus eine. Zehn Wege ergeben 390 Minuten oder 6½ Stunden. Wie viel das Tal insgesamt gewinnt, hängt auch von Bau und Pflege ab. Nora hat jetzt die Wahl, welchen Weg sie gehen möchte.",
      "The payment clocks measure elapsed time and personal effort separately. The bridge takes Nora’s journey from 40 minutes to one. Ten journeys save 390 minutes, or 6½ hours. The valley’s overall gain also depends on construction and maintenance. Nora can now choose which way to walk.",
    ],
  },
};
