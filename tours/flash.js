// Check both executions, including conservation of the amount in
// each channel, while looking at the film from the audience seats.
export default async function ({ page, work, snap, size }) {
  await work.waitForFunction(() => globalThis.film, null, { timeout: 40000 });
  const ask = (code) => work.evaluate(code);
  // Between the pictures the film stands still, however slowly this machine draws.
  await ask("{ const real = requestAnimationFrame, now = performance.now(); globalThis.requestAnimationFrame = draw => real(() => draw(now)); }");
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    await page.waitForTimeout(600);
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
  await when("film.act === 'bank' && film.canal.loaf === 1");
  await run(0.7, "05a-direct");
  if (!(await ask("film.canal.channel.join() === '2,10' && film.amounts.join() === '7,6,5'"))) throw new Error("The direct and indirect balances are wrong");
  await when("film.act === 'route' && film.canal.liquidity === 1");
  await run(0.25, "05b-short");
  await when("film.canal.detour === 1");
  await run(0.2, "05c-way");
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
  await when("film.act === 'two'");
  await run(0.21, "12-boxes");
  await when("film.deal.steps[0].box?.state === 'shut'");
  await run(0.41, "13-coins-go-in");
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
  await when("film.act === 'fees' && film.canal.fee === 1");
  await run(0.4, "23a-fees");
  await when("film.canal.same === 1");
  if (!(await ask(`(() => {
    const { before, after, delta, fees } = film.payment.receipt();
    return [before, after].every(rows => rows.every(([a,b]) => a+b === 12)) &&
      before.flat().join() === '9,3,7,5,10,2' && after.flat().join() === '2,10,1,11,5,7' &&
      delta.join() === '-7,1,1,5' && fees.join() === '1,1' && film.hands.all === 48;
  })()`))) throw new Error("Channel accounting failed");
  await run(0.25, "23b-split");
  await when("film.act === 'safe' && document.querySelector('.note.bad')", 40);
  await run(0.7, "24-stays-shut");
  await when("film.path.people[2].backTo === 1");
  await run(0.6, "25-drops-out");
  await when("document.querySelector('.note.good')");
  await run(0.4, "26-back-with-ida");
  await piles("7,6,5,0,0,0,0", "When somebody drops out");
  await when("film.act === 'time' && film.canal.buffer === 1");
  if (!(await ask("film.attempt.bank.all === 48 && film.attempt.retry.steps.every(s => s.box.state === 'returned') && film.canal.ends.join() === '120,80,40'"))) throw new Error("The timeout or returned balances are wrong");
  await run(0.34, "26a-stagger");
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
  // The dialog posts a real close event. Let it run before advancing
  // forty simulated seconds within a single browser task.
  await work.evaluate(() => new Promise((resolve) => {
    const dialog = document.querySelector("#together-truth");
    dialog.addEventListener("close", () => resolve(), { once: true });
    dialog.close();
  }));
  await when("film.words.isOver", 40);
}
