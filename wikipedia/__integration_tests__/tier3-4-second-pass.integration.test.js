import { readFileSync } from 'node:fs';
import { tables } from './tier3-4-second-pass.fixtures.js';

const readSeasons = (file) =>
  JSON.parse(readFileSync(new URL('../../data-output/' + file + '.json', import.meta.url), 'utf8'))
    .seasons;

function knownDifference(year, team) {
  if (year === 1920) return 'goalAverage';
  if ((year === 1991 && team === 'Aldershot') || (year === 1992 && team === 'Maidstone United'))
    return 'outcomeStatus';
  return null;
}

describe.each(['all-seasons', 'wiki_overview_tables_by_season'])('%s tier 3 and 4', (file) => {
  let seasons;
  beforeAll(() => {
    seasons = readSeasons(file);
  });

  test('every published tier and division has a pinned table, in order', () => {
    const published = [];
    for (const [year, season] of Object.entries(seasons)) {
      for (const level of [3, 4]) {
        const tier = season['tier' + level];
        if (!tier) continue;
        if (tier.divisions) {
          expect(tier.table).toEqual([]);
          expect(tier.metadata).toMatchObject({
            leagueLevel: 3,
            tierKey: 'tier3',
            structure: 'parallel-leagues',
            parallelGroup: 'third-division-north-south',
            divisionCount: 2,
          });
          for (const field of ['promoted', 'relegated'])
            expect(tier[field]).toEqual(tier.divisions.flatMap((d) => d[field]));
        }
        for (const division of tier.divisions || [tier])
          published.push([Number(year), level, division.metadata.title]);
      }
    }
    expect(published).toEqual(tables.map((t) => [t.year, t.level, t.title]));
  });

  for (const { year, level, title, competition, leagueId, rows, source } of tables) {
    const divisionKey = competition.match(/ (North|South)$/)?.[1].toLowerCase();
    const division = () => {
      const tier = seasons[year]['tier' + level];
      return divisionKey
        ? tier.divisions.find((d) => d.metadata.divisionKey === divisionKey)
        : tier;
    };
    test(year + ' ' + competition + ' ' + source, () => {
      const entry = division();
      expect(entry.season).toBe(year);
      expect(entry.metadata).toMatchObject({
        title,
        leagueId,
        leagueLevel: level,
        tierKey: 'tier' + level,
        structure: 'single-league',
      });
      expect(entry.metadata.divisionKey).toBe(divisionKey);
      expect(entry.table).toHaveLength(rows.length);
      rows.forEach((row, i) => {
        const field = knownDifference(year, row.team);
        const expected = { ...row };
        if (field) delete expected[field];
        expect(entry.table[i]).toMatchObject(expected);
      });
      for (const [field, flag] of [
        ['promoted', 'wasPromoted'],
        ['relegated', 'wasRelegated'],
      ]) {
        expect(entry[field]).toEqual(rows.filter((row) => row[flag]).map((row) => row.team));
      }
    });
    for (const row of rows) {
      const field = knownDifference(year, row.team);
      if (!field) continue;
      test.failing(year + ' ' + row.team + ' ' + field, () => {
        expect(division().table.find((r) => r.team === row.team)[field]).toBe(row[field]);
      });
    }
  }
});
