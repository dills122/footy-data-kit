import {
  createFootballData,
  mergeFootballData,
  normaliseClubsMap,
  upsertSeasonTier,
  setSeasonRecord,
} from '../data/generate-output-files.ts';

test('merges partial datasets in place, normalizing incoming seasons and retaining existing club history', () => {
  const target = createFootballData({
    seasons: { 1900: {} },
    clubs: { alder: { canonicalName: 'Alder', founded: '1895' } },
  });
  const source = {
    metadata: { generator: 'overview' },
    seasons: { 1901: { tier1: { table: [{ team: ' Alder ', points: '8' }] } } },
    clubs: { alder: { canonicalName: 'Alder Town' }, elm: { canonicalName: 'Elm' } },
  };
  expect(mergeFootballData(target, source)).toBe(target);
  expect(target).toMatchObject({
    metadata: source.metadata,
    seasons: { 1900: {}, 1901: { tier1: { table: [{ team: 'Alder', points: 8 }] } } },
    clubs: { alder: { canonicalName: 'Alder Town', founded: '1895' }, elm: source.clubs.elm },
  });
  expect(mergeFootballData(target, {})).toBe(target);
});

test('rejects invalid destinations and invalid incoming standings', () => {
  expect(() => mergeFootballData({}, {})).toThrow(/seasons map/);
  expect(() => setSeasonRecord(null, 1901, {})).toThrow(/FootballData/);
  expect(() => upsertSeasonTier({}, 1901, 'tier1', [])).toThrow(/FootballData/);
  const dataset = createFootballData();
  expect(() => upsertSeasonTier(dataset, 1901, 'tier1', 'invalid')).toThrow(/tierValue/);
  expect(() => upsertSeasonTier(dataset, 1901, 'tier1', [null])).toThrow(/Expected an object/);
  expect(() =>
    upsertSeasonTier(dataset, 1901, 'tier1', [{ team: 'Alder', points: 'ten' }])
  ).toThrow(/numeric value/);
});

test('retains distinct sourced history while dropping duplicate and incomplete observations', () => {
  const membership = { fromSeason: 1900, toSeason: 1902, tiers: ['tier2'] };
  const event = { type: 'renamed', season: 1903, date: '1903-09-01' };
  const absence = { reason: 'suspended', fromSeason: 1908 };
  const oldName = { name: 'Alder FC', startSeason: 1900 };
  const financial = { type: 'administration', startSeason: 1908 };
  const withGaps = (entry) => [null, {}, entry, entry];
  const clubs = normaliseClubsMap({
    bad: null,
    ' ': {},
    alder: {
      history: {
        nameHistory: withGaps(oldName),
        trackedMembership: withGaps(membership),
        lifecycleEvents: [...withGaps(event), { ...event, date: '1903-08-01' }],
        absenceExplanations: [...withGaps(absence), { ...absence, fromSeason: 1906 }],
      },
      financialEvents: withGaps(financial),
    },
  });
  expect(Object.keys(clubs)).toEqual(['alder']);
  expect(clubs.alder.history).toEqual({
    nameHistory: [oldName],
    trackedMembership: [membership],
    lifecycleEvents: [{ ...event, date: '1903-08-01' }, event],
    absenceExplanations: [{ ...absence, fromSeason: 1906 }, absence],
  });
  expect(clubs.alder.financialEvents).toEqual([financial]);
});

test('keeps only complete derived observations and deterministically orders distinct relationships', () => {
  const relation = { clubKey: 'elm', relationship: 'renamed', direction: 'to' };
  const observed = { rawName: 'Alder FC', normalizedName: 'alder fc', seasonsSeen: [1901] };
  const info = { type: 'club-page', sourceUrl: 'https://example.org/alder' };
  const period = { name: 'Alder FC', startSeason: 1900, endSeason: 1903 };
  const gap = { startSeason: 1902, endSeason: 1903, length: 2 };
  const tier = { tierKey: 'tier1', seasons: [1901] };
  const withPartial = (entry) => [null, {}, entry];
  const derived = normaliseClubsMap({
    alder: {
      derived: {
        identitySources: withPartial(info),
        observedNames: withPartial(observed),
        observedNamePeriods: withPartial(period),
        tierSeasons: withPartial(tier),
        coverageGaps: withPartial(gap),
        relationships: [
          ...withPartial(relation),
          relation,
          { ...relation, direction: 'from' },
          { ...relation, relationship: 'merged' },
        ],
      },
    },
  }).alder.derived;
  expect(derived).toMatchObject({
    identitySources: [info],
    observedNames: [{ ...observed, firstSeenSeason: 1901, lastSeenSeason: 1901 }],
    observedNamePeriods: [period],
    tierSeasons: [tier],
    coverageGaps: [gap],
    relationships: [
      { ...relation, relationship: 'merged' },
      { ...relation, direction: 'from' },
      relation,
    ],
  });
});

test('ranks explicit crest priorities first and breaks ties by asset ID before truncating', () => {
  const candidate = (assetId) => ({ assetId, source: 'archive', status: 'needs-review' });
  const first = { ...candidate('z'), priority: 1 };
  const candidates = [
    candidate('e'),
    candidate('d'),
    candidate('c'),
    candidate('b'),
    candidate('a'),
    first,
    first,
    null,
    {},
  ];
  const assets = normaliseClubsMap({
    alder: { assets: { crest: { candidates }, ' ': {}, badge: null } },
  }).alder.assets;
  expect(Object.keys(assets)).toEqual(['crest']);
  expect(assets.crest.candidates.map((x) => x.assetId)).toEqual(['z', 'a', 'b', 'c', 'd']);
});
