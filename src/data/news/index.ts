import type { NewsItem } from '../types';
import items from './items.json' with { type: 'json' };

/**
 * Curated news cards, newest first. Summaries only — the news page
 * links out to the original publisher and does not store article text.
 */
export const newsItems: NewsItem[] = (items as NewsItem[])
  .slice()
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.title.localeCompare(b.title));
