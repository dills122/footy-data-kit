# Next Work

The published baseline is [v1.2.0](./release-notes/v1.2.0.md). The [next release plan](./next-release-plan.md) sets out proposed v1.3 and v2.0 scope, owners and decisions.

## Active Focus

1. Land the upcoming Aldershot Town reprieve fix and check the Gateshead and Aldershot rows against their next-season divisions. Capture the other reprieve cases identified in the [source audit handoff](./wikipedia-source-issues.md#v13-audit-handoffs).
2. Review the candidate rebuild against the shipped v1.2.0 assets. Explain changed rows, verify the schemas and refresh the measurements below last. Confirm the release credential before the pre-release merge.
3. Continue saved-fixture work in the early First and Second Division seasons. The new regional and national Third Division fixtures check champions against next-season membership, and the wartime fixtures check suspension and the absence of official tables. [Fixture expansion](https://github.com/dills122/footy-data-kit/pull/109)
4. Use the typed classic division parser as the starting point for further behavior-preserving conversions. For v2, decide how cited history should interact with observed table events. [Release plan](./next-release-plan.md)

## Coverage Baseline

> **Provisional v1.3 batch measurements — release prep refreshes this block last.**
>
> - Maintained-code statement coverage met the 95% target. The PR run measured 95.01% statements, 82.87% branches, 98.23% functions and 97.14% lines. [Unit coverage](https://github.com/dills122/footy-data-kit/pull/114)
> - Integration fixtures represented 119/138 unique starting seasons (86.2%). The remaining gaps were 1893–1897, 1899–1904 and 1906–1913 inclusive. Every roadmap structural category had fixture representation. [Season inventory](https://github.com/dills122/footy-data-kit/pull/109)
> - On the release candidate, rerun `pnpm test:coverage --runInBand` and `pnpm integration:coverage`. Replace the PR measurements here and check the season total against the rebuilt export.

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
