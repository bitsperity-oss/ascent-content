/**
 * Plays the film like somebody who touches things: turns the stone, tries to give it away, says yes and no, approves in the picture of the app.
 * It throws when a touch did nothing. MOMENT=idle: nobody touches anything. MOMENT=keys: only the keyboard. MOMENT=steps: fast moments, picture by picture.
 */
export default async function ({ page, work, snap, size, drag }) {
  const { width, height } = page.viewportSize();
  const isTouch = size.startsWith("phone");
  const moment = process.env.MOMENT ?? "play";
  await work.waitForFunction(() => globalThis.film, null, { timeout: 20000 });
  const ask = (code) => work.evaluate(code);
  const rest = (milliseconds = 220) => page.waitForTimeout(milliseconds);
  const run = async (seconds) => (await work.evaluate((seconds) => film.run(seconds), seconds), rest());
  const when = async (test, most = 90) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}`);
    await rest();
  };
  const steps = async (name, many, step) => {
    for (let i = 0; i < many; i++) {
      await snap(`${name}-${i}`);
      await run(step);
    }
  };
  const stone = () => ask("film.stage.center()");
  /** Keeps a finger or the mouse on a point until a test is true. */
  const hold = async (at, test) => {
    if (!isTouch) {
      await page.mouse.move(at.x, at.y);
      await page.mouse.down();
      await when(test, 6);
      return page.mouse.up();
    }
    const line = await page.context().newCDPSession(page);
    await line.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: at.x, y: at.y }] });
    await when(test, 6);
    await line.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  };
  const tap = ({ x, y }) => (isTouch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
  await ask(`film.sharpen(${size === "sharp" ? 2 : 1.6})`);

  if (moment === "turning") {
    await when("film.act === 'mine'");
    for (let i = 0; i < 12; i++) {
      await ask(`(film.S.turn.set(0, 0, 0, 1), film.S.spin.set(0, 0, 0), film.S.turn.setFromAxisAngle({ x: ${Math.sin(i * 2.4).toFixed(3)}, y: ${Math.cos(i * 2.4).toFixed(3)}, z: 0 }, ${(i * 0.55).toFixed(2)}).normalize())`);
      await run(0.05);
      await snap(`turning-${i}`);
    }
    return;
  }
  if (moment === "first") {
    await page.waitForTimeout(1100);
    await when("film.act === 'mine'");
    await run(1);
    await snap("02-stone");
    await run(7);
    await snap("02-later");
    await when("document.querySelector('#together-line')?.textContent.length > 3", 30);
    await run(1);
    await page.waitForTimeout(900);
    console.log(size, "blue", await ask("film.stage.blue()"));
    await snap("03-yours");
    await when("film.act === 'knock' && film.S.others.length === 3 && film.S.others.every((one) => one.out < 0.02)");
    await run(0.6);
    await snap("04-they-ask");
    for (const [name, key] of [["06-hello", "hello"], ["09-letters", "letters"], ["11-everything", "everything"]]) {
      await when(`film.asking === '${key}'`);
      await run(1.4);
      await page.waitForTimeout(600);
      await snap(name);
    }
    return;
  }
  if (moment === "steps") {
    await page.waitForTimeout(1300);
    await steps("open", 6, 0.35);
    await when("film.act === 'knock' && film.S.grow > 0.4");
    await steps("draw", 4, 0.2);
    await when("film.S.others.some((one) => one.pen > 0.05)");
    await steps("write", 6, 0.2);
    await when("film.S.curl > 0.2");
    await steps("shut", 5, 0.12);
    await when("film.act === 'crowd'");
    await when("film.S.crowd.come > 0.02");
    await steps("rose", 8, 1.1);
    return;
  }

  if (moment === "box") {
    await when("film.act === 'box' && film.S.slab.sweep > 0.6", 240);
    await snap("18-slab");
    await when("film.S.slab.sweep >= 1");
    await run(1.2);
    await snap("19-app");
    const { x, y, w, h } = await ask("film.stage.button()");
    await tap({ x: x + w / 2, y: y + h / 2 });
    await run(0.3);
    await snap("19-pressed");
    await when("film.S.slab.changed > 0.5", 4);
    await snap("19-change");
    await when("film.S.slab.changed >= 1", 4);
    await run(1);
    await snap("20-approved");
    return;
  }

  await page.waitForTimeout(1100);
  await snap("01-star");
  await when("film.act === 'mine'");
  await run(1);
  await snap("02-stone");
  if (moment === "play") {
    const at = await stone();
    const before = await ask("film.S.turn.toArray()");
    await drag({ x: at.x - 60, y: at.y }, { x: at.x + 110, y: at.y + 20 });
    await rest(300);
    await snap("03-turned");
    const after = await ask("film.S.turn.toArray()");
    if (Math.abs(before.reduce((sum, v, i) => sum + v * after[i], 0)) > 0.98) throw new Error("The stone did not turn");
  }
  if (moment === "keys") {
    await page.keyboard.press("ArrowRight");
    await run(0.4);
    if (!(await ask("film.S.wasTurned > 0"))) throw new Error("The keys do not turn the stone");
  }
  await when("film.act === 'knock' && film.S.others.length === 3 && film.S.others.every((one) => one.out < 0.02)");
  await run(0.6);
  await snap("04-they-ask");
  if (moment === "play") {
    const at = await stone();
    await drag(at, { x: at.x - width * 0.22, y: at.y - height * 0.3 }, async () => {
      await run(0.7);
      await snap("05-pulled");
      const { x, y } = await ask("film.S.pull");
      if (x > -0.1 || y < 0.1) throw new Error("The stone did not follow the hand at all");
    });
    // It comes back into the middle by itself.
    await when("Math.hypot(film.S.pull.x, film.S.pull.y) < 0.05", 5);
  }
  await when("film.asking === 'hello'");
  await run(1.6);
  await snap("06-hello");
  if (moment === "play") await hold(await stone(), "film.S.charge > 0.98 || !film.asking");
  if (moment === "keys") {
    await page.keyboard.down(" ");
    await when("film.S.others[0]?.answer", 6);
    await page.keyboard.up(" ");
  }
  await when("film.S.others.some((one) => one.pen > 0.45)", moment === "idle" ? 14 : 3);
  await snap("07-writes");
  await when("film.S.others.some((one) => one.pen >= 1)");
  await run(0.5);
  await snap("08-written");
  await when("film.asking === 'letters'");
  await run(1.4);
  await snap("09-letters");
  if (moment === "play") {
    const at = await stone();
    await drag({ x: at.x, y: at.y - height * 0.1 }, { x: at.x, y: at.y + height * 0.24 }, () => run(0.25));
  }
  if (moment === "keys") {
    await page.keyboard.down("n");
    await when("film.S.isShut", 6);
    await page.keyboard.up("n");
  }
  await when("film.S.isShut", moment === "idle" ? 14 : 2);
  await run(0.6);
  await snap("10-shut");
  await when("film.asking === 'everything'");
  await run(1);
  await snap("11-everything");
  if (moment === "play") {
    // Somebody may also say yes to the one that asks for too much.
    await hold(await stone(), "film.S.charge > 0.98 || !film.asking");
    await run(0.3);
  }
  await when("film.act === 'night'");
  await when("film.S.plumb.sheets[0]?.pen > 0.5");
  await snap("12-plumb");
  if (!(await ask("film.S.refused"))) throw new Error("The small stone signed a letter");
  await when("film.S.plumb.sheets.some((one) => one.paper === 1 && Math.abs(one.x - film.S.plumb.x) < 0.1)");
  await run(0.4);
  await snap("13-letter");
  await when("film.act === 'crowd' && film.S.crowd.lit[1] > 0.5");
  await snap("14-rose-opens");
  await when("film.S.crowd.lit[7] >= 1");
  await snap("15-rose");
  if (moment === "play") {
    await tap({ x: width * 0.3, y: height * 0.36 });
    await run(0.12);
    if (!(await ask("film.S.crowd.touched.some((v) => v > 0)"))) throw new Error("No sign answered to the finger");
  }
  await run(1.6);
  await snap("16-all");
  // Every sign that was seen belongs to a real event, and no key ever came out.
  const all = await ask("Promise.all([...film.events.slice(0, 8), film.events.at(-1)].map((event) => film.keys.check(event)))");
  if (all.length !== 9 || all.includes(false)) throw new Error(`Not every signature is real: ${all}`);
  await when("film.act === 'never'");
  if (size === "sharp") {
    for (const [i, seconds] of [1.3, 0.4, 0.4].entries()) {
      await run(seconds);
      await ask("void (film.S.shade = 0)");
      await run(0.02);
      await snap(`preview-${i}`, { style: "p, button { visibility: hidden !important }" });
    }
  }
  await run(4);
  await snap("17-never");
  await when("film.act === 'box' && film.S.slab.sweep > 0.6");
  await snap("18-slab");
  await when("film.S.slab.sweep >= 1");
  await run(1.2);
  await snap("19-app");
  if (moment === "play") {
    const { x, y, w, h } = await ask("film.stage.button()");
    if (w < 40) throw new Error(`The button is only ${w} wide`);
    await tap({ x: x + w / 2, y: y + h / 2 });
  }
  if (moment === "keys") {
    await work.focus("#approve");
    await page.keyboard.press("Enter");
  }
  await when("film.S.slab.changed >= 1", moment === "idle" ? 14 : 4);
  await run(1);
  await snap("20-approved");
  await when("film.act === 'over' || document.querySelector('#together-end.shown')");
  await rest(1500);
  await snap("21-end");
  await tap(await ask("(({ x, y, width, height }) => ({ x: x + width / 2, y: y + height / 2 }))(document.querySelector('#together-ask').getBoundingClientRect())"));
  await rest(500);
  await snap("22-truth");
}
