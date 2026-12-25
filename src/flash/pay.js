// The payments, reckoned for real: channels with money on both sides, a way searched through them, and on every step of it a promise that only
// opens for the word whose SHA-256 is the lock. No money moves and nothing is drawn here.
import { sha256 } from "@noble/hashes/sha2.js";

export const newWord = () => crypto.getRandomValues(new Uint8Array(32));
export const lockOf = (word) => sha256(word);
export const fits = (word, lock) => sha256(word).every((byte, i) => byte === lock[i]);

/** Amounts are thousandths of a satoshi, as in Lightning itself. */
export class Network {
  /** pairs: [hut, hut]. random gives how the money lies on the two sides. */
  constructor(count, pairs, random) {
    this.channels = pairs.map(([a, b], id) => {
      const size = 2e8 * (0.6 + random());
      const here = size * (0.25 + random() * 0.5);
      return { id, a, b, money: { [a]: Math.round(here), [b]: Math.round(size - here) } };
    });
    this.at = Array.from({ length: count }, () => []);
    for (const channel of this.channels) for (const hut of [channel.a, channel.b]) this.at[hut].push(channel);
    /** What a hut keeps for passing something on: one satoshi, and a tiny part. */
    this.fee = Array.from({ length: count }, () => ({ base: 1000, part: 20 + Math.round(random() * 180) }));
    this.dark = new Set();
  }
  between(a, b) {
    return this.at[a].find((channel) => channel.a === b || channel.b === b);
  }
  neighbours(hut) {
    return this.at[hut].map((channel) => (channel.a === hut ? channel.b : channel.a)).filter((next) => !this.dark.has(next));
  }
  toll(hut, amount) {
    return this.fee[hut].base + Math.ceil((amount * this.fee[hut].part) / 1e6);
  }
  /**
   * The cheapest way (Dijkstra), searched from the one who gets paid, because the tolls add up in that direction.
   * Gives back the steps from the payer to the payee and every hut that was looked at, in that order.
   */
  search(from, to, amount, { avoid = new Set(), dear = () => 0 } = {}) {
    const best = new Map([[to, { cost: 0, amount, next: undefined }]]);
    const open = new Set([to]);
    const seen = [];
    while (open.size > 0) {
      let hut;
      for (const one of open) if (hut === undefined || best.get(one).cost < best.get(hut).cost) hut = one;
      open.delete(hut);
      seen.push(hut);
      if (hut === from) break;
      const here = best.get(hut);
      for (const channel of this.at[hut]) {
        const before = channel.a === hut ? channel.b : channel.a;
        if (this.dark.has(before) || avoid.has(before) || channel.money[before] < here.amount) continue;
        const toll = before === from ? 0 : this.toll(before, here.amount);
        const cost = here.cost + toll + 400 + dear(before, hut);
        if (best.has(before) && best.get(before).cost <= cost) continue;
        best.set(before, { cost, amount: here.amount + toll, next: hut, channel, moves: here.amount });
        open.add(before);
      }
    }
    if (!best.has(from)) return { steps: undefined, seen };
    const steps = [];
    for (let hut = from; hut !== to; ) {
      const { next, channel, moves } = best.get(hut);
      steps.push({ from: hut, to: next, channel, amount: moves });
      hut = next;
    }
    return { steps: this.withDeadlines(steps), seen };
  }
  /** Every promise lasts longer than the one that hangs on it, or the one in the middle could be left with the loss. */
  withDeadlines(steps) {
    return steps.map((step, i) => ({ ...step, until: 40 * (steps.length - i) }));
  }
  /** A way that a hand has drawn. */
  along(huts, amount) {
    const steps = [];
    let need = amount;
    for (let i = huts.length - 1; i > 0; i--) {
      steps.unshift({ from: huts[i - 1], to: huts[i], channel: this.between(huts[i - 1], huts[i]), amount: need });
      if (i > 1) need += this.toll(huts[i - 1], need);
    }
    return this.withDeadlines(steps);
  }
  /** Forward: a promise. The money lies in a box between two huts, and neither has it now. */
  lock(step, lock) {
    if (step.channel.money[step.from] < step.amount) return false;
    step.channel.money[step.from] -= step.amount;
    step.box = { lock, state: "shut" };
    return true;
  }
  /** The word has come back this far. For the right one the promise becomes a payment, and the money is one hut further. */
  open(step, word) {
    if (step.box?.state !== "shut" || !fits(word, step.box.lock)) return false;
    step.box.state = "open";
    step.channel.money[step.to] += step.amount;
    return true;
  }
  /** The time is up: everybody has what they had. */
  giveBack(step) {
    if (step.box?.state !== "shut") return false;
    step.box.state = "returned";
    step.channel.money[step.from] += step.amount;
    return true;
  }
  /** What a hut owns in all its channels. */
  owns(hut) {
    return this.at[hut].reduce((sum, { money }) => sum + money[hut], 0);
  }
  get all() {
    return this.channels.reduce((sum, { money, a, b }) => sum + money[a] + money[b], 0);
  }
}
