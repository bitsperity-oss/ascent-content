/** Plays Give It Gravity from the sheet to the bridge: with the hand where a hand is needed, ahead of the clock where one only watches. */
export default async function ({ page, work, snap, drag, size }) {
  await work.waitForFunction(() => globalThis.film);
  const film = (code, what) => work.evaluate(code, what);
  const run = (seconds) => film((s) => globalThis.film.run(s), seconds);
  const must = (isTrue, what) => {
    if (!isTrue) throw new Error(what);
  };
  /** Runs ahead until the film is in this act. */
  const reach = async (act, atMost = 90) => {
    for (let i = 0; i < atMost; i++) {
      if ((await film(() => globalThis.film.act)) === act) return;
      await run(1);
    }
    throw new Error(`The film never came to ${act}, it stands in ${await film(() => globalThis.film.act)}`);
  };
  const picture = async (name, options) => {
    // Stills are looked at in every pixel the screen has.
    if (size === "sharp") await film(() => (globalThis.film.sharpen(2), globalThis.film.run(1 / 60)));
    await page.waitForTimeout(350);
    await snap(name, options);
  };
  const { width: W, height: H } = page.viewportSize();
  if (size !== "sharp") await film(() => globalThis.film.sharpen(1));

  await run(5.6);
  await picture("01-sheet");
  await drag({ x: W * 0.5, y: H * 0.4 }, { x: W * 0.58, y: H * 0.5 });
  await run(1.6);
  await picture("02-falls");
  await reach("first", 12);
  await run(1);
  await picture("03-alone");
  await run(3);
  await picture("03-somebody-passes");
  for (let i = 0; i < 20 && (await film(() => globalThis.film.hand.count)) < 1; i++) await run(0.5);
  await run(1.6);
  await picture("03-stays");
  await reach("throw", 12);

  // The hand throws, then a key does.
  const before = await film(() => globalThis.film.hand.count);
  for (const [a, b] of [[[0.2, 0.72], [0.36, 0.76]], [[0.82, 0.6], [0.8, 0.44]], [[0.3, 0.2], [0.2, 0.3]]]) {
    await drag({ x: W * a[0], y: H * a[1] }, { x: W * b[0], y: H * b[1] });
    await run(0.7);
  }
  await picture("04-thrown");
  await run(5);
  must((await film(() => globalThis.film.hand.count)) > before, "No thrown light was caught");
  const many = await film(() => globalThis.film.guests.length);
  await work.focus("#hand");
  await page.keyboard.press("Enter");
  await run(0.1);
  must((await film(() => globalThis.film.guests.length)) > many, "The button did not throw a light");
  await film(() => document.activeElement.blur());
  await run(3);
  await picture("05-more");
  await reach("grow", 60);
  await run(7);
  await picture("06-disk");
  await reach("stand", 20);
  await run(1.7);
  await picture("07-silence");
  await run(0.9);
  await picture("08-there");
  if (size === "sharp") {
    await run(7.2);
    await film(() => (globalThis.film.look.exposure.value = 0.86));
    await picture("preview", { style: "p, button { visibility: hidden !important }", clip: { x: 130, y: 0, width: 1024, height: 640 } });
    await film(() => (globalThis.film.look.exposure.value = 1));
    await run(2.3);
  } else await run(9.5);
  await picture("09-horizon");
  must((await film(() => globalThis.film.space.heavy.value)) > 0.99, "The hole did not grow");

  await reach("moments", 20);
  await run(2);
  // A picture is caught out of the ring.
  const at = await film(() => {
    const all = globalThis.film.pictures.map((one, i) => ({ i, ...globalThis.film.onPage(one.at) }));
    return all.find(({ x, y }) => x > 40 && x < innerWidth - 40 && y > 90 && y < innerHeight - 90);
  });
  if (at) {
    await drag(at, at);
    await run(2.4);
    must(await film((i) => globalThis.film.pictures[i].isSeen, at.i), "The picture that was touched did not come");
  } else await run(5);
  await picture("10-caught");
  await run(6);
  await picture("11-next");
  await film(() => globalThis.film.pictures.forEach((one) => one.key !== "contract" && (one.isSeen = true)));
  for (let i = 0; i < 20 && !(await film(() => globalThis.film.pictures.find((one) => one.key === "contract").isSeen)); i++) await run(0.5);
  await run(4.7);
  await picture("12-two");
  await run(4);
  await picture("13-contract");
  await reach("trouble", 30);
  await run(3.4);
  await picture("14-broken");
  await run(3.4);
  await picture("15-somebody-else");
  await reach("fall", 20);
  await run(2.9);
  await picture("16-falls-in");
  await reach("bridge", 10);
  await run(4.6);
  await picture("17-pencil");
  await run(3.4);
  await picture("18-wood");
  await run(1.8);
  await picture("18-long");
  await run(4.4);
  await picture("19-nora");
  await run(10.5);
  await picture("20-both");
  if (size === "sharp") await picture("bridge", { style: "p, button { visibility: hidden !important }" });
  await run(5);
  await picture("21-name");
  for (let i = 0; i < 40 && !(await work.$("#together-end.shown")); i++) await run(1);
  await run(2);
  await picture("22-end");
  await work.click(".together-ask, #together-ask");
  await picture("23-truth");
  await page.keyboard.press("Escape");
  // The page reports that it was closed in its own time, and the film ends after that.
  await work.waitForFunction(() => !document.querySelector("dialog[open]"));
  for (let i = 0; i < 20 && !(await film(() => globalThis.film.words.isOver)); i++) await run(1);
  must(await film(() => globalThis.film.words.isOver), "The film did not end");
}
