# Next Work

The published baseline is [v1.1.0](./release-notes/v1.1.0.md). The [v1.2.0 candidate](./release-notes/v1.2.0.md) includes changes through PR #104. The [roadmap](./roadmap.md#v12-definition-of-done) records the status of the milestone.

## Active Focus

1. Review the v1.2.0 pre-release checks and data diff before the maintainer merges the PR.
2. Increase branch coverage in the release diff and schema verifier. The overview parser, release diff and notes, persistence and config, football-data and club continuity verifiers, and club metadata and asset generators now use strict TypeScript. Continue with the remaining JavaScript parser and builder boundaries.
3. Complete live comparisons for the later tier 5 and level 6 seasons where rate limits interrupted the audit. The historical promotion denials, demotion, points and reprieve questions have been resolved. [Audit evidence](./wikipedia-source-issues.md#audit-notes)
4. Review the release diff after the final rebuild. The latest metadata refresh generated zero lifecycle findings across 375 clubs.

## Coverage Baseline

Measured on November 30, 2026 on the release candidate based on main through PR #104.

- `pnpm test:coverage --runInBand` passed 332 tests in 46 suites. Jest reported **87.11% statements, 75.20% branches, 92.71% functions and 90.17% lines**. Statement coverage is 7.89 percentage points below the 95% target.
- `pnpm integration:coverage` counted **77 of 138 unique starting seasons (55.8%)**, with 49 page fixtures, 33 saved overview fixtures and 11 lower-tier fixtures covering 43 tables. The inventory also tracks 10 club fixtures.
- The complete integration run, including live Wikipedia, passed 274 tests in nine suites. The saved-fixture run passed 206 tests in eight suites. The fixture inventory counts seasons represented by its inputs, including live-page fixtures.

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
