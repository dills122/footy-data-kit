import fs from 'node:fs';
import { jest } from '@jest/globals';
import { runCli } from '../data/verify-football-data.js';
import { verifyStandings } from '../data/verify-standings.ts';

const row = (team, stats = {}) => ({
  pos: 1,
  team,
  played: 2,
  won: 1,
  drawn: 0,
  lost: 1,
  goalsFor: 2,
  goalsAgainst: 2,
  points: 3,
  ...stats,
});
const scan = (year, tier, table, extra = {}) =>
  verifyStandings({
    seasons: { [year]: { [tier]: table }, ...extra },
  });
const ids = (findings) => findings.map((f) => f.id);

test('isolates reciprocal totals in parallel tables, even when the parent balances', () => {
  const divisions = ['north', 'south'].map((divisionKey, i) => ({
    table: [
      row(divisionKey, {
        won: 2 * i,
        lost: 2 - 2 * i,
        goalsFor: 2 * i,
        goalsAgainst: 2 - 2 * i,
        points: 6 * i,
      }),
    ],
    metadata: { divisionKey },
  }));
  expect(scan(2022, 'tier6', { divisions }).map((f) => [f.division, f.id])).toEqual([
    ['north', 'lost-total'],
    ['north', 'goalsAgainst-total'],
    ['south', 'lost-total'],
    ['south', 'goalsAgainst-total'],
  ]);
});

test('checks historical averages and exact explained deductions', () => {
  const old = row('A', { points: 2, goalsFor: 1, goalsAgainst: 3, goalAverage: 0.333 });
  expect(ids(scan(1975, 'tier2', [old]))).not.toContain('goal-average');
  expect(ids(scan(1975, 'tier2', [{ ...old, goalAverage: 0.35 }]))).toContain('goal-average');
  const points = (notes) => ids(scan(1981, 'tier1', [row('A', { points: 1, notes })]));
  expect(points('Deducted 2 points')).not.toContain('points');
  expect(points('Deducted 1 point')).toContain('points');
  expect(ids(scan(1984, 'tier5', [row('A', { points: 2 })]))).not.toContain('points');
  expect(ids(scan(1984, 'tier5', [row('A', { points: 4 })]))).toContain('points');
});

test.each([
  [1980, 'tier4', 4, 4],
  [1981, 'tier4', 6, 6],
  [1983, 'tier5', 4, 6],
  [1985, 'tier5', 4, 6],
  [1986, 'tier5', 6, 6],
])('checks the scoring boundaries for %i %s', (year, tier, low, high) => {
  for (let points = low - 1; points <= high + 1; points++) {
    const findings = scan(year, tier, [row('A', { won: 2, lost: 0, points })]);
    expect(ids(findings).includes('points')).toBe(points < low || points > high);
  }
});

test('orders equal points by era, and curtailed tables by points per game', () => {
  const rows = [
    row('A', { goalsFor: 5, goalsAgainst: 5 }),
    row('B', { pos: 2, goalsFor: 4, goalsAgainst: 1 }),
  ];
  expect(ids(scan(1998, 'tier4', rows))).not.toContain('tiebreak-order');
  expect(ids(scan(1999, 'tier4', rows))).toContain('tiebreak-order');
  expect(ids(scan(1975, 'tier2', rows))).toContain('tiebreak-order');
  const curtailed = [
    row('A', { points: 9, played: 6 }),
    row('B', { pos: 2, points: 8, played: 4 }),
  ];
  expect(ids(scan(2019, 'tier4', curtailed))).toContain('ppg-order');
  expect(ids(scan(2019, 'tier2', curtailed))).not.toContain('ppg-order');
});

test('checks movement flags, division lists, source notes and configured counts', () => {
  const rows = [row('A', { wasPromoted: true }), row('B', { pos: 3, notes: 'Play-off winners' })];
  const next = { 1990: { tier1: { table: [row('B')] } } };
  const findings = scan(1989, 'tier2', { table: rows, promoted: [] }, next);
  expect(ids(findings)).toEqual(
    expect.arrayContaining([
      'outcome-note',
      'position',
      'promoted-count',
      'playoff-promotion',
      'promoted-membership',
    ])
  );
  expect(
    scan(2000, 'tier6', {
      divisions: [{ metadata: { divisionKey: 'north' }, promoted: ['B'], table: rows }],
    })
  ).toContainEqual(expect.objectContaining({ id: 'promoted-list', club: 'B', division: 'north' }));
});

test.each(['all-seasons', 'wiki_promotion_relegations_by_season'])(
  'recognizes the Sunderland deduction in %s',
  (file) => {
    const { seasons } = JSON.parse(
      fs.readFileSync(new URL('../../data-output/' + file + '.min.json', import.meta.url), 'utf8')
    );
    const tier1 = seasons[1890].tier1;
    const club = tier1.table.find((row) => row.team === 'Sunderland');
    const dataset = { seasons: { 1890: { tier1: { ...tier1, table: [club] } } } };
    expect(club.notes).toBe('2 points deducted');
    expect(ids(verifyStandings(dataset, []))).not.toContain('points');
    club.points = 22;
    expect(ids(verifyStandings(dataset))).toContain('points');
    club.points = 23;
    club.notes = null;
    expect(ids(verifyStandings(dataset))).toContain('points');
  }
);

test.each(['json', 'min.json'])('early promotion memberships in %s', (suffix) => {
  const { seasons } = JSON.parse(
    fs.readFileSync(
      new URL('../../data-output/wiki_promotion_relegations_by_season.' + suffix, import.meta.url),
      'utf8'
    )
  );
  const alliance = [
    'Stoke',
    'Sunderland Albion',
    'Grimsby Town',
    "Birmingham St George's",
    'Nottingham Forest',
    'Darwen',
    'Walsall Town Swifts',
    'Crewe Alexandra',
    'Newton Heath',
    'Small Heath',
    'Bootle',
    'The Wednesday',
  ];
  expect(seasons[1888].tier2).toBeUndefined();
  for (let year = 1889; year <= 1900; year++) {
    const { tier1, tier2 } = seasons[year];
    const topFlight = new Set(tier1.table.map((row) => row.team));
    expect(tier2.table.length).toBeGreaterThan(0);
    expect(tier2.table.filter((row) => topFlight.has(row.team))).toEqual([]);
  }
  expect(seasons[1890].tier2.table.map((row) => row.team)).toEqual(alliance);
});

test.each([
  'all-seasons',
  'wiki_overview_tables_by_season',
  'wiki_promotion_relegations_by_season',
])('1890 Alliance elections in %s agree with the following Football League table', (file) => {
  const { seasons } = JSON.parse(
    fs.readFileSync(new URL('../../data-output/' + file + '.json', import.meta.url), 'utf8')
  );
  const tier = seasons[1890].tier2;
  expect(tier.promoted).toEqual(['Stoke', 'Darwen']);
  expect(tier.table.filter((row) => row.wasPromoted).map((row) => row.team)).toEqual(tier.promoted);
  expect(seasons[1891].tier1.table.map((row) => row.team)).toEqual(
    expect.arrayContaining(tier.promoted)
  );
});

test.each([
  'all-seasons',
  'wiki_overview_tables_by_season',
  'wiki_promotion_relegations_by_season',
])('final test-match and play-off movements appear in rows and lists in %s', (file) => {
  const { seasons } = JSON.parse(
    fs.readFileSync(new URL('../../data-output/' + file + '.json', import.meta.url), 'utf8')
  );
  for (const [year, club] of [
    [1892, 'Notts County'],
    [1893, 'Darwen'],
    [1893, 'Newton Heath'],
    [1894, 'Liverpool'],
    [1895, 'Small Heath'],
    [1896, 'Burnley'],
    [1987, 'Chelsea'],
  ]) {
    const { tier1, seasonInfo } = seasons[year];
    expect(tier1.table).toContainEqual(expect.objectContaining({ team: club, wasRelegated: true }));
    expect(tier1.relegated).toContain(club);
    expect(seasonInfo.relegated).toContain(club);
    expect(seasons[year + 1].tier2.table.map((row) => row.team)).toContain(club);
  }
  const { tier2, seasonInfo } = seasons[1989];
  const promoted = ['Leeds United', 'Sheffield United', 'Sunderland'];
  expect(tier2.table.filter((row) => row.wasPromoted).map((row) => row.team)).toEqual(promoted);
  expect(tier2.promoted).toEqual(promoted);
  expect(seasonInfo.promoted).toEqual(expect.arrayContaining(promoted));
  expect(seasonInfo.promoted).toHaveLength(promoted.length);
  expect(tier2.table).toContainEqual(
    expect.objectContaining({ team: 'Swindon Town', wasPromoted: false })
  );
});

test('CLI reports findings by default and fails in strict mode', () => {
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});
  const initial = process.exitCode;
  try {
    process.exitCode = 0;
    for (const option of ['--fail-on-issues', '--strict']) {
      runCli(['node', 'verify', option, 'data-output/all-seasons.min.json']);
      expect(process.exitCode).toBe(option === '--strict' ? 1 : 0);
    }
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('Warning [points] 2012 tier6 north Solihull Moors')
    );
  } finally {
    process.exitCode = initial;
    log.mockRestore();
    warn.mockRestore();
  }
});

// A correction turns its individual expected failure red, prompting removal of the ledger entry.
const ledger = fs.readFileSync(new URL('../../docs/verifier-findings.md', import.meta.url), 'utf8');
const [pointsLedger, movementLedger] = ledger.split(
  '## Reviewed membership and tiebreak observations'
);
const [deductionsLedger, reviewedLedger] = pointsLedger.split('## Reviewed points adjustments');
const [membershipSections, resolvedLedger] = deductionsLedger.split(
  '## Resolved row-linked points deductions'
);
const [openLedger, builderLedger] = membershipSections.split(
  '## Resolved builder membership observations'
);
const ledgerCases = (section) =>
  section
    .split('\n')
    .filter((line) => /^\|\s*\d{4}\s*\|/.test(line))
    .map((line) =>
      line
        .split('|')
        .slice(1, -1)
        .map((value) => value.trim())
    );
const actual = new Map();
const unadjusted = new Map();
const findingKey = (f) =>
  JSON.stringify([f.season, f.tier, f.division || '—', f.club || '—', f.id, f.expected, f.actual]);
for (const [kind, file] of [
  ['combined', 'all-seasons'],
  ['overview', 'wiki_overview_tables_by_season'],
  ['promotion', 'wiki_promotion_relegations_by_season'],
]) {
  const dataset = JSON.parse(
    fs.readFileSync(new URL('../../data-output/' + file + '.min.json', import.meta.url), 'utf8')
  );
  actual.set(kind, new Set(verifyStandings(dataset).map(findingKey)));
  unadjusted.set(kind, new Set(verifyStandings(dataset, []).map(findingKey)));
}
const observations = (section) =>
  ledgerCases(section).flatMap((c) => c[7].split(', ').map((kind) => [kind, ...c.slice(0, 7)]));
function resolvedStanding([kind, year, tier, , club, check]) {
  if (check === 'outcome-note') return true;
  if (
    kind === 'promotion' &&
    year === '1890' &&
    tier === 'tier2' &&
    club === 'Sunderland' &&
    check === 'points'
  )
    return true;
  return (
    year === '1890' &&
    tier === 'tier2' &&
    ['Darwen', 'Stoke'].includes(club) &&
    ['promoted-list', 'promoted-membership'].includes(check)
  );
}
function checkObservation(kind, ...observation) {
  expect(actual.get(kind).has(JSON.stringify(observation))).toBe(false);
}
const invariantTitle = '%s %s %s %s %s %s should satisfy the invariant (%s / %s)';
for (const [section, warnsWithoutException] of [
  [resolvedLedger, false],
  [builderLedger, false],
  [reviewedLedger, true],
]) {
  test.each(observations(section))(invariantTitle, (kind, ...observation) => {
    expect(unadjusted.get(kind).has(JSON.stringify(observation))).toBe(warnsWithoutException);
    checkObservation(kind, ...observation);
  });
}
test.each(observations(openLedger).filter(resolvedStanding))(invariantTitle, checkObservation);
test.failing.each(observations(openLedger).filter((row) => !resolvedStanding(row)))(
  invariantTitle,
  checkObservation
);

test.each(observations(movementLedger))(invariantTitle, checkObservation);

test('a changed goal total reopens the printed Dagenham tie', () => {
  const metadata = { sourceUrl: 'https://en.wikipedia.org/wiki/1980–81_Isthmian_League' };
  const table = Array.from({ length: 6 }, (_, i) => row(String(i), { pos: i + 1, points: 70 }));
  table.push(
    row('Hayes', { pos: 7, points: 62, goalsFor: 45, goalsAgainst: 50 }),
    row('Dagenham', { pos: 8, points: 62, goalsFor: 79, goalsAgainst: 66 })
  );
  expect(ids(scan(1980, 'tier6', { metadata, table }))).not.toContain('tiebreak-order');
  table[7].goalsFor++;
  expect(ids(scan(1980, 'tier6', { metadata, table }))).toContain('tiebreak-order');
});

test('checks an elected club and a two-level demotion at their documented destinations', () => {
  const next = { table: [row('Another club')] };
  const stoke = row('Stoke', { notes: 'Elected to the Football League' });
  expect(scan(1890, 'tier2', { table: [stoke] }, { 1891: { tier1: next } })).toContainEqual(
    expect.objectContaining({ club: 'Stoke', id: 'promoted-membership', expected: 'in tier1' })
  );
  const boston = row('Boston United', {
    wasRelegated: true,
    notes: 'Relegation to Conference North',
  });
  expect(
    scan(2006, 'tier4', { table: [boston] }, { 2007: { tier5: next, tier6: next } })
  ).toContainEqual(
    expect.objectContaining({
      club: 'Boston United',
      id: 'relegated-membership',
      expected: 'in tier6',
    })
  );
});

test.each([
  [2006, 4, 'Boston United', 'Relegation to Conference North', 10],
  [2009, 5, 'Salisbury City', 'Demoted to the Southern League Premier Division', 10],
  [2009, 5, 'Grays Athletic', 'Relegation to the Isthmian League Division One North', 2],
  [2011, 5, 'Kettering Town', 'Relegation to the Southern League Premier Division', 3],
])(
  '%i level %i %s accepts only the standard points deduction suffix',
  (year, level, team, clause, n) => {
    const adjacent = { table: [row('Another club')] };
    const next = { [year + 1]: { ['tier' + (level + 1)]: adjacent } };
    const findings = (notes) =>
      ids(
        scan(
          year,
          'tier' + level,
          {
            table: [row(team, { wasRelegated: true, notes })],
          },
          next
        )
      );
    expect(findings(clause)).not.toContain('relegated-membership');
    expect(findings(clause + '; ' + n + ' points deducted')).not.toContain('relegated-membership');
    expect(findings(clause + '; ' + n + ' points deducted on appeal')).toContain(
      'relegated-membership'
    );
  }
);
