export default async function ({ page, work, snap, size }) {
  const must = (is, what) => {
    if (!is) throw new Error(`${size}: ${what}`);
  };
  const ready = async () => {
    work = await (await page.waitForSelector("iframe")).contentFrame();
    await work.waitForFunction(() => globalThis.stage, undefined, { timeout: 90000 });
    // From here on the film moves only when the tour runs it, however slow the machine is.
    await work.evaluate(() => {
      const real = requestAnimationFrame;
      const seen = new Set();
      globalThis.requestAnimationFrame = (fn) => (seen.has(fn) ? 0 : (seen.add(fn), real(fn)));
    });
  };
  const run = (seconds) => work.evaluate((s) => film.run(s, 1 / 20), seconds);
  /** Runs until something is true, and says after how many seconds it was. */
  const until = async (test, most, what) => {
    for (let t = 0; t < most; t += 0.5) {
      if (await work.evaluate(test)) return t;
      await run(0.5);
    }
    throw new Error(`${size}: this never happened: ${what}`);
  };
  const act = () => work.evaluate(() => stage.state.act);
  const shoot = async (name) => {
    await page.waitForTimeout(700);
    await snap(name);
  };
  await ready();
  must((await work.evaluate(() => stage.missing.length)) === 0, "the valley has changed, the daylight does not fit into it any more");
  const { width, height } = page.viewportSize();
  const [isByHand, isByKey] = [size === "desktop" || size === "sharp", size === "phone-side"];
  await work.evaluate((ratio) => film.sharpen(ratio), size === "sharp" ? 2 : 1);

  if (new URL(page.url()).searchParams.has("spot")) {
    // Opened at the light of somebody: it is there, and then the film asks its question.
    await until(() => stage.isSpoken?.() ?? document.querySelector("#caption").classList.contains("shown"), 20, "the light of somebody else");
    await run(1.6);
    must(await work.evaluate(() => document.querySelector("#caption *:not(span):not(small)") === null), "the sentence of a stranger was read as HTML");
    await shoot("0-other");
    await until(() => stage.state.act === "mend", 25, "the question");
    await run(2);
    await shoot("14-mend");
    await until(() => stage.state.isOver, 80, "the end");
    await shoot("16-name");
    return;
  }

  // Night: the hand lifts the sun
  await until(() => stage.state.act === "night", 12, "the night");
  await run(2.5);
  await shoot("1-night");
  must((await page.frameLocator("iframe").locator("#sun").getAttribute("aria-label")).length > 5, "the sun has no name for a screen reader");
  if (isByHand) {
    await page.mouse.move(width / 2, height * 0.8);
    await page.mouse.down();
    await page.mouse.move(width / 2, height * 0.3, { steps: 6 });
    await page.mouse.up();
    must((await work.evaluate(() => stage.state.wanted)) > 0.3, "the sun does not follow the hand");
  }
  if (isByKey) for (let i = 0; i < 6; i++) await work.evaluate(() => dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp" })));
  await run(4.5);
  await shoot("2-grey");

  // The places, each with its own voice
  const PLACES = { heights: 3, ledge: 1, gorge: 3, mast: 1, village: 2, shore: 3, beach: 2 };
  let n = 3;
  for (const [name, many] of Object.entries(PLACES)) {
    const took = await until(`stage.here?.name === "${name}" && stage.state.act === "place"`, 40, name);
    if (name === "heights" && size === "phone") must(took < 25, "nobody touches it and the sun does not come up by itself");
    await run(1.0);
    if (isByHand || isByKey) {
      const button = page.frameLocator("iframe").locator("#spots button").nth(many - 1);
      if (isByKey) await button.press("Enter");
      else {
        const box = await button.boundingBox();
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      }
      await page.waitForTimeout(60);
      must((await work.evaluate(() => stage.state.woken.length)) > 0, `nothing wakes under the hand: ${name}`);
      await run(1.6);
    } else await run(3.4);
    must(await work.evaluate(() => document.querySelector("#caption").classList.contains("shown") && document.querySelector("#caption span").textContent.length > 3), `no line at ${name}`);
    await shoot(`${n++}-${name}`);
    // The way to the next place can be shorter than one look at the clock.
    const isOver = `stage.state.isDone || stage.state.act !== "place" || stage.here?.name !== "${name}"`;
    let woken = 0;
    for (let t = 0; t < 30 && !(await work.evaluate(isOver)); t += 0.25) {
      woken = await work.evaluate(() => stage.state.woken.length);
      await run(0.25);
    }
    must(await work.evaluate(isOver), `${name} is never over`);
    must(woken === many, `not everything wakes at ${name}: ${woken} of ${many}`);
  }

  // The great moment
  await until(() => stage.state.act === "sunbreak", 20, "the sun over the mountains");
  await run(5);
  await shoot("10-sunbreak");
  for (const [i, seconds] of [6.5, 5, 5, 5, 5, 5].entries()) {
    await run(seconds);
    await shoot(`11-over-${i + 1}`);
  }
  await until(() => stage.hill.lamp.visible, 30, "she puts the lantern down");
  await shoot("12-nora");
  await run(2.6);
  await shoot("12-breath");
  await until(() => stage.state.isSeen, 12, "she looks at you");
  await run(0.8);
  await shoot("13-seen");

  // What would you mend?
  await until(() => stage.state.act === "mend", 25, "the question");
  await run(1.6);
  await page.waitForTimeout(900);
  await shoot("14-mend");
  const frame = page.frameLocator("iframe");
  const saying = "  The <b>old</b> bench\u202E by the river  ";
  if (isByHand || isByKey) {
    await frame.locator("#sentence").fill(saying);
    await frame.locator("#sentence").press("Enter");
    await until(() => stage.state.act === "where", 6, "a place for the light");
    await run(1);
    if (isByHand) await page.mouse.click(width * 0.36, height * 0.5);
    else await frame.locator("#here").press("Enter");
  }
  await until(() => stage.state.act === "put", 40, "the light");
  await run(1.2);
  await page.waitForTimeout(600);
  await shoot("15-light");
  if (isByHand || isByKey) {
    const kept = await work.evaluate(() => localStorage.getItem("morning-light"));
    must(/^light:-?\d+,-?\d+:The <b>old<\/b> bench by the river$/.test(kept), `kept wrongly: ${kept}`);
    must(await work.evaluate(() => document.querySelector("#caption b") === null && document.querySelector("#caption span").textContent.includes("<b>")), "a sentence was read as HTML");
  } else must((await work.evaluate(() => localStorage.getItem("morning-light"))) === null, "it kept a sentence nobody wrote");
  await until(() => stage.state.isOver, 40, "the name");
  await shoot("16-name");
  await until(() => document.querySelector("#together-end.shown"), 12, "the last page");
  await run(3);
  await page.waitForTimeout(1400);
  const sun = await work.evaluate(() => ({ ...stage.sunAt(), W: innerWidth, H: innerHeight, night: getComputedStyle(document.querySelector("#together-night")).display }));
  must(Math.abs(sun.x / sun.W - 0.5) < 0.02 && Math.abs(sun.y / sun.H - 0.42) < 0.03, `the sun stands at ${(sun.x / sun.W).toFixed(3)}, ${(sun.y / sun.H).toFixed(3)} and not where the star stood`);
  must(sun.night === "none", "it gets dark at the end");
  await shoot("17-end");
  await until(() => stage.words.isOver, 12, "the film says that it is over");
  if (size === "phone") must((await work.evaluate(() => film.time)) < 260, "nobody touches it, and it takes too long");
  await work.evaluate(() => document.querySelector("#together-ask").click());
  await page.waitForTimeout(300);
  must(await work.evaluate(() => document.querySelector("#together-truth").open), "the last page does not open");
  await shoot("18-truth");

  // Whoever comes back finds the light burning.
  if (isByHand) {
    await page.reload();
    await ready();
    must((await work.evaluate(() => stage.mine?.line)) === "The <b>old</b> bench by the river", "the light is gone after a reload");
  }
}
