// What is said. Every number in here is worked out in the comment above the last page.
export const spoken = {
  en: {
    title: "Take a Number",
    handStir: "Stir the sand. Arrow keys move the hand.",
    handSeek: "Look for the same grain. Arrow keys move, Enter picks one up.",
    handPull: "Pull. Hold Space or an arrow key.",
    handRest: "The sand",
    stir: "Stir it. Nobody else stirs like you.",
    mine: "This one is yours.",
    same: "What if somebody else picks the same one? Try it.",
    more: "There are a few more.",
    tens: "Every digit makes it ten times as many.",
    sand: "78 digits. How much sand is that? Pull.",
    beach: "This beach: 17 digits. Far too little.",
    earth: "The whole Earth, made of sand: 32 digits.",
    galaxy: "Every star a sun of sand: 49 digits.",
    field: "All the stars there are: about 61.",
    universes: "One such universe for every grain on this coast.",
    enough: "78. Now it is enough.",
    nobody: "Somewhere in there is yours. Nobody finds it by searching.",
    hand: "You have it in your hand. This is called a key.",
    gave: "Nobody gave it to you. So nobody can take it back.",
    truth: [
      "", // filled in when the key is there
      "The number with 78 digits is exactly how many of these keys there are. That is about as many as there are atoms in a billion galaxies like ours. So nobody hands them out, and nobody keeps a list.",
      "The sand is counted at half a millimetre a grain, ten billion to a cubic metre, and every star is taken to be as large as the Sun. The dunes and the galaxies are drawn, and the emptiness between them is left out.",
      "Nobody can prove that yours was never drawn before. It is only far less likely than anything you have ever called impossible.",
      "One honest limit: this holds only for real chance. And if you lose such a number, nobody can give you a new one.",
    ],
    drawn: (first) => `Your key was real. This device drew it just now, from real chance with your stirring mixed in. It began with ${first} and could have opened a Nostr identity. It was never stored and never sent, and it is gone when you close this.`,
  },
  de: {
    title: "Zieh eine Nummer",
    handStir: "Rühr im Sand. Die Pfeiltasten bewegen die Hand.",
    handSeek: "Such dasselbe Korn. Pfeiltasten bewegen, Enter hebt eins auf.",
    handPull: "Zieh. Halte die Leertaste oder eine Pfeiltaste.",
    handRest: "Der Sand",
    stir: "Rühr mal um. So wie du rührt sonst keiner.",
    mine: "Das da gehört dir.",
    same: "Und wenn jemand dasselbe nimmt? Versuch es.",
    more: "Es gibt noch ein paar mehr.",
    tens: "Jede Stelle macht es zehnmal so viel.",
    sand: "78 Stellen. Wie viel Sand ist das? Zieh.",
    beach: "Dieser Strand: 17 Stellen. Viel zu wenig.",
    earth: "Die ganze Erde aus Sand: 32 Stellen.",
    galaxy: "Jeder Stern eine Sonne aus Sand: 49 Stellen.",
    field: "Alle Sterne, die es gibt: ungefähr 61.",
    universes: "Für jedes Korn an dieser Küste so ein Universum.",
    enough: "78. Jetzt reicht es.",
    nobody: "Irgendwo da drin liegt deins. Durch Suchen findet das keiner.",
    hand: "Du hast es in der Hand. So etwas nennt man Schlüssel.",
    gave: "Niemand hat ihn dir gegeben. Also kann ihn auch niemand zurückverlangen.",
    truth: [
      "",
      "Die Zahl mit den 78 Stellen sagt genau, wie viele solche Schlüssel es gibt. Das sind ungefähr so viele wie Atome in einer Milliarde Galaxien wie unserer. Darum muss sie niemand vergeben, und niemand führt eine Liste.",
      "Gerechnet ist mit Körnern von einem halben Millimeter, zehn Milliarden in einem Kubikmeter, und jeder Stern gilt als so groß wie die Sonne. Dünen und Galaxien sind gezeichnet, und die Leere dazwischen fehlt.",
      "Beweisen kann keiner, dass deine Zahl noch nie gezogen wurde. Es ist nur viel unwahrscheinlicher als alles, was du je unmöglich genannt hast.",
      "Und ehrlich: Das gilt nur bei echtem Zufall. Und wenn du so eine Zahl verlierst, gibt dir niemand eine neue.",
    ],
    drawn: (first) => `Dein Schlüssel war echt. Dieses Gerät hat ihn eben gezogen, aus echtem Zufall, und dein Rühren steckt mit drin. Er begann mit ${first} und hätte zu einer Nostr-Identität gepasst. Er wurde nie gespeichert und nie verschickt, und wenn du das hier schließt, ist er weg.`,
  },
};
/*
How many keys: n - 1 of secp256k1 = 1.158e77, written out in digits.js.
Sand: grains of 0.5 mm are 6.5e-11 m3 each and fill 64 % of the room: 1e10 grains in a cubic metre.
A beach: 10 km x 100 m x 5 m = 5e6 m3 = 5e16 grains, 17 digits.
The Earth: 1.083e21 m3 = 1.1e31 grains, 32 digits.
The galaxy: 1e11 to 4e11 stars, each like the Sun with 1.41e27 m3 = 1.4e37 grains, together 6e48. With 1e11 stars it is 1.4e48: 49 digits.
All stars that can be seen: 1e22 to 1e24 (ESA) = 1.4e59 to 1.4e61 grains: 60 to 62 digits.
So it takes 8e15 to 8e17 such universes: as many as grains lie on 8 to 800 km of such a beach, a coast.
*/
