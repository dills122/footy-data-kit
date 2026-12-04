import { jest } from '@jest/globals';
import { WIKIPEDIA_FETCH_DELAY_MS } from '../config.js';

test('adapts and caches an HTML-only client through the public utils entry point', async () => {
  const html = jest.fn().mockResolvedValue('<p>Season</p>');
  const summary = jest.fn().mockResolvedValue({ title: 'Season' });
  const setUserAgent = jest.fn();
  jest.unstable_mockModule('wikipedia', () => ({ default: { html, summary, setUserAgent } }));
  const utils = await import('../utils.js');
  const client = await utils.getWikipediaClient();
  expect(await utils.getWikipediaClient()).toBe(client);
  expect(setUserAgent).toHaveBeenCalledTimes(1);
  expect(utils.WIKIPEDIA_FETCH_DELAY_MS).toBe(WIKIPEDIA_FETCH_DELAY_MS);
  const options = { redirect: false };
  const page = client.page('Season', options);
  await expect(page.html()).resolves.toBe('<p>Season</p>');
  await expect(page.summary()).resolves.toEqual({ title: 'Season' });
  await expect(page.tables()).resolves.toBeUndefined();
  expect(html).toHaveBeenCalledWith('Season', options);
  expect(summary).toHaveBeenCalledWith('Season', options);
});
