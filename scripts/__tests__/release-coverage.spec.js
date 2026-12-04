import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import coverage from 'istanbul-lib-coverage';

test('release tooling passes its native subprocess suite', () => {
  const directory = mkdtempSync(join(tmpdir(), 'release-coverage-'));
  const preload = new URL('./release-coverage-preload.mjs', import.meta.url);
  const suite = fileURLToPath(new URL('./release-tooling.test.js', import.meta.url));
  try {
    const result = spawnSync(process.execPath, ['--test', suite], {
      encoding: 'utf8',
      env: {
        ...process.env,
        NODE_OPTIONS: [process.env.NODE_OPTIONS, '--import=' + preload.href]
          .filter(Boolean)
          .join(' '),
        RELEASE_COVERAGE_DIR: directory,
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error(result.stdout + result.stderr);

    const reports = readdirSync(directory);
    const merged = coverage.createCoverageMap(globalThis.__coverage__ ?? {});
    for (const report of reports) {
      merged.merge(JSON.parse(readFileSync(join(directory, report), 'utf8')));
    }
    for (const cli of ['archive-release.js', 'draft-release-notes.js']) {
      const filename = fileURLToPath(new URL('../' + cli, import.meta.url));
      expect(merged.fileCoverageFor(filename).toSummary().statements.covered).toBeGreaterThan(0);
    }
    globalThis.__coverage__ = Object.fromEntries(
      merged.files().map((file) => [file, merged.fileCoverageFor(file).toJSON()])
    );
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}, 120_000);
