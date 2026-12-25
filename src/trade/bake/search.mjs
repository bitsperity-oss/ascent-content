// Looks for ten orders of wishes that make a good evening: whatever the hand does first, things get better, then they stick,
// and then a shell can free them. Only the starting wishes are chosen here. What happens with them is up to the model.
// node bake/search.mjs <seed> <seconds>
import { createSquare, GOODS, PEOPLE, SHELL, nextHand } from "../model.js";
const g = Object.fromEntries(GOODS.map((x, i) => [x, i])), p = Object.fromEntries(PEOPLE.map((x, i) => [x, i]));
let seed = Number(process.argv[2] ?? 1);
const random = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
const roll = (n) => Math.floor(random() * n);

export function judge(model, plays = 25) {
  const first = createSquare(model);
  if (!first.fits(p.potter, p.baker)) return { points: -99 };
  let shortest = 99, longest = 0, worst = 99, mean = 0, none = 0, wanting = 0, total = 0, stillWanting = 0;
  let mark = 7; const dice = (n) => (mark = (mark * 48271) % 2147483647) % n;
  const ends = new Map();
  for (let k = 0; k < plays; k++) {
    const s = createSquare(model);
    for (let n = 0; ; n++) {
      const open = s.open().filter(([a, b]) => s.holds[a] !== SHELL && s.holds[b] !== SHELL);
      if (!open.length) { shortest = Math.min(shortest, n); longest = Math.max(longest, n); break; }
      s.swap(...open[dice(open.length)]);
    }
    ends.set(s.holds.join(), [...s.holds]);
  }
  for (const h of ends.values()) {
    const s = createSquare(model, h);
    s.had = h.map((good) => good);
    const low = (s) => PEOPLE.filter((_, i) => i !== p.child && s.wish(i) !== s.holds[i]).length;
    wanting += low(s); total++;
    const one = nextHand(s);
    if (one.to < 0 || one.to === p.amara) { none++; worst = 0; continue; }
    const hands = new Set([one.from]);
    for (let n = 0; n < 24; n++) { const { from, to } = nextHand(s); if (to < 0) break; s.swap(from, to); hands.add(to); }
    worst = Math.min(worst, hands.size); mean += hands.size; stillWanting += low(s);
  }
  const points = Math.min(shortest, 6) * 5 + Math.min(longest, 8) * 0.3 + (mean / total) * 2 + worst * 1.5 - (none / total) * 12 + (wanting / total) * 0.6 - stillWanting / total * 0.5;
  return { points, shortest, longest, ends: total, worst, mean: mean / total, none: none / total, wanting: wanting / total, stillWanting: stillWanting / total, open: first.open().length };
}
function begin() {
  const shuffled = (list) => list.map((x) => [random(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
  const all = GOODS.map((_, i) => i);
  const orders = PEOPLE.map((who, i) => {
    if (who === "child") return [g.hen, SHELL, ...shuffled(all.filter((k) => ![g.hen, SHELL].includes(k)))];
    if (who === "farmer") return [g.fiddle, g.hen, ...shuffled(all.filter((k) => ![g.fiddle, g.hen, SHELL].includes(k))), SHELL];
    if (who === "amara") return [g.boots, SHELL, g.fiddle, ...shuffled(all.filter((k) => ![g.boots, SHELL, g.fiddle].includes(k)))];
    return [...shuffled(all.filter((k) => ![SHELL, i].includes(k))).toSpliced(4 + roll(3), 0, i), SHELL];
  });
  return { orders, caution: PEOPLE.map(() => 2 + roll(2)) };
}
let now = begin(); while (judge(now, 1).points === -99) now = begin();
let at = judge(now), best = { r: at, m: now };
const span = 1000 * Number(process.argv[3] ?? 60), start = Date.now();
while (Date.now() - start < span) {
  const heat = 1.4 * (1 - (Date.now() - start) / span) ** 2 + 0.02;
  const next = structuredClone(now);
  if (random() < 0.1) next.caution[roll(10)] = 2 + roll(3);
  else {
    const i = roll(8), l = next.orders[i];
    const last = 9 - (i !== p.amara), from = i === p.amara ? 3 : 0;
    const a = from + roll(last - from), b = from + roll(last - from);
    l.splice(b, 0, ...l.splice(a, 1));
    if (i !== p.amara && l.indexOf(i) < 4) continue;
  }
  const r = judge(next);
  if (r.points > at.points || random() < Math.exp((r.points - at.points) / heat)) [now, at] = [next, r];
  if (r.points > best.r.points) best = { r, m: next };
}
console.log(JSON.stringify(judge(best.m, 2000)), "\n" + JSON.stringify(best.m));
