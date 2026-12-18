import { appendFileSync, existsSync } from 'node:fs';
import {
  buildWikipediaArticleUrl,
  WIKIPEDIA_DEFAULT_USER_AGENT,
  WIKIPEDIA_FETCH_DELAY_MS,
} from './config.js';
import { setTimeout as sleep } from 'node:timers/promises';

export function retryDelay(header: string | null, attempt: number) {
  const seconds = Number(header);
  const delay = Number.isFinite(seconds) ? seconds * 1000 : Date.parse(header!) - Date.now();
  return (
    Math.max(delay || 0, WIKIPEDIA_FETCH_DELAY_MS * 2 ** attempt) + Math.floor(Math.random() * 1000)
  );
}

async function request(url: string, log: string) {
  // The release dry run launches separate processes for overview and supplements.
  const stop = log + '.blocked';
  if (existsSync(stop)) throw new Error('Wikipedia requests stopped after HTTP 429');
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(url, {
      headers: { 'User-Agent': WIKIPEDIA_DEFAULT_USER_AGENT },
      signal: AbortSignal.timeout(30000),
    });
    if (response.status !== 429) return response;
    await response.body?.cancel();
    const delay = retryDelay(response.headers.get('retry-after'), attempt);
    if (attempt >= 3 || delay > 2147483647) {
      appendFileSync(stop, '429\n');
      throw new Error('Wikipedia HTTP 429 retry limit');
    }
    console.warn('Wikipedia HTTP 429, waiting %d ms', delay);
    await sleep(delay);
  }
}

export async function fetchDriftHtml(slug: string, log: string): Promise<string> {
  // Match wikipedia.html's parsed revision query, adding ids for permanent links.
  const url = new URL('/w/api.php', buildWikipediaArticleUrl(''));
  url.search = new URLSearchParams({
    action: 'query',
    prop: 'revisions',
    rvprop: 'content|ids',
    rvlimit: '1',
    rvparse: '',
    titles: slug,
    redirects: '',
    format: 'json',
  }).toString();
  const response = await request(url.href, log);
  const data = response.ok ? await response.json() : null;
  const pages = data?.query?.pages;
  const revision = pages?.[Object.keys(pages)[0]!]?.revisions?.[0];
  let html = revision?.['*'];
  let id = revision?.revid;
  if (!html) {
    const article = await request(buildWikipediaArticleUrl(encodeURIComponent(slug)), log);
    if (!article.ok) throw new Error('HTTP ' + article.status);
    html = await article.text();
    id = html.match(/(?:wgRevisionId":|Special:Redirect\/revision\/)(\d+)/)?.[1];
  }
  if (id) appendFileSync(log, JSON.stringify({ slug, id: String(id) }) + '\n');
  return html;
}
