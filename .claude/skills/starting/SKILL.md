---
name: starting
description: Set everything up with somebody who does not program, from the GitHub account to a draft that follows every push live in their Ascent. Use the first time, or when a push does not show.
---

# Starting

The aim: the person has their Ascent open and sees every change you make a few seconds after you made it. They need no
command and no file for that. Find out yourself what is there already, do what you can, and ask only for what nobody but
them can do. One thing at a time, in their words, and say why.

1. **Tools.** `git --version`, `node --version` (22 or newer), `gh auth status`. What is missing, install with them.
2. **GitHub.** Without an account they make one on github.com: you never do that, and never see a password. Then
   `gh auth login --web --scopes workflow` opens the page where they allow this computer. Without that scope GitHub refuses
   the first push, because this repository brings an automatic check. Already logged in: `gh auth refresh --scopes workflow`.
3. **A repository of their own.** `git remote -v`. If it still leads to the template or nowhere, ask for a name and make
   it: `gh repo create <name> --public --source . --remote origin --push` (rename an old `origin` first). It must be
   **public**, because Ascent reads it like everybody else. Tell them what this means: everybody can read it, also what is not
   finished, and what was pushed once stays in its history.
4. **Allowed to push.** Ask once: "May I push every step, so that you see it live?" Without a yes, use
   `npm run show works/<name>` on their computer.
5. **The first draft.** Push a first state early, as soon as a hand gets an answer in it. Then
   `open_draft { "address": "https://github.com/OWNER/REPO/tree/main/works/NAME" }` answers with a `path`. Give them the
   whole link: the address of their Ascent, such as `http://umbrel.local:8752`, and the path. Without Ascent's tools they
   enter the address of the repository under *Publish* and press *Open the draft*.
6. **Ascent's tools**, for publishing later: they add you in the settings of their Ascent, and copy what it shows into
   your configuration. Never ask them to send you a key in the chat.

## While you work

- Small steps, each one pushed, and each one a state that runs. `npm run build` and `npm run check` come before every push.
- After a push say in a sentence what to look at. The draft loads by itself, and goes on at the same spot when the work
  sets bookmarks (skill **making**). For a long work this is worth it from the first day.
- "Draft, something is wrong" has a button that copies the words for you. Ask for them.
- Hold their words against what they see, not against your code. "It feels slow" is a finding.

## When a push does not show

Look in this order: is it pushed (`git status`, `git log origin/main -1`)? Is the repository public? Did the finished files
in `works/<name>/` change, or only the sources? Does the draft follow the branch you push to? Its address names it.
