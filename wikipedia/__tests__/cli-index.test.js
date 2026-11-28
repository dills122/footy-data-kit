import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const CLI_PATH = fileURLToPath(new URL('../cli/index.js', import.meta.url));

function runCli(...args) {
  return spawnSync(process.execPath, [CLI_PATH, ...args], { encoding: 'utf8' });
}

describe('wiki-league CLI', () => {
  test('help lists the supported ingestion commands without the legacy bridge', () => {
    const result = runCli('--help');

    expect(result.status).toBe(0);
    expect(result.stdout).toMatch(/^\s+build\s/m);
    expect(result.stdout).toMatch(/^\s+overview\s/m);
    expect(result.stdout).toMatch(/^\s+lower-tiers\s/m);
    expect(result.stdout).not.toMatch(/^\s+combined\s/m);
  });
});
