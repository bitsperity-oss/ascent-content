// What makes a word one's own: a key, an event as Nostr writes it down (NIP-01) and a Schnorr signature over it (BIP-340).
// Nothing in here is pretended. The film only ever asks `holds`.
import { schnorr } from "@noble/curves/secp256k1.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, hexToBytes, utf8ToBytes } from "@noble/hashes/utils.js";

export { bytesToHex, hexToBytes };

/** A key made on this device. It lives as long as the page does. */
export function createKey() {
  const secret = schnorr.utils.randomSecretKey();
  return { secret, pubkey: bytesToHex(schnorr.getPublicKey(secret)) };
}

export const idOf = ({ pubkey, created_at, kind, tags, content }) => bytesToHex(sha256(utf8ToBytes(JSON.stringify([0, pubkey, created_at, kind, tags, content]))));

export function sign(key, content) {
  const event = { pubkey: key.pubkey, created_at: Math.floor(Date.now() / 1000), kind: 1, tags: [], content };
  const id = idOf(event);
  return { ...event, id, sig: bytesToHex(schnorr.sign(hexToBytes(id), key.secret)) };
}

/** Whether these words, this key and this signature belong together. The words may have been changed since. */
export function holds(event, content = event.content) {
  return schnorr.verify(hexToBytes(event.sig), hexToBytes(idOf({ ...event, content })), hexToBytes(event.pubkey));
}

/** One honest try to forge: a new key signs the changed words, and the result is held against the key of the real writer. */
export function forge(event, content) {
  const id = hexToBytes(idOf({ ...event, content }));
  const sig = schnorr.sign(id, schnorr.utils.randomSecretKey());
  return { sig, isTrue: schnorr.verify(sig, id, hexToBytes(event.pubkey)) };
}

/** The way people write a public key (NIP-19, bech32). */
export function npub(pubkey) {
  const letters = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";
  const five = [];
  let held = 0;
  let bits = 0;
  for (const byte of hexToBytes(pubkey)) {
    held = (held << 8) | byte;
    for (bits += 8; bits >= 5; bits -= 5) five.push((held >> (bits - 5)) & 31);
    held &= (1 << bits) - 1;
  }
  if (bits) five.push((held << (5 - bits)) & 31);
  const polymod = (values) => values.reduce((sum, value) => [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3].reduce((next, part, i) => ((sum >>> 25) >> i) & 1 ? next ^ part : next, ((sum & 0x1ffffff) << 5) ^ value), 1);
  const prefix = [..."npub"].map((letter) => letter.charCodeAt(0));
  const check = polymod([...prefix.map((code) => code >> 5), 0, ...prefix.map((code) => code & 31), ...five, 0, 0, 0, 0, 0, 0]) ^ 1;
  return `npub1${[...five, ...Array.from({ length: 6 }, (_, i) => (check >>> (5 * (5 - i))) & 31)].map((value) => letters[value]).join("")}`;
}
