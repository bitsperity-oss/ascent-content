// The same scene can run a fraction longer when it is restaged for a
// phone. The tall calling card gives the grains a longer fall. The teller
// at the shore follows a different neighbour before returning to the group.
// Rehearse on the 25 fps clock. Give the performers time to arrive on
// their cues in the wide score. Never move a voice or splice out frames.
export function direction(name, language) {
  if (name === "dont-read") return { hold: "page" };
  if (name === "number") return { fall: 4, hold: "pick" };
  if (name === "seabed" && language === "de") return { hold: "news" };
  if (name === "sand") return { hold: "tide", writing: language === "en" };
}

export function stagePortrait({ fps, lines, plan }) {
  const cue = key => Math.round(lines.find(line => line.key === key).begin * fps);
  const here = () => Math.round(film.time * fps);
  const notes = [];
  if (plan.hold === "page") {
    // The tall page travels slightly further when it turns. Keep the rustle
    // and the entire turn. Ease into focus over the remaining fraction
    // of a second, landing on the first syllable of the question.
    const during = film.during;
    film.during = (seconds, action) => {
      if (film.state.act !== "page" || !film.state.isTurned || !action || seconds !== .9) return during(seconds, action);
      const end = cue("ask");
      const length = end - here();
      if (length < .7 * fps || length > 1.1 * fps) throw new Error("Rehearse the blank page");
      notes.push({ shot: "page", start: here(), end, correction: length - Math.ceil(seconds * fps) });
      return during((length - .5) / fps, action);
    };
  }
  if (plan.hold === "tide") {
    // The short English inscription finishes two frames earlier in portrait.
    // Give those frames to the hand lifting away from the sand.
    if (plan.writing) {
      const until = film.until;
      film.until = (test, seconds) => {
        if (film.act.name !== "write" || seconds !== 8) return until(test, seconds);
        const end = cue("tide");
        let waiting = false;
        return until(() => {
          if (!test()) return false;
          if (!waiting) {
            const start = here();
            if (start > end || end - start > .25 * fps) throw new Error("Rehearse the writing in the sand");
            notes.push({ shot: "writing", start, end, correction: end - start });
            waiting = true;
          }
          return here() >= end;
        }, seconds);
      };
    }
    // Letters wrap differently on the narrow beach. They stay underwater
    // for the original 1.1 s. Let the tide recede once the writing is gone.
    // The following pause is wait(.4) in sand/main. Count it using the
    // same incremental clock as the film (0.04 × 10 rounds differently).
    let beats = 0;
    for (let t = 0; t < .4; t += 1 / fps) beats++;
    const during = film.during;
    film.during = (seconds, action) => {
      if (film.act.name !== "tide" || action || seconds !== .9 || !film.written.isGone) return during(seconds, action);
      const stop = cue("yours") - beats;
      const length = stop - here();
      if (length < .46 * fps || length > 1.42 * fps) throw new Error("Rehearse the receding tide");
      notes.push({ shot: "tide", start: here(), end: stop, correction: length - Math.ceil(seconds * fps) });
      return during((length - .5) / fps);
    };
  }
  if (plan.fall) {
    // Ease the dust through the last four seconds of its descent.
    // The animation's native gravity, paths and resting places still
    // govern each grain. All velocities meet the original clock at
    // both ends. At most six percent faster for a 4-frame correction.
    const end = cue("idea") - 2;
    const start = end - 4 * fps;
    let applied = 0;
    void film.during(end / fps + 1 / fps, () => {
      if (!film.card.isFalling || here() <= start) return;
      const t = Math.min(1, (here() - start) / (end - start));
      const next = plan.fall * t * t * (3 - 2 * t);
      film.card.time += (next - applied) / fps;
      applied = next;
    });
    notes.push({ shot: "fall", start, end, correction: -plan.fall });
  }

  // Keep the entire spoken passage and the camera move after it.
  // Time the quiet hold on the masked number or the open ledgers.
  const wait = film.wait;
  film.wait = seconds => {
    const pick = plan.hold === "pick" && film.act === "pick" && seconds === 2.2;
    const news = plan.hold === "news" && film.state?.act === "news" && seconds === 2.4;
    if (!pick && !news) return wait(seconds);
    const stop = pick ? cue("stepTwo") : cue("stepThree") - Math.ceil(.7 * fps);
    const length = stop - here();
    if (length < 1.6 * fps || length > 3.2 * fps) throw new Error("Rehearse the hold on " + plan.hold);
    notes.push({ shot: plan.hold, start: here(), end: stop, correction: length - Math.round(seconds * fps) });
    return wait((length - .5) / fps);
  };
  globalThis.portraitNotes = notes;
}
