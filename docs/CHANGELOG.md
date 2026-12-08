# POLITIKUS — CHANGELOG

## [1.0.0] — 2026-12-08 (MVP)

### Added
- Static SPA shell: `index.html`, hash router, sticky header, footer, mobile nav.
- Design system (Navy/Muted Blue palette, Inter, Lucide icons) across `style.css`, `components.css`, `responsive.css`.
- Bilingual system: ~135 translation keys (BM default, EN toggle), `data-i18n` binding, `tr()` helper for bilingual data fields, language persisted in localStorage.
- **Module A — Party Directory**: 14 records (11 parties/coalitions), search + coalition filter, detail pages with background, leadership, website, verification badge, sources.
- **Module B — Politician Directory**: 6 profiles (5 documented + 1 labelled sample), state filter, detail pages with current position separated from membership history and previous roles.
- **Module C — Government & Parliament**: 8 institution explainers (YDPA, PM, Cabinet, Dewan Rakyat, Dewan Negara, state government, SPR, Conference of Rulers), structure diagram, 4-step legislative process.
- **Module D — Election Centre**: election types (PRU/PRN/by-election), SPR explainer, 4-step voting guide, GE13/GE14/GE15 results tables with turnout and educational disclaimer.
- **Module E — Policy Explorer**: 8 records across 7 categories with category/status filters; manifesto proposals render a distinct "not implemented policy" banner.
- **Module F — Quiz**: 10 bilingual factual questions, shuffled order, instant feedback with explanations, progress bar, score screen, restart.
- **Global search**: header panel with type filters; searches both BM and EN fields across all four indexed datasets; empty-state message.
- JSON datasets with per-record `verification_status`, `last_verified`, `sources[]`; central `sources.json` registry.
- Headless validation suite `tests/validate.js` (19 checks) — all passing, zero console errors.
- Documentation: README, PROJECT_BLUEPRINT, DATABASE_STRUCTURE, DATA_SOURCES, DEVELOPMENT_ROADMAP.

### Notes
- Party logos intentionally replaced with neutral initial avatars (copyright/licensing).
- Two sample records (`politicians.json`, `policies.json`) are clearly labelled `[Contoh / Sample]` for layout demonstration and honesty of unverified data.
