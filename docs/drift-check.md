# Wikipedia drift check

[Wikipedia Drift Check](../.github/workflows/wiki-drift-check.yml) runs Wednesday and
Saturday at 04:23 UTC and on manual dispatch. It never runs on pushes or pull requests.
Once the workflow is on the default branch, choose **Actions → Wikipedia Drift Check →
Run workflow**, select main and run once. A shared concurrency group serializes runs.

The scheduled integration check exercises parser expectations on selected fields.
A passing test can miss an edited goals total, deduction or resignation.
This job runs `pnpm release:dry-run-data` in a fresh temporary directory, using
the release overview, lower-tier, combine, club seed, minification and verification
commands. It compares the actual outputs against the checkout. It cannot publish or
update data.

Budget tens of minutes on one Ubuntu runner per run (90-minute timeout), with
sequential Wikipedia requests covering 138 seasons and 122 lower-tier source pages.
The builders retain their one-second page delay. For this run the shared client
uses the release builder's direct article HTML route with the project's generic
repository User-Agent and reads revision IDs from HTML. This pins the rendering
used for the committed exports. The library API can render deduction notes
differently and hides rate-limit headers. HTTP 429 waits for the greater of Retry-After (seconds
or HTTP date) and 1, 2 or 4 seconds, plus up to 999 ms jitter. After three retries
or a requested wait above five minutes, the run stops fetching without retrying early. Let a rate limit clear before retrying.

## Reading a failure

Check the rebuild step first. Verification failures fail the job even if comparison
finds no changes. Download the **wiki-drift** artifact and open `wiki-drift.json`.
The job summary previews five groups and five source links. A missing file or
fetch failure calls for investigating the rebuild before accepting any changes.
A failed setup, invalid JSON or timeout can prevent report creation.

### Report states

- `clean` means all outputs match and no correction fired. This includes Wikipedia restoring the expected figures.
- `known_disputed` means all outputs match after WIKI-SRC-0003 restored Wolves goals for from 50 to 51 and Everton goals against from 46 to 47. Exit 0. Deduplicate repeats by `guard.fingerprint` (`WIKI-SRC-0003:1888:50-46:51-47`), independent of revision changes.
- `drift` takes precedence for any output difference, missing output or rejected guard input. Even when regeneration aborts before writing exports, unexpected totals, ratios or duplicate/missing teams fail the check. A rejected guard includes 1888 in `seasons`, has null `restored` and fingerprints the rejected rows with SHA-256.

The nullable `guard` records the issue ID, article slug, revision ID when available, fingerprint and `raw` and `restored` goal fields. Raw values are parsed numbers before correction. The builder does not expose pre-normalization cell hashes or the revision of a transcluded table. The revision belongs to the fetched season page. Use a fresh log path for each rebuild because the guard saves a companion `.guard` file.

### JSON contract

The [draft-07 report schema](../scripts/wiki-drift.schema.json) defines version 1.

- `version` is the integer 1. `drift` is true exactly for status `drift`.
  `missing` lists unavailable rebuilt files. The comparator exits 2 for missing files,
  otherwise 1 for drift and 0 for a complete match.
- `seasons` lists unique changed start years as sorted strings. `groups` follows
  combined, combined minified, overview, overview minified and club seed order,
  then season order within each file. A null season denotes file-level or club changes.
  A season can appear in four groups. Do not sum group counts to count seasons.
- Each group gives `file`, `season`, total `count` and the first ten `changes`
  in depth-first, lexicographic key order. Each change has a JSON Pointer `path`,
  committed `before` and rebuilt `after`. An absent side means addition or deletion.
  Null is a value. Added, removed or replaced containers count once and use
  `[object]` or `[array]` markers. Array order matters. Whitespace and object key order do not.
- `revisions` maps fetched article slugs for a changed year or a guard event to permanent
  links when available. These identify pages read during the rebuild. Follow their
  history and check transcluded tables to locate the responsible edit.
- Season exports ignore only top-level metadata fields `generatedAt`, `gitSha`
  and `sourceFiles` (temporary paths). The seed comparison ignores top-level
  `metadata` (seed versus asset build provenance) and each club's `assets`
  as in [#175](https://github.com/dills122/footy-data-kit/pull/175).
  Histories, notes, statuses and per-tier source metadata remain in scope.

## Resolving drift

Reproduce from a clean checkout with a fresh temporary directory.

```sh
work=$(mktemp -d)
export WIKI_DRIFT_REVISIONS="$work/revisions.jsonl"
pnpm release:dry-run-data --output "$work/rebuilt"
node scripts/wiki-drift.ts "$work/rebuilt" "$work/wiki-drift.json"
```

Inspect the changed rows against revision history and independent evidence.
For a valid upstream change, open a data refresh PR with regenerated exports,
preserve reviewed club enrichment and run the release checks. For an upstream
error, follow [Wikipedia source issues](wikipedia-source-issues.md), document
the evidence and add a narrowly guarded parser correction with regression tests.
WIKI-SRC-0003 already runs during generation. No report suppression is needed.
