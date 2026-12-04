import fs from 'node:fs';
import { buildClubMetadataSeed } from '../data/generate-club-metadata-seed.js';

const readData = (name) =>
  JSON.parse(fs.readFileSync(new URL(`../../data/${name}.json`, import.meta.url), 'utf8'));
const evidence = readData('club-history-evidence');
const { clubs } = readData('club-metadata');

test('each research claim names an existing club and cites evidence for a dated season', () => {
  const clubIds = new Set(Object.values(clubs).map((club) => club.clubId));
  for (const [clubId, events] of Object.entries(evidence)) {
    expect(clubIds.has(clubId)).toBe(true);
    expect(events.length).toBeGreaterThan(0);
    for (const event of events) {
      expect(Number.isInteger(event.season)).toBe(true);
      expect(event.sourceRefs.length).toBeGreaterThan(0);
      for (const ref of event.sourceRefs) {
        expect(new URL(ref.sourceUrl).protocol).toBe('https:');
        expect(ref.notes).toMatch(/\S/);
      }
    }
  }
});

test('Stoke evidence distinguishes liquidation from the observed 1907–08 resignation', () => {
  expect(clubs['stoke city'].history.lifecycleEvents).toContainEqual(
    expect.objectContaining({ type: 'resigned-from-league', season: 1907 })
  );
  for (const type of ['resigned-from-league', 'liquidated']) {
    expect(evidence['stoke-city']).toContainEqual(expect.objectContaining({ type, season: 1907 }));
  }
});

test('an absence between observed stints produces no lifecycle event', () => {
  const table = [{ team: 'Example Town' }];
  const seed = buildClubMetadataSeed({
    seasons: {
      2000: { tier2: { table } },
      2001: { tier2: { table: [{ team: 'Other Town' }] } },
      2002: { tier2: { table } },
    },
  });
  const club = seed['example town'];
  expect(club.derived.coverageGaps).toEqual([{ startSeason: 2001, endSeason: 2001, length: 1 }]);
  expect(club.history.lifecycleEvents).toEqual([]);
});

test('lengthening an observed gap cannot add an event to an existing lineage identity', () => {
  const season = { tier2: { table: [{ team: 'Merthyr Town' }] } };
  const build = (end) =>
    buildClubMetadataSeed({ seasons: { 2020: season, [end]: season } })['merthyr town'];
  const consecutive = build(2021);
  const interrupted = build(2025);
  expect(interrupted.derived.coverageGaps).toEqual([
    { startSeason: 2021, endSeason: 2024, length: 4 },
  ]);
  expect(interrupted.history.lifecycleEvents).toEqual(consecutive.history.lifecycleEvents);
});

test.each([
  ['accrington stanley 1891', 'successor', 'accrington stanley', 'predecessor'],
  ['darlington 1883', 'successor', 'darlington', 'predecessor'],
  ['merthyr tydfil', 'successor', 'merthyr town', 'predecessor'],
  ['gateshead 1899', 'successor', 'gateshead', 'predecessor'],
  ['maidstone united 1897', 'successor', 'maidstone united', 'predecessor'],
  ['newport county 1912', 'successor', 'newport county', 'predecessor'],
  ['wimbledon', 'supporterFounded', 'afc wimbledon', 'formedBySupportersOf'],
  ['wimbledon', 'relocatedTo', 'milton keynes dons', 'relocatedFrom'],
  ['chester city', 'successor', 'chester', 'predecessor'],
  ['moor green', 'mergedInto', 'solihull moors', 'formedFrom'],
  ['solihull borough', 'mergedInto', 'solihull moors', 'formedFrom'],
  ['dagenham', 'mergedInto', 'dagenham and redbridge', 'formedFrom'],
  ['redbridge forest', 'mergedInto', 'dagenham and redbridge', 'formedFrom'],
])('%s links via %s to %s with a matching inverse', (from, direction, to, reverse) => {
  const outgoing = clubs[from].derived.relationships.find((edge) => edge.clubKey === to);
  expect(outgoing).toMatchObject({ direction });
  const incoming = clubs[to].derived.relationships.find((edge) => edge.clubKey === from);
  expect(incoming).toMatchObject({ direction: reverse, relationship: outgoing.relationship });
  expect(incoming.season).toBe(outgoing.season);
});

test.each([
  ['merthyr-tydfil', 'merthyr-town', 'liquidated', 2010],
  ['newport-county-1912', 'newport-county', 'liquidated', 1988],
  ['macclesfield-town', 'macclesfield', 'liquidated', 2020],
  ['gateshead-1899', 'south-shields', 'relocated', 1930],
  ['afc-wimbledon', 'milton-keynes-dons', 'supporterPhoenixFormed', 2002],
])('%s owns the cited event separately from %s', (subject, other, type, season) => {
  const event = expect.objectContaining({ type, season });
  expect(evidence[subject]).toContainEqual(event);
  expect(evidence[other] ?? []).not.toContainEqual(event);
});
