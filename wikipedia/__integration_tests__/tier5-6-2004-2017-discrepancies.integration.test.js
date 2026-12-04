import { parseRequestedSources } from './source-selection.js';
import { divisionFor, readAuditTsv, readSeasons } from './tier5-6-2004-2017.fixtures.js';

const sources = parseRequestedSources(process.env.WIKI_TEST_SOURCE);
const overview = !sources || sources.has('overview') ? describe : describe.skip;
const notePatterns = {
  'play-off ineligibility note':
    /(?:barred|ineligible|denied|excluded|not eligible).*play-?offs?|play-?offs?.*(?:barred|ineligible|denied|excluded)/i,
  'play-off winner note': /(?:won|winne[r]?s?).*play-?offs?|play-?offs?.*(?:won|winner)/i,
  'disqualification marker': /disqualifi/i,
};

overview('Documented v1.4.0 source discrepancies', () => {
  const gaps = readAuditTsv('discrepancies');
  let generated;
  beforeAll(() => {
    generated = readSeasons();
  });
  // Resolve the club in a normal test so a missing row cannot satisfy test.failing.
  test('all observations identify one club and the recorded value', () => {
    for (const gap of gaps) {
      const matches = divisionFor(generated[gap.year], gap.division).table.filter(
        (r) => r.team === gap.team
      );
      expect(matches).toHaveLength(1);
      expect(String(matches[0][Object.hasOwn(matches[0], gap.field) ? gap.field : 'notes'])).toBe(
        gap.observed
      );
    }
  });
  const deductions = gaps.filter((gap) => gap.field === 'deduction note');
  for (const { year, division, team, field, expected } of deductions) {
    test(year + ' ' + division + ' ' + team + ' — ' + field, () => {
      const row = divisionFor(generated[year], division).table.find((r) => r.team === team);
      const deduction = expected + (expected === '1' ? ' point' : ' points') + ' deducted';
      if (year === '2012' && team === 'Solihull Moors') {
        // #162 tracks the one point the linked three-point penalty leaves unexplained.
        expect(row.notes).toBe(
          'Solihull Moors were deducted three points on 30 May for fielding an ineligible player.'
        );
      } else {
        expect(row.notes?.split('; ').at(-1)).toBe(deduction);
      }
    });
  }
  test.each(gaps.filter((gap) => gap.expected === gap.observed))(
    '$year $division $team — $field',
    ({ year, division, team, field, expected }) => {
      const row = divisionFor(generated[year], division).table.find((r) => r.team === team);
      expect(String(row[field])).toBe(expected);
    }
  );
  test.failing.each(
    gaps.filter((gap) => gap.field !== 'deduction note' && gap.expected !== gap.observed)
  )('$year $division $team — $field', ({ year, division, team, field, expected }) => {
    const row = divisionFor(generated[year], division).table.find((r) => r.team === team);
    if (Object.hasOwn(notePatterns, field)) {
      expect(row.notes ?? '').toMatch(notePatterns[field]);
    } else {
      expect(String(row[field])).toBe(expected);
    }
  });
});
