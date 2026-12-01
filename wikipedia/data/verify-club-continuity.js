#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runCli } from './verify-club-continuity.ts';

export * from './verify-club-continuity.ts';
export { default } from './verify-club-continuity.ts';

const isDirectExecution = process.argv[1]
  ? path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
  : false;

if (isDirectExecution) {
  await runCli(process.argv);
}
