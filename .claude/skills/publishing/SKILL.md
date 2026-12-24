---
name: publishing
description: Publish a work, or its next version, from this repository to Ascent through Ascent's MCP tools. Use only when the person asked for it.
---

# Publishing

Publishing puts a name on something public, and copies stay. Do it when the person told you to publish *this* work, not
because it is finished. Pushing to a public repository is public as well.

Ascent's tools come over MCP. If they are missing, the person adds you in the settings of their Ascent. Without
that they can do it by hand under *Publish* in Ascent.

1. `npm run build`, `npm run check` and `npm run look works/<name>` are clean. Commit and push. Ascent reads only what
   is pushed to a **public** GitHub repository.
2. `get_session {}` says in whose name you publish. Tell the person.
3. `list_repository { "address": "https://github.com/OWNER/REPO" }` says for each work whether it is `new`, `changed`,
   `published` or `name taken`, and what keeps it from being published.
4. `check_work { "address": "https://github.com/OWNER/REPO/tree/main/works/NAME" }` checks what was pushed. `problem`
   stops it, `notes` name what will be missing.
5. For a new work find its neighbours: `find_places { "word": "music" }`, `find_tags { "word": "rain" }`, or
   `suggest_places_and_tags { "text": "<title, summary, description>" }`. Take a place that exists rather than a second
   spelling of it, and write it into `work.json`.
6. `read_gift_choice {}`: if `chosen` is false, ask the person whether gifts to them shall be `public` (everybody sees
   who gave what) or `private`. This is theirs to decide.
7. `publish_work { "address": "https://github.com/OWNER/REPO/tree/main/works/NAME" }`, and only where they apply:
   - `"gifts": "public"` or `"private"`, as the person decided, the first time
   - `"tried": true` when `check_work` had notes and you saw it run all the same
   - `"moved": true` when this very work was published from another repository before
   - `"place"` and `"tags"` win over `work.json`. Leave them out, so that the file stays true.
8. Give the person the `link` from the answer, whole.

GitHub answers an Umbrel only 60 questions an hour, and each of these calls costs a few. Do not repeat them.

**The next version** is the same call after a push. Link, comments and light stay, as long as `name` stays the same. Only
the place, the tags or the description? `change_work { "work": "<link>", "place": [...], "tags": [...], "description":
[{ "language": "en", "text": "…" }] }` changes them without a new version. `description` replaces all languages.
Change `work.json` too, or the next version brings the old ones back.

`my_works { "languages": ["en"] }` lists what was published, with links.
