/**
 * Plays the film: a person who taps the old payment, and with MOMENT=idle one who only watches.
 * It throws when the seals are not the real ones, when the tap did nothing or when a sentence never came.
 */
export default async function ({ page, work, snap, size }) {
  const isIdle = process.env.MOMENT === "idle";
  await work.waitForFunction(() => globalThis.film, null, { timeout: 20000 });
  const ask = (code) => work.evaluate(code);
  // Only the tour moves the film: on a busy machine it would run on while a picture is taken.
  await ask("{ const real = requestAnimationFrame, now = performance.now(); globalThis.requestAnimationFrame = (draw) => real(() => draw(now)); }");
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    await page.waitForTimeout(800);
    if (what) await snap(what);
    if ((await ask("film.tags.length")) > 2) throw new Error(`More than two labels: ${await ask("film.tags.join(' | ')")}`);
  };
  const when = async (test, most = 60) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}. Act: ${await ask("film.act")}, line: ${await ask("film.line")}, tags: ${await ask("film.tags.join(' | ')")}`);
    await page.waitForTimeout(200);
  };
  const tagged = (name) => `film.tags.some((text) => [film.words.of("${name}")].flat().some((part) => text.startsWith(part)))`;
  if (!(await ask("film.isReal()"))) throw new Error("The page does not give its own seal");
  await ask(`film.sharpen(${size === "sharp" ? 2 : 1.4})`);
  if (size === "sharp") {
    await when("film.asks");
    await run(0.8);
    return void (await snap("preview", { style: "p, button, ol { visibility: hidden !important }" }));
  }
  await when(`film.act === "deal" && ${tagged("buyer")}`);
  await run(0.7, "01-the-car");
  await when(tagged("payment"));
  await run(0.1, "02-paid");
  await when(tagged("never"));
  await run(0.2, "03-never-happened");
  await when(tagged("theirs"));
  await run(0.1, "04-keeps-the-car");
  await when(tagged("pen"));
  await run(0.6, "05-one-pen");
  await when("film.S.crossed >= 1");
  await run(0.1, "06-talked-into");
  await when(tagged("copy"));
  await run(1.2, "07-thousands");
  await when(tagged("page"));
  await run(1.7, "08-a-page");
  await when(`${tagged("block")} && film.S.pull < 1.2`);
  await run(0.1, "09-a-block");
  await when(tagged("seal"));
  await run(1.5, "10-sealed");
  await when("film.asks");
  await run(0.8, "11-tap");
  if (!isIdle) {
    if (size === "phone-side") {
      await work.focus("#payment");
      await page.keyboard.press("Enter");
    } else await (size === "phone" ? work.locator("#payment").tap({ force: true }) : work.locator("#payment").click({ force: true }));
    await run(0.3);
    if (await ask("film.asks")) throw new Error("The tap did nothing");
  }
  await when(tagged("changed"));
  await run(1.0, "12-changed");
  await when(tagged("after"));
  await run(0.7, "13-all-broken");
  await when("film.act === 'work' && film.S.forging > 0.9");
  await page.waitForTimeout(2000);
  await when("film.line === film.words.of('stepThree')");
  await run(0.4, "14-trying-numbers");
  if (!(await ask("film.forge.tries > 1000 && film.forge.last.length === 64"))) throw new Error("Nobody searched for a new seal");
  await when("film.act === 'work' && film.S.broken === -1");
  await run(0.6);
  await run(0.1, "15-ten-minutes");
  await when("film.S.latest.size === 0");
  await run(0.1, "16-it-fits");
  await when("film.S.broken > 600 && film.tags.length === 1 && film.tags[0].endsWith(film.words.of('above')(1)[1])");
  await run(0.1, "17-all-again");
  await when("film.act === 'race' && film.S.fell < 0.4");
  await run(0.6, "18-the-others");
  await when("film.S.othersTop > 565");
  await run(0.1, "19-far-behind");
  await when("film.tags.some((text) => text.endsWith(film.words.of('refused')[1]))");
  await run(0.7, "20-refused");
  await when("film.S.whole < 559");
  await run(0.1, "21-the-same-again");
  await when("film.act === 'deeper' && film.S.ownTop >= 2 && film.S.ownTop < 9");
  await run(0.1, "22-deeper");
  await when("film.S.ownTop >= 5");
  await run(0.4, "23-safer");
  await when(tagged("mistake"));
  await run(2, "24-by-mistake");
  await when("film.act === 'take' && film.line === film.words.of('take')");
  await run(0.4, "25-take");
  await when("film.eye.y < 0.2");
  await run(1.2, "26-still-there");
  await when(tagged("fresh"));
  await run(0.4, "27-next");
  await when("document.querySelector('#together-end')", 40);
  console.log("seconds:", Math.round(await ask("film.time")));
  await page.waitForTimeout(1300);
  await run(0.1, "28-end");
  await work.locator("#together-end button").first().click();
  await page.waitForTimeout(500);
  await snap("29-truth");
  await work.locator("#together-truth button").click();
  await work.waitForFunction(() => !document.querySelector("#together-truth").open);
  // The page hears that it was closed a moment later.
  await page.waitForTimeout(1200);
  await when("film.words.isOver", 20);
}
