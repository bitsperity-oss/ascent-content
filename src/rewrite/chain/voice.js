// Stone, iron and air, in the hall that all films share.
import { ANSWER, sound, THEME } from "../../../shared/together/sound.js";

const wind = sound.bed({ type: "bandpass", frequency: 300, q: 0.5, wet: 0.6 });
const fire = sound.bed({ type: "bandpass", frequency: 1300, q: 0.8, wet: 0.4 });

function hit({ from, to, seconds, loud, hiss = 0, cut = 900, far = 1 }) {
  if (!sound.isAwake) return;
  const { audio, dry, hall, noise, gain } = sound.inside;
  const now = audio.currentTime;
  const level = gain(loud, dry);
  level.connect(gain(far, hall));
  level.gain.setValueAtTime(loud, now);
  level.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
  const tone = new OscillatorNode(audio, { frequency: from });
  tone.frequency.setValueAtTime(from, now);
  tone.frequency.exponentialRampToValueAtTime(to, now + seconds * 0.6);
  tone.connect(level);
  tone.start(now);
  tone.stop(now + seconds);
  if (!hiss) return;
  const source = new AudioBufferSourceNode(audio, { buffer: noise });
  const part = gain(hiss, level);
  part.gain.setValueAtTime(hiss, now);
  part.gain.exponentialRampToValueAtTime(0.0001, now + seconds * 0.5);
  source.connect(new BiquadFilterNode(audio, { type: "lowpass", frequency: cut })).connect(part);
  source.start(now, Math.random(), seconds);
}

export const voice = {
  /** What goes on all the time: the wind between the towers and the fire of the forge. */
  turn(blow, burn) {
    wind.set({ loud: 0.05 + blow * 0.5, frequency: 260 + blow * 800 });
    fire.set({ loud: burn * 0.12 });
  },
  /** A block lands, on every tower. */
  thud: (near) => hit({ from: 74, to: 29, seconds: 1.7, loud: 0.4 + near * 0.6, hiss: 1.2, cut: 320 + near * 500, far: 0.8 }),
  crack: (k) => hit({ from: 210 + k * 260, to: 60 + k * 60, seconds: 0.2, loud: 0.4, hiss: 2.4, cut: 2600, far: 0.4 }),
  snap: (k) => hit({ from: 330 - k * 120, to: 160, seconds: 0.12, loud: 0.24, hiss: 1.4, cut: 3600, far: 0.4 }),
  /** Stone slides on stone. */
  slide: (seconds) => sound.air({ from: 170, to: 240, seconds, loud: 0.5, attack: 0.15, q: 2.2 }),
  strike: () => hit({ from: 900 + Math.random() * 500, to: 620, seconds: 0.09, loud: 0.07, hiss: 1.5, cut: 7000, far: 0.4 }),
  /** The theme of the series on stone: struck, and it rings in the hall. */
  theme(beat = 0.62) {
    [...THEME, ...ANSWER].forEach((note, i) => {
      const late = i * beat + (i > 3 ? beat * 0.5 : 0);
      sound.note("wood", note, { loud: 0.42, late, wet: 1 });
      sound.note("deep", note, { loud: 0.3, late, wet: 0.9 });
      sound.note("ice", note + 12, { loud: 0.05, late, wet: 1 });
    });
  },
};
