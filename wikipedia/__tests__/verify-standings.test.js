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
    club.notes = null;
    expect(ids(verifyStandings(dataset, []))).toContain('points');
    expect(ids(verifyStandings(dataset))).not.toContain('points');
    club.points = 22;
    expect(ids(verifyStandings(dataset))).toContain('points');
  }
);

test.failing(
  'the 1890 promotion export should have distinct first and second tier memberships',
  () => {
    const { seasons } = JSON.parse(
      fs.readFileSync(
        new URL('../../data-output/wiki_promotion_relegations_by_season.min.json', import.meta.url),
        'utf8'
      )
    );
    const clubs = (tier) => seasons[1890][tier].table.map((row) => row.team).sort();
    expect(clubs('tier2')).not.toEqual(clubs('tier1'));
  }
);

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
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('Warning [tiebreak-order]'));
  } finally {
    process.exitCode = initial;
    log.mockRestore();
    warn.mockRestore();
  }
});

// A correction turns its individual expected failure red, prompting removal of the ledger entry.
const ledger = fs.readFileSync(new URL('../../docs/verifier-findings.md', import.meta.url), 'utf8');
const [openLedger, resolvedLedger] = ledger.split('## Resolved row-linked points deductions');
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
for (const [kind, file] of [
  ['combined', 'all-seasons'],
  ['overview', 'wiki_overview_tables_by_season'],
  ['promotion', 'wiki_promotion_relegations_by_season'],
]) {
  const dataset = JSON.parse(
    fs.readFileSync(new URL('../../data-output/' + file + '.min.json', import.meta.url), 'utf8')
  );
  actual.set(
    kind,
    new Set(
      verifyStandings(dataset).map((f) =>
        JSON.stringify([
          f.season,
          f.tier,
          f.division || '—',
          f.club || '—',
          f.id,
          f.expected,
          f.actual,
        ])
      )
    )
  );
}
for (const [cases, check] of [
  [ledgerCases(openLedger).filter((row) => row[4] !== 'outcome-note'), test.failing],
  [ledgerCases(openLedger).filter((row) => row[4] === 'outcome-note'), test],
  [ledgerCases(resolvedLedger), test],
]) {
  check.each(cases.flatMap((c) => c[7].split(', ').map((kind) => [kind, ...c.slice(0, 7)])))(
    '%s %s %s %s %s %s should satisfy the invariant (%s / %s)',
    (kind, ...observation) => {
      expect(actual.get(kind).has(JSON.stringify(observation))).toBe(false);
    }
  );
}
