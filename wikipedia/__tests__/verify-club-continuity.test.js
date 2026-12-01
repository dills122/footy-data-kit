import { jest } from '@jest/globals';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const enrich = jest.fn();
jest.unstable_mockModule('../data/suggest-club-status-reasons.js', () => ({
  addWikipediaStatusReasonSuggestions: enrich,
}));
const {
  analyzeClubContinuity,
  analyzeClubContinuityFiles,
  analyzeClubContinuityFilesWithWikipediaSuggestions,
  analyzeClubLineageWatchlist,
  analyzeHistoricalStatusReasons,
  runCli,
} = await import('../data/verify-club-continuity.js');

test('reports consecutive gaps inside the export window, split at pauses, explanations and appearances', () => {
  const seasons = {
    unknown: {},
    2000: {},
    2002: { seasonInfo: { officialLeagueTables: false } },
    2003: { seasonInfo: { officialCompetitionsSuspended: true } },
    2004: { seasonInfo: { officialCompetitionsAbandoned: true } },
    2005: { seasonInfo: { regionalBridgeSeason: true } },
    2009: { tier1: [null, { team: ' ' }, { team: ' Albion ' }] },
    2012: {},
  };
  const clubs = {
    town: {
      canonicalName: 'Town',
      history: { trackedMembership: [{ fromSeason: 2000, toSeason: 2000 }] },
    },
    albion: {
      canonicalName: 'Albion',
      history: {
        trackedMembership: [null, { fromSeason: 2010, toSeason: 2009 }, { fromSeason: 1998 }],
        absenceExplanations: [
          null,
          'unknown',
          { fromSeason: 'unknown' },
          { fromSeason: 2000, toSeason: 'unknown' },
          { fromSeason: 2006 },
          { fromSeason: 2010, toSeason: 2011 },
        ],
      },
    },
    missing: null,
  };
  const issues = analyzeClubContinuity({ seasons }, { clubs });
  expect(issues.map(({ clubKey, missingSeasons }) => [clubKey, missingSeasons])).toEqual([
    ['albion', [2000, 2001]],
    ['town', [2000]],
    ['albion', [2007, 2008]],
    ['albion', [2012]],
  ]);
  expect(issues[0]).toMatchObject({
    clubId: null,
    trackedFromSeason: 1998,
    trackedToSeason: null,
    fromSeason: 2000,
    toSeason: 2001,
  });
  expect(analyzeClubContinuity({}, { clubs })).toEqual([]);
});

test('checks nested appearances against inclusive lineage windows and reports missing metadata fields', () => {
  const record = { tier3: { divisions: [{ table: [{ name: 'Town' }] }] } };
  const rules = [
    {
      clubKey: 'town',
      observedNames: ['Town'],
      allowedSeasonRanges: [
        { fromSeason: 'unknown' },
        { fromSeason: 2001, toSeason: 2002 },
        { fromSeason: 2004 },
      ],
      expectedStatus: { current: 'active', reason: null },
    },
  ];
  const seasons = Object.fromEntries(
    ['unknown', 2000, 2001, 2002, 2003, 2004].map((year) => [year, record])
  );
  const issues = analyzeClubLineageWatchlist({ seasons }, { clubs: { town: {} } }, rules);
  expect(issues).toEqual([
    expect.objectContaining({
      type: 'club-lineage-status-mismatch',
      canonicalName: 'town',
      field: 'current',
      actual: null,
      expected: 'active',
      sourceRefs: [],
    }),
    ...[2000, 2003].map((season) =>
      expect.objectContaining({
        type: 'club-lineage-season-range-violation',
        season,
        tier: 3,
        path: `seasons.${season}.tier3.divisions.0.table.0`,
        observedName: 'Town',
      })
    ),
  ]);
});

test('sorts incomplete historical records by last season then key, accepting a reason label alone', () => {
  const clubs = Object.fromEntries(
    ['late', 'early', 'beta', 'alpha'].map((key, i) => [
      key,
      { status: { current: 'merged', reason: '  ', trackedToSeason: [1990, 1980, null, null][i] } },
    ])
  );
  clubs.explained = { status: { current: 'historical', reasonLabel: '  Wound up  ' } };
  clubs.unclassified = {};
  clubs.invalid = null;
  expect(analyzeHistoricalStatusReasons({ clubs }).map((issue) => issue.clubKey)).toEqual([
    'alpha',
    'beta',
    'early',
    'late',
  ]);
});

describe('continuity report CLI', () => {
  let dir, previousCwd, previousExitCode, log;
  beforeEach(() => {
    previousCwd = process.cwd();
    previousExitCode = process.exitCode;
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'verify-club-continuity-'));
    process.chdir(dir);
    fs.mkdirSync('data-output');
    fs.mkdirSync('data');
    log = jest.spyOn(console, 'log').mockImplementation(() => {});
  });
  afterEach(() => {
    process.chdir(previousCwd);
    process.exitCode = previousExitCode;
    log.mockRestore();
    enrich.mockReset();
    fs.rmSync(dir, { recursive: true, force: true });
  });
  function inputs(seasons, clubs) {
    fs.writeFileSync('data-output/all-seasons.json', JSON.stringify({ seasons }));
    fs.writeFileSync('data/club-metadata.json', JSON.stringify({ clubs }));
  }
  const argv = ['node', 'verify-club-continuity'];
  test('both default file entry points return a local audit without Wikipedia enrichment', async () => {
    inputs({ 2000: {} }, { old: { canonicalName: 'Old', status: { current: 'defunct' } } });
    const expected = {
      datasetPath: './data-output/all-seasons.json',
      clubMetadataPath: './data/club-metadata.json',
      clubCount: 1,
      continuityIssueCount: 0,
      lineageIssueCount: 0,
      historicalReasonIssueCount: 0,
      issueCount: 0,
      issues: [],
    };
    expect(analyzeClubContinuityFiles()).toEqual(expected);
    await expect(analyzeClubContinuityFilesWithWikipediaSuggestions()).resolves.toEqual(expected);
    expect(enrich).not.toHaveBeenCalled();
  });

  test('uses a ten-club budget when the requested Wikipedia limit is zero', async () => {
    const clubs = Object.fromEntries(
      Array.from({ length: 11 }, (_, i) => [
        'club-' + i,
        { canonicalName: 'Club ' + i, status: { current: 'defunct', trackedToSeason: 1980 + i } },
      ])
    );
    inputs({ 2000: {} }, clubs);
    enrich.mockImplementation(async (issues) =>
      issues.map((issue) => ({ ...issue, wikipediaSuggestion: { matchedClubPage: true } }))
    );
    const report = await runCli([
      ...argv,
      '--check-historical-reasons',
      '--suggest-historical-reasons-from-wikipedia',
      '--wikipedia-limit',
      '0',
    ]);
    expect(report.wikipediaSuggestionCount).toBe(10);
    expect(report.issues.at(-1)).toMatchObject({ clubKey: 'club-10' });
    expect(report.issues.at(-1)).not.toHaveProperty('wikipediaSuggestion');
    expect(log).toHaveBeenCalledWith(
      '- Club 0 (club-0): missing historical reason after 1980; wiki suggests unknown'
    );
  });

  test('prints a clean summary and machine-readable JSON with no audit issues', async () => {
    inputs({ 2000: {} }, {});
    await runCli([...argv, '--fail-on-issues']);
    expect(log).toHaveBeenCalledWith('No club continuity issues detected ✅');
    expect(process.exitCode).toBe(previousExitCode);
    await runCli([...argv, '--json']);
    expect(JSON.parse(log.mock.lastCall[0])).toMatchObject({
      datasetPath: './data-output/all-seasons.json',
      clubCount: 0,
      issueCount: 0,
      issues: [],
    });
  });
  test('limits enrichment to historical reasons and writes the compact audit alongside a failing summary', async () => {
    inputs(
      { 2000: { tier1: [{ team: 'Accrington' }] }, 2002: {} },
      {
        accrington: {
          canonicalName: 'Accrington',
          status: { current: 'active', reason: 'folded' },
        },
        town: {
          canonicalName: 'Town',
          history: {
            trackedMembership: [{ fromSeason: 2000, toSeason: 2001 }, { fromSeason: 2002 }],
          },
        },
        old: { canonicalName: 'Old', status: { current: 'historical' } },
        later: { canonicalName: 'Later', status: { current: 'renamed', trackedToSeason: 1980 } },
      }
    );
    enrich.mockImplementation(async (issues) =>
      issues.map((issue) => ({
        ...issue,
        wikipediaSuggestion: { matchedClubPage: true, suggestedReason: 'merged' },
      }))
    );
    const report = await runCli([
      ...argv,
      '--check-historical-reasons',
      '--suggest-historical-reasons-from-wikipedia',
      '--wikipedia-limit',
      '1',
      '--historical-audit-output',
      '--compact',
      '--fail-on-issues',
    ]);
    expect(process.exitCode).toBe(1);
    expect(enrich.mock.calls[0][0].map((issue) => issue.clubKey)).toEqual(['old']);
    expect(report).toMatchObject({
      continuityIssueCount: 2,
      lineageIssueCount: 2,
      historicalReasonIssueCount: 2,
      wikipediaSuggestionCount: 1,
      wikipediaSuggestionLimit: 1,
    });
    expect(fs.readFileSync('data/club-historical-reason-audit.json', 'utf8')).toBe(
      JSON.stringify(report)
    );
    for (const line of [
      '- Old (old): missing historical reason after unknown; wiki suggests merged',
      '- Later (later): missing historical reason after 1980',
      '- Accrington (accrington): unexpected row in 2000 at seasons.2000.tier1.0',
      '- Accrington (accrington): expected status.current=defunct, found active',
      '- Town (town): 2000-2001',
      '- Town (town): 2002',
    ])
      expect(log).toHaveBeenCalledWith(line);
  });
});

test('watchlist rules can check appearances without metadata or constrain metadata alone', () => {
  const rules = [
    { clubKey: 'town', observedNames: ['Town'] },
    { clubKey: 'city', expectedStatus: { current: 'defunct' } },
  ];
  const dataset = { seasons: { 1990: { cup: { club: 'Town' } } } };
  expect(analyzeClubLineageWatchlist(dataset, {}, rules)).toEqual([
    expect.objectContaining({
      clubKey: 'town',
      season: 1990,
      tier: null,
      path: 'seasons.1990.cup',
    }),
  ]);
  expect(
    analyzeClubLineageWatchlist({}, { clubs: { city: { status: { current: 'active' } } } }, rules)
  ).toEqual([expect.objectContaining({ clubKey: 'city', expected: 'defunct', actual: 'active' })]);
});
