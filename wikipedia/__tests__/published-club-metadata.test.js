import { readFileSync } from 'node:fs';

import { getTierTable } from '../data/season-rules.ts';

const { clubs, metadata } = JSON.parse(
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

  test('membership-derived active statuses trace to a named row in a cited horizon table', () => {
    const { seasons } = JSON.parse(
      readFileSync(new URL('../../data-output/all-seasons.json', import.meta.url), 'utf8')
    );
    const horizon = Math.max(...Object.keys(seasons).map(Number));
    const observed = records.filter(({ status }) => status.current === 'active' && !status.reason);
    expect(observed.length).toBeGreaterThan(0);
    for (const { status, history, derived } of observed) {
      expect(status.sourceRefs ?? []).toHaveLength(0);
      expect(history.trackedMembership.at(-1)).toMatchObject({ basis: 'observed', toSeason: null });
      expect(derived.lastSeenSeason).toBe(horizon);
      const tiers = derived.tierSeasons.filter(({ seasons }) => seasons.includes(horizon));
      expect(tiers.length).toBeGreaterThan(0);
      const names = derived.observedNames.filter(({ seasonsSeen }) =>
        seasonsSeen.includes(horizon)
      );
      for (const { tierKey } of tiers) {
        const tier = seasons[horizon][tierKey];
        expect(tier.metadata.sourceUrl).toMatch(/^https?:\/\//);
        expect(
          getTierTable(tier).some(({ team }) => names.some(({ rawName }) => rawName === team))
        ).toBe(true);
      }
    }
  });

  test.each([
    ['not-re-elected', 'notReElected'],
    ['resigned-from-league', 'resigned'],
  ])('consumer searches include both %s and %s', (first, second) => {
    const types = new Set([first, second]);
    const matches = records
      .flatMap(({ history }) => history.lifecycleEvents ?? [])
      .filter((event) => types.has(event.type));
    expect(new Set(matches.map((event) => event.type))).toEqual(types);
    for (const event of matches) {
      expect(event.sourceRefs.some((ref) => /^https?:\/\//.test(ref.sourceUrl))).toBe(true);
    }
  });

  test('published provenance resolves from the repository root', () => {
    expect(metadata.sourceFiles).toEqual([
      'data-output/all-seasons.json',
      'data/club-name-history-evidence.json',
      'data/club-metadata.json',
    ]);
    expect(metadata.buildOptions.input).toBe(metadata.sourceFiles.at(-1));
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
