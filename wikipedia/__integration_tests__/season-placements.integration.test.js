import { readFileSync } from 'node:fs';
import { resolveWikipediaDatasetPath } from '../config.js';
import { seasonPlacements } from './season-placements.config.js';
import { parseRequestedSources } from './source-selection.js';

const sources = parseRequestedSources(process.env.WIKI_TEST_SOURCE);
const describeOverview = !sources || sources.has('overview') ? describe : describe.skip;

function clubPlacements(season, club) {
  const placements = [];
  for (const [tier, league] of Object.entries(season)) {
    if (!league.table) continue;
    for (const division of league.divisions ?? [league]) {
      const key = division.metadata?.divisionKey;
      for (const row of division.table) {
        if (row.team === club) placements.push(key ? tier + '/' + key : tier);
      }
    }
  }
  return placements;
}

describeOverview('Saved season-to-season club placements', () => {
  let seasons;
  beforeAll(() => {
    seasons = JSON.parse(readFileSync(resolveWikipediaDatasetPath('overview'), 'utf8')).seasons;
  });

  for (const { season, tests } of seasonPlacements) {
    describe(String(season), () => {
      test.each(tests.tableEntries)('$data.team', ({ tier, division, data, to, nextName }) => {
        const league = seasons[season][tier];
        const source = division
          ? league.divisions.find((entry) => entry.metadata.divisionKey === division)
          : league;
        expect(source.table[data.pos - 1]).toMatchObject(data);
        const nextSeason = seasons[season + 1];
        expect(clubPlacements(nextSeason, nextName)).toEqual(to ? [to] : []);
        if (nextName !== data.team) expect(clubPlacements(nextSeason, data.team)).toEqual([]);
      });
    });
  }
});
