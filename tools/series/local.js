// Inlined with catalogue.js and dusk.js in the portable file. No web server,
// storage permission, codec download or external connection is necessary.
const programme = JSON.parse(document.getElementById("programme").textContent);
const video = document.createElement("video");
video.controls = true;
video.playsInline = true;
video.preload = "auto";
let subtitles = false;
let speed = 1;
let generation = 0;

// The two narrations have different lengths and different rests. Map a
// language change within the same passage, including the title and tail.
function correspond(time, from, to) {
  const section = from.times.findLastIndex(start => start <= time);
  if (section < 0) return 0;
  const start = from.times[section], finish = from.times[section + 1] ?? from.duration;
  const next = to.times[section], until = to.times[section + 1] ?? to.duration;
  if (next == null || finish === start) return Math.min(time, to.duration);
  return next + (until - next) * Math.max(0, Math.min(1, (time - start) / (finish - start)));
}

function openMovie({ mount, film, language, passage, onload, onfinished, onerror, poster }) {
  const mine = ++generation;
  let current, track, last;
  // Decide once per film. A mid-sentence rotation must never reload
  // the source, interrupt the voice, seek, or lose the caption track.
  const upright = matchMedia("(orientation: portrait)").matches;
  if (video.parentElement !== mount) mount.append(video);
  video.poster = poster;
  // A file opened from the book may not inherit the click. Keep the
  // requested frame and offer a visible start with sound when required.
  const resume = document.createElement("button");
  resume.type = "button";
  resume.id = "play-here";
  resume.hidden = true;
  resume.onclick = () => play(current);
  mount.append(resume);
  video.onplay = () => {
    video.controls = true;
    resume.hidden = true;
  };
  function play(edition) {
    video.play().catch(error => {
      if (mine !== generation || current !== edition || error.name === "AbortError") return;
      if (error.name === "NotAllowedError") {
        // Chromium can leave its waiting spinner on top of a paused,
        // fully buffered frame. Use a single start button until play.
        video.controls = false;
        resume.hidden = false;
        return;
      }
      onerror(error);
    });
  }
  const captionsOn = () => Array.from(video.textTracks).some(t =>
    (t.kind === "captions" || t.kind === "subtitles") && t.mode === "showing");
  function remember() {
    // Setting src immediately resets the clock and rate. A second language
    // change before loadedmetadata must use the last playable edition.
    if (!track) return;
    last = { edition: current, time: video.currentTime, moving: !video.paused };
    speed = video.playbackRate;
    subtitles = captionsOn();
    track.remove();
    track = undefined;
  }
  const captions = edition => {
    // A data URL gives the captions a real source even when file: siblings
    // have different origins. Recreate it for each new media resource.
    track = document.createElement("track");
    track.kind = "captions";
    track.srclang = language;
    track.label = language === "de" ? "Deutsch" : "English";
    track.src = "data:text/vtt;charset=utf-8," + encodeURIComponent(edition.vtt);
    track.default = subtitles;
    video.append(track);
    track.track.mode = subtitles ? "showing" : "disabled";
    // WebKit can reset both tracks when it selects between the MP4's
    // subtitles and the VTT. Restore the viewer's choice once, after
    // selection, without overriding later changes or a newer film.
    if (subtitles && video.textTracks.length > 1) {
      const added = track;
      requestAnimationFrame(() => {
        if (mine === generation && track === added && !captionsOn()) added.track.mode = "showing";
      });
    }
  };
  function load(wanted) {
    const edition = film.editions[wanted];
    if (!edition || edition === current) return;
    remember();
    const when = last ? correspond(last.time, last.edition, edition) : Math.max(0, (edition.times[passage] || 0) - .22);
    current = edition;
    language = wanted;
    resume.textContent = language === "de" ? "Ab hier abspielen" : "Play from here";
    video.onloadedmetadata = () => {
      if (mine !== generation || current !== edition) return;
      if (when) video.currentTime = when;
      video.playbackRate = speed;
      captions(edition);
      onload();
    };
    video.onerror = () => { if (mine === generation && video.error) onerror(video.error); };
    video.onended = () => { if (mine === generation) onfinished(); };
    const vertical = upright && Boolean(edition.portrait);
    video.classList.toggle("upright", vertical);
    video.src = vertical ? edition.portrait : edition.file;
    if (!last || last.moving) play(edition);
  }
  load(language);
  return {
    frame: video,
    prefer: ([wanted]) => load(wanted),
    close() {
      if (mine !== generation) return;
      generation++;
      remember();
      video.pause();
      video.onloadedmetadata = video.onended = video.onerror = video.onplay = null;
      resume.remove();
      video.controls = true;
      video.removeAttribute("src");
      video.load();
    },
  };
}

startSeries({ ...programme, openFilm: openMovie, paint: dusk, portable: true });
