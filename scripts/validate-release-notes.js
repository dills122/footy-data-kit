#!/usr/bin/env node

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { register } from 'node:module';

// Node 20 needs a loader for the TypeScript implementation.
if (!process.features.typescript) {
  register('../wikipedia/data/verify-json-schemas-loader.js', import.meta.url, {
    data: new URL('./validate-release-notes.ts', import.meta.url).href,
  });
}

const implementation = await import('./validate-release-notes.ts');
export const {
  extractMarkdownSections,
  validateReleaseManifest,
  validateReleaseNoteMarkdown,
  validateReleaseNotes,
  runCli,
} = implementation;
export default implementation.default;

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runCli(process.argv);
}
