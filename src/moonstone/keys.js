// The way to the room with the keys (signer.js). Out here nobody knows them.
export const CIRCLES = 8;

export function createKeys() {
  const room = new Worker("signer.js");
  const waiting = new Map();
  let count = 0;
  let ready;
  const shapes = new Promise((done) => (ready = done));
  room.onmessage = ({ data }) => {
    if (data.shapes) return ready(data.shapes);
    waiting.get(data.number)?.(data);
    waiting.delete(data.number);
  };
  const ask = (what) => new Promise((done) => {
    waiting.set(++count, done);
    room.postMessage({ number: count, ...what });
  });
  return {
    /** Public bytes of both keys, for the shape of their stones. */
    shapes,
    /** Gives { event, figure }, or nothing when this key does not sign such things. */
    sign: (draft, who = "me") => ask({ who, draft }),
    check: async (event) => (await ask({ check: event })).isTrue,
  };
}
