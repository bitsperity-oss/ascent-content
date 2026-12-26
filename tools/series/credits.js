// This sheet travels with the films, outside the picture and the sound.
import { existsSync } from "node:fs";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { prices } from "../../src/hold/figures.js";
import { m2 } from "../../src/breaks/figures.js";

const hands = [
  ["marck", "Marck Script"], ["aurore", "La Belle Aurore"], ["nothing", "Nothing You Could Do"],
  ["shadows", "Shadows Into Light Two"], ["grace", "Covered By Your Grace"],
  ["cedarville", "Cedarville Cursive"], ["handlee", "Handlee"], ["sedgwick", "Sedgwick Ave"],
  ["kurenaido", "Zen Kurenaido"], ["mansalva", "Mansalva"],
];
const clock = seconds => {
  const value = Math.round(seconds);
  return [Math.floor(value / 3600), Math.floor(value / 60) % 60, value % 60]
    .map(t => String(t).padStart(2, "0")).join(":");
};
const outside = (href, label) => `<a target="_blank" rel="noopener noreferrer" href="${href}">${label}<span aria-hidden="true"> ↗</span></a>`;
const creative = version => outside("https://creativecommons.org/licenses/" + version.toLowerCase() + "/4.0/", "CC " + version + " 4.0");

const row = (topic, body) => `<div class="row"><dt>${topic}</dt><dd>${body}</dd></div>`;
const local = (file, label) => `<a href="${file}">${label}</a>`;

// The compact screening carries these same credits and notices, even
// when it travels without the rest of the library.
export function filmmakers(language, notice = local) {
  const either = (a, b) => language === "de" ? a : b;
  return `<section>
    <h2>${either("Wie das Tal entstand", "Making the valley")}</h2>
    <p>${either("Eine Bleistiftlinie wird zum Steg. Ein gerettetes Hochwasserfoto bringt Mira auf eine fehlende Linie im Entwurf. Nora, Mira, Ida und Tomás sind erfundene Personen. Ihre Konten, Verträge und Bewertungen gehören zur Geschichte.",
      "A pencil line becomes a bridge. A photograph saved after a flood helps Mira add a missing line to her drawing. Nora, Mira, Ida and Tomás are fictional. Their accounts, agreements and reviews are part of the story.")}</p>
    <dl>
      ${row(either("Bild", "Picture"), either("Die Filme entstehen in Ascent mit gezeichneten Landschaften, räumlichen Modellen und Simulationen. Für diese Ausgabe wurde jedes Bild in fester zeitlicher Folge berechnet. Die Ansichten von Horizon sind Illustrationen.",
        "Ascent draws the landscapes, renders 3D models and runs simulations. For this edition, each frame was rendered at a fixed time step. The Horizon views are illustrations."))}
      ${row(either("Schulbuch", "Schoolbook"), either(
        "Die Zeichnung des Stars auf der linken Seite in Film 17 entstand mit OpenAI ImageGen. Ascent berechnet den Vogelschwarm und die Schatten am Fenster.",
        "The starling illustration printed on the left page in film 17 was made with OpenAI ImageGen. Ascent simulates the flock and draws the shadows at the window."))}
      ${row(either("Stimmen", "Voices"), either("Für jede Sprache wurde eine eigene fiktive Erzählstimme mit Qwen3-TTS entworfen. Die Aufnahmen wurden lokal synthetisiert, geschnitten und einzeln aufeinander abgestimmt.",
        "Each language has its own fictional narrator, designed with Qwen3-TTS. Speech was synthesised locally, edited and balanced passage by passage."))}
      ${row(either("Klang", "Sound"), either("Das gemeinsame Thema wandert von Instrument zu Instrument. Im Browser gespielte Klänge treffen auf Musik und Geräusche, die mit OpenAI Sound für diese Filme erzeugt wurden.",
        "A shared theme passes from instrument to instrument. Sounds performed in the browser meet original music and effects generated for these films with OpenAI Sound."))}
      ${row(either("Stern", "Star"), "bitsperity · " + either("Ausschnitt aus dem Signet", "Detail of the mark") + " · " + creative("BY-SA"))}
      ${row(either("Nachthimmel", "Night sky"), outside("https://svs.gsfc.nasa.gov/4851", "Deep Star Maps 2020") +
        " · NASA/Goddard Space Flight Center Scientific Visualization Studio, Gaia DR2, ESA/Gaia/DPAC. " +
        outside("https://cdsarc.cds.unistra.fr/viz-bin/cat/V/50", "Bright Star Catalogue") + " · Hoffleit &amp; Warren, 1991.")}
      ${row(either("Küstenlinien", "Coastlines"), outside("https://www.naturalearthdata.com", "Natural Earth") + " · 1:110m · " + outside("https://github.com/topojson/world-atlas", "world-atlas"))}
      ${row(either("Hand", "Hand"), outside("https://github.com/immersive-web/webxr-input-profiles", "WebXR Input Profiles") +
        " · generic-hand · " + either("überarbeitet und um einen Unterarm ergänzt", "refined with an added forearm") + " · " + notice("Rechte/Hand.txt", "MIT"))}
      ${row(either("Herz", "Heart"), outside("https://humanatlas.io/3d-reference-library", "Human Reference Atlas") +
        " · HuBMAP Consortium, 3D Reference Object Library · " + either("Herz und große Gefäße, vereinfacht", "heart and great vessels, simplified") + " · " + creative("BY"))}
      ${row(either("Schrift", "Type"), notice("Bilder/OFL-Fraunces.txt", "Fraunces") + " · " + notice("Bilder/OFL-IBM-Plex.txt", "IBM Plex") + " · SIL Open Font License 1.1")}
      ${row(either("Handschriften", "Handwriting"), hands.map(([file, label]) => notice("Rechte/OFL-" + file + ".txt", label)).join(" · "))}
      ${row(either("Werkzeuge", "Tools"), "Ascent · three.js · noble · Web Audio · FFmpeg · " +
        outside("https://github.com/QwenLM/Qwen3-TTS", "Qwen3-TTS") +
        " · " + notice("Rechte/MIT.txt", "bitsperity MIT"))}
    </dl>
  </section>`;
}

function credits(films, language, proof, cinema, stereo) {
  const de = language === "de";
  const either = (a, b) => de ? a : b;
  const edition = either("Die 39 Minuten", "The 39 Minutes");
  const next = either("en", "de");
  const home = (proof ? "Vorschau" : "index") + ".html#language=" + language;
  const notes = (proof ? "Leseprobe" : "Begleitbuch") + ".html?language=" + language;
  const links = items => items.map(([url, name]) => `<a href="${url}">${name}</a>`).join("");
  const seconds = films.reduce((sum, film) => sum + (film.editions[language]?.duration ?? 0), 0);
  const cut = cinema?.[language];
  const title = either("Vorführung & Abspann", "Screening & credits");
  const docs = proof ? "" : links([
    [either("Die-39-Minuten.pdf", "The-39-Minutes.pdf"), either("Begleitbuch", "Field notes") + " · PDF"],
    ["Tonprotokoll.pdf", either("Tonprotokoll", "Audio report in German") + " · PDF"],
    ["Daten/Bildprotokoll.html", either("Bildprotokoll mit Szenen", "Scene register in German")],
    ["Daten/Tonspuren.csv", either("Sprachmessungen", "Dialogue levels") + " · CSV"],
    ["Daten/Filmpruefung.csv", either("Filmprüfung", "Film checks") + " · CSV"],
  ]);
  return `<main class="${language}" lang="${language}">
  <nav>
    <a href="${home}">← &nbsp; ${either("Zur Filmreihe", "All films")}</a>
    <a href="?language=${next}" hreflang="${next}" aria-label="${either("English", "Deutsch")}">${next.toUpperCase()}</a>
  </nav>
  <header>
    <div><p class="brand"><img alt="" src="Bilder/star.webp">bitsperity &nbsp;·&nbsp; Ascent</p>
    <h1>${edition}</h1>
    <p>${title}</p>
    <p class="time">${proof ? either("Arbeitsfassung", "Working print") :
      (clock(seconds) + " &nbsp;·&nbsp; " + either("Deutsch", "English"))}</p></div>
    <img alt="" class="cover" src="Bilder/Steg.webp">
  </header>
  <section>
    <h2>${either("Im eigenen Kino", "At home")}</h2>
    <p>${either("Der Titel verrät, wie viel Wegzeit für Nora auf dem Spiel steht. Für die ganze Geschichte planst du etwa eine Stunde ein. Jeder Film erzählt auch für sich.",
    "The title tells you how much of Nora’s day is at stake. Allow about an hour for the whole story. Each film also stands on its own.")}</p>
    <dl>
      ${row(either("Abspielen", "Playback"), either("Öffne die Filmübersicht und starte die Reihe oder einen einzelnen Film. Die weiteren Folgen starten automatisch. Beim Kopieren bitte den gesamten Ordner <b>Filme</b> mitnehmen. Die MP4-Dateien lassen sich auch einzeln abspielen.",
        "Open the library and start at the beginning or pick any film. The following films play in order. To take the collection with you, copy the entire <b>Filme</b> folder. You can also play each MP4 on its own."))}
      ${cut ? row(either("Kinofassung", "Continuous cut"), links([[cut.programme, edition + " · " + clock(cut.seconds)]]) + " &nbsp; · &nbsp; " +
        links([[cut.file, either("MP4 direkt öffnen", "Open MP4")]]) + "<br>" +
        either("Am See gehen die 18 Kapitel ineinander über. Für unterwegs genügen zwei Dateien aus dem Ordner <b>Kino</b>. Nimm die MP4 und die gleichnamige HTML-Datei mit. Darin stehen Zeitmarken, Untertitel und Quellen. Im Druck passen alle Kapitel auf eine Seite. In den Kapiteln 13 und 18 sind helle Blitze zu sehen.",
          "The lake connects all 18 chapters. To take the screening with you, copy just the MP4 and the matching HTML file from <b>Kino</b>. The page includes timestamps, captions and sources. Print it for a one-page programme. Chapters 13 and 18 contain bright flashes.")) : ""}
      ${films.every(film => film.editions[language]?.portrait) ? row(either("Telefon", "Phone"), either(
        "Falls du dein Telefon aufrecht hältst, öffnet sich die eigene Hochformatfassung. Die Tonspur ist in beiden Aufnahmen identisch. Beim Drehen läuft der Film weiter. Die Bildauswahl wechselt erst beim nächsten Film.",
        "Hold your phone upright to open the portrait composition. Both formats carry the same audio. Rotate during playback and the picture keeps moving. The next film will use the new orientation.")) : ""}
      ${row(either("Sprachen", "Languages"), either("Die Taste oben wechselt im selben Erzählabschnitt zwischen Deutsch und Englisch. Im Player kannst du Untertitel einschalten. Die MP4-Dateien enthalten je eine eigene Textspur. Im jeweiligen Ordner <b>CC</b> findest du sie auch als SRT und WebVTT.",
        "The language button switches between English and German within the same passage. Enable captions in the player. Each MP4 carries a subtitle track. SRT and WebVTT copies are in the corresponding <b>CC</b> folder."))}
      ${row(either("Bild & Ton", "Picture & sound"), either("Full HD mit 25 Bildern pro Sekunde, Stereo mit 48 kHz. In den Filmen 13 und 18 sind helle Blitze zu sehen. In der Ascent-Fassung mit reduzierter Bewegung glüht der Himmel langsam auf.",
        "Full HD at 25 frames per second with 48 kHz stereo. Films 13 and 18 contain bright flashes. With reduced motion in the native Ascent version, the sky glows slowly."))}
      ${stereo ? row(either("Stereoprüfung", "Stereo check"), either(
        "Wie viel ändert die Kompression? Für links und rechts vergleichen wir den fertigen Film alle 50 Millisekunden mit der Mischung vor dem Export. Jedes Messfenster ist eine Viertelsekunde lang. Null Dezibel Unterschied bedeutet gleicher Pegel. Ein Kosinus von eins bedeutet gleicher Signalverlauf. Die Zeiten geben den Beginn des jeweiligen Fensters an.",
        "How much does compression change? Every 50 milliseconds we compare a quarter second of each channel with the original stereo mix. A difference of zero decibels means equal levels. A cosine similarity of one means identical waveform shape. Times mark the beginning of each window.") + " " +
        links([["Daten/Stereo.csv", either("Messwerte", "Measurements") + " · CSV"]])) : ""}
      ${row(either("Nachschlagen", "Look closer"), either("Die Zeitangaben im Begleitbuch öffnen die jeweilige Szene. Bei Bedarf startet „Ab hier abspielen“ den Ton und das Bild. Filme, Texte und Tabellen funktionieren offline. Externe Quellen sind mit ↗ markiert.",
        "Times in the field notes open the scene in the player. If needed, use “Play from here” to start picture and sound. The films, notes and tables work offline. Links marked ↗ lead to external sources."))}
    </dl>
    <div class="links">${links([[home, either("Filmübersicht", "Library")], [notes, either("Begleitbuch & Quellen", "Field notes & sources")]])}${docs}</div>
  </section>
  <section>
    <h2>${either("Hinter den Zahlen", "Behind the numbers")}</h2>
    <p>${either("Ein deutscher Warenkorb, eine amerikanische Geldmenge und ein Bitcoin-Handelsplatz beantworten jeweils eine andere Frage. Zum Nachrechnen stehen alle drei Zeitreihen getrennt bereit.",
      "A German basket of goods, a US measure of money and a single Bitcoin exchange answer different questions. The three series are available separately for your own calculations.")}</p>
    <div class="links">${links([
      ["Daten/Rechenwege.xlsx", either("Rechenwege", "Worked examples in German") + " · XLSX"],
      ["Daten/VPI.csv", either("Verbraucherpreise", "Consumer prices") + " · CSV"],
      ["Daten/M2.csv", "M2 · CSV"],
      ["Daten/Schwankungen.csv", "BTC/USD · " + either("Jahreswerte", "Annual volatility") + " · CSV"],
      ["Daten/Tagesbewegungen.csv", "BTC/USD · " + either("Tagesrenditen", "Daily log returns") + " · CSV"],
    ])}</div>
  </section>
  ${filmmakers(language)}
  <footer><a href="${home}">← &nbsp; ${edition}</a><img src="Bilder/star.webp" alt=""></footer>
  </main>`;
}

// Both programme sheets embed these files. Install them before binding
// the compact editions, including the very first build of the library.
export async function makeNotices(folder) {
  const licences = folder + "/Rechte";
  await mkdir(licences, { recursive: true });
  await copyFile("LICENSE", licences + "/MIT.txt");
  await copyFile("src/moonstone/public/hand-license.txt", licences + "/Hand.txt");
  for (const [file] of hands) {
    const name = "OFL-" + file + ".txt";
    await copyFile("src/say/public/hands/" + name, licences + "/" + name);
  }
}

export async function makeCredits(folder, films, proof, cinema) {
  const data = folder + "/Daten";
  await mkdir(data, { recursive: true });
  for (const [name, values, start, heading] of [
    ["VPI", prices, 2002, "Deutschland Verbraucherpreisindex Jahresdurchschnitt (2020 = 100) GENESIS 61111-0001"],
    ["M2", m2, 2019, "USA H.6 M2NS Dezember Monatsdurchschnitt (Milliarden USD) nicht saisonbereinigt"],
  ]) {
    const lines = values.map((value, i) => [start + i, value.toFixed(1)].join(","));
    await writeFile(data + "/" + name + ".csv", ["Jahr," + heading, ...lines, ""].join("\n"));
  }
  const stereo = !proof && existsSync(data + "/Stereo.csv");
  const css = await readFile("tools/series/credits.css", "utf8");
  const sheet = `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Die 39 Minuten · Vorführung &amp; Abspann</title>
  <link rel="icon" href="Bilder/star.webp">
  <script>
    if (new URLSearchParams(location.search).get("language") === "en") {
      document.documentElement.lang = "en";
      document.title = "The 39 Minutes · Screening & credits";
    }
  </script>
  <style>${css}</style>
</head>
<body>${credits(films, "de", proof, cinema, stereo)}${credits(films, "en", proof, cinema, stereo)}</body></html>`;
  await writeFile(folder + (proof ? "/Abspann-Probe.html" : "/Abspann.html"), sheet);
  if (cinema) {
    // A copy on a removable drive may open in a file manager. Give the
    // viewer the two paths that work without knowing what an index is.
    const start = `bitsperity  ·  Ascent
Die 39 Minuten   /   The 39 Minutes

DEUTSCH

Öffne index.html im Browser und wähle „Reihe starten“ oder einen Film.
Die 18 Filme laufen der Reihe nach. Untertitel findest du im Videoplayer.
In den Filmen 13 und 18 sind helle Blitze zu sehen.

Kinofassung mit 18 Kapiteln  ·  ${clock(cinema.de.seconds)}
    ${cinema.de.programme}
    ${cinema.de.file}
Für eine Vorführung unterwegs genügen diese beiden Dateien im selben
Ordner. Öffne die HTML-Datei für Kapitel und Quellen oder die MP4 direkt.
In Kino/Programm-DE.pdf stehen alle 18 Fragen und Anfangszeiten.

ENGLISH

Open index.html in your browser and choose EN. Start the series or pick
a film. The films play in order. Turn on captions in the video player.
Films 13 and 18 contain bright flashes.

Continuous cut with 18 chapters  ·  ${clock(cinema.en.seconds)}
    ${cinema.en.programme}
    ${cinema.en.file}
For a screening, take just these two files and keep them together.
Open the HTML file for chapters and sources, or play the MP4 directly.
Kino/Programme-EN.pdf lists all 18 questions and start times.

Begleitbuch.html       Szenen und Quellen  /  Scenes and sources
Abspann.html           Mitwirkende und Daten  /  Credits and data
`;
    await writeFile(folder + "/START.txt", start);
  }
}
