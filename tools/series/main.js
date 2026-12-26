import { decodeParcel, openWork } from "./window.js";
import { dusk } from "./dusk.js";
import { startSeries } from "./catalogue.js";

async function openFilm({ mount, film, signal, language, onload, onclose, onLink, onfinished }) {
  const response = await fetch(`/film/${film.name}`, { signal });
  if (!response.ok) throw new Error(`${film.name} HTTP ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (signal.aborted) return;
  return openWork(mount, decodeParcel(bytes), {
    shell: "/shell",
    title: film.title[language],
    languages: [language],
    onload, onclose, onLink, onfinished,
  });
}
const films = await fetch("/films").then(response => response.json());
startSeries({ films, openFilm, paint: dusk });
