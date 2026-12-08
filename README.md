# 🍅 SahiNahi — India's Fresh & Rotten

An Indian version of Rotten Tomatoes. **Sahi** means fresh (positive), **Nahi** means rotten (negative).
SahiNahi is a web app aggregating reviews of Indian movies — Bollywood and regional (Tamil, Telugu,
Malayalam, Kannada, Bengali, Marathi) — where every review is marked **Sahi** or **Nahi** and a title's
score is the **percentage of Sahi reviews**.

Live: **https://7777add7777-ai.github.io/sahinah/**

## Features

- **Homepage** with *Trending Sahi* (top audience scores) and *New Releases* sections
- **Title pages** with poster, cast, language, release date, plot, and **critic Sahi%** + **audience Sahi%**
- **Search** (title, cast, language) and **filters** by language and genre
- **User accounts** (lightweight, browser-local display names) to rate **Sahi** or **Nahi** with a short review — the audience score **updates live**
- **Certified Sahi badge** — only shown on titles with a critic Sahi% of 85 or higher
- **Responsive** mobile and desktop design
- **Seed data: 24 real Indian titles** across Hindi, Tamil, Telugu, Kannada, Malayalam (plus more), each with curated critic scores, cast lists, plots and seeded audience reviews

## How scoring works

- **Critic Sahi%** — curated percentage of critics who rated the title Sahi.
- **Audience Sahi%** — computed as `sahi votes / total votes × 100` from seeded audience reviews, updated in real time as users cast (or change) their own rating.
- A title earns the **Certified Sahi** badge when its critic Sahi% ≥ 85.

## Tech

Pure static single-page app — **HTML + CSS + vanilla JavaScript**, zero build step, zero dependencies.
State (user name, ratings, reviews) is stored in the browser via `localStorage`.
Deployed on GitHub Pages.

```
index.html      # page shell (header, search, modal, toast)
css/style.css   # dark cinematic theme, responsive grid
js/data.js      # 24 seeded titles + curated critic scores + audience reviews
js/app.js       # routing (hash), rendering, scoring, accounts, search & filters
```

## Run locally

No server needed — just open `index.html` in a browser, or:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```
