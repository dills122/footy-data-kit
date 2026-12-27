# English football data reference

[Back to the project overview](../readme.md)

[Season and club fields](#exported-data-shape) · [Utility examples](#utility-examples) · [Release notes](#release-notes)

## Exported Data Shape

- The main season contract is the merged file: `data-output/all-seasons.json`.
- Club identity data is published separately as the sidecar file `data/club-metadata.json`.
- JSON Schema contracts live in `schemas/` and are rendered into the docs site under `docs/schema/`.
- Every FootballData export may include a top-level `metadata` object with release provenance:
  - `schemaVersion`
  - `generator`
  - `generatedAt`
  - `gitSha`
  - `sourceFiles`
  - `buildOptions`
- The club metadata sidecar has a top-level `clubs` map keyed by canonical club key. Club records are split into consumer-facing identity/status fields, source-backed `history`, and generated `derived` observations:
  - `clubId` – URL-safe unique slug for the club identity, such as `manchester-united`
  - `canonicalName`
  - `status.current` – small status label such as `active` or `unknown`
  - `status.trackedFromSeason`
  - `status.trackedToSeason`
  - `status.hasUnexplainedGaps`
  - `history.nameHistory[]` for source-backed name periods
  - `history.lifecycleEvents[]` for events such as `renamed`, `merged`, `dissolved`, `not-re-elected`, or `phoenix`
  - `history.trackedMembership[]` for the season span where the club is expected in the tracked dataset
  - `history.absenceExplanations[]` for expected absences using broad reason codes such as `official-competition-paused`, `outside-tracked-coverage`, `club-inactive`, `club-dissolved`, `club-reformed`, or `unknown`
  - `derived.aliases`
  - `derived.identitySources[]` with source URLs for curated identity/rename decisions
  - `derived.relationships[]` for sourced non-alias links such as phoenix clubs, mergers, relocations, and supporter-founded clubs
  - `derived.observedNames[]` with exact `rawName`, cleaned `normalizedName`, observed seasons, and observed tiers
  - `derived.observedNamePeriods`
  - `derived.firstSeenSeason`
  - `derived.lastSeenSeason`
  - `derived.seasonsSeen`
  - `derived.tiersSeen`
  - `derived.tierSeasons`
  - `derived.coverageGaps`
  - `assets.crest` with optional crest image candidates, license metadata, verification flags, and a preferred candidate when a usable or generated-placeholder asset is available
- `derived.coverageGaps` means gaps in this dataset's observed league-table coverage, not confirmed inactivity or a financial interruption.
- `history` is reserved for source-backed facts and explanations. Generated observations should stay under `derived`.
- `assets` stores image URLs and provenance only. It does not embed or download image binaries. Crest candidates may be `usable`, `placeholder`, `restricted`, `needs-review`, `needs-more-research`, or `failed`; see `docs/club-assets.md` for status semantics, manual review rules, and when consumers should filter restricted club marks.
- `clubId` is additive; season table rows still expose the scraped/canonical `team` text and do not yet embed `clubId`.
- Each season contains a `seasonInfo` summary object plus one or more `tierN` objects.
- `seasonInfo` is not a league table. It is a season-level summary that currently stores:
  - `season`
  - `promoted`
  - `relegated`
  - source metadata such as `seasonSlug`, `sourceUrl`, or `tableCount`
- `seasonInfo.promoted` means clubs moving into the top flight for the following season.
- `seasonInfo.relegated` means clubs leaving the top flight at the end of that season.
- Every `tierN` entry is an object with `season`, `table`, `promoted`, and `relegated`.
- Every `tierN` entry now carries a single `metadata` object:
  - `source`
  - `sourceUrl`
  - `seasonSlug`
  - `leagueId`
  - `title`
  - `tableIndex`
  - `tableCount`
  - `tierKey`

### Utility examples

```bash
# Build the maintained merged dataset from the overview export
pnpm -s wiki:build:combined

# Build sidecar club metadata
pnpm -s wiki:club-seed

# Discover club crest asset candidates and write data/club-assets-review.json
pnpm -s wiki:club-assets

# Run the data lint pass and historical club-reason check
pnpm -s verify:data

# Run only the JSON Schema drift check
pnpm -s schema:verify

# Write the historical club-reason audit review artifact
pnpm -s wiki:club-historical-audit

# Compare a previous release file against a freshly generated one
node wikipedia/data/compare-football-data.js ./releases/all-seasons-prev.json ./data-output/all-seasons.json

# Generate a markdown release summary
node wikipedia/data/compare-football-data.js --markdown ./releases/all-seasons-prev.json ./data-output/all-seasons.json

# Build the final user-facing release notes body
node wikipedia/data/build-release-notes.js \
  --tag v0.8.2 \
  --diff ./data-output/release-diff.json \
  --current ./data-output/all-seasons.json \
  --club-metadata ./data/club-metadata.json \
  --manual ./docs/release-notes/v0.8.2.md \
  --output ./data-output/release-notes.md

# Minify the merged dataset next to its original (writes all-seasons.min.json)
node scripts/minify-json.js ./data-output/all-seasons.json
```

## Release Notes

Each release can include a short curated note at `docs/release-notes/vX.Y.Z.md`. Keep that file focused on user-facing changes: what improved, whether schemas changed, and anything consumers should watch for.

The GitHub release body is generated from that curated note plus release facts from the rebuilt data files. The generated body includes coverage counts, club metadata counts, validation checks, published asset names, and the compact data diff. The raw diff remains attached as `release-diff.json` and `release-diff.md`.
