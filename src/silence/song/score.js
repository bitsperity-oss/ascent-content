// The song. Twelve eighths to a bar, a hundred slow beats a minute, D major. One eighth is the smallest step, and every touch of the hand falls on one.
//
// Its bones are the theme of the series, one note a bar: D A B F# / G A E D. The harmony under it goes
//   D    F#m7   Gmaj7   Bm7  |  Em7   D/F#   A7 (4-3)   D
// Four parts were written against the tune and against each other: no parallel fifths, octaves only where a part means to double the tune.

export const EIGHTH = 0.2;
export const BAR = 12;
export const BARS = 8;
/** Seconds of one time round. */
export const ROUND = BARS * BAR * EIGHTH;

/** Notes as text: "62.6la 64.2" is a D of six eighths on "la", then an E of two. "-.4" is a rest. A ' makes a note stronger, a , softer. */
function read(text, vowel = "o") {
  const notes = [];
  let at = 0;
  for (const word of text.replaceAll("|", " ").trim().split(/\s+/)) {
    const [, note, long, syllable, force] = /^(-|\d+)\.(\d+)([a-zø]*)([',]?)$/.exec(word) ?? [];
    if (!note) throw new Error(`Not a note: ${word}`);
    if (note !== "-") notes.push([at, Number(long), Number(note), syllable || vowel, force === "'" ? 1 : force === "," ? 0.55 : 0.8]);
    at += Number(long);
  }
  return { notes, long: at };
}

/** Sixteen bars for Amara: the bones first, and the second time she lets go of them. */
export const TUNE = read(`
  62.6o  64.2la 66.4a, | 69.7le' 71.1o 69.1a 66.3o, | 71.6la' 69.3le 66.3e, | 66.8o -.4 |
  67.5ye 69.1e 71.3la 67.3a | 69.7lo' 66.2o 62.3la, | 64.6le 67.2e 64.4a | 62.8o -.4 |
  62.2ya 66.1a 69.6o' 66.3la | 69.3le 73.6e' 71.2o 69.1a | 71.2la 74.6o' 71.2lo 69.2o, | 66.8la -.4 |
  67.2ye 71.2e 74.5a' 71.3la | 69.6lo' 66.3o 62.3la, | 64.3le 67.2e 66.1a 64.6o | 62.8lo -.4 `);

/** What the child has kept of it. */
export const HUM = read(`
  62.5lu 64.2u 66.5u | 69.8lu 66.4u, | 71.6lu 69.6u | 66.9lu -.3 | 67.6lu 71.5u -.1 | 69.8lu 66.4u, | 64.6lu 67.2u 64.4u | 62.9lu -.3`);

/** The same in the throat of a grown man who has his hands full. */
const HUMMED = { ...HUM, notes: HUM.notes.map(([t, long, note, , loud]) => [t, long, note - 12, long > 4 ? "mu" : "m", loud]) };

const four = {
  bass: [50, 54, 55, 47, 52, 54, 45, 50],
  tenor: [57, 57, 62, 62, 59, 62, 62, 57],
  alto: [66, 64, 66, 66, 67, 69, 67, 66],
  soprano: [74, 73, 71, 69, 74, 74, 76, 74],
  descant: [78, 76, 74, 74, 79, 78, 76, 78],
};
export const PARTS = four;
/** Held through the bar. The tenor hangs on to his D over the A and lets go of it late. */
const held = (part, syllable) => read(four[part].map((note, i) => (part === "tenor" && i === 6 ? `62.6${syllable} 61.5${syllable.at(-1)}` : `${note}.11${syllable}`)).join(" -.1 ") + " -.1");
/** Twice a bar, the second time leaning on it. */
const rocked = (part, one, two) =>
  read(four[part].map((note, i) => (part === "tenor" && i === 6 ? `62.5${one} -.1 61.5${two}'` : `${note}.5${one} -.1 ${note}.5${two}'`)).join(" -.1 ") + " -.1");
/** The answer of the others, at the end of every second bar, when the tune takes a breath. */
const answers = {
  tenor: ["57.1la 57.1la 61.4le'", "62.1la 62.1la 62.4le'", "62.1la 62.1la 62.4le'", "57.1la 62.1la 62.4lo'"],
  alto: ["64.1la 64.1la 69.4le'", "66.1la 66.1la 69.4le'", "69.1la 69.1la 69.4le'", "66.1la 69.1la 69.4lo'"],
  soprano: ["73.1la 73.1la 76.4le'", "69.1la 71.1la 74.4le'", "74.1la 74.1la 78.4le'", "74.1la 76.1la 78.4lo'"],
};
const answered = (part) => read(answers[part].map((text) => `-.12 -.6 ${text}`).join(" "));
const walk = read(`
  50.4dom' 50.1du, 57.4dom 52.2du, -.1 | 54.4dom' 54.1du, 54.4dom 54.2du, -.1 | 55.4dom' 55.1du, 50.4dom 50.2du, -.1 | 47.4dom' 47.1du, 54.4dom 50.2du, -.1 |
  52.4dom' 52.1du, 47.4dom 52.2du, -.1 | 54.4dom' 54.1du, 57.4dom 52.2du, -.1 | 45.4dom' 45.1du, 52.4dom 49.2du, -.1 | 50.4dom' 50.1du, 57.4dom 57.2du, -.1`);
/** Two who share one running line: each sings the holes of the other. */
const [skip, hop] = [[74, 73, 74, 74, 74, 74, 76, 74], [69, 69, 71, 69, 71, 69, 69, 69]].map((notes, i) =>
  read(notes.map((note) => (i ? `-.2 ${note}.1da ${"-.2 " + note + ".1da, "}-.2 ${note}.1da' -.2 ${note}.1da,` : `-.1 ${note}.1du' ${"-.2 " + note + ".1du, "}-.2 ${note}.1du -.2 ${note}.1du, -.1`)).join(" ")));

const woman = (more) => ({ size: 1.15, soft: 0.5, shake: 5.6, depth: 0.26, breath: 0.05, slide: 0.5, bright: 0.45, inhale: 0.35, ...more });
const man = (more) => ({ size: 1.0, soft: 0.4, shake: 5.0, depth: 0.22, breath: 0.035, slide: 0.45, bright: 0.45, top: 4600, inhale: 0.35, ...more });

/** Every window is one of these. `kind` says when the film lets it in, `loud` how it stands in the choir. */
export const VOICES = [
  { name: "tune", of: TUNE, rate: 32000, kbits: 64, loud: 1, who: { size: 1.14, soft: 0.32, shake: 5.5, depth: 0.42, breath: 0.045, slide: 1.3, bright: 0.75, top: 8800, seed: 3, inhale: 1 } },
  { name: "bass walk", of: walk, loud: 0.95, who: man({ size: 0.95, soft: 0.2, bright: 0.6, seed: 11, depth: 0.05, attack: 0.035, release: 0.09, inhale: 0 }) },
  { name: "alto oo", of: held("alto", "u"), loud: 0.55, who: woman({ seed: 21, late: 0.012, off: 0.03 }) },
  { name: "tenor oo", of: held("tenor", "u"), loud: 0.6, who: man({ size: 1.04, seed: 31, off: -0.03 }) },
  { name: "soprano oo", of: held("soprano", "u"), loud: 0.42, who: woman({ size: 1.2, seed: 41, late: 0.008 }) },
  { name: "bass oh", of: held("bass", "o"), loud: 0.7, who: man({ size: 0.92, seed: 12, late: 0.015, off: 0.02, bright: 0.7 }) },
  { name: "hop", of: hop, loud: 0.42, who: woman({ size: 1.18, seed: 52, depth: 0, attack: 0.03, release: 0.07, slide: 0.15, bright: 0.6, inhale: 0 }) },
  { name: "tenor la", of: rocked("tenor", "la", "o"), loud: 0.55, who: man({ size: 1.02, seed: 32, bright: 0.55, late: 0.01, off: 0.035 }) },
  { name: "alto la", of: rocked("alto", "la", "e"), loud: 0.5, who: woman({ size: 1.12, seed: 22, bright: 0.5, off: -0.03 }) },
  { name: "alto answer", of: answered("alto"), loud: 0.72, who: woman({ size: 1.13, seed: 23, bright: 0.75, soft: 0.3 }) },
  { name: "tenor answer", of: answered("tenor"), loud: 0.7, who: man({ size: 1.03, seed: 33, bright: 0.75, soft: 0.25 }) },
  { name: "soprano answer", of: answered("soprano"), loud: 0.62, who: woman({ size: 1.18, seed: 43, bright: 0.7, soft: 0.3, late: 0.006 }) },
  { name: "skip", of: skip, loud: 0.38, who: woman({ size: 1.22, seed: 51, depth: 0, attack: 0.03, release: 0.07, slide: 0.15, bright: 0.6, inhale: 0 }) },
  { name: "soprano ah", of: rocked("soprano", "la", "a"), loud: 0.4, who: woman({ size: 1.16, seed: 42, late: 0.014, off: 0.04 }) },
  { name: "descant", of: held("descant", "a"), loud: 0.34, who: woman({ size: 1.2, seed: 61, depth: 0.34, bright: 0.5 }) },
  { name: "descant two", of: held("descant", "o"), loud: 0.3, who: woman({ size: 1.17, seed: 62, depth: 0.3, off: -0.05, late: 0.02 }) },
  { name: "child", of: HUM, loud: 0.62, who: { size: 1.34, soft: 0.75, shake: 5.9, depth: 0.1, breath: 0.1, slide: 0.7, bright: 0.35, top: 6200, seed: 77, inhale: 0.8, off: -0.04 } },
  { name: "neighbour", of: HUMMED, loud: 0.8, who: man({ size: 1.05, soft: 0.55, seed: 88, depth: 0.12, bright: 0.4, slide: 0.8, breath: 0.07, inhale: 1 }) },
];

/** How the pressed files are made: a click at MARK, the sound from LEAD on, and what goes round has WRAP more on both ends. All in seconds. */
export const [MARK, LEAD, WRAP] = [0.05, 0.4, 0.2];
/** Everybody breathes in before the great moment. */
export const BREATH = 0.8;
export const fileOf = (name) => `${name.replaceAll(" ", "-")}.mp3`;

/** The great moment: the bare theme, one note for every half bar, with everybody. */
export const THEME_LONG = 6;
export const TUTTI = {
  soprano: [74, 81, 83, 78, 79, 81, 76, 74],
  alto: [66, 74, 74, 74, 74, 74, [74, 73], 69],
  tenor: [57, 62, 66, 69, 67, 62, 67, 66],
  bass: [50, 54, 55, 59, 52, 54, 57, 50],
  deep: [38, 42, 43, 47, 40, 42, 45, 38],
  amara: [62, 69, 71, 66, 67, 69, 64, 62],
};
/** The last note stays for three half bars. */
export const TUTTI_SECONDS = (7 * THEME_LONG + 3 * THEME_LONG) * EIGHTH;
const all = (part, words) =>
  read(TUTTI[part].map((note, i) => {
    const long = i === 7 ? 17 : i === 3 ? 5 : 6;
    const rest = i === 7 || i === 3 ? " -.1" : "";
    if (Array.isArray(note)) return `${note[0]}.3${words[i]}' ${note[1]}.3${words[i].at(-1)}'`;
    return `${note}.${long}${words[i]}'${rest}`;
  }).join(" "));
const WORDS = ["a", "la", "la", "lo", "ya", "la", "le", "la"];
/** `count` people on one part, from one side of the valley to the other. */
const many = (of, count, make, { loud, wide = 0.9, seed }) =>
  Array.from({ length: count }, (_, i) => ({
    of, loud, pan: count > 1 ? ((i / (count - 1)) * 2 - 1) * wide * (seed % 2 ? 1 : -1) : 0,
    who: make({ seed: seed * 31 + i * 17, late: 0.006 * ((i * 3) % 5), off: (((i * 7) % 5) - 2) * 0.03, soft: 0.12, depth: 0.34, breath: 0.03, release: 0.4, inhale: 5 }, i),
  }));
export const CROWD = [
  ...many(all("soprano", WORDS), 6, (m, i) => ({ ...woman(m), size: 1.14 + i * 0.02, bright: 0.62, top: 7500 }), { loud: 0.52, seed: 3 }),
  ...many(all("alto", WORDS), 5, (m, i) => ({ ...woman(m), size: 1.09 + i * 0.02, bright: 0.7, top: 7000 }), { loud: 0.5, seed: 4 }),
  ...many(all("tenor", WORDS), 5, (m, i) => ({ ...man(m), size: 1.0 + i * 0.02, bright: 0.75, top: 6500 }), { loud: 0.52, seed: 5 }),
  ...many(all("bass", WORDS), 5, (m, i) => ({ ...man(m), size: 0.92 + i * 0.02, bright: 0.7, top: 5600 }), { loud: 0.62, wide: 0.6, seed: 6 }),
  ...many(all("deep", WORDS), 3, (m, i) => ({ ...man(m), size: 0.86 + i * 0.02, bright: 0.6, top: 4200 }), { loud: 0.62, wide: 0.25, seed: 7 }),
  ...many(all("amara", WORDS), 1, (m) => ({ ...woman(m), size: 1.14, bright: 0.85, top: 9000, depth: 0.42 }), { loud: 1, seed: 8 }),
];
/** The whole valley around those who stand in the windows, for the round after it. */
export const VALLEY = [
  ...many(rocked("soprano", "la", "a"), 4, (m, i) => ({ ...woman(m), size: 1.15 + i * 0.02, bright: 0.55, inhale: 0 }), { loud: 0.5, seed: 13 }),
  ...many(rocked("alto", "la", "a"), 4, (m, i) => ({ ...woman(m), size: 1.09 + i * 0.02, bright: 0.6, inhale: 0 }), { loud: 0.5, seed: 14 }),
  ...many(rocked("tenor", "la", "o"), 4, (m, i) => ({ ...man(m), size: 1.0 + i * 0.02, bright: 0.65, inhale: 0 }), { loud: 0.52, seed: 15 }),
  ...many(held("bass", "o"), 3, (m, i) => ({ ...man(m), size: 0.9 + i * 0.03, bright: 0.65, inhale: 0 }), { loud: 0.66, wide: 0.5, seed: 16 }),
  ...many(held("descant", "a"), 2, (m, i) => ({ ...woman(m), size: 1.18 + i * 0.03, bright: 0.5, inhale: 0 }), { loud: 0.4, wide: 0.7, seed: 17 }),
];
