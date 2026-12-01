import { jest } from '@jest/globals';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { runCli } from '../data/verify-json-schemas.js';

let directory;
let valid;
let invalid;
let log;
const schema = 'rows.schema.json';

beforeEach(() => {
  directory = fs.mkdtempSync(path.join(os.tmpdir(), 'footy-schema-'));
  valid = path.join(directory, 'valid.json');
  invalid = path.join(directory, 'invalid.json');
  fs.writeFileSync(
    path.join(directory, schema),
    JSON.stringify({ type: 'array', items: { type: 'integer' } })
  );
  fs.writeFileSync(valid, '[1]');
  fs.writeFileSync(invalid, JSON.stringify(Array(22).fill('invalid')));
  log = jest.spyOn(console, 'log').mockImplementation(() => {});
});
afterEach(() => {
  jest.restoreAllMocks();
  fs.rmSync(directory, { recursive: true, force: true });
});

function run(...args) {
  return runCli(['node', 'verify', '--schema-dir', directory, ...args]);
}

test.each(['json', 'text'])(
  'reports mixed validation results in %s mode and signals failure',
  (format) => {
    const previous = process.exitCode;
    try {
      run(
        '--target',
        schema + ':' + valid,
        '--target',
        schema + ':' + invalid,
        ...(format === 'json' ? ['--json'] : [])
      );
      expect(process.exitCode).toBe(1);
      const output = log.mock.calls.flat().join('\n');
      if (format === 'json') {
        const [success, failure] = JSON.parse(output);
        expect(success).toEqual({ dataFile: valid, schemaFile: schema, valid: true, errors: [] });
        expect(failure).toMatchObject({ dataFile: invalid, valid: false });
        expect(failure.errors).toHaveLength(22);
        expect(failure.errors[21]).toMatchObject({ instancePath: '/21', keyword: 'type' });
      } else {
        expect(output).toContain('No schema issues detected');
        expect(output).toContain('Issues found: 22');
        expect(output).toContain('/19 must be integer');
        expect(output).not.toContain('/20 must be integer');
        expect(output).toContain('...and 2 more issue(s)');
      }
    } finally {
      process.exitCode = previous;
    }
  }
);

test('rejects a target without a schema/data separator', () => {
  expect(() => run('--target', valid)).toThrow('Invalid --target value: ' + valid);
});
