import { Link, useSearchParams } from 'react-router-dom';
import { companies, newsItems } from '../data';
import type { NewsCategory, NewsItem } from '../data';
import Flag from './Flag';
import ScrollNav from './ScrollNav';

const CATEGORIES: { id: 'all' | NewsCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'news', label: 'News' },
  { id: 'competition', label: 'Competition' },
  { id: 'product', label: 'Product' },
  { id: 'research', label: 'Research' },
];

function formatPublished(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return iso;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[Number(match[2]) - 1];
  if (!month) return iso;
  return `${Number(match[3])} ${month} ${match[1]}`;
}

function linkedCompanies(item: NewsItem) {
  const ids = [...new Set([...(item.robotIds ?? []), ...(item.oemIds ?? [])])];
  return ids.flatMap((id) => {
    const company = companies.find((entry) => entry.id === id);
    return company ? [company] : [];
  });
}

function matchesQuery(item: NewsItem, query: string): boolean {
  if (!query) return true;
  const haystack = [item.title, item.summary, item.source, ...item.tags].join(' ').toLowerCase();
  return haystack.includes(query);
}

export default function News() {
  const [params, setParams] = useSearchParams();
  const categoryParam = params.get('category') ?? 'all';
  const category: 'all' | NewsCategory = CATEGORIES.some((option) => option.id === categoryParam)
    ? categoryParam as 'all' | NewsCategory
    : 'all';
  const sourceParam = params.get('source') ?? 'all';
  const tagParam = params.get('tag') ?? 'all';
  const query = params.get('q') ?? '';
  const q = query.trim().toLowerCase();

  const pool = newsItems.filter((item) => (category === 'all' || item.category === category) && matchesQuery(item, q));

  const sourceCounts = new Map<string, number>();
  for (const item of pool) {
    if (tagParam !== 'all' && !item.tags.includes(tagParam)) continue;
    sourceCounts.set(item.source, (sourceCounts.get(item.source) ?? 0) + 1);
  }
  const sources = [...sourceCounts.entries()]
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  const tagCounts = new Map<string, number>();
  for (const item of pool) {
    if (sourceParam !== 'all' && item.source !== sourceParam) continue;
    for (const name of item.tags) tagCounts.set(name, (tagCounts.get(name) ?? 0) + 1);
  }
  const tags = [...tagCounts.entries()]
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  const source = sources.some(([name]) => name === sourceParam) ? sourceParam : 'all';
  const tag = tags.some(([name]) => name === tagParam) ? tagParam : 'all';

  const filtered = pool.filter((item) => {
    if (source !== 'all' && item.source !== source) return false;
    if (tag !== 'all' && !item.tags.includes(tag)) return false;
    return true;
  });

  const filtersActive = category !== 'all' || source !== 'all' || tag !== 'all' || query.trim() !== '';

  function write(next: URLSearchParams, replace = false) {
    setParams(next, replace ? { replace: true } : undefined);
  }

  function setCategory(next: 'all' | NewsCategory) {
    const updated = new URLSearchParams(params);
    if (next === 'all') updated.delete('category');
    else updated.set('category', next);
    const allowedSources = new Set(newsItems.filter((item) => next === 'all' || item.category === next).map((item) => item.source));
    if (sourceParam !== 'all' && !allowedSources.has(sourceParam)) updated.delete('source');
    if (tagParam !== 'all' && !newsItems.some((item) => (next === 'all' || item.category === next) && item.tags.includes(tagParam) && (source === 'all' || item.source === source))) {
      updated.delete('tag');
    }
    write(updated);
  }

  function setSource(next: string) {
    const updated = new URLSearchParams(params);
    if (next === 'all') updated.delete('source');
    else updated.set('source', next);
    if (tag !== 'all' && !newsItems.some((item) => (category === 'all' || item.category === category) && (next === 'all' || item.source === next) && item.tags.includes(tag))) {
      updated.delete('tag');
    }
    write(updated);
  }

  function setTag(next: string) {
    const updated = new URLSearchParams(params);
    if (next === 'all') updated.delete('tag');
    else updated.set('tag', next);
    write(updated);
  }

  function setQuery(next: string) {
    const updated = new URLSearchParams(params);
    if (!next) updated.delete('q');
    else updated.set('q', next);
    write(updated, true);
  }

  return (
    <>
      <ScrollNav label="Category">
        {CATEGORIES.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`component-btn ${category === option.id ? 'component-btn--active' : ''}`}
            onClick={() => setCategory(option.id)}
          >
            {option.label}
          </button>
        ))}
      </ScrollNav>
      <ScrollNav label="Source">
        <button type="button" className={`component-btn ${source === 'all' ? 'component-btn--active' : ''}`} onClick={() => setSource('all')}>All</button>
        {sources.map(([name, count]) => (
          <button
            key={name}
            type="button"
            className={`component-btn ${source === name ? 'component-btn--active' : ''}`}
            onClick={() => setSource(source === name ? 'all' : name)}
          >
            {name} {count}
          </button>
        ))}
      </ScrollNav>
      <ScrollNav label="Tag">
        <button type="button" className={`component-btn ${tag === 'all' ? 'component-btn--active' : ''}`} onClick={() => setTag('all')}>All</button>
        {tags.map(([name, count]) => (
          <button
            key={name}
            type="button"
            className={`component-btn ${tag === name ? 'component-btn--active' : ''}`}
            onClick={() => setTag(tag === name ? 'all' : name)}
          >
            {name} {count}
          </button>
        ))}
        {filtersActive && (
          <button type="button" className="component-btn" onClick={() => write(new URLSearchParams())}>Clear</button>
        )}
      </ScrollNav>
      <div className="oems-view">
        <div className="search-wrapper">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            className="search-input"
            type="search"
            placeholder="Title, summary, source, tag"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <h4 className="cut-subtitle">
          {newsItems.length} stories, newest first. Each card is a summary and a link to the original publisher.
          {' '}{filtered.length === 1 ? '1 story' : `${filtered.length} stories`} showing.
        </h4>
        {filtered.length === 0 ? (
          <p className="bom-note">No stories match these filters.</p>
        ) : (
          <div className="oem-image-grid">
            {filtered.map((item) => {
              const linked = linkedCompanies(item);
              return (
                <article key={item.id} className="oem-image-card">
                  <a className="oem-image-card__info" href={item.url} target="_blank" rel="noopener noreferrer">
                    <span className="oem-image-card__name">{item.title}</span>
                    <time className="oem-image-card__country" dateTime={item.publishedAt}>{formatPublished(item.publishedAt)}</time>
                  </a>
                  <div className="oem-image-card__info">
                    <span className="oem-image-card__name">{item.summary}</span>
                  </div>
                  <div className="oem-image-card__info">
                    <span className="oem-image-card__country">{item.category}</span>
                    <a className="oem-image-card__country news-source" href={item.url} target="_blank" rel="noopener noreferrer">
                      {item.sourceCountry ? <Flag code={item.sourceCountry} /> : null}
                      {item.source}
                    </a>
                    {linked.map((company) => (
                      <Link key={company.id} className="oem-image-card__country" to={`/oems?company=${company.id}`}>
                        {company.name}
                      </Link>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
