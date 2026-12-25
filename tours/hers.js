/** Leads Ida from door to door, stamps twelve envelopes, searches among the slips and waits for the snow. ACTS=turn,end looks at single acts only. */
export default async function ({ page, work, snap, drag, size }) {
  await work.waitForFunction(() => globalThis.film?.now, undefined, { timeout: 60000 });
  const now = () => work.evaluate(() => film.now());
  const run = (seconds) => work.evaluate((s) => film.run(s), seconds);
  const until = async (test, seconds, what, step = 0.25) => {
    for (let t = 0; t < seconds; t += step) {
      const state = await now();
      if (test(state)) return state;
      await run(step);
    }
    throw new Error(`${what} did not happen: ${JSON.stringify(await now())}`);
  };
  const at = (name, ...rest) => work.evaluate(([n, r]) => film[n](...r), [name, rest]);
  const tap = async ({ x, y }) => (size.startsWith("phone") ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
  const look = async (seconds, name) => {
    await run(seconds);
    await page.waitForTimeout(200);
    await snap(name);
  };

  // SPEED=walk,queue says how many pictures a second this machine shows, and how many pixels the film has kept.
  if (process.env.SPEED) {
    console.log(`  effort ${await work.evaluate(() => `${film.effort.toFixed(1)} ms, plain ${film.isPlain}`)}`);
    await until(({ act }) => act !== "opening", 12, "The opening");
    for (const act of process.env.SPEED.split(",")) {
      const said = await work.evaluate(async (name) => {
        film.jump(name);
        const next = () => new Promise((done) => requestAnimationFrame(done));
        for (const began = performance.now(); performance.now() - began < 5000; ) await next();
        let [count, began] = [0, performance.now()];
        while (performance.now() - began < 3000) { await next(); count++; }
        return `${name}: ${(count / 3).toFixed(0)} a second, ratio ${film.ratio.toFixed(2)}`;
      }, act);
      console.log(`  ${said}`);
    }
    return;
  }
  // ALONE=1 touches nothing: the film has to lead itself to the end.
  if (process.env.ALONE) {
    const acts = [];
    const { picks, slips } = await until(({ act, isOver }) => (acts.at(-1) !== act && acts.push(act), isOver), 300, "The end without a hand");
    const seconds = await work.evaluate(() => Math.round(film.time));
    if (slips !== 12 || picks < 1 || !(await at("isReal"))) throw new Error("Alone it left something out");
    return console.log(`  alone: ${acts.join(" ")}, ${seconds} seconds`);
  }
  if (process.env.ACTS) {
    await until(({ act }) => act !== "opening", 12, "The opening");
    const times = { walk: [2, 12, 18, 24], seen: [3, 7, 10], first: [2.5, 8, 14, 21], proof: [0.8, 3], queue: [2, 6, 12], snowfall: [2, 4], back: [2.5, 5.5, 9], search: [2, 9, 16], turn: [4, 5.8, 7.2, 9, 13, 18, 27], end: [2, 5, 14] };
    // Only the tour moves the clock now, so that fast moments can be looked at one by one.
    await work.evaluate(() => (globalThis.requestAnimationFrame = () => 0));
    for (const act of process.env.ACTS.split(",")) {
      const [name, own] = act.split(":");
      await work.evaluate((a) => film.jump(a), name);
      let t = 0;
      if (own === "stamp") {
        await until(({ isReady }) => isReady, 30, "The envelope", 0.1);
        await run(1);
        await work.evaluate(() => film.touch());
        for (const ms of [40, 80, 100, 120, 160, 220, 400, 520, 600, 700, 900, 1300, 2600]) {
          await work.evaluate((s) => film.run(s, 0.01), (ms - t) / 1000 - 0.001);
          await look(0, `${name}-stamp-${String(ms).padStart(4, "0")}`);
          t = ms;
        }
        continue;
      }
      for (const s of own ? own.split("/").map(Number) : times[name]) {
        await look(s - t, `${name}-${s}`);
        t = s;
      }
    }
    return;
  }

  if (size === "sharp") {
    // The preview: the seal in the wax, a little above the middle.
    await until(({ act }) => act !== "opening", 12, "The opening");
    await work.evaluate(() => film.jump("first"));
    await until(({ isReady }) => isReady, 30, "The first envelope");
    await tap(await at("wax"));
    await until(({ pressed }) => pressed === 1, 3, "The first seal");
    await run(2.4);
    await work.evaluate(() => {
      globalThis.requestAnimationFrame = () => 0;
      film.sharpen();
      film.blank();
      const at_ = (...p) => film.desk.camera.position.clone().set(...p);
      film.near.set({ at: at_(0.30, 2.15, 2.35), to: at_(0.03, 0.1, 0.42), fov: 34, focus: 3.0, open: 0.5 });
      return film.run(0.02);
    });
    await page.waitForTimeout(900);
    return void (await snap("preview", { style: "p, button { visibility: hidden !important }" }));
  }

  await look(0.9, "01-star");
  await until(({ act }) => act === "walk", 12, "The opening");
  await look(1.2, "02-snow");
  for (const [i, door] of ["doctor", "law", "night", "shoes"].entries()) {
    const from = await work.evaluate(() => { const p = film.door("doctor"); return { x: p.x, y: p.y + 60 }; });
    await drag(from, await at("door", door));
    await until(({ visits }) => visits > i, 16, `The visit at ${door}`);
    if (i % 2) await look(1.2, `03-visit-${door}`);
  }
  if ((await work.evaluate(() => film.walk.path.length)) < 20) throw new Error("She left no prints");
  await until(({ act }) => act === "seen", 6, "The look at the prints");
  await look(3.4, "04-prints");
  await look(6.4, "05-seen");
  await until(({ act }) => act === "first", 12, "The office");
  await look(2.6, "06-office");
  await look(5, "07-inside");
  await until(({ isReady }) => isReady, 16, "The first envelope");
  await look(0.8, "08-wax");
  await tap(await at("wax"));
  await until(({ hits }) => hits === 1, 2, "The first stamp", 0.05);
  await until(({ pressed }) => pressed === 1, 3, "The first seal");
  await look(2, "09-sealed");
  await until(({ act }) => act === "proof", 12, "Outside");
  await look(2.6, "10-hers");
  await until(({ act }) => act === "queue", 12, "The queue");
  for (let i = 0; i < 160 && (await now()).act === "queue"; i++) {
    const { wax, phase } = await now();
    // In turn by hand and with the space bar.
    if (wax && phase === "rest") await (i % 2 && !size.startsWith("phone") ? page.keyboard.press("Space") : tap(await at("wax")));
    if (i === 14 || i === 34) await snap(`11-queue-${i}`);
    await run(0.25);
  }
  await until(({ pressed, slips }) => pressed === 12 && slips === 12, 6, "Twelve envelopes");
  await until(({ act }) => act === "snowfall", 8, "The snow");
  await look(1.6, "12-tracks");
  await look(3.2, "13-snowfall");
  await until(({ checked }) => checked === 12, 25, "The check of the slips");
  if (!(await at("isReal"))) throw new Error("Not every slip carries the real seal");
  // The riddle has to be honest: no number of the book may stand on a slip.
  const isHonest = await work.evaluate(() => {
    const slips = JSON.stringify(film.bag().slips.map(({ secret, seal }) => [secret, seal.toHex(true)]));
    return film.book.every(({ number }) => !slips.includes(number.slice(2)));
  });
  if (!isHonest) throw new Error("A slip gives away its envelope");
  await until(({ isFree }) => isFree, 12, "The search");
  await run(1.5);
  await drag(await at("slip", 1), await at("slip", 6));
  await look(0.8, "14-search");
  for (const i of [6, 3, 8]) {
    const { picks } = await now();
    if (i === 3) await work.locator("#hands button:not([hidden])").nth(i).focus().then(() => page.keyboard.press("Enter"));
    else await tap(await at("slip", i));
    await until((state) => state.picks > picks, 2, "The picking of a slip", 0.1);
    if (i === 6) await look(1.7, "15-perhaps");
    await until(({ lifted }) => lifted < 0, 8, "Laying it back");
  }
  await until(({ act }) => act === "turn", 16, "The turn");
  await look(3, "16-yourself");
  await look(3.2, "17-roof");
  await look(5.4, "18-untouched");
  await look(7.2, "19-night");
  await until(({ act }) => act === "end", 20, "The window");
  await look(4.4, "20-cashu");
  await look(8, "21-window");
  await until(({ isOver }) => isOver, 40, "The end");
  await page.waitForTimeout(1500);
  await snap("22-end");
  await work.click("#together-ask");
  await page.waitForTimeout(500);
  await snap("23-truth");
}
