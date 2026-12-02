import { readFile } from 'node:fs/promises';
import { resolveWikipediaDatasetPath } from '../config.js';
import { preWarSeasonFixtures } from './pre-war-seasons.config.js';
import { parseRequestedSources } from './source-selection.js';

const sources = parseRequestedSources(process.env.WIKI_TEST_SOURCE);
const overview = !sources || sources.has('overview') ? describe : describe.skip;

overview('Saved pre-war First and Second Division standings', () => {
  let seasons;
  beforeAll(async () => {
    seasons = JSON.parse(await readFile(resolveWikipediaDatasetPath('overview'), 'utf8')).seasons;
  });

  test.each(preWarSeasonFixtures)(
    '$season division champions and two-point standings',
    ({ season, tests }) => {
      for (const { tier, size, data } of tests.tableEntries) {
        const division = seasons[season][tier];
        expect(division.table).toHaveLength(size);
        expect(division.table[0]).toMatchObject(data);
        for (const row of division.table) {
          expect(row.points).toBe(2 * row.won + row.drawn);
        }
        if (tier === 'tier2') {
          expect(division.promoted).toContain(data.team);
          expect(seasons[season + 1].tier1.table).toContainEqual(
            expect.objectContaining({ team: data.team })
          );
        }
      }
    }
  );

  test('1904 Second Division election retained Burton United and demoted Doncaster Rovers', () => {
    const division = seasons[1904].tier2;
    const next = seasons[1905].tier2.table.map(({ team }) => team);
    expect(division.table).toContainEqual(
      expect.objectContaining({ team: 'Burton United', wasReElected: true, wasRelegated: false })
    );
    expect(division.table).toContainEqual(
      expect.objectContaining({
        team: 'Doncaster Rovers',
        wasReElected: false,
        outcomeStatus: 'failed-re-election-and-demoted',
      })
    );
    expect(next).toContain('Burton United');
    expect(next).not.toContain('Doncaster Rovers');
  });
});
