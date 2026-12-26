// The film waits while people read or listen again. The only other sound source
// here is a single line from this work, independent of the suspended score.
const labels = {
  de: {
    read: "Zum Film", pause: "Pausieren", resume: "Weiter", close: "Zurück zum Film",
    notes: "Zum Film", transcript: "Wort für Wort", listen: "Noch einmal hören", stop: "Anhalten",
    detail: "Genauer betrachtet", tryIt: "Zum Weiterdenken", sources: "Quellen",
    unavailable: "Der Ton ist gerade nicht verfügbar.", muted: "Der Film ist stummgeschaltet.",
    cc: "Untertitel", more: "Hinter den Bildern",
  },
  en: {
    read: "About the film", pause: "Pause", resume: "Resume", close: "Back to the film",
    notes: "About the film", transcript: "Transcript", listen: "Listen again", stop: "Stop",
    detail: "A closer look", tryIt: "Something to consider", sources: "Sources",
    unavailable: "Audio is unavailable right now.", muted: "Sound is turned off.",
    cc: "Subtitles", more: "Behind the pictures",
  },
};
const paths = {
  pause: "M9 5v14m6-14v14",
  play: "M7 4.5 19 12 7 19.5z",
  read: "M12 7C9 5 5 5 2 5v13c3 0 7 0 10 2 3-2 7-2 10-2V5c-3 0-7 0-10 2v13",
  back: "M5 5l14 14M5 19 19 5",
  stop: "M6 6h12v12H6z",
  cc: "M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M6 11h3m4 0h5M6 15h6m4 0h2",
};
function node(tag, text, className = "") {
  const element = document.createElement(tag);
  element.className = className;
  if (text) element.textContent = text;
  return element;
}
function button(name, action) {
  const control = node("button");
  control.type = "button";
  control.id = "together-" + name;
  control.onclick = action;
  return control;
}
function icon(control, kind, label) {
  control.title = label;
  control.setAttribute("aria-label", label);
  control.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[kind]}"/></svg>`;
}

export function createReader(film, sound, words, times, buffer) {
  const note = typeof __FIELD_NOTE__ === "undefined" ? null : __FIELD_NOTE__;
  const reader = {};
  if (!note) return reader;
  const tools = node("div");
  tools.id = "together-tools";
  const page = node("dialog");
  page.id = "together-reader";
  const pause = button("pause", () => {
    manual = !manual;
    sync();
  });
  const cc = button("captions", () => {
    const hidden = document.documentElement.toggleAttribute("data-no-captions");
    cc.setAttribute("aria-pressed", String(!hidden));
  });
  cc.setAttribute("aria-pressed", "true");
  const read = button("read", () => {
    view = "notes";
    page.showModal();
    sync();
    render();
    close.focus({ preventScroll: true });
  });
  const close = button("return", () => page.close());
  const notes = button("notes", () => show("notes"));
  const transcript = button("transcript", () => show("transcript"));
  const tabs = node("div", "", "reader-tabs");
  const content = node("article");
  const bar = node("header");
  const cover = node("div", "", "reader-cover");
  const title = node("h2");
  const filmTitle = node("p");
  const error = node("span");
  error.setAttribute("role", "status");
  const art = new Image();
  art.alt = "";
  art.loading = "lazy";
  art.src = "preview.webp";
  cover.append(art, filmTitle, title);
  tabs.append(notes, transcript);
  bar.append(tabs, close);
  const sheet = node("section");
  sheet.append(bar, error, content);
  page.append(cover, sheet);
  tools.append(cc, read, pause);
  document.body.append(tools, page);

  let manual = false;
  let view, playing, active, text;
  function sync() {
    text = labels[words.language];
    const held = manual || page.open;
    if (film.paused !== held) {
      film.paused = held;
      document.documentElement.toggleAttribute("data-paused", held);
      sound.hold(held);
    }
    icon(pause, manual ? "play" : "pause", manual ? text.resume : text.pause);
    icon(cc, "cc", text.cc);
    icon(read, "read", text.read);
    icon(close, "back", text.close);
    if (page.open) page.setAttribute("aria-label", words.of("title"));
    notes.textContent = text.notes;
    transcript.textContent = text.transcript;
  }
  function stop() {
    if (!playing) return;
    playing.source?.stop();
    playing = undefined;
    active.setAttribute("aria-pressed", "false");
    icon(active.firstElementChild, "play", text.listen);
  }
  async function listen(one, key) {
    const same = playing && active === one;
    stop();
    if (same) return;
    error.textContent = sound.muted ? text.muted : "";
    if (sound.muted) return;
    active = one;
    const { context, voice } = sound.review();
    const requested = playing = {};
    one.setAttribute("aria-pressed", "true");
    icon(one.firstElementChild, "stop", text.stop);
    try {
      const take = await buffer(words.language, key);
      if (playing !== requested) return;
      if (!take) throw new Error("Missing speech");
      const source = requested.source = new AudioBufferSourceNode(context, { buffer: take });
      source.connect(voice);
      source.onended = () => playing === requested && stop();
      source.start();
    } catch {
      if (playing !== requested) return;
      stop();
      error.textContent = text.unavailable;
    }
  }
  function show(which) {
    if (view === which) return;
    view = which;
    render();
  }
  function render() {
    stop();
    error.textContent = "";
    const { question, simple, detail, tryIt } = note[words.language];
    filmTitle.textContent = words.of("title");
    title.textContent = question;
    const reading = view === "notes";
    notes.setAttribute("aria-pressed", String(reading));
    transcript.setAttribute("aria-pressed", String(!reading));
    content.replaceChildren();
    sheet.scrollTop = page.scrollTop = 0;
    if (reading) {
      content.append(node("p", simple, "reader-intro"));
      content.append(node("h3", text.detail), node("p", detail));
      for (const [heading, paragraph] of note[words.language].evidence ?? []) {
        content.append(node("h3", heading), node("p", paragraph));
      }
      content.append(node("h3", text.tryIt), node("p", tryIt));
      const links = node("div", "", "reader-links");
      for (const [label, url] of note.sources) {
        const link = node("a", label + " ↗");
        link.href = url;
        link.rel = "noopener noreferrer";
        links.append(link);
      }
      content.append(node("h3", text.sources), links);
      return;
    }
    for (const key of Object.keys(times[words.language])) {
      const one = node("button");
      one.type = "button";
      one.dataset.line = key;
      if (key === reader.current) one.setAttribute("aria-current", "true");
      one.setAttribute("aria-pressed", "false");
      const action = node("span");
      icon(action, "play", text.listen);
      one.append(action, node("span", words.printed(key)));
      one.onclick = () => listen(one, key);
      content.append(one);
    }
    content.querySelector("[aria-current]")?.scrollIntoView({ block: "center" });
  }
  page.onclose = () => {
    stop();
    sound.finishReview();
    sync();
  };
  page.addEventListener("keydown", (event) => {
    event.stopPropagation();
    if (event.key === "Escape") {
      event.preventDefault();
      page.close();
    }
  });
  // Keep the focus on the controls while the scene is held. In particular,
  // pressing Enter on a paused film must never also play a move underneath.
  tools.addEventListener("keydown", (event) => event.stopPropagation());
  document.addEventListener("keydown", (event) => {
    if (event.code !== "Space" || event.repeat || document.querySelector("dialog[open]") ||
        event.target.closest("button, a, input, textarea, [contenteditable]")) return;
    event.preventDefault();
    pause.click();
  });
  document.addEventListener("visibilitychange", () => document.hidden && stop());
  words.onChange(() => {
    sync();
    if (page.open) render();
  });
  sync();
  return reader;
}
