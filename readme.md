# English Football Statistics Data & Scripts

[![CI](https://github.com/dills122/footy-data-kit/actions/workflows/ci-workflow.yml/badge.svg)](https://github.com/dills122/footy-data-kit/actions/workflows/ci-workflow.yml)
[![Wikipedia Integration Check](https://github.com/dills122/footy-data-kit/actions/workflows/wiki-integration.yml/badge.svg)](https://github.com/dills122/footy-data-kit/actions/workflows/wiki-integration.yml)

This repo scrapes, normalises, and validates historic English league tables from Wikipedia so the resulting JSON can be embedded in other projects or visualisations.

## Use the data

Download the [latest release](https://github.com/dills122/footy-data-kit/releases/latest) or build the files locally. Start with `data-output/all-seasons.json` for league tables. Use `data/club-metadata.json` to follow clubs through name changes, mergers and other changes in identity.

The [data reference](docs/data-reference.md) explains the season and club fields, [JSON schemas](schemas), provenance and release diffs.

## Supported Scope

- `wikipedia/` is the actively supported ingestion path.
- `rsssf/`, `scripts/csv-data/`, and older reference exports should be treated as legacy tooling unless you are intentionally doing archive work. See [RSSSF legacy tooling](docs/rsssf-legacy.md).
- The overview scraper (`node wikipedia/cli/index.js overview`) is now the primary maintained Wikipedia dataset flow across the full historical range.
- The promotion/relegation scraper (`node wikipedia/cli/index.js build`) remains available as a legacy/historical fallback for classic Football League season pages.

## Requirements

- Node.js `^20.19.0 || ^22.13.0 || >=24.0.0` (Node 22 LTS recommended)
- `pnpm >= 8` (declared via `packageManager`)
- macOS/Linux shell or Windows WSL for the scraping scripts

Install dependencies once:

```bash
pnpm i
```

## Quick Start

1. **Generate Wikipedia data**
   ```bash
   # Primary maintained flow: overview parser across the full supported range
   pnpm -s wiki:build:overview
   ```
2. **Merge and normalise**
   ```bash
   pnpm -s wiki:build:combined
   pnpm -s wiki:club-seed
   pnpm -s wiki:club-assets
   ```
3. **Validate and test**
   ```bash
   pnpm -s verify:data
   pnpm test:integration
   ```
4. **Minify for distribution (optional)**
   ```bash
   pnpm -s wiki:minify:combined
   pnpm -s wiki:minify:overview
   ```

All commands are resumable. If you stop a scraper with `Ctrl+C`, progress written to `data-output` stays intact.

## Working with the pipeline

- [Pipeline guide](docs/pipeline-guide.md) covers the CLI, legacy fixtures, project layout and local tooling.
- [Utility examples](docs/data-reference.md#utility-examples) show how to verify schema changes, compare releases and minify output.
- [Tests](docs/pipeline-guide.md#testing) include `pnpm test` for the Jest suite and `pnpm integration:coverage` for an offline estimate of fixture coverage.

## Additional Notes

- Keep output directories around; the CLIs skip existing seasons unless `--force-update` is provided, which significantly cuts rerun time.
