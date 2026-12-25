/**
 * Plays the film as somebody who lets the two swap with a tap, and with MOMENT=idle as one who only watches. It throws when the tap did nothing,
 * when anything was added, when somebody was made to swap, or when a line of the narrator never came.
 */
export default async function ({ page, work, snap, size }) {
  const isIdle = process.env.MOMENT === "idle";
  await work.waitForFunction(() => globalThis.film?.to, null, { timeout: 40000 });
  const ask = (code) => work.evaluate(code);
  const must = (is, what) => { if (!is) throw new Error(what); };
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    await page.waitForTimeout(700);
    if (what) await snap(what);
  };
  const when = async (test, most = 40) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}. ${JSON.stringify(await ask("film.now"))}, line: ${await ask("film.line")}`);
  };
  const says = (key) => `document.querySelector("#together-line.shown") && film.line === film.words.of("${key}")`;
  const lie = (person, thing) => `film.now.holds.${person} === "${thing}" && film.items.every((one) => !one.flight)`;
  const only = process.env.ONLY?.split(",");
  const look = async (seconds, what) => (only && !only.some((one) => what.startsWith(one)) ? undefined : run(seconds, what));
  await ask(`film.sharpen(${size === "sharp" ? 2 : 1})`);

  await work.waitForFunction(() => film.act !== "star", null, { timeout: 20000 });
  // From here on only the tour moves the film, so that a slow machine takes the same pictures as a fast one.
  await ask("void (globalThis.requestAnimationFrame = ((next) => (fn) => (fn.length ? 0 : next(fn)))(requestAnimationFrame.bind(globalThis)))");
  await when(says("shoes"));
  await look(2.6, "01-you");
  await when("film.clouds[film.PEOPLE.indexOf('cobbler')].size > 0.9 && film.items[3].held");
  if (process.env.PREVIEW) {
    await ask('for (const one of document.querySelectorAll("#together-line, #together-sound, .tag")) one.style.display = "none"');
    return run(0.7, "preview");
  }
  await look(0.7, "02-not-hungry");
  await when("document.querySelector('#invite.shown')");
  await look(1.6, "03-swap");
  if (!isIdle) {
    const button = work.locator("#invite");
    await (size.startsWith("phone") ? button.tap() : button.click());
    await when("film.act === 'swap' && film.items.some((one) => one.flight)", 1);
  }
  await when(lie("potter", "loaf"), isIdle ? 9 : 2);
  must((await ask("film.now.holds.baker")) === "jug", "The baker has no jug");
  await look(0.5, "04-swapped");
  await when(says("richer"));
  await look(3.4, "05-nothing-added");
  const now = await ask("film.now");
  must(now.grams === (await ask("film.grams")) && Math.abs(now.needle) < 0.03, `Something was added: ${JSON.stringify(now)}`);
  must(now.glad.filter((k) => k > 0.5).length === 2, "It is not two who are happier");
  await when(says("why"));
  await look(7.8, "06-why");
  await when(says("stepOne"));
  await when(lie("fisher", "lamp"));
  await look(0.3, "07-step-one");
  await when(says("stepTwo"));
  await look(2.4, "08-step-two");
  await when("film.now.noes >= 4");
  await look(0.6, "09-stuck");
  must((await ask("film.square.open().filter((pair) => !pair.some((i) => film.square.holds[i] === 9)).length")) === 0, "Something still fits");
  await when("film.act === 'shell' && document.querySelector('.tag')");
  await look(0.6, "10-child");
  await when(says("stepThree"));
  await when(lie("farmer", "shell"));
  await look(0.9, "11-step-three");
  await when("film.now.holds.beekeeper === 'shell'");
  await look(0.5, "12-the-others");
  await when(lie("nora", "boots"));
  await look(0.9, "13-your-shoes");
  await when("film.act === 'clock'");
  must((await ask("film.now.handed")) === 5, "The shell went another way");
  await look(1.75, "14-it-moves");
  await when(says("money"));
  await look(1.2, "15-money");
  await look(3.6, "16-everybody");
  await when(says("good"));
  await look(4.6, "17-good");
  await when(says("take"));
  await look(3.4, "18-take-home");
  must((await ask("film.now.found")) > 60, "The other squares found nothing");
  await when(says("next"));
  await look(3.4, "19-more");
  await when("film.words.isOver");
  await run(0.3, "20-end");
  console.log(`The whole film takes ${Math.round(await ask("film.time"))} seconds.`);
}
