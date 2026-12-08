# POLITIKUS

**Fahami Politik. Berfikir Secara Bebas. / Understand Politics. Think Independently.**

POLITIKUS ialah platform pendidikan politik bebas dan tidak berpihak untuk belia Malaysia (18–30 tahun). Ia membantu pengguna memahami parti politik, politikus, institusi kerajaan, pilihan raya dan dasar awam Malaysia — dalam Bahasa Melayu dan English.

POLITIKUS is an independent, non-partisan political education platform for young Malaysians. It helps users understand Malaysia's political parties, politicians, government institutions, elections and public policies — in Bahasa Melayu and English.

> "POLITIKUS does not tell people what to think. It helps people understand what they are thinking about."

---

## Non-partisan commitment / Komitmen ketidakberpiasan

- POLITIKUS does not promote, oppose, rank or score any political party, politician or ideology.
- Current and historical information is kept clearly separate.
- Every factual record carries source links and a verification status (`verified` / `needs_review` / `unverified`).
- Sample records used for layout demonstration are clearly labelled `[Contoh / Sample]`.
- The quiz tests factual knowledge only — never political preference.

## Tech stack

- HTML5, CSS3, Vanilla JavaScript (ES6+) — no frameworks, no build step
- JSON datasets (`data/`)
- Hash-based SPA routing; deployable as a static site (Vercel, Netlify, GitHub Pages)

## Run locally

```bash
npm install   # once (dev tooling for tests only)
npm run dev   # starts the local server (node server.js, no dependencies)
# then open http://localhost:8742
```

Opening `index.html` directly from the filesystem (`file://`) will NOT work: browsers block `fetch()` on the filesystem, so JSON data cannot load and the app shows a data-loading error with these instructions. Always use the local server.

The server is a dependency-free Node script (`server.js`), chosen deliberately: npm's `.bin` shims break on project paths containing `&`, and this avoids that entirely. `npm start` does the same; use `node server.js 9000` for a different port.

## Test

```bash
npm install        # installs jsdom (dev dependency)
npm start          # in one terminal (or any static server on port 8742)
npm test           # headless validation suite (19 checks)
```

## Project structure

```
POLITIKUS/
├── index.html            # entry point
├── css/                  # style.css (design system), components.css, responsive.css
├── js/
│   ├── app.js            # shell, home page, module registration
│   ├── router.js         # hash router
│   ├── language.js       # BM/EN i18n system (default: BM)
│   ├── search.js         # global search
│   ├── data.js           # DataLoader + shared render helpers
│   ├── parties.js        # Module A
│   ├── politicians.js    # Module B
│   ├── government.js     # Module C
│   ├── elections.js      # Module D
│   ├── policies.js       # Module E
│   └── quiz.js           # Module F
├── data/                 # JSON datasets with source metadata
├── tests/validate.js     # jsdom headless validation suite
└── docs/                 # blueprint, data structure, sources, roadmap, changelog
```

## Data verification model

Each record embeds `verification_status`, `last_verified` and a `sources` array with URLs and dates. The UI shows a badge for every record:

| Status | Meaning |
|---|---|
| `verified` | Cross-checked against official/primary sources |
| `needs_review` | Reasonable but should be re-checked before reliance |
| `unverified` | Unconfirmed or sample content — always labelled |

No live data sync is claimed. Data is a snapshot compiled from public sources (see `docs/DATA_SOURCES.md`).

## Roadmap

See `docs/DEVELOPMENT_ROADMAP.md` (Supabase + PostgreSQL backend, expanded politician coverage, full state election results, PWA support, etc.).
