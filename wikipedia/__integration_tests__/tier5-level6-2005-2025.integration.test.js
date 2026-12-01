import { readFileSync } from 'node:fs';
import { resolveWikipediaDatasetPath } from '../config.js';
import { canonicalizeTeamName } from '../data/data-quality-config.js';
import { parseRequestedSources } from './source-selection.js';
import { standings } from './tier5-level6-2005-2025.fixtures.js';

const sources = parseRequestedSources(process.env.WIKI_TEST_SOURCE);
const describeOverview = !sources || sources.has('overview') ? describe : describe.skip;

describeOverview('Saved tier-five and regional standings', () => {
  let seasons;
  beforeAll(() => {
    seasons = JSON.parse(readFileSync(resolveWikipediaDatasetPath('overview'), 'utf8')).seasons;
  });

  test.each(Object.entries(standings))('%s national and regional results', (year, fixture) => {
    const { tier5, tier6 } = seasons[year];
    const next = seasons[Number(year) + 1];
    expect(tier5.metadata).toMatchObject({
      tierKey: 'tier5',
      leagueLevel: 5,
      structure: 'single-league',
    });
    expect(tier6.table).toEqual([]);
    expect(tier6.metadata).toMatchObject({
      tierKey: 'tier6',
      leagueLevel: 6,
      structure: 'parallel-leagues',
      divisionCount: 2,
      parallelGroup: Number(year) < 2015 ? 'conference-north-south' : 'national-league-north-south',
    });
    expect(tier6.divisions.map((d) => d.metadata.divisionKey)).toEqual(['north', 'south']);
    for (const field of ['promoted', 'relegated']) {
      expect(tier6[field]).toEqual(tier6.divisions.flatMap((d) => d[field]));
    }
    const clubs = [];
    for (const division of [tier5, ...tier6.divisions]) {
      const key = division === tier5 ? 'national' : division.metadata.divisionKey;
      const [size, first, points, last, playoffWinner] = fixture[key];
      const { table } = division;
      expect(table).toHaveLength(size);
      expect(table[0]).toMatchObject({ team: first, points });
      expect(table.at(-1).team).toBe(last);
      const promoted = playoffWinner ? [first, playoffWinner] : [];
      expect(division.promoted).toEqual(promoted);
      expect(table.filter((r) => r.wasPromoted).map((r) => r.team)).toEqual(promoted);
      const intake = (division === tier5 ? next.tier4 : next.tier5).table.map((r) =>
        canonicalizeTeamName(r.team)
      );
      expect(intake).toEqual(expect.arrayContaining(promoted.map(canonicalizeTeamName)));
      for (const [i, row] of table.entries()) {
        clubs.push(row.team);
        expect(row).toMatchObject({
          pos: i + 1,
          played: row.won + row.drawn + row.lost,
          goalDifference: row.goalsFor - row.goalsAgainst,
        });
      }
    }
    expect(new Set(clubs).size).toBe(clubs.length);
  });

  test('2019–20 points per game places King’s Lynn above York despite fewer points', () => {
    const [north] = seasons[2019].tier6.divisions;
    expect(north.table.slice(0, 2)).toMatchObject([
      { team: "King's Lynn Town", played: 32, points: 64 },
      { team: 'York City', played: 34, points: 66 },
    ]);
  });

  test.each([
    [2019, 'national', ['Maidenhead United']],
    [2019, 'north', ['Blyth Spartans', 'Bradford (Park Avenue)']],
    [2019, 'south', ['Braintree Town', 'Hungerford Town']],
    [2020, 'national', ["King's Lynn Town", 'Barnet']],
  ])('%s %s reprieves and continued membership', (year, key, expected) => {
    const division = (season) =>
      key === 'national'
        ? season.tier5
        : season.tier6.divisions.find((d) => d.metadata.divisionKey === key);
    expect(
      division(seasons[year])
        .table.filter((r) => r.wasReprieved && r.outcomeStatus === 'reprieved')
        .map((r) => r.team)
    ).toEqual(expected);
    expect(division(seasons[year + 1]).table.map((r) => r.team)).toEqual(
      expect.arrayContaining(expected)
    );
  });

  test('2020–21 expunged results and void regional seasons', () => {
    const { tier5, tier6 } = seasons[2020];
    expect(tier5.table.slice(-2)).toMatchObject([
      { team: 'Dover Athletic', played: 0, points: 0, notes: 'Results expunged' },
      { team: 'Macclesfield Town', played: 0, points: 0, outcomeStatus: 'expelled-and-folded' },
    ]);
    for (const division of tier6.divisions) {
      expect(division.relegated).toEqual([]);
      expect(division.table.filter((row) => row.wasPromoted || row.wasRelegated)).toEqual([]);
    }
  });
});
