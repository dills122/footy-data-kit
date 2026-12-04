import { readFileSync } from 'node:fs';

const { clubs } = JSON.parse(
  readFileSync(new URL('../../data/club-metadata.json', import.meta.url), 'utf8')
);
const records = Object.values(clubs);
const latestSeason = Math.max(...records.map(({ derived }) => derived.lastSeenSeason));

describe('published club metadata', () => {
  test('preferred crests resolve to usable assets or explicitly marked placeholders', () => {
    for (const { assets } of records) {
      const { status, candidates = [], preferred } = assets.crest;
      if (status === 'usable' || status === 'placeholder') {
        const selected = candidates.find(({ assetId }) => assetId === preferred);
        expect(selected).toMatchObject({ status });
        if (status === 'placeholder') {
          expect(selected).toMatchObject({ source: 'generated-placeholder', placeholder: true });
        }
      } else {
        expect(preferred == null).toBe(true);
        if (status === 'restricted') {
          expect(candidates.some((candidate) => candidate.status === 'restricted')).toBe(true);
        }
      }
    }
    expect(clubs.hounslow.assets.crest).toEqual({ status: 'needs-more-research' });
  });

  test('Sunday league placement and withdrawal evidence retain their season limits', () => {
    expect(clubs['leigh genesis'].status).toMatchObject({
      current: 'active',
      reason: 'not-in-tracked-leagues',
      reasonLabel: expect.stringContaining(
        'Warrington Sunday Football League Premier Division in 2025–26'
      ),
    });
    expect(clubs['willenhall town'].status).toMatchObject({
      current: 'historical',
      reason: 'resigned',
      reasonLabel: expect.stringContaining('competitive return through 2025–26 is unverified'),
    });
  });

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
