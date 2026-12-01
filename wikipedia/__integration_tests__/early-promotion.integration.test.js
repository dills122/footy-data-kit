import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildPromotionRelegation } from '../builders/parse-season-pages.js';
import { parseRequestedSources } from './source-selection.js';

// From the interrupted Football League refresh: raw movement lists and top-flight
// table order, before the builder compared adjacent seasons.
const checkpoint = JSON.parse(
  readFileSync(new URL('./fixtures/promotion-checkpoint-1889-1899.json', import.meta.url), 'utf8')
);
const requested = parseRequestedSources(process.env.WIKI_TEST_SOURCE);
const promotion = !requested || requested.has('promotion') ? describe : describe.skip;

promotion('Resuming the early Football League promotion build', () => {
  let seasons;
  beforeAll(async () => {
    const directory = mkdtempSync(join(tmpdir(), 'promotion-checkpoint-'));
    try {
      const output = join(directory, 'seasons.json');
      const records = Object.fromEntries(
        Object.entries(checkpoint).map(([year, { promoted, relegated, topFlight }]) => [
          year,
          {
            seasonInfo: { promoted, relegated },
            tier1: { table: topFlight.map((team) => ({ team })) },
          },
        ])
      );
      writeFileSync(output, JSON.stringify({ seasons: records }));
      await buildPromotionRelegation(1889, 1899, output, { updateOnly: true });
      seasons = JSON.parse(readFileSync(output, 'utf8')).seasons;
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });

  test.each([
    [1889, ['Sunderland'], ['Stoke']],
    [1890, ['Stoke', 'Darwen'], []],
    [1891, ['Nottingham Forest', 'The Wednesday', 'Newton Heath'], ['Darwen']],
    [1892, ['Sheffield United', 'Darwen'], ['Notts County', 'Accrington']],
    [1893, ['Small Heath', 'Liverpool'], ['Darwen', 'Newton Heath']],
    [1894, ['Bury'], ['Liverpool']],
    [1895, ['Liverpool'], ['Small Heath']],
    [1896, ['Notts County'], ['Burnley']],
    [1898, ['Manchester City', 'Glossop'], ['Bolton Wanderers', 'The Wednesday']],
  ])('%i persists the published top-flight movement lists', (year, promoted, relegated) => {
    expect(seasons[year].seasonInfo).toMatchObject({ promoted, relegated });
  });
});
