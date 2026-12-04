# Next Work

The published baseline is [v1.3.0](./release-notes/v1.3.0.md). The [release plan](./next-release-plan.md) covers the compatible v1.4 candidate and proposed v2.0 contracts.

## Active Focus

1. Capture the remaining reprieve cases in the [source audit handoff](./wikipedia-source-issues.md#v13-audit-handoffs). The candidate includes Aldershot Town’s 2018–19 reprieve.
2. Confirm the release credential’s expiry and repository permissions before merging the pre-release PR.
3. Completed in [v1.4.0](./release-notes/v1.4.0.md): the five pre-WWI test-match relegations now appear in the row flags and movement lists, resolving the v1.3 limitation.
4. Use the typed classic division parser as the starting point for further behavior-preserving conversions. For v2, decide how cited history should interact with observed table events. [Release plan](./next-release-plan.md)

## Coverage Baseline

The v1.4.0 candidate measured 95.21% statements (5,250/5,514), 83.42% branches, 98.94% functions and 97.28% lines with `pnpm test:coverage`, meeting the 95% statement target. Jest combines the Wikipedia unit suite with Istanbul counters from the native release CLI subprocess tests. It collects JavaScript and TypeScript under `wikipedia/` and `scripts/`, including CLI wrappers. It excludes test directories, the type-only `wikipedia/models/output-file.ts` and `wikipedia/models/wikipedia.ts`, and the five archived CSV scripts below. Other directories and extensions fall outside the collection patterns.

Separately, `pnpm integration:coverage` counts each starting season with fixture coverage once. It measured 138/138 (100%), from 1888–89 through 2025–26. Integration tests contribute no statement counters.

The five excluded files under `scripts/csv-data/` belong to the archived `england.csv` workflow. `generate-tier-files.js` splits the CSV by tier, `group-by-season-from-tier-files.js` partitions those files by season, `generate-club-name-ids.js` extracts archive club names, `tier1-league-tables-parser.js` reconstructs standings from grouped CSVs, and `tier1-promotion-relegation-stats.js` summarizes movement in those standings. Maintained Wikipedia data modules and their JavaScript entry points remain in the denominator.

## Reference Notes

The phase 0-3 plan and next-release data review are historical records of
`v1.1.0`, not instructions to prepare that release again.

- [club-metadata-layer-2.md](./club-metadata-layer-2.md)
- [v1-metadata-audit.md](./v1-metadata-audit.md)
- [tier3-tier4-parser-readiness-plan.md](./tier3-tier4-parser-readiness-plan.md)
- [lower-tier-coverage-analysis.md](./lower-tier-coverage-analysis.md)
- [pre-2004-tier6-source-spike.md](./pre-2004-tier6-source-spike.md)
- [wikipedia-source-issues.md](./wikipedia-source-issues.md)
- [parallel-season-levels-contract.md](./parallel-season-levels-contract.md)
- [historical-overview-parsing.md](./historical-overview-parsing.md)
- [refactor-overview.md](./refactor-overview.md)
- [cloudflare-r2-release-archive-plan.md](./cloudflare-r2-release-archive-plan.md)
- [jsonhero-release-links.md](./jsonhero-release-links.md)
- [post-v1-phase-0-3-plan.md](./post-v1-phase-0-3-plan.md)
- [next-release-data-review.md](./next-release-data-review.md)
