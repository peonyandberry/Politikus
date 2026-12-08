# POLITIKUS — PROJECT BLUEPRINT

## 1. Vision

POLITIKUS is a civic-technology web application that improves political literacy among Malaysians aged 18–30 by making verified information about political parties, politicians, institutions, elections and public policies accessible and easy to understand. It is strictly non-partisan: it presents facts, never advocacy.

## 2. Product principles

1. **Accuracy first** — no record is presented as fact without a source and verification status.
2. **Neutrality** — no rankings, scores, endorsements or persuasive language.
3. **Separation of time** — current positions and historical records are displayed in distinct sections.
4. **Accessibility** — BM-first bilingual content, WCAG-minded contrast and semantics, mobile-first responsive layout.
5. **Independence** — no backend dependency in the MVP; data is a curated static snapshot, never presented as live.

## 3. Modules

| Module | Route | Purpose |
|---|---|---|
| Home | `#/` | Landing page, module directory, live record counts |
| Party Directory (A) | `#/parties`, `#/parties/:id` | Registered parties + coalitions, history, leadership, sources |
| Politician Directory (B) | `#/politicians`, `#/politicians/:id` | Profiles with current vs historical roles, membership timeline |
| Government & Parliament (C) | `#/government` | Constitutional monarchy, Agong, PM, Cabinet, Dewan Rakyat/Negara, states, legislative process steps |
| Election Centre (D) | `#/elections` | PRU/PRN/by-election types, SPR role, voting steps, historical GE13/GE14/GE15 results with educational disclaimer |
| Policy Explorer (E) | `#/policies`, `#/policies/:id` | Policies by 7 categories; manifesto proposals visually separated from implemented policy |
| Quiz (F) | `#/quiz` | 10-question BM/EN factual quiz, instant feedback, score, restart |

Cross-cutting: global search (header) over parties, politicians, institutions and policies; BM/EN switcher on every page.

## 4. Architecture

- **Static SPA** with hash routing (`js/router.js`). No build step, no framework.
- **Data layer** (`js/data.js`): `fetch`-based loader with caching and graceful failure states.
- **i18n** (`js/language.js`): central translation object (~135 keys) + `data-i18n` DOM binding + `tr()` helper for bilingual JSON fields. Default language BM, persisted in `localStorage`.
- **Rendering**: each module exposes async `renderList()/renderDetail()/render()` functions returning HTML strings; `App.runRender` writes to `#app` and refreshes Lucide icons.
- **Verification model**: every record carries `verification_status`, `last_verified`, `sources[]`; badges render everywhere; sample/unverified records are explicitly labelled.

## 5. Design system

Palette: Navy `#101827`, White `#FFFFFF`, Muted Blue `#527AA5`, Light Grey `#E8EDF3`, Dark Grey `#273244`. Inter typeface. Editorial-civic style: cards, badges, fact lists, flow diagrams, progress bars. Lucide icons via CDN.

## 6. Constraints honoured

- No backend, no paid APIs, no heavy frameworks.
- No fabricated data — only documented public facts; gaps are left empty or sample-labelled.
- No claim of live synchronisation; data includes verification dates instead.

## 7. Future extension points

`js/data.js` is the single data boundary — replacing it with a Supabase client (auth, RLS, PostgreSQL tables mirroring the JSON schemas) requires no module changes. See `DEVELOPMENT_ROADMAP.md`.
