import { jest } from '@jest/globals';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

test('builds a browsable site from dataset stats and detects stale schema pages without rewriting them', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'footy-site-'));
  const cli = { cwd: () => root, argv: ['node', 'build-docs-site'], env: {}, exitCode: 0 };
  jest.unstable_mockModule('node:process', () => ({ default: cli }));
  jest.unstable_mockModule('node:child_process', () => ({
    execFileSync: () => 'v1.0.0\nv1.1.0\n',
  }));

  function write(file, contents) {
    const target = path.join(root, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, typeof contents === 'string' ? contents : JSON.stringify(contents));
  }
  const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
  const run = () => jest.isolateModulesAsync(() => import('../../scripts/build-docs-site.js'));

  try {
    write(
      'docs/index.template.html',
      '<main>{{#stats}}<p>{{label}}: {{value}}</p>{{/stats}}</main>'
    );
    write('package.json', { version: '1.1.0' });
    write('data/club-metadata.json', { clubs: { Albion: {} } });
    write('data-output/all-seasons.json', {
      seasons: { 1990: {}, 1992: { tier1: {}, tier2: {}, metadata: {} } },
    });
    for (const name of [
      'all-seasons.min',
      'wiki_overview_tables_by_season',
      'wiki_overview_tables_by_season.min',
    ]) {
      write('data-output/' + name + '.json', {});
    }
    write('schemas/team.schema.json', { definitions: { Team: { type: 'string' } } });
    write('schemas/season.schema.json', {
      title: 'Season record',
      type: 'object',
      properties: {
        year: { type: 'integer' },
        champion: { $ref: 'team.schema.json#/definitions/Team' },
        runnerUp: { $ref: '#/definitions/Runner' },
      },
      required: ['champion'],
      definitions: { Runner: { type: ['string', 'null'], description: 'Club & rank' } },
    });
    await run();
    expect(read('docs/index.html')).toContain('season coverage: 1990-1992');
    expect(JSON.parse(read('docs/site-data.json')).stats).toEqual(
      expect.arrayContaining([
        { label: 'seasons', value: '2' },
        { label: 'latest season depth', value: '2 tiers' },
        { label: 'club metadata records', value: '1' },
      ])
    );
    const schemaPage = read('docs/schema/season.html');
    expect(schemaPage).toContain('href="team.html#team"');
    expect(schemaPage).toContain('href="#runner"');
    expect(schemaPage).toContain('id="runner"');
    expect(schemaPage).toContain('Club &amp; rank');
    expect(read('docs/schema/index.html')).toContain('season.html');

    cli.argv.push('--check');
    await run();
    expect(cli.exitCode).toBe(0);
    write('docs/schema/season.html', 'stale');
    await run();
    expect(cli.exitCode).toBe(1);
    expect(read('docs/schema/season.html')).toBe('stale');
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
