// The real thing: 70 headers of May 2010, and the payment that is pulled out of one of them.
import { isEnough, read, sha256, START, stir, twice, write } from "./sha256.js";

const [chain, payment] = await Promise.all([fetch("chain.json").then((r) => r.json()), fetch("pizza.bin").then(async (r) => new Uint8Array(await r.arrayBuffer()))]);
export const PIZZA = 57043;
export const COINS = 10000;
const raw = read(chain.headers);
const count = raw.length / 80;
const header = (i, from = raw) => from.slice(i * 80, i * 80 + 80);
/** height: hash, as the world knows them */
export const TRUE = new Map();
for (let i = 0; i < count; i++) TRUE.set(chain.first + i, write(twice(header(i))));
chain.last.forEach((hash, i) => TRUE.set(chain.tip - chain.last.length + 1 + i, hash));

/** The newest block, about: one every ten minutes since these were written down. */
export const tip = () => chain.tip + Math.max(0, Math.floor((Date.now() / 1000 - chain.when) / 600));
export const last = chain.tip;

// Most of the payment never changes, so its hash is prepared up to the place where the amount stands.
const see = new DataView(payment.buffer);
const fixed = Math.floor(chain.valueAt / 64);
const ready = START.slice();
const some = new Int32Array(16);
for (let at = 0; at < fixed; at++) {
  for (let i = 0; i < 16; i++) some[i] = see.getInt32(at * 64 + i * 4);
  stir(ready, some, 0);
}
function idOf(coins) {
  const rest = payment.slice(fixed * 64);
  new DataView(rest.buffer).setBigInt64(chain.valueAt - fixed * 64, BigInt(Math.round(coins * 1e8)), true);
  const long = new Uint8Array(rest.length > 55 ? 128 : 64);
  long.set(rest);
  long[rest.length] = 0x80;
  const view = new DataView(long.buffer);
  view.setUint32(long.length - 4, payment.length * 8);
  const state = ready.slice();
  for (let at = 0; at < long.length; at += 64) {
    for (let i = 0; i < 16; i++) some[i] = view.getInt32(at + i * 4);
    stir(state, some, 0);
  }
  const once = new Uint8Array(32);
  const out = new DataView(once.buffer);
  state.forEach((word, i) => out.setInt32(i * 4, word));
  return once;
}
const join = (a, b) => {
  const both = new Uint8Array(64);
  both.set(a);
  both.set(b, 32);
  return both;
};
const coinbase = read(chain.coinbase);

/** The number that was found for a page, as the padlock shows it: its last five digits. */
export function foundFor(height) {
  const at = (height - chain.first) * 80 + 76;
  if (at < 0 || at >= raw.length) return undefined;
  return new DataView(raw.buffer, raw.byteOffset).getUint32(at, true);
}
/** The header of the block when the payment says another amount. */
export function forged(coins) {
  const changed = header(PIZZA - chain.first);
  changed.set(twice(join(coinbase, sha256(idOf(coins)))), 36);
  return changed;
}
/** The hashes of the block and of all that follow, when each names the changed one before it. */
export function consequences(coins) {
  const hashes = new Map();
  let own = forged(coins);
  for (let height = PIZZA; height < chain.first + count; height++) {
    const hash = twice(own);
    hashes.set(height, write(hash));
    const next = header(height + 1 - chain.first);
    if (next.length < 80) break;
    next.set(hash, 4);
    own = next;
  }
  return hashes;
}
export const hashOf = (coins) => write(twice(forged(coins)));
export const bits = new DataView(header(PIZZA - chain.first).buffer).getUint32(72, true);
export const isValid = (hash) => isEnough(hash, bits);
