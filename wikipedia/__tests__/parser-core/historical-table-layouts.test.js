import { load } from 'cheerio';
import { parseLeagueTableRows } from '../../parser-core/league-table-parser.js';
import { findLeagueSectionHeading } from '../../parser-core/wiki-overview-parser.ts';

test.each([
  ["Men's football", 'Final standings', 'Final standings'],
  ['League competitions', 'The Football League', 'The Football League'],
  ['The Football League', 'Final standings', 'Final standings'],
  ['Senior league table', 'Final tables', 'Final tables'],
])('selects the standings section from "%s" and "%s"', (first, second, expected) => {
  const $ = load('<h2></h2><h2>' + first + '</h2><h2>' + second + '</h2>');
  expect(findLeagueSectionHeading($).text()).toBe(expected);
});

test('ignores repeated column headings and reads outcome notes after points', () => {
  const $ = load(
    '<table><tr><th>Pos</th><th>Club</th><th>Pts</th><th>Decision</th></tr><tr><th colspan="4">Northern section</th></tr><tr><td>Pos</td><td>Club</td><td>Pts</td><td>Decision</td></tr><tr><td>1</td><td>Albion</td><td>N/A</td><td>Promoted</td></tr></table>'
  );
  expect(parseLeagueTableRows($, $('table'))).toEqual([
    expect.objectContaining({ team: 'Albion', points: null, notes: 'Promoted', wasPromoted: true }),
  ]);
});
