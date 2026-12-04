# V1 Metadata Audit

This document defines how to read the current club metadata sidecar for v1.
It is a release-readiness contract, not a claim that every historical club fact
has been researched.

## Files

- `data-output/all-seasons.json` is the generated season dataset.
- `data/club-metadata.json` is the generated club metadata sidecar.
- `schemas/club-metadata.schema.json` defines the sidecar shape.

Do not hand-edit generated output to fix metadata. Fix parser rules, shared
configuration, or source-backed overrides, then rebuild the generated files.

## Field Classes

Generated observations:

- `trackedFromSeason` and `trackedToSeason` are observed coverage bounds in the
  generated table data. They are not founded, dissolved, admitted, or expelled
  dates.
- `history.trackedMembership` is generated as observed stints in the maintained
  season dataset. It is not a claim that the club existed continuously between
  separate stints.
- `history.absenceExplanations` is generated from expected pauses, table notes,
  and continuity rules.
- `hasUnexplainedGaps` means expected tracked membership has an internal absence
  that is not currently explained by known war years, notes, or configured
  reasons. Ordinary gaps between observed lower-tier stints remain visible in
  `derived.coverageGaps`.

Curated or source-backed history:

- `history.lifecycleEvents` may include source-backed lifecycle events such as
  liquidation, resignation, failed re-election, merger, expulsion, or re-formed
  club notes.
- `sourceRefs` should point to the source used for any curated historical claim.

Derived metadata:

- `status.current` is the current high-level lifecycle/status label for the
  metadata record. It is not a row-level league outcome.
- `status.reason: "below-tracked-coverage"` means the club is treated as active
  but currently below the supported generated league coverage.
- `derived.*` fields are generated aids for consumers and audits. Treat them as
  helpful observations, not as legal-entity proof.
- `derived.relationships` can express lineage or identity guidance where the
  source data spans predecessor, successor, phoenix, or renamed clubs.

Row-level season outcomes:

- Administrative outcomes inside a season belong on table rows, primarily via
  `outcomeStatus`.
- Examples include expulsion, resignation, failed re-election, liquidation,
  merger, abandonment, and points-deduction context.
- Do not use `status.current` to infer what happened to a club in a specific
  season row.

## V1 Stable Contract

The following semantics are stable enough for v1 consumers:

- The keys of `clubs` are club map keys. Resolve `derived.relationships[].clubKey`
  directly against that map. For a target absent from the export, display the
  relationship label as text with its own source references. Index the values by
  `record.clubId` to join evidence keyed by ID. [Audited keys and external targets](https://github.com/dills122/footy-data-kit/blob/985687a8f0f0ad958441150b2e3427b87c76f05a/docs/metadata-field-audit.md)
- Import `buildClubMetadataLookup` from `wikipedia/data/club-metadata-lookup.js`
  and pass it the sidecar’s `clubs` map. Use `byId.get(id)` for evidence and
  `resolveRelationship(edge)` for internal records or cited text. Use
  `findByAlias(name)` for all candidate records. With a season start year,
  `findByAlias(name, year)` returns only records with that spelling observed
  in that season. An empty array means no matching observation. [Shared spellings and season evidence](https://github.com/dills122/footy-data-kit/issues/149)
- `canonicalName` is the display name used for the metadata record.
- `trackedFromSeason` and `trackedToSeason` describe observed generated coverage.
- `status.current` is a current/high-level metadata status, separate from
  row-level outcomes.
- `history.trackedMembership`, `history.absenceExplanations`, and
  `history.lifecycleEvents` are arrays with explicit season/source context where
  applicable.
- `sourceRefs` identifies source material for curated historical claims.
- Schema validation is part of the release gate.

## V1 Caution Areas

These are intentionally not treated as complete or exhaustive in v1:

- Legal-entity identity across every re-formed, renamed, relocated, or phoenix
  club.
- Full historical lifecycle coverage for all clubs outside the maintained table
  data.
- Exhaustive lower-tier status, especially where tier 5 and tier 6 source pages
  are incomplete or structurally inconsistent.
- Club-level histories that require specialist sources beyond the maintained
  Wikipedia table scope.
- `derived.relationships` as legal proof of continuity. Use it as a navigation
  and audit aid only.

## Lineage Watchlist

The following records are meaningful v1 review targets because their public
history can span predecessor, successor, phoenix, relocation, or dissolved-club
semantics:

- Bradford Park Avenue
- Merthyr Town
- Farsley Celtic / Farsley
- Darlington
- Gateshead / South Shields
- Accrington Stanley
- Maidstone United
- Newport County
- Wimbledon / AFC Wimbledon / Milton Keynes Dons

For v1, the goal is to avoid false precision. If a lineage relationship is not
source-backed and represented clearly, document the limitation instead of
guessing.

## Release Review Checklist

Before tagging v1:

- Run the release dry-run data build and confirm completeness reports the
  expected season count and non-zero club metadata count.
- Run schema verification for `all-seasons.json`, minified season output,
  overview output, minified overview output, and `club-metadata.json`.
- Run data verification and club continuity verification with historical
  reasons enabled.
- Review the generated release diff for season rows with `outcomeStatus`,
  promotion/relegation labels, tier metadata, and club metadata changes.
- Spot-check any changed lineage-watchlist club against the cited source.
- Document unresolved ambiguity in release notes rather than encoding a weak
  assertion.

## Tracing an active status to the observed season

In the 2025–26 export, 157 records have `status.current === "active"` with no
status reason or direct status citation. Their evidence is the open-ended
`history.trackedMembership` stint with `basis: "observed"`. The v1 status
object has no basis property. Use `derived.lastSeenSeason` for the observation
year, find that year in `derived.tierSeasons`, and look up the corresponding
tier in `data-output/all-seasons.json`. Match the club's observed name to the
table row and use the tier's `metadata.sourceUrl` to cite its membership.
This supports participation in that season only. Reviewed status claims carry
their own reasons and citations. [Sidecar at the recount][status-recount] ·
[Season input][observed-input] · [2025–26 English football tables][english-tables] ·
[2025–26 National League tables][national-tables]

## Searching lifecycle events in v1

The schema accepts a string for `history.lifecycleEvents[].type`. A consumer
searching for failed re-election can match `not-re-elected` (18 table-note
events) and `notReElected` (2 curated events). For league resignations, match
`resigned-from-league` (7) and `resigned` (12). The latter includes Worcester
City's withdrawal from Conference North. The initial audit counted 11 under
`resigned`. Retain the league, season, original wording and source references
when displaying a result. The separate types `withdrew`, `expelled` and
`deniedPromotion` remain independently searchable. [Published event records][status-recount] ·
[Worcester City history][worcester-history] · [V1 schema][club-schema]

```js
const types = new Set(['not-re-elected', 'notReElected']);
const matches = Object.values(clubs).flatMap(({ clubId, history }) =>
  (history.lifecycleEvents ?? [])
    .filter((event) => types.has(event.type))
    .map((event) => ({ clubId, event }))
);
```

Release builds list their input files relative to the checkout root in
`metadata.sourceFiles`. The sidecar path identifies the seed consumed by the
asset enrichment step, which writes its result to the same path. The season
input supplies observed membership and competition pauses. The name-history
evidence file supplies curated periods. [Seed generator][seed-generator] ·
[Asset enrichment][asset-generator]

[status-recount]: https://github.com/dills122/footy-data-kit/blob/db5162408c277f8fca0b92b94bfc9c399791f2aa/data/club-metadata.json
[observed-input]: https://github.com/dills122/footy-data-kit/blob/db5162408c277f8fca0b92b94bfc9c399791f2aa/data-output/all-seasons.json
[club-schema]: https://github.com/dills122/footy-data-kit/blob/db5162408c277f8fca0b92b94bfc9c399791f2aa/schemas/club-metadata.schema.json
[english-tables]: https://en.wikipedia.org/wiki/2025%E2%80%9326_in_English_football
[national-tables]: https://en.wikipedia.org/wiki/2025%E2%80%9326_National_League
[worcester-history]: https://worcestercityfc.org/club-history/
[seed-generator]: https://github.com/dills122/footy-data-kit/blob/main/wikipedia/data/generate-club-metadata-seed.ts
[asset-generator]: https://github.com/dills122/footy-data-kit/blob/main/wikipedia/data/generate-club-assets.ts
