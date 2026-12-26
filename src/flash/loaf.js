// A legible model, in points rather than prices on the live network.
// 0 is Ida, 3 is Tomás, 1 and 2 have never met her. The direct link
// has two points at Ida's end. She has nine on her other channel.
import { lockOf, Network, newWord } from "./pay.js";

export const LOAF = 5;
const pairs = [[0, 1], [1, 2], [2, 3], [0, 3]];
const west = [9, 7, 10, 2];
export const capacity = 12;
const read = (step) => [step.channel.money[step.from], step.channel.money[step.to]];

export function bakery() {
  const hands = new Network(4, pairs, () => 0.5);
  for (const { id, a, b, money } of hands.channels) {
    money[a] = west[id];
    money[b] = capacity - west[id];
  }
  for (const fee of hands.fee) Object.assign(fee, { base: 1, part: 0 });
  const word = newWord();
  const lock = lockOf(word);
  const { steps } = hands.search(0, 3, LOAF);
  const direct = hands.between(0, 3);
  const channel = [direct.money[0], direct.money[3]];
  const before = steps.map(read);
  const atStart = [0, 1, 2, 3].map((id) => hands.owns(id));
  // On completion each station keeps the difference of two HTLCs.
  function receipt() {
    return {
      before, after: steps.map(read),
      delta: atStart.map((initial, id) => hands.owns(id) - initial),
      fees: steps.slice(1).map((next, i) => steps[i].amount - next.amount),
      amounts: steps.map(({ amount }) => amount),
      channel,
    };
  }
  return { hands, deal: { word, lock, steps }, receipt, channel };
}
