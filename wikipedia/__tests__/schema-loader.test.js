import { jest } from '@jest/globals';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { initialize, load } from '../data/verify-json-schemas-loader.js';

test('transpiles the registered verifier as ESM and leaves other modules to the next loader', async () => {
  const directory = mkdtempSync(join(tmpdir(), 'footy-loader-'));
  try {
    const file = join(directory, 'verifier.ts');
    writeFileSync(file, 'export const accepts = (n: number): boolean => n > 0;');
    const url = pathToFileURL(file).href;
    initialize(url);
    const context = { format: 'module' };
    const next = jest.fn().mockResolvedValue({ format: 'commonjs' });
    const result = await load(url, context, next);
    expect(result).toMatchObject({ format: 'module', shortCircuit: true });
    const compiled = join(directory, 'verifier.mjs');
    writeFileSync(compiled, result.source);
    const { accepts } = await import(pathToFileURL(compiled).href);
    expect(accepts(1)).toBe(true);
    expect(accepts(0)).toBe(false);
    expect(next).not.toHaveBeenCalled();
    const other = pathToFileURL(join(directory, 'helper.js')).href;
    await expect(load(other, context, next)).resolves.toEqual({ format: 'commonjs' });
    expect(next).toHaveBeenCalledWith(other, context);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
