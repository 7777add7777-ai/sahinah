// SahiNahi — app logic (static SPA, no backend)
(() => {
  "use strict";

  const LS_USER = "sahinah_user";
  const LS_RATES = "sahinah_rates_v1"; // { slug: { verdict: "sahi"|"nahi", text: "", at: iso, by: name } }
  const TMDB = "https://image.tmdb.org";

  const app = document.getElementById("app");
  const searchEl = document.getElementById("search");
  const accountBtn = document.getElementById("accountBtn");
  const modal = document.getElementById("modal");
  const nameInput = document.getElementById("nameInput");
  const toastEl = document.getElementById("toast");

  let state = { lang: "All", genre: "All", query: "" };

  /* ---------- storage helpers ---------- */
  const getUser = () => { try { return localStorage.getItem(LS_USER); } catch (e) { return null; } };
  const setUser = (name) => { try { localStorage.setItem(LS_USER, name); } catch (e) {} };
  const getRates = () => { try { return JSON.parse(localStorage.getItem(LS_RATES) || "{}"); } catch (e) { return {}; } };
  const saveRate = (slug, rate) => { const r = getRates(); r[slug] = rate; try { localStorage.setItem(LS_RATES, JSON.stringify(r)); } catch (e) {} };
  const clearRate = (slug) => { const r = getRates(); delete r[slug]; try { localStorage.setItem(LS_RATES, JSON.stringify(r)); } catch (e) {} };

  /* ---------- scoring ---------- */
  // Seed review dates: deterministic spread over the last ~60 days.
  function seedDate(i) {
    const base = Date.now() - (7 + i * 4.3) * 86400000;
    return new Date(base).toISOString();
  }
  function audienceScore(title) {
    const rates = getRates();
    const mine = rates[title.slug];
    let sahi = 0, total = 0;
    title.reviews.forEach((rv, i) => { total++; if (rv[1]) sahi++; });
    if (mine) { total++; if (mine.verdict === "sahi") sahi++; }
    return total === 0 ? 0 : Math.round((sahi / total) * 100);
  }
  function certified(title) { return title.criticSahi >= 85; }
  function releaseTs(title) { return new Date(title.releaseDate).getTime(); }

  /* ---------- poster fallback ---------- */
  const PALETTE = ["#7c2d12", "#14532d", "#1e3a8a", "#701a75", "#7c2d12", "#0c4a6e", "#78350f", "#3f1d38"];
  function fallbackPoster(title) {
    const idx = title.title.length % PALETTE.length;
    const g1 = PALETTE[idx];
    const g2 = PALETTE[(idx + 3) % PALETTE.length];
    const initial = title.title.trim().charAt(0).toUpperCase();
    const svg =
      `<svg xmlns='http://www.w3.org/2000/svg' width='342' height='512'>` +
      `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>` +
      `<stop offset='0' stop-color='${g1}'/><stop offset='1' stop-color='${g2}'/>` +
      `</linearGradient></defs>` +
      `<rect width='342' height='512' fill='url(#g)'/>` +
      `<text x='50%' y='46%' font-family='Archivo,sans-serif' font-size='120' font-weight='900' fill='rgba(255,255,255,0.9)' text-anchor='middle'>${initial}</text>` +
      `<text x='50%' y='60%' font-family='Inter,sans-serif' font-size='20' font-weight='600' fill='rgba(255,255,255,0.75)' text-anchor='middle'>${title.title}</text>` +
      `</svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }
  function bindPoster(img, title) {
    img.src = TMDB + title.poster;
    img.onerror = () => { img.onerror = null; img.src = fallbackPoster(title); };
  }

  /* ---------- rendering ---------- */
  function scoreMeter(kind, val) {
    return `<div class="score"><span class="score-label">${kind === "critic" ? "Critic" : "Audience"} Sahi</span>` +
      `<span class="meter ${kind === "critic" ? "sahi" : "sahi"}"><i style="width:${val}%"></i></span>` +
      `<span class="score-val ${kind === "critic" ? "sahi" : (val >= 60 ? "sahi" : "nahi")}">${val}%</span></div>`;
  }

  function cardHTML(t) {
    return `<a class="card" href="#/title/${t.slug}">` +
      `<div class="poster">${certified(t) ? `<span class="badge-certified">🌿 Certified Sahi</span>` : ""}` +
      `<img loading="lazy" alt="${t.title}" data-poster="${t.slug}"></div>` +
      `<div class="card-body">` +
      `<div class="card-title">${t.title}</div>` +
      `<div class="card-meta">${t.year} · ${t.language} · ${t.genres.slice(0, 2).join(", ")}</div>` +
      `<div class="scores">${scoreMeter("critic", t.criticSahi)}${scoreMeter("audience", audienceScore(t))}</div>` +
      `</div></a>`;
  }

  function renderHome() {
    const titles = TITLES.filter(t =>
      (state.lang === "All" || t.language === state.lang) &&
      (state.genre === "All" || t.genres.includes(state.genre)) &&
      (!state.query || (t.title + " " + t.cast.join(" ") + " " + t.language).toLowerCase().includes(state.query))
    );

    const trending = [...TITLES].sort((a, b) => audienceScore(b) - audienceScore(a)).slice(0, 5);
    const newest = [...TITLES].sort((a, b) => releaseTs(b) - releaseTs(a)).slice(0, 5);

    let html = "";
    html += `<div class="filters">` +
      LANGUAGES.map(l => `<span class="chip ${state.lang === l ? "active" : ""}" data-lang="${l}">${l}</span>`).join("") +
      `<span class="select-wrap"><select id="genreSel">` +
      GENRES.map(g => `<option ${state.genre === g ? "selected" : ""}>${g === "All" ? "All genres" : g}</option>`).join("") +
      `</select></span></div>`;

    html += `<section class="section"><div class="section-head"><h2 class="section-title">🔥 Trending <span class="accent">Sahi</span></h2></div><div class="grid">${trending.map(cardHTML).join("")}</div></section>`;
    html += `<section class="section"><div class="section-head"><h2 class="section-title">🎬 New Releases</h2></div><div class="grid">${newest.map(cardHTML).join("")}</div></section>`;
    html += `<section class="section"><div class="section-head"><h2 class="section-title">Browse All <span class="accent">(${titles.length})</span></h2></div>`;
    html += titles.length ? `<div class="grid">${titles.map(cardHTML).join("")}</div>` : `<div class="grid"><div class="empty">No titles match your search or filters.</div></div>` + `</section>`;

    app.innerHTML = html;

    // bind posters
    app.querySelectorAll("img[data-poster]").forEach(img => {
      const t = TITLES.find(x => x.slug === img.dataset.poster);
      if (t) bindPoster(img, t);
    });
    // filters
    app.querySelectorAll(".chip[data-lang]").forEach(ch => ch.addEventListener("click", () => { state.lang = ch.dataset.lang; renderHome(); window.scrollTo(0, 0); }));
    const sel = document.getElementById("genreSel");
    if (sel) sel.addEventListener("change", () => { state.genre = sel.value; renderHome(); });
  }

  function renderTitle(slug) {
    const t = TITLES.find(x => x.slug === slug);
    if (!t) { app.innerHTML = `<div class="empty">Title not found. <a href="#/" style="color:var(--accent)">Back to home</a></div>`; return; }

    const rates = getRates();
    const mine = rates[t.slug];
    const user = getUser();
    const aud = audienceScore(t);
    const crit = t.criticSahi;

    const allReviews = t.reviews.map((rv, i) => ({
      name: rv[0], verdict: rv[1] ? "sahi" : "nahi", text: rv[2], date: seedDate(i), mine: false
    }));
    if (mine) allReviews.push({ name: mine.by, verdict: mine.verdict, text: mine.text, date: mine.at, mine: true });
    allReviews.sort((a, b) => new Date(b.date) - new Date(a.date));

    const posterImg = `<img alt="${t.title}" id="titlePoster">`;

    let rateBox;
    if (!user) {
      rateBox = `<div class="rate-box"><h3>Rate this title</h3><div class="sub">Sign in with a display name to cast your Sahi or Nahi vote — the audience score updates instantly.</div><button class="btn btn-primary" id="goSignIn">Sign in to rate</button></div>`;
    } else if (!mine) {
      rateBox = `<div class="rate-box"><h3>Rate as ${escapeHtml(user)}</h3><div class="sub">Sahi = fresh (you liked it) · Nahi = rotten (you didn't)</div>
        <div class="rate-actions"><button class="btn btn-sahi" data-verdict="sahi">🌿 Sahi</button><button class="btn btn-nahi" data-verdict="nahi">🍂 Nahi</button></div>
        <textarea id="reviewText" maxlength="280" placeholder="Add a short review (optional, up to 280 chars)…"></textarea>
        <button class="btn btn-primary" id="submitRate" disabled>Submit rating</button></div>`;
    } else {
      rateBox = `<div class="rate-box"><h3>Rate as ${escapeHtml(user)}</h3>
        <div class="rate-actions"><button class="btn ${mine.verdict === "sahi" ? "btn-sahi active" : "btn-sahi"}" data-verdict="${mine.verdict}">${mine.verdict === "sahi" ? "🌿 Sahi" : "🍂 Nahi"}</button></div>
        <div class="rate-locked">You rated this ${mine.verdict === "sahi" ? "Sahi (fresh)" : "Nahi (rotten)"}${mine.text ? ` — “${escapeHtml(mine.text)}”` : ""}. <a href="#" id="undoRate" style="color:var(--accent)">Change your vote</a></div></div>`;
    }

    app.innerHTML = `
      <a class="back-link" href="#/">← Back to home</a>
      <div class="title-layout">
        <div class="title-poster">${certified(t) ? `<span class="badge-certified">🌿 Certified Sahi</span>` : ""}${posterImg}</div>
        <div class="title-main">
          <h1>${t.title}</h1>
          <div class="title-tags">
            <span class="tag lang">${t.language}</span>
            ${t.genres.map(g => `<span class="tag">${g}</span>`).join("")}
            <span class="tag">Released ${t.releaseDate}</span>
          </div>
          <p class="title-plot">${t.plot}</p>
          <div class="score-panel">
            <div class="score-box"><div class="big sahi">${crit}%</div><div class="cap">Critic Sahi%</div><div class="note">${crit >= 85 ? "Certified Sahi — critics love it" : "Curated critic score"}</div></div>
            <div class="score-box"><div class="big ${aud >= 60 ? "sahi" : "nahi"}">${aud}%</div><div class="cap">Audience Sahi%</div><div class="note">Based on ${t.reviews.length + (mine ? 1 : 0)} ratings — updates live</div></div>
          </div>
          ${rateBox}
          <div class="cast-list"><h3>Cast</h3><div class="cast-chips">${t.cast.map(c => `<span class="cast-chip">${c}</span>`).join("")}</div></div>
          <div class="reviews"><h3>Ratings &amp; reviews (${allReviews.length})</h3>${allReviews.map(r =>
            `<div class="review ${r.mine ? "mine" : ""}"><div class="review-head">` +
            `<span class="verdict-pill ${r.verdict}">${r.verdict === "sahi" ? "SAHI" : "NAHI"}</span>` +
            `<span class="review-name">${escapeHtml(r.name)}${r.mine ? " (you)" : ""}</span>` +
            `<span class="review-date">${new Date(r.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>` +
            `</div><div class="review-text">${escapeHtml(r.text)}</div></div>`
          ).join("")}</div>
        </div>
      </div>`;

    const tp = document.getElementById("titlePoster");
    if (tp) bindPoster(tp, t);

    if (!user) {
      const btn = document.getElementById("goSignIn");
      if (btn) btn.addEventListener("click", openModal);
    } else if (!mine) {
      let pending = null;
      const sub = document.getElementById("submitRate");
      const ta = document.getElementById("reviewText");
      app.querySelectorAll("[data-verdict]").forEach(b => b.addEventListener("click", () => {
        pending = b.dataset.verdict;
        app.querySelectorAll("[data-verdict]").forEach(x => x.classList.remove("active"));
        b.classList.add("active");
        if (sub) sub.disabled = false;
      }));
      if (sub) sub.addEventListener("click", () => {
        if (!pending) return;
        saveRate(t.slug, { verdict: pending, text: ta.value.trim(), at: new Date().toISOString(), by: user });
        toast(pending === "sahi" ? "🌿 Rated Sahi — fresh!" : "🍂 Rated Nahi — rotten!");
        renderTitle(t.slug);
      });
    } else {
      const undo = document.getElementById("undoRate");
      if (undo) undo.addEventListener("click", (e) => { e.preventDefault(); clearRate(t.slug); renderTitle(t.slug); toast("Vote removed."); });
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ---------- routing ---------- */
  function route() {
    const hash = location.hash || "#/";
    const m = hash.match(/^#\/title\/([\w-]+)$/);
    if (m) renderTitle(m[1]);
    else renderHome();
    accountBtn.textContent = getUser() ? "👤 " + getUser() : "Sign in";
  }
  window.addEventListener("hashchange", route);

  /* ---------- account modal ---------- */
  function openModal() { modal.classList.remove("hidden"); nameInput.value = getUser() || ""; nameInput.focus(); }
  function closeModal() { modal.classList.add("hidden"); }
  accountBtn.addEventListener("click", () => getUser() ? (setUser(""), closeModal(), route(), toast("Signed out.")) : openModal());
  document.getElementById("cancelModal").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.getElementById("saveName").addEventListener("click", commitName);
  nameInput.addEventListener("keydown", e => { if (e.key === "Enter") commitName(); });
  function commitName() {
    const n = nameInput.value.trim();
    if (!n) { nameInput.focus(); return; }
    setUser(n); closeModal(); route(); toast("Signed in as " + n + ". Rate away!");
  }

  /* ---------- search ---------- */
  let searchTimer = null;
  searchEl.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = searchEl.value.trim().toLowerCase();
      if (!location.hash.startsWith("#/title/")) renderHome();
    }, 120);
  });

  /* ---------- toast ---------- */
  let toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2600);
  }

  route();
})();
