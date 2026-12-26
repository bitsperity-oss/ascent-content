// The secret number and the public name: real chance, and the arithmetic of Nostr.
import { schnorr } from "@noble/curves/secp256k1.js";
import { bytesToHex } from "@noble/hashes/utils.js";

/** Only the length and the public key leave this function. The grains draw
 * a counting pattern, never a decimal transcription of a private key. */
export function drawKey() {
  const { secretKey, publicKey } = schnorr.keygen();
  const length = BigInt("0x" + bytesToHex(secretKey)).toString().length;
  secretKey.fill(0);
  return { length, name: npub(publicKey) };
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
