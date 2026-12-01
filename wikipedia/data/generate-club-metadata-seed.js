#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runCli } from './generate-club-metadata-seed.ts';

export * from './generate-club-metadata-seed.ts';
export { default } from './generate-club-metadata-seed.ts';

const isDirectExecution = process.argv[1]
  ? path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
  : false;

if (isDirectExecution) {
  runCli(process.argv);
}
