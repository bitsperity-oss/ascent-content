// Real signatures, calculated as on Nostr with keys that are new every time, and the line of a pen that is drawn from their bytes. Nothing is sent.
import { schnorr } from "@noble/curves/secp256k1.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, hexToBytes, utf8ToBytes } from "@noble/hashes/utils.js";

const idOf = ({ pubkey, created_at, kind, tags, content }) => sha256(utf8ToBytes(JSON.stringify([0, pubkey, created_at, kind, tags, content])));
export function createSigner() {
  const { secretKey, publicKey } = schnorr.keygen();
  const pubkey = bytesToHex(publicKey);
  return (content, tags = []) => {
    const draft = { pubkey, created_at: Math.floor(Date.now() / 1000), kind: 1, tags, content };
    const id = idOf(draft);
    return { ...draft, id: bytesToHex(id), sig: bytesToHex(schnorr.sign(id, secretKey)) };
  };
}
/** Whether the signature fits what stands there now. */
export const fits = (event) => schnorr.verify(hexToBytes(event.sig), idOf(event), hexToBytes(event.pubkey));

/** A quick line of a pen, 120 by 34, that no other signature has. */
export function scrawl({ sig }) {
  const bytes = hexToBytes(sig);
  const at = [];
  for (let i = 0; i < 11; i++) {
    const [a, b] = [bytes[i * 2] / 255, bytes[i * 2 + 1] / 255];
    const isUp = i % 2 === 0;
    at.push([5 + i * 10.6 + (a - 0.5) * 9, isUp ? 4 + b * 11 * (i ? 1 : 0.2) : 21 + b * 10]);
  }
  let d = `M${at[0].map((v) => v.toFixed(1)).join(" ")}`;
  for (let i = 1; i < at.length; i++) {
    const [p, q] = [at[i - 1], at[i]];
    const lean = 5 + (bytes[24 + i] / 255) * 13;
    // Out over the goal and back: that makes the loops.
    d += ` C${(p[0] + lean).toFixed(1)} ${p[1].toFixed(1)} ${(q[0] + (i % 2 ? lean * 0.5 : -lean * 0.7)).toFixed(1)} ${q[1].toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
  }
  return d;
}
