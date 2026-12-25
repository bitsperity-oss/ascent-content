/** Writes in the sand, pulls the sea over it, lets the visitor build its tower, pulls again, and stays until the last page. */
export default async function ({ page, work, snap, drag, size }) {
  await work.waitForFunction(() => globalThis.film?.time > 0.3, null, { timeout: 25000 });
  // From here on the clock only goes when the tour says so. A slow machine takes the same pictures as a fast one.
  await work.evaluate(() => {
    const next = globalThis.requestAnimationFrame.bind(globalThis);
    let still;
    globalThis.requestAnimationFrame = (fn) => next((now) => fn((still ??= now)));
  });
  await page.waitForTimeout(200);
  // In small pieces, and the graphics card finishes each before the next.
  const run = (seconds) => work.evaluate(async (seconds) => {
    const gl = document.querySelector("#beach").getContext("webgl2");
    for (let left = seconds; left > 0.001; left -= 0.5) {
      await film.run(Math.min(0.5, left));
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
      if (gl.isContextLost()) throw new Error("The graphics card gave up");
      // The crab may be surprised by a line, but it does not stay on it.
      const { act, crab, written } = film;
      const isOn = (act.name === "write" || act.name === "pull") && written.lines.flat().some(([x, z]) => Math.hypot(x - crab.x, z - crab.z) < 0.2);
      film.trod = isOn ? (film.trod ?? 0) + 1 : 0;
      if (film.trod > 2) throw new Error(`The crab stands on the writing at ${crab.x.toFixed(2)}, ${crab.z.toFixed(2)}`);
    }
  }, seconds);
  const now = () => work.evaluate(() => ({ act: film.act.name, front: film.tide.front, long: film.written.long, lines: film.written.lines.length, byHand: film.written.byHand, isGone: film.written.isGone, keeps: !!film.act.keeps, isOver: !!film.words.isOver, kind: film.hand.kind }));
  const must = async (what, test) => {
    const state = await now();
    if (!test(state)) throw new Error(`${what}: ${JSON.stringify(state)}`);
  };
  const until = async (what, seconds, test) => {
    for (let s = 0; s < seconds; s += 0.5) {
      if (test(await now())) return;
      await run(0.5);
    }
    throw new Error(`${what} did not happen: ${JSON.stringify(await now())}`);
  };

  // At a spot: a row of pictures, close together where it goes fast.
  const rows = {
    turn: [5.2, 0.7, 0.7, 3.2, 1.6, 1.6, 2.2, 1.4, 1.3, 1.6, 1.4, 1.2, 1, 0.5, 0.3, 0.3, 0.4, 0.8],
    light: [1.4, 0.3, 2.5, 4, 5, 4],
    coast: [3.5, 2, 2, 2, 3, 3],
    room: [4.2, 1.6, 1.6, 2.4, 3.4, 5],
  };
  const spot = new URL(page.url()).searchParams.get("spot");
  if (spot === "alone") {
    // Nobody touches anything, and it still goes to the end.
    let seen = "";
    for (let s = 0; s < 260 && !(await now()).isOver; s += 3) {
      await run(3);
      const { act } = await now();
      if (act !== seen) await snap(`alone-${String(s).padStart(3, "0")}-${(seen = act)}`);
    }
    await must("The film did not end by itself", ({ isOver, byHand }) => isOver && !byHand);
    return;
  }
  if (spot === "keys") {
    // The same without a pointer.
    await run(1);
    await work.locator("#key-write").focus();
    await page.keyboard.press("Enter");
    await run(4);
    await snap("keys-a");
    await must("The key wrote nothing", ({ byHand, long }) => byHand && long > 1);
    await until("The sea being ready to be pulled", 25, ({ act }) => act === "pull");
    await work.locator("#key-tide").focus();
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press("ArrowDown");
      await run(0.7);
    }
    await snap("keys-b");
    await run(2);
    await must("The keys did not pull the sea", ({ isGone }) => isGone);
    return;
  }
  if (spot === "word") {
    // A long word with dots over a letter, by hand, stroke by stroke. It has to be the word on the tower.
    await run(5);
    const strokes = await work.evaluate(() => {
      const lines = film.laid("wunderschöne muscheln");
      return lines.map((line) => line.filter((_, i) => i % 3 === 0 || i === line.length - 1).map(([x, z]) => film.pointAt(x, 0.05, z)));
    });
    for (const [first, ...rest] of strokes) {
      await page.mouse.move(first.x, first.y);
      await page.mouse.down();
      for (const at of rest) await page.mouse.move(at.x, at.y);
      await page.mouse.up();
    }
    await run(0.3);
    await must(`Not all ${strokes.length} strokes were kept`, ({ lines, byHand }) => byHand && lines === strokes.length);
    await snap("word-a");
    await until("The tower", 60, ({ act }) => act === "light");
    await run(1);
    for (const name of ["b", "c", "d"]) {
      await snap(`word-${name}`);
      await run(2.2);
    }
    return;
  }
  if (spot) {
    for (const [i, seconds] of rows[spot].entries()) {
      await run(seconds);
      // Without words, for the preview.
      await snap(`${spot}-${String.fromCharCode(97 + i)}`, size === "sharp" ? { style: "p, button { visibility: hidden }" } : {});
    }
    return;
  }

  const { width, height } = page.viewportSize();
  const at = (u, v) => ({ x: width * u, y: height * v });
  await run(3.2);
  await snap("0-beach");
  await until("The beach being ready to write on", 20, ({ act }) => act === "write");
  await run(4);

  // A wave and a stroke, by hand.
  await drag(at(0.36, 0.64), at(0.48, 0.52));
  await run(0.1);
  await drag(at(0.48, 0.52), at(0.6, 0.66));
  await run(0.3);
  await must("The hand wrote nothing", ({ byHand, long }) => byHand && long > 0.5);
  await snap("1-written");
  await until("The sea being ready to be pulled", 12, ({ act }) => act === "pull");
  await run(0.5);
  await drag(at(0.5, 0.2), at(0.5, 0.76), async () => {
    await must("The hand does not hold the sea", ({ kind }) => kind === "sea");
    for (const name of ["a", "b", "c"]) {
      await run(0.45);
      await snap(`2-pulled-${name}`);
    }
    await run(2.6);
  });
  await must("The sea did not take the words", ({ isGone, lines }) => isGone && lines === 0);
  await run(0.9);
  await snap("3-gone-a");
  await run(0.9);
  await snap("3-gone-b");

  // The rest it does alone, also the writing.
  await until("The second writing", 20, ({ act, byHand }) => act === "write" && !byHand);
  await until("The visit", 40, ({ act }) => act === "turn");
  await run(12);
  await snap("4-tea");
  await until("The lantern", 40, ({ act }) => act === "light");
  await until("The second pull", 10, ({ act }) => act === "hold");
  await run(3.4);
  await drag(at(0.6, 0.3), at(0.6, 0.86), async () => {
    await run(4);
    await must("The sea does not come up to the tower", ({ kind, front }) => kind === "sea" && front > 0.45);
    await snap("5-flood");
  });
  await must("The tower lost the words", ({ keeps }) => keeps);
  await until("The coast", 40, ({ act }) => act === "coast");
  await run(8);
  await snap("6-coast");
  await until("The eyes", 30, ({ act }) => act === "eyes");
  await until("The room", 20, ({ act }) => act === "room");
  await run(8);
  await snap("7-shelf");
  await until("The end", 45, ({ isOver }) => isOver);
  await run(2);
  await snap("8-end");
}
