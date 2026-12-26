// Writing on a surface. Coordinates mark the midline of the type.
// The maximum width is a guard for translated copy and injected letter spacing.
export const serif = "Fraunces";
export const sans = "Plex Sans";
export const mono = "Plex Mono";
export function letter(c, text, x, y, size, ink, max = 800, family = serif, align = "center", weight = 510) {
  c.fillStyle = ink;
  c.textAlign = align;
  c.textBaseline = "middle";
  c.font = weight + " " + size + 'px "' + family + '", sans-serif';
  c.fillText(text, x, y, max);
}
export function box(c, x, y, w, h, r, color, stroke = false) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (stroke) {
    c.strokeStyle = color;
    c.lineWidth = stroke;
    c.stroke();
  } else {
    c.fillStyle = color;
    c.fill();
  }
}
export function arc(c, x1, y1, x2, y2, x3, y3, ink, width = 2) {
  c.strokeStyle = ink;
  c.lineWidth = width;
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo(x2, y2, x3, y3);
  c.stroke();
}

/** Animate once over the time from the start of a specific line to the
 * next word. Resolve all cues before a language change can alter the text. */
export function performanceOf(film, teller, words) {
  return (key, cues = [], rest = 0.8) => {
    const de = words.language === "de";
    const times = cues.map(([german, english]) => teller.at(key, de ? german : english));
    const begin = film.time;
    const done = teller.tell(key, { rest });
    return {
      done,
      times,
      until(i, before = 0) {
        return film.wait(Math.max(0, begin + times[i] - before - film.time));
      },
    };
  };
}
