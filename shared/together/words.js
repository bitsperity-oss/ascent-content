// The spoken line, the sound switch, the languages and the last page.
// const words = createWords(film, sound, { en: { title, hello: "..." }, de: { ... } }); words.say("hello");
import { closing } from "./star.js";
import { captions } from "./timing.js";
import { written } from "./figures.js";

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
  let spokenFor = 0;
  let visibleFor = 0, elapsed = 0, lengths;
  let parts = [];
  let shown = 0;
  const changes = [];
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

  function advance(time) {
    elapsed = time;
    while (parts[shown + 1]?.at <= time) {
      line.children[shown].hidden = true;
      line.children[++shown].hidden = false;
    }
  }
  function print(key, fill) {
    const text = typeof lines[key] === "function" ? lines[key](fill) : lines[key];
    line.dataset.key = key;
    line.toggleAttribute("data-voiced", Boolean(spokenFor));
    parts = spokenFor ? captions(text, language, key, spokenFor, visibleFor, lengths?.[language]?.[key]) : [];
    shown = 0;
    if (parts.length > 1) {
      line.replaceChildren(...parts.map((part, i) => element("span", "", { textContent: part.text, hidden: i > 0 })));
    } else line.textContent = parts[0]?.text ?? text;
    return text;
  }
  function speak(languages) {
    const previous = language;
    const [wanted] = languages.map((name) => name.slice(0, 2).toLowerCase()).filter((name) => spoken[name]);
    language = wanted ?? "en";
    lines = { ...OWN[language], ...spoken[language] };
    document.documentElement.lang = language;
    document.title = lines.title ?? "";
    if (current) {
      print(current, words.fill);
      advance(elapsed);
    }
    label();
    onLanguage(language, lines);
    if (language !== previous) for (const change of changes) change(language);
  }

  const words = {
    onChange: (listener) => changes.push(listener),
    fill: {},
    get language() {
      return language;
    },
    /** A line for something the work draws or names itself. */
    of: (key) => lines[key],
    printed: (key) => written(lines[key], language),
    /** Says one line and takes it away after so many seconds, by its length when none are given. at: "low", "high" or "middle". */
    async say(key, { seconds, at = "low", fill = {}, spokenFor: voice = 0, times } = {}) {
      const mine = ++turn;
      if (!voice && line.classList.contains("shown")) {
        line.classList.remove("shown");
        await film.wait(0.7);
        if (mine !== turn) return;
      }
      if (!(key in lines)) throw new Error(`No line is called ${key}`);
      current = key;
      words.fill = fill;
      spokenFor = voice;
      lengths = times;
      // Borrow up to a third of a second from the existing gap for a
      // fast line. The final quarter second is the fade, and the next
      // scene still starts on the same frame.
      visibleFor = Math.min(voice + .75, (seconds ?? voice) + .34);
      elapsed = 0;
      const text = print(key, fill);
      line.dataset.at = at;
      line.classList.add("shown");
      const long = seconds ?? Math.max(3.2, 1.6 + text.length * 0.062);
      if (long === Infinity) return;
      await film.during(long, (_, time) => {
        if (mine === turn) advance(time);
      });
      if (mine !== turn) return;
      if (visibleFor <= long) {
        line.classList.remove("shown");
        await film.wait(0.6);
      } else {
        await film.during(0.6, (_, time) => {
          if (mine !== turn) return;
          if (time + long < visibleFor) advance(time + long);
          else line.classList.remove("shown");
        });
      }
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
      function translate() {
        truth.textContent = head.textContent = lines.truth;
        once.textContent = lines.again;
        close.textContent = lines.back;
        page.replaceChildren(head, ...lines.truth_.map((text) => Object.assign(document.createElement("p"), { textContent: text })), close);
        page.setAttribute("aria-label", lines.truth);
      }
      translate();
      words.onChange(translate);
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
