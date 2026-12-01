// Each observation anchors a club to a published standing and its division the
// following season. A null destination means absent from all tracked tables.
function placement(from, pos, team, to, expected = {}, nextName = team) {
  const [tier, division] = from.split('/');
  return { tier, division, data: { pos, team, ...expected }, to, nextName };
}

function season(year, category, tableEntries) {
  return { season: year, source: 'saved-overview', coverage: [category], tests: { tableEntries } };
}

export const seasonPlacements = [
  season(1888, 'inaugural-football-league', [
    placement('tier1', 1, 'Preston North End', 'tier1', { lost: 0 }),
    placement('tier1', 12, 'Stoke', 'tier1'),
  ]),
  season(1891, 'football-alliance-election', [
    placement('tier2', 1, 'Nottingham Forest', 'tier1'),
    placement('tier2', 2, 'Newton Heath', 'tier1'),
    placement('tier2', 3, 'Small Heath', 'tier2'),
  ]),
  season(1957, 'regional-to-national-cutoff', [
    placement('tier3/north', 12, 'Wrexham', 'tier3'),
    placement('tier3/north', 13, 'York City', 'tier4'),
    placement('tier3/south', 12, 'Colchester United', 'tier3'),
    placement('tier3/south', 13, 'Northampton Town', 'tier4'),
  ]),
  season(1983, 'administrative-placement', [
    placement('tier6/isthmian-premier', 14, 'Staines Town', null, { outcomeStatus: 'demoted' }),
    placement('tier6/isthmian-premier', 21, 'Tooting & Mitcham United', 'tier6/isthmian-premier', {
      wasReprieved: true,
    }),
  ]),
  season(1985, 'alliance-conference-boundary', [
    placement('tier5', 20, 'Wycombe Wanderers', 'tier6/isthmian-premier'),
    placement('tier5', 21, 'Dartford', 'tier6/southern-premier'),
    placement('tier5', 22, 'Barrow', 'tier6/northern-premier'),
  ]),
  season(1988, 'club-expulsion', [
    placement('tier5', 22, 'Newport County', null, { outcomeStatus: 'expelled-and-folded' }),
    placement('tier5', 21, 'Weymouth', 'tier6/southern-premier'),
  ]),
  season(1990, 'feeder-club-closure', [
    placement('tier6/northern-premier', 19, 'South Liverpool', null, {
      outcomeStatus: 'resigned-and-folded',
    }),
    placement('tier6/northern-premier', 22, 'Colne Dynamoes', null, { outcomeStatus: 'folded' }),
    placement('tier5', 21, 'Sutton United', 'tier6/isthmian-premier'),
  ]),
  season(1996, 'lateral-feeder-transfer', [
    placement('tier6/southern-premier', 14, 'Gravesend & Northfleet', 'tier6/isthmian-premier', {
      wasPromoted: false,
      wasRelegated: false,
    }),
    placement('tier6/northern-premier', 15, 'Knowsley United', null, { outcomeStatus: 'folded' }),
  ]),
  season(1997, 'administrative-placement', [
    placement('tier5', 8, 'Slough Town', 'tier6/isthmian-premier', { outcomeStatus: 'demoted' }),
    placement('tier6/northern-premier', 2, 'Boston United', 'tier6/southern-premier'),
  ]),
  season(1998, 'administrative-placement', [
    placement('tier5', 19, 'Barrow', 'tier6/northern-premier', { outcomeStatus: 'demoted' }),
    placement('tier6/isthmian-premier', 20, 'Carshalton Athletic', 'tier6/isthmian-premier', {
      wasReprieved: true,
    }),
  ]),
  season(1999, 'parallel-feeder-intake', [
    placement('tier5', 20, 'Welling United', 'tier6/southern-premier'),
    placement('tier5', 21, 'Altrincham', 'tier6/northern-premier'),
    placement('tier5', 22, 'Sutton United', 'tier6/isthmian-premier'),
  ]),
  season(2000, 'lateral-feeder-transfer', [
    placement('tier6/southern-premier', 2, 'Burton Albion', 'tier6/northern-premier', {
      wasPromoted: false,
      wasRelegated: false,
    }),
    placement('tier5', 20, 'Kettering Town', 'tier6/southern-premier'),
  ]),
  season(2001, 'parallel-feeder-intake', [
    placement('tier5', 20, 'Hayes', 'tier6/isthmian-premier'),
    placement('tier5', 21, 'Stalybridge Celtic', 'tier6/northern-premier'),
    placement('tier5', 22, 'Dover Athletic', 'tier6/southern-premier'),
  ]),
  season(2002, 'conference-playoff-intake', [
    placement('tier5', 3, 'Doncaster Rovers', 'tier4', { wasPromoted: true }),
    placement('tier5', 22, 'Kettering Town', 'tier6/isthmian-premier'),
  ]),
  season(2003, 'conference-restructure-and-rename', [
    placement(
      'tier6/isthmian-premier',
      13,
      'Ford United',
      'tier6/south',
      { outcomeStatus: 'restructure-placement' },
      'Redbridge'
    ),
    placement('tier6/isthmian-premier', 9, 'Kettering Town', 'tier6/north', {
      outcomeStatus: 'restructure-placement',
    }),
  ]),
  season(2006, 'club-expulsion', [
    placement('tier6/south', 11, 'Farnborough Town', null, {
      outcomeStatus: 'expelled-and-folded',
    }),
    placement('tier6/south', 21, 'Weston-super-Mare', 'tier6/south', { wasReprieved: true }),
    placement('tier5', 7, 'Gravesend & Northfleet', 'tier5', {}, 'Ebbsfleet United'),
  ]),
  season(2007, 'regional-reassignment', [
    placement('tier6/north', 12, 'Worcester City', 'tier6/south'),
    placement('tier6/north', 10, 'Boston United', null, { outcomeStatus: 'demoted' }),
  ]),
  season(2008, 'regional-club-closure', [
    placement('tier6/south', 11, 'Team Bath', null, { outcomeStatus: 'folded' }),
    placement('tier6/south', 22, 'Fisher Athletic', null, { outcomeStatus: 'folded' }),
    placement('tier5', 22, 'Northwich Victoria', 'tier6/north'),
  ]),
  season(2009, 'club-expulsion', [
    placement('tier5', 24, 'Chester City', null, {
      played: 0,
      points: 0,
      outcomeStatus: 'expelled-and-folded',
    }),
    placement('tier6/south', 20, 'Worcester City', 'tier6/north', { wasReprieved: true }),
    placement('tier5', 1, 'Stevenage Borough', 'tier4', { wasPromoted: true }, 'Stevenage'),
  ]),
  season(2011, 'regional-club-intake', [
    placement('tier5', 22, 'Darlington', null, { outcomeStatus: 'folded' }),
    placement('tier5', 21, 'Hayes & Yeading United', 'tier6/south'),
  ]),
  season(2012, 'regional-reassignment', [
    placement('tier6/north', 17, "Bishop's Stortford", 'tier6/south'),
    placement('tier5', 21, 'Stockport County', 'tier6/north'),
  ]),
  season(2017, 'parallel-national-league-north-south', [
    placement('tier5', 22, 'Torquay United', 'tier6/south'),
    placement('tier5', 23, 'Chester', 'tier6/north'),
    placement('tier6/south', 6, 'Braintree Town', 'tier5', { wasPromoted: true }),
  ]),
];
