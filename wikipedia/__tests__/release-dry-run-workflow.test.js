import { jest } from '@jest/globals';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const execute = jest.fn();
jest.unstable_mockModule('node:child_process', () => ({ execFileSync: execute }));
const { runCli } = await import('../../scripts/release-dry-run-data.js');
let output;

beforeEach(() => {
  output = fs.mkdtempSync(path.join(os.tmpdir(), 'dry-run-workflow-'));
  execute.mockReset().mockImplementation((_, [script, ...args]) => {
    const file = args[args.indexOf('--output') + 1];
    if (script.endsWith('combine-output-files.js')) {
      fs.writeFileSync(file, JSON.stringify({ seasons: { 1979: {} } }));
    }
    if (script.endsWith('generate-club-metadata-seed.js')) {
      fs.writeFileSync(file, JSON.stringify({ clubs: { Albion: {} } }));
    }
  });
});
afterEach(() => fs.rmSync(output, { recursive: true, force: true }));

function run(...args) {
  runCli(['node', 'release', '--output', output, ...args]);
}

test('rebuilds the output and verifies the published full and minified datasets', () => {
  const stale = path.join(output, 'stale');
  fs.writeFileSync(stale, '');
  run('--start', '1978', '--end', '1979', '--min-season-count', '1');
  expect(fs.existsSync(stale)).toBe(false);
  const commands = execute.mock.calls.map(([, args]) => args);
  expect(commands).toContainEqual([
    'wikipedia/cli/index.js',
    'lower-tiers',
    '--start',
    '1979',
    '--end',
    '1979',
    '--output',
    output,
    '--force-update',
  ]);
  const schemaCheck = commands.at(-1);
  expect(schemaCheck[0]).toBe('wikipedia/data/verify-json-schemas.js');
  for (const dataset of [
    'all-seasons',
    'all-seasons.min',
    'wiki_overview_tables_by_season',
    'wiki_overview_tables_by_season.min',
  ]) {
    expect(schemaCheck).toContain(
      'football-data.schema.json:' + path.join(output, dataset + '.json')
    );
  }
  expect(schemaCheck).toContain(
    'club-metadata.schema.json:' + path.join(output, 'club-metadata.json')
  );
});

test('preserves prior files on resume and stops before minification when seasons are missing', () => {
  const checkpoint = path.join(output, 'checkpoint');
  fs.writeFileSync(checkpoint, 'saved');
  expect(() => run('--start', '1900', '--end', '1901', '--skip-clean')).toThrow(
    /expected at least 2 season/
  );
  expect(fs.readFileSync(checkpoint, 'utf8')).toBe('saved');
  const commands = execute.mock.calls.map(([, args]) => args);
  expect(commands.some((args) => args.includes('lower-tiers'))).toBe(false);
  expect(commands.some((args) => args.includes('scripts/minify-json.js'))).toBe(false);
});
