---
name: placing
description: Find the place of a work in Ascent's universe, and its tags, by rules that hold for any subject. Use before the first publishing of a work, or when it should move.
---

# Placing a work

Ascent has no list of subjects. Its universe is made of the paths all makers wrote, laid over each other, so every work
you place well makes it clearer for everybody. A path goes from wide to narrow: `["Nature", "Weather", "Rain"]`.

## The rules

1. **By subject.** Ask: what does somebody know, feel or can do afterwards that they did not before? That is the
   subject. How it is made (3D, a game, a film) is the `kind` or a tag. A game about bees lies where bees lie. When a
   work shows *why* something happens, the subject is the why: a free kick that shows why balls curve is physics, one
   that trains your aim is football. Only a work about nothing but itself lies with its kind: a puzzle or a toy with the
   games, a song or an instrument with the music, a picture with the art.
2. **Each step lies inside the one before.** Say it aloud: "Rain is a part of weather, weather is a part of nature."
   If a step is only related to the one before, it is a tag.
3. **What exists comes first.** A place fits when the subject lies inside it, also when it is wide. Take the deepest one
   that fits, as it is written there: with Science > Biology there and only Nature beside it, an octopus goes to Biology. When one thing has places at several spots, take the one more people use. Numbers
   never beat meaning: a full place that does not fit is wrong.
4. **At most one new step** below the place that fits, and only for a word people look for by itself, such as Bees or
   Bread. Not sure? Stay at the place that exists. Use the plain word, in English, in the plural for what can be counted.
   When not even a wide place fits, open a new one at the top: a word as wide as Science or Music, with at most one step
   inside it.
5. **Never a step for the work alone.** Nobody else will ever come to "Pythagoras With Sand". The Berlin Wall is a
   place, one night at it is not.
6. **One place.** When two fit, take the one whose people would miss the work if it were gone. The other becomes a tag.
7. **A person, a group or a project may have a place**, inside the subject it belongs to.

## How to go about it

1. Write the subject down in one sentence, without the technique.
2. Look at what is there: `find_places { "word": "rain" }` with the word, a wider one and another word for the same;
   `suggest_places_and_tags { "text": "<title, summary, description>" }`; then `read_place { "place": ["Nature"] }` to
   see what lies inside. When Ascent cannot be reached, say that you did not look.
3. Take up to three paths and hold each against the rules. Most fall at rule 2 or 4.
4. Tell the person one path, the reason in a sentence, and how many people are there already. Name the second best when
   it was close. **They decide**, also against the rules: it is their work.
5. Write it into `work.json`, with up to ten tags: what it is about besides its place, how it feels, what it is made
   with. `find_tags { "word": "storm" }` shows how many used each.

Places change, because people do. When most works about the same thing have gathered elsewhere, tell the person. They can
move at any time with `change_work`, and link, comments and light stay.
