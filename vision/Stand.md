
# Die 39 Minuten

**Eine Filmreihe von bitsperity für Ascent · 18 Kurzfilme auf Deutsch und Englisch**

Vom Küchenfenster aus kann Nora die Backstube sehen. Der Weg dorthin dauert vierzig Minuten.
Zwischen beiden liegt eine Schlucht. Nora zeichnet einen Steg und schickt die Skizze an ihre Nachbarn.
Dann geht das Licht aus.

Bis zum letzten Film wandert die Zeichnung durch viele Hände. Wer kann sie noch sehen? Wer hat sie
unterschrieben? Wer besitzt das Holz, wer weiß vom Hochwasser und wessen Zeit spart der fertige Steg?

## Ansehen

Für die lokale Vorführung mit Ascent im Inhaltsrepository einmal `npm ci` mit Node.js ab 22.16
ausführen. Dann `npm run series` starten und die angezeigte lokale Adresse öffnen. Die Reihe läuft
in der geschützten Ascent-Ansicht. Sie folgt der Sprache des Browsers. Mit `?language=de` oder
`?language=en` lässt sich die Sprache vorgeben. Für einen einzelnen Film genügt zum Beispiel
`npm run show works/drop`.

Die 18 Filme laufen nach dem Start ohne Aufgabe, Abstimmung oder Eingabe weiter. Wer möchte, kann
anhalten, den gesprochenen Text nachlesen, einzelne Stellen nachhören und eine Quelle öffnen.
Die Einstellung für reduzierte Bewegung im Betriebssystem gilt auch für die Ascent-Filme. In den
Filmen 13 und 18 wird der Lichtblitz dann zu einem langsameren Leuchten.

Die lokale Videofassung hat eine eigene Startseite in `Filme/index.html`. Die Datei
`Filme/START.txt` erklärt den Einstieg auf Deutsch und Englisch. Beim Kopieren den ganzen
Ordner zusammenlassen. Beim Start jedes Films wählt die Seite das passende Bildformat. Dreht
man das Gerät während des Films, läuft die Aufnahme ununterbrochen weiter. Im Hochformat
wählt Ascent die Kamera und setzt die Beschriftung für ein schmales Bild neu. Beide Aufnahmen
haben dieselbe Tonspur und dieselben zuschaltbaren Untertitel.
Im Ordner `Filme/Kino` liegt die Geschichte je Sprache in einer durchgehenden Fassung.
Über dem See vereinen sich 18 Lichter zum Stern. Jedes Kapitel kehrt zu ihm zurück.
An diesen Stellen verbinden sich die Ufergeräusche. Die Stimmen bleiben in ihrer
ursprünglichen Lautstärke. Mit einem Videoplayer, der Kapitel unterstützt, kann man
direkt zu jeder der 18 Geschichten springen. Die 39 Minuten im Titel sind Noras
gewonnene Wegzeit. Die deutsche Kinofassung dauert 54 Minuten und 28 Sekunden, die englische
57 Minuten und 52 Sekunden.

Für eine Vorführung unterwegs reichen zwei Dateien aus `Filme/Kino`. Kopiere
`Die-39-Minuten.mp4` und `Die-39-Minuten.html` in denselben Ordner. Öffne dort die
HTML-Datei. Sie enthält ein Programmblatt mit Kapiteln, Untertiteln, Quellen und Abspann.
Der Film läuft bis zum Ende durch. Die englischen Dateien heißen `The-39-Minutes.mp4`
und `The-39-Minutes.html`. Für eine gemeinsame Vorführung liegen `Programm-DE.pdf` und
`Programme-EN.pdf` bereit. Auf einem Blatt stehen alle 18 Fragen und die Anfangszeiten
in der jeweiligen Kinofassung.

In den Filmen 13 und 18 sind helle Blitze zu sehen. Die HTML-Fassung des Begleitbuchs führt direkt an die besprochenen
Stellen. Im Bilderwörterbuch führen 24 Begriffe zurück zu den entsprechenden Kapiteln.
Für den Druck gibt es je Sprache ein eigenes Buch mit 28 Seiten. Die Produktionsunterlagen im
Abspann enthalten ein Tonprotokoll und vier Bilder zu jeder Sprechpassage. Der Ordner `Filme` wird lokal aus den
Werken [hergestellt und geprüft](../tools/PRINTS.md). Im Git-Repository liegen die Ascent-Werke
mit allen für die Wiedergabe erforderlichen Medien.

## Deine Stimme

| Film | Was sichtbar wird |
| --- | --- |
| [01 · Ein Schalter](../src/switch) | Aus mehreren Fenstern verschwindet dasselbe Licht. Wie unabhängig sind zwei Kopien, wenn beide dieselbe Leitung brauchen? |
| [02 · Zieh eine Nummer](../src/number) | Bis zu 78 Stellen, erzählt mit Sandkörnern. Auf zwei Visitenkarten stimmen Name und Porträt überein. Nur eine trägt die bekannte öffentliche Kennung. |
| [03 · Sag etwas](../src/say) | Ein Punkt wird zum Fragezeichen. Die Signatur erkennt die Änderung. Auch eine gültige Signatur kann aber unter einer falschen Aussage stehen. |
| [04 · Er war nie weg](../src/moonstone) | Mit Moonstone bleibt der Schlüssel beim Signierer. Der zweite Beitrag zeigt die Reichweite der ersten Erlaubnis. |
| [05 · Bring sie zum Schweigen](../src/silence) | Ein Lied verschwindet aus den vertrauten Fenstern. Amara kennt noch einen anderen Ort. Eine erreichbare Kopie und das Wissen, wo sie liegt, sind zwei Bedingungen. |
| [06 · In Sand geschrieben](../src/sand) | Mit einem Link ist das Foto noch nicht gerettet. Wer die Datei besitzt, kann sie erneut anbieten. Die Prüfsumme hilft, sie wiederzuerkennen. |

## Dein Geld

| Film | Was sichtbar wird |
| --- | --- |
| [07 · Nichts kam dazu](../src/trade) | Das letzte Brot hat einen anderen Nutzen als das zwanzigste. Zehn Waren führen zu 45 Tauschpaaren. |
| [08 · Halt das mal](../src/hold) | Von 19 Briefen bleiben drei liegen. Später reicht dasselbe Geld für ein Brot mehr. Der Film wechselt vom gemessenen Porto zu einem Modell der Produktivität. |
| [09 · Der Stein am Meeresgrund](../src/seabed) | Eine Erzählung aus Yap führt zur Frage, wer über einen Wert verfügen kann. 10.000 Sats teilen sich in 3.000 für den Laden, 6.800 Wechselgeld und 200 Gebühr. |
| [10 · Nimm es zurück](../src/rewrite) | Eine Zahlung verliert ihre Bestätigung und gewinnt sie zurück. Zwei Äste zeigen, wie unabhängig prüfende Teilnehmer vorübergehend unterschiedliche gültige Ketten sehen können. |
| [11 · Der letzte Tropfen](../src/drop) | Der Wasserfall wird schmaler und der See steigt weiter. In der Backstube zählt, in welcher Einheit Tomás seine Kosten und den Brotpreis festlegt. |
| [12 · Wie Geld zerbricht](../src/breaks) | Ein fehlender Zehner kann zwei verschiedene Ursachen haben. Später wechseln die Schlüssel zweier Werkstätten die Hand. Der Film verbindet Bankbilanz, Cantillon-Effekt und die Frage, wer Regeln durchsetzt. |
| [13 · Der Blitz läuft zurück](../src/flash) | Für ein Brot kommen fünf Punkte an. Unterwegs bleiben zweimal ein Punkt und eine Frage. Warum läuft die Bestätigung in die Gegenrichtung? |
| [14 · Welche war ihre?](../src/hers) | Zwölf gleichwertige Cashu-Scheine, zwölf echte Stempel. Aus welchem Umschlag kam welcher Schein? |

## Was wir gemeinsam bauen

| Film | Was sichtbar wird |
| --- | --- |
| [15 · Wer hat das geplant?](../src/pencil) | Zwei Bretter weniger für 1.000 gleich gute Stifte. Eine Pumpe verrät, welche Kosten auf der Rechnung fehlen. |
| [16 · Gib ihr Gewicht](../src/gravity) | Mira liefert das Modell. Die Hochwasserlinie fehlt. Nora prüft die nächste Fassung, bevor sie die Arbeit anerkennt. Was hat die Empfehlung in Horizon tatsächlich bezeugt? |
| [17 · Greif hinein](../src/dont-read) | Als der Schwarm sich dehnt, verbleiben zwei Vögel im Kreis. Die sieben nächsten Nachbarn sind weiterhin da. Aus der Beobachtung wird ein Ascent-Modell. |
| [18 · Am Morgen](../src/morning) | Dieselbe Rechnung in Geld, Arbeitsstunden und Minuten eigener Aufmerksamkeit. Am Abzweig kann Nora zum ersten Mal den langen Weg wählen. |

## Vom Regiebuch zu den Filmen

Die 39 Minuten sind der Unterschied zwischen zwei Wegen zur Bäckerei. Erst am Schluss sieht
man, was aus dieser Zeit geworden ist. Nora kann sie für Arbeit, für jemanden, der sie braucht,
oder für einen Spaziergang verwenden. Sie muss niemandem erklären, warum sie heute langsam geht.

### Was bitsperity zum Steg beiträgt

Nora zeichnet, Amara erinnert sich an das Bild vom Hochwasser, Mira baut das Modell. Jede der
drei kann an einer anderen Stelle helfen. Sie entscheiden selbst, was sie teilen.

- Bei **Moonstone** sieht Nora, welche Nachricht sie freigibt. Eine dauerhafte Erlaubnis kann
  bequem sein. Beim nächsten Beitrag zeigt sich, wie weit diese Entscheidung reichte.
- Bei **Beacon** zählt, ob noch jemand die Bilddatei besitzt. Die Hochwasserlinie im geretteten
  Foto aus Film 6 entscheidet zehn Filme später über die Abnahme des Modells.
- Bei **Horizon** lassen sich Auftrag, Zusage und Empfehlung unterscheiden. Überprüfbare Spuren
  der Zusammenarbeit helfen der nächsten Person bei ihrer Entscheidung. Ob der Entwurf zum
  Gelände passt, muss weiterhin ein Mensch prüfen.
- In **Ascent** kann eine Erklärung selbst zu einem überprüfbaren Modell werden. Als der
  Vogelschwarm auseinanderzieht, liefern ein fester Abstand und die sieben nächsten Nachbarn
  verschiedene Vorhersagen. Die Geschichte endet erst, nachdem man beides sehen konnte.

Die Zeichnungen der Anwendungen erklären die jeweilige Handlung. Die Bildschirme in Film 16
sind eigens gesetzte, zweisprachige Illustrationen. Für die Beispiele werden weder persönliche
Konten noch echte Aufträge oder Zahlungen benötigt.

### Wann wird aus Bitcoin Geld?

Tomás verkauft ein Brot für drei Euro. Er nimmt Sats an und rechnet den Preis jeden Morgen
neu um. Nora kann also längst mit Bitcoin bezahlen, während Tomás seine Backstube immer noch
in Euro kalkuliert. Erst als Mehl, Arbeitszeit und Preis in Sats auf seiner Tafel stehen, ändert
sich auch die Recheneinheit.

Film 11 zeigt **Wertspeicher → Tauschmittel → Recheneinheit** als möglichen
[Verlauf der Monetarisierung](https://vijayboyapati.medium.com/the-bullish-case-for-bitcoin-part-3-of-4-2e2c002593f1).
Diese Funktionen können gleichzeitig auftreten. Ob die Kursschwankungen dabei abnehmen, ist eine
eigene Frage. Zwei Menschen können einander zehnmal dieselben Sats weitergeben.
[Umlaufgeschwindigkeit](https://cryptoeconomicsystems.pubpub.org/pub/pernice-cryptocurrencies-velocity/release/6)
verrät für sich genommen wenig über die Verteilung des Besitzes. Breit gestreuter Besitz kann
den Handel vertiefen, soweit zusätzliche Käufer und Verkäufer tatsächlich am Markt sind.
Zwei gezeichnete Orderbücher zeigen, warum derselbe Verkauf bei einer Lücke zwischen den
Kaufangeboten den Kurs stärker bewegen kann.
[Zur Markttiefe und zur Preiswirkung von Verkäufen](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0139356)

Für die Wellenlinie wurden 5.114 tägliche logarithmische Renditen aus
[Bitstamp-Schlusskursen](https://www.bitstamp.net/api/) in US-Dollar berechnet. Je Kalenderjahr
verwenden wir die Stichprobenstandardabweichung mal √365. Der Median der sieben Jahreswerte
sinkt von 84,62 % für 2012 bis 2018 auf 64,63 % für 2019 bis 2025. In fünf der dreizehn
Jahresvergleiche stieg die Schwankung. Auf 43,57 % im Jahr 2023 folgten 53,06 % und 41,94 %.
Die Prozentwerte beschreiben die Streuung der Renditen an diesem Handelsplatz. Sie erlauben
keine Aussage darüber, wie viel ein Brot in zehn Jahren kostet.

Im nächsten Bild leuchtet jeder Tag genau einmal. Dafür messen wir die Veränderung gegenüber
dem letzten Schlusskurs in gewöhnlichen Prozent und lassen das Vorzeichen weg. In beiden
Zeiträumen liegen je 2.557 Beobachtungen vor. An 126 beziehungsweise 43 Tagen beträgt die
Bewegung mehr als zehn Prozent. Ein Tag mit genau zehn Prozent bleibt dunkel. Dann ordnen
sich die Lichter nach Größe. Links und rechts bleiben je 1.278 Punkte. Der mittlere Punkt
zeigt, wie stark sich der Kurs an einem typischen Tag bewegt hat. Dieser Median sinkt von
1,59 % auf 1,42 %. Die seltenen großen Bewegungen sind also wesentlich stärker zurückgegangen
als die Größe der typischen Bewegung. Die Rechnung gibt keine Ursache für den Rückgang vor.

Die [Handelspause im Januar 2015](https://blog.bitstamp.net/post/relaunch-faq/) liefert eine
Gegenprobe. Ohne die vier Tagesvergleiche, an denen ein Tag mit Umsatz null beteiligt war,
ändert sich das Ergebnis für 2015 von 71,12 % auf 71,27 %. Die beiden Mediane bleiben gleich.
[Jahreswerte](Schwankungen.csv) · [Tagesrenditen](Tagesbewegungen.csv) · [Berechnung](Schwankungen.py) · [Arbeitsmappe](Rechenwege.xlsx)

In der Tagesdatei steht für jeden UTC-Tag der natürliche Logarithmus des Verhältnisses
zum vorherigen Schlusskurs. Aus diesem Wert *r* erhält man mit 100 × |exp(*r*) − 1|
die Größe der Bewegung in Prozent. Die beiden letzten Spalten markieren mit einer Eins,
ob für den Tag oder seinen Vortag kein Umsatz gemeldet wurde. Im Blatt „Tagesbewegung“
lässt sich die Grenze verändern. Auch bei fünf Prozent geht die Zahl der Tage mit größeren
Sprüngen zurück, von 437 auf 269.

### Wer erhält den Gewinn aus besserer Arbeit?

Die österreichische Schule kommt im Tausch der letzten Brote, im zeitlichen Weg neuen Geldes
und in der Konkurrenz um denselben Holzbalken vor. Die Filme lassen die Annahmen der
jeweiligen Erklärung sichtbar werden.

Ein früher Auftrag kann einer Werkstatt einen Vorteil verschaffen. Die Gegenprobe vertauscht
die Reihenfolge der Zahlungen. Eine weitere Variante erhöht das Angebot. Damit lässt sich
unterscheiden, was sich durch Leistung, Zugang zu Kredit und Knappheit ändert.
[Cantillon über den Weg des Geldes](https://www.econlib.org/library/NPDBooks/Cantillon/cntNT.html?chapter_num=25)
und [Mises über Investitionsentscheidungen](https://mises.org/online-book/mises-reader/chapter-12-business-cycle)
liefern die Theorie. Die Werkstätten sind ein Modell.

Die [US-Reihe M2NS](https://fred.stlouisfed.org/data/M2NS) stieg von Dezember 2019 bis Dezember
2025 um 45,4 %. Zwischen Dezember 2022 und Dezember 2023 fiel sie um 2,6 %. Wir vergleichen
nicht saisonbereinigte Monatsdurchschnitte. Kaufkraft messen wir gesondert in Film 8.
Der historische Teil in Film 12 trennt die [Maastrichter Referenzwerte](https://eur-lex.europa.eu/eli/treaty/teu/pro_5/art_1/sign/deu/pdf)
vom [Verfahren gegen Deutschland und Frankreich](https://eur-lex.europa.eu/legal-content/DE/ALL/?uri=CELEX%3A62004CJ0027).
Die Richter hoben bestimmte Schlussfolgerungen des Rates auf. Eine automatische Geldstrafe
gab es durch dieses Urteil nicht.

Produktivität kann Ersparnisse wertvoller machen. Wenn dieselbe Arbeit mehr Brot hervorbringt
und die Preissenkung bei den Käufern ankommt, kauft auch jemand mit gleichbleibendem Lohn
mehr. Wer dagegen bei sinkendem Einkommen eine feste Rate zahlt, muss dafür einen größeren
Teil seiner Arbeit einsetzen. Beide Rechnungen können in Sats gelten. Wie sich Eigentum
verteilt, hängt auch davon ab, wer die Schlüssel verwahrt und welche Alternativen offenstehen.

In Film 15 reichen acht Bretter für dieselbe Menge Stifte wie zuvor zehn. Die Pumpe am Fluss
stellt eine zweite Frage. Wer berücksichtigt den Schaden flussabwärts, wenn er auf keiner
Rechnung erscheint? Freiwillige Zusammenarbeit braucht Menschen, die solches Wissen teilen
und ihre Entscheidungen daran ändern.

### Wen kann eine Cashu-Mint erkennen?

Der Film zeigt zwölf gleichwertige Scheine. Beim blinden Ausstellen sieht die Mint den später
vorgelegten Schein noch nicht in seiner endgültigen Form. Aus dem Ausstellungsprotokoll allein
kann sie deshalb kein persönliches Guthaben „Ida“ auswählen und abbuchen. Wer den Schein
weitergibt, überträgt damit auch das Risiko der Deckung. Verschwindet die gesamte Deckung,
sind alle betroffen, die noch Scheine dieser Mint halten.

Tomás steht beim Einlösen aber mit einer konkreten Anfrage vor der Mint. Sie kann eine einzelne
Anfrage verweigern oder eine Gegenleistung schuldig bleiben. Ein Login, Zeitpunkt oder seltener
Betrag kann zusätzliche Hinweise geben. Die Privatsphäre beim Ausstellen und die Verlässlichkeit
beim Einlösen sind getrennte Eigenschaften. Die Gleichung „alle oder niemand“ wäre deshalb als
allgemeine Garantie zu weit gefasst.

Die Vorführung nutzt das [klassische Cashu-Verfahren](https://github.com/cashubtc/nuts/blob/main/legacy/00.md)
und einen [Tausch gegen neue Scheine](https://github.com/cashubtc/nuts/blob/main/legacy/03.md).
Die [aktuelle Spezifikation](https://github.com/cashubtc/nuts/blob/main/00.md) und die
[optionale Anmeldung](https://github.com/cashubtc/nuts/blob/main/21.md) sind gesondert verlinkt.

### Wie die Filme geprüft werden

Die Sprecherin ist eine [synthetische, fiktive Stimme](../ASSETS.md). Für deutsche und englische
Sätze gibt es eigene Aufnahmen und Zeitmarken. Das Verhältnis von Stimme und Musik lässt sich
in der fertigen Ausgabe nachmessen. Die Prüfung hört jede Sprachaufnahme, die stereofone
Ascent-Wiedergabe und die komprimierte Videodatei getrennt ab. Kurze Zeitfenster machen auch
einen Einbruch mitten in einem Satz sichtbar. Pausen, Atem und die Betonung einzelner Wörter
dürfen hörbar bleiben.

In der [Ausgangsmessung](Sprachmessung-0603b8c.csv) lagen 41 von 426 Aufnahmen unter
−25 LUFS. In der neuen Reihe liegen die integrierten Werte der 624 einzelnen Monoaufnahmen
zwischen −18,2 und −17,9 LUFS. Der höchste gemessene Spitzenpegel beträgt −3,6 dBTP.
Das sind die Werte der Stimme vor der Stereomischung. Für die fertigen Filme vergleichen wir
zusätzlich jeweils eine halbe und anderthalb Sekunden Sprache mit der Originalaufnahme.
So fällt auf, wenn die Stimme für mehrere Sekunden leiser wird, selbst wenn der Mittelwert
des ganzen Films stimmt.

### Messergebnisse dieser Ausgabe

Für jede Passage suchen wir im fertigen Film dieselbe Aufnahme und messen, wie stark sie
in der Mischung zu hören ist. In der Tabelle stehen die kleinste und die größte
Abweichung aller geprüften Sprachfenster. Null Dezibel bedeutet gleicher Pegel wie in
der Aufnahme. Die Lautheit in LUFS bezieht sich auf den ganzen Film mitsamt Musik,
Geräuschen und Pausen.

| Ausgabe | Gesamte Mischung (LUFS) | Stimme über 0,5 s (dB) | Stimme über 1,5 s (dB) |
| --- | ---: | ---: | ---: |
| 36 Wiedergaben in Ascent | −17,0 bis −15,3 | −1,58 bis +0,96 | −0,62 bis +0,14 |
| 72 MP4-Ausgaben der Kurzfilme | −16,8 bis −15,3 | −1,95 bis +1,24 | −0,51 bis +0,14 |
| Kino auf Deutsch | −16,0 | −1,95 bis +0,70 | −0,51 bis +0,06 |
| Kino auf Englisch | −15,6 | −1,40 bis +1,24 | −0,42 bis +0,14 |

Ein anderer Klang, der genau auf eine Silbe fällt, kann die Schätzung kurz beeinflussen.
Deshalb prüfen wir längere Fenster zusätzlich. Die Messung endet am digitalen Ausgang.
Die Lautstärkeregelung eines Fernsehers oder Kopfhörers kann den Ton danach verändern.
In der lokalen Ausgabe enthält `Filme/Tonprotokoll.pdf` die Ergebnisse pro Film.
In `Filme/Daten/Tonspuren.csv` stehen die Einsätze und Werte jeder einzelnen Passage.

Als Gegenprobe senken wir in einer Kopie die Stimme drei Sekunden lang um 6 dB ab.
Ein anderes Geräusch füllt die fehlende Energie in jeder Viertelsekunde auf.
Ein Pegelmesser für den gesamten Ton übersieht die Änderung. Der Vergleich mit
der Einzelaufnahme findet sie. Der [Test](../tools/test-mix.py) erfasst auch
eine Absenkung um 1,5 dB und lässt natürliche Pausen stehen.

Auch zwischen den Sätzen kann der Ton abreißen. Für den [Stereovergleich](../tools/stereo.py)
lesen wir den linken und den rechten Kanal der fertigen Filme einzeln aus. Alle 50 Millisekunden
vergleichen wir eine Viertelsekunde mit der Mischung vor der Kompression. Das erfasst auch
die Musik und die Übergänge am See. In `Filme/Daten/Stereo.csv` stehen die größten Abweichungen
und die Zeitpunkte, an denen man nachhören kann.

Die Prüfung der 74 Videodateien umfasst 816.341 überlappende Messfenster mit hörbarem
Eingangssignal. Davon entfallen 269.593 auf die beiden Kinofassungen. In keinem dieser
Fenster änderte die Kompression den Pegel um mehr als 0,12 dB. Bei jedem der 36 Paare
aus Hoch- und Querformat stimmen die Audiopakete überein.

[Die technischen Prüfungen](../tools/PRINTS.md) erfassen unter anderem Untertitel, Lautheit,
Bildausschnitte und Zeitverlauf. Ob Einsteiger die Begriffe am nächsten Tag mit eigenen Worten
erklären und welche Einstellung erfahrene Zuschauer überrascht, muss eine Vorführung mit
Menschen zeigen. Eine Lernwirkung oder eine körperliche Reaktion wurde hier nicht gemessen.
