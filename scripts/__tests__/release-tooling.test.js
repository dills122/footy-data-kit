import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { checksumsFor, inspectArchive, jsonBytes, sha256 } from '../archive-objects.js';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const run = (script, args, cwd) =>
  execFileSync(
    process.execPath,
    [fileURLToPath(new URL('../' + script, import.meta.url)), ...args],
    { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }
  );
function temporary(t) {
  const dir = mkdtempSync(join(tmpdir(), 'footy-release-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}
test('draft uses diff facts and leaves rationale and migration decisions to the author', (t) => {
  const dir = temporary(t);
  const args = ['--tag', 'v1.3.0', '--diff', 'diff.json'];
  writeFileSync(
    join(dir, 'diff.json'),
    JSON.stringify({
      summary: {
        beforeSeasonCount: 138,
        afterSeasonCount: 138,
        addedSeasonCount: 0,
        removedSeasonCount: 0,
        changedSeasonCount: 25,
      },
    })
  );
  const draft = run('draft-release-notes.js', args, dir);
  assert.match(draft, /## Summary\n\n\[Explain why/);
  assert.match(draft, /138 before, 138 after, 0 added, 0 removed, 25 changed\./);
  assert.match(draft, /## Compatibility\n\n\[Describe migration/);
  writeFileSync(join(dir, 'diff.json'), '{"summary":{}}');
  assert.throws(() => run('draft-release-notes.js', args, dir), /Invalid release diff count/);
});
test('archive rehearsal orders and verifies immutable objects across reruns', (t) => {
  const dir = temporary(t);
  const git = (...args) => execFileSync('git', args, { cwd: dir });
  git('init', '-q');
  mkdirSync(join(dir, 'docs/release-notes'), { recursive: true });
  writeFileSync(
    join(dir, 'docs/release-notes/releases.json'),
    JSON.stringify([{ tag: 'v1.2.0', date: '2026-11-30', schemaCompatibility: 'compatible' }])
  );
  writeFileSync(join(dir, 'package.json'), '{"version":"1.2.0"}');
  git('add', '.');
  git(
    '-c',
    'user.name=Test',
    '-c',
    'user.email=test@example.org',
    '-c',
    'commit.gpgSign=false',
    '-c',
    'core.hooksPath=/dev/null',
    'commit',
    '-qm',
    'release'
  );
  git('-c', 'tag.gpgSign=false', 'tag', 'v1.2.0');
  const name = 'all-seasons.json';
  const raw = '{"metadata":{"schemaVersion":1},"seasons":{"1888":{}}}';
  writeFileSync(join(dir, name), raw);
  writeFileSync(join(dir, 'notes.md'), 'Notes');
  const assets = join(dir, 'downloaded');
  mkdirSync(assets);
  writeFileSync(join(assets, name), raw);
  const rehearsal = JSON.parse(run('rehearse-archive.js', ['v1.2.0', assets], dir));
  assert.deepEqual(rehearsal, {
    tag: 'v1.2.0',
    verified: 3,
    assets: 1,
    seasons: 1,
    rerun: 'all skipped',
  });
  const prefix = join(dir, 'snapshot');
  mkdirSync(prefix);
  const cli = (args) => run('archive-release.js', args, dir);
  const plan = (...files) =>
    JSON.parse(cli(['--dry-run', '--tag', 'v1.2.0', '--existing', prefix, ...files]));
  const result = plan('notes.md', name);
  assert.deepEqual(result, plan(name, 'notes.md'));
  const { manifest, checksums } = result;
  assert.deepEqual(result.afterManifest, [
    { action: 'verify', prefix: 'releases/v1.2.0/' },
    { action: 'would-update-after-verification', key: 'index/releases.json' },
    { action: 'would-recompute-after-verification', key: 'index/latest.json' },
  ]);
  assert.equal(manifest.counts.seasons, 1);
  assert.deepEqual(
    result.plan.map((x) => x.key),
    [name + '.gz', 'notes.md', 'SHA256SUMS', 'manifest.json'].map((n) => 'releases/v1.2.0/' + n)
  );
  assert.ok(result.plan.every((x) => x.action === 'would-create'));
  const gz = gzipSync(raw, { level: 9 });
  gz[9] = 255;
  const digest = createHash('sha256').update(gz).digest('hex');
  assert.equal(manifest.files[0].sha256, digest);
  assert.equal(manifest.files[0].bytes, gz.length);
  assert.ok(checksums.startsWith(digest + '  ' + name + '.gz\n'));
  writeFileSync(join(prefix, name + '.gz'), gz);
  assert.equal(plan(name, 'notes.md').plan[0].action, 'skip');
  const extra = join(prefix, 'club-metadata.json.gz');
  writeFileSync(extra, 'previously staged');
  assert.throws(() => plan(name), /Unexpected archived object: club-metadata\.json\.gz/);
  rmSync(extra);
  writeFileSync(join(prefix, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  assert.throws(() => plan(name, 'notes.md'), /Missing or conflicting/);
  writeFileSync(join(prefix, 'notes.md'), 'Notes');
  writeFileSync(join(prefix, 'SHA256SUMS'), checksums);
  assert.ok(plan(name, 'notes.md').plan.every((x) => x.action === 'skip'));
  const listing = join(dir, 'listing.json');
  const response = {
    Prefix: 'releases/v1.2.0/',
    Contents: result.plan.map(({ key }) => ({
      Key: key,
      Size: readFileSync(join(prefix, key.split('/').at(-1))).length,
    })),
  };
  const verify = () =>
    JSON.parse(
      run(
        'verify-archive.js',
        ['--manifest', join(prefix, 'manifest.json'), '--existing', prefix, '--listing', listing],
        dir
      )
    );
  writeFileSync(listing, JSON.stringify(response));
  assert.deepEqual(verify(), { tag: 'v1.2.0', verified: 4 });
  writeFileSync(listing, JSON.stringify({ ...response, Prefix: 'releases/v1.3.0/' }));
  assert.throws(verify, /Unexpected archive listing or prefix/);
  for (const path of ['manifest.json', 'SHA256SUMS', name + '.gz']) {
    const bytes = readFileSync(join(prefix, path));
    writeFileSync(join(prefix, path), 'corrupt');
    assert.throws(() => plan(name, 'notes.md'), /Missing or conflicting/);
    writeFileSync(join(prefix, path), bytes);
  }
  assert.throws(() => cli(['--tag', 'v1.2.0', name]), /Usage:/);
});
test('an explicit catalog can describe a release that predates the tagged catalog', (t) => {
  const dir = temporary(t);
  const git = (...args) => execFileSync('git', args, { cwd: dir, encoding: 'utf8' }).trim();
  git('init', '-q');
  writeFileSync(join(dir, 'package.json'), '{"version":"0.8.2"}');
  git('add', 'package.json');
  git(
    '-c',
    'user.name=Test',
    '-c',
    'user.email=test@example.org',
    '-c',
    'commit.gpgSign=false',
    '-c',
    'core.hooksPath=/dev/null',
    'commit',
    '-qm',
    'old release'
  );
  git('-c', 'tag.gpgSign=false', 'tag', 'v0.8.2');
  writeFileSync(join(dir, 'package.json'), '{"version":"1.2.0"}');
  writeFileSync(join(dir, 'all-seasons.json'), '{"seasons":{},"metadata":{"schemaVersion":1}}');
  const catalog = join(dir, 'catalog.json');
  writeFileSync(
    catalog,
    JSON.stringify([{ tag: 'v0.8.2', date: '2026-06-17', schemaCompatibility: 'compatible' }])
  );
  const archive = () =>
    JSON.parse(
      run(
        'archive-release.js',
        ['--dry-run', '--tag', 'v0.8.2', '--catalog', catalog, 'all-seasons.json'],
        dir
      )
    );
  const { manifest } = archive();
  assert.equal(manifest.packageVersion, '0.8.2');
  assert.equal(manifest.gitSha, git('rev-parse', 'HEAD'));
  assert.equal(manifest.releasedAt, '2026-06-17');
  writeFileSync(catalog, '[]');
  assert.throws(archive, /Incomplete or inconsistent release metadata/);
});
test('release and backfill enable fallback, and docs dispatch tolerates optional job failure', () => {
  const workflow = (name) =>
    readFileSync(new URL('../../.github/workflows/' + name, import.meta.url), 'utf8');
  for (const name of ['release.yml', 'release-explorer-links.yml'])
    assert.match(
      workflow(name),
      /node scripts\/create-jsonhero-release-links\.js[^\n]*(?:\\\n[^\n]*)*--allow-fallback/m
    );
  assert.match(workflow('release.yml'), /jsonhero-release:\n {4}continue-on-error: true/);
  assert.match(
    workflow('release.yml'),
    /dispatch-docs:\n {4}if: .* !cancelled\(\) && needs.release.result == 'success'/
  );
});

test('backfill writes the create-from-URL link when a redirect is malformed', (t) => {
  const dir = temporary(t);
  const mock = join(dir, 'mock.cjs');
  writeFileSync(
    mock,
    `
const { EventEmitter } = require('node:events');
require('node:https').request = (_url, _options, callback) => Object.assign(new EventEmitter(), {
  setTimeout() {},
  end() {
    setImmediate(() => {
      const response = Object.assign(new EventEmitter(), {statusCode: 302, headers: {location: 'https://['}, resume() {}});
      callback(response);
      response.emit('end');
    });
  },
});
`
  );
  const output = join(dir, 'release-assets', 'explorer-links.json');
  const asset = 'all-seasons.json';
  const url = execFileSync(
    process.execPath,
    [
      '--require',
      mock,
      fileURLToPath(new URL('../create-jsonhero-release-links.js', import.meta.url)),
      '--allow-fallback',
      '--tag',
      'v1.2.0',
      '--repo',
      'example/football',
      '--asset',
      asset,
      '--output',
      output,
    ],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }
  ).trim();
  const {
    explorer: { jsonHero },
  } = JSON.parse(readFileSync(output, 'utf8'));
  assert.equal(jsonHero.status, 'fallback');
  assert.equal(jsonHero.url, null);
  assert.equal(url, jsonHero.createUrl);
  assert.equal(
    new URL(url).searchParams.get('jsonUrl'),
    'https://github.com/example/football/releases/download/v1.2.0/' + asset
  );
});

const body = Buffer.from('release');
const file = {
  logicalName: 'release.md',
  path: 'release.md',
  bytes: body.length,
  sha256: sha256(body),
};
const manifest = { tag: 'v1.2.0', archiveVersion: 1, files: [file] };
const prefix = 'releases/v1.2.0/';
const objects = new Map([
  [prefix + file.path, body],
  [prefix + 'SHA256SUMS', Buffer.from(checksumsFor([file]))],
  [prefix + 'manifest.json', jsonBytes(manifest)],
]);
const entries = [...objects].map(([Key, bytes]) => ({ Key, Size: bytes.length }));
const client = (page) => ({ listObjectsV2: () => page, getBytes: (key) => objects.get(key) });

test('reads all pages before declaring the release verified', async () => {
  const reader = client();
  reader.listObjectsV2 = ({ Prefix, ContinuationToken }) => {
    assert.equal(Prefix, prefix);
    return ContinuationToken === 'next'
      ? { Contents: entries.slice(1) }
      : { Contents: entries.slice(0, 1), IsTruncated: true, NextContinuationToken: 'next' };
  };
  assert.equal((await inspectArchive(manifest, reader)).length, 3);
});

test('rejects incomplete, duplicate, out-of-prefix and nested listings', async () => {
  for (const page of [
    { Contents: entries.slice(1) },
    { Contents: [...entries, entries[0]] },
    { Prefix: 'releases/', Contents: entries },
    { Contents: [{ Key: 'index/latest.json', Size: 0 }] },
    { CommonPrefixes: [{ Prefix: prefix + 'nested/' }] },
    { Contents: entries, IsTruncated: true },
    { Contents: [], IsTruncated: true, NextContinuationToken: 'again' },
  ])
    await assert.rejects(inspectArchive(manifest, client(page)));
});

test('rejects wrong sizes, same-size corruption and unsafe manifest paths', async () => {
  await assert.rejects(
    inspectArchive(manifest, client({ Contents: [{ ...entries[0], Size: 0 }] })),
    /conflicting/
  );
  await assert.rejects(
    inspectArchive(manifest, {
      ...client({ Contents: entries }),
      getBytes: () => Buffer.from('corrupt'),
    }),
    /conflicting/
  );
  await assert.rejects(
    inspectArchive({ ...manifest, files: [{ ...file, path: '../release.md' }] }, client()),
    /Invalid archive manifest/
  );
});
