import type { Command } from 'commander';
import { resolveWikipediaDatasetPath, WIKIPEDIA_DEFAULT_OUTPUT_DIR } from '../config.js';

interface YearOptions {
  start?: string;
  end?: string;
}

export interface CliOptions extends YearOptions {
  output?: string;
  updateOnly?: boolean;
  forceUpdate?: boolean;
  ignoreWarYears?: boolean;
  includeWarPlaceholders?: boolean;
}

const DEFAULT_INTERRUPT_MESSAGE = '\n🛑 Interrupted, Last entry saved will be the last one';

export function addYearOptions(command: Command, defaults?: YearOptions | null) {
  const safeDefaults = defaults || {};
  return command
    .option('-s, --start <year>', 'Start year', safeDefaults.start || '1888')
    .option('-e, --end <year>', 'End year', safeDefaults.end || '2000')
    .option('-o, --output <path>', 'Output directory', WIKIPEDIA_DEFAULT_OUTPUT_DIR)
    .option('-u, --update-only', 'Skip seasons that already contain tier data', false)
    .option('-f, --force-update', 'Rebuild seasons even if data exists', false)
    .option('--ignore-war-years', 'Skip WWI/WWII suspension seasons', false)
    .option(
      '--include-war-placeholders',
      'Emit metadata-only placeholder seasons for wartime and bridge-year pages',
      false
    );
}

export function parseSeasonRange(opts: YearOptions, defaults: YearOptions = {}) {
  return {
    startYear: Number.parseInt(opts.start ?? defaults.start ?? '', 10),
    endYear: Number.parseInt(opts.end ?? defaults.end ?? '', 10),
  };
}

export function buildDatasetOutput(sourceKey: string, outputDir?: string) {
  return resolveWikipediaDatasetPath(sourceKey, outputDir || WIKIPEDIA_DEFAULT_OUTPUT_DIR);
}

export function buildCommonRunOptions(opts: CliOptions) {
  return {
    updateOnly: Boolean(opts.updateOnly),
    forceUpdate: Boolean(opts.forceUpdate),
    ignoreWarYears: Boolean(opts.ignoreWarYears),
    includeWarPlaceholders: Boolean(opts.includeWarPlaceholders),
  };
}

export function installInterruptHandler() {
  const handler = () => {
    console.log(DEFAULT_INTERRUPT_MESSAGE);
    process.exit(0);
  };
  process.on('SIGINT', handler);
}
