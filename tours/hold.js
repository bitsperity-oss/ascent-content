/**
 * Plays the film from beginning to end. There is nothing to touch in it, so MOMENT=idle and a usual run are the same.
 * It throws when a sum is wrong or when something never comes.
 */
export default async function ({ page, work, snap, size }) {
  await work.waitForFunction(() => globalThis.film?.to, null, { timeout: 60000 });
  const ask = (code) => work.evaluate(code);
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    await page.waitForTimeout(300);
    if (what) await snap(what);
  };
  const when = async (test, most = 60) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}. Act: ${await ask("film.act")}, line: ${await ask("film.line")}`);
    await page.waitForTimeout(700);
  };
  const must = (isSo, what) => {
    if (!isSo) throw new Error(`${size}: ${what}`);
  };
  // Painting a large frame can take longer than a spoken sentence. Advance
  // the clock only by the explicit durations below.
  await ask("{ const real = requestAnimationFrame, now = performance.now(); globalThis.requestAnimationFrame = draw => real(() => draw(now)); }");
  await ask(`film.sharpen(${size === "sharp" ? 2 : 1.4})`);
  await when("film.act === 'letters' && film.line === film.words.printed('letters')");
  await run(3.4, "00-desk");
  await when("film.act === 'three'");
  await run(0, "00-nineteen");
  await run(5.1, "00-three");
  must((await ask("film.letters.first")) === 19 && (await ask("film.letters.later")) === 16, "Standard letter price changed");
  await when("film.act === 'basket'");
  await run(5, "00-indices");
  await when("film.act === 'drawer' && document.querySelector('.ask.year')");
  await run(0, "00-first");
  await when("film.line");
  await run(0.7, "01-puts");
  await when("film.table.open < 0.01 && film.show.hundred < 84");
  await run(0, "02-less");
  await when("film.show.hundred === 64");
  await run(1, "03-sixty-four");
  await when("film.act === 'same' && film.table.open > 0.99");
  await run(1.2, "04-still-there");
  await when("film.act === 'idea' && film.notes.size < 0.8");
  await run(0, "05-freezes");
  await run(1.9, "06-savings");
  await when("film.show.coins >= 13");
  await run(0, "07-new-money");
  await when("film.show.bread >= 12 && film.show.pair > 0.99");
  await run(0.6, "08-one-loaf");
  await when("film.show.whole <= 0.75");
  await run(1.2, "09-less-loaf");
  await when("film.act === 'stepThree' && film.life.ice > 2.2");
  await run(0, "10-two-percent");
  await when("film.life.ice > 19");
  await run(0, "11-years");
  await when("film.life.ice >= 35");
  must(Math.abs((await ask("film.ice.left")) - 1 / 1.02 ** 35) < 0.004, "After 35 years not half of the ice is left");
  await run(1.2, "12-half");
  await when("film.act === 'goal' && document.querySelector('.ask.aim')");
  await run(0.8, "13-goal");
  await when("film.act === 'goal' && film.gauge.level.value <= 0.48");
  await run(0.8, "14-falling");
  await when("film.act === 'cost' && film.life.family > 0.99");
  await run(2.6, "15-cost");
  await when("film.act === 'build' && film.life.pair > 0.9");
  await run(0.6, "16-kept");
  await when("film.life.kept > 5");
  await run(0, "17-years");
  await when("film.life.kept > 17");
  await run(0, "18-grows");
  await when("film.life.kept >= 35");
  must((await ask("film.ice.left")) === 1, "Something of what stays is gone");
  await run(2, "19-spring");
  await when("film.act === 'oven'");
  await run(6.7, "19-oven");
  await when("film.act === 'loaves'");
  await run(5.9, "19-loaves");
  await when("film.act === 'price'");
  await run(5.1, "19-price");
  await when("film.act === 'fifth'");
  await run(2.2, "19-four");
  await run(5.1, "19-fifth");
  must((await ask("film.breadExample.before === 4 && film.breadExample.after === 5")), "The fifth loaf is missing");
  await when("film.act === 'home' && film.line === film.words.printed('take')");
  await run(2.5, "20-take");
  await when("film.book.value >= 1");
  await run(0.8, "21-next");
  await when("document.getElementById('together-end')", 40);
  console.log(`${size}: ${Math.round(await ask("film.time"))} seconds`);
  await run(1.5, "22-end");
  await when("film.act === 'over'", 40);
  await work.click("#together-ask");
  await run(1, "23-truth");
}
