import fs from 'node:fs';
import { buildClubMetadataSeed } from '../data/generate-club-metadata-seed.js';

function readData(filename) {
  return JSON.parse(fs.readFileSync(new URL(`../../data/${filename}`, import.meta.url), 'utf8'));
}

const evidence = readData('club-name-history-evidence.json');
const metadata = Object.values(readData('club-metadata.json').clubs);

test('every cited period is published on its club ID with the same season bounds', () => {
  expect(
    metadata
      .filter((club) => club.history.nameHistory.length)
      .map((club) => club.clubId)
      .sort()
  ).toEqual(Object.keys(evidence).sort());
  for (const { clubId, history } of metadata) {
    const periods = evidence[clubId] || [];
    expect(history.nameHistory).toHaveLength(periods.length);
    periods.forEach(({ sourceRefs, ...period }, index) => {
      expect(period.name.trim()).toBeTruthy();
      const bounds = [period.startSeason, period.endSeason].filter(Number.isInteger);
      expect(bounds.length).toBeGreaterThan(0);
      expect(bounds).toEqual([...bounds].sort((a, b) => a - b));
      expect(sourceRefs.length).toBeGreaterThan(0);
      const published = history.nameHistory[index];
      expect(published).toMatchObject(period);
      for (const { sourceUrl, notes } of sourceRefs) {
        expect(new URL(sourceUrl).protocol).toMatch(/^https?:$/);
        expect(notes.trim()).toBeTruthy();
        expect(published.notes).toContain(sourceUrl);
        expect(published.notes).toContain(notes);
      }
    });
  }
});

test('separate clubs and coverage gaps supply no name periods', () => {
  const names = [
    'FC Halifax Town',
    'Halifax Town',
    'Leeds City',
    'Leeds United',
    'Burton Albion',
    'Burton Swifts',
    'Burton Wanderers',
    'Burton United',
    'West Ham United',
    'AFC Wimbledon',
  ];
  const tier1 = { table: names.map((team) => ({ team })) };
  const clubs = Object.values(
    buildClubMetadataSeed({ seasons: { 1990: { tier1 }, 2000: { tier1 } } })
  );
  expect(clubs).toHaveLength(names.length);
  for (const club of clubs) expect(club.history.nameHistory).toEqual([]);
});

test('the Wimbledon relocation respects the sidecar boundary and leaves the supporter club separate', () => {
  expect(evidence.wimbledon.map(({ name, endSeason }) => [name, endSeason])).toEqual([
    ['Wimbledon', 2003],
  ]);
  expect(
    evidence['milton-keynes-dons'].map(({ name, startSeason }) => [name, startSeason])
  ).toEqual([['Milton Keynes Dons', 2004]]);
});

test('the intermediate Hartlepool name and the mid-season Swansea rename retain their bounds', () => {
  expect(evidence['hartlepool-united'].map(({ name }) => name)).toEqual([
    'Hartlepools United',
    'Hartlepool',
    'Hartlepool United',
  ]);
  expect(evidence['swansea-city'][0].endSeason).toBe(1969);
  expect(evidence['swansea-city'][1].startSeason).toBe(1969);
});
