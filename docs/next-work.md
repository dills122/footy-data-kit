# Next Work

Use [roadmap.md](./roadmap.md) as the current release plan and source of truth.
[`v1.1.0`](./release-notes/v1.1.0.md) has shipped; active work targets V1.2
vetting and TypeScript progress.

## Active Focus

1. Triage the saved-output discrepancies from the completed 1979–2025 tier 5
   and level 6 audit passes. Check denied promotions, reprieves, demotion lists
   and Croydon's points against the [audit evidence](./wikipedia-source-issues.md#audit-notes).
   Retire each pinned discrepancy once the corrected output agrees with the fixture.
2. Continue TypeScript migration in shared config (`wikipedia/config.js`),
   data verification (`wikipedia/data/verify-football-data.js`), and the
   remaining JavaScript parsers and builders. Release diff generation,
   release-note generation and validation, and the overview parser are typed.
3. Close the gap to the 95% maintained-code coverage target. Start with
   schema-verifier failure paths and release diff branches. Club continuity
   and season-rule coverage have already risen substantially.
4. After the next data refresh, inspect `data/club-metadata-review.json` and
   curate lifecycle or status rules for any new lower-tier findings.

## Coverage Baseline

On November 30, 2026, `pnpm test:coverage --runInBand` passed 287 tests in
30 suites. Jest reported **73.52% statements, 67.97% branches, 78.93% functions
and 75.56% lines**. Statement coverage is 21.48 percentage points below 95%.

| Maintained module                               | Statements | Branches |
| ----------------------------------------------- | ---------: | -------: |
| `wikipedia/data/verify-json-schemas.ts`         |     38.33% |   12.90% |
| `wikipedia/data/compare-football-data.ts`       |     66.50% |   56.61% |
| `wikipedia/data/build-release-notes.ts`         |     81.60% |   65.75% |
| `scripts/validate-release-notes.ts`             |     76.53% |   67.07% |
| `wikipedia/parser-core/wiki-overview-parser.ts` |     92.22% |   81.68% |
| `wikipedia/data/verify-club-continuity.js`      |     99.60% |   94.57% |
| `wikipedia/data/season-rules.ts`                |     95.58% |   93.59% |

[Jest's collection rules](../jest.config.js) include JavaScript and TypeScript
under `wikipedia/` and `scripts/`, including CLI wrappers and untested scripts.
They exclude unit and integration test trees and the two type-only output and
Wikipedia model files. Legacy RSSSF code, generated datasets, the Jest transformer
and the local development setup script are outside the collection scope.

`pnpm integration:coverage` reports 59 of 138 unique seasons (42.8%).
Its inventory includes 49 page fixtures, 11 saved overview fixtures and
11 lower-tier fixtures covering 43 tables. It also tracks 10 club metadata
fixtures. The season count reflects the fixture inventory read by the report.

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
