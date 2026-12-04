import { readFile } from 'node:fs/promises';
import {
  buildSeasonOverviewSeasonRecord,
  parseOverviewLeagueTables,
} from '../builders/parse-ext-season-overview-pages.js';
import { resolveWikipediaDatasetPath } from '../config.js';
import { parseRequestedSources } from './source-selection.js';

const sources = parseRequestedSources(process.env.WIKI_TEST_SOURCE);
const overview = !sources || sources.has('overview') ? describe : describe.skip;

// Departures independently pinned by the early promotion checkpoint suite.
const departures = [
  [1892, 'Notts County'],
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

  test('the First Division legend distinguishes relegation from winning a test match', () => {
    const tables = parseOverviewLeagueTables(`
      <h2>Football League</h2><h3>First Division</h3>
      <table class="wikitable">
        <tr><th>Pos</th><th>Team</th><th>Pts</th><th>Relegation</th></tr>
        <tr><td>14</td><th scope="row"><a>Preston North End</a> (O)</th><td>24</td>
          <td rowspan="2">Qualification for test matches</td></tr>
        <tr><td>15</td><th scope="row"><a>Darwen</a> (R)</th><td>19</td></tr>
      </table>
      <div class="sports-table-notes">(O) Play-off winners; (R) Relegated</div>
    `);
    const record = buildSeasonOverviewSeasonRecord({
      seasonKey: '1893',
      seasonYear: 1893,
      seasonSlug: '1893–94_in_English_football',
      tables,
    });
    expect(record.tier1.relegated).toEqual(['Darwen']);
    expect(record.tier1.table).toEqual([
      expect.objectContaining({
        team: 'Preston North End',
        wasPromoted: false,
        wasRelegated: false,
      }),
      expect.objectContaining({ team: 'Darwen', wasRelegated: true }),
    ]);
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

  test.each(departures)('%i overview lists %s as relegated', (year, team) => {
    expect(seasons[year].tier1.relegated).toContain(team);
    expect(seasons[year].seasonInfo.relegated).toContain(team);
  });

  test.each(departures)('%i overview marks %s as relegated', (year, team) => {
    expect(seasons[year].tier1.table).toContainEqual(
      expect.objectContaining({
        team,
        wasRelegated: true,
        wasReprieved: false,
        outcomeStatus: null,
      })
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
