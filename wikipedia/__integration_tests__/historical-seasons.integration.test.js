import { readFile } from 'node:fs/promises';
import { resolveWikipediaDatasetPath } from '../config.js';
import { historicalSeasonFixtures } from './historical-seasons.config.js';
import { parseRequestedSources } from './source-selection.js';

const sources = parseRequestedSources(process.env.WIKI_TEST_SOURCE);
const describeOverview = !sources || sources.has('overview') ? describe : describe.skip;

describeOverview('Saved historical league seasons', () => {
  let seasons;

  beforeAll(async () => {
    seasons = JSON.parse(await readFile(resolveWikipediaDatasetPath('overview'), 'utf8')).seasons;
  });

  test.each(historicalSeasonFixtures)('$season $coverage', ({ season, tests }) => {
    const record = seasons[season];
    expect(record.seasonInfo.season).toBe(season);
    if (tests.seasonInfo) {
      expect(record.seasonInfo).toMatchObject(tests.seasonInfo);
      expect(Object.keys(record)).toEqual(['seasonInfo']);
      return;
    }
    for (const { tier, divisionKey, size, data } of tests.tableEntries) {
      const league = divisionKey
        ? record[tier].divisions.find(({ metadata }) => metadata.divisionKey === divisionKey)
        : record[tier];
      expect(league.table).toHaveLength(size);
      expect(league.table[0]).toMatchObject(data);
      expect(league.promoted).toContain(data.team);
      const destination = tier === 'tier3' ? 'tier2' : 'tier3';
      expect(seasons[season + 1][destination].table).toContainEqual(
        expect.objectContaining({ team: data.team })
      );
    }
  });
});
