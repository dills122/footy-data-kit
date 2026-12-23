import { appendFileSync, existsSync } from 'node:fs';
import { WIKIPEDIA_DEFAULT_USER_AGENT, WIKIPEDIA_FETCH_DELAY_MS } from './config.js';
import { setTimeout as sleep } from 'node:timers/promises';

const MAX_RETRY_WAIT_MS = 5 * 60 * 1000;

export function retryDelay(header: string | null, attempt: number) {
  const seconds = Number(header);
  const delay = Number.isFinite(seconds) ? seconds * 1000 : Date.parse(header!) - Date.now();
  if (delay > MAX_RETRY_WAIT_MS) return null;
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
    if (attempt >= 3 || delay === null) {
      appendFileSync(stop, '429\n');
      throw new Error('Wikipedia HTTP 429 retry limit');
    }
    console.warn('Wikipedia HTTP 429, waiting %d ms', delay);
    await sleep(delay);
  }
}

export async function fetchDriftHtml(url: string, slug: string, log: string): Promise<string> {
  const article = await request(url, log);
  if (!article.ok) throw new Error('HTTP ' + article.status);
  const html = await article.text();
  const id = html.match(/(?:wgRevisionId":|Special:Redirect\/revision\/)(\d+)/)?.[1];
  if (id) appendFileSync(log, JSON.stringify({ slug, id }) + '\n');
  return html;
}
