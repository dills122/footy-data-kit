import { jest } from '@jest/globals';
import { EventEmitter } from 'node:events';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const request = jest.fn();
jest.unstable_mockModule('node:https', () => ({ default: { request } }));

function respond(statusCode, headers = {}) {
  request.mockImplementationOnce((_url, _options, callback) => {
    const response = Object.assign(new EventEmitter(), { statusCode, headers, resume() {} });
    const req = Object.assign(new EventEmitter(), {
      setTimeout() {},
      end() {
        callback(response);
        response.emit('end');
      },
    });
    return req;
  });
}

test.each(['created', 'fallback'])(
  'writes %s explorer metadata for the requested release asset',
  async (status) => {
    const directory = await mkdtemp(join(tmpdir(), 'footy-jsonhero-'));
    const output = join(directory, 'release', 'links.json');
    const documentUrl = 'https://jsonhero.io/j/season-records';
    if (status === 'created') {
      respond(302, { location: '/j/season-records' });
      respond(200);
    } else {
      respond(503);
    }
    try {
      jest.replaceProperty(process, 'argv', [
        'node',
        'links',
        '--tag',
        'v2.0.0',
        '--repo',
        'example/football',
        '--asset',
        'teams.json',
        '--output',
        output,
        ...(status === 'fallback' ? ['--allow-fallback'] : []),
      ]);
      // The CLI prints the resulting URL after its asynchronous file write completes.
      const finished = new Promise((resolve, reject) => {
        jest.spyOn(console, 'log').mockImplementation(resolve);
        jest.spyOn(console, 'error').mockImplementation((message) => reject(new Error(message)));
      });
      await jest.isolateModulesAsync(async () => {
        await import('../../scripts/create-jsonhero-release-links.js');
        await finished;
      });
      const metadata = JSON.parse(await readFile(output, 'utf8'));
      const base = 'https://github.com/example/football/releases/download/v2.0.0/';
      expect(metadata).toMatchObject({
        tag: 'v2.0.0',
        assets: {
          allSeasons: base + 'all-seasons.json',
          allSeasonsMin: base + 'all-seasons.min.json',
        },
        explorer: {
          jsonHero: {
            status,
            sourceAsset: 'teams.json',
            sourceUrl: base + 'teams.json',
            url: status === 'created' ? documentUrl : null,
            error: status === 'created' ? null : expect.stringContaining('503'),
          },
        },
      });
      const createUrl = new URL(metadata.explorer.jsonHero.createUrl);
      expect(createUrl.searchParams.get('jsonUrl')).toBe(base + 'teams.json');
      await expect(finished).resolves.toBe(status === 'created' ? documentUrl : createUrl.href);
    } finally {
      jest.restoreAllMocks();
      request.mockReset();
      await rm(directory, { recursive: true, force: true });
    }
  }
);
