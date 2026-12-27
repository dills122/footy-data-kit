# Running the football data pipeline

[Back to the project overview](../readme.md)

[Workflow](#detailed-workflow) · [Wikipedia CLI](#wikipedia-cli-wiki-league) · [JSON utilities](#json-utilities) · [Tests](#testing)

## Building the dataset

### Detailed workflow

The default maintained dataset workflow now uses the overview parser end to end. The promotion scraper is still useful for legacy comparison work and fixture repair, but it is no longer the main checked-in data path.

```bash
# Setup Repo, Install Deps
pnpm i
# Generate Data
pnpm -s wiki:build:overview
# Combine data into all-seasons file and regenerate club metadata
pnpm -s wiki:build:combined
pnpm -s wiki:club-seed
# Enrich the club metadata sidecar with crest asset candidates
pnpm -s wiki:club-assets
# Verify generated data plus club historical-reason metadata
pnpm -s verify:data
pnpm test:integration
# If all is good, finally minify data ready for external use
pnpm -s wiki:minify:combined
pnpm -s wiki:minify:overview
```

### Legacy promotion fixture rebuild flow

When `data-output/wiki_promotion_relegations_by_season.json` needs to be refreshed for historical comparison or legacy fixture coverage, rebuild it from code instead of patching individual seasons by hand:

```bash
pnpm wiki:build:promotion
pnpm wiki:minify:promotion
pnpm test:integration:promotion
```

For a single-season repair while preserving the checked-in dataset shape, use the same command with a narrow range and keep `--ignore-war-years` enabled. Example for the 1919-20 edge season:

```bash
node wikipedia/cli/index.js build --start 1919 --end 1919 --output ./data-output --force-update --ignore-war-years
node scripts/minify-json.js ./data-output/wiki_promotion_relegations_by_season.json
pnpm test:integration:promotion
```

## Project Structure

- `data/` – generated sidecar club metadata, review artifacts, raw reference files, and one-off exports.
- `data-output/` – canonical Wikipedia JSON outputs grouped by source.
- `docs/roadmap.md` – current release roadmap, v1 definition of done, and post-v1 feature plan.
- `schemas/` – JSON Schema Draft-07 contracts for the published season dataset and club metadata sidecar.
- `scripts/` – helper utilities such as `minify-json.js` plus older one-off generators.
- `wikipedia/` – the main scraper, parsers, and FootballData models.
- `rsssf/` – legacy RSSSF parsing experiments. See [RSSSF legacy tooling](rsssf-legacy.md).
- `shared/`, `club_names.json` – shared helpers and canonicalised club naming.
- `data/club-metadata.json` – generated sidecar club metadata derived from the FootballData season outputs.

## Wikipedia CLI (`wiki-league`)

Run `node wikipedia/cli/index.js <command> [options]` to build FootballData-format JSON directly from Wikipedia tables.

| Command       | Purpose                                                                                                             | Default output                                          |
| ------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `build`       | Legacy/historical promotion-relegation scraper for classic Football League season pages, mainly Tier 1 and Tier 2.  | `data-output/wiki_promotion_relegations_by_season.json` |
| `overview`    | Primary maintained parser. Reads overview pages (e.g. “2015–16 in English football”) and captures all listed tiers. | `data-output/wiki_overview_tables_by_season.json`       |
| `lower-tiers` | Supplement the overview dataset with configured lower-tier competition pages.                                       | `data-output/wiki_overview_tables_by_season.json`       |

Common flags across commands:

| Flag                         | Default         | Description                                                        |
| ---------------------------- | --------------- | ------------------------------------------------------------------ |
| `-s, --start <year>`         | varies          | First season (inclusive).                                          |
| `-e, --end <year>`           | varies          | Final season (inclusive).                                          |
| `-o, --output <dir>`         | `./data-output` | Directory that will contain the JSON file(s).                      |
| `-u, --update-only`          | `false`         | Skip seasons that already contain data on disk.                    |
| `-f, --force-update`         | `false`         | Ignore cached entries and rebuild everything.                      |
| `--ignore-war-years`         | `false`         | Skip WWI/WWII suspension years entirely.                           |
| `--include-war-placeholders` | `false`         | Emit metadata-only wartime placeholder seasons in overview output. |

Each run saves season-by-season progress immediately, so reruns are fast. The checked-in maintained path is `overview`. Use `pnpm -s wiki:build:combined` separately to generate the merged JSON dataset from the overview output.

> Tip: for the checked-in overview dataset we now run `overview` across the full supported range. Keep `build` around for legacy comparisons, targeted fixture repair, and classic-season parser regressions.

## JSON Utilities

- `wikipedia/data/combine-output-files.js` – merge multiple FootballData JSON files, drop war-year placeholders, prefer the richest tier record for each season, and show a grouped “missing seasons” summary. Use `--include-empty` to keep placeholder entries, `--compact` for minified JSON, and repeat `--club-metadata <file>` to merge sidecar club metadata.
- `wikipedia/data/generate-club-metadata-seed.js` – derive the club metadata sidecar from an existing FootballData JSON file plus curated source-backed lifecycle rules.
- `wikipedia/data/generate-club-assets.js` – discover and verify club crest candidates for the club metadata sidecar. Use `pnpm -s wiki:club-assets` for the default command; see `docs/club-assets.md` for cache, review, licensing workflow, and consumer filtering guidance.
- `wikipedia/data/verify-club-continuity.js` – verify club metadata continuity and historical status reasons. Use `pnpm -s wiki:club-historical-audit` to write the repo review artifact at `data/club-historical-reason-audit.json`; use `pnpm -s wiki:club-historical-audit:check` or `pnpm -s verify:data` for fail-on-issues checks.
- `wikipedia/data/compare-football-data.js` – compare two FootballData JSON files and report season, tier, table, outcome-list, and metadata changes between releases. Pass `--json` for machine-readable output.
  Pass `--markdown` for a release-note-friendly summary.
- `wikipedia/data/build-release-notes.js` – combine a curated note from `docs/release-notes/vX.Y.Z.md` with generated dataset counts, club metadata counts, validation notes, and the release diff. The release workflow publishes this as `release-notes.md` and uses it as the GitHub release body.
- `wikipedia/data/verify-json-schemas.js` – validate generated data files against the JSON Schema contracts in `schemas/`. Run with `pnpm -s schema:verify`; this is also included in `pnpm -s verify:data`.
- `scripts/minify-json.js` – shrink JSON files in place or alongside (`foo.min.json`) so they are ready for publishing.
- `wikipedia/data/verify-football-data.js` – lint FootballData exports for empty tiers, duplicate teams, stat mismatches, or promotion/relegation inconsistencies. Pass `--fail-on-issues` to exit non-zero when anomalies exist.

## Testing

Run the full Jest suite (unit + lightweight parsing checks):

```bash
pnpm test
```

Target just the integration suite (which exercises the supported Wikipedia scrapers end-to-end) when validating new data runs:

```bash
pnpm test:integration
pnpm test:integration:overview    # primary maintained Wikipedia fixtures
pnpm test:integration:promotion   # legacy promotion/relegation fixtures
```

Estimate integration fixture breadth and tagged scenario coverage without fetching live pages:

```bash
pnpm integration:coverage
```

Coverage is available via:

```bash
pnpm test:coverage
```

Every script sets `NODE_OPTIONS=--experimental-vm-modules` automatically so Jest can execute the ESM codebase without extra configuration.

## Additional Notes

- Keep output directories around; the CLIs skip existing seasons unless `--force-update` is provided, which significantly cuts rerun time.
- `club_names.json` contains canonical spellings that the scrapers rely on when reconciling seasonal data – update it before running the cleaners if you expect new clubs to appear.
- Extend `wikipedia/builders/parse-season-pages.js` or `wikipedia/builders/parse-ext-season-overview-pages.js` if you need extra metadata (attendance, form, etc.); the FootballData schema is intentionally flexible.

## AI Central Context

This repo keeps footy-data-kit-specific Codex guidance in tracked steering files and uses local AI Central symlinks for shared skills and reusable steering.

Tracked files:

- `AGENTS.md`
- `.codex/steering/README.md`
- `.codex/steering/repository-steering.md`
- `.codex/steering/data-contracts-steering.md`
- `.codex/steering/pipeline-testing-steering.md`
- `.codex/steering/javascript-steering.md`

Ignored local links:

- `.codex/skills/`
- `.codex/steering/frontend-design-steering.md`
- `.codex/steering/javascript-esm-steering.md`
- `.codex/steering/testing-quality-gates-steering.md`

Refresh local AI Central links with:

```bash
pnpm codex:links
```

By default the script looks for AI Central at `../ai-central/templates`. Set `AI_CENTRAL_HOME` if your checkout lives elsewhere.
