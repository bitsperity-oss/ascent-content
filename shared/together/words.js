// The spoken line, the sound switch, the languages and the last page.
// const words = createWords(film, sound, { en: { title, hello: "..." }, de: { ... } }); words.say("hello");
import { closing } from "./star.js";

const OWN = {
  en: { soundOn: "Turn the sound on", soundOff: "Turn the sound off", tap: "Tap for sound", truth: "What was real", again: "Once more", back: "Close" },
  de: { soundOn: "Ton anschalten", soundOff: "Ton ausschalten", tap: "Tippen für Ton", truth: "Was echt war", again: "Noch einmal", back: "Schließen" },
};
const element = (tag, id, set = {}) => Object.assign(document.createElement(tag), { id, ...set });

/**
 * `spoken` holds the lines per language. `title` names the page, `truth` is a list of sentences for the last page.
 * `onLanguage(language, lines)` is called at once and at every change, for text that a work draws itself.
 */
export function createWords(film, sound, spoken, onLanguage = () => {}) {
  const line = element("p", "together-line");
  line.setAttribute("aria-live", "polite");
  const speaker = element("button", "together-sound", { type: "button", innerHTML: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>` });
  document.body.append(line, speaker);

  let language = "en";
  let lines = { ...OWN.en, ...spoken.en };
  let current;
  let turn = 0;
  let isLoud = true;

  const label = () => {
    speaker.setAttribute("aria-label", isLoud ? lines.soundOff : lines.soundOn);
    speaker.setAttribute("aria-pressed", String(isLoud));
  };
  // Where the browser waits for a touch before it lets anything sound, say so, until there is sound.
  const silent = setInterval(() => {
    const waits = !sound.isAwake && isLoud && !document.hidden;
    if (waits) speaker.dataset.tap = lines.tap;
    else delete speaker.dataset.tap;
    if (sound.isAwake) clearInterval(silent);
  }, 1500);
  speaker.onclick = () => {
    // The touch itself has just woken it.
    if (speaker.dataset.tap) return void delete speaker.dataset.tap;
    sound.wake();
    isLoud = sound.toggle();
    label();
  };

  function speak(languages) {
    const [wanted] = languages.map((name) => name.slice(0, 2).toLowerCase()).filter((name) => spoken[name]);
    language = wanted ?? "en";
    lines = { ...OWN[language], ...spoken[language] };
    document.documentElement.lang = language;
    document.title = lines.title ?? "";
    if (current) line.textContent = typeof lines[current] === "function" ? lines[current](words.fill) : lines[current];
    label();
    onLanguage(language, lines);
  }

  const words = {
    fill: {},
    get language() {
      return language;
    },
    /** A line for something the work draws or names itself. */
    of: (key) => lines[key],
    /** Says one line and takes it away after so many seconds, by its length when none are given. at: "low", "high" or "middle". */
    async say(key, { seconds, at = "low", fill = {} } = {}) {
      const mine = ++turn;
      if (line.classList.contains("shown")) {
        line.classList.remove("shown");
        await film.wait(0.7);
        if (mine !== turn) return;
      }
      if (!(key in lines)) throw new Error(`No line is called ${key}`);
      current = key;
      words.fill = fill;
      const text = typeof lines[key] === "function" ? lines[key](fill) : lines[key];
      line.dataset.at = at;
      line.textContent = text;
      line.classList.add("shown");
      const long = seconds ?? Math.max(3.2, 1.6 + text.length * 0.062);
      if (long === Infinity) return;
      await film.wait(long);
      if (mine !== turn) return;
      line.classList.remove("shown");
      await film.wait(0.6);
    },
    hush() {
      turn++;
      line.classList.remove("shown");
    },
    /**
     * The end of every work: the star comes home, the last page is offered, and Ascent hears that it is over.
     * `from` is where the light comes out of the picture. `again` starts the work anew; without it the page loads again.
     */
    async end({ from, again = () => location.reload() } = {}) {
      words.hush();
      sound.rest?.();
      await closing(film, { from });
      const box = element("div", "together-end");
      const truth = element("button", "together-ask", { type: "button", textContent: lines.truth });
      const once = element("button", "together-again", { type: "button", textContent: lines.again, hidden: true });
      const page = element("dialog", "together-truth");
      const close = element("button", "together-back", { type: "button", textContent: lines.back });
      const head = Object.assign(document.createElement("h2"), { textContent: lines.truth, tabIndex: -1 });
      page.append(head, ...lines.truth_.map((text) => Object.assign(document.createElement("p"), { textContent: text })), close);
      page.setAttribute("aria-label", lines.truth);
      box.append(truth, once);
      document.body.append(box, page);
      requestAnimationFrame(() => box.classList.add("shown"));
      let isRead = true;
      truth.onclick = () => {
        isRead = false;
        page.showModal();
        // A dialog gives the focus to its first button, and that one is at the very bottom. `autofocus` is refused in the locked window.
        head.focus({ preventScroll: true });
        page.scrollTop = 0;
      };
      close.onclick = () => page.close();
      page.oncancel = (event) => event.stopPropagation();
      page.addEventListener("keydown", (event) => event.key === "Escape" && (event.preventDefault(), page.close()));
      page.onclose = () => (isRead = true);
      once.onclick = again;
      await film.wait(6.5);
      await film.until(() => isRead);
      words.isOver = true;
      globalThis.ascent?.finished().catch((error) => console.warn(error.message));
      once.hidden = false;
    },
  };
  for (const one of Object.values(spoken)) one.truth_ ??= one.truth, delete one.truth;
  if (globalThis.ascent) ascent.onLanguages(speak);
  else speak(navigator.languages);
  return words;
}
