// Four spreads to consult after the films. Each term links to the chapter
// where it is visible or used. The plates also work in a printed book.
import { strict as assert } from "node:assert";
import { plate } from "./plates.js";

const entries = [
  {
    key: "words",
    title: ["Wer hat das geschrieben?", "Who wrote it?"],
    lead: [
      "Jonas setzt einen Punkt. Jemand macht daraus ein Fragezeichen. Im Fluss ist noch immer kein Steg zu sehen.",
      "Jonas ends his sentence with a full stop. Someone replaces it with a question mark. There’s still no footbridge across the river.",
    ],
    terms: [
      [2, "Privater Schlüssel", "Private key",
        "Eine geheime Zahl. Wer sie kennt, kann in Jonas’ Namen unterschreiben. Eine Kopie der Zahl gibt ihrem Besitzer dieselbe Macht wie das Original.",
        "A secret number. Anyone who knows it can sign as Jonas. A copy has exactly the same power as the original."],
      [2, "Öffentlicher Schlüssel", "Public key",
        "Diesen Teil des Schlüsselpaars darf Jonas zeigen. Ida kann damit Unterschriften prüfen. Sie braucht einen guten Grund, ausgerechnet diesen Schlüssel Jonas zuzuordnen.",
        "The part of the pair Jonas can share. Ida uses it to check signatures. She still needs a good reason to associate this particular key with Jonas."],
      [3, "Signatur", "Signature",
        "Eine prüfbare Verbindung zwischen Schlüssel und Nachricht. Bei Nostr umfasst sie auch die angegebene Uhrzeit. Ob Jonas’ Uhr richtig ging, bleibt offen.",
        "A verifiable link between a key and a message. On Nostr it covers the stated time, too. Whether Jonas had set his clock correctly is another question."],
      [4, "Signierdienst", "Signer",
        "Eine App bittet etwa Moonstone um eine Unterschrift. Je nach Freigabe muss Jonas beim nächsten Mal erneut zustimmen.",
        "An app can ask a signer such as Moonstone for a signature. The permission granted determines whether the signer needs to ask again next time."],
      [5, "Relay", "Relay",
        "Ein Server nimmt Beiträge entgegen und reicht sie weiter. Er kann einen Text ablehnen. Andere Relays können denselben Beitrag weiter anbieten.",
        "A server that accepts and forwards posts. It can decline to carry a post. Other relays can continue to serve the same one."],
      [6, "Fingerabdruck", "File fingerprint",
        "Ein kurzer Prüfwert aus den Daten einer Datei. Mit dem signierten Wert kann Ida eine Kopie des Fotos prüfen. Für ein verlorenes Bild braucht sie eine weitere Kopie.",
        "A short value computed from the contents of a file. Ida can check a copy of the photo against the signed value. To recover a lost photo she needs another copy."],
    ],
  },
  {
    key: "change",
    title: ["Wo bleiben die 200 Sats?", "Where do the 200 sats go?"],
    lead: [
      "Ida hat einen Betrag von 10 000 Sats. Im Laden gibt sie 3 000 aus. In ihrer Wallet sieht sie anschließend nur noch 6 800.",
      "Ida starts with a single amount of 10,000 sats. She spends 3,000 at the shop. Her wallet now shows just 6,800."],
    terms: [
      [11, "Satoshi", "Satoshi",
        "Ein Hundertmillionstel eines Bitcoin. Ob Idas 3 000 Sats morgen für denselben Einkauf reichen, hängt vom Preis der Waren in Sats ab.",
        "One bitcoin can be divided into 100 million satoshis. Whether 3,000 sats buy Ida the same goods tomorrow depends on their price in sats."],
      [9, "UTXO", "UTXO",
        "Ein Ausgang einer früheren Zahlung, der noch ausgegeben werden kann. Er nennt einen Betrag und die Bedingungen für die Ausgabe. Die Wallet zählt die verfügbaren Beträge zusammen.",
        "An unspent transaction output. A previous payment left an amount and the conditions for spending it. The wallet adds up the available amounts."],
      [9, "Transaktion", "Transaction",
        "Hier verwendet Ida den gesamten alten Ausgang als Eingang. Sie erfüllt seine Bedingungen und legt zwei neue Ausgänge an. Der alte bleibt in der Geschichte sichtbar.",
        "Ida uses the entire old output as an input. She satisfies its conditions and creates two new outputs. The old one remains visible in the history."],
      [9, "Wechselgeld", "Change",
        "Der zweite neue Ausgang geht wieder an Ida. Für den Laden und für Ida gelten anschließend eigene Bedingungen. Die beiden Beträge lassen sich getrennt ausgeben.",
        "The second new output goes back to Ida. Each output now has its own spending conditions. The shop and Ida can spend their amounts separately."],
      [9, "Gebühr", "Fee",
        "Die Lücke zwischen Eingang und Ausgängen. Der Miner, der die Zahlung in einen gültigen Block aufnimmt, kann die Differenz in der ersten Transaktion des Blocks beanspruchen.",
        "The gap between inputs and outputs. The miner including the payment in a valid block can claim the difference in the first transaction of that block."],
      [10, "Bestätigung", "Confirmation",
        "Sobald Idas Zahlung in der gültigen Kette ihres Rechners steht, zählt er eine Bestätigung. Jeder weitere Block darauf erhöht die Zahl. Ein Kettenwechsel kann sie wieder senken.",
        "Ida’s node counts one confirmation when the payment appears in its active chain. Each block on top adds one. A change of chain can bring the count down."],
    ],
  },
  {
    key: "money",
    title: ["Wann wird etwas zu Geld?", "When does it become money?"],
    lead: [
      "Nora spart in Sats. Tomás nimmt sie für Brot an. Auf dem Schild stehen drei Euro. Die beiden nutzen Sats auf ganz verschiedene Weise.",
      "Nora saves in sats. Tomás accepts them for bread. The sign still says three euros. They are using sats in quite different ways."],
    terms: [
      [11, "Wertspeicher", "Store of value",
        "Nora möchte Kaufkraft in den nächsten Winter mitnehmen. Wie gut ihr das gelingt, sieht sie erst, wenn sie das Geld wieder ausgibt.",
        "Nora wants to carry some purchasing power into next winter. She will find out how well that worked when she spends the money."],
      [7, "Tauschmittel", "Medium of exchange",
        "Tomás akzeptiert Sats, weil er sie weitergeben kann. So bekommt Nora Brot, auch wenn sie gerade nichts backen, nähen oder bauen kann, was Tomás braucht.",
        "Tomás accepts sats because he can pass them on. Nora can buy bread even if she cannot bake, sew or build anything Tomás needs in return."],
      [11, "Recheneinheit", "Unit of account",
        "In welcher Einheit setzt Tomás den Preis fest? Rechnet er täglich drei Euro in Sats um, kalkuliert er in Euro. Erst später rechnet er schon das Mehl in Sats.",
        "What unit does Tomás use to set his price? If he converts three euros to sats each morning, he still prices in euros. Later he works out even his flour costs in sats."],
      [11, "Umlaufgeschwindigkeit", "Velocity",
        "Hier teilen wir die Summe der Zahlungen eines Tages durch den mittleren Geldbestand. Zehn Zahlungen mit denselben Sats genügen für zehn Umläufe. Zwei Menschen reichen dafür aus.",
        "Here we divide the value of one day’s payments by the average stock of money. Ten payments with the same sats give ten turns in a day. It only takes two people."],
      [11, "Markttiefe", "Market depth",
        "Wie viel könnte Nora nahe dem letzten Kurs verkaufen? Dafür zählen die konkreten Kaufangebote. Viele Besitzer in vielen Ländern könnten solche Angebote stellen. Sie müssen es aber nicht.",
        "How much could Nora sell near the last price? Actual bids matter. Many owners in different countries could place those bids. They may also choose to hold."],
      [11, "Volatilität", "Volatility",
        "Ein Maß für die Streuung der Kursänderungen. Ein tiefer Markt kann einzelne Verkäufe abfedern. Bei großen Nachrichten können viele Kaufangebote gleichzeitig verschwinden.",
        "A measure of the dispersion of returns. A deep market can absorb individual sales. Major news can cause many bids to disappear at once."],
    ],
  },
  {
    key: "payment",
    title: ["Wer kann das Brot bezahlen?", "Who can pay for the bread?"],
    lead: [
      "Zwölf Punkte liegen im Kanal. Das Brot kostet fünf. Tomás könnte zahlen. Ida braucht einen anderen Weg.",
      "Twelve points are in the channel. The bread costs five. Tomás could pay. Ida needs another route."],
    terms: [
      [13, "Lightning-Kanal", "Lightning channel",
        "Zwei Seiten legen Bitcoin fest. Sie können die Aufteilung immer wieder ändern, bevor der Endstand beim Schließen auf Bitcoin abgerechnet wird.",
        "Two parties commit bitcoin. They can change the split repeatedly before the final amounts are settled on Bitcoin when the channel closes."],
      [13, "Liquidität", "Liquidity",
        "Was lässt sich jetzt in die gewünschte Richtung zahlen? Im einfachen Modell liegen nur zwei Punkte auf Idas Seite. In der Praxis können auch Reserven den verfügbaren Betrag begrenzen.",
        "How much can move in the required direction right now? In this simple model Ida has only two points on her side. In practice, reserves can also limit what is available."],
      [13, "Zahlungsweg", "Route",
        "Eine Zahlung kann durch mehrere Kanäle laufen. Im Film gehen sieben Punkte hinein und fünf kommen an. Die beiden Stationen dazwischen verdienen bei Erfolg je einen Punkt.",
        "A payment can travel through several channels. In the film seven points go in and five arrive. Each of the two intermediaries earns one point if the payment succeeds."],
      [14, "Cashu", "Cashu",
        "Ein Protokoll für digitale Geldscheine. Ida kann einen Schein an Tomás weiterreichen. Tomás tauscht ihn gegen einen neuen, damit eine Kopie für Ida wertlos wird.",
        "A protocol for digital cash. Ida can hand a note to Tomás. He swaps it for a fresh one so any copy Ida kept becomes worthless."],
      [14, "Mint", "Mint",
        "Die Ausgabestelle verwahrt hier die Bitcoin. Ein Verlust der gesamten Deckung trifft alle verbliebenen Inhaber. Die Mint kann auch einen einzelnen Tausch verweigern.",
        "Here the issuer holds the bitcoin. Loss of the entire backing affects all remaining holders. The mint can also refuse an individual swap."],
      [14, "Blinde Signatur", "Blind signature",
        "Die Mint bestätigt den Wert, während Idas geheime Nummer verdeckt bleibt. Aus der Signatur allein kann die Mint Ausgabe und Einlösung nicht verknüpfen. Betrag und Zeitpunkt können Hinweise liefern.",
        "The mint certifies the value while Ida’s secret stays hidden. The signature alone does not let the mint link issuance and redemption. Amount and timing can offer clues."],
    ],
  },
];

export const firstPlate = entries[0].key;

export function glossary({ de, records, page, heading, link, escape }) {
  const language = de ? "de" : "en", j = de ? 0 : 1;
  const title = de ? "Bilderwörterbuch" : "Illustrated glossary";
  const nav = entries.map(({ key }, i) => link(key, String(24 + i))).join(" &nbsp; ");
  return entries.map(({ key, title: question, lead, terms }, index) => {
    assert.equal(terms.length, 6);
    const list = terms.map(([n, name, enName, meaning, enMeaning]) => {
      const item = records[n - 1];
      assert.equal(item.i, n - 1);
      const ref = `<a href="#${language}-${item.name}" aria-label="Film ${item.number} · ${escape(item.work.title[language])}">${item.number}</a>`;
      return `<div><dt>${de ? name : enName} ${ref}</dt><dd>${escape(de ? meaning : enMeaning)}</dd></div>`;
    });
    return page(key, 24 + index,
      heading("D", title, nav) + `<h2>${question[j]}</h2><p class="lead">${lead[j]}</p>`
        + plate(key, language)
        + `<dl>${list.join("")}</dl><p class="legend">${de
          ? "Die Zahlen neben den Begriffen führen zum jeweiligen Filmkapitel."
          : "Numbers next to the terms lead to the corresponding film chapters."}</p>`,
      "lexicon");
  }).join("");
}
