import { readFileSync } from 'node:fs';

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const fixture = (name) => read(`./fixtures/v2-contract/${name}.json`);
const rows = fixture('rows');
const leagues = fixture('leagues');
const { seasons } = read('../../data-output/all-seasons.json');
const { clubs } = read('../../data/club-metadata.json');

test.each(rows)('$season $tier $v1.row.team matches the published row and lists', (pair) => {
  const tier = seasons[pair.season][pair.tier];
  const competition = pair.division
    ? tier.divisions.find((division) => division.metadata.divisionKey === pair.division)
    : tier;
  expect(competition.table.filter((row) => row.team === pair.v1.row.team)).toEqual([pair.v1.row]);
  for (const list of ['promoted', 'relegated']) {
    if (list in pair.v1) expect(pair.v1[list]).toEqual(competition[list]);
  }
});

test.each(rows)(
  '$season $v1.row.team preserves the historical row and joins once',
  ({ v1, v2 }) => {
    const preserved = { ...v1.row };
    for (const key of [
      'wasRelegated',
      'wasPromoted',
      'wasReElected',
      'wasReprieved',
      'outcomeStatus',
    ]) {
      delete preserved[key];
    }
    const { clubId, sourceMarkers, outcomeStatus, ...stats } = v2.row;
    expect(stats).toEqual(preserved);
    expect(Object.values(clubs).filter((club) => club.clubId === clubId)).toHaveLength(1);
    expect(Array.isArray(sourceMarkers)).toBe(true);
    expect(outcomeStatus === null || typeof outcomeStatus === 'string').toBe(true);
  }
);

test('both historical aliases and the northern division row join to Hartlepool United', () => {
  const aliases = rows.filter(({ v2 }) => v2.row.clubId === clubs['hartlepool united'].clubId);
  expect(aliases.map(({ season, division, v2 }) => [season, division, v2.row.team])).toEqual([
    [1950, 'north', 'Hartlepools United'],
    [1967, null, 'Hartlepools United'],
    [1968, null, 'Hartlepool'],
  ]);
});

test.each([
  [2019, 'Maidenhead United', ['relegation', 'reprieve'], 'reprieved'],
  [1993, 'Kidderminster Harriers', ['no-promotion'], 'promotion-denied'],
  [2003, 'Droylsden', ['promotion'], 'restructure-placement'],
  [2003, 'Weymouth', ['qualification'], 'restructure-placement'],
  [2003, 'Crawley Town', ['promotion'], 'promoted'],
])('%i %s separates printed evidence from final list membership', (year, team, markers, status) => {
  const { v1, v2 } = rows.find(({ season, v1 }) => season === year && v1.row.team === team);
  expect(v2.row).toMatchObject({ sourceMarkers: markers, outcomeStatus: status });
  for (const list of ['promoted', 'relegated']) {
    expect(v2[list].includes(team)).toBe(status === list);
    expect(v2[list]).toEqual(
      year === 2019 && list === 'relegated' ? v1[list].filter((name) => name !== team) : v1[list]
    );
  }
});

test('the North and South competitions each retain their identity across the rebrand', () => {
  expect(leagues.map((pair) => pair.season)).toEqual([2014, 2015]);
  for (const { season, tier, v1, v2 } of leagues) {
    const published = seasons[season][tier];
    expect(v1).toEqual({
      metadata: published.metadata,
      divisions: published.divisions.map(({ metadata }) => ({ metadata })),
    });
    expect(v2.metadata).toEqual(v1.metadata);
    expect(v2.divisions.map(({ metadata }) => metadata.canonicalLeagueId)).toEqual([
      'national-league-north',
      'national-league-south',
    ]);
    expect(
      v2.divisions.map(({ metadata: { canonicalLeagueId, ...source } }) => {
        expect(canonicalLeagueId).toBe(`national-league-${source.divisionKey}`);
        return { metadata: source };
      })
    ).toEqual(v1.divisions);
  }
});
