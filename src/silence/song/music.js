// The band. The voices were sung before and lie in small files, everything else happens now. It keeps the time, lets voices in and out, and lays every touch of the hand on the next eighth: whoever hits as he likes, drums.
import { clamp } from "../../../shared/together/film.js";
import { sound } from "../../../shared/together/sound.js";
import { makeDrums } from "./drums.js";
import { BAR, BREATH, EIGHTH, fileOf, LEAD, MARK, ROUND, THEME_LONG, TUTTI, TUTTI_SECONDS, VOICES, WRAP } from "./score.js";

export { BAR, BREATH, EIGHTH, ROUND, TUTTI_SECONDS, VOICES };
const TWO_BARS = BAR * 2;
/** How much a place in the bar weighs. In twelve eighths the strong ones are 0 3 6 9, and 2 5 8 11 lead to them. */
const WEIGHT = [1, 0.42, 0.62, 0.85, 0.42, 0.66, 0.95, 0.42, 0.62, 0.85, 0.46, 0.72];
/** Which drum a row of houses is, on a strong place and on a weak one. Row 0 stands in front. */
const ROWS = [["low", "mid"], ["mid", "high"], ["high", "slap"], ["slap", "wood"]];

/** The order in which they are needed. */
const FILES = ["tune", ...VOICES.map(({ name }) => name).filter((name) => name !== "tune"), "crowd", "valley"];
const VALLEY_LOUD = 2; // pressed at half its loudness, so that it does not clip
/** Opens a file, before anybody has touched anything. `from`: where its sound begins, found by the click that lies before it. */
async function listenTo(file) {
  const answer = await fetch(`song/${file}`);
  const rate = 48000;
  const buffer = await new OfflineAudioContext(1, 1, rate).decodeAudioData(await answer.arrayBuffer());
  const start = buffer.getChannelData(0).subarray(0, Math.round((LEAD - 0.05) * rate));
  let click = 0;
  for (let i = 1; i < start.length; i++) if (start[i] > start[click]) click = i;
  return { buffer, from: click / rate + LEAD - MARK };
}

export function createMusic() {
  const records = {};
  let heard = 0;
  const voices = VOICES.map((one) => ({ ...one, want: 0, pan: 0, isSet: false }));
  const memory = Array.from({ length: TWO_BARS }, () => null);
  const taps = [];
  let audio, drums, buses;
  let [now, anchor, zero, planned] = [0, 0, 0, 0]; // now: the time of the song. anchor: when its first bar was. zero: a first beat of the grid
  let behind = 0; // audio time minus song time
  let loudness = 0.34;
  let width = 0;
  let astray = 0;
  let stepped = 0;
  let [band, theme, isStill] = [1, undefined, false];

  void (async () => {
    for (const name of FILES) {
      try {
        records[name] = await listenTo(fileOf(name));
      } catch (error) {
        console.warn(`Without ${name}: ${error.message}`);
      }
      heard++;
      if (audio) bring();
    }
  })();

  const buffer = ({ rate, sides }) => {
    const made = audio.createBuffer(sides.length, sides[0].length, rate);
    sides.forEach((side, i) => made.copyToChannel(side, i));
    return made;
  };
  function begin() {
    const { audio: a, dry, hall, gain } = sound.inside;
    audio = a;
    const kit = makeDrums();
    drums = Object.fromEntries(Object.entries(kit).filter(([, data]) => data.length).map(([name, data]) => [name, buffer({ rate: kit.rate, sides: [data] })]));
    const choir = gain(1);
    const warm = new BiquadFilterNode(audio, { type: "peaking", frequency: 320, Q: 0.7, gain: -2.5 }); // many mouths in one hall get thick here
    const clear = new BiquadFilterNode(audio, { type: "highshelf", frequency: 2300, gain: 0.5 });
    // Everything goes through one hand, which keeps the loudest place for the great moment.
    // Before that the valley is a narrow place without a floor: `wide` opens it to the depth and to both sides.
    const all = gain(loudness);
    const allWet = gain(loudness);
    const floors = [[all, dry], [allWet, hall]].map(([from, to]) => {
      const floor = new BiquadFilterNode(audio, { type: "highpass", frequency: floorOf(width), Q: 0.5 });
      from.connect(floor).connect(gain(0.61, to));
      return floor;
    });
    choir.connect(warm).connect(clear).connect(all);
    const wet = gain(0.34, allWet);
    clear.connect(wet);
    const beat = gain(1, all);
    beat.connect(gain(0.13, allWet));
    buses = { choir, beat, wet, gain, all, allWet, floors };
    for (const one of voices) {
      one.level = gain(0);
      one.side = new StereoPannerNode(audio, { pan: panOf(one) });
      if (one.name === "tune") {
        // Amara is heard through the windows she sings to. Without one she is only an echo from the mountains.
        one.near = new BiquadFilterNode(audio, { type: "lowpass", frequency: 9000, Q: 0.3 });
        one.level.connect(one.near).connect(one.side);
        one.far = gain(0, allWet);
        one.level.connect(new BiquadFilterNode(audio, { type: "bandpass", frequency: 900, Q: 0.6 })).connect(one.far);
      } else one.level.connect(one.side);
      one.side.connect(choir);
    }
    behind = audio.currentTime - now;
    bring();
  }
  /** Lets every finished voice run along, silent, in time with all others. */
  function bring() {
    voices.forEach((one) => {
      const record = records[one.name];
      if (!one.level || one.source || !record) return;
      const long = one.of.long * EIGHTH;
      const at = audio.currentTime + 0.03;
      const place = (((at - behind - anchor) % long) + long) % long;
      one.source = new AudioBufferSourceNode(audio, { buffer: record.buffer, loop: true, loopStart: record.from + WRAP, loopEnd: record.from + WRAP + long });
      one.fade = buses.gain(0, one.level);
      one.fade.gain.setValueAtTime(0, at);
      one.fade.gain.linearRampToValueAtTime(1, at + 0.05);
      one.source.connect(one.fade);
      one.source.start(at, record.from + WRAP + place);
    });
  }
  /** Lets one of the big choirs sing once. `skip`: how much of the beginning is left out. */
  function play(name, at, skip, loud) {
    const record = records[name];
    if (!record) return undefined;
    const source = new AudioBufferSourceNode(audio, { buffer: record.buffer });
    const level = buses.gain(loud);
    source.connect(level);
    level.connect(buses.choir);
    level.connect(buses.gain(0.3, buses.wet));
    source.start(Math.max(audio.currentTime, at), record.from + skip);
    return level;
  }
  function restart() {
    for (const one of voices) {
      if (!one.source) continue;
      const { source, fade } = one;
      fade.gain.cancelScheduledValues(audio.currentTime);
      fade.gain.setTargetAtTime(0, audio.currentTime, 0.02);
      source.stop(audio.currentTime + 0.15);
      one.source = undefined;
    }
    bring();
  }
  function strike(name, at, loud, pan = 0) {
    if (!audio || audio.state !== "running" || loud < 0.01) return;
    const when = Math.max(audio.currentTime, at + behind);
    if (when > audio.currentTime + 1) return;
    const source = new AudioBufferSourceNode(audio, { buffer: drums[name], playbackRate: 1 + (Math.random() - 0.5) * 0.012 });
    const side = new StereoPannerNode(audio, { pan: clamp(pan, -0.8, 0.8) });
    source.connect(buses.gain(loud, side));
    side.connect(buses.beat);
    source.start(when);
  }

  const floorOf = (value) => 170 * 0.1 ** value;
  const panOf = (one) => clamp(one.pan * (0.5 + 0.7 * width), -0.9, 0.9);
  const place = (eighth) => (((eighth % TWO_BARS) + TWO_BARS) % TWO_BARS);
  /** One eighth of the band: what the hand has left there, and friends who join the more it does. */
  function beat(eighth) {
    if (band < 0.01) return;
    const at = zero + eighth * EIGHTH;
    const slot = place(eighth);
    const inBar = slot % BAR;
    // The third of three comes a hair late: that is the swing.
    const human = () => at + (Math.random() - 0.35) * 0.008 + (inBar % 3 === 2 ? 0.012 : 0);
    const kept = memory[slot];
    if (kept && kept.since !== eighth) {
      strike(kept.name, human(), kept.loud * WEIGHT[inBar] * band * 0.5, kept.pan);
      // Too many hands make no beat: when nearly every place is taken, the older ones fade faster.
      kept.loud *= isStill ? 1 : memory.filter(Boolean).length > 13 ? 0.68 : 0.86;
      if (kept.loud < 0.16) memory[slot] = null;
    }
    const heat = music.heat * band;
    if (inBar === 0 || inBar === 6) strike("deep", human(), 0.4 * heat * (inBar ? 0.8 : 1));
    if (slot === 17) strike("deep", human(), 0.22 * heat);
    if (heat > 0.25) strike("seeds", human(), (inBar % 3 === 0 ? 0.1 : inBar % 3 === 2 ? 0.075 : 0.035) * heat, 0.3);
    if (heat > 0.5 && inBar % 6 === 3) strike(slot > BAR ? "clap" : "clap2", human(), 0.6 * (heat - 0.35), slot > BAR ? -0.4 : 0.4);
  }

  const music = {
    get now() {
      return now;
    },
    /** Eighths since the first beat, with a fraction. */
    get eighth() {
      return (now - zero) / EIGHTH;
    },
    /** How much the hand drums, 0 to 1. */
    heat: 0,
    /** The least the friends do, whatever the hand does. */
    floor: 0,
    /** Keeps the drum of the hand from fading. */
    hold(on) {
      isStill = on;
      if (!on) return;
      const left = memory.map((one, slot) => ({ slot, much: one ? one.loud * WEIGHT[slot % BAR] : 0 })).sort((a, b) => b.much - a.much);
      for (const { slot } of left.slice(12)) memory[slot] = null;
      for (const one of memory) if (one) one.loud = Math.max(one.loud, 0.7);
    },
    get isPlaying() {
      return Boolean(audio) && audio.state === "running";
    },
    get ready() {
      return heard === FILES.length;
    },
    /** What could be opened: all of it, if nothing is wrong. */
    get isComplete() {
      return FILES.every((name) => records[name]);
    },
    /** Without the tune there is no beginning. */
    get canBegin() {
      return heard > 0;
    },
    get memory() {
      return memory.map((one) => one && { ...one });
    },
    voice(name, loud, { pan, seconds = 0.08 } = {}) {
      const one = voices.find((voice) => voice.name === name);
      if (!one) throw new Error(`Nobody is called ${name}`);
      if (pan !== undefined) one.pan = pan;
      if (one.want === loud && one.isSet) return;
      one.want = loud;
      one.isSet = Boolean(one.level);
      if (!one.level) return;
      one.level.gain.setTargetAtTime(loud * one.loud, audio.currentTime, seconds);
      one.side.pan.setTargetAtTime(panOf(one), audio.currentTime, 0.2);
    },
    /** How near the tune is: 1 in every window, 0 dull and far. `echo`: how much of it comes back from the mountains. */
    near(value, echo = 0, seconds = 0.5) {
      const tune = voices[0];
      if (!tune.level) return;
      tune.near.frequency.setTargetAtTime(500 * 18 ** clamp(value), audio.currentTime, seconds);
      tune.far.gain.setTargetAtTime(echo, audio.currentTime, seconds);
    },
    /** How loud all of it is, 0 to 1. */
    loud(value, seconds = 1) {
      if (Math.abs(value - loudness) < 0.004) return;
      loudness = value;
      if (buses) for (const bus of [buses.all, buses.allWet]) bus.gain.setTargetAtTime(value, audio.currentTime, seconds);
    },
    /** How far the hall is open, 0 to 1: the deep notes, and how far the voices stand from each other. */
    wide(value, seconds = 1) {
      width = value;
      if (!buses) return;
      for (const floor of buses.floors) floor.frequency.setTargetAtTime(floorOf(value), audio.currentTime, seconds);
      for (const one of voices) one.side.pan.setTargetAtTime(panOf(one), audio.currentTime, seconds);
    },
    /** How loud the drums are that nobody is hitting right now, 0 to 1. */
    band(value) {
      band = value;
    },
    /**
     * The hand has hit something in this row. It answers at once with paper and on the next eighth with a drum.
     * Gives back the time of the song at which the drum sounds.
     */
    tap(row = 1, pan = 0, loud = 1) {
      const passed = (now - zero) / EIGHTH;
      const last = Math.floor(passed);
      const isJust = (passed - last) * EIGHTH < 0.035;
      const eighth = isJust ? last : last + 1;
      const at = isJust ? now : zero + eighth * EIGHTH;
      const slot = place(eighth);
      const inBar = slot % BAR;
      const [strong, weak] = ROWS[Math.min(ROWS.length - 1, row)];
      const name = inBar % 3 === 0 ? strong : weak;
      strike("flap", now, 0.16, pan);
      strike(name, at, 0.62 * loud * (0.7 + 0.3 * WEIGHT[inBar]), pan);
      if (inBar % 6 === 0) strike("deep", at, 0.32 * loud);
      memory[slot] = { name, pan, loud: Math.min(1, (memory[slot]?.loud ?? 0) * 0.5 + 0.8), since: eighth };
      taps.push(now);
      return at;
    },
    /** Puts a drum on a place in two bars, as if the hand had. For somebody who only watched. */
    remember(slot, name, loud = 0.9, pan = 0) {
      memory[slot] ??= { name, loud, pan, since: -1 };
    },
    strike: (name, loud = 0.5, pan = 0, late = 0) => audio && strike(name, now + late, loud, pan),
    get themeAt() {
      return theme;
    },
    /** The great moment: everybody breathes in, a new first beat, the bare theme, and after it the song from the bar where Amara lets go. */
    tutti() {
      theme = now + BREATH;
      zero = theme;
      planned = 0;
      anchor = theme + TUTTI_SECONDS - ROUND;
      if (audio) {
        restart();
        if (music.isPlaying) {
          play("crowd", theme + behind - BREATH, 0, 1.5);
          const round = theme + behind + TUTTI_SECONDS;
          const level = play("valley", round, WRAP, VALLEY_LOUD * 0.62);
          level?.gain.setValueAtTime(VALLEY_LOUD * 0.62, round + ROUND - 0.3);
          level?.gain.linearRampToValueAtTime(0, round + ROUND);
        }
      }
      return theme;
    },
    /** What a voice sings right now: { note, open 0 to 1, since, id }, or nothing while it breathes. */
    sings(name, at = now) {
      if (theme !== undefined && at >= theme - BREATH && at < theme) return undefined; // breathes in
      if (theme !== undefined && at >= theme && at < theme + TUTTI_SECONDS) {
        const k = Math.min(7, Math.floor((at - theme) / EIGHTH / THEME_LONG));
        const since = at - theme - k * THEME_LONG * EIGHTH;
        const left = (k === 7 ? 17 : THEME_LONG) * EIGHTH - since;
        return left < 0 ? undefined : { note: TUTTI.amara[k], open: clamp(since * 9) * clamp(left * 6), since, id: `t${k}`, isTheme: true };
      }
      const { notes, long } = VOICES.find((voice) => voice.name === name).of;
      const t = ((((at - anchor) / EIGHTH) % long) + long) % long;
      for (let i = 0; i < notes.length; i++) {
        const [from, lasts, note, , loud] = notes[i];
        if (t < from || t >= from + lasts) continue;
        const since = (t - from) * EIGHTH;
        const left = (from + lasts - t) * EIGHTH;
        const isLast = (notes[i + 1]?.[0] ?? long) > from + lasts;
        return { note, open: loud * clamp(0.35 + since * 8) * clamp((isLast ? 0 : 0.45) + left * 7), since, id: i };
      }
      return undefined;
    },
    step(dt) {
      if (!audio && sound.isAwake) begin();
      now += dt;
      if (music.isPlaying) {
        const off = audio.currentTime - behind - now;
        const passed = (performance.now() - stepped) / 1000;
        // The ear is stricter than the eye: when a slow machine drops pictures, the picture follows the sound.
        if (off > -0.12) {
          now += off > 0.05 ? off : off * Math.min(1, dt * 8);
          astray = 0;
        } else if (passed > dt * 0.5 && (astray += dt) > 0.25) {
          // The film ran ahead: the song goes on where the film is.
          astray = 0;
          behind = audio.currentTime - now;
          restart();
        }
        for (const one of voices) if (!one.isSet) music.voice(one.name, one.want);
      }
      stepped = performance.now();
      while (taps.length && taps[0] < now - 5) taps.shift();
      const wanted = Math.max(clamp(taps.length / 9), music.floor);
      music.heat += (wanted - music.heat) * (1 - Math.exp(-dt * (wanted > music.heat ? 1.6 : 0.5)));
      const until = Math.floor((now + 0.14 - zero) / EIGHTH);
      if (until - planned > 4) planned = until - 1;
      while (planned <= until) beat(planned++);
    },
  };
  return music;
}
