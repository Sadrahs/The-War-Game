# War Arcade 🕹️

A retro, pixel-art reskin of the classic card game **War**. Draw two cards, whoever has the higher rank scores a point, matching ranks trigger a blinking "WAR!" — plus a **best-of-N mode** so you can play a quick 5/10/20-round match instead of the whole deck.

Built while learning JavaScript, DOM manipulation, and working with a REST API (the [Deck of Cards API](https://deckofcardsapi.com/)).

## Play

1. Pick a round count from the **BEST OF** dropdown.
2. Click **NEW GAME** to shuffle a fresh deck.
3. Click **DRAW** to flip two cards each round.
4. Highest card wins the round; the game ends when you hit the round limit or the deck runs out.

## Run locally

```bash
npm install
npm start
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Deploy to GitHub Pages

This repo includes a GitHub Actions workflow ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)) that builds and deploys automatically.

1. Push this repo to GitHub.
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab) — the site will build and publish automatically.

No repo-name configuration needed — the Vite build uses relative asset paths (`base: "./"`), so it works under any GitHub Pages subpath.

## Tech

- Vanilla JS, HTML, CSS — no framework
- [Vite](https://vitejs.dev/) for dev server and bundling
- [Deck of Cards API](https://deckofcardsapi.com/) for card draws

---

Originally scaffolded from a [Scrimba](https://scrimba.com/) Fullstack path project, then reskinned and extended for practice.
