import { auditedNotes } from './audited-deductions.fixtures.js';
import { readFileSync } from 'node:fs';
import { buildWikipediaArticleUrl, resolveWikipediaDatasetPath } from '../config.js';

// Each block starts with a Wikipedia page slug and revision ID (Special:PermanentLink/<ID>).
// The remaining tab-separated columns are position, team, wins, draws, final points and
// optional movement/qualification text. Shared source cells are repeated on each affected row.
const fixture = readFileSync(
  new URL('./fixtures/tier5-level6-1979-1990.txt', import.meta.url),
  'utf8'
);
const tables = new Map(
  fixture
    .trim()
    .split('\n\n')
    .map((block) => {
      const [header, ...lines] = block.split('\n');
      const [slug] = header.split('\t');
      const rows = lines.map((line) => {
        const [pos, team, won, drawn, points, notes = null] = line.split('\t');
        return {
          pos: Number(pos),
          team,
          won: Number(won),
          drawn: Number(drawn),
          points: Number(points),
          notes,
        };
      });
      return [slug, rows];
    })
);

const sourceStatuses = new Map([
  ['resigned to the wessex league', 'resigned'],
  ['reprieved from relegation', 'reprieved'],
  ['demoted to division one', 'demoted'],
  ['demoted to the southern league premier division', 'demoted'],
  ['club expelled and folded', 'expelled-and-folded'],
  ['club folded', 'folded'],
]);

function checkTable(division, year, competition, level, title) {
  const slug = year + '–' + String(year + 1).slice(-2) + '_' + competition.replaceAll(' ', '_');
  expect(division.metadata).toMatchObject({
    title,
    seasonSlug: slug,
    sourceUrl: buildWikipediaArticleUrl(slug),
    leagueLevel: level,
    tierKey: 'tier' + level,
  });
  const rows = tables.get(slug);
  expect(rows).toBeDefined();
  expect(division.table).toHaveLength(rows.length);
  for (const [index, source] of rows.entries()) {
    const { notes, points, ...standing } = source;
    const row = division.table[index];
    const reprieved = notes?.startsWith('Reprieved') ?? false;
    expect(row).toMatchObject({
      ...standing,
      points,
      // Relegation reprieves retain both flags in the published data contract.
      wasRelegated: /^(Relegat|Demoted|Reprieved from relegation)/i.test(notes),
      notes: auditedNotes(year, level, division.metadata.divisionKey, standing.team, notes),
      wasPromoted: /^Promot/.test(notes),
      wasReprieved: reprieved,
      outcomeStatus: sourceStatuses.get(notes?.toLowerCase()) ?? null,
    });
  }
  expect(division.promoted).toEqual(
    division.table.filter((row) => row.wasPromoted).map((row) => row.team)
  );
  expect(division.relegated).toEqual(
    division.table.filter((row) => row.wasRelegated).map((row) => row.team)
  );
}

describe('saved tier-five and level-six competition tables', () => {
  let seasons;
  beforeAll(() => {
    seasons = JSON.parse(readFileSync(resolveWikipediaDatasetPath('overview'), 'utf8')).seasons;
  });
  test.each(Array.from({ length: 11 }, (_, index) => 1979 + index))(
    '%i competition standings and outcomes',
    (year) => {
      const { tier5, tier6 } = seasons[year];
      const national = year < 1986 ? 'Alliance Premier League' : 'Football Conference';
      checkTable(tier5, year, national, 5, national);
      const keys =
        year < 1982
          ? ['northern-premier', 'southern-midland', 'southern-southern', 'isthmian-premier']
          : ['northern-premier', 'southern-premier', 'isthmian-premier'];
      expect(tier6.metadata).toMatchObject({
        leagueLevel: 6,
        structure: 'parallel-leagues',
        divisionCount: keys.length,
      });
      expect(tier6.divisions.map((d) => d.metadata.divisionKey)).toEqual(keys);
      checkTable(
        tier6.divisions[0],
        year,
        'Northern Premier League',
        6,
        year < 1987 ? 'Northern Premier League' : 'Northern Premier League Premier Division'
      );
      if (year >= 1982)
        checkTable(
          tier6.divisions[1],
          year,
          'Southern Football League',
          6,
          'Southern Football League Premier Division'
        );
      checkTable(
        tier6.divisions.at(-1),
        year,
        'Isthmian League',
        6,
        'Isthmian League Premier Division'
      );
    }
  );
});
