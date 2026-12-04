import { readFileSync } from 'node:fs';

function outcome(team, note, evidence) {
  if (/resigned/i.test(evidence) && /folded/i.test(evidence)) return 'resigned-and-folded';
  if (/resigned/i.test(note)) return 'resigned';
  if (/failed re-election/i.test(note)) return 'failed-re-election-and-demoted';
  if (/repr(?:ie|i)ved/i.test(note)) return 'reprieved';
  if (/expelled/i.test(note)) return 'expelled';
  if (/folded/i.test(note)) return 'folded';
  if (evidence.includes('resulting in ' + team + ' being relegated'))
    return 'relegated-after-points-deduction';
  return null;
}

function parseTable(block) {
  const [header, ...lines] = block.split('\n');
  const [season, tier, competition, title, leagueId, metric, source] = header.split('\t');
  const year = Number(season);
  const footnotes = new Map(
    lines.filter((line) => line.startsWith('[')).map((line) => line.split('\t'))
  );
  const rows = lines
    .filter((line) => !line.startsWith('['))
    .map((line) => {
      const [pos, club, played, won, drawn, lost, gf, ga, ratio, pts, note = '', refs = ''] =
        line.split('\t');
      const markers = club.match(/ \(([A-Z, ]+)\)$/);
      const team = markers ? club.slice(0, markers.index) : club;
      const flags = markers?.[1].split(', ') ?? [];
      const evidence = [
        note,
        ...refs
          .split(' ')
          .filter(Boolean)
          .map((ref) => {
            if (!footnotes.has(ref)) throw new Error('Missing footnote ' + ref + ' in ' + source);
            return footnotes.get(ref);
          }),
      ].join(' ');
      const outcomeStatus = outcome(team, note, evidence);
      const wasReprieved = outcomeStatus === 'reprieved';
      return {
        pos: Number(pos),
        team,
        played: Number(played),
        won: Number(won),
        drawn: Number(drawn),
        lost: Number(lost),
        goalsFor: Number(gf),
        goalsAgainst: Number(ga),
        goalDifference: metric === 'GD' ? Number(ratio.replace('−', '-')) : Number(gf) - Number(ga),
        goalAverage: metric === 'GD' || ratio === '—' ? null : Number(ratio),
        points: Number(pts.replace('−', '-')),
        notes: note || null,
        wasPromoted: flags.includes('P') || flags.includes('O'),
        wasRelegated:
          year !== 1957 && (flags.includes('R') || (wasReprieved && team !== 'Stevenage')),
        wasReElected: /re-elected/i.test(note),
        wasReprieved,
        isExpansionTeam: false,
        outcomeStatus,
      };
    });
  return { year, level: Number(tier), competition, title, leagueId, source, rows };
}

export const tables = readFileSync(
  new URL('./fixtures/tier3-4-second-pass.tsv', import.meta.url),
  'utf8'
)
  .trimEnd()
  .split('\n\n')
  .map(parseTable);
