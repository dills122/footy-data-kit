import { readFileSync } from 'node:fs';
import { resolveWikipediaDatasetPath } from '../config.js';

export function readAuditTsv(name) {
  const path = new URL(`./fixtures/tier5-6-2004-2017-${name}.tsv`, import.meta.url);
  const [header, ...lines] = readFileSync(path, 'utf8').trimEnd().split('\n');
  const columns = header.split('\t');
  return lines.map((line) => {
    const cells = line.split('\t');
    if (cells.length !== columns.length) throw new Error(`Invalid ${name} row: ${line}`);
    return Object.fromEntries(columns.map((key, i) => [key, cells[i]]));
  });
}

export function readSeasons(path = resolveWikipediaDatasetPath('overview')) {
  return JSON.parse(readFileSync(path, 'utf8')).seasons;
}

export function divisionFor(season, division) {
  if (division === 'national') return season.tier5;
  return season.tier6.divisions.find((entry) => entry.metadata.divisionKey === division);
}
