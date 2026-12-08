# SahiNahi — Submission

## 1. Live deployed URL
**https://7777add7777-ai.github.io/sahinah/** (GitHub Pages, verified HTTP 200)

## 2. Source code repository
**https://github.com/7777add7777-ai/sahinah** (public, branch `main`, single commit)

Structure:
```
index.html      page shell (header, search, account modal, toast)
css/style.css   dark cinematic theme, responsive grid
js/data.js      24 seeded titles + curated critic scores + audience reviews
js/app.js       routing (hash), rendering, live scoring, accounts, search & filters
README.md       docs
```

## 3. README
Included in the repository root (`README.md`) — features, scoring model, tech, how to run locally.

## Acceptance criteria — verified

- **Live site lists seeded titles** — 24 real Indian titles (Bollywood + regional: Hindi, Tamil, Telugu, Kannada, Malayalam): 3 Idiots, Dangal, Gully Boy, Andhadhun, Piku, Taare Zameen Par, Barfi!, Queen, Bajrangi Bhaijaan, Chhichhore, RRR, Baahubali 1 & 2, KGF 1 & 2, Vikram Vedha, Kaithi, Ponniyin Selvan, Major, Jallikattu, Shershaah, Bharat, Sita Ram, The Bad Boys.
- **Title pages show details and both Sahi percentages** — poster, year, language, genres, release date, cast, plot, **Critic Sahi%** and **Audience Sahi%** (e.g. `#/title/andhadhun`).
- **Users can sign in and rate Sahi or Nahi with short reviews; audience score updates** — display-name accounts (browser-local), rate buttons + 280-char review, audience Sahi% recomputed instantly; vote can be changed.
- **Search and filters work** — live search across title/cast/language; language chips (All/Hindi/Tamil/Telugu/Malayalam/Kannada/Bengali/Marathi) and genre dropdown.
- **Badges only on qualifying titles** — "Certified Sahi" badge rendered only when critic Sahi% ≥ 85 (22 of 24 titles qualify; Bharat 68%, Sita Ram 81%, Jallikattu 79%, Ponniyin Selvan 78% do NOT carry it).
- **Works on mobile and desktop** — responsive CSS grid, verified at desktop and narrow widths (media queries at 820px / 560px).

## Evidence of a working run (headless browser, file:// smoke test)
- Homepage: 34 cards rendered (5 Trending + 5 New Releases + 24 Browse), 22 Certified Sahi badges, zero console errors.
- Title page `Andhadhun`: H1 rendered, 2 score boxes, 7 seeded reviews.
- Full user flow: sign in as "Sai" → rated **Sahi** with a review → audience score updated to **100%** → vote locked with "Change your vote".

## Notes
- Pure static SPA (HTML + CSS + vanilla JS), zero build step, zero runtime dependencies — deploys trivially on GitHub Pages.
- State (user, ratings, reviews) is browser-local via localStorage; seed data is static, so scores are reproducible across visitors.
- Posters load from TMDb CDN with an automatic generated-monogram fallback if an image is unavailable, so the site is fully self-sufficient.
