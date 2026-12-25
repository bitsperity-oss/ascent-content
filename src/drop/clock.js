// The rule itself, as every node checks it: 50 coins for each of the first 210,000 blocks, then half as many, down to nothing.
export const PERIOD = 210_000;
export const LAST = 33; // from here on there is nothing new
const COIN = 100_000_000n;
export const subsidy = (halvings) => (halvings >= 64 ? 0n : (50n * COIN) >> BigInt(halvings));
/** All satoshi there are before the block of this height. */
export function issued(height) {
  let sum = 0n;
  for (let n = 0, from = 0; from < height && n < 64; n++, from += PERIOD) sum += subsidy(n) * BigInt(Math.min(PERIOD, Math.floor(height) - from));
  return sum;
}
export const ALL = issued(LAST * PERIOD);
export const share = (epoch) => Number((issued(epoch * PERIOD) * 1_000_000_000n) / ALL) / 1e9;

// Days that are known, then ten minutes a block.
const KNOWN = [[0, Date.UTC(2009, 0, 3)], [210_000, Date.UTC(2012, 10, 28)], [420_000, Date.UTC(2016, 6, 9)], [630_000, Date.UTC(2020, 4, 11)], [840_000, Date.UTC(2024, 3, 20)], [981_472, Date.UTC(2026, 11, 24)]];
const TEN_MINUTES = 600_000;
export function dayOf(epoch) {
  const height = epoch * PERIOD;
  const next = KNOWN.findIndex(([at]) => at > height);
  if (next < 0) return new Date(KNOWN.at(-1)[1] + (height - KNOWN.at(-1)[0]) * TEN_MINUTES);
  const [[h0, d0], [h1, d1]] = [KNOWN[next - 1], KNOWN[next]];
  return new Date(d0 + ((height - h0) / (h1 - h0)) * (d1 - d0));
}
/** Where the chain stands on this day, as far as it can be known without a network. A wrong clock is not believed. */
export function epochOf(date) {
  const [height, day] = KNOWN.at(-1);
  return Math.min(4.98, (height + Math.max(0, date - day) / TEN_MINUTES) / PERIOD);
}
