# POLITIKUS — DATA SOURCES

## Primary / official sources (preferred)

| Source | URL | Used for |
|---|---|---|
| Suruhanjaya Pilihan Raya Malaysia (SPR) | https://spr.gov.my/ | Election results, electoral process, constituencies |
| SPR Open Data | https://opendata.spr.gov.my/ | Election datasets |
| Parliament of Malaysia | https://www.parlimen.gov.my/ | Parliament structure, MPs, legislative process |
| Portal Rasmi Perdana Menteri | https://www.pmo.gov.my/ | PM/Cabinet facts |
| Kementerian Ekonomi | https://ekonomi.gov.my/ | MADANI Economy framework |
| Kementerian Pendidikan Malaysia | https://www.moe.gov.my/ | Education Blueprint |
| Kementerian Kewangan | https://www.mof.gov.my/ / https://belanjawan.mof.gov.my/ | Budget, cash-transfer programmes |
| MOSTI | https://www.mosti.gov.my/ | AI policy |
| KPKT | https://www.kpkt.gov.my/ | Housing programmes |
| MRT Corp | https://www.mrt.com.my/ | Transit projects |
| SEDA | https://www.seda.gov.my/ | Renewable energy policy |

## Secondary / discovery sources

| Source | URL | Usage policy |
|---|---|---|
| Wikipedia (EN/MS) | e.g. https://ms.wikipedia.org/wiki/Senarai_parti_politik_Malaysia | Discovery and cross-checking only; every important fact is traced back to an official source where one exists |
| ElectionData.MY | https://electiondata.my/ | Election result cross-reference |

## Verification workflow

1. `verified` — fact confirmed against an official/primary source; `source_url` points there.
2. `needs_review` — fact is consistent across secondary sources but not yet confirmed by a primary source (e.g. some current party leaders, state-by-state details).
3. `unverified` — unconfirmed or sample content; always shown with an "unverified/belum disemak" badge and never presented as confirmed current fact.

## Known data limitations

- **Coverage**: the party directory covers major registered parties/coalitions; many smaller registered parties are not yet included.
- **Politicians**: 6 profiles (5 documented + 1 labelled sample). A complete MP list requires SPR/Parliament data ingestion.
- **Elections**: GE13–GE15 federal results only; state election (PRN) results not yet included.
- **Leadership**: party leadership changes frequently; records carry `last_verified` dates and re-verification notes. Records where leadership could not be confirmed store `null` rather than a guess.
- **Logos**: party logos are copyrighted; the app uses neutral initial avatars instead of sourced logos. Do not hotlink logos without licence review.
- **No live sync**: the dataset is a static snapshot. Users should treat dates as "last verified", not "current".

## Copyright & terms

Public data is referenced by link, not wholesale copied. Respect each source's terms of use before bulk reuse. Image licensing must be reviewed before adding portraits.
