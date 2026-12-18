import { jest } from '@jest/globals';
import Ajv from 'ajv';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { buildSeasonOverviewSeasonRecord } from '../builders/parse-ext-season-overview-pages.js';
import { run } from '../../scripts/wiki-drift.ts';
import { retryDelay } from '../drift-fetch.ts';
import { fetchHtmlForSlug } from '../utils.js';
import { WIKIPEDIA_DEFAULT_USER_AGENT } from '../config.js';

const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
const schema = read('scripts/wiki-drift.schema.json');
const validate = new Ajv().compile(schema);
const files = schema.definitions.file.enum;
const season = { tier1: { table: [{ gf: 51, ga: 47 }] } };
const data = {
  metadata: { generatedAt: 'today', gitSha: 'new', sourceFiles: ['temp'] },
  seasons: { 1888: season },
};
let root, output, log, report, summary;
function write(file, value) {
  writeFileSync(join(output, file), JSON.stringify(value));
}
const original = process.env.WIKI_DRIFT_REVISIONS;
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'wiki-drift-'));
  output = join(root, 'rebuilt');
  log = join(root, 'log');
  report = join(root, 'report');
  summary = join(root, 'summary');
  for (const dir of ['data-output', 'data', 'rebuilt']) mkdirSync(join(root, dir));
  for (const file of files.slice(0, 4)) {
    writeFileSync(
      join(root, 'data-output', file),
      JSON.stringify({ ...data, metadata: { generatedAt: 'yesterday' } })
    );
    write(file, data);
  }
  writeFileSync(
    join(root, 'data', files[4]),
    JSON.stringify({
      metadata: { generator: 'assets' },
      clubs: { 'a/b': { assets: { crest: true }, notes: null } },
    })
  );
  write(files[4], { clubs: { 'a/b': { notes: null } } });
  jest.spyOn(console, 'log').mockImplementation(() => {});
});
afterEach(() => {
  jest.restoreAllMocks();
  rmSync(root, { recursive: true, force: true });
  if (original === undefined) delete process.env.WIKI_DRIFT_REVISIONS;
  else process.env.WIKI_DRIFT_REVISIONS = original;
});
function check(code) {
  expect(run(output, report, root, summary, log)).toBe(code);
  const json = read(report);
  expect(validate(json)).toBe(true);
  return json;
}
test('ignores build provenance, crest enrichment and key order', () => {
  write(files[0], { seasons: { 1888: { tier1: { table: [{ ga: 47, gf: 51 }] } } } });
  expect(check(0).drift).toBe(false);
});
test.each(files.slice(0, 4))('detects isolated %s drift and links only affected years', (file) => {
  write(file, { ...data, seasons: { 1888: { tier1: { table: [{ gf: 50, ga: 46 }] } } } });
  writeFileSync(log, '{"slug":"1888_league","id":"42"}\n{"slug":"1990_other","id":"21"}\n');
  const result = check(1);
  expect(result.seasons).toEqual(['1888']);
  expect(result.groups).toEqual([
    {
      file,
      season: '1888',
      count: 2,
      changes: [
        { path: '/seasons/1888/tier1/table/0/ga', before: 47, after: 46 },
        { path: '/seasons/1888/tier1/table/0/gf', before: 51, after: 50 },
      ],
    },
  ]);
  expect(result.revisions).toEqual({
    '1888_league': 'https://en.wikipedia.org/w/index.php?oldid=42',
  });
  expect(readFileSync(summary, 'utf8')).toContain('oldid=42');
  expect(check(1)).toEqual(result);
});
test('club fields distinguish absent from null and escape pointers', () => {
  write(files[4], { clubs: { 'a/b': {} } });
  expect(check(1).groups[0].changes).toEqual([{ path: '/clubs/a~1b/notes', before: null }]);
});
test('caps detail but counts all changes, additions and removals', () => {
  write(files[1], {
    ...data,
    seasons: { 1888: { tier1: { table: [Array(20).fill(1)] } }, 1900: season },
  });
  write(files[2], { ...data, seasons: {} });
  write(files[3], {
    ...data,
    seasons: { 1888: Object.fromEntries(Array.from({ length: 20 }, (_, i) => [i, i])) },
  });
  const result = check(1);
  expect(result.seasons).toEqual(['1888', '1900']);
  expect(result.groups.at(-1).count).toBe(21);
  expect(result.groups.at(-1).changes).toHaveLength(10);
  expect(result.groups[1].changes[0].after).toBe('[object]');
});
test('incomplete generation fails separately', () => {
  rmSync(join(output, files[0]));
  expect(check(2).missing).toEqual([files[0]]);
});
test('retry delay respects HTTP dates, seconds and exponential fallback with jitter', () => {
  jest.spyOn(Date, 'now').mockReturnValue(0);
  jest.spyOn(Math, 'random').mockReturnValue(0.5);
  expect(retryDelay(new Date(9000).toUTCString(), 0)).toBe(9500);
  expect(retryDelay('300', 0)).toBe(300500);
  expect(retryDelay('10', 0)).toBe(10500);
  expect(retryDelay('bad', 2)).toBe(4500);
});
test('records revision ids and uses the repository agent', async () => {
  process.env.WIKI_DRIFT_REVISIONS = log;
  const fetch = jest
    .spyOn(globalThis, 'fetch')
    .mockResolvedValue(new Response('Special:Redirect/revision/3'));
  await expect(fetchHtmlForSlug('1888')).resolves.toBe('Special:Redirect/revision/3');
  expect(fetch.mock.calls[0][0]).toBe('https://en.wikipedia.org/wiki/1888');
  expect(fetch.mock.calls[0][1].headers['User-Agent']).toBe(WIKIPEDIA_DEFAULT_USER_AGENT);
  expect(read(log)).toEqual({ slug: '1888', id: '3' });
});
test('reads MediaWiki revision metadata and propagates article errors', async () => {
  process.env.WIKI_DRIFT_REVISIONS = log;
  const failed = () => new Response(null, { status: 404 });
  jest
    .spyOn(globalThis, 'fetch')
    .mockResolvedValueOnce(new Response('wgRevisionId":123'))
    .mockImplementation(async () => failed());
  await fetchHtmlForSlug('League');
  expect(read(log).id).toBe('123');
  await expect(fetchHtmlForSlug('Missing')).rejects.toThrow('404');
});
test('stops subsequent requests when Retry-After exceeds five minutes', async () => {
  process.env.WIKI_DRIFT_REVISIONS = log;
  const fetch = jest
    .spyOn(globalThis, 'fetch')
    .mockResolvedValue(new Response(null, { status: 429, headers: { 'retry-after': '3600' } }));
  await expect(fetchHtmlForSlug('League')).rejects.toThrow('retry limit');
  await expect(fetchHtmlForSlug('Other')).rejects.toThrow('stopped');
  expect(fetch).toHaveBeenCalledTimes(1);
});
test('backs off three times before giving up on repeated 429s', async () => {
  process.env.WIKI_DRIFT_REVISIONS = log;
  jest.spyOn(Math, 'random').mockReturnValue(0);
  jest.spyOn(console, 'warn').mockImplementation(() => {});
  const fetch = jest
    .spyOn(globalThis, 'fetch')
    .mockImplementation(async () => new Response(null, { status: 429 }));
  await expect(fetchHtmlForSlug('League')).rejects.toThrow('retry limit');
  expect(fetch).toHaveBeenCalledTimes(4);
}, 15000);

function build1888(gf, ga) {
  process.env.WIKI_DRIFT_REVISIONS = log;
  return buildSeasonOverviewSeasonRecord({
    seasonKey: '1888',
    seasonYear: 1888,
    seasonSlug: '1888_league',
    tables: [
      {
        title: 'The Football League',
        id: 'The_Football_League',
        tableIndex: 0,
        rows: [
          {
            team: 'Wolverhampton Wanderers',
            goalsFor: gf,
            goalsAgainst: 37,
            goalAverage: Number((gf / 37).toFixed(3)),
          },
          {
            team: 'Everton',
            goalsFor: 35,
            goalsAgainst: ga,
            goalAverage: Number((35 / ga).toFixed(3)),
          },
        ],
      },
    ],
  });
}
test('upstream restoration is clean', () => {
  build1888(51, 47);
  expect(check(0)).toMatchObject({ status: 'clean', guard: null, drift: false });
});
test('known dispute deduplicates across revisions but cannot mask output drift', () => {
  writeFileSync(log, '{"slug":"1888_league","id":"42"}');
  build1888(50, 46);
  const result = check(0);
  expect(result).toMatchObject({
    status: 'known_disputed',
    drift: false,
    seasons: [],
    guard: {
      id: 'WIKI-SRC-0003',
      revisionId: '42',
      raw: [{ goalsFor: 50 }, { goalsAgainst: 46 }],
      restored: [{ goalsFor: 51 }, { goalsAgainst: 47 }],
    },
  });
  expect(result.revisions['1888_league']).toContain('oldid=42');
  writeFileSync(log, '{"slug":"1888_league","id":"43"}');
  expect(check(0).guard.fingerprint).toBe(result.guard.fingerprint);
  write(files[0], { seasons: {} });
  expect(check(1).status).toBe('drift');
});
test('unknown pair fails even if no output differs', () => {
  expect(() => build1888(49, 46)).toThrow(/WIKI-SRC-0003/);
  expect(check(1)).toMatchObject({
    status: 'drift',
    drift: true,
    seasons: ['1888'],
    guard: { raw: [{ goalsFor: 49 }, { goalsAgainst: 46 }], restored: null },
  });
  rmSync(join(output, files[0]));
  expect(check(2).status).toBe('drift');
});
