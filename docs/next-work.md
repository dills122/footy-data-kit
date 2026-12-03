# Next Work

The published baseline is [v1.2.0](./release-notes/v1.2.0.md). The [next release plan](./next-release-plan.md) sets out proposed v1.3 and v2.0 scope, owners and decisions.

## Active Focus

1. Capture the remaining reprieve cases in the [source audit handoff](./wikipedia-source-issues.md#v13-audit-handoffs). The candidate includes Aldershot Town’s 2018–19 reprieve.
2. Confirm the release credential’s expiry and repository permissions before merging the pre-release PR.
3. Correct the five pre-WWI test-match relegations in the next release. The [v1.3.0 notes](./release-notes/v1.3.0.md#known-limitations) identify the affected clubs and seasons.
4. Use the typed classic division parser as the starting point for further behavior-preserving conversions. For v2, decide how cited history should interact with observed table events. [Release plan](./next-release-plan.md)

## Coverage Baseline

The v1.3.0 candidate measured 93.74% statements (5,099/5,439), 81.95% branches, 97.56% functions and 95.82% lines with `pnpm test:coverage --runInBand`. Statements are 1.26 percentage points below the 95% target.

[PR #114](https://github.com/dills122/footy-data-kit/pull/114) measured 5,094/5,361 statements (95.01%) with the same Jest rules. Of the 78 additional statements, 65 belong to `archive-release.js` and nine to `draft-release-notes.js`. Their CLI tests run separately with Node’s test runner, so Jest reports zero hits in both files. JSON Hero added three statements and the classic parser migration added one net statement. Across all files, Jest covered five more statements.

Jest runs the Wikipedia unit suite and collects JavaScript and TypeScript under `wikipedia/` and `scripts/`, including CLI wrappers. It excludes `__tests__/`, `__integration_tests__/`, the type-only `wikipedia/models/output-file.ts` and `wikipedia/models/wikipedia.ts`, and the archived scripts listed below. Legacy `rsssf/`, generated data and `.mjs`/`.cjs` tooling fall outside the collection patterns.

`pnpm integration:coverage` counted fixtures for 138/138 unique starting seasons (100%), spanning 1888–89 through 2025–26 and every roadmap structural category.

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
