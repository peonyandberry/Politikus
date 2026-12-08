# POLITIKUS — DATABASE STRUCTURE (JSON SCHEMAS)

All datasets live in `data/` as JSON. Every factual record embeds its own source metadata (no separate join needed at render time). `sources.json` additionally indexes the primary sources used across the app.

## Common metadata (embedded per record)

```json
{
  "verification_status": "verified | needs_review | unverified",
  "last_verified": "YYYY-MM or null",
  "sources": [
    { "source_name": "", "source_url": "", "published_date": null, "last_verified": null }
  ]
}
```

## parties.json — array of party/coalition records

| Field | Type | Notes |
|---|---|---|
| `id` | string | slug, used in route `#/parties/:id` |
| `name`, `abbreviation` | string | official names preserved |
| `founded_year` | number | |
| `coalition` | string/null | historical + current affiliation described in text (not assumed active) |
| `current_status_note` | string/null | explicit re-verification reminder |
| `leader` | `{name, position, last_verified}` / null | omitted entirely when unverified |
| `website` | string/null | |
| `short_desc`, `description` | `{ms, en}` | bilingual |
| `is_coalition` | boolean | coalitions (BN, PH, PN, GPS) use the same schema |
| metadata | | verification + sources as above |

## politicians.json — array of profiles

| Field | Type | Notes |
|---|---|---|
| `id` | string | route `#/politicians/:id` |
| `full_name` | string | |
| `short_desc` | `{ms, en}` | |
| `current` | `{party_id, party_name, position_key, position{ms,en}, constituency, state}` | current facts only; sample records carry nulls |
| `biography` | `{ms, en}` | |
| metadata | | verification + sources |

`position_key` ∈ `role_pm | role_mp | role_opposition` (translated labels).

## memberships.json — array keyed by politician

```json
{
  "politician_id": "",
  "history": [ { "party_id", "party_name", "role", "period" } ],
  "previous_positions": [ { "position": {ms,en}, "period" } ],
  "verification_status": "", "last_verified": ""
}
```

Kept separate from `politicians.json` so current profiles and historical timelines are independently verifiable.

## institutions.json — Government & Parliament content

`{ id, title{ms,en}, short_desc{ms,en}, description{ms,en}, category: "Federal|Parliament|State", facts: [{label{ms,en}, value{ms,en}}], metadata }`

## elections.json

```json
{
  "note": "educational disclaimer",
  "election_types": [ { id, title{ms,en}, desc{ms,en} } ],
  "elections": [ {
      id, name{ms,en}, date, type, seats_contested, turnout_percent,
      outcome{ms,en},
      results: [ { bloc, seats } ],
      metadata
  } ]
}
```

Results are historical snapshots only; the UI always renders the educational note.

## policies.json

| Field | Notes |
|---|---|
| `category` | `education, economy, healthcare, tech, housing, transport, environment` |
| `document_type` / `status` | `manifesto, proposed, ongoing, implemented` — drives the "manifesto ≠ implemented policy" banner |
| `proposer` | institution/organisation, null on sample records |
| `title/short_desc/description` | `{ms,en}` |

## quiz.json

```json
{
  "meta": { "title": {ms,en}, "note": {ms,en} },
  "questions": [ {
      id, question{ms,en},
      options: { ms: [4 strings], en: [4 strings] },
      answer_index: 0-3,
      explanation{ms,en}, topic
  } ]
}
```

Questions assess factual knowledge only. Options are indexed identically in both languages.

## sources.json — central registry

`{ id, source_name, source_url, used_for: [module], note? }`

## Adding records

1. Only add facts you can link to a source URL.
2. Set `verification_status` honestly; use `needs_review` when unsure.
3. Never delete `last_verified`; update it when you re-check.
4. Sample/demo records must include `[Contoh / Sample]` in the title and `unverified` status.
