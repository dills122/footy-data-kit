import { readFileSync } from 'node:fs';
import { buildClubMetadataLookup } from '../data/club-metadata-lookup.js';

const { clubs } = JSON.parse(
  readFileSync(new URL('../../data/club-metadata.json', import.meta.url), 'utf8')
);
const lookup = buildClubMetadataLookup(clubs);
const ids = (name, year) => lookup.findByAlias(name, year).map((club) => club.clubId);

test.each([
  ['Accrington Stanley', 'accrington-stanley-1891', 1961, 'accrington-stanley', 1991],
  ['Chester', 'chester-city', 1981, 'chester', 2012],
  ['Darlington', 'darlington-1883', 2009, 'darlington', 2010],
  ['Gateshead', 'gateshead-1899', 1959, 'gateshead', 1979],
  ['Hastings United', 'hastings-united-1948', 1984, 'hastings-united', 2002],
  ['Maidstone United', 'maidstone-united-1897', 1992, 'maidstone-united', 2015],
  ['Newport County', 'newport-county-1912', 1987, 'newport-county', 1988],
  ['South Shields', 'gateshead-1899', 1929, 'south-shields', 2023],
])(
  '%s retains both owners and resolves the boundary observations',
  (name, oldId, last, newId, first) => {
    expect(ids(name).sort()).toEqual([oldId, newId].sort());
    expect(ids(name, last)).toEqual([oldId]);
    expect(ids(name, first)).toEqual([newId]);
    if (first > last + 1) expect(ids(name, last + 1)).toEqual([]);
  }
);

test('lookup follows observations for the spelling, including gaps within a club’s coverage', () => {
  expect(ids('  SOUTH SHIELDS ', 1930)).toEqual([]);
  expect(ids('Gateshead', 1939)).toEqual([]);
  expect(ids('unknown club')).toEqual([]);
});

const external = [
  ['bangor-city', 'bangor city 1876', 'Bangor_1876_F.C.'],
  ['bromsgrove-rovers', 'bromsgrove sporting', 'Bromsgrove_Sporting_F.C.'],
  ['east-thurrock-united', 'east thurrock community', 'East_Thurrock_United_F.C.'],
  ['eastwood-town', 'eastwood cfc', 'Eastwood_C.F.C.'],
  ['fisher-athletic', 'fisher', 'Fisher_F.C.'],
  ['hinckley-united', 'hinckley afc', 'Hinckley_A.F.C.'],
  ['ilkeston-town', 'ilkeston fc', 'Ilkeston_F.C.'],
  ['ilkeston-town', 'ilkeston town 2017', 'Ilkeston_Town_F.C.'],
  ['runcorn-fc-halton', 'runcorn linnets', 'Runcorn_Linnets_F.C.'],
  ['rushden-and-diamonds', 'afc rushden and diamonds', 'AFC_Rushden_%26_Diamonds'],
];

test.each(external)('%s exposes cited text for %s', (sourceId, key, page) => {
  const edge = lookup.byId.get(sourceId).derived.relationships.find((e) => e.clubKey === key);
  const target = lookup.resolveRelationship(edge);
  expect(target.kind).toBe('text');
  expect(target.text).toBe(edge.label);
  expect(target.text).toBeTruthy();
  expect(target.sourceRefs.map((ref) => ref.sourceUrl)).toContain(
    `https://en.wikipedia.org/wiki/${page}`
  );
});

test('every other relationship navigates to the record at its exact map key', () => {
  for (const club of Object.values(clubs)) {
    expect(lookup.byId.get(club.clubId)).toBe(club);
    for (const edge of club.derived.relationships ?? []) {
      if (external.some(([id, key]) => id === club.clubId && key === edge.clubKey)) continue;
      const target = lookup.resolveRelationship(edge);
      expect(target.kind).toBe('internal');
      expect(target.club).toBeDefined();
      expect(target.club).toBe(clubs[edge.clubKey]);
    }
  }
});

test('ID and map-key lookups remain independent when their namespaces overlap', () => {
  const first = { clubId: 'shared', canonicalName: 'First' };
  const second = { clubId: 'second', canonicalName: 'Second' };
  const index = buildClubMetadataLookup({ first, shared: second });
  expect(index.byId.get('shared')).toBe(first);
  expect(index.resolveRelationship({ clubKey: 'shared' }).club).toBe(second);
  expect(index.resolveRelationship({ clubKey: 'second' })).toEqual({
    kind: 'text',
    text: 'second',
    sourceRefs: [],
  });
});
