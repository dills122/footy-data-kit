import { auditedNotes } from './audited-deductions.fixtures.js';
import { readFileSync } from 'node:fs';
import { resolveWikipediaDatasetPath } from '../config.js';
import { parseRequestedSources } from './source-selection.js';

// Each block is the first standings table on the linked competition revision.
// Points are the published totals after deductions. Outcomes include playoff winners.
const fixture = readFileSync(
  new URL('./fixtures/tier5-level6-1990-2004.tsv', import.meta.url),
  'utf8'
);
const tables = new Map(
  fixture
    .trim()
    .split('\n\n')
    .map((block) => {
      const [source, , ...lines] = block.split('\n');
      const rows = lines.map((line) => {
        const [pos, team, pld, w, d, l, gf, ga, gd, pts, outcome, notes = null] = line.split('\t');
        return {
          standing: {
            pos: Number(pos),
            team,
            notes,
            played: Number(pld),
            won: Number(w),
            drawn: Number(d),
            lost: Number(l),
            goalsFor: Number(gf),
            goalsAgainst: Number(ga),
            goalDifference: Number(gd),
            points: Number(pts),
          },
          outcome,
        };
      });
      return [new URL(source).searchParams.get('title'), rows];
    })
);

const leagues = [
  ['Football_Conference', 'Football Conference'],
  ['Northern_Premier_League', 'Northern Premier League Premier Division', 'northern-premier'],
  ['Southern_Football_League', 'Southern Football League Premier Division', 'southern-premier'],
  ['Isthmian_League', 'Isthmian League Premier Division', 'isthmian-premier'],
];
const requested = parseRequestedSources(process.env.WIKI_TEST_SOURCE);
const overview = !requested || requested.has('overview') ? describe : describe.skip;
overview('Saved tier 5 and level 6 competition tables', () => {
  let seasons;
  beforeAll(() => {
    seasons = JSON.parse(readFileSync(resolveWikipediaDatasetPath('overview'), 'utf8')).seasons;
  });

  for (let year = 1990; year <= 2003; year++) {
    const seasonLabel = year + '–' + (year === 1999 ? '2000' : String(year + 1).slice(-2));
    const division = (index) =>
      index === 0 ? seasons[year].tier5 : seasons[year].tier6.divisions[index - 1];
    test(seasonLabel + ' feeder group', () => {
      const { tier6 } = seasons[year];
      expect(tier6.metadata).toMatchObject({
        tierKey: 'tier6',
        leagueLevel: 6,
        structure: 'parallel-leagues',
        parallelGroup: 'pre-2004-conference-feeders',
        divisionCount: 3,
      });
      expect(tier6.divisions.map((entry) => entry.metadata.divisionKey)).toEqual(
        leagues.slice(1).map(([, , key]) => key)
      );
      for (const field of ['promoted', 'relegated']) {
        expect(tier6[field]).toEqual(tier6.divisions.flatMap((entry) => entry[field]));
      }
    });
    leagues.forEach(([competition, title], index) => {
      const slug = seasonLabel + '_' + competition;
      const rows = tables.get(slug);
      const denied = rows
        .filter((row) => row.outcome === 'denied-promotion')
        .map((row) => row.standing.team);
      test(slug, () => {
        const entry = division(index);
        expect(entry.metadata).toMatchObject({
          seasonSlug: slug,
          sourceUrl: 'https://en.wikipedia.org/wiki/' + slug,
          title,
          leagueLevel: index === 0 ? 5 : 6,
          tierKey: index === 0 ? 'tier5' : 'tier6',
        });
        expect(entry.table).toHaveLength(rows.length);
        const promoted = [];
        const relegated = [];
        rows.forEach(({ standing, outcome }, rowIndex) => {
          const wasPromoted = outcome === 'promoted';
          // The published contract retains the relegation flag on reprieves.
          const wasRelegated = ['relegated', 'demoted', 'reprieved'].includes(outcome);
          const outcomeStatus = [
            'demoted',
            'reprieved',
            'folded',
            'resigned',
            'resigned-and-folded',
            'restructure-placement',
          ].includes(outcome)
            ? outcome
            : null;
          expect(entry.table[rowIndex]).toMatchObject({
            ...standing,
            notes: auditedNotes(
              year,
              index === 0 ? 5 : 6,
              entry.metadata.divisionKey,
              standing.team,
              standing.notes
            ),
            wasRelegated,
            wasReprieved: outcome === 'reprieved',
            outcomeStatus,
            wasPromoted,
          });
          if (wasPromoted) promoted.push(standing.team);
          if (wasRelegated) relegated.push(standing.team);
        });
        expect(entry.promoted).toEqual(promoted);
        expect(entry.relegated).toEqual(relegated);
      });
      for (const team of denied) {
        test(slug + ' promotion flag for ' + team, () => {
          const row = division(index).table.find((r) => r.team === team);
          expect(row.wasPromoted).toBe(false);
        });
        test(slug + ' promotion list excludes ' + team, () => {
          expect(division(index).promoted).not.toContain(team);
        });
      }
    });
  }
});
