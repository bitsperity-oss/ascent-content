/**
 * Plays the film as somebody who stops the loans with a click, and with MOMENT=idle as one who only watches.
 * It throws when the click did nothing, when a sum of the picture is wrong, or when something never comes.
 * ONLY=<pattern> takes only the pictures whose names fit it.
 */
export default async function ({ page, work, snap: take, size }) {
  const isIdle = process.env.MOMENT === "idle";
  const only = new RegExp(process.env.ONLY ?? "");
  const snap = (name, options) => (only.test(name) ? take(name, options) : undefined);
  await work.waitForFunction(() => globalThis.film?.to, null, { timeout: 60000 });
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
    do await new Promise((done) => setTimeout(done, 300)); while (![...seen.values()].some((times) => times > 3));
    [[frame]] = [...seen].sort((a, b) => b[1] - a[1]);
    isHeld = true;
  });
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    if (!what || !only.test(what)) return;
    await page.waitForTimeout(700);
    // On a busy machine the words need longer to appear than the clock says.
    await work.waitForFunction(() => [...document.querySelectorAll(".name.shown, #together-line.shown")].every((one) => getComputedStyle(one).opacity > 0.98) && ![...document.querySelectorAll(".name:not(.shown)")].some((one) => getComputedStyle(one).opacity < 0.01), null, { timeout: 5000 }).catch(() => {});
    await snap(what);
  };
  const when = async (test, most = 60) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`${size}: this never came: ${test}. Act: ${await ask("film.act")}, line: ${await ask("film.line")}`);
  };
  const must = (isSo, what) => {
    if (!isSo) throw new Error(`${size}: ${what}`);
  };
  const act = (name) => when(`film.act === '${name}'`);
  const name = (text) => when(`[...document.querySelectorAll('.name')].some((one) => one.textContent.includes(film.words.of('${text}')))`);
  await ask(`film.sharpen(${size === "sharp" ? 2 : 1.4})`);
  if (size === "sharp") {
    // The picture for the preview: everybody flies, and the notes with them.
    await act("stepOne");
    await when("film.eye.name === 'fly' && film.eye.k >= 1 && film.ride.speed > 1.05");
    await run(1.6);
    await ask("film.labels.clear()");
    return take("preview", { style: "#together-line, #together-steps, #together-sound { visibility: hidden !important }" });
  }
  await name("wheat");
  await run(1, "01-enough-wheat");
  await name("works");
  await run(0.8, "02-factories");
  await name("third");
  await run(0.9, "03-a-third-gone");
  await when("film.eye.name === 'hungry' && film.eye.k >= 1");
  await run(0, "04-hungry");
  await act("how");
  await run(1.4, "05-dark");
  await act("idea");
  await name("loan");
  await run(0.7, "06-a-loan");
  await name("ourMoney");
  await run(0.9, "07-our-money");
  await name("paidBack");
  await run(0.7, "08-paid-back");
  await when("film.ride.speed > 0.5");
  await run(0.3, "09-it-turns");
  await act("stepOne");
  await name("debt");
  await run(0.9, "10-what-they-owe");
  await when("film.waits === 'stop'");
  await run(1, "11-stop-them");
  if (!isIdle) {
    const button = work.locator(".press");
    await (size.startsWith("phone") ? button.tap() : button.click());
  }
  await when("film.waits !== 'stop'");
  must((await ask("film.isTouched")) !== isIdle, "the button did not count");
  const height = "film.ride.seats.reduce((sum, { at }) => sum + at.y / 12, 0)";
  const flown = await ask(height);
  must(flown > 2.2, `the seats only fly at ${flown.toFixed(2)} m`);
  await run(0.5, "12-stopped");
  await when("film.flow.repay > 0");
  await run(1.6, "13-paid-back");
  await name("debts");
  await run(0.8, "14-debts-stay");
  await act("crunch");
  must((await ask("film.ride.money")) <= 4, "there is still money in the wheel");
  await when("film.ride.speed < 0.01");
  must((await ask(height)) < flown - 0.6, "the seats have not come down");
  await run(1.4, "15-silence");
  await when("film.eye.name === 'hands' && film.eye.k >= 1");
  await run(0.3, "16-every-hand");
  await name("crunchName");
  await run(0.9, "17-crunch");
  await when("film.eye.name === 'shop' && film.eye.k >= 0.9");
  await run(0, "18-bread-nobody-buys");
  await name("closed");
  await run(0.6, "19-closed");
  await act("push");
  await name("newMoney");
  await run(1.1, "20-push-2008");
  await when("film.flow.lend > 10");
  await run(1.3, "21-push-2020");
  await when("film.eye.name === 'wide' && film.eye.k > 0.7");
  await run(0.4, "22-turns-again");
  await name("oneNote");
  const lamps = await ask("film.ride.money");
  must(lamps > 56, `the push brought no more lamps than before: ${lamps}`);
  await run(0.6, "23-old-note");
  await when("film.show.loaves <= 3");
  await run(0.5, "24-buys-less");
  await act("stone");
  await when("film.stone.uniforms.knock.value.w > 0.4");
  await run(0.1, "25-knock-full");
  await name("gold");
  await run(0.8, "26-gold");
  await when("film.eye.name === 'behind' && film.ride.money < 14");
  await run(0.2, "27-still-there");
  await act("stepThree");
  await name("whole");
  await run(0.8, "28-full-inside");
  await name("under");
  await run(0.9, "29-pure");
  await name("in215");
  await run(1.2, "30-half");
  await name("in268");
  await when("film.stone.uniforms.hollow.value > 0.86");
  await run(0.3, "31-hardly-any");
  must((await ask("film.coin.silver.value")) < 0.06, "there is still silver in the coin");
  await when("film.stone.uniforms.open.value < 0.01");
  await run(0.1, "32-same-outside");
  await act("trust");
  await name("hollow");
  await run(0.3, "33-knock-hollow");
  await when("film.stone.uniforms.crack.value > 0.2");
  await run(0.4, "34-let-go");
  await when("film.stone.isBroken");
  await run(0.45, "35-breaks");
  await run(2, "36-empty");
  await act("bitcoin");
  await name("million");
  await run(0.9, "37-one-rule");
  await name("checks");
  await run(1, "38-many-check");
  await name("oneMore");
  await run(0.4, "39-one-more");
  await name("refused");
  await run(0.5, "40-refused");
  await act("honest");
  await name("noHelp");
  await run(1.2, "41-no-help");
  await act("take");
  await name("tooLittle");
  await run(0.9, "42-too-little");
  await name("tooMuch");
  await run(1.4, "43-take-home");
  await act("next");
  await name("minutes");
  await run(0.9, "44-ten-minutes");
  await when("document.querySelector('#together-end')", 40);
  console.log(`${size}: the film took ${Math.round(await ask("film.time"))} s`);
  await run(1.5, "45-end");
  await work.locator("#together-ask").click();
  await run(0.4, "46-truth");
  await ask("document.querySelector('#together-truth').close()");
  // The page tells that it is closed only when the film lets it speak.
  await page.waitForTimeout(200);
  await when("film.words.isOver", 40);
}
