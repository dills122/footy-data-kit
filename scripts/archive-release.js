#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import {
  archiveBytes,
  checksumsFor,
  directoryClient,
  inspectArchive,
  regularFile,
  sha256,
} from './archive-objects.js';
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { parseArgs } from 'node:util';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    'dry-run': { type: 'boolean' },
    tag: { type: 'string' },
    existing: { type: 'string' },
    catalog: { type: 'string' },
  },
});
const tag = values.tag;
if (!values['dry-run'] || !/^v\d+\.\d+\.\d+$/.test(tag) || !positionals.length) {
  throw new Error(
    'Usage: node scripts/archive-release.js --dry-run --tag vX.Y.Z [--catalog RELEASES_JSON] [--existing LOCAL_RELEASE_PREFIX] <shipped-asset>...'
  );
}
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const gitSha = git('rev-parse', '--verify', `refs/tags/${tag}^{commit}`);
const taggedJson = (file) => JSON.parse(git('show', `${gitSha}:${file}`));
const catalog = values.catalog
  ? JSON.parse(readFileSync(values.catalog, 'utf8'))
  : taggedJson('docs/release-notes/releases.json');
const release = catalog.find((entry) => entry.tag === tag);
const packageVersion = taggedJson('package.json').version;
if (`v${packageVersion}` !== tag || !release?.date || !release.schemaCompatibility) {
  throw new Error(`Incomplete or inconsistent release metadata for ${tag}`);
}
const contentTypes = { json: 'application/json', md: 'text/markdown', zip: 'application/zip' };
const inputs = new Map();
for (const file of positionals) {
  const name = basename(file);
  if (!/^[\w.-]+\.(json|md|zip)$/.test(name) || name === 'manifest.json' || inputs.has(name)) {
    throw new Error(`Invalid or duplicate release asset name: ${name}`);
  }
  inputs.set(name, file);
}
const combined = inputs.get('all-seasons.min.json') ?? inputs.get('all-seasons.json');
if (!combined)
  throw new Error('Include a shipped all-seasons dataset to establish counts and schema version.');
const dataset = JSON.parse(regularFile(combined));
if (
  !dataset.seasons ||
  typeof dataset.seasons !== 'object' ||
  Array.isArray(dataset.seasons) ||
  !Number.isInteger(dataset.metadata?.schemaVersion)
) {
  throw new Error('Invalid combined release dataset');
}

const files = [];
for (const logicalName of [...inputs.keys()].sort()) {
  const raw = regularFile(inputs.get(logicalName));
  const gzip = logicalName.endsWith('.json');
  const payload = archiveBytes(logicalName, raw);
  const path = gzip ? logicalName + '.gz' : logicalName;
  files.push({
    path,
    logicalName,
    contentType: contentTypes[logicalName.split('.').at(-1)],
    ...(gzip ? { contentEncoding: 'gzip' } : {}),
    bytes: payload.length,
    sha256: sha256(payload),
  });
}
const manifest = {
  tag,
  packageVersion,
  gitSha,
  releasedAt: release.date,
  schemaVersion: dataset.metadata.schemaVersion,
  schemaCompatibility: release.schemaCompatibility,
  archiveVersion: 1,
  files,
  counts: { seasons: Object.keys(dataset.seasons).length },
};
const checksums = checksumsFor(files);
const existing = values.existing;
const plan = await inspectArchive(manifest, directoryClient(existing, { allowMissing: true }), {
  planning: true,
});
const afterManifest = [
  { action: 'verify', prefix: `releases/${tag}/` },
  { action: 'would-update-after-verification', key: 'index/releases.json' },
  { action: 'would-recompute-after-verification', key: 'index/latest.json' },
];
process.stdout.write(JSON.stringify({ manifest, checksums, plan, afterManifest }, null, 2) + '\n');
