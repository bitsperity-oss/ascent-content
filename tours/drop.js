/** Pulls the years through by hand, tries to widen the river, waits for the last drop, sees its ring go ashore and splits one coin. */
export default async function ({ page, work, snap, drag, size }) {
  await work.waitForFunction(() => globalThis.film);
  const { width, height } = page.viewportSize();
  const now = () => work.evaluate(() => ({ act: film.state.act, epoch: film.state.epoch, level: film.world.level.value, forced: film.river.forced, raise: film.crowd.raise.value, ring: film.state.ring, splits: film.state.splits, halved: film.voice.river, line: document.querySelector("#together-line.shown")?.textContent }));
  const run = (seconds) => work.evaluate((s) => film.run(s), seconds);
  /** Runs ahead until it is so, or fails. */
  const until = async (test, seconds, what, stride = 0.5) => {
    for (let t = 0; t < seconds; t += stride) {
      const state = await now();
      if (test(state)) return state;
      await run(stride);
    }
    throw new Error(`${what} did not happen: ${JSON.stringify(await now())}`);
  };
  const look = async (name) => {
    await page.waitForTimeout(150);
    const [under, over] = await work.evaluate(() => [film.water.signIs.value > 0.3 && !film.state.isNear ? film.signUnder() : 0, document.querySelector("#together-line.shown")?.getBoundingClientRect().top ?? Infinity]);
    if (under > over) throw new Error(`${name}: the line begins at ${Math.round(over)}, the number ends at ${Math.round(under)}`);
    await snap(name);
  };
  const pull = () => drag({ x: width * 0.72, y: height * 0.35 }, { x: width * 0.2, y: height * 0.45 });

  if (size === "sharp") {
    // The picture on the outside: the ring between the shores, without a word.
    await until(({ ring }) => ring > 0.7, 170, "The ring", 0.4);
    await run(1.5);
    await snap("preview", { style: "p, button { visibility: hidden }" });
    return;
  }

  await until(({ act }) => act === "pull", 8, "The beginning");
  await run(1);
  await look("01-roar");
  const before = await now();
  for (let i = 0; i < 12 && (await now()).epoch < 1; i++) await pull(), await run(0.4);
  const half = await until(({ epoch }) => epoch >= 1, 1, "The first halving by hand");
  if (half.halved !== 0.5 || half.level <= before.level + 20) throw new Error(`The river is not half, or the lake did not rise: ${JSON.stringify(half)}`);
  for (const i of [1, 2, 3]) await run(0.55), await look(`02-half-${i}`);
  await until(({ epoch }) => epoch >= 4, 40, "Four halvings");
  await run(3);
  await look("03-2024");
  await until(({ line }) => /here|Hier/.test(line ?? ""), 20, "Being here");
  await run(4);
  await look("04-here");
  const lake = await until(({ act }) => act === "pry", 15, "The rock");
  await run(1.6);
  // Pull the rock apart, by hand. It gives way, nobody goes along, it closes, and the lake is as high as before.
  await drag({ x: width * 0.5, y: height * 0.35 }, { x: width * 0.98, y: height * 0.35 });
  const wide = await until(({ forced }) => forced > 0.6, 6, "The rock giving way", 0.2);
  await run(1.5);
  await look("05-pry");
  await until(({ forced, raise }) => forced < 0.02 && raise > 0.9, 10, "The rock closing");
  if (Math.abs((await now()).level - lake.level) > 0.5 || wide.epoch !== lake.epoch) throw new Error("The lake took water that nobody agreed to");
  await run(0.8);
  await look("06-nobody");
  await until(({ act }) => act === "pull", 40, "Going on");
  await until(({ epoch }) => epoch >= 7, 30, "The thread");
  await look("07-thread");
  await until(({ epoch }) => epoch >= 20.2, 40, "Two thousand one hundred");
  await run(1);
  await look("08-pearls");
  await until(({ act }) => act === "up", 40, "The end of time");
  await run(6.5);
  await look("09-wall");
  await until(({ act }) => act === "drop", 15, "The edge");
  await run(12.2);
  await page.keyboard.press("Space");
  await look("10-drop");
  await until(({ act }) => act === "above", 15, "Letting go", 0.25);
  await run(2.4);
  await look("11-falls");
  await until(({ ring }) => ring > 0.7, 12, "The ring", 0.2);
  for (const [i, wait] of [[1, 0], [2, 1.5], [3, 1.6], [4, 2.4]]) await run(wait), await look(`12-ring-${i}`);
  await until(({ line }) => /hear|hört/.test(line ?? ""), 15, "The line");
  await run(1);
  await look("13-heard");
  await until(({ line }) => /21/.test(line ?? ""), 20, "The name");
  await run(1);
  await look("14-name");
  await until(({ act }) => act === "split", 15, "The one coin");
  for (let i = 0; i < 4; i++) await (size.startsWith("phone") ? page.touchscreen.tap(width / 2, height * 0.4) : page.mouse.click(width / 2, height * 0.4));
  await run(1);
  const { splits } = await now();
  if (splits < 4) throw new Error(`Four touches split it ${splits} times`);
  await look("15-split-4");
  for (let i = 0; i < 8; i++) await page.keyboard.press("Enter");
  await run(1.2);
  await look("16-split-12");
  await until(({ act }) => act === "end", 25, "A hundred million");
  await run(0.6);
  await look("17-million");
  await run(3.5);
  await look("18-everybody");
  await until(({ act }) => act === "over", 40, "The end");
  await run(1);
  await (await work.waitForSelector("#together-ask")).click();
  await page.waitForTimeout(400);
  if (!(await work.$("#together-truth[open]"))) throw new Error("What was real does not open");
  await look("19-real");
}
