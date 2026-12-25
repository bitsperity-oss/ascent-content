/**
 * Plays the film as somebody who puts the money into the box with a click, and with MOMENT=idle as one who only watches.
 * It throws when the click did nothing, when somebody was paid wrongly, or when a line of the narrator never came.
 */
export default async function ({ page, work, snap, size }) {
  const isIdle = process.env.MOMENT === "idle";
  await work.waitForFunction(() => globalThis.film, null, { timeout: 40000 });
  const ask = (code) => work.evaluate(code);
  // Between the pictures the film stands still, however slowly this machine draws.
  await work.evaluate(async () => {
    const go = requestAnimationFrame;
    const seen = new Map();
    let isHeld = false;
    let frame;
    globalThis.requestAnimationFrame = (step) => {
      seen.set(step, (seen.get(step) ?? 0) + 1);
      return isHeld && step === frame ? 0 : go(step);
    };
    do await new Promise((done) => setTimeout(done, 500)); while (![...seen.values()].some((times) => times > 3));
    [[frame]] = [...seen].sort((a, b) => b[1] - a[1]);
    isHeld = true;
  });
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    await page.waitForTimeout(950);
    if (what) await snap(what);
  };
  const when = async (test, most = 60) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}. Act: ${await ask("film.act")}, line: ${await ask("film.line")}`);
  };
  /** The coins of the four, then those in the three boxes. */
  const piles = async (wanted, moment) => {
    const found = await ask("[0, 1, 2, 3, 4, 5, 6].map((i) => film.path.pile(i).length).join()");
    if (found !== wanted) throw new Error(`${moment}: the coins lie ${found} instead of ${wanted}`);
  };
  await ask(`film.sharpen(${size === "sharp" ? 2 : 1.4})`);
  if (size === "sharp") {
    // The picture for the preview: the boxes are open, and the bright flash climbs behind the four.
    await when("film.act === 'sky' && film.flash.state.back > film.flash.state.long * 0.4", 200);
    await ask("film.names.forEach((one) => one?.box.remove())");
    await run(0.02);
    return snap("preview", { style: "#together-line, #together-steps, #together-sound { visibility: hidden !important }" });
  }
  await when("film.act === 'slow' && document.querySelector('.page')");
  await run(1.6, "01-next-page");
  await when("document.querySelector('.page.isFull')");
  await run(1.2, "02-full");
  await when("film.act === 'idea' && document.querySelector('.note.good')");
  await run(1.4, "03-set-aside");
  await when("document.querySelector('.page.later')");
  await run(1.2, "04-much-later");
  await when("film.shot.name === 'bay' && film.shot.k >= 1");
  await run(1.5, "05-lightning");
  await when("film.act === 'problem' && film.shot.k >= 1");
  await run(0.4, "06-strangers");
  await when("document.querySelector('.note.bad')");
  await run(0.9, "07-keeps-it");
  await when("film.act === 'one' && document.querySelector('.card')");
  await run(0.9, "08-secret-word");
  await when("film.path.boxes[2].lock.held");
  await run(0.5, "09-the-lock");
  await when("film.path.boxes[2].lock.held && film.path.boxes[2].lock.isOpen");
  await run(0.2, "10-the-word-opens-it");
  await piles("7,6,5,0,0,0,0", "Before the payment");
  await when("film.path.boxes[2].is > 0.95 && !film.path.boxes[2].lock.way");
  await run(0.8, "11-a-lock-for-each");
  await when("film.waits === 'fill'");
  await run(0.8, "12-put-it-in");
  if (!isIdle) {
    const button = work.locator(".press button");
    await (size.startsWith("phone") ? button.tap() : button.click());
  }
  await when("film.waits !== 'fill'");
  if ((await ask("film.isTouched")) === isIdle) throw new Error("The button did not count");
  await run(0.6, "13-coins-go-in");
  await when("!film.path.boxes[0].lock.isOpen");
  await run(0.35, "14-ida-has-locked");
  await when("!film.path.boxes[1].lock.isOpen");
  await run(0.35, "15-the-next-one");
  await when("!film.path.boxes[2].lock.isOpen");
  await run(0.35, "16-all-the-way");
  await piles("0,0,0,0,7,6,5", "Nobody has been paid yet");
  await when("film.act === 'three'");
  await run(0.8, "17-baker-knows");
  await when("film.path.boxes[2].lock.isOpen");
  await run(0.1, "18-it-fits");
  await when("film.path.pile(3).length === 5 && document.querySelector('.note.good')");
  await run(0.4, "19-baker-is-paid");
  await when("document.querySelector('.card.shown') && film.path.pile(3).length === 5");
  await run(1, "20-he-knows-it-too");
  await when("film.path.pile(2).length === 6");
  await run(0.5, "21-next-box");
  await when("film.path.pile(1).length === 7");
  await run(0.5, "22-back-to-ida");
  await when("film.act === 'sky'");
  await piles("0,7,6,5,0,0,0", "After the payment");
  if (!(await ask("film.deal.steps.every(({ box }) => box.state === 'open')"))) throw new Error("A lock stayed shut");
  await when("film.flash.state.back > film.flash.state.long * 0.55");
  await run(0.1, "23-flash-climbs");
  await when("film.act === 'safe' && document.querySelector('.note.bad')", 40);
  await run(0.7, "24-stays-shut");
  await when("film.path.people[2].backTo === 1");
  await run(0.6, "25-drops-out");
  await when("document.querySelector('.note.good')");
  await run(0.4, "26-back-with-ida");
  await piles("7,6,5,0,0,0,0", "When somebody drops out");
  await when("film.act === 'quick' && document.querySelector('.phone')");
  await run(1.6, "27-scan");
  await when("document.querySelector('.phone[data-is=done]')");
  await run(0.4, "28-paid");
  await when("film.act === 'home' && film.shot.k >= 1");
  await run(0.6, "29-take-home");
  await when("film.act === 'next'");
  await run(2.4, "30-who-sees");
  await when("document.querySelector('#together-end')", 60);
  console.log(`The film took ${Math.round(await ask("film.time"))} s`);
  await run(1.5, "31-end");
  await work.locator("#together-ask").click();
  await run(0.3, "32-real");
  await ask("document.querySelector('#together-truth').close()");
  await when("film.words.isOver", 40);
}
