// SHA-256 as Bitcoin uses it: over the header of a block, twice.
const K = new Int32Array(64);
export const START = new Int32Array(8);
{
  // The constants are the first bits of the roots of the first primes.
  const part = (x) => ((x - Math.floor(x)) * 2 ** 32) | 0;
  let n = 0;
  for (let p = 2; n < 64; p++) {
    let isPrime = true;
    for (let d = 2; d * d <= p; d++) if (p % d === 0) isPrime = false;
    if (!isPrime) continue;
    if (n < 8) START[n] = part(Math.sqrt(p));
    K[n++] = part(Math.cbrt(p));
  }
}
const w = new Int32Array(64);

/** Stirs the 16 words that begin at `at` of `from` into `state`. */
export function stir(state, from, at) {
  for (let i = 0; i < 16; i++) w[i] = from[at + i];
  for (let i = 16; i < 64; i++) {
    const x = w[i - 15];
    const y = w[i - 2];
    w[i] = (w[i - 16] + ((x >>> 7 | x << 25) ^ (x >>> 18 | x << 14) ^ (x >>> 3)) + w[i - 7] + ((y >>> 17 | y << 15) ^ (y >>> 19 | y << 13) ^ (y >>> 10))) | 0;
  }
  let a = state[0], b = state[1], c = state[2], d = state[3], e = state[4], f = state[5], g = state[6], h = state[7];
  for (let i = 0; i < 64; i++) {
    const t = (h + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
    const u = (((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
    h = g; g = f; f = e; e = (d + t) | 0; d = c; c = b; b = a; a = (t + u) | 0;
  }
  state[0] += a; state[1] += b; state[2] += c; state[3] += d; state[4] += e; state[5] += f; state[6] += g; state[7] += h;
}

/** The words of a message with its padding. */
export function pad(bytes) {
  const all = new Uint8Array((Math.floor((bytes.length + 8) / 64) + 1) * 64);
  all.set(bytes);
  all[bytes.length] = 0x80;
  const see = new DataView(all.buffer);
  see.setUint32(all.length - 4, bytes.length * 8);
  return Int32Array.from({ length: all.length / 4 }, (_, i) => see.getInt32(i * 4));
}
const toBytes = (state) => {
  const bytes = new Uint8Array(32);
  const see = new DataView(bytes.buffer);
  state.forEach((word, i) => see.setInt32(i * 4, word));
  return bytes;
};
export function sha256(bytes) {
  const words = pad(bytes);
  const state = START.slice();
  for (let at = 0; at < words.length; at += 16) stir(state, words, at);
  return toBytes(state);
}
export const twice = (bytes) => sha256(sha256(bytes));
/** Hashes are written backwards, with the zeros in front. */
export const write = (hash) => [...hash].reverse().map((byte) => byte.toString(16).padStart(2, "0")).join("");
export const read = (text) => Uint8Array.from(text.match(/../g), (pair) => parseInt(pair, 16));

/** Tries one nonce after the other for a header of 80 bytes. */
export class Search {
  constructor(header) {
    const words = pad(header);
    this.half = START.slice();
    stir(this.half, words, 0);
    this.tail = words.slice(16);
    this.once = pad(new Uint8Array(32));
    this.state = new Int32Array(8);
    this.bits = new DataView(header.buffer, header.byteOffset).getUint32(72, true);
  }
  /** Returns the first 32 bits of the hash. All of it lies in `state`. */
  try(nonce) {
    const { state, half, tail, once } = this;
    // Little endian in the header, big endian for the hash.
    tail[3] = ((nonce & 0xff) << 24) | ((nonce & 0xff00) << 8) | ((nonce >>> 8) & 0xff00) | (nonce >>> 24);
    state.set(half);
    stir(state, tail, 0);
    for (let i = 0; i < 8; i++) once[i] = state[i];
    state.set(START);
    stir(state, once, 0);
    return state[7];
  }
  get hash() {
    return write(toBytes(this.state));
  }
}
/** Whether a written hash is small enough for the short form of a goal. */
export function isEnough(hash, bits) {
  const goal = BigInt(bits & 0xffffff) << BigInt(8 * ((bits >>> 24) - 3));
  return BigInt(`0x${hash}`) <= goal;
}
