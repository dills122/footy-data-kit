import { readFile } from 'node:fs/promises';
import { matchesGlob, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import config from '../../jest.config.js';
import transformer from '../jest-typescript-transformer.cjs';

const root = fileURLToPath(new URL('../../', import.meta.url));

export async function load(url, context, nextLoad) {
  if (!url.startsWith('file:')) return nextLoad(url, context);
  const filename = fileURLToPath(url);
  const path = relative(root, filename);
  const measured = config.collectCoverageFrom.reduce(
    (included, pattern) =>
      matchesGlob(path, pattern.replace(/^!/, '')) ? !pattern.startsWith('!') : included,
    false
  );
  if (!measured) return nextLoad(url, context);

  const { createInstrumenter } = await import('istanbul-lib-instrument');
  const source = await readFile(filename, 'utf8');
  const { code, map } = filename.endsWith('.ts')
    ? transformer.process(source, filename)
    : { code: source };
  return {
    format: 'module',
    shortCircuit: true,
    source: createInstrumenter({ esModules: true }).instrumentSync(code, filename, map),
  };
}
