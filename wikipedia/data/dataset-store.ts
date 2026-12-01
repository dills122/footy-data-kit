import {
  buildDatasetMetadata,
  loadFootballData,
  saveFootballData,
  setSeasonRecord,
  upsertSeasonTier,
} from './generate-output-files.ts';

import type {
  FootballData,
  LeagueTableEntry,
  SeasonData,
  TierData,
} from '../models/output-file.ts';

type BuildOptions = Record<string, unknown>;
type StoreOptions = { generator?: string | null; buildOptions?: BuildOptions | null };
type TierValue = TierData | LeagueTableEntry[];

function toFiniteNumber(value: unknown) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function mergeBuildOptions(
  existingBuildOptions: BuildOptions,
  incomingBuildOptions?: BuildOptions | null
) {
  const existing =
    existingBuildOptions &&
    typeof existingBuildOptions === 'object' &&
    !Array.isArray(existingBuildOptions)
      ? existingBuildOptions
      : {};
  const incoming =
    incomingBuildOptions &&
    typeof incomingBuildOptions === 'object' &&
    !Array.isArray(incomingBuildOptions)
      ? incomingBuildOptions
      : {};
  const merged = {
    ...existing,
    ...incoming,
  };

  const existingStart = toFiniteNumber(existing.startYear);
  const incomingStart = toFiniteNumber(incoming.startYear);
  if (existingStart != null && incomingStart != null) {
    merged.startYear = Math.min(existingStart, incomingStart);
  }

  const existingEnd = toFiniteNumber(existing.endYear);
  const incomingEnd = toFiniteNumber(incoming.endYear);
  if (existingEnd != null && incomingEnd != null) {
    merged.endYear = Math.max(existingEnd, incomingEnd);
  }

  return merged;
}

function getDatasetCoverageBuildOptions(dataset: FootballData) {
  const seasonYears = Object.keys(dataset?.seasons || {})
    .map((seasonKey) => toFiniteNumber(seasonKey))
    .filter((seasonYear) => seasonYear != null);

  if (!seasonYears.length) return {};

  return {
    startYear: Math.min(...seasonYears),
    endYear: Math.max(...seasonYears),
  };
}

export function createDatasetStore(
  filePath: string,
  { generator, buildOptions }: StoreOptions = {}
) {
  const dataset = loadFootballData(filePath);
  const existingBuildOptions = {
    ...(dataset.metadata?.buildOptions || {}),
    ...getDatasetCoverageBuildOptions(dataset),
  };
  const metadata = buildDatasetMetadata({
    generator,
    buildOptions: mergeBuildOptions(existingBuildOptions, buildOptions),
  });

  function save() {
    saveFootballData(filePath, dataset, { metadata });
    return dataset;
  }

  function writeSeason(seasonKey: string | number, seasonRecord: SeasonData) {
    setSeasonRecord(dataset, seasonKey, seasonRecord);
    return save();
  }

  function writeTier(seasonKey: string | number, tierKey: string, tierValue: TierValue) {
    upsertSeasonTier(dataset, seasonKey, tierKey, tierValue);
    return save();
  }

  function writeTiers(seasonKey: string | number, tierRecords: Record<string, TierValue> | null) {
    for (const [tierKey, tierValue] of Object.entries(tierRecords || {})) {
      if (!/^tier\d+$/.test(tierKey)) continue;
      upsertSeasonTier(dataset, seasonKey, tierKey, tierValue);
    }
    return save();
  }

  return {
    dataset,
    metadata,
    save,
    writeTier,
    writeTiers,
    writeSeason,
  };
}

export default {
  createDatasetStore,
};
