'use client';

import { useMemo, useState } from 'react';
import type { ContentMeta } from '@/lib/content';
import { economicsIntro, economicsSeries } from '@/lib/economics';
import { ContentCard, ReadingList } from './cards';

export function ContentIndex({ items, basePath }: { items: ContentMeta[]; basePath: string }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => ['All', ...Array.from(new Set(items.map((item) => item.category)))], [items]);
  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return items.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const haystack = [item.title, item.summary, item.category, item.inDepth ? 'in-depth in depth' : '', ...item.tags].join(' ').toLowerCase();
      return matchesCategory && haystack.includes(q);
    });
  }, [category, items, query]);

  const series = economicsSeries(filtered);
  const other = filtered.filter(item => !item.economicsPart);

  return (
    <div>
      <div className="mb-8 grid gap-4 rounded-2xl border border-brand-copper/20 bg-brand-sand/45 p-4 md:grid-cols-[1fr_auto]">
        <label htmlFor="content-search" className="sr-only">Search content</label>
        <input
          id="content-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by topic or tag"
          className="rounded-xl border border-brand-copper/25 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-brand-blue"
        />
        <label htmlFor="content-category" className="sr-only">Filter by category</label>
        <select
          id="content-category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="rounded-xl border border-brand-copper/25 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-brand-blue"
        >
          {categories.map((entry) => <option key={entry}>{entry}</option>)}
        </select>
      </div>
      {basePath === '/insights' ? (
        <>
          {series.length > 0 && (
            <section aria-labelledby="ai-economics">
              <h2 id="ai-economics">AI Economics</h2>
              <p className="mb-6 mt-3 max-w-2xl text-ink-700">{economicsIntro}</p>
              <ReadingList items={series} />
            </section>
          )}
          {other.length > 0 && (
            <section aria-labelledby="other-writing">
              <h2 id="other-writing" className={series.length ? 'mb-6 mt-12' : 'mb-6'}>More perspectives</h2>
              <ReadingList items={other} />
            </section>
          )}
        </>
      ) : (
      <div className="grid gap-5 lg:grid-cols-3">
        {filtered.map((item) => <ContentCard key={item.slug} item={item} href={`${basePath}/${item.slug}`} />)}
      </div>)}
      <p className="sr-only" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'result' : 'results'} found.</p>
      {filtered.length === 0 ? <p className="text-ink-600">No matching content found.</p> : null}
    </div>
  );
}
