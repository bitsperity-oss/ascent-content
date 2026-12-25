/**
 * Says something, ties it, tries to forge it in vain, puts it right and catches a sentence out of the bay.
 * On a phone the sentence is typed. With WATCH=1 nobody touches anything, and the film has to reach its end alone.
 */
export default async function ({ page, work, snap: take, drag, size }) {
  await work.waitForFunction(() => globalThis.film?.act, undefined, { timeout: 60000 });
  const isPhone = size.startsWith("phone");
  const get = (fn, value) => work.evaluate(fn, value);
  const run = (seconds) => get((s) => film.run(s), seconds);
  const until = async (act, limit = 90) => {
    for (let i = 0; i < limit * 2; i++) {
      if ((await get(() => film.act)) === act) return;
      await run(0.5);
    }
    throw new Error(`"${act}" was never reached, the film is at "${await get(() => film.act)}"`);
  };
  // On a busy machine a picture takes seconds. The hand is still there meanwhile, so the film must not go on alone.
  const snap = async (name, more) => {
    if (!process.env.WATCH) await get(() => (film.idle = -60));
    await take(name, more);
    if (!process.env.WATCH) await get(() => (film.idle = 0));
  };
  const must = (isSo, what) => {
    if (!isSo) throw new Error(what);
  };
  const press = async ({ x, y }) => {
    await drag({ x, y }, { x: x + 1, y });
    await page.waitForTimeout(60);
  };
  const calm = (ms = 350) => page.waitForTimeout(ms);
  await get(() => film.sharpen(devicePixelRatio));

  if (process.env.WATCH) {
    for (const act of ["choose", "write", "tie", "travel", "pretend", "force", "back", "rise", "catch", "name", "star"]) {
      await until(act);
      await run(1.4);
      await calm(150);
      await snap(`watch-${act}`);
    }
    must((await get(() => film.tries)) > 0, "Nobody tried to forge");
    for (let i = 0; i < 60 && !(await get(() => film.isOver())); i++) await run(0.5);
    must(await get(() => film.isOver()), "The film did not end by itself");
    return;
  }

  if (process.env.KEYS) {
    // Only with keys: the thing to do next has to lie under them.
    const under = () => get(() => document.activeElement.id || document.activeElement.className);
    const reach = async (what) => {
      for (let i = 0; i < 12; i++) {
        if ((await under()).includes(what)) return;
        await page.keyboard.press("Tab");
      }
      throw new Error(`No key leads to "${what}", only to "${await under()}"`);
    };
    await until("choose");
    await run(4);
    await reach("own");
    await page.keyboard.press("Enter");
    await calm(500);
    await page.keyboard.type("Good night, moon.");
    await page.keyboard.press("Enter");
    await until("tie");
    await run(2);
    await calm(100);
    await reach("bead");
    await page.keyboard.press("Enter");
    await until("pretend");
    await run(1.5);
    await calm(100);
    await reach("letters");
    await snap("keys-letters");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Enter");
    await run(0.5);
    must(!(await get(() => film.whole().holds)), "No key changed a letter");
    await until("force");
    await run(1.5);
    await calm(100);
    await reach("bead");
    await page.keyboard.press("Enter");
    await until("back");
    must((await get(() => film.tries)) > 0, "No key tried to forge");
    await run(1.5);
    await calm(100);
    await reach("letters");
    await page.keyboard.press("Enter");
    await run(0.5);
    must(await get(() => film.whole().holds), "No key put the letter back");
    await until("catch");
    await run(1);
    await calm(100);
    await reach("fish");
    await page.keyboard.press("Enter");
    must((await get(() => film.caught)) === 1, "No key caught a lantern");
    await run(2.5);
    await snap("keys-caught");
    return;
  }

  await run(0.9);
  await snap("0-star");
  await run(2.6);
  await calm(120);
  await snap("0-unfold");
  await until("choose");
  await run(1.2);
  await calm(700);
  await snap("1-say");
  await run(3.2);
  await calm();
  must(!(await get(() => document.querySelector("#together-line.shown"))), "The line stands among the strips of paper");
  await snap("1-choose");
  const slips = await get(() => film.slips());
  must(slips.length === 6, "The strips of paper are missing");
  const { width, height } = page.viewportSize();
  for (const slip of slips) must(slip.x - slip.wide / 2 >= 0 && slip.x + slip.wide / 2 <= width && slip.y < height - 10, `"${slip.text}" stands outside of the window`);
  let said = slips[isPhone ? 5 : 3].text;
  if (isPhone) {
    await press(slips[5]);
    await calm(500);
    must((await get(() => document.activeElement.id)) === "own", "The field did not open");
    said = "Hello, sea. It's me.";
    await page.keyboard.type(said, { delay: 25 });
    await calm(500);
    await snap("2-typing");
    const done = await (await work.$("#done")).boundingBox();
    must(done.y + done.height < height * 0.62 || size === "phone-side", "The button hides behind the keyboard of a phone");
    await press({ x: done.x + done.width / 2, y: done.y + done.height / 2 });
  } else await press(slips[3]);
  await run(1.7);
  await calm(100);
  await snap("2-writing");
  await until("tie");
  await run(2.6);
  await calm();
  must((await get(() => film.mine.cells.join(""))) === said, "Other words stand on the lantern");
  await snap("3-tie");
  const bead = await get(() => film.bead());
  must(bead.y < height && bead.x > 0 && bead.x < width, "Nobody can reach the bead");
  await drag(bead, { x: bead.x, y: bead.y + Math.min(75, height * 0.085) }, async () => {
    await calm(500);
    await snap("3-pulling");
  });
  await calm(500);
  await drag(await get(() => film.bead()), { x: bead.x + 20, y: bead.y + 260 }, () => calm(900));
  await until("travel", 3).catch(() => {});
  await run(1.6);
  await calm();
  must((await get(() => film.event?.sig.length)) === 128 && (await get(() => film.whole(film.mine).holds)), "The lantern carries no real signature");
  await snap("4-knot");
  await until("travel");
  await run(3.1);
  await calm(150);
  await snap("5-away");
  await run(2.6);
  await calm(150);
  await snap("5-over");
  await until("pretend");
  await run(2);
  await calm();
  await snap("6-other");
  const place = said.search(/\p{L}/u) + (isPhone ? 4 : 6);
  await press(await get((i) => film.letter(i), place));
  await calm(200);
  await snap("6-wipe");
  await run(1.1);
  let state = await get(() => ({ ...film.whole(), text: film.text() }));
  must(state.text !== said, "The letter is still the same");
  must(!state.holds && state.tied < 0.2 && state.light < 0.2, `The knot did not open: ${JSON.stringify(state)}`);
  await calm(150);
  await snap("7-open");
  await until("force");
  await run(1.2);
  const again = await get(() => film.bead());
  await drag(again, { x: again.x, y: again.y + 260 }, async () => {
    await calm(1500);
    await snap("7-force");
    await run(5);
  });
  must((await get(() => film.tries)) > 20, "Nobody really tried another key");
  await run(1.2);
  await calm(150);
  await snap("7-tries");
  await until("back");
  await run(1);
  await press(await get((i) => film.letter(i), place));
  await run(1.6);
  state = await get(() => ({ ...film.whole(), text: film.text() }));
  must(state.text === said && state.holds && state.tied > 0.9, `The knot did not close again: ${JSON.stringify(state)}`);
  await calm(150);
  await snap("8-whole");
  await until("rise");
  await run(3);
  await snap("9-silence");
  await run(2.6);
  await calm(100);
  await snap("9-wave");
  await until("catch");
  await run(0.8);
  must((await get(() => film.voices())) === 48, "Not every voice is signed");
  if (size === "sharp") {
    await calm(1200);
    return void (await snap("preview", { style: "p, button { visibility: hidden !important }", clip: { x: 0, y: 0, width: 1280, height: 800 } }));
  }
  await calm(900);
  await snap("9-bay");
  await press(await get(() => film.fish()));
  must((await get(() => film.caught)) === 1, "No lantern was caught");
  await run(2.4);
  await calm(600);
  must(await get(() => film.whole().holds), "The word of somebody else does not hold");
  await snap("10-caught");
  const first = (await get(() => film.text())).search(/\p{L}{2}/u);
  await press(await get((i) => film.letter(i), first));
  await run(1.4);
  must(!(await get(() => film.whole().holds)), "The word of somebody else could be bent");
  await calm(100);
  await snap("10-bent");
  await press(await get((i) => film.letter(i), first));
  await run(1.2);
  must(await get(() => film.whole().holds), "The word of somebody else did not heal");
  await until("name");
  await run(1.6);
  await calm(200);
  await snap("11-name");
  await until("star");
  await run(4.6);
  await snap("12-star");
  for (let i = 0; i < 40 && !(await get(() => film.isOver())); i++) await run(0.5);
  must(await get(() => film.isOver()), "The film did not end");
  await calm(1300);
  await snap("12-end");
  await work.click("#together-ask");
  await calm();
  await snap("13-truth");
}
