import { diffFootballData, renderMarkdownSummary } from '../data/compare-football-data.js';
import { renderReleaseNotes } from '../data/build-release-notes.js';
import {
  validateReleaseManifest,
  validateReleaseNoteMarkdown,
} from '../../scripts/validate-release-notes.js';

test('release diff and Markdown preserve division changes and season order', () => {
  const before = {
    seasons: { 1900: { tier1: { divisions: [{ table: [{ team: 'A', pos: 2 }] }] } } },
  };
  const after = {
    seasons: { 1902: {}, 1900: { tier1: { table: [{ team: 'A', pos: 1 }] } }, 1901: {} },
  };
  const diff = diffFootballData(before, after);
  expect(diff).toMatchInlineSnapshot(`
    {
      "addedSeasons": [
        "1901",
        "1902",
      ],
      "changedSeasons": [
        {
          "addedTiers": [],
          "changedTiers": [
            {
              "addedTeams": [],
              "afterRowCount": 1,
              "beforeRowCount": 1,
              "metadataChangedFields": [],
              "positionChanges": [
                {
                  "after": 1,
                  "before": 2,
                  "team": "A",
                },
              ],
              "promotedChanges": {
                "added": [],
                "removed": [],
              },
              "relegatedChanges": {
                "added": [],
                "removed": [],
              },
              "removedTeams": [],
              "statChanges": [
                {
                  "fields": [
                    "pos",
                  ],
                  "team": "A",
                },
              ],
              "tierKey": "tier1",
            },
          ],
          "removedTiers": [],
          "season": "1900",
          "seasonInfoChanges": null,
        },
      ],
      "removedSeasons": [],
      "summary": {
        "addedSeasonCount": 2,
        "afterSeasonCount": 3,
        "beforeSeasonCount": 1,
        "changedSeasonCount": 1,
        "removedSeasonCount": 0,
      },
    }
  `);
  expect(renderMarkdownSummary(diff, before, after, { maxChangedSeasons: 0 }))
    .toMatchInlineSnapshot(`
    "# Release Diff Summary

    ## Metadata
    - Previous generator: unknown
    - Previous generatedAt: unknown
    - Previous gitSha: unknown
    - Current generator: unknown
    - Current generatedAt: unknown
    - Current gitSha: unknown

    ## Summary
    - Seasons before: 1
    - Seasons after: 3
    - Added seasons: 2
    - Removed seasons: 0
    - Changed seasons: 1
    - Added season keys: 1901, 1902

    ## Changed Seasons
    - ...and 1 more changed seasons
    "
  `);
  expect(
    renderReleaseNotes({
      tag: 'v1.2.3',
      diff,
      currentDataset: after,
      clubMetadata: {},
      manualMarkdown: '# Title\r\n\r\nCurated.',
    })
  ).toMatchInlineSnapshot(`
    "# footy-data-kit v1.2.3

    Curated.

    ## Data Changes

    Season comparison: 1 before, 3 after, 2 added, 0 removed, 1 changed.
    "
  `);
});

test('release validation preserves diagnostic ordering and duplicate heading handling', () => {
  const entry = { tag: 'v1.0.0', title: 'One', summary: 'First' };
  expect(validateReleaseManifest([entry, null, entry], { requiredTag: 'v1.1.0' })).toEqual([
    'Release manifest entry 2 must be an object.',
    'Release manifest entry 3 duplicates tag v1.0.0.',
    'Release manifest must include v1.1.0.',
  ]);
  expect(
    validateReleaseNoteMarkdown(
      '# Wrong\n## Summary\nText\n## Summary\n\n## Data  Changes\nNone.',
      { tag: entry.tag }
    )
  ).toEqual([
    'Release note heading must include v1.0.0.',
    'Release note section ## Summary must include real content.',
    'Release note section ## Data Changes must include real content.',
    'Release note must include ## Validation.',
    'Release note section ## Summary must not be empty.',
  ]);
});
