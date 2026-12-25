// The secret number and the public name: real chance, and the arithmetic of Nostr.
import { schnorr, secp256k1 } from "@noble/curves/secp256k1.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, concatBytes } from "@noble/hashes/utils.js";

/** Real chance. Where and when somebody tapped is mixed in, which cannot make it worse. */
export function drawKey(...touch) {
  const mixed = new Uint8Array(new Float64Array([...touch, performance.now()]).buffer);
  let secret;
  do secret = sha256(concatBytes(crypto.getRandomValues(new Uint8Array(32)), mixed));
  while (!secp256k1.utils.isValidSecretKey(secret));
  return { figures: BigInt(`0x${bytesToHex(secret)}`).toString(), name: npub(schnorr.getPublicKey(secret)) };
}

const LETTERS = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";
function checksum(values) {
  let sum = 1;
  for (const value of values) {
    const top = sum >>> 25;
    sum = ((sum & 0x1ffffff) << 5) ^ value;
    [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3].forEach((part, i) => (top >> i) & 1 && (sum ^= part));
  }
  return sum;
}
/** How Nostr writes a public key for people: NIP-19, which is bech32. */
export function npub(bytes) {
  const five = [];
  let [held, bits] = [0, 0];
  for (const byte of bytes) {
    held = (held << 8) | byte;
    for (bits += 8; bits >= 5; held &= (1 << bits) - 1) five.push((held >> (bits -= 5)) & 31);
  }
  if (bits) five.push((held << (5 - bits)) & 31);
  const head = [..."npub"].map((letter) => letter.charCodeAt(0));
  const end = checksum([...head.map((code) => code >> 5), 0, ...head.map((code) => code & 31), ...five, 0, 0, 0, 0, 0, 0]) ^ 1;
  return `npub1${[...five, ...[25, 20, 15, 10, 5, 0].map((by) => (end >> by) & 31)].map((value) => LETTERS[value]).join("")}`;
}
