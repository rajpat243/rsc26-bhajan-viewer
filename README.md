# Memory Match

> **Heads up:** the project idea for this repo has changed since you first cloned it. It used to be a bhajan lyrics viewer — it is now a memory matching game. Please re-read this whole README, even if you already looked at it before.

A satsang-themed memory matching game for the gala dinner.

## What you are building

A grid of face-down cards that players flip two at a time, trying to find matching pairs — for example, a guru portrait matched to their name, a murti matched to its mandir, or a Sanskrit term matched to its meaning. It's a classic memory game with a satsang twist, built for other delegates to play at the gala dinner.

## Your MVP (smallest version that actually works)

Get this working first, before anything else:

- A grid of cards that flip face-up when clicked.
- The game correctly detects when two flipped cards are a match or not a match.
- The game tracks and shows how many pairs have been found so far.

That's it. If you have a grid that flips, matches, and counts pairs, your MVP is done.

## Stretch goals

Once your MVP works, try adding:

- A move counter or a timer, so players can track how efficiently they play.
- A shuffle so the card layout is different every time the page loads.
- A short congratulations message when all pairs have been found.

## Challenge goals

For teams who want to go further:

- Multiple difficulty levels with different grid sizes (like a small 4x4 grid versus a bigger 6x6 grid).
- Multiple card sets the player can choose between (like gurus one round, murtis the next).

## A note on difficulty

This is the most code-heavy project of the four — it needs to keep track of the state of every single card in the grid (face down, flipped, matched) at the same time. That's a real challenge! Once your team understands variables and arrays (this usually comes up in session two), that's a great time to ask your AI tool for help specifically with the matching logic.

## Team roles

- **Content** — Picks the pairs for the game (guru portraits and names, murtis and mandirs, Sanskrit terms and meanings) and makes sure names and terms are spelled correctly.
- **Design** — Decides how the cards, grid, and flip animation look, and how the game feels to play.
- **Code** — Builds the grid, the flip logic, the matching logic, and the pair counter.
- **Media** — Finds or creates the images used on the cards (portraits, murtis, mandir photos).

## Getting started

1. Pull the latest changes so you're starting from the newest version of the project:
   ```
   git pull
   ```
2. Open the `index.html` file in your web browser (double-click it, or drag it into a browser window) to play the game. There is nothing to install and no server to start — and because nothing is loaded from the internet, it works with the wifi off. That matters: the gala wifi may not be reliable.
3. Make your changes to `index.html`, `style.css`, and `script.js`.

   **Where things live in `script.js`** — the file is split into numbered parts with a comment header on each:
   - **Part 1 — the content.** All five card sets (Satsang Words, Gujarati Words, Festivals & Utsavs, Scriptures & Books, Gurus & Sants). This is the Content team's section. Each pair is one line, so you can add or remove pairs without touching any other code.
   - **Part 2 — the difficulty levels.** Grid size, how long a wrong guess stays visible, the countdown, and how the points work.
   - **Part 10 — the matching logic.** The heart of the game: flipping, comparing two cards, and scoring.

   ⚠️ **Content team, before the gala:** every name, term and fact in Part 1 was drafted from common sources but has *not* been checked by a person. Lines marked `VERIFY` need the closest look. Please read them against a trusted source and fix anything that is off — and if you can't confirm a line, delete it rather than guess. The game copes fine with a shorter set.

4. Save your work with git as you go, using these four commands:
   ```
   git add .
   git commit -m "describe what you changed here"
   git push
   git pull
   ```
   Run all four every time you save progress — `pull` again at the end so you're never behind if a teammate pushed while you were working.

## Working as a Team: Branches

Once more than one person is working in the same repo, everyone pushing straight to `main` gets messy fast. Branches let each person work on their own copy of the project without stepping on anyone else's changes. Here's the flow, left to right:

1. **Branch off** — create your own branch to work in:
   ```
   git checkout -b akshar
   ```
2. **Do your work** — make your changes, then save them:
   ```
   git add .
   git commit -m "describe what you changed here"
   ```
3. **Get the latest** — before you push, pull down the newest changes from `main` so you're building on top of everyone else's work, not around it:
   ```
   git pull origin main
   ```
4. **Push & merge** — push your branch up to GitHub, then merge it into `main`:
   ```
   git push origin akshar
   ```

### `git fetch` vs. `git pull`

- `git fetch` — look, don't touch. It checks GitHub for new changes and downloads them, but doesn't change any of the files you're working on.
- `git pull` — fetch **and** merge. It downloads new changes and immediately merges them into the branch you're currently on.

### The golden rule

**Always `pull` before you `push`.** If someone else has changed the project since you last checked, pulling first means you find out (and sort out any conflicts) on your own machine — not in the middle of the group.

## A note on tools

This project uses **only plain HTML, CSS, and JavaScript** — no frameworks (like React or Vue) and no build step. If you ask an AI tool for help, **tell it that** explicitly, or it will hand you React code that won't run in this project.
