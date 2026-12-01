import { jest } from '@jest/globals';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

let directory;

beforeEach(() => {
  directory = fs.mkdtempSync(path.join(os.tmpdir(), 'footy-minify-'));
});
afterEach(() => {
  jest.restoreAllMocks();
  fs.rmSync(directory, { recursive: true, force: true });
});

async function run(...args) {
  jest.replaceProperty(process, 'argv', ['node', 'minify-json', ...args]);
  await jest.isolateModulesAsync(() => import('../../scripts/minify-json.js'));
}

test('minifies multiple files alongside their originals, including extensionless inputs', async () => {
  const inputs = ['season.json', 'teams'].map((name) => path.join(directory, name));
  const source = '{ "clubs": ["A B", "C"] }\n';
  for (const input of inputs) fs.writeFileSync(input, source);
  await run('--suffix', '.compact', ...inputs);
  for (const input of inputs) expect(fs.readFileSync(input, 'utf8')).toBe(source);
  for (const output of ['season.compact.json', 'teams.compact.json']) {
    expect(fs.readFileSync(path.join(directory, output), 'utf8')).toBe('{"clubs":["A B","C"]}');
  }
});

test('in-place mode rewrites only the original file', async () => {
  const file = path.join(directory, 'season.json');
  fs.writeFileSync(file, '[ 1, null ]');
  await run('--in-place', file);
  expect(fs.readFileSync(file, 'utf8')).toBe('[1,null]');
  expect(fs.readdirSync(directory)).toEqual(['season.json']);
});

test('rejects malformed JSON without overwriting the input', () => {
  const file = path.join(directory, 'broken.json');
  fs.writeFileSync(file, '[1,');
  const script = fileURLToPath(new URL('../../scripts/minify-json.js', import.meta.url));
  const result = spawnSync(process.execPath, [script, '--in-place', file], { encoding: 'utf8' });
  expect(result.status).toBe(1);
  expect(result.stderr).toContain('Failed to parse ' + file);
  expect(fs.readFileSync(file, 'utf8')).toBe('[1,');
});
