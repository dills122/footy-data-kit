import { jest } from '@jest/globals';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { combineFootballDataFiles, runCli } from '../data/combine-output-files.js';
let dir, input, output;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'combine-diagnostics-'));
  input = join(dir, 'input.json');
  output = join(dir, 'combined.json');
});
afterEach(() => {
  jest.restoreAllMocks();
  rmSync(dir, { recursive: true, force: true });
});

test('reports excluded seasons and distinguishes war suspensions from missing standings', () => {
  writeFileSync(
    input,
    JSON.stringify({
      seasons: { 1915: {}, 1900: {}, unknown: {}, 1901: { tier1: { table: [{ team: 'Elm' }] } } },
    })
  );
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});
  const { stats } = runCli(['node', 'combine', input, '--output', output]);
  expect(stats).toMatchObject({
    removedWarSeasons: 1,
    missingSeasonNumbers: [1900],
    nonNumericMissing: ['unknown'],
  });
  expect(Object.keys(JSON.parse(readFileSync(output)).seasons)).toEqual(['1901']);
  for (const line of [
    'Removing 1 war suspension season',
    'Needs attention: 1900',
    'Unparsed season keys: unknown',
  ])
    expect(log).toHaveBeenCalledWith(expect.stringContaining(line));
});

test('identifies which input failed and preserves a previous export', () => {
  writeFileSync(output, 'previous export');
  writeFileSync(input, 'broken json');
  expect(() => combineFootballDataFiles({ inputs: [input], output })).toThrow(
    'Failed to load ' + input
  );
  writeFileSync(input, '{"seasons":{}}');
  expect(() =>
    combineFootballDataFiles({
      inputs: [input],
      output,
      clubMetadataInputs: ['missing.json'],
      cwd: dir,
    })
  ).toThrow('Club metadata file not found: missing.json');
  expect(() => combineFootballDataFiles({ inputs: [], output })).toThrow('At least one input file');
  expect(readFileSync(output, 'utf8')).toBe('previous export');
});
