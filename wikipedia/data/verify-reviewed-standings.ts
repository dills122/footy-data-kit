import type { LeagueTableEntry } from '../models/output-file.ts';

// Each printed order contradicts its own page's classification rule.
// docs/verifier-findings.md pins each revision and records the rule.
type PrintedRow = readonly [string, number, number, number, number];
const printedTies: ReadonlyArray<readonly [string, PrintedRow, PrintedRow]> = [
  ['1980–81_Isthmian_League', ['Hayes', 7, 62, 45, 50], ['Dagenham', 8, 62, 79, 66]],
  ['1986–87_Isthmian_League', ['Hayes', 16, 48, 45, 68], ['Wokingham Town', 17, 48, 47, 61]],
  [
    '1988–89_Southern_Football_League',
    ['Wealdstone', 11, 58, 60, 53],
    ['Crawley Town', 12, 58, 64, 56],
  ],
  [
    '1995–96_Northern_Premier_League',
    ['Bishop Auckland', 10, 59, 60, 55],
    ['Guiseley', 11, 59, 62, 57],
  ],
  ['1939-40_Football_League', ['Leicester City', 3, 4, 6, 5], ['Plymouth Argyle', 4, 4, 4, 3]],
  ['1939-40_Football_League', ['Manchester City', 9, 3, 6, 5], ['Millwall', 10, 3, 5, 4]],
];
function matchesPrintedRow(row: LeagueTableEntry, [team, pos, points, gf, ga]: PrintedRow) {
  return (
    row.team === team &&
    row.pos === pos &&
    row.points === points &&
    row.goalsFor === gf &&
    row.goalsAgainst === ga
  );
}
export function isPrintedTie(source: string, upper: LeagueTableEntry, lower: LeagueTableEntry) {
  return printedTies.some(
    ([page, a, b]) =>
      source === 'https://en.wikipedia.org/wiki/' + page &&
      matchesPrintedRow(upper, a) &&
      matchesPrintedRow(lower, b)
  );
}

type Movement = {
  year: number;
  level: number;
  team: string;
  list: 'promoted' | 'relegated';
  notes: string;
  adjacent?: boolean;
  successor?: string;
  destination?: number;
};
const movements: readonly Movement[] = [
  {
    year: 1890,
    level: 2,
    team: 'Stoke',
    list: 'promoted',
    notes: 'Elected to the Football League',
    adjacent: true,
  },
  {
    year: 1890,
    level: 2,
    team: 'Darwen',
    list: 'promoted',
    notes: 'Elected to the Football League',
    adjacent: true,
  },
  {
    year: 1980,
    level: 6,
    team: 'Enfield',
    list: 'promoted',
    notes: 'Joined the Alliance Premier League',
    adjacent: true,
  },
  {
    year: 1980,
    level: 6,
    team: 'Dagenham',
    list: 'promoted',
    notes: 'Joined the Alliance Premier League',
    adjacent: true,
  },
  {
    year: 1919,
    level: 2,
    team: 'Lincoln City',
    list: 'relegated',
    notes: 'Failed re-election and demoted',
    adjacent: false,
  },
  {
    year: 1987,
    level: 4,
    team: 'Newport County',
    list: 'relegated',
    notes: 'Relegation to the Football Conference',
    successor: 'Newport County',
  },
  {
    year: 2009,
    level: 4,
    team: 'Darlington',
    list: 'relegated',
    notes: 'Relegation to Conference National',
    successor: 'Darlington',
  },
  {
    year: 2003,
    level: 2,
    team: 'Wimbledon',
    list: 'relegated',
    notes: 'Renamed Milton Keynes Dons in Football League One',
    successor: 'Milton Keynes Dons',
  },
  {
    year: 2005,
    level: 5,
    team: 'Canvey Island',
    list: 'relegated',
    notes: 'Resigned to the Isthmian League Division One North',
    adjacent: false,
  },
  {
    year: 2006,
    level: 4,
    team: 'Boston United',
    list: 'relegated',
    notes: 'Relegation to Conference North',
    adjacent: false,
    destination: 6,
  },
  {
    year: 2009,
    level: 5,
    team: 'Salisbury City',
    list: 'relegated',
    notes: 'Demoted to the Southern League Premier Division',
    adjacent: false,
  },
  {
    year: 2009,
    level: 5,
    team: 'Grays Athletic',
    list: 'relegated',
    notes: 'Relegation to the Isthmian League Division One North',
    adjacent: false,
  },
  {
    year: 2011,
    level: 5,
    team: 'Kettering Town',
    list: 'relegated',
    notes: 'Relegation to the Southern League Premier Division',
    adjacent: false,
  },
  {
    year: 2013,
    level: 5,
    team: 'Hereford United',
    list: 'relegated',
    notes: 'Demoted to the Southern League Premier Division',
    adjacent: false,
  },
];

export function reviewedMovement(
  year: number,
  level: number,
  row: LeagueTableEntry,
  list: Movement['list']
) {
  const movementNote = row.notes?.replace(/; [0-9]+ points deducted$/, '');
  return movements.find(
    (m) =>
      m.year === year &&
      m.level === level &&
      m.team === row.team &&
      m.list === list &&
      m.notes === movementNote
  );
}
