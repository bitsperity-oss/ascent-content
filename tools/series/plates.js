// Four little evening scenes for the companion. All artwork is vector
// geometry, drawn in a 660 × 224 window and left as paths in the PDF.
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");
const path = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
const dot = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const label = (x, y, text, kind = "") => `<text x="${x}" y="${y}" text-anchor="middle" class="${kind}">${text}</text>`;
const line = (d, color, width = 2, dash = "") =>
  path(d, "none", `stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash || "none"}"`);
const gold = "#ffc777", butter = "#ffefba", green = "#95e1c4", fir = "#08262e";

function landscape(id, i) {
  function sea(name, a, b) {
    return `<linearGradient id="${id}-${name}" x1="0" x2="0" y1="0" y2="1">
      <stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  }
  let seed = 193 + 9 * i;
  const next = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const star = () => dot(Math.floor(next() * 660), Math.floor(next() * 125), (.36 + next() * .68).toFixed(1), next() < .4 ? green : butter);
  const x = [210, 564, 82, 512][i];
  const tree = (site, y, size) => `<g transform="translate(${site} ${y}) scale(${size})">
    <path d="M0 -90L-10 -58L-4 -61L-16 -38L-9 -41L-23 -17L-3 -21L-2 0H2L3 -21L22 -17L8 -41L15 -38L4 -61L10 -58Z" fill="${fir}"/></g>`;
  return `<defs>
    ${sea("sky", ["#081c2e", "#081e28", "#122039", "#0f1933"][i], ["#4c7881", "#336667", "#916967", "#54537d"][i])}
    ${sea("water", "#2a525a", "#082631")}
    <radialGradient id="${id}-warm"><stop stop-color="#ffc47f" stop-opacity=".55"/>
    <stop offset="1" stop-color="#ffc47f" stop-opacity="0"/></radialGradient>
    </defs>
    <path fill="url(#${id}-sky)" d="M0 0H660V224H0Z"/>
    <g opacity=".36">${repeat(64, star)}</g>
    ${dot(x, 169, 113, `url(#${id}-warm)`)}
    ${path("M0 132L31 102L61 127L105 110L120 113L154 148L174 129L208 151L277 131L320 166L427 127L435 137L469 123L507 146L530 139L607 81L661 120V224H0Z", "#274555")}
    ${path("M561 116L607 81L634 101L614 96L606 101L603 93L590 105L590 100ZM0 132L31 102L53 120L31 112L26 119L24 114Z", "#588083")}
    ${path("M0 144L54 134L132 173L290 179L370 153L415 163L488 142L555 157L661 104V207H0Z", "#193f46")}
    ${path("M0 178H660V224H0Z", `url(#${id}-water)`)}
    <g opacity=".4">${repeat(45, () => {
      const px = Math.floor(x + (next() - .5) * 100);
      return line(`M${px} ${Math.floor(180 + 44 * next())}h${Math.floor(next() * 27)}`, next() > .35 ? "#a2b9ae" : gold, .86);
    })}</g>
    ${path("M0 166Q45 173 79 183T246 204L142 211L265 224H0Z M660 157Q614 186 538 192T466 207L554 210L477 224H661Z", fir)}
    ${repeat(12, j => tree(Math.floor(next() * 65) + (j % 2 ? 595 : 0), 180 + j, (.15 + next() * .56).toFixed(2)))}
  `;
}

function house(x, y, light = gold) {
  return `<g transform="translate(${x} ${y})">
    ${path("M-30 0V-29L-3 -48L17 -29V0Z", "#604237")}
    ${path("M17 0V-29L-3 -48H19L37 -29V0Z", "#402f32")}
    ${path("M13 -48V-56H21V-41Z", "#7c5451")}
    ${path("M-37 -25L-3 -51L21 -29H42L20 -51H-3L-37 -25Z", "#b56343")}
    ${line("M-36 -25L-3 -51L21 -29H41M-3 -51H20L41 -29", "#d7b17f", 2)}
    ${path("M-24 -23H-13V-13H-24ZM4 -23H13V-13H4ZM22 -21H30V-12H22ZM-8 0V-14Q-4 -20 0 -14V0Z", light)}
    ${line("M-18 -23V-13M-24 -18H-13M9 -23V-13M4 -18H13", "#9d643e", 1.6)}
    ${line("M-36 0H41", "#b6c4a8", 2)}
  </g>`;
}

function words(de) {
  // A sealed letter, then a different punctuation mark. The empty
  // span below is the physical evidence the signature cannot supply.
  const text = de ? "Der Steg steht" : "The bridge is up";
  return `<g>
    ${[165, 495].map((x, i) => `<g transform="translate(${x} 60)">
      <rect x="-136" y="-36" width="272" height="66" rx="7" fill="#fff3d4"/>
      <text class="ink" x="0" y="6" text-anchor="middle">${text}<tspan font-weight="700" fill="#a14224">${i ? "?" : "."}</tspan></text>
      ${line("M0 30V46", "#f7e0b3", 3)}
      ${dot(0, 55, 19, i ? "#a84328" : "#1e6354")}
      ${line(i ? "M-7 48L7 62M-7 62L7 48" : "M-9 54L-3 60L9 48", butter, 3.5)}
    </g>`).join("")}
    ${line("M310 58H350L340 49M350 58L340 67", gold, 3)}
    ${label(165, 164, de ? "Signatur passt" : "Signature valid", "lit")}
    ${label(495, 164, de ? "Passt nicht" : "Signature fails", "lit")}
    ${path("M215 179H227V205H215ZM433 179H445V205H433Z", "#b68151")}
    ${line("M130 178H238M422 178H530", "#ffaa64", 4)}
    ${line("M130 184H238M422 184H530", "#996139", 4)}
  </g>`;
}

function change(de) {
  const format = n => new Intl.NumberFormat(de ? "de" : "en").format(n).replace(".", " ");
  const amount = (x, y, n, name, color) => `<g>
    <rect x="${x - 90}" y="${y - 39}" width="180" height="78" rx="14" fill="#0b2b35" stroke="${color}" stroke-width="2"/>
    ${label(x, y - 8, name)}
    ${label(x, y + 23, format(n), "big")}
  </g>`;
  return `
    ${line("M178 101H224C269 101 296 56 334 56H407", gold, 3)}
    ${line("M225 101C275 101 294 158 334 158H407", green, 3)}
    ${dot(225, 101, 5, butter)}
    ${line("M391 49L404 56L391 63", gold, 3)}
    ${line("M391 151L404 158L391 165", green, 3)}
    ${amount(125, 101, 10000, de ? "Ida vorher" : "Ida before", butter)}
    ${amount(503, 56, 3000, de ? "Laden" : "Shop", gold)}
    ${amount(503, 158, 6800, de ? "Ida danach" : "Ida after", green)}
    ${label(314, 110, "−200", "fee")}
    ${label(196, 198, de ? "Differenz = Gebühr" : "Difference = fee", "lit")}`;
}

function money(de) {
  const direction = (y, fill, start, end) => `
    ${line(`M${start} ${y}H${end}`, fill, 2)}
    ${path(`M${end} ${y}l${end > start ? -17 : 17} -9v18Z`, fill)}
    ${repeat(5, i => {
      const x = 225 + 52.5 * i;
      return dot(x, y, 15, fill) + dot(x, y, 12, fir) +
        dot(x, y, 10.6, fill) + line(`M${x - 4} ${y - 3}h8m-8 3h8m-8 3h8`, fir, 1.65);
    })}`;
  return `
    ${house(99, 178)}
    ${house(562, 178, green)}
    ${label(100, 98, "Nora", "lit")}
    ${label(561, 98, "Tomás", "lit")}
    ${direction(64, gold, 165, 495)}
    ${direction(144, green, 495, 165)}
    ${label(330, 32, de ? "5 Zahlungen" : "5 payments", "lit")}
    ${label(330, 113, de ? "Ein Tag" : "One day", "bright")}
    ${label(330, 190, de ? "5 Zahlungen" : "5 payments", "lit")}`;
}

function payment(de) {
  const steps = "M98 125H562";
  return `
    ${path("M226 24Q230 7 260 7Q292 7 296 24Q297 35 289 36H234Q225 34 226 24Z", gold)}
    ${line("M231 22Q248 28 291 27", "#c28143", 2)}
    ${line("M244 11Q245 17 251 19M258 9Q259 14 265 18M272 10Q274 15 279 17", "#9d6034", 2.8)}
    ${label(375, 31, de ? "5 Punkte" : "5 points", "lit")}
    ${line(steps, fir, 36)}${line(steps, "#5f7c74", 1.3)}
    ${repeat(12, i => {
      const x = 99 + i * 42;
      const paint = i < 2 ? green : gold;
      return dot(x, 125, 17.5, fir) + dot(x, 125, 15, paint) + dot(x, 125, 12, fir) + dot(x, 125, 10.5, paint);
    })}
    ${line("M162 92V153", "#fff4d8", 2.8)}
    ${line("M84 91V83H153V91", green, 2.4)}
    ${line("M171 91V83H576V91", gold, 2.4)}
    ${label(116, 74, "2", "big")}${label(370, 74, "10", "big")}
    ${label(116, 181, "Ida", "lit")}${label(371, 181, "Tomás", "lit")}`;
}

const scenes = {
  words: [words, "Ein Zeichen", "One character",
    "Mit Punkt passt Jonas’ Signatur. Mit Fragezeichen schlägt die Prüfung fehl. Der Steg fehlt in beiden Fällen.",
    "Jonas’s signature works with the full stop. Verification fails with the question mark. The bridge is missing either way."],
  change: [change, "Beträge in Sats", "Amounts in sats",
    "Ein Eingang über 10 000 Sats liefert zwei Ausgänge über 3 000 und 6 800 Sats. 200 Sats bleiben als Gebühr.",
    "One input of 10,000 sats yields two outputs of 3,000 and 6,800 sats. That leaves a fee of 200 sats."],
  money: [money, "Dieselben Sats", "The very same sats",
    "Nora bezahlt Tomás fünfmal mit demselben Betrag. Jedes Mal bezahlt er sie damit zurück. Der Bestand bleibt gleich.",
    "Nora pays Tomás the same amount five times. Each time he pays her back with those same sats. The total stock stays constant."],
  payment: [payment, "Ein Kanal", "One channel",
    "Ida kann mit ihren zwei Punkten auf diesem Weg keine fünf senden. Zehn der zwölf Punkte liegen auf der Seite von Tomás.",
    "Ida’s two points cannot cover a payment of five on this path. Ten of the twelve points are on Tomás’s side."],
};

export function plate(key, language) {
  const de = language === "de";
  const [draw, title, en, description, english] = scenes[key];
  const id = language + "-plate-" + key;
  return `<figure>
    <figcaption>${de ? title : en}<span>${key === "words" ? "Nostr" : key === "change" ? "Bitcoin" : key === "money" ? (de ? "Modell" : "Model") : "Lightning"}</span></figcaption>
    <svg viewBox="0 0 660 224" role="img" aria-labelledby="${id}">
      <title id="${id}">${de ? description : english}</title>
      ${landscape(id, Object.keys(scenes).indexOf(key))}
      ${draw(de)}
    </svg>
  </figure>`;
}
