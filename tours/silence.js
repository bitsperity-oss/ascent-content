/**
 * Hears that every voice is there, puts windows out like somebody who wants quiet, sees them come back, puts out the child's window too, and hears the choir return.
 * On the phone held sideways it lets the child's window burn.
 */
export default async function ({ page, work, snap, size }) {
  await work.waitForFunction(() => globalThis.film);
  await page.waitForTimeout(700);
  await snap("0-star");
  await work.waitForFunction(() => film.music.ready, null, { timeout: 60000 });
  // From here only the tour moves the clock: on a slow machine the film would go on while a picture is taken.
  await work.evaluate(() => (globalThis.requestAnimationFrame = () => 0));
  if (!(await work.evaluate(() => film.music.isComplete))) throw new Error("A voice is missing");
  if (size !== "sharp") await work.evaluate(() => film.sharpen(1));
  const run = (seconds) => work.evaluate((seconds) => film.run(seconds), seconds);
  const now = () => work.evaluate(() => ({ film: film.act, act: film.state.act, lit: film.lit().length, all: film.early.length, taps: film.state.taps, carried: film.state.carried, rows: film.state.rows, z: film.eye.z, heat: film.music.heat, isOver: Boolean(film.words.isOver) }));
  const must = async (test, what) => {
    const state = await now();
    if (!test(state)) throw new Error(`${what} did not happen: ${JSON.stringify(state)}`);
    return state;
  };
  const until = async (test, seconds, what, step = 0.5) => {
    for (let t = 0; t < seconds; t += step) {
      if (test(await now())) return now();
      await run(step);
    }
    throw new Error(`${what} did not happen: ${JSON.stringify(await now())}`);
  };
  const isTouch = size.startsWith("phone");
  const touch = (at) => (isTouch ? page.touchscreen.tap(at.x, at.y) : page.mouse.click(at.x, at.y));
  /** Points at a window that is lit, as it is seen. */
  const aim = () => work.evaluate(() => {
    const house = film.lit()[Math.floor(Math.random() * film.lit().length)];
    return house && film.onScreen(house.x, house.y + 0.58 * house.size, house.z);
  });
  await run(4.6);
  await snap("1-she-sings");
  await until(({ act }) => act === "fight", 9, "The valley");
  await run(1.6);
  await snap("2-valley");
  const before = await now();
  await touch(await aim());
  await page.waitForTimeout(250);
  await must(({ taps, lit }) => taps === before.taps + 1 && lit === before.lit - 1, "A window going out under the hand");
  if (!isTouch) {
    const { taps } = await now();
    await page.keyboard.press("Space");
    await page.waitForTimeout(250);
    await must((state) => state.taps === taps + 1, "The space bar putting a window out");
  }
  // From here fast, with a restless hand.
  const rush = (seconds) => work.evaluate(async (seconds) => {
    for (let t = 0; t < seconds; t += 0.25) {
      const lit = film.lit();
      if (lit.length) film.press(lit[Math.floor(Math.random() * lit.length)]);
      await film.run(0.25);
    }
  }, seconds);
  // One of them takes the song to the next window, and we are close to it.
  const shot = () => work.evaluate(() => ({ isShot: film.state.isShot, isOpen: Boolean(film.state.shotOf?.isOpen), z: film.eye.z }));
  const untilShot = async (test, seconds, what) => {
    for (let t = 0; t < seconds; t += 0.2) {
      if (test(await shot())) return;
      await run(0.2);
    }
    throw new Error(`${what} did not happen: ${JSON.stringify(await shot())}`);
  };
  for (let i = 0; i < 12 && !(await shot()).isShot; i++) await rush(0.5);
  await untilShot(({ isShot }) => isShot, 4, "Somebody taking the song");
  await run(2.4);
  await snap("3a-takes");
  await run(1.5);
  await snap("3b-runs");
  await untilShot(({ isOpen }) => isOpen, 6, "The next window opening");
  await run(1.7);
  await snap("3c-opens");
  const at = await work.evaluate(() => { const house = film.state.shotOf; return film.onScreen(house.x, house.y + 0.58 * house.size, house.z); });
  await touch(at);
  await page.waitForTimeout(250);
  if ((await shot()).isOpen) throw new Error("That window did not go out under the hand");
  await untilShot(({ isShot }) => !isShot, 4, "Two of them carrying it on");
  await run(1.1);
  await snap("3d-two");
  await until(({ carried }) => carried > 2, 8, "The song being carried on");
  await rush(8);
  const loud = await must(({ lit, all }) => lit > all * 0.4, "The song growing under the blows");
  if (loud.heat < 0.6) throw new Error("The hand does not drum");
  await snap("4-drum");
  for (let i = 0; i < 24 && (await now()).act === "fight"; i++) await rush(2);
  await must(({ act, lit }) => act === "one" && lit === 0, "The last window");
  await run(3);
  await snap("5-one-is-left");
  await run(3.4);
  await snap("6-child");
  const isSpared = size === "phone-side";
  if (isSpared) await until(({ act }) => act === "still", 14, "Letting the window burn");
  else await touch(await work.evaluate(() => film.childAt()));
  if (!isSpared) await until(({ act }) => act === "still", 3, "The child's window going out");
  await run(isSpared ? 0.8 : 2.4);
  await snap("7-quiet");
  if (!isSpared) {
    await run(5.2);
    await snap("8-one-window");
    await until(({ lit }) => lit === 1, 9, "Somebody opening a window");
    await run(0.5);
    await snap("9-again");
  }
  await until(({ film, act }) => film === "turn" && act === "choir", 12, "The choir");
  await run(1.0);
  await snap("a-choir");
  await run(4);
  await snap("b-rows");
  await run(3.2);
  await snap("c-rows");
  await until(({ rows }) => rows === 8, 6, "The mountains standing up");
  await run(4.6);
  await snap("d-all");
  if (size === "sharp") {
    await work.evaluate(() => film.sharpen(2));
    await page.waitForTimeout(1500);
    return void (await snap("preview", { style: "#together-line, #together-sound { visibility: hidden }", clip: { x: 0, y: 0, width: 1280, height: 720 } }));
  }
  await run(8);
  await snap("e-no");
  await until(({ film }) => film === "leave", 14, "The way back");
  // She has to stay whole in the picture on the whole way back.
  for (let i = 0; i < 16; i++) {
    await run(0.5);
    const { box, W } = await work.evaluate(() => ({ box: film.singerBox(), W: film.W }));
    if (box.left < 0 || box.right > W || box.top < 0) throw new Error(`Amara is cut off on the way back: ${JSON.stringify(box)} of ${W}`);
    if (i === 7) await snap("f-back");
  }
  await snap("g-both");
  await until(({ isOver }) => isOver, 20, "The end", 1);
  const ask = await work.$("#together-ask");
  await ask.click();
  await page.waitForTimeout(500);
  await snap("h-truth");
}
