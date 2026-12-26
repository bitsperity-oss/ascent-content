// In one sitting, hands free. Count neighbours before and after the birds spread out.
export default async function ({ page, work, snap, size }) {
  const ask = (code) => work.evaluate(code);
  await work.waitForFunction(() => globalThis.film, undefined, { timeout: 60000 });
  page.setDefaultTimeout(60000);
  await ask("{ const real = requestAnimationFrame, now = performance.now(); globalThis.requestAnimationFrame = draw => real(() => draw(now)); }");
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    if (!what) return;
    await page.waitForTimeout(435);
    await snap(what);
  };
  const until = async (what, test, most = 40) => {
    for (let t = 0; t < most; t += 0.75) {
      if (await work.evaluate(test)) return;
      await run(0.75);
    }
    throw new Error(`${size}: this never came: ${what}. Act: ${await work.evaluate(() => film.state.act)}, line: ${await work.evaluate(() => document.getElementById("together-line").textContent)}`);
  };
  const line = (key) => 'document.querySelector("#together-line.shown")?.dataset.key === "' + key + '"';

  await until("the page", () => film.state.isReady);
  await run(1.5, "01-page");
  await until("a second line", line("forget"));
  await run(1.5, "02-forget");
  await until("the starlings", () => film.tears[2].open > 0.95);
  await run(3, "03-starlings");
  await until("the same observers", line("reach"));
  await run(2.1, "04-reach");
  await until("the fixed radius", () => film.birds.zone > 0.95);
  if (!(await ask(() => film.birds.sample.fixed.length === 7))) throw new Error("Seven neighbours within reach at first");
  await run(0.36, "05-radius");
  if (!(await ask(() => film.birds.sample.count === 7))) throw new Error("Initial seven missing in the frame");
  await until("the flock stretches", () => film.birds.stretch === 1);
  if (!(await ask(() => film.birds.sample.fixed.length === 2 && film.birds.sample.count === 2))) throw new Error("Two neighbours stay in range");
  await run(0.21, "06-two");
  await until("seven neighbours", () => film.birds.reach === 1);
  if (!(await ask(() => film.birds.sample.nearest.length === 7 && film.birds.sample.count === 7))) throw new Error("Seven neighbours in a bigger circle");
  await run(0.65, "07-seven");
  await until("the observations over Rome", () => film.birds.research > 0.94);
  await run(0.3, "08-rome");
  await until("the turn", line("turn"));
  await run(3.55, "09-turn");
  await until("the rings", () => film.state.focus === 3);
  await run(1.7, "10-rings");
  await run(1.63, "10b-orbits");
  await until("the others", () => film.tears[4].open > 0.6);
  await run(0.5, "11-others");
  await until("the seed", () => film.tears[5].open > 0.9);
  await run(1.87, "12-all-open");
  await until("the observation", () => film.state.act === "ask" && film.state.typed > 7);
  await run(0.85, "13-writing");
  await until("the leaf", () => film.state.isWritten);
  if (!(await ask(() => film.state.answer === film.words.of("ask").split(". ")[1]))) throw new Error("Nothing on the riverbank");
  await run(0.35, "14-observation");
  await until("the lines", line("line"));
  await run(2.5, "15-lines");
  await until("the mountain", () => film.mountain.rise.value > 0.6);
  await run(1, "16-rise");
  await until("the lights", () => film.state.act === "climb");
  await run(3.5, "17-ascent");
  for (const [i, name] of ["18-one", "19-two", "20-three"].entries()) {
    await until(name, `document.querySelector("#together-steps [aria-current]") === document.querySelectorAll("#together-steps li")[${i}] && film.trip.climb > ${i + 1.6}`);
    await run(1.5, name);
  }
  await until("the top", () => film.trip.climb > 5.7);
  await run(0.5, "21-top");
  await until("the dark place", () => film.state.act === "dark");
  await run(3, "22-dark");
  await until("the light", line("yours"));
  await run(1.5, "23-yours");
  await until("the sentence to take home", line("take"));
  await run(1.5, "24-take-home");
  await until("the end", () => film.state.isOver || film.words.isOver, 40);
  await run(1, "25-end");
  console.log(size + " in " + Math.round(await ask(() => film.time)) + " seconds");
  await work.click("#together-ask");
  await page.waitForTimeout(470);
  await snap("26-truth");
}
