// The memory of a village. Nothing here is drawn, and nothing here is staged: who believes what comes out of these few rules.
//
// Every head holds one picture: whose stone it is, and how often it has been passed on.
// 1. A word from the one who owns it is believed: whoever knows "A has it" accepts "A gives it to B" and tells the neighbours.
// 2. A word from anybody else is not. Every head asks around now and then, and when most of those it asked see it differently, it
//    lets go of its own picture and takes theirs. For as long as somebody is freshly persuaded, he does not ask.
export const LIE = -1;

export function createMemory(places, { ask = 5, pace = 0.75, sure = 1.7, random = Math.random } = {}) {
  const heads = places.map(({ x, z }) => ({ x, z, isHere: true, picture: undefined, since: 0, wait: random() * pace, sure: 0, from: undefined }));
  const near = () => {
    heads.forEach((head) => {
      head.near = heads.filter((other) => other !== head && other.isHere).sort((a, b) => Math.hypot(a.x - head.x, a.z - head.z) - Math.hypot(b.x - head.x, b.z - head.z)).slice(0, 6);
    });
  };
  near();
  const heard = [];
  const see = (head, picture, from) => {
    const before = head.picture;
    head.picture = picture;
    head.from = from;
    head.since = 0;
    heard.push({ head, before, from });
  };
  const same = (a, b) => a?.owner === b?.owner && a?.turn === b?.turn;
  const memory = {
    heads,
    /** How often heads have asked around so far. */
    asked: 0,
    near,
    /** The owner says that the stone now belongs to somebody else (or, the first time, whose it is). */
    say(speaker, owner) {
      const turn = (speaker.picture?.turn ?? 0) + 1;
      see(speaker, { owner, turn, giver: speaker.picture?.owner }, undefined);
      speaker.wait = pace * 0.3;
      speaker.toTell = true;
    },
    /** Puts a picture into a head that nobody gave a right to it. */
    lie(head) {
      if (!same(head.picture, { owner: LIE, turn: head.picture?.turn })) see(head, { owner: LIE, turn: head.picture?.turn ?? 0 }, undefined);
      head.sure = sure;
    },
    share: (owner) => {
      const here = heads.filter(({ isHere }) => isHere);
      return here.filter(({ picture }) => picture?.owner === owner).length / here.length;
    },
    /** What most of them hold for true. */
    most() {
      const counts = new Map();
      for (const { picture, isHere } of heads) if (isHere && picture) counts.set(picture.owner, (counts.get(picture.owner) ?? 0) + 1);
      return [...counts].sort((a, b) => b[1] - a[1])[0]?.[0];
    },
    /** Moves everything on, and gives back who has changed their mind. */
    step(dt) {
      heard.length = 0;
      for (const head of heads) {
        head.since += dt;
        head.sure -= dt;
        if (!head.isHere || !head.picture) continue;
        if ((head.wait -= dt) > 0) continue;
        head.wait = pace * (0.55 + random() * 0.9);
        if (head.toTell) {
          // A word from the owner: on to a neighbour who does not have it yet.
          const open = head.near.filter((other) => !other.picture || (other.picture.turn === head.picture.turn - 1 && other.picture.owner === head.picture.giver));
          for (const other of open.slice(0, 2)) {
            see(other, head.picture, head);
            other.toTell = true;
            other.wait = pace * (0.2 + random() * 0.35);
          }
          if (open.length <= 2) head.toTell = false;
          else head.wait = pace * 0.35;
          continue;
        }
        if (head.sure > 0) continue;
        memory.asked++;
        const others = [];
        for (let i = 0; i < ask; i++) {
          // Two who stand close by, and three from anywhere: whoever asks only the own family hears the own family's mistake.
          const other = i < ask - 3 ? head.near[Math.floor(random() * head.near.length)] : heads[Math.floor(random() * heads.length)];
          if (other?.isHere && other !== head && other.picture) others.push(other);
        }
        const votes = [];
        for (const other of others) {
          const vote = votes.find(({ picture }) => same(picture, other.picture));
          if (vote) vote.count++;
          else votes.push({ picture: other.picture, count: 1, other });
        }
        votes.sort((a, b) => b.count - a.count);
        const [best] = votes;
        if (best && !same(best.picture, head.picture) && best.count > others.length / 2) see(head, best.picture, best.other);
      }
      return heard;
    },
  };
  return memory;
}
