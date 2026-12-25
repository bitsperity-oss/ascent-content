/** Plays the film as somebody who reaches in, writes an answer and lights the dark place. MOMENT=idle: as somebody who only watches. */
export default async function ({ page, work, snap, size }) {
  const isIdle = process.env.MOMENT === "idle";
  await work.waitForFunction(() => globalThis.film, undefined, { timeout: 60000 });
  page.setDefaultTimeout(60000);
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    await page.waitForTimeout(120);
    if (what) await snap(what);
  };
  const until = async (what, test, most = 40) => {
    for (let t = 0; t < most; t += 0.5) {
      if (await work.evaluate(test)) return;
      await run(0.5);
    }
    throw new Error(`${size}: this never came: ${what}. Act: ${await work.evaluate(() => film.state.act)}, line: ${await work.evaluate(() => document.getElementById("together-line").textContent)}`);
  };
  const { width, height } = page.viewportSize();
  const press = (x, y) => (size.startsWith("phone") ? page.touchscreen.tap(x * width, y * height) : page.mouse.click(x * width, y * height));
  const line = (key) => `document.getElementById("together-line").classList.contains("shown") && document.getElementById("together-line").textContent === film.words.of("${key}")`;

  await until("the page", () => film.state.isReady);
  await run(1.5, "01-page");
  await until("a second line", line("forget"));
  await run(1.5, "02-forget");
  await until("the starlings", () => film.tears[2].open > 0.95);
  await run(3, "03-starlings");
  await until("the invitation", line("reach"));
  if (!isIdle) {
    await page.mouse.move(width * 0.7, height * 0.35);
    await press(0.7, 0.35);
  }
  await run(2.5, "04-reach");
  await until("the others", () => film.tears[4].open > 0.6);
  await run(0.5, "05-others");
  await until("the seed", () => film.tears[5].open > 0.9);
  await run(4, "06-all-open");
  await until("the question", () => film.state.isAsked);
  await run(1, "07-question");
  if (!isIdle) {
    await press(0.5, 0.55);
    await page.keyboard.type("How to whistle with two fingers", { delay: 5 });
    if (!(await work.evaluate(() => document.querySelector("#answer").value.length > 20))) throw new Error("The page does not listen");
    await run(0.5, "08-answer");
    await page.keyboard.press("Enter");
  }
  await until("the lines", line("line"));
  await run(2.5, "09-lines");
  await until("the mountain", () => film.mountain.rise.value > 0.6);
  await run(1, "10-rise");
  await until("the lights", () => film.state.act === "climb");
  await run(3.5, "11-ascent");
  for (const [i, name] of ["12-one", "13-two", "14-three"].entries()) {
    await until(name, `document.querySelector("#together-steps [aria-current]") === document.querySelectorAll("#together-steps li")[${i}] && film.trip.climb > ${i + 1.6}`);
    await run(1.5, name);
  }
  await until("the top", () => film.trip.climb > 5.7);
  await run(0.5, "15-top");
  await until("the dark place", () => film.state.act === "dark");
  await run(3, "16-dark");
  if (!isIdle) await press(0.5, await work.evaluate(() => film.onScreen(0, 0, 8.1 * 40).y / film.H).catch(() => 0.45));
  await until("the light", line("yours"));
  await run(1.5, "17-yours");
  await until("the sentence to take home", line("take"));
  await run(1.5, "18-take-home");
  await until("the end", () => film.state.isOver || film.words.isOver, 40);
  await run(0.5, "19-end");
}
