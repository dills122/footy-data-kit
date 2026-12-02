// Pinned v1.2.0 overview standings. Each tuple records the table size, champion and points.
const champion = (tier, [size, team, points], divisionKey) => ({
  tier,
  divisionKey,
  size,
  data: { pos: 1, team, points, wasPromoted: true },
});

const regional = [
  [1922, [20, 'Nelson', 51], [22, 'Bristol City', 59]],
  [1924, [22, 'Darlington', 58], [22, 'Swansea Town', 57]],
  [1926, [22, 'Stoke City', 63], [22, 'Bristol City', 62]],
  [1927, [22, 'Bradford (Park Avenue)', 63], [22, 'Millwall', 65]],
  [1928, [22, 'Bradford City', 63], [22, 'Charlton Athletic', 54]],
  [1929, [22, 'Port Vale', 67], [22, 'Plymouth Argyle', 68]],
  [1931, [22, 'Lincoln City', 57], [22, 'Fulham', 57]],
  [1932, [22, 'Hull City', 59], [22, 'Brentford', 62]],
  [1933, [22, 'Barnsley', 62], [22, 'Norwich City', 61]],
  [1934, [22, 'Doncaster Rovers', 57], [22, 'Charlton Athletic', 61]],
  [1935, [22, 'Chesterfield', 60], [22, 'Coventry City', 57]],
  [1936, [22, 'Stockport County', 60], [22, 'Luton Town', 58]],
  [1937, [22, 'Tranmere Rovers', 56], [22, 'Millwall', 56]],
  [1948, [22, 'Hull City', 65], [22, 'Swansea Town', 62]],
  [1949, [22, 'Doncaster Rovers', 55], [22, 'Notts County', 58]],
  [1952, [24, 'Oldham Athletic', 59], [24, 'Bristol Rovers', 64]],
  [1953, [24, 'Port Vale', 69], [24, 'Ipswich Town', 64]],
  [1954, [24, 'Barnsley', 65], [24, 'Bristol City', 70]],
  [1956, [24, 'Derby County', 63], [24, 'Ipswich Town', 59]],
].map(([season, north, south]) => ({
  season,
  coverage: ['regional-lower-division-champions'],
  tests: { tableEntries: [champion('tier3', north, 'north'), champion('tier3', south, 'south')] },
}));

const national = [
  [1959, [24, 'Southampton', 61], [24, 'Walsall', 65]],
  [1960, [24, 'Bury', 68], [24, 'Peterborough United', 66]],
  [1961, [24, 'Portsmouth', 65], [24, 'Millwall', 56]],
  [1962, [24, 'Northampton Town', 62], [24, 'Brentford', 62]],
  [1963, [24, 'Coventry City', 60], [24, 'Gillingham', 60]],
  [1964, [24, 'Carlisle United', 60], [24, 'Brighton & Hove Albion', 63]],
  [1965, [24, 'Hull City', 69], [24, 'Doncaster Rovers', 59]],
  [1966, [24, 'Queens Park Rangers', 67], [24, 'Stockport County', 64]],
  [1968, [24, 'Watford', 64], [24, 'Doncaster Rovers', 59]],
  [1969, [24, 'Orient', 62], [24, 'Chesterfield', 64]],
  [1971, [24, 'Aston Villa', 70], [24, 'Grimsby Town', 63]],
  [1972, [24, 'Bolton Wanderers', 61], [24, 'Southport', 62]],
  [1973, [24, 'Oldham Athletic', 62], [24, 'Peterborough United', 65]],
  [1974, [24, 'Blackburn Rovers', 60], [24, 'Mansfield Town', 68]],
  [1975, [24, 'Hereford United', 63], [24, 'Lincoln City', 74]],
  [1976, [24, 'Mansfield Town', 64], [24, 'Cambridge United', 65]],
  [1977, [24, 'Wrexham', 61], [24, 'Watford', 71]],
  [1978, [24, 'Shrewsbury Town', 61], [24, 'Reading', 65]],
].map(([season, third, fourth]) => ({
  season,
  coverage: ['national-lower-division-champions'],
  tests: { tableEntries: [champion('tier3', third), champion('tier4', fourth)] },
}));

const suspensions = [
  [1916, 'ww1'],
  [1917, 'ww1'],
  [1941, 'ww2'],
  [1942, 'ww2'],
  [1943, 'ww2'],
].map(([season, war]) => ({
  season,
  coverage: [war + '-suspension'],
  tests: {
    seasonInfo: {
      competitionStatus: 'wartime-special',
      warSuspensionLabel: war,
      officialLeagueTables: false,
      officialCompetitionsSuspended: true,
      tableCount: 0,
    },
  },
}));

export const historicalSeasonFixtures = [...regional, ...national, ...suspensions].map(
  (fixture) => ({ ...fixture, source: 'saved-overview' })
);
