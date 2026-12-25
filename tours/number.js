/**
 * Stirs, taps, pulls the number through, falls out, falls in. PART picks one piece, Q shows single heights.
 * With --spot fall, beach or hand it begins there.
 */
export default async function ({ page, work, snap, drag, size }) {
  await work.waitForFunction(() => globalThis.film?.isReady, null, { timeout: 20000 });
  const state = () => work.evaluate(() => film.state());
  const run = (seconds, dt = 1 / 24) => work.evaluate(([s, dt]) => film.run(s, dt), [seconds, dt]);
  const until = async (test, most, what) => {
    for (let t = 0; t < most; t += 0.5) {
      if (test(await state())) return;
      await run(0.5);
    }
    throw new Error(`${what} did not happen: ${JSON.stringify(await state())}`);
  };
  const { width, height } = page.viewportSize();
  const at = (x, y) => ({ x: width * x, y: height * y });
  if (process.env.Q) {
    if (process.env.COUNT) console.log(await work.evaluate(() => { const gl = document.createElement("canvas").getContext("webgl2"); return gl.getParameter(gl.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL); }));
    // From here on the film stands still.
    await work.evaluate(() => { film.during = film.until = film.wait = () => new Promise(() => {}); });
    await run(8);
    await work.evaluate(() => { for (const one of document.querySelectorAll("body *")) if (!one.querySelector("canvas") && one.tagName !== "CANVAS") one.style.opacity = 0; });
    for (const q of process.env.Q.split(",")) {
      await work.evaluate(([q, speed]) => { film.sharpen(devicePixelRatio); film.still = { q: Number(q), key: 1, palm: 1, day: 1, lamp: 0, speed }; }, [q, Number(process.env.SPEED ?? 0)]);
      await page.waitForTimeout(350);
      if (process.env.COUNT) {
        const count = await work.evaluate(() => new Promise((done) => {
          let n = 0;
          const from = performance.now();
          const next = () => (++n, performance.now() - from > 700 ? done(Math.round((n * 1000) / (performance.now() - from))) : requestAnimationFrame(next));
          requestAnimationFrame(next);
        }));
        console.log(`  ${q}: ${count} pictures a second`);
      }
      await snap(process.env.NAME ?? `q${q}`);
    }
    return;
  }
  const part = process.env.PART ?? "all";
  if (part === "idle") {
    // Nobody does anything: the film has to go to its end by itself.
    await until(({ isOver }) => isOver, 260, "The end without a hand");
    const { hasKey } = await state();
    if (!hasKey) throw new Error("No key was drawn");
    console.log(`  over after ${Math.round(await work.evaluate(() => film.time))} seconds`);
    return;
  }
  if (part === "keys") {
    // Without a mouse: arrows stir and pull, Enter picks.
    const press = async (key, seconds) => {
      await page.keyboard.down(key);
      await run(seconds);
      await page.keyboard.up(key);
    };
    await until(({ act }) => act === "stir", 12, "The sand");
    for (const key of ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft"]) await press(key, 0.8);
    if ((await state()).stirred < 5) throw new Error("The arrows do not stir the sand");
    await until(({ act }) => act === "seek", 30, "The search");
    await run(1.5);
    await press("Enter", 0.2);
    await until(({ act }) => act === "number", 30, "The number");
    await press("ArrowRight", 3);
    if ((await state()).at < 15) throw new Error("The arrows do not pull the number");
    await until(({ act }) => act === "fall", 30, "The fall");
    await run(3);
    await press(" ", 3);
    const { q } = await state();
    if (q < 1) throw new Error("The space bar does not pull");
    return;
  }
  const isPart = (name) => part === "all" || part === name;
  await work.evaluate(() => film.sharpen(devicePixelRatio > 1 ? 1.5 : 1));
  const from = await work.evaluate(() => film.act);
  if (from === "open" && isPart("open")) {
    for (const t of [0.9, 1.0, 0.7, 0.5, 0.5, 0.8]) { await run(t); await snap(`a-open-${(await work.evaluate(() => film.time)).toFixed(1)}`); }
  }
  if (from === "open") {
    await until(({ act }) => act === "stir", 12, "The sand");
    if (isPart("stir") || isPart("open")) {
      for (let i = 0; i < 5; i++) {
        await drag(at(0.42 + 0.03 * i, 0.5), at(0.58 - 0.02 * i, 0.38 + 0.03 * i));
        await run(0.2);
        if (i === 2) await snap("b-stir");
      }
      if ((await state()).stirred < 10) throw new Error("The hand does not stir the sand");
    }
    await work.evaluate(() => { film.finger.long = 200; });
    await until(({ hasKey }) => hasKey, 6, "The key");
    if (isPart("stir") || isPart("seek")) { await run(0.9); await snap("c-many"); await run(1.2); await snap("c-few"); await run(3.6); await snap("c-mine"); }
    await until(({ act }) => act === "seek", 14, "The search");
    await run(1.6);
    for (let i = 0; i < 4; i++) {
      const spot = at(0.42 + 0.05 * i, 0.47 + 0.02 * (i % 2));
      await page.mouse.click(spot.x, spot.y);
      await run(0.25);
      if (i === 1 && isPart("seek")) await snap("d-seek");
      await run(1.2);
    }
    await until(({ act }) => act === "number", 10, "The number");
    if (isPart("seek")) {
      await run(1.4); await snap("e-number-1");
      await drag(at(0.8, 0.4), at(0.2, 0.4));
      await run(0.8); await snap("e-number-2");
      const { at: where } = await state();
      if (where < 1.5) throw new Error(`The number does not come along: ${where}`);
      await run(5); await snap("e-number-3");
      await run(3); await snap("e-number-4");
    }
  }
  if (!["turn", "in"].includes(from)) await until(({ act }) => act === "fall", 30, "The end of the number");
  if (isPart("fall")) {
    const shots = [0.6, 1.2, 1.2, 1.2, 1.5, 2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.4, 1.6, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5];
    for (const [i, t] of shots.entries()) {
      await run(t);
      const s = await state();
      if (s.act !== "fall") break;
      await snap(`f-fall-${String(i).padStart(2, "0")}`);
    }
  }
  await until(({ act }) => act === "turn", 80, "The fall out to the last beach");
  if (isPart("in")) {
    await run(4); await snap("g-enough");
    await run(5); await snap("g-nobody");
  }
  await until(({ act }) => act === "in", 20, "The fall in");
  if (isPart("in")) for (let i = 0; i < 9; i++) { await run(i ? 0.5 : 0.7); await snap(`h-in-${i}`); }
  await until(({ act }) => act === "home", 10, "The hand");
  if (isPart("in")) { await run(2.4); await snap("i-hand"); await run(5); await snap("i-key"); await run(5); await snap("i-gave"); }
  if (!isPart("end")) return;
  await run(18);
  await snap("j-end");
  await until(({ isOver }) => isOver, 20, "The end");
  await work.evaluate(() => document.querySelector("#together-ask").click());
  await page.waitForTimeout(1400);
  await snap("j-truth");
  const said = await work.evaluate(() => document.querySelector("#together-truth").innerText);
  if (!/[0-9a-f]{4}/.test(said)) throw new Error("The last page does not know the key");
}
