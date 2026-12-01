import {
  applyOverviewSeasonOutcomeOverrides,
  buildHistoricalPlaceholderSeasonInfo,
  getExpectedMinimumTierCount,
  getTierTable,
  mergeSeasonRecords,
  normaliseGoalDifference,
  reconcileSeasonInfoContinuity,
  seasonHasData,
  seasonHasTierData,
} from '../data/season-rules.ts';

describe('merging partial season exports', () => {
  const row = { team: 'Albion' };
  const legacy = [row];
  const overview = { table: legacy, metadata: { source: 'wikipedia-overview' } };
  const promotion = { table: [row, { team: 'City' }], metadata: { source: 'wikipedia-promotion' } };
  test.each([
    [1991, overview, promotion, promotion],
    [1992, overview, promotion, overview],
    [1992, promotion, overview, overview],
  ])(
    'merges competing sources for %i in input order %j then %j',
    (year, existing, incoming, expected) => {
      expect(
        mergeSeasonRecords({ tier1: existing }, { tier1: incoming }, false, year).tier1
      ).toEqual(expected);
    }
  );
  test('breaks row-count ties by division outcomes, then populated metadata, retaining existing ties', () => {
    const outcome = { divisions: [{ table: legacy, relegated: ['Albion'] }] };
    const sparse = { table: legacy, notes: [], venue: null, metadata: {}, active: false };
    const rich = {
      table: [{ team: 'City' }],
      notes: ['Play-off'],
      metadata: { source: 'archive' },
    };
    const merged = mergeSeasonRecords(
      { tier1: legacy, tier2: sparse, tier3: legacy },
      { tier1: outcome, tier2: rich, tier3: [{ team: 'City' }] }
    );
    expect(merged).toEqual({ tier1: outcome, tier2: rich, tier3: legacy });
  });
  test.each([false, true])(
    'preserves or replaces missing tiers under includeEmpty=%p',
    (includeEmpty) => {
      const existing = { tier1: legacy, tier2: legacy, tier3: {}, seasonInfo: null };
      const incoming = {
        tier1: null,
        tier2: { table: [] },
        tier3: { divisions: [legacy] },
        seasonInfo: { season: 1990 },
      };
      expect(mergeSeasonRecords(existing, incoming, includeEmpty)).toEqual({
        tier1: includeEmpty ? null : legacy,
        tier2: includeEmpty ? incoming.tier2 : legacy,
        tier3: incoming.tier3,
        seasonInfo: incoming.seasonInfo,
      });
      expect(mergeSeasonRecords(null, incoming, includeEmpty)).toEqual(incoming);
      expect(mergeSeasonRecords(existing, null, includeEmpty)).toEqual(existing);
    }
  );
  test('uses the combined table when populated and flattens legacy divisions otherwise', () => {
    const divisions = [legacy, { table: [{ team: 'City' }] }];
    expect(getTierTable({ table: [{ team: 'United' }], divisions })).toEqual([{ team: 'United' }]);
    for (const tier of [{ divisions }, { table: [], divisions }])
      expect(getTierTable(tier)).toEqual([row, { team: 'City' }]);
    expect(
      seasonHasTierData({ seasonInfo: { notes: 'empty' }, tier3: { divisions: [{}, legacy] } })
    ).toBe(true);
    expect(seasonHasData({ tier1: 'unknown', tier2: null })).toBe(false);
    expect(seasonHasData(null)).toBe(false);
    expect(seasonHasTierData(null)).toBe(false);
  });
});

describe('historical season outcomes', () => {
  const restructuring = { type: 'restructure-placement', tierKeys: ['tier3', 'tier4'] };
  const table = () => [
    { team: 'Placed', notes: 'Fourth Division', wasRelegated: true },
    { team: 'Dropped', wasRelegated: true },
    { team: 'Stayed', wasRelegated: false },
  ];
  test.each([true, false])(
    'removes placements from relegations while preserving sporting drops (regional tables %p)',
    (regional) => {
      const tier3 = regional
        ? {
            divisions: [
              null,
              { table: table() },
              { table: [{ team: 'Dropped', wasRelegated: true }] },
            ],
          }
        : { table: table() };
      const season = {
        tier3,
        seasonInfo: { leagueStructureSpecialCases: [null, { type: 'expansion' }, restructuring] },
      };
      applyOverviewSeasonOutcomeOverrides(season, 1957);
      expect(tier3.relegated).toEqual(['Dropped']);
      expect(getTierTable(tier3)[0]).toMatchObject({ team: 'Placed', wasRelegated: false });
      if (regional)
        expect(tier3.divisions.slice(1).map((d) => d.relegated)).toEqual([
          ['Dropped'],
          ['Dropped'],
        ]);
    }
  );
  test('requires both affected tiers in the restructure notice', () => {
    const record = {
      tier3: { table: table() },
      seasonInfo: {
        leagueStructureSpecialCases: [
          { type: 'restructure-placement' },
          { ...restructuring, tierKeys: ['tier3'] },
        ],
      },
    };
    const expected = structuredClone(record);
    applyOverviewSeasonOutcomeOverrides(record, 1957);
    expect(record).toEqual(expected);
  });
  test('applies the 1989 promotion decision even to a partial export', () => {
    const record = {
      seasonInfo: { relegated: ['Other'] },
      tier2: {
        table: [
          null,
          {},
          { team: 'Swindon Town', wasPromoted: true },
          { team: 'Sunderland', wasPromoted: false },
          { team: 'Other' },
        ],
      },
    };
    applyOverviewSeasonOutcomeOverrides(record, 1989);
    expect(record.seasonInfo).toEqual({
      promoted: ['Leeds United', 'Sheffield United', 'Sunderland'],
      relegated: ['Other'],
    });
    expect(record.tier2.table.slice(2)).toEqual([
      { team: 'Swindon Town', wasPromoted: false },
      { team: 'Sunderland', wasPromoted: true },
      { team: 'Other' },
    ]);
    const partial = { seasonInfo: {} };
    applyOverviewSeasonOutcomeOverrides(partial, 1989);
    expect(partial).toEqual({ seasonInfo: { promoted: record.seasonInfo.promoted } });
  });
  test('retains explicit false flags, normalizes named competitions and falls back to status defaults', () => {
    expect(
      buildHistoricalPlaceholderSeasonInfo(1945, {
        regionalBridgeSeason: false,
        notes: 'Reviewed',
        warSuspensionLabel: 'local',
        specialCompetitions: [' Cup ', null, 'Cup', ''],
      })
    ).toMatchObject({
      regionalBridgeSeason: false,
      promotionRelegationApplies: false,
      notes: 'Reviewed',
      warSuspensionLabel: 'local',
      specialCompetitions: ['Cup'],
    });
    expect(
      buildHistoricalPlaceholderSeasonInfo(2000, { competitionStatus: 'abandoned-season' })
    ).toMatchObject({
      officialCompetitionsAbandoned: true,
      officialCompetitionsSuspended: null,
      notes: null,
      warSuspensionLabel: null,
    });
    expect(buildHistoricalPlaceholderSeasonInfo('unknown')).toMatchObject({
      season: 0,
      competitionStatus: null,
      officialLeagueTables: false,
      specialCompetitions: [],
    });
    expect(getExpectedMinimumTierCount(1887)).toBeNull();
  });
});

test('normalizes only rows with finite scores in partial division exports', () => {
  const table = [
    null,
    { goalsFor: 3, goalDifference: 9 },
    { goalsAgainst: 2 },
    { goalsFor: 2, goalsAgainst: 5, goalDifference: 1 },
  ];
  normaliseGoalDifference({ seasons: { 2000: null, 2001: { tier2: { divisions: [{ table }] } } } });
  expect(table).toEqual([
    null,
    { goalsFor: 3, goalDifference: 9 },
    { goalsAgainst: 2 },
    { goalsFor: 2, goalsAgainst: 5, goalDifference: -3 },
  ]);
});

test('reconciles configured tier and outcome fields only for eligible consecutive seasons', () => {
  const seasons = Object.fromEntries(
    [2000, 2001, 2002, 2003].map((year) => [
      year,
      { seasonInfo: {}, tier2: [{ team: String(year) }] },
    ])
  );
  seasons[2003].tier2 = [];
  reconcileSeasonInfoContinuity(
    { seasons },
    {
      topFlightTierKey: 'tier2',
      seasonPromotedPath: 'up',
      seasonRelegatedPath: 'down',
      shouldSkipSeason: (year) => year === 2000,
    }
  );
  expect(Object.values(seasons).map((record) => record.seasonInfo)).toEqual([
    {},
    { up: ['2002'], down: ['2001'] },
    {},
    {},
  ]);
});
