import type { CheerioAPI } from 'cheerio';
import { WIKIPEDIA_DIVISION_HEADER_SLUGS, WIKIPEDIA_GENERIC_TABLE_FALLBACKS } from '../config.js';

type Selection = ReturnType<CheerioAPI>;

export function findDivisionHeader(
  $: CheerioAPI,
  division: string,
  allowGenericHeader = true
): Selection | null {
  const slugsByDivision: Readonly<Partial<Record<string, readonly string[]>>> =
    WIKIPEDIA_DIVISION_HEADER_SLUGS;
  const candidateSlugs = slugsByDivision[division] || [];
  for (const slug of candidateSlugs) {
    const header = $(slug);
    if (header.length) return header;
  }

  const normalizedDivisionText = division === 'second' ? 'second division' : 'first division';
  const headlineMatch = $('span.mw-headline')
    .filter((_, el) => $(el).text().trim().toLowerCase().includes(normalizedDivisionText))
    .first();
  if (headlineMatch.length) return headlineMatch;

  if (!allowGenericHeader) return null;

  for (const slug of WIKIPEDIA_GENERIC_TABLE_FALLBACKS) {
    const header = $(slug);
    if (header.length) return header;
  }

  return null;
}
