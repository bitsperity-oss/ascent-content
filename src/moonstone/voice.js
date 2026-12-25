// The bowls. One of them is rubbed as long as the stone turns, the others are struck.
import { sound, hertz, SCALE } from "../../shared/together/sound.js";

let rubbed;
function rub() {
  const { audio, dry, hall, gain } = sound.inside ?? {};
  if (rubbed || !audio) return;
  const level = gain(0, dry);
  level.connect(gain(0.9, hall));
  const parts = [[1, 0.5], [1.0045, 0.42], [2.71, 0.12], [2.722, 0.1], [5.15, 0.03]].map(([times, loud]) => {
    const tone = new OscillatorNode(audio, { frequency: 146.8 * times });
    tone.connect(gain(loud, level));
    tone.start();
    return { tone, times };
  });
  rubbed = { level, parts, audio };
}
let turned = 0;
let before = -1;
export const voice = {
  /** speed of the stone in turns, way: the angle, for the pitch. */
  turn(speed, dt, brightness = 1) {
    rub();
    if (rubbed) {
      const loud = Math.min(0.13, speed * 0.05) * brightness;
      rubbed.level.gain.setTargetAtTime(loud, rubbed.audio.currentTime, loud > rubbed.level.gain.value ? 0.12 : 0.7);
    }
    turned += speed * dt;
    // Every so far another bowl answers.
    const step = Math.floor(turned / 1.15);
    if (step !== before && before >= 0) sound.note("bowl", SCALE[7 + ((step * 5) % 8)], { loud: 0.09 + 0.05 * Math.min(1, speed), pan: Math.sin(step * 2.3) * 0.5, wet: 0.9 });
    before = step;
  },
  pitch(note, seconds = 0.6) {
    rub();
    if (rubbed) for (const { tone, times } of rubbed.parts) tone.frequency.setTargetAtTime(hertz(note) * times, rubbed.audio.currentTime, seconds);
  },
  knock() {
    [0, 0.21, 0.56].forEach((late, i) => {
      sound.thump({ note: 45 - i, loud: 0.5, seconds: 0.16, late });
      sound.note("wood", 50 - i * 2, { loud: 0.4, late, wet: 0.9 });
    });
  },
  come(pan) {
    sound.air({ from: 260, to: 900, seconds: 1.1, loud: 0.05, attack: 0.5, pan, wet: 0.8 });
    sound.note("glass", 57, { loud: 0.05, pan, wet: 1, late: 0.5 });
  },
  /** The stone gathers while it is held. */
  gather(k) {
    sound.note("glass", SCALE[9 + Math.round(k * 6)], { loud: 0.05 + 0.06 * k, wet: 0.8 });
  },
  write(pan, notes) {
    sound.air({ from: 2400, to: 5200, seconds: 1.0, loud: 0.022, attack: 0.15, pan: pan * 0.5, q: 2, wet: 0.7 });
    notes.forEach((note, i) => sound.note("glass", note + 12, { loud: 0.075, pan: pan * (0.3 + i * 0.15), late: i * 0.16, wet: 0.9 }));
    sound.note("bowl", notes[0], { loud: 0.26, late: 0.05, wet: 0.8 });
    sound.note("bowl", notes.at(-1), { loud: 0.2, late: notes.length * 0.16, pan: pan * 0.6, wet: 0.9 });
  },
  shut() {
    sound.air({ from: 900, to: 160, seconds: 0.45, loud: 0.11, attack: 0.05, wet: 0.3 });
    sound.thump({ note: 38, loud: 0.5, seconds: 0.9, late: 0.24 });
    sound.note("deep", 50, { loud: 0.28, late: 0.26 });
  },
  open() {
    sound.air({ from: 240, to: 1300, seconds: 0.8, loud: 0.05, attack: 0.3 });
    sound.note("bowl", 57, { loud: 0.2, late: 0.35, wet: 0.9 });
    sound.note("bowl", 66, { loud: 0.13, late: 0.55, wet: 0.9 });
  },
};
