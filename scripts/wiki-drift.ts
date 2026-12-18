import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { WIKIPEDIA_DEFAULT_OUTPUT_DIR, WIKIPEDIA_DATA_SOURCES } from '../wikipedia/config.js';

const exportsToCheck = [
  'all-seasons.json',
  'all-seasons.min.json',
  WIKIPEDIA_DATA_SOURCES.overview.datasetFileName,
  WIKIPEDIA_DATA_SOURCES.overview.datasetFileName.replace('.json', '.min.json'),
  'club-metadata.json',
];
const limit = 10;
type RecordMap = Record<string, unknown>;
type Change = { path: string; before?: unknown; after?: unknown };
type Group = { file: string; season: string | null; count: number; changes: Change[] };

function keys(a: RecordMap, b: RecordMap) {
  return [...new Set([...Object.keys(a), ...Object.keys(b)])].sort();
}

function object(value: unknown): value is RecordMap {
  return value !== null && typeof value === 'object';
}

function diff(group: Group, path: string, a: unknown, b: unknown) {
  if (a === b) return;
  if (object(a) && object(b) && Array.isArray(a) === Array.isArray(b)) {
    for (const key of keys(a, b)) {
      const pointer = key.replaceAll('~', '~0').replaceAll('/', '~1');
      diff(
        group,
        path + '/' + pointer,
        Object.hasOwn(a, key) ? a[key] : undefined,
        Object.hasOwn(b, key) ? b[key] : undefined
      );
    }
    return;
  }
  group.count++;
  if (group.changes.length < limit) {
    const compact = (v: unknown) => (object(v) ? (Array.isArray(v) ? '[array]' : '[object]') : v);
    group.changes.push({ path, before: compact(a), after: compact(b) });
  }
}

function read(path: string, clubs: boolean): RecordMap {
  const data = JSON.parse(readFileSync(path, 'utf8'));
  if (clubs) {
    for (const club of Object.values(data.clubs) as RecordMap[]) delete club.assets;
    delete data.metadata;
  } else {
    for (const key of ['generatedAt', 'gitSha', 'sourceFiles']) delete data.metadata?.[key];
    if (data.metadata && !Object.keys(data.metadata).length) delete data.metadata;
  }
  return data;
}

export function compare(root: string, output: string, log?: string) {
  const groups: Group[] = [];
  const missing: string[] = [];
  const years = new Set<string>();
  for (const file of exportsToCheck) {
    const clubs = file === 'club-metadata.json';
    const baseline = read(join(root, clubs ? 'data' : WIKIPEDIA_DEFAULT_OUTPUT_DIR, file), clubs);
    const target = join(output, file);
    if (!existsSync(target)) {
      missing.push(file);
      continue;
    }
    const rebuilt = read(target, clubs);
    function check(season: string | null, path: string, a: unknown, b: unknown) {
      const group: Group = { file, season, count: 0, changes: [] };
      diff(group, path, a, b);
      if (group.count) {
        groups.push(group);
        if (season) years.add(season);
      }
    }
    if (!clubs) {
      const a = baseline.seasons as RecordMap;
      const b = rebuilt.seasons as RecordMap;
      for (const year of keys(a, b)) check(year, '/seasons/' + year, a[year], b[year]);
      delete baseline.seasons;
      delete rebuilt.seasons;
    }
    check(null, '', baseline, rebuilt);
  }
  const event =
    log && existsSync(log + '.guard') ? JSON.parse(readFileSync(log + '.guard', 'utf8')) : null;
  const rejected = event?.restored === null;
  if (rejected) years.add('1888');
  const seasons = [...years].sort();
  let revisionId: string | null = null;
  const revisions = new Map<string, string>();
  if (log && existsSync(log)) {
    for (const line of readFileSync(log, 'utf8').split('\n').filter(Boolean)) {
      const { slug, id } = JSON.parse(line);
      if (!/^\d+$/.test(id)) continue;
      if (slug === event?.slug) revisionId = String(id);
      if (years.has(slug.slice(0, 4)) || slug === event?.slug)
        revisions.set(slug, 'https://en.wikipedia.org/w/index.php?oldid=' + id);
    }
  }
  const guard = event && {
    ...event,
    revisionId,
    fingerprint:
      event.id +
      ':' +
      (rejected
        ? createHash('sha256').update(JSON.stringify(event.raw)).digest('hex')
        : '1888:50-46:51-47'),
  };
  const drift = groups.length > 0 || rejected || missing.length > 0;
  return {
    version: 1,
    status: drift ? 'drift' : guard ? 'known_disputed' : 'clean',
    guard,
    drift,
    missing,
    seasons,
    groups,
    revisions: Object.fromEntries([...revisions].sort()),
  };
}

export function run(
  output: string,
  report: string,
  root = process.cwd(),
  summary = process.env.GITHUB_STEP_SUMMARY,
  log = process.env.WIKI_DRIFT_REVISIONS
) {
  const result = compare(root, output, log);
  writeFileSync(report, JSON.stringify(result, null, 2) + '\n');
  const { seasons, groups, missing, revisions } = result;
  const lines = [
    '## Wikipedia drift check — ' + result.status,
    ...(result.guard
      ? [
          result.guard.id +
            (result.guard.restored
              ? ' — Wolves GF 50 → 51, Everton GA 46 → 47'
              : ' — unexpected input, correction rejected'),
        ]
      : []),
    'Changed seasons (' + seasons.length + '): ' + (seasons.join(', ') || 'none'),
    'Missing outputs: ' + (missing.join(', ') || 'none'),
    'Changed groups: ' + groups.length + ' (see wiki-drift.json for details)',
    ...groups
      .slice(0, 5)
      .map(
        (g) => '- ' + g.file + ' — ' + g.count + ' changes, first at `' + g.changes[0]!.path + '`'
      ),
    ...Object.entries(revisions)
      .slice(0, 5)
      .map(([slug, url]) => '- [' + slug + '](' + url + ')'),
  ];
  if (summary) appendFileSync(summary, lines.join('\n\n') + '\n');
  console.log(lines.join('\n'));
  return missing.length ? 2 : Number(result.drift);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = run(process.argv[2]!, process.argv[3] ?? 'wiki-drift.json');
}
