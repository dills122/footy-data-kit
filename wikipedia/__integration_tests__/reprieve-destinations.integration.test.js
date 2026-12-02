import { readFileSync } from 'node:fs';
import { resolveWikipediaDatasetPath } from '../config.js';
import { parseRequestedSources } from './source-selection.js';

const sources = parseRequestedSources(process.env.WIKI_TEST_SOURCE);
const describeOverview = !sources || sources.has('overview') ? describe : describe.skip;

describeOverview('Saved reprieve rows and next-season destinations', () => {
  let seasons;
  beforeAll(() => {
    seasons = JSON.parse(readFileSync(resolveWikipediaDatasetPath('overview'), 'utf8')).seasons;
  });

  function division(year, key) {
    return key === 'national'
      ? seasons[year].tier5
      : seasons[year].tier6.divisions.find((entry) => entry.metadata.divisionKey === key);
  }

  test.each([
    // 2004–05 revision 1379544982: Northwich Victoria's ground demotion reprieved Forest Green;
    // Hornchurch folding reprieved Maidenhead. Only Maidenhead has an explicit relegation note.
    [2004, 'Forest Green Rovers', 'national', false, true, 'national'],
    [2004, 'Maidenhead United', 'south', true, true, 'south'],
    // 2018–19 revision 1374529061 and 2019–20 revision 1384763339.
    [2018, 'Aldershot Town', 'national', false, true, 'national'],
    [2018, 'Gateshead', 'national', true, false, 'north'],
  ])(
    '%i %s flags, relegation list and destination',
    (year, team, from, relegated, reprieved, to) => {
      const tier = division(year, from);
      expect(tier.table.find((row) => row.team === team)).toMatchObject({
        wasRelegated: relegated,
        wasReprieved: reprieved,
        outcomeStatus: reprieved ? 'reprieved' : null,
      });
      expect(tier.relegated.includes(team)).toBe(relegated);
      expect(division(year + 1, to).table.map((row) => row.team)).toContain(team);
    }
  );
});
