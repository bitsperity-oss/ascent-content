/** Sings with the beeping microphone and the hand, or after a no with the hand and the keys, until the whole sky sings. */
export default async function ({ page, work, snap, size }) {
  await work.waitForFunction(() => globalThis.night);
  const now = () => work.evaluate(() => night.now);
  const until = async (test, seconds, what) => {
    for (let i = 0; i < seconds * 10; i++) {
      const state = await now();
      if (test(state)) return state;
      await page.waitForTimeout(100);
    }
    const { notes, ...state } = await now();
    throw new Error(`${what} did not happen: ${JSON.stringify({ ...state, notes: notes.map((one) => one.length) })}`);
  };
  const { width, height } = page.viewportSize();
  await page.waitForTimeout(4200);
  await snap("1-begin");

  await work.click("#ear");
  await page.waitForTimeout(1500);
  const { isListening } = await now();
  if (isListening) {
    await until(({ state }) => state === "singing", 8, "Hearing the microphone");
    await until(({ songs }) => songs === 1, 14, "The song of the microphone");
    await snap("2-heard");
  } else {
    await snap("2-hand");
  }
  const quiet = () => until(({ state }) => state === "quiet", 25, "The end of the answer");

  // One curve with the hand, drawn as slowly as somebody sings.
  const draw = async (points, name) => {
    const at = (x, y) => ({ x: x * width, y: y * height });
    const all = [];
    for (let i = 0; i < points.length - 1; i++) for (let k = 0; k < 8; k++) all.push(at(points[i][0] + ((points[i + 1][0] - points[i][0]) * k) / 8, points[i][1] + ((points[i + 1][1] - points[i][1]) * k) / 8));
    // `drag` is done after an eighth of a second, and a song needs time.
    const line = size.startsWith("phone") ? await page.context().newCDPSession(page) : undefined;
    const touch = (type, touchPoints) => line.send("Input.dispatchTouchEvent", { type, touchPoints });
    if (line) await touch("touchStart", [all[0]]);
    else {
      await page.mouse.move(all[0].x, all[0].y);
      await page.mouse.down();
    }
    for (const [i, point] of all.entries()) {
      await (line ? touch("touchMove", [point]) : page.mouse.move(point.x, point.y));
      await page.waitForTimeout(45);
      if (i === Math.floor(all.length * 0.8)) await snap(name);
    }
    await (line ? touch("touchEnd", []) : page.mouse.up());
  };
  const start = (await now()).songs;
  const hand = async (points, name) => {
    const { songs } = await now();
    await draw(points, name);
    await until((state) => state.songs === Math.min(4, songs + 1) || state.state === "answering", 4, "A song of the hand");
  };
  if (isListening) {
    // The microphone would go on beeping into the song, so the hand has to be quicker.
    await until(({ state }) => state === "answering", 5, "The answer");
    await quiet();
  }
  await hand([[0.1, 0.6], [0.24, 0.46], [0.38, 0.52], [0.52, 0.36], [0.7, 0.44], [0.9, 0.5]], "3-hand");
  await until(({ state }) => state === "answering", 5, "The answer");
  await page.waitForTimeout(1300);
  await snap("4-answer");
  const { songs } = await now();
  if (songs <= start) throw new Error("The hand left no song");
  if (!isListening) {
    // The microphone goes on by itself. Without it the hand sings again, and then the keys.
    await quiet();
    await hand([[0.88, 0.62], [0.7, 0.5], [0.55, 0.58], [0.35, 0.42], [0.15, 0.38]], "4-second");
    await until(({ state }) => state === "answering", 5, "The second answer");
    await quiet();
    await work.focus("canvas");
    for (const key of ["a", "d", "g", "h", "g", "k", "j", "g"]) {
      await page.keyboard.down(key);
      await page.waitForTimeout(430);
      await page.keyboard.up(key);
      await page.waitForTimeout(30);
    }
    await snap("5-keys");
    if (size === "sharp") {
      await work.evaluate(() => night.sharpen());
      await page.waitForTimeout(7500);
      return void (await snap("preview", { style: "p, button { visibility: hidden }" }));
    }
  }
  // With songs from a comment the sky was full before.
  if (!(await now()).isWhole) await until(({ bloom }) => bloom > 0.35, 40, "The whole sky");
  await page.waitForTimeout(3600);
  await snap("6-chorus");
  await until(({ isFinished }) => isFinished, 60, "The end");
  await snap("7-after");
  const before = await work.evaluate(() => localStorage.getItem("sky"));
  if (!before?.startsWith("sky-")) throw new Error("Nothing was kept");
  if (before.length > 200) throw new Error(`Too long for a bookmark: ${before.length}`);
  await page.reload();
  work = await (await page.waitForSelector("iframe")).contentFrame();
  await work.waitForFunction(() => globalThis.night?.now.songs > 0);
  if ((await work.evaluate(() => localStorage.getItem("sky"))) !== before) throw new Error("The songs are not as they were left");
  await page.waitForTimeout(3500);
  await snap("8-back-again");
}
