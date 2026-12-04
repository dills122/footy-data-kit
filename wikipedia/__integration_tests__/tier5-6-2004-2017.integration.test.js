import { dirname, join } from 'node:path';
import { resolveWikipediaDatasetPath } from '../config.js';
import { parseRequestedSources } from './source-selection.js';
import { divisionFor, readAuditTsv, readSeasons } from './tier5-6-2004-2017.fixtures.js';

const sources = parseRequestedSources(process.env.WIKI_TEST_SOURCE);
const overview = !sources || sources.has('overview') ? describe : describe.skip;
const seasons = Array.from({ length: 13 }, (_, i) => 2004 + i);
const numeric = [
  'pos',
  'played',
  'won',
  'drawn',
  'lost',
  'goalsFor',
  'goalsAgainst',
  'goalDifference',
  'points',
];

overview('Pinned competition standings', () => {
  const rows = readAuditTsv('rows');
  const tables = readAuditTsv('sources');
  const gaps = readAuditTsv('discrepancies');
  let generated;
  beforeAll(() => {
    generated = readSeasons();
  });

  test.each(seasons)('%i all divisions, rows, fields and movement lists', (year) => {
    const season = generated[year];
    const divisions = tables.filter((t) => Number(t.year) === year);
    expect(divisions.map((t) => t.division)).toEqual(['national', 'north', 'south']);
    const group = year < 2015 ? 'conference-north-south' : 'national-league-north-south';
    const slug = new URL(divisions[0].permalink).searchParams.get('title');
    const common = {
      source: 'wikipedia-overview',
      sourceUrl: 'https://en.wikipedia.org/wiki/' + slug,
      seasonSlug: slug,
      tableCount: 3,
    };
    expect(season.tier6).toMatchObject({
      season: year,
      table: [],
      metadata: {
        ...common,
        tierKey: 'tier6',
        leagueLevel: 6,
        structure: 'parallel-leagues',
        parallelGroup: group,
        divisionCount: 2,
      },
    });
    expect(season.tier6.divisions.map((d) => d.metadata.divisionKey)).toEqual(['north', 'south']);
    for (const { division, title, leagueId } of divisions) {
      const entry = divisionFor(season, division);
      const regional = division !== 'national';
      expect(entry.season).toBe(year);
      expect(entry.metadata).toEqual({
        ...common,
        title,
        leagueId,
        tableIndex: 0,
        structure: 'single-league',
        leagueLevel: regional ? 6 : 5,
        tierKey: regional ? 'tier6' : 'tier5',
        ...(regional && { divisionKey: division, parallelGroup: group }),
      });
      const expected = rows.filter((r) => Number(r.year) === year && r.division === division);
      expect(entry.table).toHaveLength(expected.length);
      const promoted = [];
      const relegated = [];
      for (const [i, ref] of expected.entries()) {
        const actual = entry.table[i];
        const wasPromoted = ref.markers.includes('P');
        const wasRelegated =
          ref.markers.includes('R') || /^repr(?:ie|i)ved from relegation/i.test(ref.tableNote);
        if (wasPromoted) promoted.push(ref.team);
        if (wasRelegated) relegated.push(ref.team);
        const fields = {
          team: ref.team,
          ...Object.fromEntries(numeric.map((key) => [key, Number(ref[key])])),
          goalAverage: null,
          wasPromoted,
          wasRelegated,
          wasReElected: false,
          isExpansionTeam: false,
          wasReprieved: ref.outcomeStatus === 'reprieved',
          outcomeStatus: ref.outcomeStatus === '-' ? null : ref.outcomeStatus,
        };
        const issues = gaps.filter(
          (g) => g.year === ref.year && g.division === division && g.team === ref.team
        );
        for (const gap of issues) {
          // Keep all other fields live. A repaired field triggers its own unexpected pass.
          if (Object.hasOwn(fields, gap.field)) {
            const observed = ['null', 'false', 'true'].includes(gap.observed)
              ? JSON.parse(gap.observed)
              : gap.observed;
            expect([fields[gap.field], observed]).toContain(actual[gap.field]);
            delete fields[gap.field];
          }
        }
        expect(actual).toMatchObject(fields);
        const outcome = ref.tableNote === '-' ? null : ref.tableNote;
        // #162 tracks the unexplained fourth point in Solihull's arithmetic.
        const partial = ref.year === '2012' && ref.team === 'Solihull Moors';
        const penalty = Number(ref.deduction);
        const deduction = partial
          ? ref.footnotes
          : penalty
            ? penalty + (penalty === 1 ? ' point' : ' points') + ' deducted'
            : null;
        if (!outcome && ref.outcomeStatus === 'reprieved') {
          expect(actual.notes).toMatch(/repriev/i);
          if (deduction) expect(actual.notes).toContain(deduction);
        } else {
          expect(actual.notes).toBe([outcome, deduction].filter(Boolean).join('; ') || null);
        }
        if (ref.markers.includes('C')) expect(actual.pos).toBe(1);
        if (ref.markers.includes('O')) expect(actual.notes).toMatch(/play-offs/);
        if (Number(ref.deduction) && actual.played)
          expect(3 * actual.won + actual.drawn - actual.points).toBe(penalty + (partial ? 1 : 0));
      }
      expect(entry.promoted).toEqual(promoted);
      expect(entry.relegated).toEqual(relegated);
    }
    for (const key of ['promoted', 'relegated'])
      expect(season.tier6[key]).toEqual(season.tier6.divisions.flatMap((d) => d[key]));
  });

  const overviewPath = resolveWikipediaDatasetPath('overview');
  const combined = join(dirname(overviewPath), 'all-seasons.json');
  test.each([
    overviewPath.replace('.json', '.min.json'),
    combined,
    combined.replace('.json', '.min.json'),
  ])('%s agrees with audited tiers', (path) => {
    const copy = readSeasons(path);
    for (const year of seasons)
      for (const key of ['tier5', 'tier6']) expect(copy[year][key]).toEqual(generated[year][key]);
  });
});
