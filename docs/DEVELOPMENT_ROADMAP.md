# POLITIKUS — DEVELOPMENT ROADMAP

## v1.0 (MVP — current)

- [x] Design system, responsive shell, hash router
- [x] BM/EN bilingual system (default BM, persisted)
- [x] Module A: Party Directory (search, coalition filter, detail pages)
- [x] Module B: Politician Directory (search, state filter, membership history)
- [x] Module C: Government & Parliament explainers + legislative flow
- [x] Module D: Election Centre (types, SPR, voting steps, GE13–GE15 results)
- [x] Module E: Policy Explorer (category/status filters, manifesto vs implemented banner)
- [x] Module F: Political Quiz (10 questions, instant feedback, scoring, restart)
- [x] Global search across parties/politicians/institutions/policies (BM+EN fields)
- [x] Verification badges + source lists on every factual record
- [x] Headless validation suite (19 checks, `npm test`)

## v1.1 — Content depth (near term)

- [ ] Ingest full MP list (222 seats) from Parliament/SPR open data with a build script
- [ ] State election (PRN) results: Sabah 2020, Sarawak 2021, PRN rounds 2022–2023
- [ ] Expand party directory to all Registrar of Societies-registered parties
- [ ] Add by-election history and seat-vacancy explanations
- [ ] More quiz questions (target 30+, topic-filtered practice mode)
- [ ] Portraits for politicians once licensing is resolved (link-out first)

## v1.2 — Product features

- [ ] "Compare" view: two parties side-by-side (facts only, no scoring)
- [ ] Per-page filtering via URL query params (shareable filtered views)
- [ ] Data verification workflow UI: "report an issue" mailto/form
- [ ] Accessibility audit pass (screen reader, keyboard nav, contrast)
- [ ] PWA: offline caching, install prompt

## v2.0 — Backend (Supabase + PostgreSQL)

Planned schema mirrors the JSON files 1:1 (`parties`, `politicians`, `memberships`, `institutions`, `elections`, `election_results`, `policies`, `quiz_questions`, `sources`, `verifications`).

- [ ] Supabase project + tables with RLS (public read, admin write)
- [ ] Replace `js/data.js` fetch layer with Supabase client (same interface — modules unchanged)
- [ ] Admin/editor UI for record updates with verification workflow states
- [ ] Verification audit trail (who verified what, when)
- [ ] Optional anonymous usage analytics (no political-preference data ever collected)

## Non-goals

- No political preference tracking, targeting or personalisation.
- No party ranking, scoring or recommendation features.
- No live data claims — datasets remain dated snapshots with verification metadata.
