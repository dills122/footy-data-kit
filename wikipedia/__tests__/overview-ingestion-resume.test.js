import { jest } from '@jest/globals';
import { load } from 'cheerio';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { findDivisionHeader } from '../parser-core/wiki-division-header-finder.js';

const fetchPage = jest.fn();
jest.unstable_mockModule('../parser-core/page-fetcher.js', () => ({
  fetchWikipediaSeasonPage: fetchPage,
}));
const { buildSeasonOverviewForSlug, buildSeasonOverview, buildLowerTierSupplement } =
  await import('../builders/parse-ext-season-overview-pages.js');

test('selects the first matching division headline when a page uses nonstandard IDs', () => {
  const $ = load(
    '<span class="mw-headline">First Division</span><span class="mw-headline" id="senior"> SECOND DIVISION standings </span><span class="mw-headline">Second Division playoffs</span>'
  );
  expect(findDivisionHeader($, 'second').attr('id')).toBe('senior');
});

test('stores the domestic standings and keeps that checkpoint through empty or unavailable pages', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'single-overview-'));
  const output = path.join(dir, 'overview.json');
  const table = (club) =>
    '<table class="wikitable"><tr><th>Pos</th><th>Club</th><th>Pld</th><th>Pts</th></tr><tr><td>1</td><th scope="row">' +
    club +
    '</th><td>30</td><td>43</td></tr></table>';
  const slug = '1990–91_in_English_football';
  fetchPage
    .mockResolvedValueOnce({
      html:
        '<h2>Season summary</h2><div class="mw-heading mw-heading3"><h3 id="First_Division">First Division</h3></div><h4>Standings</h4>' +
        table('Albion') +
        '<h3>FA Cup</h3>' +
        table('Cup winner'),
      pageUrl: 'fixture',
    })
    .mockResolvedValueOnce({ html: '<h2>Results pending</h2>', pageUrl: 'fixture' })
    .mockResolvedValueOnce(null);
  try {
    const first = await buildSeasonOverviewForSlug(slug, output);
    const saved = fs.readFileSync(output, 'utf8');
    expect(saved).toContain('Albion');
    expect(saved).not.toContain('Cup winner');
    expect(JSON.parse(saved).seasons[first.seasonKey]).toEqual(first.record);
    expect(await buildSeasonOverviewForSlug(slug, output)).toEqual(first);
    expect(
      (await buildSeasonOverviewForSlug('1991–92_in_English_football', output)).record
    ).toBeNull();
    expect(fs.readFileSync(output, 'utf8')).toBe(saved);
    const empty = jest.fn().mockResolvedValue([]);
    const refreshed = await buildSeasonOverview(1990, 1990, output, {
      forceUpdate: true,
      fetchSeasonOverviewTables: empty,
    });
    expect(refreshed.seasons[first.seasonKey]).toEqual(first.record);
    const supplement = await buildLowerTierSupplement(1990, 1991, output, {
      getLowerTierSourceSlugs: (year) => (year === 1990 ? [] : ['1991–92_Football_Conference']),
      fetchSeasonOverviewTables: empty,
    });
    expect(supplement.seasons).toEqual({ [first.seasonKey]: first.record });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('classic ingestion resumes without a fetch and keeps saved standings after a failed refresh', async () => {
  const { buildPromotionRelegation } = await import('../builders/parse-season-pages.js');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'classic-resume-'));
  const file = path.join(dir, 'promotion.json');
  const table = [{ pos: 1, team: 'Albion', points: 44 }];
  fs.writeFileSync(
    file,
    JSON.stringify({ seasons: { 1900: { tier1: { table } }, 1916: { tier1: { table } } } })
  );
  fetchPage
    .mockReset()
    .mockResolvedValue({ html: '<p>Standings unavailable</p>', pageUrl: 'fixture' });
  try {
    await buildPromotionRelegation(1900, 1900, file, { updateOnly: true, ignoreWarYears: true });
    expect(fetchPage).not.toHaveBeenCalled();
    const checkpoint = JSON.parse(fs.readFileSync(file, 'utf8')).seasons['1900'].tier1.table;
    expect(checkpoint).toMatchObject(table);
    await buildPromotionRelegation(1900, 1900, file, { forceUpdate: true });
    expect(fetchPage).toHaveBeenCalledTimes(1);
    const saved = JSON.parse(fs.readFileSync(file, 'utf8'));
    expect(saved.seasons['1900'].tier1.table).toEqual(checkpoint);
    expect(saved.seasons['1916']).toBeUndefined();
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
