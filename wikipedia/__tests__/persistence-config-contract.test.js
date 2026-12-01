import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createDatasetStore } from '../data/dataset-store.js';
import { canonicalizeTeamName } from '../data/data-quality-config.js';
import { buildOverviewSeasonSlug, getWikipediaLeagueLevelRule } from '../config.js';
import { isFirstDivision, toTitleCase } from '../../shared/index.js';

test('resumed writes use persisted season coverage and normalize primitive build options', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'footy-resume-'));
  try {
    const file = path.join(dir, 'dataset.json');
    fs.writeFileSync(file, JSON.stringify({ seasons: { 1998: {}, 2001: {} } }));
    const store = createDatasetStore(file, {
      buildOptions: { startYear: '2000', endYear: '2003', force: false, nested: { omit: true } },
    });
    expect(store.writeTiers(2001, { ignored: {} })).toBe(store.dataset);
    const saved = JSON.parse(fs.readFileSync(file, 'utf8'));
    expect(Object.keys(saved.seasons)).toEqual(['1998', '2001']);
    expect(saved.metadata.buildOptions).toEqual({ startYear: 1998, endYear: 2003, force: false });
    expect(saved.seasons['2001']).not.toHaveProperty('ignored');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('season rules distinguish the First Division across the Premier League boundary', () => {
  expect(getWikipediaLeagueLevelRule('Football_League_First_Division', 1991).level).toBe(1);
  expect(getWikipediaLeagueLevelRule('Football_League_First_Division', 1992).level).toBe(2);
  expect(buildOverviewSeasonSlug(1999)).toBe('1999–2000_in_English_football');
});

test('name helpers retain alias, casing and non-string behavior', () => {
  expect(canonicalizeTeamName('  Woolwich Arsenal  ')).toBe('arsenal');
  expect(canonicalizeTeamName(null)).toBeNull();
  expect(toTitleCase('FIRST DIVISION')).toBe('First division');
  expect(isFirstDivision('FIRST DIVISION')).toBe(true);
});
