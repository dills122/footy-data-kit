import { readFileSync } from 'node:fs';
import { tables } from './tier3-4-second-pass.fixtures.js';

const { seasons } = JSON.parse(
  readFileSync(new URL('../../data-output/all-seasons.json', import.meta.url), 'utf8')
);

test('1957–58 regional placements lead to the national Third and Fourth Divisions', () => {
  const regional = tables.filter((t) => t.year === 1957);
  const third = seasons[1958].tier3.table.map((r) => r.team);
  const fourth = seasons[1958].tier4.table.map((r) => r.team);
  expect(fourth.slice().sort()).toEqual(
    regional.flatMap((t) => t.rows.slice(12).map((r) => r.team)).sort()
  );
  for (const table of regional) {
    expect(third).toEqual(expect.arrayContaining(table.rows.slice(1, 12).map((r) => r.team)));
    expect(third).not.toContain(table.rows[0].team);
  }
});

// Amounts are from the named clubs' competition footnotes, including the
// awarded points for Scunthorpe's unplayed fixture against Exeter in 1973–74.
const adjustments = [
  [1926, 3, 'Stockport County', -2],
  [1967, 3, 'Peterborough United', -19],
  [1973, 4, 'Newport County', -1],
  [1973, 4, 'Scunthorpe United', 2],
  [1981, 3, 'Bristol Rovers', -2],
  [1981, 4, 'Mansfield Town', -2],
  [1982, 4, 'Blackpool', -2],
  [1987, 4, 'Tranmere Rovers', -2],
  [1987, 4, 'Halifax Town', -1],
  [1996, 4, 'Brighton & Hove Albion', -2],
  [1997, 4, 'Leyton Orient', -3],
  [2000, 4, 'Chesterfield', -9],
  [2002, 4, 'Boston United', -4],
  [2004, 3, 'Wrexham', -10],
  [2004, 4, 'Cambridge United', -10],
  [2005, 4, 'Bury', -1],
  [2006, 3, 'Rotherham United', -10],
  [2006, 4, 'Boston United', -10],
  [2007, 3, 'Leeds United', -15],
  [2007, 3, 'AFC Bournemouth', -10],
  [2007, 3, 'Luton Town', -10],
  [2007, 4, 'Rotherham United', -10],
  [2008, 3, 'Stockport County', -10],
  [2008, 4, 'Darlington', -10],
  [2008, 4, 'Rotherham United', -17],
  [2008, 4, 'Bournemouth', -17],
  [2008, 4, 'Luton Town', -30],
  [2009, 3, 'Southampton', -10],
  [2009, 3, 'Hartlepool United', -3],
  [2010, 3, 'Plymouth Argyle', -10],
  [2010, 4, 'Torquay United', -1],
  [2010, 4, 'Hereford United', -3],
  [2011, 4, 'Port Vale', -10],
  [2012, 3, 'Coventry City', -10],
  [2012, 3, 'Portsmouth', -10],
  [2013, 3, 'Coventry City', -10],
  [2013, 4, 'AFC Wimbledon', -3],
  [2015, 3, 'Bury', -3],
  [2019, 3, 'Bolton Wanderers', -12],
  [2019, 3, 'Bury', -12],
  [2019, 4, 'Macclesfield Town', -17],
  [2023, 3, 'Wigan Athletic', -8],
  [2023, 3, 'Reading', -6],
  [2023, 4, 'Morecambe', -3],
];

test('net points adjustments across all tier 3 and 4 standings', () => {
  const actual = [];
  for (const [season, record] of Object.entries(seasons)) {
    const year = Number(season);
    for (const level of [3, 4]) {
      const tier = record['tier' + level];
      if (!tier) continue;
      for (const division of tier.divisions || [tier]) {
        for (const { team, points, won, drawn } of division.table) {
          const adjustment = points - (year < 1981 ? 2 : 3) * won - drawn;
          if (adjustment) actual.push([year, level, team, adjustment]);
        }
      }
    }
  }
  expect(actual).toEqual(adjustments);
});
