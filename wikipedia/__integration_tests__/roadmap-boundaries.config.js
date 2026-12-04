// Expectations for the checked-in overview dataset. Season keys are starting years.
const row = (tier, team, data) => ({ tier, data: { team, ...data } });
const title = (tier, name) => ({ tier, data: { title: name } });
const suspended = (war) => ({
  seasonInfo: {
    competitionStatus: 'wartime-special',
    warSuspensionLabel: war,
    officialLeagueTables: false,
    officialCompetitionsSuspended: true,
    tableCount: 0,
  },
});

export const roadmapBoundaryFixtures = [
  {
    season: 1914,
    coverage: ['ww1-last-official-season'],
    tests: {
      tableSizes: { tier1: 20, tier2: 20 },
      tableEntries: [
        row('tier1', 'Everton', { pos: 1, points: 46 }),
        row('tier2', 'Derby County', { pos: 1, points: 53 }),
      ],
    },
  },
  { season: 1918, coverage: ['ww1-final-suspension'], tests: suspended('ww1') },
  { season: 1940, coverage: ['ww2-suspension'], tests: suspended('ww2') },
  { season: 1944, coverage: ['ww2-final-suspension'], tests: suspended('ww2') },
  {
    season: 1986,
    coverage: ['fourth-division-playoff', 'football-conference-relegation'],
    tests: {
      tableEntries: [
        row('tier4', 'Aldershot', { pos: 6, wasPromoted: true }),
        row('tier4', 'Torquay United', { pos: 23, points: 48, wasRelegated: false }),
        row('tier4', 'Lincoln City', {
          pos: 24,
          points: 48,
          wasRelegated: true,
          notes: 'Relegation to the Football Conference',
        }),
      ],
    },
  },
  {
    season: 1991,
    coverage: ['reduced-fourth-tier', 'pre-premier-league-transition'],
    tests: {
      tableSizes: { tier4: 23 },
      tableEntries: [
        row('tier4', 'Aldershot', { pos: 23, played: 0, outcomeStatus: 'resigned-and-folded' }),
      ],
      tierMetadataEntries: [title('tier1', 'First Division'), title('tier4', 'Fourth Division')],
    },
  },
  {
    season: 1992,
    coverage: ['reduced-fourth-tier', 'premier-league-renumbering'],
    tests: {
      tableSizes: { tier4: 23 },
      tableEntries: [
        row('tier4', 'Maidstone United', {
          pos: 23,
          played: 0,
          outcomeStatus: 'resigned-and-folded',
        }),
      ],
      tierMetadataEntries: [
        title('tier1', 'FA Premier League'),
        title('tier2', 'League Division One'),
        title('tier3', 'League Division Two'),
        title('tier4', 'League Division Three'),
      ],
    },
  },
  ...[
    [1993, 'Northampton Town'],
    [1994, 'Exeter City'],
  ].map(([season, club]) => ({
    season,
    coverage: ['reduced-fourth-tier'],
    tests: {
      tableSizes: { tier4: 22 },
      tableEntries: [row('tier4', club, { pos: 22, played: 42, wasReprieved: true })],
    },
  })),
  {
    season: 2019,
    coverage: ['covid-ppg'],
    tests: {
      // Unequal games played put Wycombe above Oxford despite fewer raw points.
      tableEntries: [
        row('tier3', 'Wycombe Wanderers', { pos: 3, played: 34, points: 59, wasPromoted: true }),
        row('tier3', 'Oxford United', { pos: 4, played: 35, points: 60, wasPromoted: false }),
      ],
    },
  },
  {
    season: 2021,
    coverage: ['modern-league-champions'],
    tests: {
      tableEntries: [
        row('tier1', 'Manchester City', { pos: 1, points: 93 }),
        row('tier2', 'Fulham', { pos: 1, points: 90, wasPromoted: true }),
        row('tier3', 'Wigan Athletic', { pos: 1, points: 92, wasPromoted: true }),
        row('tier4', 'Forest Green Rovers', { pos: 1, points: 84, wasPromoted: true }),
      ],
    },
  },
].map((fixture) => ({ ...fixture, source: 'saved-overview' }));
