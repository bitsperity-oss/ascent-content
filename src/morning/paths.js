import { colors, glow, isCalm, mix, oval, print, smooth, spark } from "../../shared/together/print.js";
import { reach } from "../../shared/together/reach.js";
import { letter, performanceOf, sans } from "../../shared/together/typeset.js";
import { asTime, crossing } from "./measure.js";
import { trail } from "./trail.js";

const cream = "#fff4d9";
const gold = "#ffda8e";

// Ten small lights, one for each journey actually made.
export function totals({ c, w, h, tall }, s, de) {
  if (!s.opacity) return;
  c.save();
  c.globalAlpha *= s.opacity;
  c.fillStyle = colors(c.createLinearGradient(0, 0, 0, h * 0.361), [
    [0, "#072133e6"], [0.52, "#0b2433b9"], [1, "#07152b00"]]);
  c.fillRect(0, 0, w, h * 0.365);
  const mid = w / 2;
  const one = crossing(1);
  const many = crossing(10);
  const ten = many.trips;
  const used = Math.round(s.trips * ten);
  const span = Math.min(w * 0.695, 510);
  const count = used ? crossing(used).saved : one.saved;
  c.shadowBlur = 9;
  c.shadowColor = "#0a1834e3";
  const detail = s.table ? de ? "NORA   ·   " + ten + " WEGE" : "NORA   ·   " + ten + " JOURNEYS" : "NORA";
  const a = tall ? 0.083 : 0.065;
  letter(c, detail, mid, h * a, tall ? 28 : 21, cream, span, sans);
  let title = de ? "Heute   1 Minute" : "Today   1 minute";
  if (s.earlier) title = one.before + " − " + one.after + " = " + one.saved + " min";
  if (s.table) {
    title = used < ten ? Math.max(1, used) + " × " + one.saved + " = " + count + " min"
      : count + " min   =   " + asTime(count, de);
  }
  const mainY = tall ? 0.138 : 0.136;
  letter(c, title, mid, h * mainY, tall ? 58 : 51, gold, w * 0.866);
  if (s.table) {
    for (let i = 0; i < ten; i++) {
      const px = mid + span * ((i + 0.5) / ten - 0.5), py = h * (tall ? 0.194 : 0.211);
      oval(c, px, py, 5.6, 5.6, "#d6f1e697");
      if (i < used) {
        glow(c, px, py, 25, "#ffbd55e8");
        spark(c, px, py, 7.3, "#fffbce");
      }
    }
  }
  if (s.all) {
    c.globalAlpha *= s.all;
    letter(c, de ? "Fürs Tal zählen auch Planung, Bau und Pflege" : "The valley must also count design, building and upkeep", mid, h * (tall ? 0.245 : 0.271), tall ? 33 : 26, cream, w * 0.86, sans);
  }
  c.restore();
}

export function paths({ film, sound, words, teller, state }) {
  const read = performanceOf(film, teller, words);
  async function across() {
    state.act = "tray";
    const view = reach(film, { close: 1, dawn: true, built: true, minutes: true });
    const s = film.walks = {
      opacity: 0, earlier: false, table: false, trips: 0, all: 0, one: crossing(1), ten: crossing(10), spot: view.state,
    };
    const sum = print(film, "journeys", (frame) => totals(frame, s, words.language === "de"), 1);
    const set = (key, to, seconds) => {
      const from = s[key];
      return film.during(seconds, (k) => { s[key] = mix(from, to, smooth(k)); });
    };
    sound.hush(0.61);
    await view.fade(1, 1.24);
    film.reading = true;
    // The exact tray sound and stereo placement from the first film.
    void sound.cue("tray", { pan: 0.18 });
    await film.wait(1.09);
    void sound.cue("stream");
    const tray = read("tray", [["eine Minute", "one minute"], ["Früher", "used to"]], 1.5);
    void view.pan("close", 0, 3.26);
    void film.wait(0.65).then(() => sound.cue("steps", { level: 0.82, pan: -0.07 }));
    void view.pan("walk", 1, Math.max(5.2, tray.times[1] + 1.65), (k) => k);
    await tray.until(0, 0.93);
    await set("opacity", 1, 0.61);
    await tray.until(1, 0.44);
    void view.pan("way", 1, 1.91);
    await film.wait(0.81);
    s.earlier = true;
    await tray.done;
    void sound.cue("door", { level: 0.83, pan: 0.39 });
    await film.wait(1.08);

    state.act = "hour";
    s.table = true;
    void view.pan("way", 0, 0.96);
    void sound.cue("home", { level: 0.82, fade: 2 });
    const paths = read("hour", [["sechseinhalb", "six and a half"], ["Planung", "planning"]], 1.83);
    await set("trips", 1, Math.max(2.42, paths.times[0] + 0.64));
    await paths.until(1, 0.58);
    await set("all", 1, 0.66);
    await paths.done;
    await sum.fade(0, 0.68);
    sum.remove();
    // Keep the landscape up until Nora is in place behind it.
    return view;
  }
  async function back() {
    state.act = "returning";
    const s = film.choice = { turn: 0, away: 0 };
    const meadow = print(film, "long-way", (frame) => trail(frame, s), 0);
    void sound.cue("free", { level: 1.08, fade: 2 });
    void sound.cue("blackbird", { level: 0.91, pan: -0.3 });
    await meadow.fade(1, 1.83);
    film.reading = true;
    await film.wait(1.29);
    const next = read("returning", [["nimmt sie", "she takes"]], 1.89);
    await next.until(0, 0.74);
    // Pause on the fork. Head first, then coat and finally scarf.
    await film.during(1.12, (k) => { s.turn = smooth(k); });
    state.beat = "chosen";
    void sound.cue("gravel", { pan: -0.21, level: 1.04, fade: 1.1 });
    void sound.cue("stream", { level: 0.74, fade: 2.67 });
    await Promise.all([next.done, film.during(isCalm ? 4.5 : 8.86, (k) => {
      // The stride slows in the distance as the path curves away.
      s.away = isCalm ? 0.184 * smooth(k) : 0.73 * (1 - (1 - k) ** 1.46) * smooth(k * 8);
    })]);
    await film.wait(1.47);
    film.reading = false;
    await meadow.fade(0, 1.79);
    meadow.remove();
  }
  return { across, back };
}
