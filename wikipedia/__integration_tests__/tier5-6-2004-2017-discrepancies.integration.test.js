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
  test.each(gaps.filter((gap) => gap.expected === gap.observed))(
    '$year $division $team — $field',
    ({ year, division, team, field, expected }) => {
      const row = divisionFor(generated[year], division).table.find((r) => r.team === team);
      expect(String(row[field])).toBe(expected);
    }
  );
  test.failing.each(gaps.filter((gap) => gap.expected !== gap.observed))(
    '$year $division $team — $field',
    ({ year, division, team, field, expected }) => {
      const row = divisionFor(generated[year], division).table.find((r) => r.team === team);
      if (field === 'deduction note') {
        const words = {
          1: 'one',
          2: 'two',
          3: 'three',
          4: 'four',
          5: 'five',
          6: 'six',
          7: 'seven',
          10: 'ten',
          14: 'fourteen',
          18: 'eighteen',
          25: 'twenty-five',
        };
        expect(row.notes ?? '').toMatch(
          new RegExp(`\\b(?:${expected}|${words[expected]})[- ]points?\\b`, 'i')
        );
      } else if (Object.hasOwn(notePatterns, field)) {
        expect(row.notes ?? '').toMatch(notePatterns[field]);
      } else {
        expect(String(row[field])).toBe(expected);
      }
    }
  );
});
