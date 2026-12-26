// Use the same figures as the diagrams. When a number takes several
// spoken words, keep the first word mark for its printed counterpart.
const numbers = new Map(Object.entries({
  neunzehnhundertneunundzwanzig: "1929", neunzehnhundertdreiunddreißig: "1933",
  zweitausenddrei: "2003", zweitausendneun: "2009", zweitausenddreizehn: "2013",
  zweitausendneunzehn: "2019", zweitausendvierundzwanzig: "2024",
  zweitausendfünfundzwanzig: "2025", zweitausendeinhundertvierzig: "2140",
  fünfzehn: "15", sechzehn: "16", achtzehn: "18", neunzehn: "19",
  zwanzig: "20", einundzwanzig: "21", vierundzwanzig: "24", fünfundzwanzig: "25",
  dreißig: "30", fünfunddreißig: "35", sechsunddreißig: "36", neununddreißig: "39",
  vierzig: "40", fünfundvierzig: "45", fünfzig: "50", sechzig: "60", vierundsechzig: "64",
  fünfundsiebzig: "75", achtundsiebzig: "78", fünfundneunzig: "95", hundert: "100",
  hundertzehn: "110", hundertfünfundzwanzig: "125", hundertfünfzig: "150",
  zweihundert: "200", tausend: "1.000", dreitausend: "3.000", sechstausendachthundert: "6.800",
  zehntausend: "10.000", vierundachtzigtausend: "84.000", zweihundertzehntausend: "210.000",
}));

const phrases = {
  de: { "m zwei": "M2", "fünfzehn euro zwanzig": "15,20 Euro" },
  en: {
    "m two": "M2", "fifteen euros twenty": "15.20 euros", "the fourth of october": "4 October",
    "nineteen twenty-nine": "1929", "nineteen thirty-three": "1933",
    "two thousand and three": "2003", "two thousand and nine": "2009",
    "twenty thirteen": "2013", "twenty nineteen": "2019",
    "twenty twenty-four": "2024", "twenty twenty-five": "2025", "twenty-one forty": "2140",
    "a hundred": "100", "a hundred and ten": "110", "a hundred and twenty-five": "125",
    "a hundred and fifty": "150", "two hundred": "200", "a thousand": "1,000",
    "three thousand": "3,000", "six thousand eight hundred": "6,800", "ten thousand": "10,000",
    "eighty-four thousand": "84,000", "two hundred and ten thousand": "210,000",
    fifteen: "15", sixteen: "16", eighteen: "18", nineteen: "19", twenty: "20", "twenty-one": "21",
    "twenty-four": "24", "twenty-five": "25", "thirty-five": "35", "thirty-six": "36",
    "thirty-nine": "39", forty: "40", "forty-five": "45", fifty: "50", sixty: "60", "sixty-four": "64",
    "seventy-five": "75", "seventy-eight": "78", "ninety-five": "95",
  },
};

export function typeset(line, language, marks = []) {
  const tokens = line.match(/\S+/gu);
  const words = [], timing = [];
  const plain = tokens.map(t => t.toLowerCase().replace(/[^\p{L}-]+$/u, ""));
  for (let i = 0; i < tokens.length;) {
    let count = 1, word = tokens[i];
    for (let span = Math.min(5, tokens.length - i); span > 0; span--) {
      // Do not turn two numbers on opposite sides of a stop into a date.
      if (span > 1 && tokens.slice(i, i + span - 1).some(t => /[,.?!]$/.test(t))) continue;
      const name = plain.slice(i, i + span).join(" ");
      const phrase = phrases[language];
      const replacement = Object.hasOwn(phrase, name) ? phrase[name] : language === "de" ? numbers.get(name) : null;
      if (!replacement) continue;
      count = span;
      const last = i + count - 1;
      const punctuation = tokens[last].slice(plain[last].length);
      word = replacement + (replacement === "4 October" && punctuation === "," ? "" : punctuation);
      break;
    }
    words.push(word);
    for (let j = 0; j < word.split(" ").length; j++) timing.push(marks[i + j]);
    i += count;
  }
  return { text: words.join(" "), timing };
}
export const written = (line, language) => typeset(line, language).text;
