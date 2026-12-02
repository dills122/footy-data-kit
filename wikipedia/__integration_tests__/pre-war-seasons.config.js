// Pinned saved overview standings: year, First and Second Division sizes, champions and points.
const standings = [
  [1893, 16, 'Aston Villa', 44, 15, 'Liverpool', 50],
  [1894, 16, 'Sunderland', 47, 16, 'Bury', 48],
  [1895, 16, 'Aston Villa', 45, 16, 'Liverpool', 46],
  [1896, 16, 'Aston Villa', 47, 16, 'Notts County', 42],
  [1897, 16, 'Sheffield United', 42, 16, 'Burnley', 48],
  [1899, 18, 'Aston Villa', 50, 18, 'The Wednesday', 54],
  [1900, 18, 'Liverpool', 45, 18, 'Grimsby Town', 49],
  [1901, 18, 'Sunderland', 44, 18, 'West Bromwich Albion', 55],
  [1902, 18, 'The Wednesday', 42, 18, 'Manchester City', 54],
  [1903, 18, 'The Wednesday', 47, 18, 'Preston North End', 50],
  [1904, 18, 'Newcastle United', 48, 18, 'Liverpool', 58],
  [1906, 20, 'Newcastle United', 51, 20, 'Nottingham Forest', 60],
  [1907, 20, 'Manchester United', 52, 20, 'Bradford City', 54],
  [1908, 20, 'Newcastle United', 53, 20, 'Bolton Wanderers', 52],
  [1909, 20, 'Aston Villa', 53, 20, 'Manchester City', 54],
  [1910, 20, 'Manchester United', 52, 20, 'West Bromwich Albion', 53],
  [1911, 20, 'Blackburn Rovers', 49, 20, 'Derby County', 54],
  [1912, 20, 'Sunderland', 54, 20, 'Preston North End', 53],
  [1913, 20, 'Blackburn Rovers', 51, 20, 'Notts County', 53],
];

export const preWarSeasonFixtures = standings.map(
  ([season, firstSize, firstChampion, firstPoints, secondSize, secondChampion, secondPoints]) => ({
    season,
    source: 'saved-overview',
    coverage: ['two-points-for-a-win', ...(season <= 1897 ? ['test-match-era'] : [])],
    tests: {
      tableEntries: [
        {
          tier: 'tier1',
          size: firstSize,
          data: { pos: 1, team: firstChampion, points: firstPoints },
        },
        {
          tier: 'tier2',
          size: secondSize,
          data: { pos: 1, team: secondChampion, points: secondPoints, wasPromoted: true },
        },
      ],
    },
  })
);
