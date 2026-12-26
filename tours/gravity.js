/**
 * Plays the film from the first evening to the bridge, with a picture for every sentence that matters. Nothing in it waits for a hand, so
 * MOMENT=idle is the same film. It throws when something never comes, and when a changed rating is not found out.
 */
export default async function ({ page, work, snap, size }) {
  await work.waitForFunction(() => globalThis.film?.to, null, { timeout: 90000 });
  const ask = (code) => work.evaluate(code);
  const isSharp = size === "sharp";
  const run = async (seconds, what, options) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    // The words fade in their own time, not in that of the film.
    await page.waitForTimeout(620);
    if (what) await snap(what, options);
  };
  const when = async (test, most = 60) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}. Act: ${await ask("film.act")}, line: ${await ask("film.line")}`);
  };
  const tag = (text) => `[...document.querySelectorAll(".tag")].some((one) => one.textContent.includes(film.words.of("${text}")))`;
  await ask(`film.sharpen(${isSharp ? 2 : 1})`);
  // The clock stands still while a picture is taken: the film only goes on when it is asked to.
  await ask("{ const [next, now] = [requestAnimationFrame.bind(window), performance.now()]; window.requestAnimationFrame = (then) => next(() => then(now)); }");

  await run(0.1, "00-first-frame");
  await run(1.2, "00-star");
  await when("document.querySelector('.tag.name')");
  await run(2, "01-an-idea");
  await when(tag("aSong"));
  await run(0.8, "02-or-a-song");
  await when(tag("nobody"));
  await run(1, "03-alone");
  await when("film.act === 'sites' && document.querySelectorAll('.tag.name').length > 1");
  await run(0.7, "04-a-website");
  await when(tag("theCut"));
  await run(0.8, "05-it-keeps-a-part");
  await when("document.querySelector('#site.left')");
  await run(1.3, "06-reviews-stay");
  await when("film.act === 'pull' && film.S.come > 0.99");
  await run(0.8, "07-say-it");
  await when("film.S.find > 0.99 && document.querySelector('#find .box span').textContent === film.words.of('find').word");
  await run(0.1, "08-she-searches");
  await when(tag("sayHelp"));
  await run(0.3, "08-she-answers");
  await when("film.act === 'pull' && film.guests.length > 2");
  await run(0.6, "09-they-come");
  await run(2.9, "09-they-stay");
  await when("film.act === 'stand'");
  await run(0.8, "10-silence");
  await run(1.2, "11-there");
  if (isSharp) {
    await run(2.4);
    await ask("film.look.exposure.value = 0.9");
    await run(1 / 60, "preview", { style: "p, button, ol { visibility: hidden !important }", clip: { x: 32, y: 0, width: 1216, height: 760 } });
    await ask("film.look.exposure.value = 1");
  } else await run(2.3, "12-the-idea-has-weight");
  await when("film.act === 'river' && film.review.known === 1");
  await run(0.23, "12b-water-mark");
  await when("film.act === 'one' && document.querySelector('.mark')");
  await run(0.9, "13-step-one");
  await when(tag("herJob"));
  await run(1.1, "14-everybody-can-find-it");
  await when("film.act === 'two' && film.S.come > 0.99");
  await run(0.3, "15-an-offer");
  await when("film.act === 'two' && document.querySelectorAll('.mark').length > 1");
  await run(1.2, "16-both-sign");
  await when("film.review.look === 1");
  await run(0.25, "16b-first-version");
  await when("film.review.draw > 0.45");
  await run(0.19, "16c-revision");
  await when("film.review.accept === 1");
  if (!(await ask("!film.deal.paid && film.review.versions[0] !== film.review.versions[1] && film.deal.signatures.length === 2"))) throw new Error("Missing review before payment");
  await run(0.46, "16d-two-versions");
  await when(tag("sums"));
  await run(0.6, "17-the-work");
  await when(`[...document.querySelectorAll(".tag")].some((one) => one.textContent.includes(film.words.of("money")[0]))`);
  await run(1, "18-the-money");
  await when("film.act === 'three' && film.deal.paid && film.deal.accepted && document.querySelector('#marks .mark')");
  await run(1.2, "19-nora-reviews");
  await when("film.act === 'name' && film.S.good > 0.99");
  await run(0.7, "20-signed-too");
  await when("document.querySelector('#good .broken')");
  await run(0.4, "21-nobody-changes-it");
  const room = await work.evaluate(() => {
    const rect = key => document.querySelector("#good .broken " + key).getBoundingClientRect();
    const warning = rect("em");
    return Math.min(warning.left - rect(".about").right, warning.left - rect(".word").right, rect("q").top - warning.bottom);
  });
  if (!(room >= 4)) throw new Error("Warning overlaps the review, space " + room);
  if (!(await ask("film.isForgeryFound"))) throw new Error("A changed rating was not found out");
  await when("film.S.copies > 0.99");
  await run(0.5, "22-many-places");
  await when("film.S.key > 0.99");
  await run(0.8, "23-on-her-key");
  await when("film.places.mira.off > 1.6");
  await run(0.1, "24-takes-it-along");
  await when("film.review.same === 1");
  await run(0.1, "25-ten-reviews");
  await when("film.review.limit === 1");
  await run(0.27, "26-one-project");
  await when(tag("together"));
  await run(0.6, "27-on-site");
  await when(tag("later"));
  await run(0.42, "28-free-choice");
  await when("film.act === 'fall'");
  await run(1.4, "29-the-drawing-comes");
  await when("film.act === 'bridge'");
  await run(1.8, "30-pencil");
  await run(3, "31-take-home");
  await when(tag("carried"));
  await run(1.6, "32-goes-along");
  await when("document.querySelector('#together-line')?.dataset.key === 'next'");
  await run(2, "33-next");
  await when("document.querySelector('#together-end')", 60);
  await run(0.5, "34-end");
  await work.click("#together-ask");
  await page.waitForTimeout(300);
  await snap("35-truth");
  await page.keyboard.press("Escape");
  await work.waitForFunction(() => !document.querySelector("dialog[open]"));
  // The page reports that it was closed in its own time, and the film ends after that.
  for (let i = 0; i < 25 && !(await ask("film.words.isOver")); i++) await run(1);
  if (!(await ask("film.words.isOver"))) throw new Error("The film did not end");
  console.log(`The film took ${Math.round(await ask("film.time"))} seconds.`);
}
