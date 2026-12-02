import { jest } from '@jest/globals';
import { mkdtempSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import {
  runCli as seed,
  buildClubMetadataReviewReport,
} from '../data/generate-club-metadata-seed.js';
import { runCli as enrich } from '../data/generate-club-assets.js';

let dir;
const file = (name) => join(dir, name + '.json');
const read = (name) => JSON.parse(readFileSync(file(name), 'utf8'));
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'sidecar-commands-'));
  jest.spyOn(console, 'log').mockImplementation(() => {});
});
afterEach(() => {
  jest.restoreAllMocks();
  rmSync(dir, { recursive: true, force: true });
});

test('seed command writes observed clubs and a separate review report', () => {
  writeFileSync(
    file('input'),
    JSON.stringify({ seasons: { 1900: { tier1: { table: [{ team: 'Alder Town', pos: 1 }] } } } })
  );
  const result = seed([
    'node',
    'seed',
    file('input'),
    '--output',
    file('clubs'),
    '--review-output',
    file('review'),
    '--compact',
  ]);
  expect(result.clubCount).toBe(1);
  expect(Object.values(read('clubs').clubs)[0]).toMatchObject({
    canonicalName: 'Alder Town',
    derived: { seasonsSeen: [1900] },
  });
  expect(read('review')).toMatchObject({
    clubCount: 1,
    issueCount: result.reviewReport.issueCount,
  });
});

test('review identifies missing membership evidence and below-coverage classifications separately', () => {
  const { issues } = buildClubMetadataReviewReport({
    clubs: { alder: { canonicalName: 'Alder Town', status: { reason: 'below-tracked-coverage' } } },
  });
  expect(issues).toContainEqual(
    expect.objectContaining({
      clubKey: 'alder',
      type: 'missing-minimum-fields',
      missingFields: expect.arrayContaining([
        'history.trackedMembership',
        'derived.aliases',
        'derived.seasonsSeen',
        'derived.tiersSeen',
      ]),
    })
  );
  expect(issues).toContainEqual(
    expect.objectContaining({ clubKey: 'alder', type: 'below-tracked-coverage-review' })
  );
});

test('asset command limits repeated selections, retains other clubs and reports only processed clubs', async () => {
  const clubs = Object.fromEntries(
    ['alder', 'birch', 'elm'].map((name) => [name, { clubId: name, canonicalName: name }])
  );
  writeFileSync(file('input'), JSON.stringify({ clubs }));
  writeFileSync(
    file('cache'),
    JSON.stringify({
      clubs: { alder: { crest: { candidates: [] } }, birch: { crest: { candidates: [] } } },
    })
  );
  await enrich([
    'node',
    'assets',
    file('input'),
    '--output',
    file('clubs'),
    '--review-output',
    file('review'),
    '--cache',
    file('cache'),
    '--club-key',
    'alder',
    '--club-key',
    'birch',
    '--club-limit',
    '2',
    '--limit',
    '1',
    '--request-delay-ms',
    '1',
    '--compact',
  ]);
  const output = read('clubs').clubs;
  expect(output.alder.assets.crest.status).toBe('needs-more-research');
  expect(output.birch.assets.crest.status).toBe('needs-more-research');
  expect(output.elm.assets).toBeUndefined();
  expect(read('review')).toMatchObject({ clubCount: 2, issueCount: 2 });
});
