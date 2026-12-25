# together

What all works of the series share. `film.js` the clock, `star.js` the light at the beginning and the end, `words.js` the
spoken line, the languages and the last page, `sound.js` the hall, the voices and the theme, `people.js` the small figures,
`build.js` the build. The smallest film that uses them:

```js
import { createFilm } from "../../shared/together/film.js";
import { opening } from "../../shared/together/star.js";
import { sound } from "../../shared/together/sound.js";
import { createWords } from "../../shared/together/words.js";

const film = createFilm({ step(dt) {}, draw() {}, resize({ W, H, ratio }) {} });
const words = createWords(film, sound, {
  en: { title: "One Switch", pull: "Go on.", truth: ["…"] },
  de: { title: "Ein Schalter", pull: "Na los.", truth: ["…"] },
});
film.start();
await opening(film, { to: () => ({ x: 400, y: 300, size: 40 }) });
await film.until(() => isPulled, 12); // after 12 seconds the film does it by itself
await words.say("pull");
await words.end({ from: { x: 400, y: 300, size: 40 } });
globalThis.film = film; // for the tour, with what else it needs
```

`index.html` links `together.css`, then a style of its own, and loads `main.js` as a module at the end of the body. `star.webp` is made from the
bitsperity mark (`brand/masters/bitsperity.png` of the bitsperity repository, CC BY-SA 4.0).
