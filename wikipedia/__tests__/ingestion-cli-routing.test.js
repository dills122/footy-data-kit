import path from 'node:path';
import { jest } from '@jest/globals';

const promotion = jest.fn();
const overview = jest.fn();
const lowerTiers = jest.fn();
jest.unstable_mockModule('../builders/parse-season-pages.js', () => ({
  buildPromotionRelegation: promotion,
}));
jest.unstable_mockModule('../builders/parse-ext-season-overview-pages.js', () => ({
  buildSeasonOverview: overview,
  buildLowerTierSupplement: lowerTiers,
}));

test.each([
  ['build', promotion, 1888, 2000, 'wiki_promotion_relegations_by_season.json'],
  ['overview', overview, 2008, 2008, 'wiki_overview_tables_by_season.json'],
  ['lower-tiers', lowerTiers, 1979, 2025, 'wiki_overview_tables_by_season.json'],
])(
  '%s dispatches its own year defaults, destination and scraper options',
  async (command, builder, start, end, filename) => {
    const outputDir = path.resolve('results');
    const previous = process.listeners('SIGINT');
    const argv = jest.replaceProperty(process, 'argv', [
      'node',
      'wiki-league',
      command,
      '--output',
      outputDir,
      '--update-only',
      '--ignore-war-years',
    ]);
    try {
      await jest.isolateModulesAsync(() => import('../cli/index.js'));
      expect(builder).toHaveBeenCalledTimes(1);
      expect(builder).toHaveBeenCalledWith(start, end, path.join(outputDir, filename), {
        updateOnly: true,
        forceUpdate: false,
        ignoreWarYears: true,
        includeWarPlaceholders: false,
      });
    } finally {
      argv.restore();
      for (const listener of process.listeners('SIGINT')) {
        if (!previous.includes(listener)) process.removeListener('SIGINT', listener);
      }
      jest.clearAllMocks();
    }
  }
);

test('overview forwards explicit years and rebuild flags through the public entry point', async () => {
  const previous = process.listeners('SIGINT');
  const argv = jest.replaceProperty(process, 'argv', [
    'node',
    'wiki-league',
    'overview',
    '-s',
    '1939',
    '-e',
    '1946',
    '-f',
    '--include-war-placeholders',
  ]);
  try {
    await jest.isolateModulesAsync(() => import('../cli/index.js'));
    expect(overview).toHaveBeenCalledWith(
      1939,
      1946,
      expect.stringMatching(/wiki_overview_tables_by_season\.json$/),
      { updateOnly: false, forceUpdate: true, ignoreWarYears: false, includeWarPlaceholders: true }
    );
  } finally {
    argv.restore();
    for (const listener of process.listeners('SIGINT')) {
      if (!previous.includes(listener)) process.removeListener('SIGINT', listener);
    }
    jest.clearAllMocks();
  }
});
