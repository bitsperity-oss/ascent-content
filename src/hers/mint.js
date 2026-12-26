// Blind signatures on secp256k1, as in classic Cashu (pre-v3 NUT-00). The stamper and the people are kept apart on purpose:
// what one side must not know stays inside a function of the other side and is gone when it returns.
import { secp256k1 } from "@noble/curves/secp256k1.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, concatBytes, randomBytes, utf8ToBytes } from "@noble/hashes/utils.js";

const { Point } = secp256k1;
const DOMAIN = utf8ToBytes("Secp256k1_HashToCurve_Cashu_");

/** Turns a secret into a point of the curve whose own key nobody knows. */
export function toPoint(secret) {
  const inner = sha256(concatBytes(DOMAIN, secret));
  const counter = new Uint8Array(4);
  for (let i = 0; i < 65536; i++) {
    new DataView(counter.buffer).setUint32(0, i, true);
    try {
      return Point.fromHex(`02${bytesToHex(sha256(concatBytes(inner, counter)))}`);
    } catch {
      // About every second try does not lie on the curve.
    }
  }
  throw new Error("No point found");
}
const scalar = () => Point.Fn.fromBytes(secp256k1.utils.randomSecretKey());

/** Yours: it sees envelopes from the outside and presses its seal on them, and later it knows its own seal again. */
export function stamper() {
  const k = scalar();
  const spent = new Set();
  const press = (blinded) => blinded.multiply(k);
  const isMine = ({ secret, seal }) => toPoint(utf8ToBytes(secret)).multiply(k).equals(seal);
  return {
    K: Point.BASE.multiply(k), press, isMine,
    // A one-for-one swap of equal amounts, no fees, no network.
    // Authenticity and being unspent are distinct checks.
    swap(slip, blinded) {
      if (!isMine(slip) || spent.has(slip.secret)) return undefined;
      const signature = press(blinded);
      spent.add(slip.secret);
      return signature;
    },
  };
}

/**
 * Theirs: puts a slip into an envelope. Outside of here only the blinded point is ever seen. open() takes the envelope off and
 * drops the slip into the bag, and with that the only number that ties the two together (r) is forgotten.
 */
export function envelope(K, bag) {
  let secret = bytesToHex(randomBytes(32));
  let r = scalar();
  const outside = toPoint(utf8ToBytes(secret)).add(Point.BASE.multiply(r));
  return {
    outside,
    open(sealed) {
      bag.drop({ secret, seal: sealed.subtract(K.multiply(r)) });
      r = secret = undefined;
    },
  };
}

/** A bag that lets every slip fall to a place decided by chance, so that not even the order of coming in is kept. */
export function newBag() {
  const slips = [];
  return {
    slips,
    drop: (slip) => slips.splice(below(slips.length + 1), 0, slip),
    get size() {
      return slips.length;
    },
  };
}
/** An honest die: a whole number from 0 up to, but without, `end`. */
export function below(end) {
  const word = new Uint32Array(1);
  const fair = Math.floor(2 ** 32 / end) * end;
  do crypto.getRandomValues(word);
  while (word[0] >= fair);
  return word[0] % end;
}
export const digits = (point) => point.toHex(true);
