import { jest } from '@jest/globals';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { analyzeDataset, runCli } from '../data/verify-football-data.js';

test('locates contradictory match and goal totals in the affected season and tier', () => {
  const issues = analyzeDataset({
    seasons: {
      1900: {
        tier1: {
          season: 1901,
          table: [
            {
              team: 'Alder',
              played: 3,
              won: 1,
              drawn: 1,
              lost: 0,
              goalsFor: 4,
              goalsAgainst: 3,
              goalDifference: 2,
            },
          ],
        },
      },
    },
  });
  for (const type of ['match-count-mismatch', 'goal-diff-mismatch'])
    expect(issues).toContainEqual(
      expect.objectContaining({
        type,
        season: '1900',
        tier: 'tier1',
        message: expect.stringContaining('Alder'),
      })
    );
  expect(issues).toContainEqual(
    expect.objectContaining({ type: 'season-mismatch', tier: 'tier1' })
  );
});

test('distinguishes an absent feeder table from incomplete parallel league metadata', () => {
  const issues = analyzeDataset(
    {
      metadata: {},
      seasons: {
        2020: { tier6: { metadata: { tierKey: 'tier5', leagueLevel: 5 } } },
        2021: { tier5: { table: [] } },
      },
    },
    { enforceLowerTierCoverage: true }
  );
  for (const [season, tier, types] of [
    ['2020', 'tier5', ['missing-lower-tier-coverage']],
    [
      '2020',
      'tier6',
      [
        'lower-tier-metadata-mismatch',
        'lower-tier-level-mismatch',
        'lower-tier-structure-mismatch',
        'lower-tier-parallel-group-mismatch',
        'missing-lower-tier-divisions',
      ],
    ],
    ['2021', 'tier5', ['lower-tier-row-count-mismatch', 'missing-lower-tier-metadata']],
    ['2021', 'tier6', ['missing-lower-tier-coverage']],
  ])
    for (const type of types)
      expect(issues).toContainEqual(expect.objectContaining({ season, tier, type }));
});

test('explicit invalid exports are reported and fail-on-issues signals failure', () => {
  const dir = mkdtempSync(join(tmpdir(), 'verify-diagnostics-'));
  const invalid = join(dir, 'sidecar.json'),
    missing = join(dir, 'absent.json');
  const previous = process.exitCode;
  try {
    writeFileSync(invalid, JSON.stringify({ clubs: {} }));
    const log = jest.spyOn(console, 'log').mockImplementation(() => {});
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    runCli(['node', 'verify', '--fail-on-issues', missing, invalid]);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining(missing));
    expect(log).toHaveBeenCalledWith(
      expect.stringContaining('[invalid-football-data-export] dataset')
    );
    expect(process.exitCode).toBe(1);
  } finally {
    process.exitCode = previous;
    jest.restoreAllMocks();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('wartime placeholders reject official standings and require the explicit table policy', () => {
  const issues = analyzeDataset(
    {
      seasons: {
        1939: {
          seasonInfo: { competitionStatus: 'abandoned-season', table: [] },
          tier1: { table: [{ team: 'Alder' }] },
        },
      },
    },
    { enforceLowerTierCoverage: true }
  );
  const placeholderIssues = issues.filter((issue) => issue.season === '1939');
  expect(placeholderIssues.map((issue) => issue.type).sort()).toEqual([
    'incomplete-placeholder-season-info',
    'unexpected-placeholder-tier-data',
  ]);
  expect(placeholderIssues).toContainEqual(
    expect.objectContaining({ message: expect.stringContaining('officialLeagueTables') })
  );
});

test('reports legacy array standings, incomplete division provenance and omitted relegations', () => {
  const row = { team: 'Elm', pos: 1, wasRelegated: true };
  const issues = analyzeDataset({
    seasons: {
      1900: {
        tier1: [row],
        tier2: { table: [row], relegated: [], metadata: {}, divisions: [{ table: [row] }] },
      },
    },
  });
  for (const [type, tier] of [
    ['invalid-tier-shape', 'tier1'],
    ['missing-tier-metadata', 'tier2:division-1'],
    ['relegated-mismatch', 'tier2'],
  ])
    expect(issues).toContainEqual(expect.objectContaining({ type, tier }));
});
