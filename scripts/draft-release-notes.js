#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { renderReleaseNotes } from '../wikipedia/data/build-release-notes.js';

const { values } = parseArgs({ options: { tag: { type: 'string' }, diff: { type: 'string' } } });
if (!/^v\d+\.\d+\.\d+$/.test(values.tag) || !values.diff) {
  throw new Error(
    'Usage: node scripts/draft-release-notes.js --tag vX.Y.Z --diff release-diff.json'
  );
}
const diff = JSON.parse(readFileSync(values.diff, 'utf8'));
for (const key of [
  'beforeSeasonCount',
  'afterSeasonCount',
  'addedSeasonCount',
  'removedSeasonCount',
  'changedSeasonCount',
]) {
  if (!Number.isSafeInteger(diff.summary?.[key]) || diff.summary[key] < 0) {
    throw new Error(`Invalid release diff count: ${key}`);
  }
}
const manualMarkdown = `## Summary

[Explain why the changes matter to consumers.]

## Data Changes

[Describe the most important corrections or additions.]

## Compatibility

[Describe migration steps, or confirm that none are needed.]
`;
process.stdout.write(renderReleaseNotes({ tag: values.tag, diff, manualMarkdown }));
