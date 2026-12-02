import { readFile } from 'node:fs/promises';
import { resolveWikipediaDatasetPath } from '../config.js';
import { parseRequestedSources } from './source-selection.js';

const sources = parseRequestedSources(process.env.WIKI_TEST_SOURCE);
const overview = !sources || sources.has('overview') ? describe : describe.skip;

// Departures independently pinned by the early promotion checkpoint suite.
const departures = [
  [1893, 'Darwen'],
  [1893, 'Newton Heath'],
  [1894, 'Liverpool'],
  [1895, 'Small Heath'],
  [1896, 'Burnley'],
];

overview('Saved Football League test-match outcomes', () => {
  let seasons;
  beforeAll(async () => {
    seasons = JSON.parse(await readFile(resolveWikipediaDatasetPath('overview'), 'utf8')).seasons;
  });

  test.each(departures)(
    '%i test-match participant %s entered the Second Division',
    (year, team) => {
      expect(seasons[year].tier1.table).toContainEqual(
        expect.objectContaining({ team, notes: 'Qualification for test matches' })
      );
      expect(seasons[year + 1].tier2.table).toContainEqual(expect.objectContaining({ team }));
    }
  );

  test.failing.each(departures)('%i overview lists %s as relegated', (year, team) => {
    expect(seasons[year].tier1.relegated).toContain(team);
  });

  test.failing.each(departures)('%i overview marks %s as relegated', (year, team) => {
    expect(seasons[year].tier1.table).toContainEqual(
      expect.objectContaining({ team, wasRelegated: true })
    );
  });

  test('1897 test-match participants Stoke and Blackburn stayed up as the league expanded', () => {
    expect(seasons[1897].tier1.relegated).toEqual([]);
    expect(seasons[1898].tier1.table).toHaveLength(18);
    for (const team of ['Stoke', 'Blackburn Rovers']) {
      expect(seasons[1897].tier1.table).toContainEqual(
        expect.objectContaining({
          team,
          notes: 'Qualification for test matches',
          wasRelegated: false,
        })
      );
      expect(seasons[1898].tier1.table).toContainEqual(expect.objectContaining({ team }));
    }
  });
});
