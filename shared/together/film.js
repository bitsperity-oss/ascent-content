// The clock of a film: everything that happens hangs on it, so that a tour can run the film faster than the clock.
// const film = createFilm({ step(dt, time) {}, draw(dt) {}, resize({ W, H, ratio }) {} }); film.start();
export const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => (t = clamp(t)) * t * (3 - 2 * t);
export const smoother = (t) => (t = clamp(t)) * t * t * (t * (t * 6 - 15) + 10);
export const outCubic = (t) => 1 - (1 - clamp(t)) ** 3;
export const outBack = (t, over = 1.5) => 1 + (over + 1) * (clamp(t) - 1) ** 3 + over * (clamp(t) - 1) ** 2;
/** Goes after a value and does not depend on the frame rate. */
export const follow = (from, to, dt, speed) => from + (to - from) * (1 - Math.exp(-dt * speed));

/** How often the graphics card has given up here. It stands in the address, the only place that a locked window keeps. */
const given = Number(/^#gently-(\d)$/.exec(location.hash)?.[1] ?? 0);
/** The card takes the picture away when it hangs, or on a phone in the background. Then the film begins anew, with fewer pixels. */
function beginAnew() {
  if (given >= 3) return;
  location.replace(`#gently-${given + 1}`);
  location.reload();
}

/**
 * step(dt, time) moves the world, draw(dt) shows it, resize({ W, H, ratio }) is called at the start, when the window changes and
 * when a slow machine gets fewer pixels. ratio is already limited, use it for setPixelRatio.
 */
export function createFilm({ step = () => {}, draw = () => {}, resize = () => {}, highest = 2, lowest = 0.6 }) {
  let ratio = Math.max(lowest, Math.min(devicePixelRatio || 1, highest) * 0.6 ** given);
  let running = [];
  let isHeld = false;
  let before, audio, previousSample;
  let frames = [];
  let counted = 0;
  let tried;

  const film = {
    time: 0,
    paused: false,
    seeking: false,
    // Offline projection can replay the clock up to a saved frame. Run
    // every simulation and cue, omitting only the discarded pictures.
    deferPaint: false,
    // Draw overlays only for displayed frames, including a tour's last
    // frame. Simulations may run many small steps between two displays.
    layers: new Set(),
    /** Seconds since a hand did something. */
    idle: 0,
    W: innerWidth,
    H: innerHeight,
    isTall: innerWidth < innerHeight * 0.95,
    touched() {
      film.idle = 0;
    },
    /** Keep the film, captions and live music on the narrator’s clock.
     * With no running audio (e.g. before the first gesture) use the display. */
    followAudio(context) {
      audio = context;
      previousSample = undefined;
    },
    /** Calls fn(k, t) in every step for so many seconds, k from 0 to 1. The promise is kept when it is over. */
    during(seconds, fn = () => {}) {
      return new Promise((done) => running.push({ t: 0, seconds, fn, done }));
    },
    wait: (seconds) => film.during(seconds),
    /** Kept as soon as test() is true. With `atMost` it goes on without after so many seconds, and says false. */
    until(test, atMost = Infinity) {
      return new Promise((done) => running.push({ t: 0, seconds: atMost, test, done }));
    },
    /** For the tour: runs the film ahead without drawing. */
    async run(seconds, dt = 1 / 30) {
      film.seeking = true;
      try {
        for (let t = 0; t < seconds; t += dt) {
          tick(dt);
          for (let i = 0; i < 6; i++) await null;
        }
        paint(dt);
      } finally {
        film.seeking = false;
      }
    },
    /** For the tour and the preview: every pixel, however long it takes. */
    sharpen(to = 2) {
      isHeld = true;
      ratio = to;
      fit();
    },
    /** With `renderer` the card writes all its programs side by side while the star waits, instead of one after the other in the first picture. */
    async start(renderer) {
      fit();
      addEventListener("resize", fit);
      document.addEventListener("visibilitychange", () => { before = undefined; });
      addEventListener("webglcontextlost", beginAnew, { capture: true });
      for (const kind of ["pointerdown", "pointermove", "keydown", "wheel"]) addEventListener(kind, (event) => (kind !== "pointermove" || event.buttons || event.pointerType === "mouse") && film.touched(), { capture: true, passive: true });
      if (renderer) await prepare(renderer);
      requestAnimationFrame(frame);
    },
  };

  function fit() {
    film.W = innerWidth;
    film.H = innerHeight;
    film.isTall = innerWidth < innerHeight * 0.95;
    film.ratio = ratio;
    resize({ W: film.W, H: film.H, ratio });
    if (film.paused) paint(0);
  }
  function paint(dt) {
    draw(dt);
    if (!film.isBlind) for (const layer of film.layers) layer(film);
  }
  /** Goes once through the whole picture without drawing it: whatever would be drawn is only compiled. Then waits until the card is done. */
  async function prepare(renderer) {
    const { render, debug } = renderer;
    debug.checkShaderErrors = false;
    renderer.render = (scene, camera) => renderer.compile(scene, camera);
    try {
      draw(0);
    } finally {
      renderer.render = render;
      renderer.setRenderTarget(null);
    }
    const latest = performance.now() + 6000;
    while (performance.now() < latest && !renderer.info.programs.every((one) => one.isReady())) await new Promise((next) => setTimeout(next, 30));
  }
  function tick(dt) {
    film.time += dt;
    film.idle += dt;
    const now = running;
    running = [];
    for (const one of now) {
      one.t += dt;
      if (one.test) {
        const isTrue = Boolean(one.test());
        if (isTrue || one.t >= one.seconds) one.done(isTrue);
        else running.push(one);
        continue;
      }
      one.fn(one.seconds > 0 ? clamp(one.t / one.seconds) : 1, one.t);
      if (one.t >= one.seconds) one.done();
      else running.push(one);
    }
    step(dt, film.time);
  }
  /**
   * A slow machine gets fewer pixels until it keeps up. The middle frame of thirty, or of most of a second, counts, so that one hitch does not blur the film.
   * Where fewer pixels do not help, because the screen only shows thirty pictures a second or the work is elsewhere, they come back.
   */
  function measure(seconds) {
    if (isHeld || seconds > 0.4) return;
    counted += seconds;
    if (frames.push(seconds) < 30 && (frames.length < 9 || counted < 0.8)) return;
    const usual = frames.sort((a, b) => a - b)[frames.length >> 1];
    frames = [];
    counted = 0;
    if (tried && usual > tried.usual * 0.9) {
      // A screen shows a picture only at its beat, so the first step can be too short to be seen. The second one decides.
      if (tried.isAgain || ratio <= lowest) {
        ratio = tried.ratio;
        isHeld = true;
      } else {
        tried.isAgain = true;
        ratio = Math.max(lowest, ratio * 0.65);
      }
      fit();
    } else if (usual > 0.026 && ratio > lowest) {
      tried = { ratio, usual };
      ratio = Math.max(lowest, ratio * clamp(Math.sqrt(0.018 / usual), 0.5, 0.85));
      fit();
    } else tried = undefined;
  }
  function frame(now) {
    if (film.paused || document.hidden) {
      before = undefined;
      requestAnimationFrame(frame);
      return;
    }
    // Under load a display second can contain substantially less than
    // one second of audio. Let the sound finish. The graphics quality
    // controller still needs the actual time between display frames.
    const wall = before === undefined ? 0 : (now - before) / 1000;
    const sample = audio?.state === "running" ? Math.round(audio.currentTime * audio.sampleRate) : undefined;
    // A held animation frame is a still, even if an audio device
    // continues to play. The preview camera advances it with run().
    const synced = wall > 0 && sample !== undefined && previousSample !== undefined;
    const passed = synced ? Math.max(0, sample - previousSample) / audio.sampleRate : Math.max(0, wall);
    previousSample = sample;
    before = now;
    if (wall > 0) measure(wall);
    // A slow machine shows fewer pictures, but the film takes as long as everywhere: the narrator does not wait.
    const span = Math.min(2, passed);
    const steps = Math.ceil(span / 0.05) || 1;
    for (let i = 0; i < steps; i++) tick(span / steps);
    if (!film.deferPaint) paint(Math.min(0.05, passed));
    requestAnimationFrame(frame);
  }
  return film;
}
