// Shared catalogue, navigation and language choice for Ascent and the film prints.
export function startSeries({ films, openFilm, paint, total = films.length, portable = false, cinema, available = ["de", "en"] }) {
  const copy = {
    de: {
      title: "Die 39 Minuten", count: "Kurzfilme", length: "etwa eine Stunde", begin: "Reihe starten",
      story: "Ein Steg würde Noras Weg zur Backstube verkürzen. Sie schickt ihren Entwurf ins Tal. Dann geht das Licht aus.",
      light: "In den Filmen 13 und 18 sind helle Blitze zu sehen.", ease: "Bei reduzierter Bewegung in Ascent glüht der Himmel langsam auf.",
      heading: "Die Filme", filters: ["Alle", "Deine Stimme", "Dein Geld", "Was wir gemeinsam bauen"],
      all: "Zur Filmübersicht", previous: "Vorheriger Film", next: "Nächster Film", language: "Auf Englisch ansehen",
      leave: "Externe Seite öffnen?", stay: "Hierbleiben", visit: "In neuem Tab öffnen",
      error: "Dieser Film konnte nicht geladen werden.", retry: "Noch einmal versuchen",
    },
    en: {
      title: "The 39 Minutes", count: "short films", length: "about an hour", begin: "Start the series",
      story: "A bridge would shorten Nora’s walk to the bakery. She sends her sketch across the valley. The lights go out.",
      light: "Films 13 and 18 contain bright flashes.", ease: "In Ascent with reduced motion, the sky glows slowly.",
      heading: "The films", filters: ["All", "Your voice", "Your money", "What we build together"],
      all: "All films", previous: "Previous film", next: "Next film", language: "Watch in German",
      leave: "Open an external site?", stay: "Stay here", visit: "Open in a new tab",
      error: "This film could not be loaded.", retry: "Try again",
    },
  };

  const $ = (selector) => document.querySelector(selector);
  const parameters = () => new URLSearchParams(portable && location.hash ? location.hash.slice(1) : location.search);
  const query = parameters();
  const preferred = (query.get("language") ?? (portable ? "de" : navigator.language)).startsWith("de") ? "de" : "en";
  let language = available.includes(preferred) ? preferred : available[0];
  $("#language").hidden = available.length === 1;
  const length = film => film.editions?.[language]?.duration ?? film.minutes * 60;
  const href = film => (portable ? "Bilder/" : "/") + film.name + ".webp";
  let current = -1, requested = 0, filter = 0, opened, pending, lastLink;
  const number = (index) => films[index]?.number ?? String(index + 1).padStart(2, "0");
  const link = (index, passage = 0) => (portable ? "#" : "?") + (films[index] ? `film=${films[index].name}&language=${language}` : `language=${language}`)
    + (passage ? `&passage=${passage}` : "");
  const label = (button, title) => {
    button.title = title;
    button.setAttribute("aria-label", title);
  };

  const hasLightning = name => name === "flash" || name === "morning";
  const lightning = films.some(film => hasLightning(film.name));
  $("#light").hidden = !lightning;
  function catalogue() {
    const text = copy[language];
    $("h1").textContent = text.title;
    $("#story").textContent = text.story;
    const minutes = Math.round(films.reduce((sum, film) => sum + length(film), 0) / 60);
    const running = portable ? minutes + " min" : text.length;
    $("#count").textContent = `${films.length} ${text.count} · ${running}`;
    $("#light").textContent = text.light + (portable ? "" : " " + text.ease);
    $("#begin").href = link(0);
    if (lightning) $("#begin").setAttribute("aria-describedby", "light");
    $("#begin span").textContent = text.begin;
    $("#heading").textContent = text.heading;
    $("#filters").replaceChildren(...text.filters.map((title, i) => {
      const button = document.createElement("button");
      button.textContent = title;
      button.setAttribute("aria-pressed", i === filter);
      button.onclick = () => {
        filter = i;
        catalogue();
        $("#filters").children[i].focus({ preventScroll: true });
      };
      return button;
    }));
    const list = $("ol");
    list.replaceChildren();
    films.forEach((film, index) => {
      const { name, title, question } = film;
      const id = Number(number(index));
      const chapter = id <= 6 ? 1 : id <= 14 ? 2 : 3;
      const minutes = Math.max(1, Math.round(length(film) / 60));
      if (filter && chapter !== filter) return;
      const item = document.createElement("li");
      const card = document.createElement("a");
      card.href = link(index);
      card.dataset.film = name;
      card.innerHTML = '<div><img loading="lazy" alt=""><span></span></div><h3></h3><p></p>';
      card.querySelector("img").src = href(film);
      card.querySelector("span").textContent = `${number(index)} · ${minutes} min`;
      card.querySelector("h3").textContent = title[language];
      card.querySelector("p").textContent = question[language];
      if (hasLightning(name)) {
        const warning = document.createElement("small");
        warning.textContent = language === "de" ? "Helle Blitze" : "Bright flashes";
        card.append(warning);
      }
      item.append(card);
      list.append(item);
    });
  }

  function translate() {
    const text = copy[language];
    const title = films[current]?.title[language];
    const book = $("#book");
    if (book) {
      book.href = "Begleitbuch.html?language=" + language;
      const credits = $("#credits");
      if (cinema?.[language]) {
        const complete = $("#cinema");
        complete.hidden = false;
        complete.href = cinema[language].programme;
        complete.textContent = language === "de" ? "Alle 18 Kapitel als ein Film" : "All 18 chapters in one film";
        complete.setAttribute("aria-describedby", "light");
      }
      credits.href = "Abspann.html?language=" + language;
      credits.textContent = language === "de" ? "Vorführung & Abspann" : "Screening & credits";
      book.textContent = language === "de" ? "Begleitbuch & Quellen" : "Field notes & sources";
    }
    document.documentElement.lang = language;
    document.title = `${title ?? text.title} · bitsperity Ascent`;
    label($("#language"), text.language);
    $("#language").textContent = language === "en" ? "DE" : "EN";
    if (!title) return catalogue();
    for (const id of ["all", "previous", "next"]) label($("#" + id), text[id]);
    $("#position").textContent = `${number(current)} / ${total}`;
    $("#previous").disabled = current === 0;
    $("#next").disabled = current === films.length - 1;
    $("#retry").textContent = text.retry;
    $("#loading span").textContent = $("#retry").hidden ? title : text.error;
    if (opened) {
      opened.frame.title = title;
      opened.prefer([language]);
    }
  }

  const outside = $("dialog");
  function confirmLink(url) {
    if (outside.open) return;
    const text = copy[language];
    $("#leave").textContent = text.leave;
    $("#stay").textContent = text.stay;
    $("dialog p").textContent = url;
    $("dialog a").textContent = text.visit;
    $("dialog a").href = url;
    outside.showModal();
  }
  $("#stay").onclick = $("dialog a").onclick = () => outside.close();

  async function show(index, passage = 0) {
    pending?.abort();
    opened?.close();
    opened = undefined;
    outside.close();
    current = index;
    requested = passage;
    const film = films[index];
    $("#library").hidden = $("#lake").hidden = Boolean(film);
    $("#player").hidden = $("#controls").hidden = !film;
    $("#retry").hidden = true;
    translate();
    if (!film) {
      const back = lastLink && $(lastLink);
      if (back) back.focus({ preventScroll: true });
      return;
    }
    $("#loading").hidden = false;
    pending = new AbortController();
    const { signal } = pending;
    try {
      const handle = await openFilm({
        mount: $("#stage"), film, signal, language, passage, onerror: error, poster: href(film),
        onload: () => { if (!signal.aborted) $("#loading").hidden = true; },
        onclose: close,
        onLink: confirmLink,
        onfinished: () => { if (!signal.aborted && films[index + 1]) play(index + 1); },
      });
      if (signal.aborted) return handle?.close();
      opened = handle;
      translate();
    } catch (reason) {
      error(reason);
    }
    function error(reason) {
      if (signal.aborted) return;
      console.error(reason);
      $("#loading").hidden = $("#retry").hidden = false;
      $("#loading span").textContent = copy[language].error;
    }
  }

  // A screening is one history entry, even after automatic advances.
  function play(index) {
    if (!films[index]) return;
    if (current === -1) history.pushState({ screening: true }, "", link(index));
    else history.replaceState(history.state, "", link(index));
    show(index);
  }
  function close() {
    if (history.state?.screening) history.back();
    else {
      history.replaceState(null, "", link(-1));
      show(-1);
    }
  }
  function fromAddress() {
    const address = parameters();
    if (available.includes(address.get("language"))) language = address.get("language");
    const name = address.get("film");
    const index = films.findIndex((film) => film.name === name);
    const passage = portable ? Number(address.get("passage")) : 0;
    const resume = Number.isSafeInteger(passage) && passage > 0 && films[index]?.editions?.[language]?.times[passage];
    history.replaceState(history.state, "", link(index, resume ? passage : 0));
    show(index, resume ? passage : 0);
  }
  $("#library").onclick = (event) => {
    const card = event.target.closest("a[data-film], a#begin");
    if (!card || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    lastLink = card.id ? "#begin" : `[data-film="${card.dataset.film}"]`;
    play(card.id ? 0 : films.findIndex((film) => film.name === card.dataset.film));
  };
  $("#all").onclick = close;
  $("#previous").onclick = () => play(current - 1);
  $("#next").onclick = () => play(current + 1);
  $("#retry").onclick = () => show(current, requested);
  $("#language").onclick = () => {
    if (available.length === 1) return;
    language = language === "en" ? "de" : "en";
    history.replaceState(history.state, "", link(current, requested));
    translate();
  };
  addEventListener("keydown", (event) => {
    if (event.key === "Escape" && current !== -1 && !outside.open) close();
  });
  addEventListener("popstate", fromAddress);
  paint($("#lake"));
  fromAddress();
}
