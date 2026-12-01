import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { analyzeDataset } from '../data/verify-football-data.js';
import { analyzeClubContinuity } from '../data/verify-club-continuity.js';
import { buildClubMetadataSeed } from '../data/generate-club-metadata-seed.js';

test.each([
  'generate-club-assets',
  'generate-club-metadata-seed',
  'verify-football-data',
  'verify-club-continuity',
])('%s retains its public CLI entry point', (name) => {
  const entry = fileURLToPath(new URL(`../data/${name}.js`, import.meta.url));
  const result = spawnSync(process.execPath, [entry, '--help'], { encoding: 'utf8' });

  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/^Usage:/);
  expect(result.stdout).toContain('--help');
});

test('empty season exports preserve the seed and verifier results', () => {
  const dataset = { seasons: {} };
  expect(buildClubMetadataSeed(dataset)).toEqual({});
  expect(analyzeClubContinuity(dataset, { clubs: {} })).toEqual([]);
  expect(analyzeDataset(dataset)).toEqual([
    {
      season: 'dataset',
      type: 'missing-dataset-metadata',
      message: 'FootballData export is missing the top-level metadata object',
    },
  ]);
});
