import { createHash } from 'node:crypto';
import { lstatSync, readdirSync, readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';

export const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
export const jsonBytes = (value) => Buffer.from(JSON.stringify(value, null, 2) + '\n');
export const checksumsFor = (files) =>
  files.map(({ sha256, path }) => `${sha256}  ${path}\n`).join('');

export function archiveBytes(name, raw) {
  if (!name.endsWith('.json')) return raw;
  const bytes = gzipSync(raw, { level: 9 });
  // RFC 1952's OS field is informational. Pin it across platforms.
  bytes[9] = 255;
  return bytes;
}

export function regularFile(path) {
  if (!lstatSync(path).isFile()) throw new Error('Expected a regular file: ' + path);
  return readFileSync(path);
}

// The directory represents the contents of one release prefix. Never follow symlinks.
export function directoryClient(directory, { allowMissing = false } = {}) {
  const stat = directory && lstatSync(directory, { throwIfNoEntry: false });
  if (directory && !(allowMissing && !stat) && !stat?.isDirectory())
    throw new Error('Expected release directory');
  return {
    listObjectsV2({ Prefix }) {
      const names = stat ? readdirSync(directory) : [];
      return {
        Prefix,
        Contents: names.map((name) => {
          const stat = lstatSync(join(directory, name));
          if (!stat.isFile()) throw new Error('Unexpected archived object: ' + name);
          return { Key: Prefix + name, Size: stat.size };
        }),
      };
    },
    getBytes(key) {
      return regularFile(join(directory, key.split('/').at(-1)));
    },
  };
}

export async function inspectArchive(manifest, client, { planning = false } = {}) {
  if (
    typeof manifest.tag !== 'string' ||
    !/^v\d+\.\d+\.\d+$/.test(manifest.tag) ||
    manifest.archiveVersion !== 1 ||
    !Array.isArray(manifest.files) ||
    !manifest.files.length
  )
    throw new Error('Invalid archive manifest');
  const prefix = 'releases/' + manifest.tag + '/';
  const expected = new Map();
  for (const file of manifest.files) {
    if (
      typeof file.logicalName !== 'string' ||
      !/^[\w.-]+\.(json|zip|md)$/.test(file.logicalName) ||
      file.logicalName === 'manifest.json' ||
      file.path !==
        (file.logicalName.endsWith('.json') ? file.logicalName + '.gz' : file.logicalName) ||
      expected.has(file.path) ||
      !Number.isSafeInteger(file.bytes) ||
      file.bytes < 0 ||
      typeof file.sha256 !== 'string' ||
      !/^[a-f0-9]{64}$/.test(file.sha256)
    )
      throw new Error('Invalid archive manifest file');
    expected.set(file.path, file);
  }
  for (const [name, body] of [
    ['SHA256SUMS', Buffer.from(checksumsFor(manifest.files))],
    ['manifest.json', jsonBytes(manifest)],
  ])
    expected.set(name, { bytes: body.length, sha256: sha256(body) });

  const seen = new Set();
  const tokens = new Set();
  let token;
  do {
    const page = await client.listObjectsV2({
      Prefix: prefix,
      ...(token && { ContinuationToken: token }),
    });
    if (
      !page ||
      typeof page !== 'object' ||
      Array.isArray(page) ||
      (page.Prefix !== undefined && page.Prefix !== prefix) ||
      page.CommonPrefixes?.length ||
      (page.Contents !== undefined && !Array.isArray(page.Contents))
    )
      throw new Error('Unexpected archive listing or prefix');
    for (const { Key, Size } of page.Contents ?? []) {
      const name = Key.slice(prefix.length);
      if (!Key.startsWith(prefix) || !expected.has(name) || seen.has(name))
        throw new Error('Unexpected archived object: ' + Key.replace(prefix, ''));
      const file = expected.get(name);
      if (Size !== file.bytes || sha256(await client.getBytes(Key)) !== file.sha256)
        throw new Error('Missing or conflicting archived object: ' + Key);
      seen.add(name);
    }
    if (page.IsTruncated !== undefined && typeof page.IsTruncated !== 'boolean')
      throw new Error('Invalid listing pagination');
    token = page.NextContinuationToken;
    if (
      page.IsTruncated
        ? typeof token !== 'string' || !token || tokens.has(token)
        : token !== undefined
    )
      throw new Error('Invalid listing pagination');
    tokens.add(token);
  } while (token);
  return [...expected.keys()].map((name) => {
    const exists = seen.has(name);
    if (!exists && (!planning || seen.has('manifest.json')))
      throw new Error('Missing or conflicting archived object: ' + prefix + name);
    return { key: prefix + name, action: exists ? 'skip' : 'would-create' };
  });
}
