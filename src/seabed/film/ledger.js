// The books of a village. Nothing here is staged: who accepts what comes out of one rule.
//
// Everybody has a book of their own, and in it stands who owns the stone. Whoever hears "A gives it to B" looks there first:
// if it says A, they write down B and tell their neighbours. If it says somebody else, they write nothing and tell nobody.
export const ME = -1;

export function createLedger(places) {
  const books = places.map((place) => ({ place, owner: undefined, hears: undefined, seen: 0, tells: [] }));
  let news = 0;
  let happened = [];
  for (const book of books) {
    book.near = new Set(books.filter((other) => other !== book).sort((a, b) => far(book, a) - far(book, b)).slice(0, 6));
  }
  for (const book of books) for (const other of book.near) other.near.add(book);
  // In the front row the news goes from one to the next, so that one can follow it.
  for (const book of books) book.near = [...book.near].filter(({ place }) => !(place.isCast && book.place.isCast)).concat(books[book.place.next] ?? []).reverse();

  const ledger = {
    books,
    /** How long somebody looks into the book, and how long until the next one is told. */
    pace: { look: 0.5, tell: 0.3 },
    write(owner) {
      for (const book of books) Object.assign(book, { owner, hears: undefined, tells: [], seen: news });
    },
    /** The one who owns the stone writes it down first. */
    give(from, to) {
      news++;
      const own = books[from];
      own.seen = news;
      own.owner = to;
      happened.push({ book: own, isRight: true, isFirst: true });
      return { from, to, news };
    },
    /** Somebody writes into their own book what they like. The books of the others do not change by that. */
    lie(liar) {
      news++;
      const own = books[liar];
      const was = own.owner;
      own.seen = news;
      own.owner = ME;
      happened.push({ book: own, isRight: true, isLie: true, was });
      return { from: liar, to: ME, news };
    },
    tell(i, note, late = 0) {
      const book = books[i];
      if (book.seen >= note.news) return false;
      book.seen = note.news;
      book.hears = { note, wait: late, look: undefined };
      return true;
    },
    share: (owner) => books.filter((book) => book.owner === owner).length / books.length,
    isBusy: () => books.some(({ hears, tells }) => hears || tells.length),
    /** Moves on and gives back what has happened: somebody begins to look, accepts, or does not. */
    step(dt) {
      const out = happened;
      happened = [];
      for (const book of books) {
        const { hears } = book;
        if (hears && (hears.wait -= dt) <= 0) {
          if (hears.look === undefined) {
            hears.look = ledger.pace.look * (book.place.isCast ? 1.5 : 1);
            out.push({ book, isLooking: true, isRight: book.owner === hears.note.from });
          } else if ((hears.look -= dt) <= 0) {
            const isRight = book.owner === hears.note.from;
            out.push({ book, isRight, isDone: true });
            if (isRight) {
              book.owner = hears.note.to;
              book.tells = book.near.map((other) => books.indexOf(other)).filter((i) => books[i].seen < hears.note.news).map((i, n) => ({ i, note: hears.note, wait: ledger.pace.tell * (n + 0.4) }));
            }
            book.hears = undefined;
          }
        }
        for (const one of book.tells) if ((one.wait -= dt) <= 0 && ledger.tell(one.i, one.note)) out.push({ book, isTelling: one.i });
        book.tells = book.tells.filter(({ wait }) => wait > 0);
      }
      return out;
    },
  };
  return ledger;
}
const far = ({ place: a }, { place: b }) => Math.hypot(a.x - b.x, a.z - b.z);
