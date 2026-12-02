import {
  getWikipediaLowerTierSourceTableProfile,
  getWikipediaLowerTierCompetitionSourceSlugs,
  getWikipediaLeagueLevelRule,
  getWikipediaCanonicalLeagueLabel,
  getWikipediaLeagueStructureSpecialCases,
  isWikipediaWarSuspensionYear,
  getWikipediaWarSuspensionLabel,
  resolveWikipediaDatasetPath,
  inferEnglishLeagueTier,
} from '../config.js';

test('unknown seasons and labels yield no source or historical classification', () => {
  expect(getWikipediaLowerTierCompetitionSourceSlugs(NaN)).toEqual([]);
  expect(getWikipediaLeagueLevelRule('  ', 1992)).toBeNull();
  expect(getWikipediaCanonicalLeagueLabel(NaN, 1)).toBeNull();
  expect(getWikipediaLeagueStructureSpecialCases(NaN)).toEqual([]);
  expect(isWikipediaWarSuspensionYear(NaN)).toBe(false);
  expect(getWikipediaWarSuspensionLabel(NaN)).toBeNull();
  expect(() => resolveWikipediaDatasetPath('unlisted')).toThrow(
    'Unknown Wikipedia dataset source "unlisted"'
  );
});

test('a title-independent source rule still observes its configured season range', () => {
  const table = { title: 'Final standings' };
  const source = {
    levels: [6],
    targetTables: [{ startSeason: 1980, endSeason: 1989, divisionKey: 'south' }],
  };
  expect(getWikipediaLowerTierSourceTableProfile(source, table, 1980)).toMatchObject({
    level: 6,
    divisionKey: 'south',
    title: 'Final standings',
  });
  expect(getWikipediaLowerTierSourceTableProfile(source, table, 1990)).toBeNull();
  expect(getWikipediaLowerTierSourceTableProfile({}, table, 1980)).toBeNull();
  expect(getWikipediaLowerTierSourceTableProfile(source, null, 1980)).toBeNull();
});

test.each([
  ['First Division', 1991, 1],
  ['Second Division', 1991, 2],
  ['Third Division', 1991, 3],
  ['Fourth Division', 1991, 4],
  ['First Division', 1993, 2],
  ['League Two', 2005, 4],
])('assigns %s in %i to tier %i', (name, year, level) => {
  expect(inferEnglishLeagueTier(name, year)).toBe(level);
});
