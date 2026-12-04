import { describe, test, expect } from '@jest/globals';
import * as cheerio from 'cheerio';
import {
  extractLegendForTable,
  extractLegendSymbols,
  parseLeagueTableRows,
  parseLegendText,
} from '../../parser-core/league-table-parser.js';

describe('league-table-parser', () => {
  test('parses promotion and relegation legend text markers', () => {
    const legend = parseLegendText('(Q) Qualified for play-off group; (P) Promoted; (R) Relegated');

    expect(legend).toEqual({
      Q: { promoted: false, relegated: false },
      P: { promoted: true, relegated: false },
      R: { promoted: false, relegated: true },
    });
  });

  test('extracts legend symbols from a team cell', () => {
    const $ = cheerio.load('<table><tr><td>Oldham (P) (Q, X)</td></tr></table>');
    const symbols = extractLegendSymbols($, $('td'));

    expect(symbols).toEqual(new Set(['P', 'Q', 'X']));
  });

  test('parses table rows with legend, notes, and rowspan carry', () => {
    const html = `
      <table class="wikitable">
        <tr>
          <th>Pos</th>
          <th>Team</th>
          <th>Pld</th>
          <th>Pts</th>
          <th>Notes</th>
        </tr>
        <tr>
          <td>1</td>
          <th scope="row"><a>Top Club</a> <span>(P)</span></th>
          <td>38</td>
          <td>90</td>
          <td>Promotion to division</td>
        </tr>
        <tr>
          <td>2</td>
          <th scope="row"><a>Relegated Club</a> (R)</th>
          <td>38</td>
          <td>30</td>
          <td rowspan="2">Relegated</td>
        </tr>
        <tr>
          <td>3</td>
          <th scope="row"><a>Carrier Club</a> <span>(P/R)</span></th>
          <td>38</td>
          <td>31</td>
          <td></td>
        </tr>
      </table>
      <div class="sports-table-notes">(P) Promoted (R) Relegated</div>
    `;
    const $ = cheerio.load(html);
    const table = $('table.wikitable').first();
    const legend = extractLegendForTable($, table);

    const rows = parseLeagueTableRows($, table, {
      suppressPromotionFlags: false,
      legendMap: legend,
    });

    expect(rows).toHaveLength(3);
    expect(rows[0]).toMatchObject({
      team: 'Top Club',
      pos: 1,
      wasPromoted: true,
      wasRelegated: false,
      notes: 'Promotion to division',
    });
    expect(rows[1]).toMatchObject({
      team: 'Relegated Club',
      pos: 2,
      wasRelegated: true,
      notes: 'Relegated',
    });
    expect(rows[2]).toMatchObject({
      team: 'Carrier Club',
      pos: 3,
      wasRelegated: true,
    });
  });

  test('does not parse points as notes when the standings lack an outcome column', () => {
    // 1979–80 Southern Football League, Southern Division.
    const $ = cheerio.load(`
      <table>
        <tr><th>Pos</th><th>Team</th><th>Pld</th><th>W</th><th>D</th><th>L</th>
          <th>GF</th><th>GA</th><th>GD</th><th>Pts</th></tr>
        <tr><td>1</td><th scope="row">Dorchester Town</th><td>46</td><td>25</td>
          <td>12</td><td>9</td><td>81</td><td>53</td><td>+28</td><td>62</td></tr>
      </table>
    `);
    expect(parseLeagueTableRows($, $('table'))).toEqual([
      expect.objectContaining({ team: 'Dorchester Town', points: 62, notes: null }),
    ]);
  });

  test.each([
    ['No promotion', false, false],
    ['Due to Financial concerns, promotion to the Football Conference was rejected', false, false],
    ['Promotion to the Football Conference', true, false],
    ['Demoted to Division One', false, true],
  ])('parses the movement note "%s"', (note, wasPromoted, wasRelegated) => {
    const $ = cheerio.load(`
      <table><tr><th>Pos</th><th>Team</th><th>Pts</th><th>Notes</th></tr>
        <tr><td>1</td><th scope="row">Club</th><td>54<sup class="reference">[a]</sup></td><td>${note}</td></tr>
      </table>
    `);
    expect(parseLeagueTableRows($, $('table'))[0]).toMatchObject({
      points: 54,
      wasPromoted,
      wasRelegated,
    });
  });

  test('marks reprieved rows from re-election and relegation notes', () => {
    const html = `
      <table class="wikitable">
        <tr><th>Pos</th><th>Team</th><th>Pld</th><th>Pts</th><th>Notes</th></tr>
        <tr><td>21</td><th scope="row">Election FC</th><td>42</td><td>30</td><td>Reprieved from re-election</td></tr>
        <tr><td>22</td><th scope="row">Relegation FC</th><td>42</td><td>28</td><td>Reprieved from relegation</td></tr>
      </table>
    `;
    const $ = cheerio.load(html);

    const rows = parseLeagueTableRows($, $('table.wikitable').first());

    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({
      team: 'Election FC',
      wasReprieved: true,
      wasReElected: false,
    });
    expect(rows[1]).toMatchObject({
      team: 'Relegation FC',
      wasReprieved: true,
      wasRelegated: true,
    });
  });
});

test('attributes a shared footnote to its named clubs and preserves movement flags', () => {
  const $ = cheerio.load(`<table><tr><th>Pos</th><th>Team</th><th>Pts</th><th>Notes</th></tr>
    <tr><td>1</td><td>Town</td><td>40<sup><a href="#shared">a</a></sup></td><td>Club folded</td></tr>
    <tr><td>2</td><td>City</td><td>30</td></tr>
    <tr><td>3</td><td>Other City</td><td>20</td></tr></table>
    <ol><li id="shared">Town were expelled from the league. City were reprieved from relegation.</li>
    <li id="unrelated">Other City were reprieved from relegation.</li></ol>`);
  const [town, city, other] = parseLeagueTableRows($, $('table'));
  expect(town).toMatchObject({
    outcomeStatus: 'expelled-and-folded',
    wasReprieved: false,
    notes: 'Club folded',
  });
  expect(city).toMatchObject({
    outcomeStatus: 'reprieved',
    wasReprieved: true,
    wasRelegated: false,
    notes: expect.stringContaining('City were reprieved'),
  });
  expect(other).toMatchObject({ wasReprieved: false, notes: null });
});

test('preserves both actions in a single named resignation footnote', () => {
  const $ = cheerio.load(`<table><tr><th>Pos</th><th>Team</th><th>Pts</th></tr>
    <tr><td>1</td><td>Athletic</td><td>0<sup><a href="#reason">a</a></sup></td></tr></table>
    <li id="reason">Athletic resigned on 1 March and subsequently folded.</li>`);
  expect(parseLeagueTableRows($, $('table'))[0]).toMatchObject({
    outcomeStatus: 'resigned-and-folded',
    wasRelegated: false,
    wasPromoted: false,
  });
});

describe('row-linked points deductions', () => {
  function standings(note, outcome = 'Qualification for play-offs') {
    const link = '<sup><a href="#cite_note-penalty.1">[a]</a></sup>';
    const $ = cheerio.load(`<title>2012–13 League</title>
      <table><tr><th>Pos</th><th>Team</th><th>Pts</th><th>Notes</th></tr>
      <tr><td>1</td><td>Town</td><td>42${link}${link}</td><td rowspan="2">${outcome}</td></tr>
      <tr><td>2</td><td>City</td><td>41</td></tr></table>
      <li id="cite_note-penalty.1"><span class="reference-text">${note}</span></li>`);
    return parseLeagueTableRows($, $('table'));
  }

  test.each([
    ['Town were deducted four points, later reduced to one on appeal.', 1],
    ['Town were docked three points and a further 3 points.', 6],
    ['Town deducted one point and City deducted three points.', 1],
    ['Town and City were docked five points.', 5],
    ['Town received a 10 point deduction.', 10],
    ['Town were deducted a total of 17 points. They were initially docked six points.', 17],
    ['Town were deducted eight points. They were originally deducted ten points.', 8],
    ['Town were deducted two points with a further two points suspended.', 2],
  ])('%s', (source, expected) => {
    const [town, city] = standings(source);
    expect(town.notes).toBe(
      'Qualification for play-offs; ' +
        expected +
        (expected === 1 ? ' point' : ' points') +
        ' deducted'
    );
    expect(town.points).toBe(42);
    expect(city.notes).toBe('Qualification for play-offs');
  });

  test.each([
    'Town were deducted four points at the start of the following season.',
    'Town received a ten-point deduction. The deduction was applied during the 2013–14 season.',
    '<cite>Town deducted five points</cite>',
  ])('leaves out a citation or penalty for another season: %s', (source) => {
    expect(standings(source, '')[0].notes).toBeNull();
  });

  test('retains a deduction already printed in the outcome column', () => {
    expect(standings('Town were docked 3 points.', '3 points deducted')[0].notes).toBe(
      '3 points deducted'
    );
  });
});

test('preserves the footnote wording when only part of a points difference is explained', () => {
  const source = 'Town were deducted three points for fielding an ineligible player.';
  const $ = cheerio.load(`<title>2012–13 League</title>
    <table><tr><th>Pos</th><th>Team</th><th>Pld</th><th>W</th><th>D</th><th>Pts</th><th>Notes</th></tr>
    <tr><td>9</td><td>Town</td><td>42</td><td>17</td><td>9</td>
    <td>56<sup><a href="#cite_note-a">[a]</a></sup></td><td>Relegated</td></tr></table>
    <li id="cite_note-a"><span class="reference-text">${source}<sup>[6]</sup></span></li>`);
  expect(parseLeagueTableRows($, $('table'))[0]).toMatchObject({
    notes: 'Relegated; ' + source,
    points: 56,
  });
});

test('a shared disqualification footnote overrides only the named play-off winner', () => {
  const $ = cheerio.load(`<table><tr><th>Pos</th><th>Team</th></tr>
    <tr><td>4</td><th scope="row"><a>Swindon Town</a> (O)<sup class="reference"><a href="#decision">[c]</a></sup></th></tr>
    <tr><td>6</td><th scope="row"><a>Sunderland</a> (P)<sup class="reference"><a href="#decision">[c]</a></sup></th></tr></table>
    <li id="decision"><span class="reference-text">Swindon Town were disqualified from promotion
    and Sunderland were promoted in their place.</span></li>`);
  const legendMap = parseLegendText('(O) Play-off winners; (P) Promoted');
  expect(parseLeagueTableRows($, $('table'), { legendMap }).map((row) => row.wasPromoted)).toEqual([
    false,
    true,
  ]);
});

test('top-flight play-off qualification requires a relegation marker to count as relegated', () => {
  const $ = cheerio.load(`<table><tr><th>Pos</th><th>Team</th><th>Notes</th></tr>
    <tr><td>18</td><td><a>Chelsea</a> (R)</td><td rowspan="2">Qualified for Second Division play-offs</td></tr>
    <tr><td>19</td><td><a>Other club</a> (O)</td></tr></table>`);
  const legendMap = parseLegendText('(R) Relegated; (O) Play-off winners');
  const rows = parseLeagueTableRows($, $('table'), { legendMap, suppressPromotionFlags: true });
  expect(rows.map((row) => [row.wasRelegated, row.wasPromoted])).toEqual([
    [true, false],
    [false, false],
  ]);
});
