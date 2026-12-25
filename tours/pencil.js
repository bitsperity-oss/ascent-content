/**
 * Plays the film as somebody who closes the mine, and with MOMENT=idle as one who only watches. It throws when something never came.
 * ONLY=05,12 takes just those pictures.
 */
export default async function ({ page, work, snap, size }) {
  const isIdle = process.env.MOMENT === "idle";
  const only = process.env.ONLY?.split(",");
  const ask = (code) => work.evaluate(code);
  await work.waitForFunction(() => globalThis.film, undefined, { timeout: 30_000 });
  // From here on only the tour moves the film: its own beat asks for the time, all others do not.
  await ask("void (globalThis.requestAnimationFrame = (then) => (then.length ? 0 : setTimeout(then)))");
  await work.waitForFunction(() => film.isReady(), undefined, { timeout: 90_000, polling: 200 });
  await ask("film.tier(0)");
  await ask(`film.sharpen(${size === "sharp" ? 2 : size === "desktop" ? 1.25 : 1.5})`);
  const run = async (seconds, what) => {
    if (!(await ask(`film.to(() => false, ${seconds})`)) && (!what || (only && !only.includes(what.slice(0, 2))))) return;
    await ask("film.run(0.03)");
    await page.waitForTimeout(700);
    await snap(what);
  };
  const when = async (test, most = 60) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`${size}: this never came: ${test}. Act: ${await ask("film.act")}, line: ${await ask("film.line")}`);
  };
  const tags = (text) => `[...document.querySelectorAll('p.tag')].some((one) => one.textContent.includes(${text}))`;
  const word = (path) => ask(`JSON.stringify(film.words.of("${path}"))`);

  await when("film.act === 'pencil'");
  await run(3.2, "01-pencil");
  await when("film.pencil.pull > 0.98");
  await run(0.5, "02-in-it");
  await when("film.act === 'apart'");
  await run(1.9, "03-five-parts");
  await when(tags(await word("feller")));
  await run(1.1, "04-lumberjack");
  await when(tags(await word("miner")));
  await run(1.1, "05-miner");
  await when(tags(await word("gluemaker")));
  await run(1.1, "06-glue");
  await when(tags(await word("coffee")));
  await run(1.4, "07-coffee");
  await when("film.act === 'grow' && film.nodes.every((one) => one.goal === 1)");
  await run(1.2, "08-thousands");
  await when(tags(await word("boss")));
  await run(1.6, "09-the-boss");
  await when(tags(await word("noBoss")));
  await run(0.9, "10-nobody");
  await when("film.act === 'piece' && film.cast.pencilmaker.p > 0.95");
  await run(2, "11-one-piece");
  await when("film.asks === 'mine'");
  await run(1.3, "12-close-it");
  await ask("film.run(0.03)"); // so that the button lies where the mine is
  if (!isIdle) await (size.startsWith("phone") ? work.locator("#mine").tap({ force: true }) : work.locator("#mine").click({ force: true }));
  await when("film.act === 'scarce'", isIdle ? 12 : 1);
  await run(1.6, "13-closed");
  await when("film.shop.price > 1.7");
  await run(0.9, "14-dearer");
  await when("film.cast.hers.share < 1");
  await run(1.2, "15-uses-less");
  await when(tags(`${await word("other")}[1]`));
  await run(1.1, "16-another-mine");
  await when("film.act === 'falls' && film.shop.way < 0");
  await run(1.2, "17-falls-again");
  await when("film.shop.price < 1.42");
  await run(0.3, "18-all-three");
  await when("film.act === 'message'");
  await run(1.2, "19-message");
  await when("film.act === 'rise'");
  await run(1.7, "20-goes-out");
  await when("film.act === 'globe'");
  await run(1, "21-globe");
  await when("film.act === 'fall'");
  await run(6.2, "22-falls-together");
  await when("film.act === 'take'");
  await run(3, "23-take-home");
  await when("film.act === 'draw'");
  await run(4.6, "24-idea");
  await when("film.act === 'end'");
  await run(1.8, "25-bridge");
  await when("film.isOver", 40);
  await run(0.2, "26-end");
  console.log(size, "the film takes", Math.round(await ask("film.time")), "seconds");
}
