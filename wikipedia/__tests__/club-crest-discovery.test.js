import { jest } from '@jest/globals';
import https from 'node:https';
import { Readable } from 'node:stream';
import { discoverClubCrestBundle } from '../data/assets/club-assets.js';

const club = { canonicalName: 'Alder FC', clubId: 'alder' };
const page = (value) => ({ query: { pages: { 1: value } } });
function serve(route) {
  return jest.spyOn(https, 'get').mockImplementation((url, options, callback) => {
    const { status = 200, data, raw } = route(new URL(url));
    const response = Readable.from([raw ?? JSON.stringify(data)]);
    response.statusCode = status;
    callback(response);
    return response;
  });
}

afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

test('ranks licensed artwork above restricted badges and joins file metadata across sources', async () => {
  const team = {
    idTeam: '42',
    strTeam: 'Alder FC',
    strSport: 'Soccer',
    strBadge: 'https://example.org/badge.png',
  };
  serve(({ hostname, searchParams }) => {
    if (hostname === 'www.thesportsdb.com')
      return { data: { teams: [{ ...team, idTeam: '41', strSport: 'Rugby' }, team, team] } };
    if (hostname === 'www.wikidata.org')
      return {
        data: {
          entities: {
            Q1: {
              claims: { P154: [{ mainsnak: { datavalue: { value: 'Alder crest.svg' } } }, {}] },
            },
          },
        },
      };
    if (searchParams.get('prop') === 'imageinfo')
      return {
        data: page({
          title: 'File:Alder crest.svg',
          imageinfo: [
            {
              url: 'https://example.org/crest.svg',
              width: 120,
              height: 90,
              mime: 'image/svg+xml',
              extmetadata: {
                LicenseShortName: { value: 'Public domain' },
                Copyrighted: { value: 'False' },
                Artist: { value: '<b>Alder</b>' },
              },
            },
          ],
        }),
      };
    return {
      data: page({
        title: 'Alder FC',
        pageimage: 'Alder_crest.svg',
        pageprops: { wikibase_item: 'Q1' },
      }),
    };
  });
  const bundle = await discoverClubCrestBundle(club, { throwOnSourceError: true });
  expect(bundle).toMatchObject({ status: 'usable', preferred: 'wikidata-logo:Alder crest.svg' });
  expect(bundle.candidates).toHaveLength(2);
  expect(bundle.candidates[0]).toMatchObject({
    assetId: bundle.preferred,
    imageUrl: 'https://example.org/crest.svg',
    width: 120,
    height: 90,
    license: { shortName: 'Public domain', copyrighted: false, artist: 'Alder' },
  });
  expect(bundle.candidates[1]).toMatchObject({
    assetId: 'thesportsdb-badge:42',
    status: 'restricted',
  });
});

test('backs off after throttling and resumes discovery', async () => {
  jest.useFakeTimers({ doNotFake: ['nextTick'] });
  const request = serve(() => ({ data: {} }));
  request.mockImplementationOnce((url, options, callback) => {
    const response = Readable.from(['busy']);
    response.statusCode = 429;
    callback(response);
    return response;
  });
  const discovery = discoverClubCrestBundle(club, { throwOnSourceError: true });
  await jest.advanceTimersByTimeAsync(999);
  expect(request).toHaveBeenCalledTimes(1);
  await jest.advanceTimersByTimeAsync(1);
  expect((await discovery).status).toBe('needs-more-research');
  expect(request.mock.calls[1][0]).toBe(request.mock.calls[0][0]);
});

test('retains curated evidence when providers return invalid JSON and surfaces errors in strict mode', async () => {
  serve(() => ({ raw: '<html>unavailable</html>' }));
  const teamBath = { canonicalName: 'Team Bath', clubId: 'team-bath' };
  await expect(discoverClubCrestBundle(teamBath)).resolves.toMatchObject({
    preferred: 'curated-wikimedia-logo:TeamBath.gif',
    status: 'usable',
  });
  await expect(discoverClubCrestBundle(teamBath, { throwOnSourceError: true })).rejects.toThrow(
    SyntaxError
  );
});
