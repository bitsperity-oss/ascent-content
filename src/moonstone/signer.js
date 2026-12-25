// The room in which the keys live: a worker of its own. Drafts of Nostr events come in, signed events go out, and there is no message that gives
// out a key. That is how Moonstone and apps talk to each other as well. The keys are new every time, and nothing is sent anywhere.
import { schnorr } from "@noble/curves/secp256k1.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, utf8ToBytes } from "@noble/hashes/utils.js";

/** One who can sign and does not show with what. `limits`: the kinds it signs, or all when it is missing. */
function createSigner(limits) {
  const { secretKey, publicKey } = schnorr.keygen();
  const pubkey = bytesToHex(publicKey);
  return {
    pubkey,
    /** The numbers of the key everybody may know, for the shape of the stone. */
    shape: publicKey,
    sign({ kind, content = "", tags = [], created_at = Math.floor(Date.now() / 1000) }) {
      if (limits && !limits.includes(kind)) return undefined;
      const id = sha256(utf8ToBytes(JSON.stringify([0, pubkey, created_at, kind, tags, content])));
      const sig = schnorr.sign(id, secretKey);
      return { event: { id: bytesToHex(id), pubkey, created_at, kind, tags, content, sig: bytesToHex(sig) }, id, sig };
    },
  };
}
const isTrue = ({ sig, id, event }) => schnorr.verify(sig, id, Uint8Array.from(event.pubkey.match(/../g), (two) => parseInt(two, 16)));

const CIRCLES = 8;
/**
 * A figure out of the 64 bytes of a signature: two closed lines of eight turning circles each, the first half of the bytes for the outer one, the
 * second for the inner. Every byte moves the line. Gives back 16 times [x, y, how fast it turns, 0].
 */
function figureOf(sig) {
  const out = new Float32Array(CIRCLES * 2 * 4);
  const fold = 5 + ((sig[0] ^ sig[63]) % 5);
  for (let line = 0; line < 2; line++) {
    for (let k = 0; k < CIRCLES; k++) {
      const at = line * 32 + k * 4;
      const much = (sig[at] * 256 + sig[at + 1]) / 65535;
      const angle = ((sig[at + 2] * 256 + sig[at + 3]) / 65536) * Math.PI * 2;
      const step = k === 0 ? 0 : k % 2 ? -(k + 1) / 2 : k / 2;
      const turns = 1 + fold * step;
      const size = k === 0 ? 0.78 + 0.3 * much : (0.12 + 0.88 * much) * (step < 0 ? 0.42 : 0.3) / Math.abs(step) ** 1.15;
      out.set([Math.cos(angle) * size, Math.sin(angle) * size, turns, 0], (line * CIRCLES + k) * 4);
    }
    let most = 0;
    for (let i = 0; i < 240; i++) {
      let [x, y] = [0, 0];
      for (let k = 0; k < CIRCLES; k++) {
        const at = (line * CIRCLES + k) * 4;
        const a = (out[at + 2] * i * Math.PI * 2) / 240;
        x += out[at] * Math.cos(a) - out[at + 1] * Math.sin(a);
        y += out[at] * Math.sin(a) + out[at + 1] * Math.cos(a);
      }
      most = Math.max(most, Math.hypot(x, y));
    }
    const fit = (line ? 0.5 : 1) / most;
    for (let k = 0; k < CIRCLES; k++) for (const i of [0, 1]) out[(line * CIRCLES + k) * 4 + i] *= fit;
  }
  return out;
}

// Two who sign: the person, and Plumb with a key of its own that is only good for drawings.
const signers = { me: createSigner(), plumb: createSigner([1063]) };
onmessage = ({ data: { number, who, draft, check } }) => {
  if (check) return postMessage({ number, isTrue: isTrue({ event: check, id: sha256(utf8ToBytes(JSON.stringify([0, check.pubkey, check.created_at, check.kind, check.tags, check.content]))), sig: Uint8Array.from(check.sig.match(/../g), (two) => parseInt(two, 16)) }) });
  const signed = signers[who].sign(draft);
  postMessage(signed ? { number, event: signed.event, figure: figureOf(signed.sig) } : { number });
};
postMessage({ shapes: Object.fromEntries(Object.entries(signers).map(([who, { shape }]) => [who, shape])) });
