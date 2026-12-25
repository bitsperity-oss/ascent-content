/** Leads the flash to the sea, pulls it back up, leads Ida's light from hut to hut, lets a stranger try to keep it, and then lets the whole bay pay. */
/** In this order. A picture can take longer than a short act, so this one or a later one will do. */
const ACTS = ["leader", "strike", "pull", "bread", "lead", "keep", "word", "turn", "same", "all", "name", "over", "finished"];
export default async function ({ page, work, snap, drag, size }) {
  await work.waitForFunction(() => globalThis.film);
  const state = (fn, arg) => work.evaluate(fn, arg);
  const act = (name) => work.waitForFunction(([acts, name]) => acts.indexOf(film.act.name) >= acts.indexOf(name), [ACTS, name], { timeout: 60000 });
  const wait = (seconds) => state((seconds) => film.wait(seconds), seconds);
  const sure = (isTrue, what) => {
    if (!isTrue) throw new Error(what);
  };
  if (size === "sharp") {
    // The picture for the preview: the payment and the flash side by side.
    await state(() => film.jump("bread"));
    await act("lead");
    await state(() => (film.idle = 99));
    await act("keep");
    await act("word");
    await act("same");
    await state(() => film.sharpen(2));
    await wait(0.55);
    return snap("preview", { style: "p, button, #names { visibility: hidden !important }" });
  }

  // 1. The flash
  await act("leader");
  await wait(1.2);
  await snap("01-take");
  const [sky, air, ground] = await state(() => [600, 330, -4].map((y) => film.onScreen({ x: -262, y, z: -10 })));
  await drag(sky, air, async () => {
    await wait(0.9);
    await snap("02-leads");
    const { x, y } = await state(() => film.onScreen(film.flash.tip));
    sure(Math.hypot(x - air.x, y - air.y) < 70, `The light does not stick to the hand: ${x}, ${y}`);
  });
  await drag(air, ground, () => act("strike"));
  sure(await state(() => film.flash.growth.sites.length > 100), "Nothing has grown");
  await snap("03-flash");
  await act("pull");
  await wait(2.8);
  await snap("04-again");
  await drag(ground, { x: air.x, y: air.y + 30 }, async () => {
    await wait(0.8);
    await snap("05-halfway");
    const share = await state(() => film.flash.state.back / film.flash.state.long);
    sure(share > 0.15 && share < 0.85, `The bright front is not at the hand: ${share}`);
  });
  await drag(air, { x: air.x, y: 12 }, async () => {
    await wait(0.8);
    await snap("06-up");
  });

  // 2. The bread
  await act("bread");
  await wait(5.8);
  await snap("07-ida");
  await wait(7);
  await snap("08-tomas");
  const before = await state(() => ({ all: film.net.all, ida: film.net.owns(film.IDA), tomas: film.net.owns(film.TOMAS) }));
  await act("lead");
  await wait(1);
  await snap("09-between");
  const huts = await state(() => [film.IDA, ...film.net.search(film.IDA, film.TOMAS, 3e6, { avoid: new Set(film.homes.keys().filter((i) => i >= film.slope)) }).steps.map(({ to }) => to)]);
  for (let i = 1; i < 4; i++) {
    const [from, to] = await state(([a, b]) => [film.hutScreen(a), film.hutScreen(b)], [huts[i - 1], huts[i]]);
    await drag(from, to);
    await work.waitForFunction((i) => film.shown.steps.length >= i && film.shown.at >= i, i, { timeout: 5000 });
    await wait(0.15);
  }
  await snap("10-led");
  sure(await state((hut) => film.shown.steps[2].to === hut, huts[3]), "The light did not go where the hand led it");
  await state(() => (film.idle = 99)); // the film leads the rest
  await act("keep");
  sure(await state(() => film.shown.steps.every(({ box }) => box.state === "shut")), "A box is open before the word is said");
  await wait(1);
  const at = await state(() => film.hutScreen(film.shown.steps[2].to));
  await drag(at, { x: at.x + 1, y: at.y + 1 });
  await work.waitForFunction(() => film.secret.thief !== undefined, undefined, { timeout: 5000 });
  await wait(4.4);
  await snap("11-keeps");
  await work.waitForFunction(() => film.lockHeat() > 0.75, undefined, { timeout: 15000 });
  await snap("12-does-not-fit");
  await act("word");
  const after = await state(() => ({ all: film.net.all, ida: film.net.owns(film.IDA) }));
  sure(after.all === before.all && after.ida === before.ida, "Ida did not get everything back");
  await work.waitForFunction(() => document.querySelector("#together-line").classList.contains("shown"), undefined, { timeout: 15000 });
  await wait(0.9);
  sure(await state(() => !film.shown.steps.some(({ to }) => to === film.secret.thief)), "The way goes through the one who kept it");
  await snap("13-word");
  // The word comes from the keyboard: whoever has no pointer gets as far.
  await (await work.$("#huts button")).focus();
  await page.keyboard.press("Enter");
  await work.waitForFunction(() => film.shotName() === "lock", undefined, { timeout: 5000 });
  await wait(3.4);
  await snap("14-held");
  await wait(0.5);
  await snap("14b-fits");
  await act("turn");
  await wait(0.9);
  await snap("15-back");
  await act("same");
  await wait(0.1);
  await snap("16-same");
  await wait(1.6);
  await snap("17-both");
  sure(await state(() => film.secret.opened > 3), "A box is still shut");
  sure((await state(() => film.net.owns(film.TOMAS))) === before.tomas + 3e6, "Tomás was not paid");

  // 3. Everybody
  await act("all");
  await wait(6);
  await snap("18-bay");
  const [a, b] = await state(() => {
    const seen = film.homes.map((home, i) => ({ i, ...film.onScreen(home) })).filter(({ x, y }) => x > 40 && x < film.W - 40 && y > 90 && y < film.H - 60);
    return [seen.reduce((p, q) => (q.x < p.x ? q : p)), seen.reduce((p, q) => (q.x > p.x ? q : p))];
  });
  await drag(a, b);
  sure(await state(() => film.crowd.some(({ isMine }) => isMine)), "Drawing sent nothing");
  await wait(0.7);
  await snap("19-mine");
  await wait(9);
  await snap("20-many");
  await wait(7.5);
  await snap("21-all");
  sure(await state(() => film.paid() > 60 && film.net.all), "Hardly anybody has paid");
  sure((await state(() => film.net.all + film.crowd.flatMap(({ steps }) => steps).filter(({ box }) => box.state === "shut").reduce((sum, { amount }) => sum + amount, 0))) === before.all, "Money was lost or made");

  // 4. The name
  await act("name");
  await wait(1.6);
  await snap("22-name");
  await work.waitForFunction(() => document.querySelector("#together-end.shown"), undefined, { timeout: 30000 });
  await wait(1);
  await snap("23-star");
  await (await work.$(".together-ask, #together-ask")).click();
  await wait(0.5);
  await snap("24-real");
  sure(await state(() => document.querySelector("#together-truth").scrollTop === 0), "The last page does not open at its beginning");
}
