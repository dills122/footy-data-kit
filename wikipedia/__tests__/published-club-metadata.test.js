import { readFileSync } from 'node:fs';

const { clubs } = JSON.parse(
  readFileSync(new URL('../../data/club-metadata.json', import.meta.url), 'utf8')
);
const records = Object.values(clubs);
const latestSeason = Math.max(...records.map(({ derived }) => derived.lastSeenSeason));

describe('published club metadata', () => {
  test('club IDs are unique across map keys', () => {
    const ids = records.map(({ clubId }) => clubId);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test.each(records)('$clubId has distinct aliases within its record', ({ derived }) => {
    expect(new Set(derived.aliases).size).toBe(derived.aliases.length);
  });

  test.each(records)(
    '$clubId membership agrees with observed coverage',
    ({ status, history, derived }) => {
      const observed = [];
      for (const stint of history.trackedMembership) {
        const end = stint.toSeason ?? latestSeason;
        expect(end).toBeGreaterThanOrEqual(stint.fromSeason);
        expect(end).toBeLessThanOrEqual(latestSeason);
        const tiers = derived.tierSeasons
          .filter(({ seasons }) => seasons.some((year) => year >= stint.fromSeason && year <= end))
          .map(({ tierKey }) => tierKey);
        expect([...stint.tiers].sort()).toEqual(tiers.sort());
        for (let year = stint.fromSeason; year <= end; year++) observed.push(year);
      }
      expect(observed).toEqual(derived.seasonsSeen);
      expect(derived.totalSeasonsSeen).toBe(observed.length);
      expect([derived.firstSeenSeason, derived.lastSeenSeason]).toEqual([
        observed[0],
        observed.at(-1),
      ]);
      expect([status.trackedFromSeason, status.trackedToSeason ?? latestSeason]).toEqual([
        observed[0],
        observed.at(-1),
      ]);
    }
  );
});
