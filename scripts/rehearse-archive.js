#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { archiveBytes, jsonBytes, regularFile } from './archive-objects.js';

const [tag, assets] = process.argv.slice(2);
if (!tag || !assets || process.argv.length !== 4)
  throw new Error('Usage: node scripts/rehearse-archive.js TAG DOWNLOADED_ASSET_DIRECTORY');
const run = (script, args) =>
  JSON.parse(
    execFileSync(process.execPath, [fileURLToPath(new URL(script, import.meta.url)), ...args], {
      encoding: 'utf8',
    })
  );
const paths = readdirSync(assets).map((name) => join(assets, name));
const plan = (...args) =>
  run('archive-release.js', ['--dry-run', '--tag', tag, ...args, '--', ...paths]);
const snapshot = mkdtempSync(join(tmpdir(), 'footy-rehearsal-'));
try {
  const { manifest, checksums } = plan();
  for (const { path, logicalName } of manifest.files)
    writeFileSync(
      join(snapshot, path),
      archiveBytes(logicalName, regularFile(join(assets, logicalName)))
    );
  writeFileSync(join(snapshot, 'SHA256SUMS'), checksums);
  const manifestPath = join(snapshot, 'manifest.json');
  writeFileSync(manifestPath, jsonBytes(manifest));
  const verified = run('verify-archive.js', ['--manifest', manifestPath, '--existing', snapshot]);
  const rerun = plan('--existing', snapshot);
  if (!rerun.plan.every((object) => object.action === 'skip'))
    throw new Error('Rerun changed sealed release');
  console.log(
    JSON.stringify({
      ...verified,
      assets: paths.length,
      seasons: manifest.counts.seasons,
      rerun: 'all skipped',
    })
  );
} finally {
  rmSync(snapshot, { recursive: true, force: true });
}
