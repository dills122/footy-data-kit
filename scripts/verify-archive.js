#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { directoryClient, inspectArchive, regularFile } from './archive-objects.js';

const { values } = parseArgs({
  options: {
    manifest: { type: 'string' },
    existing: { type: 'string' },
    listing: { type: 'string' },
  },
});
if (!values.manifest || !values.existing)
  throw new Error(
    'Usage: node scripts/verify-archive.js --manifest FILE --existing LOCAL_RELEASE_PREFIX [--listing LIST_OBJECTS_V2_JSON]'
  );
const manifest = JSON.parse(regularFile(values.manifest));
const client = directoryClient(values.existing);
if (values.listing) {
  const page = JSON.parse(regularFile(values.listing));
  client.listObjectsV2 = ({ ContinuationToken }) => {
    if (ContinuationToken) throw new Error('Supply a complete, untruncated listing');
    return page;
  };
}
const objects = await inspectArchive(manifest, client);
console.log(JSON.stringify({ tag: manifest.tag, verified: objects.length }));
