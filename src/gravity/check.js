// A deliberately small delivery model. Review the submitted bytes,
// remember the exact revision and guard the hand-over against a mix-up.
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, utf8ToBytes } from "@noble/hashes/utils.js";
import { BEAMS, HALF, WIDTH } from "./bridge/model.js";
import { waterline } from "../../shared/together/reach.js";

const digest = (record) => bytesToHex(sha256(utf8ToBytes(JSON.stringify(record))));
export function submissions() {
  const first = { elevation: BEAMS, measures: [2 * HALF, 2 * WIDTH] };
  const last = { ...first, flood: { image: "07.png", y: waterline(1296, 744).tide / 744 } };
  const versions = [digest(first), digest(last)];
  let approved;
  return {
    versions,
    check(id) {
      // The three items on Nora's list, not engineering approval.
      const candidate = [first, last].find((item) => digest(item) === id);
      return Boolean(candidate?.elevation.length && candidate.measures.length === 2 && candidate.flood?.image === "07.png");
    },
    approve(id) {
      if (!this.check(id)) throw new Error("Missing drawing, dimensions or high-water mark");
      approved = id;
    },
    ready(id) {
      return !!approved && approved === id && digest(last) === id;
    },
  };
}
