import type { CliOptions } from './shared.ts';
import { Command } from 'commander';
import { WIKIPEDIA_DATA_SOURCES } from '../config.js';
import {
  buildLowerTierSupplement,
  buildSeasonOverview,
} from '../builders/parse-ext-season-overview-pages.js';
import { buildPromotionRelegation } from '../builders/parse-season-pages.js';
import {
  addYearOptions,
  buildCommonRunOptions,
  buildDatasetOutput,
  installInterruptHandler,
  parseSeasonRange,
} from './shared.ts';

const program = new Command();

program
  .name('wiki-league')
  .description('CLI tool to generate historical English league data from Wikipedia')
  .version('1.0.0');

async function buildPromotionData(opts: CliOptions) {
  const { startYear, endYear } = parseSeasonRange(opts, { start: '1888', end: '2000' });
  const outputFile = buildDatasetOutput(WIKIPEDIA_DATA_SOURCES.promotion.key, opts.output);

  console.log(`🏁 Generating data from ${startYear} to ${endYear}...`);
  installInterruptHandler();

  await buildPromotionRelegation(startYear, endYear, outputFile, buildCommonRunOptions(opts));
  console.log(`\n📂 Final output written to ${outputFile}`);
}

async function buildOverviewData(opts: CliOptions) {
  const { startYear, endYear } = parseSeasonRange(opts, { start: '2008', end: '2008' });
  const outputFile = buildDatasetOutput(WIKIPEDIA_DATA_SOURCES.overview.key, opts.output);

  console.log(`🏁 Generating overview data from ${startYear} to ${endYear}...`);
  installInterruptHandler();

  await buildSeasonOverview(startYear, endYear, outputFile, buildCommonRunOptions(opts));
  console.log(`\n📂 Final overview output written to ${outputFile}`);
}

async function buildLowerTierData(opts: CliOptions) {
  const { startYear, endYear } = parseSeasonRange(opts, { start: '1979', end: '2025' });
  const outputFile = buildDatasetOutput(WIKIPEDIA_DATA_SOURCES.overview.key, opts.output);

  console.log(`🏁 Generating lower-tier supplements from ${startYear} to ${endYear}...`);
  installInterruptHandler();

  await buildLowerTierSupplement(startYear, endYear, outputFile, buildCommonRunOptions(opts));
  console.log(`\n📂 Final overview output written to ${outputFile}`);
}

const buildCommand = program
  .command('build')
  .description('Build legacy promotion/relegation dataset between given start and end years');
addYearOptions(buildCommand, { start: '1888', end: '2000' });
buildCommand.action(buildPromotionData);

const overviewCommand = program
  .command('overview')
  .description('Build the primary maintained overview dataset between given start and end years');
addYearOptions(overviewCommand, { start: '2008', end: '2008' });
overviewCommand.action(buildOverviewData);

const lowerTiersCommand = program
  .command('lower-tiers')
  .description('Build supplemental lower-tier data from configured competition source pages');
addYearOptions(lowerTiersCommand, { start: '1979', end: '2025' });
lowerTiersCommand.action(buildLowerTierData);

program.parse(process.argv);
