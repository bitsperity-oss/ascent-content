// The worker behind crew.js and crowd.js.
import { grow } from "./grow.js";
import { make } from "./make.js";

// The figures bring a halo for their lantern, which needs a canvas. Nobody sees it here, so it gets one that does nothing.
const nothing = () => ({ addColorStop() {} });
globalThis.document ??= { createElement: () => ({ width: 1, height: 1, getContext: () => new Proxy({}, { get: () => nothing, set: () => true }) }) };
onmessage = ({ data }) => {
  const made = data.crowd ? { ...grow(data.crowd), key: "crowd" } : make(data);
  const lists = [made.ends, made.line, made.people, ...[made.near, made.far].flatMap((shape) => (shape ? [shape.index, ...Object.values(shape.attributes).map(([array]) => array)] : []))];
  postMessage(made, [...new Set(lists.filter(Boolean).map((list) => list.buffer))]);
};
