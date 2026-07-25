# Bhajan Lyrics Viewer

A simple website for viewing bhajan lyrics in both Gujarati and English transliteration.

## What you are building

A page where someone can pick a bhajan from a list and instantly see its lyrics. The goal is to make it easy for anyone — whether they read Gujarati script or not — to follow along and sing.

## Your MVP (smallest working version)

Get this working first, before anything else:

- A dropdown menu listing bhajan titles.
- When someone picks a bhajan from the dropdown, the page shows its title, the Gujarati lyrics, and the English transliteration.

That's it. If a visitor can pick a bhajan and read its lyrics, your MVP is done.

## Stretch goals

Once your MVP works, try adding:

- A category filter, like Guru Bhakti, Murti Bhakti, and Vairagya, so people can browse by theme.
- A search box so people can find a bhajan by typing part of its name.

## Challenge goals

For teams who want to go further:

- An embedded audio or video link for each bhajan, so people can listen to it while reading along.

## Team roles

- **Content** — Collects the bhajan titles, Gujarati lyrics, and English transliterations, and organizes them by category.
- **Design** — Decides how the lyrics are displayed: fonts (Gujarati script needs to be readable!), spacing, and how the dropdown and lyrics area look.
- **Code** — Builds the dropdown, connects it to the lyrics data, and makes the page update when a bhajan is selected.
- **Media** — Finds or links audio/video versions of the bhajans, and any images that go with them.

## Getting started

1. Clone this repo to your computer:
   ```
   git clone <this repo's URL>
   ```
2. Open the `index.html` file in your web browser (just double-click it, or drag it into a browser window) to see the starter page.
3. Make your changes to `index.html`, `style.css`, and `script.js`.
4. Save your work with git, using these four commands as you go:
   ```
   git clone <this repo's URL>
   git add .
   git commit -m "describe what you changed here"
   git push
   ```
   (You only need to `clone` once — after that it's `add`, `commit`, and `push` each time you save progress.)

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
