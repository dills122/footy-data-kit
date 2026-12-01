import { readFile } from 'node:fs/promises';
import { resolveWikipediaDatasetPath } from '../config.js';
import { roadmapBoundaryFixtures } from './roadmap-boundaries.config.js';
import { parseRequestedSources } from './source-selection.js';

const sources = parseRequestedSources(process.env.WIKI_TEST_SOURCE);
const describeOverview = !sources || sources.has('overview') ? describe : describe.skip;

describeOverview('Saved tier 1–4 roadmap boundaries', () => {
  let seasons;

  beforeAll(async () => {
    seasons = JSON.parse(await readFile(resolveWikipediaDatasetPath('overview'), 'utf8')).seasons;
  });

  test.each(roadmapBoundaryFixtures)('$season $coverage', ({ season, tests }) => {
    const record = seasons[season];
    expect(record.seasonInfo.season).toBe(season);
    if (tests.seasonInfo) {
      expect(record.seasonInfo).toMatchObject(tests.seasonInfo);
      if (tests.seasonInfo.tableCount === 0) {
        for (const tier of ['tier1', 'tier2', 'tier3', 'tier4']) {
          expect(record).not.toHaveProperty(tier);
        }
      }
    }
    for (const [tier, size] of Object.entries(tests.tableSizes || {})) {
      expect(record[tier].table).toHaveLength(size);
    }
    for (const { tier, data } of tests.tableEntries || []) {
      expect(record[tier].table[data.pos - 1]).toMatchObject(data);
    }
    for (const { tier, data } of tests.tierMetadataEntries || []) {
      expect(record[tier].metadata).toMatchObject(data);
    }
  });
});
