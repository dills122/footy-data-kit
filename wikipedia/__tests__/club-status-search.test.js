import { jest } from '@jest/globals';
import {
  fetchWikipediaSearchTitles,
  suggestClubStatusReasonFromWikipedia,
  addWikipediaStatusReasonSuggestions,
} from '../data/suggest-club-status-reasons.ts';

const club = { canonicalName: 'Alder Town' };
afterEach(() => jest.restoreAllMocks());

test('requests a bounded Wikipedia search and ignores entries missing a title', async () => {
  const request = jest
    .spyOn(globalThis, 'fetch')
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({ query: { search: [{}, { title: ' ' }, { title: 'Alder Town F.C.' }] } }),
    })
    .mockResolvedValueOnce({ ok: false, status: 429 });
  await expect(fetchWikipediaSearchTitles('Alder Town', { limit: 2 })).resolves.toEqual([
    'Alder Town F.C.',
  ]);
  const { searchParams } = request.mock.calls[0][0];
  expect(Object.fromEntries(searchParams)).toMatchObject({ srsearch: 'Alder Town', srlimit: '2' });
  await expect(fetchWikipediaSearchTitles('Alder Town')).rejects.toThrow('HTTP 429');
});

test('falls back to search after slug failures and preserves unrelated audit findings', async () => {
  const fetchHtml = jest.fn(async (slug) => {
    if (slug !== 'Alder_United_(historic)') throw new Error('missing');
    return '<h1 id="firstHeading">Alder Town</h1><div id="mw-content-text"><div class="mw-parser-output"><p>Alder Town was an English football club. The club dissolved in 1970.</p></div></div>';
  });
  const fetchSearchTitles = jest
    .fn()
    .mockRejectedValueOnce(new Error('unavailable'))
    .mockResolvedValue(['Alder Town', 'Alder United (historic)']);
  const onError = jest.fn();
  const missing = { type: 'missing-historical-status-reason', clubKey: 'alder' };
  const unrelated = { type: 'name-conflict', clubKey: 'alder' };
  const unknown = { ...missing, clubKey: 'unknown' };
  const result = await addWikipediaStatusReasonSuggestions(
    [unrelated, missing, unknown],
    { clubs: { alder: club } },
    { fetchHtml, fetchSearchTitles, onError, delayMs: 0 }
  );
  expect(result[0]).toEqual(unrelated);
  expect(result[2]).toEqual(unknown);
  expect(result[1].wikipediaSuggestion).toMatchObject({
    matchedClubPage: true,
    sourceUrl: 'https://en.wikipedia.org/wiki/Alder_United_(historic)',
  });
  expect(fetchHtml.mock.calls.filter(([slug]) => slug === 'Alder_Town')).toHaveLength(1);
  expect(onError).toHaveBeenCalledWith(
    expect.objectContaining({ query: 'Alder Town football club' })
  );
});

test('returns the first unrelated page without assigning its history when the candidate budget is exhausted', async () => {
  const fetchSearchTitles = jest.fn();
  const result = await suggestClubStatusReasonFromWikipedia(club, {
    fetchHtml: async () => '<h1 id="firstHeading">Unrelated city</h1>',
    fetchSearchTitles,
    maxCandidates: 1,
    delayMs: 0,
  });
  expect(result).toMatchObject({
    foundPage: true,
    matchedClubPage: false,
    suggestedReason: null,
    attemptedSlugs: ['Alder_Town'],
  });
  expect(fetchSearchTitles).not.toHaveBeenCalled();
});

test.each([
  ['Premier League', 'high-confidence-tracked', 'possibly-missing-from-current-data'],
  ['National League South', 'tracked-sparse', 'possibly-missing-from-current-data'],
  ['Isthmian League Premier Division', 'below-tracked-coverage', 'not-in-tracked-leagues'],
  ['Local Invitational League', 'unknown', 'unknown'],
])(
  'checks the sourced club page before search and qualifies coverage for %s',
  async (league, coverage, reason) => {
    const sourceUrl = 'https://en.wikipedia.org/wiki/Alder_Football_Club';
    const sourcedClub = {
      canonicalName: 'Alder',
      history: {
        lifecycleEvents: [
          {
            sourceRefs: [
              { type: 'archive', sourceUrl: 'https://example.org/register' },
              { type: 'wikipedia-club-page', sourceUrl },
            ],
          },
        ],
      },
    };
    const html =
      '<h1 id="firstHeading">Alder Football Club</h1><table class="infobox"><tr><th>League</th><td>' +
      league +
      '</td></tr></table>';
    const fetchHtml = jest.fn().mockResolvedValue(html);
    const fetchSearchTitles = jest.fn();
    const result = await suggestClubStatusReasonFromWikipedia(sourcedClub, {
      fetchHtml,
      fetchSearchTitles,
      delayMs: 0,
    });
    expect(fetchHtml.mock.calls).toEqual([['Alder_Football_Club']]);
    expect(fetchSearchTitles).not.toHaveBeenCalled();
    expect(result).toMatchObject({
      matchedClubPage: true,
      sourceUrl,
      suggestedCurrent: 'active',
      suggestedReason: reason,
      wikipediaTrackingCoverageStatus: coverage,
    });
  }
);

test('exhausted page lookups leave the reason unset and report the attempted slug', async () => {
  const fetchHtml = jest.fn().mockRejectedValue(new Error('page unavailable'));
  const result = await suggestClubStatusReasonFromWikipedia(club, {
    fetchHtml,
    fetchSearchTitles: jest.fn(),
    maxCandidates: 1,
    delayMs: 0,
  });
  expect(result).toMatchObject({
    foundPage: false,
    matchedClubPage: false,
    sourceUrl: null,
    suggestedReason: null,
    attemptedSlugs: ['Alder_Town'],
  });
});
