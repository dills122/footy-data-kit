import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

test('uses the prior stable asset, then the same tag, and fails if neither has data', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'footy-baseline-'));
  const output = path.join(dir, 'baseline.json');
  const env = { ...process.env, PATH: dir + path.delimiter + process.env.PATH };
  const stub = (name, body) =>
    fs.writeFileSync(path.join(dir, name), '#!/bin/sh\n' + body, { mode: 0o755 });
  const run = (tag = 'v1.11.0') =>
    execFileSync('bash', ['scripts/release-baseline.sh', tag, output], { env, stdio: 'pipe' });
  try {
    stub(
      'git',
      `if [ "$1" = tag ]; then printf '%s\\n' v1.2.0 v1.10.0 v1.11.0-rc1 v1.12.0; exit; fi
[ "$2" = refs/tags/v1.10.0:data-output/all-seasons.json ] || exit 1
printf '%s' "$TAG_DATA"`
    );
    stub(
      'gh',
      `[ "$3" = v1.10.0 ] && [ -n "$ASSET_DATA" ] || exit 1
printf '%s' "$ASSET_DATA" > "$7"`
    );
    env.ASSET_DATA = '{"seasons":{"1900":{}}}';
    env.TAG_DATA = '{"seasons":{"1901":{}}}';
    run();
    expect(fs.readFileSync(output, 'utf8')).toBe(env.ASSET_DATA);
    delete env.ASSET_DATA;
    run();
    expect(fs.readFileSync(output, 'utf8')).toBe(env.TAG_DATA);
    env.TAG_DATA = '{"seasons":{}}';
    expect(() => run()).toThrow(/Invalid or empty season baseline/);
    expect(() => run('v1.0.0')).toThrow(/No previous release tag/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
