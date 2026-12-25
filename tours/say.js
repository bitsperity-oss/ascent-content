/**
 * Plays the film for a person who taps a letter, and with MOMENT=idle for one who only watches.
 * With MOMENT=keys the letter is changed from the keyboard.
 * It throws when the real check did not say what the picture shows, or when a line of the narrator never came.
 */
export default async function ({ page, work, snap, size }) {
  const isIdle = process.env.MOMENT === "idle";
  const isPhone = size.startsWith("phone");
  await work.waitForFunction(() => globalThis.film?.act, null, { timeout: 60000 });
  const ask = (code) => work.evaluate(code);
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    await page.waitForTimeout(260);
    if (what) await snap(what);
  };
  const when = async (test, most = 60) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}. Act: ${await ask("film.act")}, line: ${await ask("film.line")}`);
    await page.waitForTimeout(200);
  };
  const says = (key) => `film.line === film.words.of("${key}") && document.querySelector("#together-line.shown")`;
  const must = async (test, what) => {
    if (!(await ask(test))) throw new Error(what);
  };
  await ask(`film.sharpen(${size === "sharp" ? 2 : 1.4})`);
  // From here on only the tour turns the clock, or a slow picture would let the film run on. The clock is the one that asks for the time.
  await ask("void (globalThis.requestAnimationFrame = (then) => (then.length ? 0 : setTimeout(then, 0)))");
  const began = await ask("film.time");

  await when("film.act === 'post' && document.querySelector('.face.lit')");
  await run(0.3, "01-post");
  await when("film.forged");
  await run(0.7, "02-forged");
  await when("document.querySelector('.record.out')");
  await run(0.8, "03-platform");
  await when("document.querySelectorAll('.reply.out').length === 2");
  await run(0.9, "04-believed");
  await when("document.querySelector('.ask.gold.shown')");
  await run(0.8, "05-idea");
  await when("film.act === 'sign' && document.querySelector('.ask.shown') && film.mine.uniforms.written.value > 0.6");
  await run(0.2, "06-sentence");
  await when("film.event && film.mine.strands[0].to > 0.35");
  await run(0.1, "07-tying");
  await when("film.whole().tied > 0.95 && film.whole().holds && film.event.sig.length === 128");
  await run(2, "08-signature");
  await when("film.phone.power > 1.6 && film.act === 'sign'");
  await run(0.6, "09-key");
  await when("film.act === 'travel'");
  await run(2.2, "10-away");
  await when("film.canChange");
  await run(1.2, "11-tap-a-letter");
  if (process.env.MOMENT === "keys") {
    for (let i = 0; i < 6 && (await ask("document.activeElement.id")) !== "letters"; i++) await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await must("film.hand === 1 && !film.whole().holds", "No key changed the letter");
  } else if (!isIdle) {
    const { x, y } = await ask("film.letter(film.spoken.at)");
    if (isPhone) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
    await page.waitForTimeout(100);
    await must("film.hand === 1 && !film.whole().holds", "The tap changed nothing");
  } else await when("film.byStranger");
  await run(0.45, "12-changing");
  await when("film.whole().tied < 0.1 && !film.whole().holds && film.whole().light < 0.1");
  await run(0.7, "13-undone");
  await when(`film.act === 'why' && ${says("why")}`);
  await run(1.6, "14-every-letter");
  await when("film.isTied");
  await run(0.1, "15-all-tied");
  await when("!film.whole().holds");
  await run(0.5, "16-one-changed");
  await when("film.act === 'check'");
  await run(2, "17-copies");
  await when("document.querySelectorAll('.ask.shown').length >= 2");
  await run(0.2, "18-checking");
  await when("film.verdicts");
  await must("film.verdicts.join() === 'true,true,false'", "The three checks did not say what they should");
  await run(1.4, "19-three-checks");
  await when("film.act === 'net'");
  await run(3.4, "20-wave");
  await when(says("name"));
  await run(3.4, "21-nostr");
  await when("document.querySelectorAll('.app.shown').length === 2");
  await run(1.2, "22-apps");
  await when("document.querySelector('.app.left')");
  await run(1.5, "23-moving");
  await when("film.isMoved");
  await run(0.8, "24-moved");
  await must("film.voices() === 48", "Not every voice is signed");
  await when(says("take"));
  await run(2.4, "25-photo");
  await when("document.querySelector('.ask.gold.shown')");
  await run(1.2, "26-key-counts");
  if (size === "sharp") return void (await snap("preview", { style: "p, b, .prints, button { visibility: hidden !important }" }));
  await when("document.querySelectorAll('.app.asks.shown').length === 3");
  await run(1, "27-question");
  await when("film.act === 'over'");
  console.log(`${size}: ${Math.round((await ask("film.time")) - began)} seconds`);
  await when("document.querySelector('#together-end')", 30);
  await page.waitForTimeout(1300);
  await snap("28-end");
  await work.click("#together-ask");
  await page.waitForTimeout(300);
  await snap("29-truth");
  await work.click("#together-back");
  await page.waitForTimeout(300);
  await when("film.words.isOver", 30);
}
