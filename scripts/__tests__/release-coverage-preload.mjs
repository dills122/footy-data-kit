// NODE_OPTIONS carries this hook into every Node CLI spawned by the native tests.
import { writeFileSync } from 'node:fs';
import { register } from 'node:module';
import { join } from 'node:path';

register('./release-coverage-loader.mjs', import.meta.url);
process.on('exit', () => {
  if (globalThis.__coverage__) {
    writeFileSync(
      join(process.env.RELEASE_COVERAGE_DIR, process.pid + '.json'),
      JSON.stringify(globalThis.__coverage__)
    );
  }
});
