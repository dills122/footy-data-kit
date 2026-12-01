import type {
  ClubAbsenceExplanation,
  ClubMetadata,
  ClubStatus,
  ClubsMap,
  ClubTrackedMembership,
  FootballData,
  SeasonInfo,
} from '../models/output-file.ts';
import { Command } from 'commander';
import fs from 'node:fs';
import path from 'node:path';
import { isWikipediaWarSuspensionYear } from '../config.js';
import { loadFootballData } from './generate-output-files.ts';
import { CLUB_LINEAGE_AUDIT_RULES } from './club-identity-config.js';
import { resolveClubKey } from './generate-club-metadata-seed.js';
import {
  getTierKeys,
  getTierTable,
  isHistoricalPlaceholderSeason,
  parseSeasonNumber,
  sortSeasonKeys,
} from './season-rules.ts';
import { addWikipediaStatusReasonSuggestions } from './suggest-club-status-reasons.js';

type Sidecar = { clubs?: ClubsMap };
type Rule = (typeof CLUB_LINEAGE_AUDIT_RULES)[number];
type Appearance = { club: string; season: number; tier: number | null; path: string };
type ClubEntry = { clubKey: string; club: ClubMetadata };

const DEFAULT_DATASET_FILE = './data-output/all-seasons.json';
const DEFAULT_CLUB_METADATA_FILE = './data/club-metadata.json';
const DEFAULT_AUDIT_OUTPUT_FILE = './data/club-historical-reason-audit.json';
const HISTORICAL_STATUS_VALUES = new Set([
  'historical',
  'defunct',
  'merged',
  'relocated',
  'renamed',
]);

function loadJson(filePath: string): Sidecar {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJsonFile(
  filePath: string,
  data: unknown,
  { cwd = process.cwd(), compact = false } = {}
) {
  const resolvedOutput = path.resolve(cwd, filePath);
  fs.mkdirSync(path.dirname(resolvedOutput), { recursive: true });
  fs.writeFileSync(resolvedOutput, JSON.stringify(data, null, compact ? 0 : 2));
  return resolvedOutput;
}

function formatReportPath(filePath: string, cwd = process.cwd()) {
  const relativePath = path.relative(cwd, filePath);
  if (!relativePath || relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    return filePath;
  }
  return `./${relativePath}`;
}

function getSeasonNumbers(dataset: FootballData) {
  return sortSeasonKeys(Object.keys(dataset?.seasons || {}))
    .map(parseSeasonNumber)
    .filter((season): season is number => Number.isInteger(season));
}

function getOfficialPausedSeasons(dataset: FootballData) {
  const pausedSeasons = new Set<number>();
  for (const [seasonKey, seasonRecord] of Object.entries(dataset?.seasons || {})) {
    const seasonNumber = parseSeasonNumber(seasonKey);
    if (seasonNumber == null) continue;
    const seasonInfo: Partial<SeasonInfo> = seasonRecord?.seasonInfo || {};
    if (
      isHistoricalPlaceholderSeason(seasonRecord, seasonKey) ||
      seasonInfo.officialLeagueTables === false ||
      seasonInfo.officialCompetitionsSuspended === true ||
      seasonInfo.officialCompetitionsAbandoned === true ||
      seasonInfo.regionalBridgeSeason === true
    ) {
      pausedSeasons.add(seasonNumber);
    }
  }
  return pausedSeasons;
}

function seasonIsCoveredByAbsenceExplanation(
  season: number,
  explanations: ClubAbsenceExplanation[] = []
) {
  return explanations.some((entry) => {
    if (!entry || typeof entry !== 'object') return false;
    const fromSeason = parseSeasonNumber(entry.fromSeason);
    const toSeason = entry.toSeason == null ? fromSeason : parseSeasonNumber(entry.toSeason);
    if (fromSeason == null || toSeason == null) return false;
    return season >= fromSeason && season <= toSeason;
  });
}

function groupConsecutiveSeasons(seasons: number[]) {
  const sortedSeasons = [...seasons].sort((a, b) => a - b);
  const groups = [];
  let startSeason = null;
  let previousSeason = null;

  for (const season of sortedSeasons) {
    if (startSeason == null || previousSeason == null) {
      startSeason = season;
      previousSeason = season;
      continue;
    }

    if (season === previousSeason + 1) {
      previousSeason = season;
      continue;
    }

    groups.push({ startSeason, endSeason: previousSeason });
    startSeason = season;
    previousSeason = season;
  }

  if (startSeason != null && previousSeason != null) {
    groups.push({ startSeason, endSeason: previousSeason });
  }

  return groups;
}

function getMembershipEndSeason(membership: ClubTrackedMembership, latestSeason: number) {
  const explicitEndSeason = parseSeasonNumber(membership?.toSeason);
  if (explicitEndSeason != null) return explicitEndSeason;
  return latestSeason;
}

function createGapIssue({
  clubKey,
  club,
  membership,
  missingSeasons,
}: ClubEntry & { membership: ClubTrackedMembership; missingSeasons: number[] }) {
  return {
    type: 'unexplained-club-gap' as const,
    clubKey,
    clubId: club.clubId || null,
    canonicalName: club.canonicalName,
    fromSeason: missingSeasons[0]!,
    toSeason: missingSeasons[missingSeasons.length - 1]!,
    missingSeasons,
    trackedFromSeason: membership.fromSeason,
    trackedToSeason: membership.toSeason ?? null,
    suggestedReason: 'unknown',
    message: `${club.canonicalName} is expected in tracked membership but is missing ${missingSeasons.length} season(s)`,
  };
}

function createMissingHistoricalReasonIssue({ clubKey, club }: ClubEntry) {
  return {
    type: 'missing-historical-status-reason' as const,
    clubKey,
    clubId: club.clubId || null,
    canonicalName: club.canonicalName,
    current: club.status?.current || null,
    trackedFromSeason: parseSeasonNumber(club.status?.trackedFromSeason),
    trackedToSeason: parseSeasonNumber(club.status?.trackedToSeason),
    suggestedReason: 'unknown',
    message: `${club.canonicalName} is marked ${club.status?.current || 'historical'} but has no status reason`,
  };
}

function hasStatusReason(club: ClubMetadata) {
  const reason = typeof club?.status?.reason === 'string' ? club.status.reason.trim() : '';
  const reasonLabel =
    typeof club?.status?.reasonLabel === 'string' ? club.status.reasonLabel.trim() : '';
  return Boolean(reason || reasonLabel);
}

function getTierNumberFromKey(key: string) {
  return /^tier\d+$/.test(key) ? Number(key.slice(4)) : null;
}

function collectDatasetClubAppearances(dataset: FootballData) {
  const appearances: Appearance[] = [];

  function visit(
    value: unknown,
    { season, tier, pathParts }: { season: number; tier: number | null; pathParts: string[] }
  ) {
    if (!value || typeof value !== 'object') return;

    if (Array.isArray(value)) {
      value.forEach((entry, index) => {
        visit(entry, { season, tier, pathParts: [...pathParts, String(index)] });
      });
      return;
    }

    const entry = value as Record<string, unknown>;
    const club = entry.club ?? entry.team ?? entry.name;
    if (typeof club === 'string' && club.trim()) {
      appearances.push({
        club,
        season,
        tier,
        path: pathParts.join('.'),
      });
    }

    for (const [key, childValue] of Object.entries(value)) {
      const childTier = getTierNumberFromKey(key) ?? tier;
      visit(childValue, {
        season,
        tier: childTier,
        pathParts: [...pathParts, key],
      });
    }
  }

  for (const [seasonKey, seasonRecord] of Object.entries(dataset?.seasons || {})) {
    const season = parseSeasonNumber(seasonKey);
    if (season == null) continue;
    visit(seasonRecord, { season, tier: null, pathParts: ['seasons', seasonKey] });
  }

  return appearances;
}

function seasonIsWithinAllowedRanges(
  season: number,
  allowedSeasonRanges: Rule['allowedSeasonRanges'] = []
) {
  return allowedSeasonRanges.some((range) => {
    const fromSeason = parseSeasonNumber(range.fromSeason);
    const toSeason = range.toSeason == null ? null : parseSeasonNumber(range.toSeason);
    if (fromSeason == null) return false;
    if (season < fromSeason) return false;
    return toSeason == null || season <= toSeason;
  });
}

function createLineageSeasonRangeIssue({
  rule,
  appearance,
}: {
  rule: Rule;
  appearance: Appearance;
}) {
  return {
    type: 'club-lineage-season-range-violation' as const,
    clubKey: rule.clubKey,
    observedName: appearance.club,
    season: appearance.season,
    tier: appearance.tier,
    path: appearance.path,
    allowedSeasonRanges: rule.allowedSeasonRanges,
    sourceRefs: rule.sourceRefs || [],
    message: `${appearance.club} appears in ${appearance.season}, outside its source-backed lineage window`,
  };
}

function createLineageStatusMismatchIssue({
  rule,
  club,
  field,
  expected,
  actual,
}: {
  rule: Rule;
  club: ClubMetadata;
  field: string;
  expected: unknown;
  actual: unknown;
}) {
  return {
    type: 'club-lineage-status-mismatch' as const,
    clubKey: rule.clubKey,
    clubId: club.clubId || null,
    canonicalName: club.canonicalName || rule.clubKey,
    field,
    expected,
    actual: actual ?? null,
    sourceRefs: rule.sourceRefs || [],
    message: `${club.canonicalName || rule.clubKey} metadata ${field} is ${actual ?? 'null'}; expected ${expected}`,
  };
}

export function analyzeClubLineageWatchlist(
  dataset: FootballData,
  clubMetadata: Sidecar,
  rules = CLUB_LINEAGE_AUDIT_RULES
) {
  const appearances = collectDatasetClubAppearances(dataset);
  const clubs = clubMetadata?.clubs || {};
  const issues = [];

  for (const rule of rules) {
    const observedNames = new Set(rule.observedNames || []);
    for (const appearance of appearances) {
      if (!observedNames.has(appearance.club)) continue;
      if (seasonIsWithinAllowedRanges(appearance.season, rule.allowedSeasonRanges)) continue;
      issues.push(createLineageSeasonRangeIssue({ rule, appearance }));
    }

    const expectedStatus = rule.expectedStatus || {};
    const expectedStatusEntries = Object.entries(expectedStatus).filter(
      ([, value]) => value != null
    );
    if (!expectedStatusEntries.length) continue;

    const club = clubs[rule.clubKey];
    if (!club || typeof club !== 'object') continue;
    for (const [field, expected] of expectedStatusEntries) {
      const actual = club.status?.[field as keyof ClubStatus];
      if (actual === expected) continue;
      issues.push(createLineageStatusMismatchIssue({ rule, club, field, expected, actual }));
    }
  }

  return issues.sort((a, b) => {
    const aSeason = 'season' in a ? a.season : 0;
    const bSeason = 'season' in b ? b.season : 0;
    if (aSeason !== bSeason) return aSeason - bSeason;
    return a.clubKey.localeCompare(b.clubKey);
  });
}

export function analyzeHistoricalStatusReasons(clubMetadata: Sidecar) {
  const clubs = clubMetadata?.clubs || {};
  const issues = [];

  for (const [clubKey, club] of Object.entries(clubs)) {
    if (!club || typeof club !== 'object') continue;
    const current = typeof club.status?.current === 'string' ? club.status.current : '';
    if (!HISTORICAL_STATUS_VALUES.has(current)) continue;
    if (hasStatusReason(club)) continue;
    issues.push(createMissingHistoricalReasonIssue({ clubKey, club }));
  }

  return issues.sort((a, b) => {
    if ((a.trackedToSeason ?? 0) !== (b.trackedToSeason ?? 0)) {
      return (a.trackedToSeason ?? 0) - (b.trackedToSeason ?? 0);
    }
    return a.clubKey.localeCompare(b.clubKey);
  });
}

function analyzeClubContinuityForRecord({
  clubKey,
  club,
  observedSeasons,
  earliestSeason,
  latestSeason,
  officialPausedSeasons,
}: ClubEntry & {
  observedSeasons: Set<number>;
  earliestSeason: number;
  latestSeason: number;
  officialPausedSeasons: Set<number>;
}) {
  const memberships = Array.isArray(club?.history?.trackedMembership)
    ? club.history.trackedMembership
    : [];
  const absenceExplanations = Array.isArray(club?.history?.absenceExplanations)
    ? club.history.absenceExplanations
    : [];
  const issues = [];

  for (const membership of memberships) {
    const fromSeason = parseSeasonNumber(membership?.fromSeason);
    const toSeason = getMembershipEndSeason(membership, latestSeason);
    if (fromSeason == null || toSeason == null || toSeason < fromSeason) continue;

    const missingSeasons = [];
    for (
      let season = Math.max(fromSeason, earliestSeason);
      season <= Math.min(toSeason, latestSeason);
      season += 1
    ) {
      if (observedSeasons.has(season)) continue;
      if (officialPausedSeasons.has(season)) continue;
      if (seasonIsCoveredByAbsenceExplanation(season, absenceExplanations)) continue;
      missingSeasons.push(season);
    }

    for (const group of groupConsecutiveSeasons(missingSeasons)) {
      const groupedSeasons = [];
      for (let season = group.startSeason; season <= group.endSeason; season += 1) {
        groupedSeasons.push(season);
      }
      issues.push(createGapIssue({ clubKey, club, membership, missingSeasons: groupedSeasons }));
    }
  }

  return issues;
}

export function analyzeClubContinuity(dataset: FootballData, clubMetadata: Sidecar) {
  const clubs = clubMetadata?.clubs || {};
  const availableSeasons = getSeasonNumbers(dataset);
  if (!availableSeasons.length) return [];
  const earliestSeason = availableSeasons[0]!;
  const latestSeason = availableSeasons[availableSeasons.length - 1]!;
  const officialPausedSeasons = getOfficialPausedSeasons(dataset);
  const observedByClub = new Map<string, Set<number>>();
  for (let season = earliestSeason; season <= latestSeason; season += 1) {
    const record = dataset.seasons[String(season)];
    if (!record && isWikipediaWarSuspensionYear(season)) officialPausedSeasons.add(season);
  }
  for (const [seasonKey, record] of Object.entries(dataset.seasons)) {
    const season = parseSeasonNumber(seasonKey);
    if (season == null) continue;
    for (const tierKey of getTierKeys(record)) {
      for (const row of getTierTable(record[tierKey])) {
        if (typeof row?.team !== 'string' || !row.team.trim()) continue;
        const { clubKey } = resolveClubKey(row.team.trim(), season);
        if (!observedByClub.has(clubKey)) observedByClub.set(clubKey, new Set());
        observedByClub.get(clubKey)!.add(season);
      }
    }
  }
  const issues = [];

  for (const [clubKey, club] of Object.entries(clubs)) {
    if (!club || typeof club !== 'object') continue;
    issues.push(
      ...analyzeClubContinuityForRecord({
        clubKey,
        club,
        observedSeasons: observedByClub.get(clubKey) || new Set(),
        earliestSeason,
        latestSeason,
        officialPausedSeasons,
      })
    );
  }

  return issues.sort((a, b) => {
    if (a.fromSeason !== b.fromSeason) return a.fromSeason - b.fromSeason;
    return a.clubKey.localeCompare(b.clubKey);
  });
}

export function analyzeClubContinuityFiles({
  datasetPath = DEFAULT_DATASET_FILE,
  clubMetadataPath = DEFAULT_CLUB_METADATA_FILE,
  checkHistoricalReasons = false,
  cwd = process.cwd(),
} = {}) {
  const resolvedDatasetPath = path.resolve(cwd, datasetPath);
  const resolvedClubMetadataPath = path.resolve(cwd, clubMetadataPath);
  const dataset = loadFootballData(resolvedDatasetPath);
  const clubMetadata = loadJson(resolvedClubMetadataPath);
  const continuityIssues = analyzeClubContinuity(dataset, clubMetadata);
  const lineageIssues = analyzeClubLineageWatchlist(dataset, clubMetadata);
  const historicalReasonIssues = checkHistoricalReasons
    ? analyzeHistoricalStatusReasons(clubMetadata)
    : [];
  const issues = [...continuityIssues, ...lineageIssues, ...historicalReasonIssues];

  return {
    datasetPath: formatReportPath(resolvedDatasetPath, cwd),
    clubMetadataPath: formatReportPath(resolvedClubMetadataPath, cwd),
    clubCount: Object.keys(clubMetadata?.clubs || {}).length,
    continuityIssueCount: continuityIssues.length,
    lineageIssueCount: lineageIssues.length,
    historicalReasonIssueCount: historicalReasonIssues.length,
    issueCount: issues.length,
    issues,
  };
}

function parsePositiveInteger(value: unknown, fallback: number) {
  const parsed = Number.parseInt(String(value), 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export async function analyzeClubContinuityFilesWithWikipediaSuggestions({
  datasetPath = DEFAULT_DATASET_FILE,
  clubMetadataPath = DEFAULT_CLUB_METADATA_FILE,
  checkHistoricalReasons = false,
  suggestHistoricalReasonsFromWikipedia = false,
  wikipediaLimit = 10,
  cwd = process.cwd(),
} = {}) {
  const report = analyzeClubContinuityFiles({
    datasetPath,
    clubMetadataPath,
    checkHistoricalReasons,
    cwd,
  });

  if (!suggestHistoricalReasonsFromWikipedia) return report;

  const resolvedClubMetadataPath = path.resolve(cwd, clubMetadataPath);
  const clubMetadata = loadJson(resolvedClubMetadataPath);
  const historicalReasonIssues = report.issues.filter(
    (issue) => issue.type === 'missing-historical-status-reason'
  );
  const selectedIssues = historicalReasonIssues.slice(0, wikipediaLimit);
  const enrichedIssues = await addWikipediaStatusReasonSuggestions(selectedIssues, clubMetadata);
  const enrichedByClubKey = new Map(enrichedIssues.map((issue) => [issue.clubKey, issue]));
  const issues = report.issues.map((issue) => enrichedByClubKey.get(issue.clubKey) || issue);

  return {
    ...report,
    wikipediaSuggestionCount: enrichedIssues.length,
    wikipediaSuggestionLimit: wikipediaLimit,
    issues,
  };
}

export async function runCli(argv = process.argv) {
  const program = new Command();

  program
    .name('verify-club-continuity')
    .description('Report club metadata continuity gaps against a FootballData season export.')
    .option('-d, --dataset <file>', 'FootballData JSON dataset file', DEFAULT_DATASET_FILE)
    .option(
      '-c, --club-metadata <file>',
      'Club metadata sidecar JSON file',
      DEFAULT_CLUB_METADATA_FILE
    )
    .option(
      '--check-historical-reasons',
      'Report historical/defunct/relocated records missing status.reason or status.reasonLabel',
      false
    )
    .option(
      '--suggest-historical-reasons-from-wikipedia',
      'Fetch candidate Wikipedia club pages for missing historical reasons and attach reason suggestions',
      false
    )
    .option(
      '--wikipedia-limit <count>',
      'Maximum missing historical-reason issues to enrich from Wikipedia',
      '10'
    )
    .option(
      '-o, --output <file>',
      'Write the machine-readable continuity report to a JSON file',
      undefined
    )
    .option(
      '--historical-audit-output',
      `Write the historical reason audit to ${DEFAULT_AUDIT_OUTPUT_FILE}`,
      false
    )
    .option('--compact', 'Write JSON output without indentation', false)
    .option('--json', 'Print machine-readable JSON output', false)
    .option('--fail-on-issues', 'Exit non-zero when continuity issues are found', false);

  program.parse(argv);
  const options = program.opts();
  const report = await analyzeClubContinuityFilesWithWikipediaSuggestions({
    datasetPath: options.dataset,
    clubMetadataPath: options.clubMetadata,
    checkHistoricalReasons: options.checkHistoricalReasons,
    suggestHistoricalReasonsFromWikipedia: options.suggestHistoricalReasonsFromWikipedia,
    wikipediaLimit: parsePositiveInteger(options.wikipediaLimit, 10),
    cwd: process.cwd(),
  });

  const outputFile = options.historicalAuditOutput ? DEFAULT_AUDIT_OUTPUT_FILE : options.output;
  const outputPath = outputFile
    ? writeJsonFile(outputFile, report, { cwd: process.cwd(), compact: options.compact })
    : null;

  if (options.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`Club metadata records scanned: ${report.clubCount}`);
    if (outputPath) {
      console.log(`Wrote club continuity report -> ${outputPath}`);
    }
    if (!report.issues.length) {
      console.log('No club continuity issues detected ✅');
    } else {
      console.log(`Club metadata issues detected: ${report.issues.length}`);
      for (const issue of report.issues) {
        if (issue.type === 'missing-historical-status-reason') {
          const trackedTo = issue.trackedToSeason == null ? 'unknown' : issue.trackedToSeason;
          const { wikipediaSuggestion } = issue as typeof issue & {
            wikipediaSuggestion?: { matchedClubPage: boolean; suggestedReason: string | null };
          };
          const suggestion = wikipediaSuggestion?.matchedClubPage
            ? `; wiki suggests ${wikipediaSuggestion.suggestedReason || 'unknown'}`
            : '';
          console.log(
            `- ${issue.canonicalName} (${issue.clubId || issue.clubKey}): missing historical reason after ${trackedTo}${suggestion}`
          );
        } else if (issue.type === 'club-lineage-season-range-violation') {
          console.log(
            `- ${issue.observedName} (${issue.clubKey}): unexpected row in ${issue.season} at ${issue.path}`
          );
        } else if (issue.type === 'club-lineage-status-mismatch') {
          console.log(
            `- ${issue.canonicalName} (${issue.clubId || issue.clubKey}): expected status.${issue.field}=${issue.expected}, found ${issue.actual}`
          );
        } else {
          const seasonLabel =
            issue.fromSeason === issue.toSeason
              ? String(issue.fromSeason)
              : `${issue.fromSeason}-${issue.toSeason}`;
          console.log(
            `- ${issue.canonicalName} (${issue.clubId || issue.clubKey}): ${seasonLabel}`
          );
        }
      }
    }
  }

  if (options.failOnIssues && report.issues.length) {
    process.exitCode = 1;
  }

  return report;
}

export default {
  analyzeClubContinuity,
  analyzeClubContinuityFiles,
  analyzeClubContinuityFilesWithWikipediaSuggestions,
  analyzeClubLineageWatchlist,
  analyzeHistoricalStatusReasons,
  runCli,
};
