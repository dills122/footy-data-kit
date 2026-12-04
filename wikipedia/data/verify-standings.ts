import type { FootballData, LeagueTableEntry, TierData } from '../models/output-file.ts';
import type { TierKey, WikipediaSeasonOutcomeOverride } from '../models/wikipedia.ts';
import {
  WIKIPEDIA_DATA_SOURCES,
  WIKIPEDIA_SEASON_RANGES,
  WIKIPEDIA_OVERVIEW_SEASON_OUTCOME_OVERRIDES,
} from '../config.js';
import { resolveClubKey } from './generate-club-metadata-seed.js';
import { getTierKeys, getTierTable, isHistoricalPlaceholderSeason } from './season-rules.ts';

import { isPrintedTie, reviewedMovement } from './verify-reviewed-standings.ts';

type Finding = {
  id: string;
  season: string;
  tier: string;
  division: string;
  club: string;
  expected: string;
  actual: string;
  source: string;
};

export type StandingsException = Finding & { reason: string; status: 'unreviewed' | 'reviewed' };
// Match the export source URL as well as both totals. The historical pins document the delta.
export const standingsExceptions: readonly StandingsException[] = [
  {
    id: 'points',
    season: '1889',
    tier: 'tier2',
    division: '',
    club: 'Sunderland Albion',
    expected: '26',
    actual: '28',
    source: 'https://en.wikipedia.org/wiki/1889–90_Football_Alliance',
    status: 'reviewed',
    reason:
      'Two points awarded when Birmingham St George’s declined an ordered replay. See https://en.wikipedia.org/w/index.php?oldid=1338138164.',
  },
  ...[
    'https://en.wikipedia.org/wiki/1973–74_in_English_football',
    'https://en.wikipedia.org/wiki/1973-74_Football_League',
  ].map((source) => ({
    id: 'points',
    season: '1973',
    tier: 'tier2',
    division: '',
    club: 'Preston North End',
    expected: '32',
    actual: '31',
    source,
    status: 'reviewed' as const,
    reason:
      'One point deducted for fielding Dave Carrick before registration. The overview prints 31 (https://en.wikipedia.org/w/index.php?oldid=1340095631). The Football League table template documents the penalty (https://en.wikipedia.org/w/index.php?oldid=1389309038).',
  })),
  {
    id: 'points',
    season: '1973',
    tier: 'tier4',
    division: '',
    club: 'Scunthorpe United',
    expected: '40',
    actual: '42',
    source: 'https://en.wikipedia.org/wiki/1973–74_in_English_football',
    status: 'reviewed',
    reason:
      'Two points awarded for an unplayed fixture after Exeter failed to attend. See https://en.wikipedia.org/w/index.php?oldid=1340095631.',
  },
];
const overrides: Readonly<Record<number, WikipediaSeasonOutcomeOverride>> =
  WIKIPEDIA_OVERVIEW_SEASON_OUTCOME_OVERRIDES;
const movements = [
  ['promoted', 'wasPromoted', -1],
  ['relegated', 'wasRelegated', 1],
] as const;

function pointsRange(year: number, level: number, division: string, row: LeagueTableEntry) {
  if (level === 5 && year >= 1983 && year <= 1985) {
    // Away wins earned the extra point. The export only stores total wins.
    return [2 * row.won + row.drawn, 3 * row.won + row.drawn] as const;
  }
  const threePointStart = level !== 6 ? 1981 : division === 'isthmian-premier' ? 1973 : 1982;
  const points = row.won * (year >= threePointStart ? 3 : 2) + row.drawn;
  return [points, points] as const;
}

function tieOrder(a: LeagueTableEntry, b: LeagueTableEntry, year: number, level: number) {
  if (year < 1976) return a.goalsFor * b.goalsAgainst - b.goalsFor * a.goalsAgainst;
  const scored = a.goalsFor - b.goalsFor;
  const difference = scored - (a.goalsAgainst - b.goalsAgainst);
  if (level >= 2 && level <= 4 && year >= 1992 && year <= 1998) return scored || difference;
  return difference || scored;
}

function leagueLevel(data: TierData, tier: string, year: number) {
  if (data.metadata?.leagueLevel != null) return data.metadata.leagueLevel;
  // Promotion-source slots follow the Football League after the Premier League split.
  const offset =
    data.metadata?.source === WIKIPEDIA_DATA_SOURCES.promotion.sourceId &&
    year >= WIKIPEDIA_SEASON_RANGES.premierLeagueStartSeason
      ? 1
      : 0;
  return Number(tier.slice(4)) + offset;
}

export function verifyStandings(dataset: FootballData, exceptions = standingsExceptions) {
  const findings: Finding[] = [];
  for (const [season, record] of Object.entries(dataset.seasons)) {
    if (isHistoricalPlaceholderSeason(record, season)) continue;
    const year = Number(season);
    const next = dataset.seasons[String(year + 1)];
    const nextLevels = new Map<number, Set<string>>();
    if (next && !isHistoricalPlaceholderSeason(next, String(year + 1))) {
      for (const tier of getTierKeys(next)) {
        const data = next[tier] as TierData;
        const level = leagueLevel(data, tier, year + 1);
        const members = nextLevels.get(level) ?? new Set<string>();
        for (const row of getTierTable(data))
          members.add(resolveClubKey(row.team, year + 1).clubKey);
        if (members.size) nextLevels.set(level, members);
      }
    }
    for (const tier of getTierKeys(record)) {
      const data = record[tier] as TierData;
      const level = leagueLevel(data, tier, year);
      const rule =
        data.metadata?.source === WIKIPEDIA_DATA_SOURCES.promotion.sourceId
          ? undefined
          : overrides[year]?.tiers?.[tier as TierKey];
      for (const table of data.divisions?.length ? data.divisions : [data]) {
        const division = table.metadata?.divisionKey ?? '';
        const source =
          table.metadata?.sourceUrl ??
          data.metadata?.sourceUrl ??
          record.seasonInfo?.sourceUrl ??
          '';
        const rows = Array.isArray(table) ? (table as LeagueTableEntry[]) : (table.table ?? []);
        const add = (id: string, club: string, expected: unknown, actual: unknown) => {
          findings.push({
            id,
            season,
            tier,
            division,
            source,
            club,
            expected: String(expected),
            actual: String(actual),
          });
        };
        for (const [list] of movements) {
          if (table === data && rule?.[list] && rule[list].length !== table[list]?.length) {
            add(list + '-count', '', rule[list].length, table[list]?.length ?? 'absent');
          }
        }
        if (!rows.length) continue;
        for (const [left, right] of [
          ['won', 'lost'],
          ['goalsFor', 'goalsAgainst'],
        ] as const) {
          if (!rows.every((r) => Number.isFinite(r[left]) && Number.isFinite(r[right]))) continue;
          const total = (field: typeof left | typeof right) =>
            rows.reduce((n, r) => n + r[field], 0);
          if (total(left) !== total(right)) add(right + '-total', '', total(left), total(right));
        }
        const ppg = year === 2019 && level >= 3 && level <= 6;
        rows.forEach((row, index) => {
          if (row.pos !== index + 1) add('position', row.team, index + 1, row.pos);
          const [low, high] = pointsRange(year, level, division, row);
          if (row.points < low || row.points > high) {
            const deduction = low - row.points;
            const documented =
              low === high &&
              deduction > 0 &&
              (row.outcomeStatus === 'relegated-after-points-deduction' ||
                new RegExp(
                  '(?:deducted|docked)\\s+' +
                    deduction +
                    '\\s+points?\\b|\\b' +
                    deduction +
                    '[- ]points?\\s+(?:deduction|penalty|deducted)',
                  'i'
                ).test(row.notes ?? ''));
            if (!documented)
              add('points', row.team, low === high ? low : low + '–' + high, row.points);
          }
          if (year < 1976 && row.goalAverage != null && row.goalsAgainst > 0) {
            const average = row.goalsFor / row.goalsAgainst;
            // Published goal averages are rounded to three decimals.
            if (Math.abs(row.goalAverage - average) > 0.000500001)
              add('goal-average', row.team, average.toFixed(3), row.goalAverage);
          }
          const previous = rows[index - 1];
          if (previous) {
            const order = ppg
              ? previous.points * row.played - row.points * previous.played
              : previous.points - row.points;
            if (
              (ppg && order < 0) ||
              (order === 0 &&
                tieOrder(previous, row, year, level) < 0 &&
                !isPrintedTie(source, previous, row))
            ) {
              add(
                ppg ? 'ppg-order' : 'tiebreak-order',
                row.team,
                'above ' + previous.team,
                'below ' + previous.team
              );
            }
          }
          if (
            (row.wasPromoted ||
              row.wasRelegated ||
              row.wasReElected ||
              row.wasReprieved ||
              row.outcomeStatus) &&
            !row.notes?.trim()
          ) {
            add('outcome-note', row.team, 'outcome explanation', 'absent');
          }
          const club = resolveClubKey(row.team, year).clubKey;
          for (const [list, flag, direction] of movements) {
            const listed = table[list]?.some((name) => resolveClubKey(name, year).clubKey === club);
            if (listed != null && listed !== Boolean(row[flag]))
              add(list + '-list', row.team, Boolean(row[flag]), listed);
            const destination = nextLevels.get(level + direction);
            const placement =
              list === 'relegated' &&
              year === WIKIPEDIA_SEASON_RANGES.regionalThirdDivisionFinalSeason &&
              level === 3 &&
              !row.wasRelegated &&
              /fourth division/i.test(row.notes ?? '') &&
              record.seasonInfo?.leagueStructureSpecialCases?.some(
                (s) => s.type === 'restructure-placement'
              );
            const reprieved =
              list === 'relegated' && row.wasReprieved && nextLevels.get(level)?.has(club);
            const review = reviewedMovement(year, level, row, list);
            const nextClub = review?.successor
              ? resolveClubKey(review.successor, year + 1).clubKey
              : club;
            const present = destination?.has(nextClub);
            const expected = review?.adjacent ?? (Boolean(row[flag]) && !reprieved);
            if (!placement && present !== undefined && present !== expected) {
              add(
                list + '-membership',
                row.team,
                (expected ? 'in tier' : 'outside tier') + (level + direction),
                present ? 'present' : 'absent'
              );
            }
            if (
              review?.destination &&
              nextLevels.get(review.destination)?.has(nextClub) === false
            ) {
              add(list + '-membership', row.team, 'in tier' + review.destination, 'absent');
            }
          }
          if (
            /\b(?:won (?:the )?.*play-offs?|play-off winners?)\b/i.test(row.notes ?? '') &&
            !row.wasPromoted &&
            !/relegation/i.test(row.notes ?? '')
          ) {
            add('playoff-promotion', row.team, 'promoted', 'unflagged');
          }
        });
      }
    }
  }
  return findings.filter(
    (f) =>
      !exceptions.some((e) =>
        Object.entries(f).every(([key, value]) => e[key as keyof Finding] === value)
      )
  );
}
