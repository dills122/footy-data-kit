import { jest } from '@jest/globals';
import { WIKIPEDIA_DEFAULT_USER_AGENT } from '../config.js';

async function loadClient(client) {
  jest.resetModules();
  jest.unstable_mockModule('wikipedia', () => ({ default: client }));
  return import('../utils.js');
}

afterEach(() => {
  jest.restoreAllMocks();
  jest.unstable_unmockModule('wikipedia');
});

test('adapts title-based methods to a reusable page and forwards request options', async () => {
  const client = {
    html: jest.fn().mockResolvedValue('<table/>'),
    summary: jest.fn().mockResolvedValue({ title: 'League' }),
    setUserAgent: jest.fn(),
  };
  const { getWikipediaClient } = await loadClient(client);
  const adapted = await getWikipediaClient();
  const options = { redirect: true };
  const page = adapted.page('League', options);

  await expect(page.html()).resolves.toBe('<table/>');
  await expect(page.summary()).resolves.toEqual({ title: 'League' });
  expect(client.html).toHaveBeenCalledWith('League', options);
  expect(client.summary).toHaveBeenCalledWith('League', options);
  for (const method of ['content', 'images', 'tables']) {
    await expect(page[method]()).resolves.toBeUndefined();
  }
  expect(await getWikipediaClient()).toBe(adapted);
  expect(client.setUserAgent).toHaveBeenCalledTimes(1);
});

test('falls back to title-based HTML when the page lookup fails', async () => {
  const client = {
    page: jest.fn().mockRejectedValue(new Error('missing page')),
    html: jest.fn().mockResolvedValue('<table/>'),
  };
  const fetch = jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('unexpected fetch'));
  const { fetchHtmlForSlug } = await loadClient(client);
  await expect(fetchHtmlForSlug('League')).resolves.toBe('<table/>');
  expect(client.html).toHaveBeenCalledWith('League');
  expect(fetch).not.toHaveBeenCalled();
});

test('direct fetch encodes the article title, identifies the client and propagates HTTP errors', async () => {
  const client = { html: jest.fn().mockRejectedValue(new Error('unavailable')) };
  const fetch = jest
    .spyOn(globalThis, 'fetch')
    .mockResolvedValueOnce(new Response('<table/>'))
    .mockResolvedValueOnce(new Response(null, { status: 429 }));
  const { fetchHtmlForSlug } = await loadClient(client);

  await expect(fetchHtmlForSlug('A & B')).resolves.toBe('<table/>');
  expect(fetch).toHaveBeenCalledWith('https://en.wikipedia.org/wiki/A%20%26%20B', {
    headers: { 'User-Agent': process.env.WIKIPEDIA_USER_AGENT || WIKIPEDIA_DEFAULT_USER_AGENT },
  });
  await expect(fetchHtmlForSlug('A & B')).rejects.toThrow('HTTP 429');
});
