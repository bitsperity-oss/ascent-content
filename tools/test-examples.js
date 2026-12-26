// The quantities in the narration, independent of the framing and the renderer.
// No network or browser. The tours additionally check when these changes appear.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { buys, foods, inBasket, letters, oven, perLoaf, postage, prices, until } from "../src/hold/figures.js";
import { annual, books, periods } from "../src/drop/figures.js";
import { change, position, workshops } from "../src/breaks/figures.js";
import { bakery, capacity, LOAF } from "../src/flash/loaf.js";
import { envelope, newBag, stamper } from "../src/hers/mint.js";
import { crossing, provider, saved, self, smoothPath, tools } from "../src/morning/measure.js";

// These scenes share a module that reads the motion preference at import.
// No drawing function is called here.
globalThis.matchMedia = () => ({ matches: false });
globalThis.location = { hash: "" };
const { ledgerExample } = await import("../src/seabed/currents.js");
const { paths } = await import("../src/rewrite/canopy.js");
const { cuttingPlan } = await import("../src/pencil/boards.js");
const { submissions } = await import("../src/gravity/check.js");
const { formation } = await import("../src/dont-read/neighbours.js");

const sum = list => list.reduce((a, b) => a + b, 0);
const tenth = n => Number(n.toFixed(1));

test("08 · a price increase and a loss in what the note buys have different denominators", () => {
  assert.deepEqual([letters(postage.first), letters(postage.later)], [19, 16]);
  assert.equal(2002 + until, 2025);
  assert.equal(buys(0), 100);
  assert.equal(buys(until).toFixed(2), "64.07");
  assert.equal(tenth(100 * (prices.at(-1) / prices[2021 - 2002] - 1)), 18.2);
  assert.equal(tenth(100 * (foods[1] / foods[0] - 1)), 32.1);
  assert.deepEqual([oven.initial, oven.improved].map(n => [perLoaf(n), inBasket(n)]), [[10, 4], [8, 5]]);
});

test("09 · spending consumes the output, keeps the history and accounts for the fee", () => {
  const page = ledgerExample();
  const amount = page.balance;
  assert.equal(amount, 10000);
  assert(page.spend());
  assert.deepEqual([page.balance, page.fee], [6800, 200]);
  assert.equal(page.available.get("B:0"), 3000);
  assert.equal(sum([...page.available.values()]) + page.fee, amount);
  assert(!page.available.has("A:0"));
  assert(!page.spend());
  assert.deepEqual(page.history.map(row => row.outpoint), ["A:0", "B:0", "B:1"]);
});

test("10 · the payment can lose and regain a confirmation", () => {
  const branch = { select: 0, again: 0 };
  const views = paths(branch);
  assert.deepEqual([views.left, views.right], [1, 0]);
  branch.select = 1;
  assert.deepEqual([views.left, views.right], [0, 0]);
  branch.again = 1;
  assert.deepEqual([views.left, views.right], [1, 1]);
});

test("11 · same size sale, last price and average execution price", () => {
  assert.deepEqual(books.map(bids => bids.length), [3, 3]);
  assert.deepEqual(books.map(bids => bids.at(-1)), [98, 81]);
  assert.deepEqual(books.map(bids => tenth(sum(bids) / bids.length)), [99, 91.7]);
});

test("11 · a falling median is compatible with several rises", async () => {
  const csv = await readFile(new URL("../vision/Schwankungen.csv", import.meta.url), "utf8");
  const years = csv.trim().split(/\r?\n/).slice(1).map(row => row.split(",").map(Number));
  assert.deepEqual(years.map(row => row[2]), annual);
  assert.deepEqual(years.map(([year]) => year), Array.from({ length: 14 }, (_, i) => 2012 + i));
  assert.equal(sum(years.map(row => row[1])), 5114);
  const mid = start => annual.slice(start, start + 7).sort((a, b) => a - b)[3];
  assert.deepEqual([mid(0), mid(7)], [84.62, 64.63]);
  assert.deepEqual(annual.flatMap((v, i) => v > annual[i - 1] ? [2012 + i] : []), [2013, 2017, 2020, 2021, 2024]);
});

test("11 · both film sequences agree with the 5,114 published daily returns", async () => {
  const csv = await readFile(new URL("../vision/Tagesbewegungen.csv", import.meta.url), "utf8");
  const daily = csv.trim().split(/\r?\n/).slice(1).map((row, i) => {
    const [day, rate, empty, prior] = row.split(",");
    assert.equal(day, new Date(Date.UTC(2012, 0, i + 1)).toISOString().slice(0, 10));
    assert.match(empty + prior, /^[01]{2}$/);
    const r = Number(rate);
    return { day, year: +day.slice(0, 4), r, active: empty + prior === "00", size: Math.abs(Math.expm1(r)) };
  });
  assert.equal(daily.length, 5114);
  const stdev = rows => {
    const mean = sum(rows.map(d => d.r)) / rows.length;
    return +(100 * Math.sqrt(365 * sum(rows.map(d => (d.r - mean) ** 2)) / (rows.length - 1))).toFixed(2);
  };
  annual.forEach((v, i) => assert.equal(stdev(daily.filter(d => d.year === 2012 + i)), v));
  const affected = daily.filter(d => !d.active);
  assert.deepEqual(affected.map(d => d.day), [6, 7, 8, 9].map(n => "2015-01-0" + n));
  assert.equal(stdev(daily.filter(d => d.year === 2015 && d.active)), 71.27);
  for (const [i, period] of periods.entries()) {
    const data = daily.filter(d => d.year >= period.year && d.year < period.year + 7);
    const moves = data.map(d => d.size);
    for (const [j, move] of moves.entries()) {
      // Only ties at the half basis point can be affected by float rounding.
      assert(Math.abs(period.days[j].size - move * 10000) <= .500000001, data[j].day);
    }
    const above = threshold => data.filter(d => d.size > threshold + 1e-12);
    assert.deepEqual([.05, .1, .15, .2].map(n => above(n).length), [[437,126,45,17], [269,43,6,1]][i]);
    assert.equal(above(.1).filter(d => d.active).length, period.jumps);
    assert.equal(+(100 * moves.sort((a, b) => a - b)[period.centre]).toFixed(2), period.median);
  }
});

test("11 · each day keeps its rank, the median has equal sides and exactly ten percent is excluded", () => {
  assert.deepEqual(periods.map(p => p.jumps), [126, 43]);
  assert.deepEqual(periods.map(p => p.median), [1.59, 1.42]);
  assert.deepEqual(periods.map(p => p.days.filter(d => d.size === 1000).length), [1, 0]);
  for (const { days, year, median, centre, jumps } of periods) {
    assert.equal(days.length, 2557);
    assert.equal(centre, 1278);
    const sorted = [...days].sort((a, b) => a.rank - b.rank);
    sorted.forEach(({ rank, size }, k) => {
      assert.equal(rank, k);
      assert(size >= 0 && (k === 0 || sorted[k - 1].size <= size));
      assert.equal(size > 1000, rank >= days.length - jumps);
    });
    assert.equal(sorted[centre].size / 100, median);
    for (let row = 0; row < 7; row++) {
      const expected = (Date.UTC(year + row + 1, 0) - Date.UTC(year + row, 0)) / 86400000;
      assert.deepEqual(days.filter(d => d.year === row).map(d => d.date), Array.from({ length: expected }, (_, i) => i));
    }
  }
});

test("12 · available cash, equity, M2 and order of payment answer separate questions", () => {
  const bank = position(), loss = position({ loans: 80 });
  assert.deepEqual([bank.short, bank.equity], [10, 10]);
  assert.deepEqual([loss.assets, loss.equity], [100, -10]);
  assert.deepEqual([tenth(change(2019, 2025)), tenth(change(2022, 2023))], [45.4, -2.6]);
  const winners = (...args) => workshops(...args).filter(w => w.getsLathe).map(w => w.id);
  assert.deepEqual(winners(0), [0]);
  assert.deepEqual(winners(1), [1]);
  assert.deepEqual(winners(1, true), [0, 1]);
});

test("13 · failed route returns the money, successful route pays two fees", () => {
  const { hands, deal, receipt, channel } = bakery();
  const { lock, steps, word } = deal;
  assert(channel[0] < LOAF);
  assert.deepEqual(steps.map(s => s.until), [120, 80, 40]);
  assert.deepEqual(receipt().amounts, [7, 6, 5]);
  const start = hands.all;
  for (const step of steps) assert(hands.lock(step, lock));
  for (const step of steps.toReversed()) assert(hands.giveBack(step));
  assert.equal(hands.all, start);
  assert.deepEqual(receipt().before, receipt().after);
  for (const step of steps) assert(hands.lock(step, lock));
  for (const step of steps.toReversed()) {
    assert(hands.open(step, word));
    assert(!hands.giveBack(step));
    assert(!hands.open(step, word));
  }
  assert.equal(hands.all, start);
  assert.deepEqual(receipt().delta, [-7, 1, 1, 5]);
  assert.deepEqual(receipt().after.map(sum), steps.map(() => capacity));
});

test("14 · a genuine slip can be spent only once, a fresh slip is usable", () => {
  const mint = stamper();
  const issue = newBag(), receive = newBag();
  const first = envelope(mint.K, issue);
  first.open(mint.press(first.outside));
  const [original] = issue.slips;
  const copy = { ...original };
  const next = envelope(mint.K, receive);
  next.open(mint.swap(original, next.outside));
  assert.equal(receive.size, 1);
  assert(mint.isMine(copy));
  assert(mint.isMine(receive.slips[0]));
  const last = envelope(mint.K, newBag());
  assert.equal(mint.swap(copy, last.outside), undefined);
  assert(mint.swap(receive.slips[0], last.outside));
});

test("15 · the price of wood changes the incentive but not the physical yield", () => {
  const cheap = cuttingPlan(10), dear = cuttingPlan(18);
  for (const run of [cheap, dear]) {
    assert.equal(run.count / run.perLot, 40);
    assert.deepEqual([run.before, run.after, run.percent], [10, 8, 20]);
  }
  assert.deepEqual([cheap.net, dear.net], [-4, 12]);
});

test("16 · approval refers to the reviewed revision with the high-water mark", () => {
  const delivery = submissions();
  const [draft, update] = delivery.versions;
  assert(!delivery.ready(update));
  assert.throws(() => delivery.approve(draft));
  delivery.approve(update);
  assert(delivery.ready(update));
  assert(!delivery.ready(draft));
});

test("17 · a fixed radius loses five birds while the seven nearest remain in view", () => {
  assert.equal(formation(0, 0).count, 7);
  assert.equal(formation(1, 0).count, 2);
  for (let t = 0; t <= 20; t++) {
    const sample = formation(t / 20, 1, t);
    assert.equal(sample.count, 7);
    assert.deepEqual(sample.nearest, [0, 1, 2, 3, 4, 5, 6]);
  }
});

test("18 · active time is separate from the elapsed time for the very same payment", () => {
  assert.deepEqual([tools.first.minutes, tools.dearer.minutes, tools.raise.minutes], [300, 375, 300]);
  assert.deepEqual([tools.high.net, tools.low.minutes], [25, 150]);
  for (const route of [provider, self, smoothPath]) {
    assert.deepEqual([route.start, route.amount, route.fees, route.left], [100000, 84000, 10, 15990]);
  }
  assert.equal(saved, 12);
  assert.equal(provider.elapsed - self.elapsed, 56);
  assert(smoothPath.active < self.active);
  assert.equal(crossing(1).saved, 39);
});
