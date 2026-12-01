import { jest } from '@jest/globals';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

test.each([
  [[], 'Missing required --tag'],
  [['--tag', 'v1.0.0'], 'Missing required --output'],
  [['--tag', 'v1.0.0', '--output', 'OUTPUT', '--timeout-ms', '0'], 'Invalid --timeout-ms'],
  [['--unexpected'], 'Unknown argument'],
])('rejects invalid release-link arguments %j before creating an asset', async (args, expected) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'link-errors-'));
  const output = path.join(root, 'links.json');
  const previousExitCode = process.exitCode;
  const error = jest.spyOn(console, 'error').mockImplementation(() => {});
  jest.replaceProperty(process, 'argv', [
    'node',
    'links',
    ...args.map((value) => (value === 'OUTPUT' ? output : value)),
  ]);
  try {
    await jest.isolateModulesAsync(() => import('../../scripts/create-jsonhero-release-links.js'));
    expect(error).toHaveBeenCalledWith(expect.stringContaining(expected));
    expect(process.exitCode).toBe(1);
    expect(fs.existsSync(output)).toBe(false);
  } finally {
    process.exitCode = previousExitCode;
    jest.restoreAllMocks();
    fs.rmSync(root, { recursive: true, force: true });
  }
});
