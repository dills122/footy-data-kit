#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { parseArgs } from 'node:util';
import { gzipSync } from 'node:zlib';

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
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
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
const dataset = JSON.parse(readFileSync(combined, 'utf8'));
if (
  !dataset.seasons ||
  typeof dataset.seasons !== 'object' ||
  Array.isArray(dataset.seasons) ||
  !Number.isInteger(dataset.metadata?.schemaVersion)
) {
  throw new Error('Invalid combined release dataset');
}

// A local snapshot stands in for an existing R2 release prefix during rehearsal.
function snapshotNames(prefix) {
  if (!prefix) return [];
  try {
    return readdirSync(prefix);
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}
const existingNames = new Set(snapshotNames(values.existing));
const sealed = existingNames.has('manifest.json');
const plan = [];
function verifyAndPlan(name, bytes) {
  const existing = existingNames.has(name) ? readFileSync(join(values.existing, name)) : null;
  if ((sealed && existing === null) || (existing !== null && !existing.equals(bytes))) {
    throw new Error(`Missing or conflicting archived object: ${name}`);
  }
  plan.push({
    key: `releases/${tag}/${name}`,
    action: existing === null ? 'would-create' : 'skip',
  });
}
const files = [];
for (const logicalName of [...inputs.keys()].sort()) {
  const raw = readFileSync(inputs.get(logicalName));
  const gzip = logicalName.endsWith('.json');
  const payload = gzip ? gzipSync(raw, { level: 9 }) : raw;
  // RFC 1952's OS field is informational. Pin it for identical cross-platform headers.
  if (gzip) payload[9] = 255;
  const path = gzip ? logicalName + '.gz' : logicalName;
  files.push({
    path,
    logicalName,
    contentType: contentTypes[logicalName.split('.').at(-1)],
    ...(gzip ? { contentEncoding: 'gzip' } : {}),
    bytes: payload.length,
    sha256: sha256(payload),
  });
  verifyAndPlan(path, payload);
}
const plannedNames = new Set([...files.map((file) => file.path), 'SHA256SUMS', 'manifest.json']);
for (const name of existingNames) {
  if (!plannedNames.has(name)) throw new Error(`Unexpected archived object: ${name}`);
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
const checksums = files.map(({ sha256, path }) => `${sha256}  ${path}\n`).join('');
verifyAndPlan('SHA256SUMS', Buffer.from(checksums));
verifyAndPlan('manifest.json', Buffer.from(JSON.stringify(manifest, null, 2) + '\n'));
process.stdout.write(JSON.stringify({ manifest, checksums, plan }, null, 2) + '\n');
