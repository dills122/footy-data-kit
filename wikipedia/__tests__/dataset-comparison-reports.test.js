import { jest } from '@jest/globals';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { runCli } from '../data/compare-football-data.js';

let dir, log;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'diff-report-'));
  log = jest.spyOn(console, 'log').mockImplementation(() => {});
});
afterEach(() => {
  jest.restoreAllMocks();
  rmSync(dir, { recursive: true, force: true });
});

function compare(...flags) {
  const datasets = [
    { year: '1901', upper: 'tier2', promoted: 'Old', relegated: 'New', pos: 2, points: 10 },
    { year: '1902', upper: 'tier3', promoted: 'New', relegated: 'Old', pos: 1, points: 12 },
  ];
  const files = datasets.map(({ year, upper, promoted, relegated, pos, points }) => {
    const file = join(dir, year + '.json');
    const movements = { promoted: [promoted], relegated: [relegated] };
    writeFileSync(
      file,
      JSON.stringify({
        seasons: {
          [year]: {},
          1900: {
            seasonInfo: { ...movements, sourceUrl: 'https://example.org/' + year },
            [upper]: { table: [] },
            tier1: {
              ...movements,
              metadata: { seasonSlug: year },
              table: [
                { team: 'Town', pos, points },
                { team: promoted, pos: 3 },
              ],
            },
          },
        },
      })
    );
    return file;
  });
  return runCli(['node', 'compare', ...files, ...flags]);
}

test('text report identifies changed clubs, movements and metadata at each level', () => {
  compare();
  const output = log.mock.calls.flat().join('\n');
  for (const detail of [
    'Added seasons: 1902',
    'Removed seasons: 1901',
    'Added tiers: tier3',
    'Removed tiers: tier2',
    'Season info promoted: +New | -Old',
    'Season info relegated: +Old | -New',
    'Season info metadata fields changed: sourceUrl',
    'tier1: rows 2 -> 2',
    'Added teams: New',
    'Removed teams: Old',
    'Town 2->1',
    'Town [pos, points]',
    'Promoted: +New | -Old',
    'Relegated: +Old | -New',
    'Metadata fields changed: seasonSlug',
  ])
    expect(output).toContain(detail);
});

test('JSON output exposes structured row changes', () => {
  const diff = compare('--json');
  expect(JSON.parse(log.mock.calls[0][0])).toEqual(diff);
  expect(diff.changedSeasons[0].changedTiers[0].positionChanges).toEqual([
    { team: 'Town', before: 2, after: 1 },
  ]);
});

test('markdown summarizes movement corrections separately from changed tiers', () => {
  compare('--markdown');
  expect(log.mock.calls[0][0]).toContain(
    'added tiers: tier3 | removed tiers: tier2 | changed tiers: 1 | season info: promoted list, relegated list, season metadata'
  );
});
