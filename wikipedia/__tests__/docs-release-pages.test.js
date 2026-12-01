import { jest } from '@jest/globals';
import { load } from 'cheerio';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

test('builds version-ordered release history and renders release notes as escaped, linked Markdown', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'release-pages-'));
  const cli = {
    cwd: () => root,
    argv: ['node', 'docs'],
    env: { DOCS_RELEASE_TAG: 'v1.10.0' },
    exitCode: 0,
  };
  jest.unstable_mockModule('node:process', () => ({ default: cli }));
  jest.unstable_mockModule('node:child_process', () => ({
    execFileSync: () => {
      throw new Error('no git metadata');
    },
  }));
  const write = (file, content) => {
    const target = path.join(root, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, typeof content === 'string' ? content : JSON.stringify(content));
  };
  const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
  const build = () => jest.isolateModulesAsync(() => import('../../scripts/build-docs-site.js'));
  try {
    write('docs/index.template.html', '<main>Downloads</main>');
    write('package.json', { version: '1.2.0' });
    write('data/club-metadata.json', { clubs: {} });
    for (const name of [
      'all-seasons',
      'all-seasons.min',
      'wiki_overview_tables_by_season',
      'wiki_overview_tables_by_season.min',
    ])
      write('data-output/' + name + '.json', { seasons: {} });
    write(
      'docs/release-notes/releases.json',
      ['v1.2.0', 'v1.10.0'].map((tag) => ({ tag, title: tag, summary: 'Clubs & seasons' }))
    );
    write(
      'docs/release-notes/v1.10.0.md',
      '# Internal heading\n\n## Changes\nFirst line\nand **second**.\n\n- Read [schema](../schema/index.html)\n- Literal `<club>`'
    );
    write('schemas/season.schema.json', {
      additionalProperties: false,
      patternProperties: {
        '^tier[0-9]+$': {
          oneOf: [{ type: 'array' }, { type: 'object' }],
          description: 'Tier data',
        },
      },
      properties: {
        version: { const: 'v1' },
        source: { $ref: 'source.schema.json' },
        outcomes: { anyOf: [{ type: 'string' }, { type: 'null' }] },
        combined: { allOf: [{ type: 'object' }] },
      },
      definitions: {
        SeasonKey: { type: 'string', pattern: '^[0-9]{4}$' },
        Source: { type: 'string', format: 'uri' },
        Reserved: { type: 'array', maxItems: 0 },
      },
    });
    await build();
    const schema = load(read('docs/schema/season.html'));
    const rows = schema('.schema-table tbody tr')
      .map((_, row) => schema(row).text().replace(/\s+/g, ' ').trim())
      .get()
      .join(' ');
    for (const label of [
      '^tier[0-9]+$',
      'one of',
      'any of',
      'all of',
      '"v1"',
      'source.schema.json',
      'Pattern property. Tier data',
    ])
      expect(rows).toContain(label);
    for (const label of ['format: uri', 'pattern: ^[0-9]{4}$', 'always empty'])
      expect(schema('body').text()).toContain(label);

    const index = load(read('docs/releases/index.html'));
    expect(
      index('.release-row a:first-child')
        .map((_, a) => index(a).attr('href'))
        .get()
    ).toEqual(['./v1.10.0.html', './v1.2.0.html']);
    const $ = load(read('docs/releases/v1.10.0.html'));
    const notes = $('.release-notes-body');
    expect(notes.find('h1')).toHaveLength(0);
    expect(notes.find('h2').text()).toBe('Changes');
    expect(notes.find('p').text()).toMatch(/First line\s+and second\./);
    expect(notes.find('strong').text()).toBe('second');
    expect(notes.find('li a').attr('href')).toBe('../schema/index.html');
    expect(notes.find('code').text()).toBe('<club>');
    cli.argv.push('--check');
    fs.unlinkSync(path.join(root, 'docs/releases/v1.10.0.html'));
    await build();
    expect(cli.exitCode).toBe(1);
    expect(fs.existsSync(path.join(root, 'docs/releases/v1.10.0.html'))).toBe(false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
