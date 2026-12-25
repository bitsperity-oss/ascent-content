// Searches for a new nonce, for real, for as long as somebody holds on.
import { isEnough, Search } from "./sha256.js";

let search;
let nonce = 0;
let isOn = false;
let tries = 0;
let best = "f".repeat(64);

function work() {
  if (!isOn) return;
  const end = performance.now() + 45;
  const before = tries;
  const from = performance.now();
  let found;
  while (performance.now() < end && !found) {
    for (let i = 0; i < 2000; i++) {
      const first = search.try(nonce);
      nonce = (nonce + 1) >>> 0;
      tries++;
      // Eight zeros in front mean that the first word is empty.
      if ((first & 0xffff) === 0 || first === 0) {
        const hash = search.hash;
        if (hash < best) best = hash;
        if (isEnough(hash, search.bits)) {
          found = { hash, nonce: (nonce - 1) >>> 0 };
          break;
        }
      }
    }
  }
  postMessage({ tries, nonce, last: search.hash, best, found, speed: ((tries - before) / (performance.now() - from)) * 1000 });
  if (found) isOn = false;
  // A pause lets the message to stop come in, and the machine breathe.
  setTimeout(work, 12);
}
onmessage = ({ data }) => {
  if (data.header) {
    search = new Search(data.header);
    nonce = Math.floor(Math.random() * 2 ** 32);
    tries = 0;
    best = "f".repeat(64);
  }
  if (data.isOn !== undefined && data.isOn !== isOn) {
    isOn = data.isOn;
    work();
  }
};
