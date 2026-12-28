import { routingCard } from '@/lib/routing-preview';
import { routingPreview } from '@/components/routing-share';
import { ImageResponse } from 'next/og';
import { getCollectionMeta } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { partLabel } from '@/lib/economics';
import { decisions } from '@/lib/perspectives';
import { visuals } from '@/lib/visuals';

export const dynamic = 'force-static';
export const dynamicParams = false;

const kinds = ['insights', 'frameworks', 'projects', 'lab'] as const;
const accents = { blue: '#9fbdff', teal: '#73e1cc', plum: '#d4b5ff', rust: '#ffba95' };

export function generateStaticParams() {
  // Keep the original paths working for pages and posts cached before the update.
  return kinds.flatMap(getCollectionMeta).flatMap(item => {
    const card = routingCard(item);
    return card ? [{ slug: item.slug }, { slug: card.filename }] : [{ slug: item.slug }];
  });
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug: requested } = await params;
  const pages = kinds.flatMap(getCollectionMeta);
  const item = pages.find(page => page.slug === requested)
    ?? pages.find(page => routingCard(page)?.filename === requested);
  if (!item) return new Response(null, { status: 404 });
  const { slug } = item;
  if (routingCard(item)) {
    return routingPreview(item);
  }
  const decision = decisions[slug];
  const resources = decision && [decision.related, decision.companion].map(path =>
    pages.find(page => `/${page.kind}/${page.slug}` === path)!.title
  );
  const accent = accents[visuals[slug]?.ink ?? 'blue'];

  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 76, background: '#10203c', color: 'white', borderBottom: '18px solid ' + accent }}>
      <div style={{ display: 'flex', alignItems: 'center', color: accent, letterSpacing: 2, fontSize: 24 }}>
        <div style={{ width: 56, height: 4, marginRight: 20, background: accent }} />
        {item.category.toUpperCase() + (item.seriesPart ? '  ·  ' + partLabel(item.seriesPart).toUpperCase() : '')}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: item.title.length > 55 ? 64 : item.title.length > 40 ? 74 : 85, fontWeight: 700, letterSpacing: -3, lineHeight: 1.1 }}>{item.title}</div>
        {resources && (
          <div style={{ display: 'flex', marginTop: 28, color: accent, fontSize: 30 }}>
            {resources.join('  ·  ') + '  ·  Video'}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 32 }}>
        <span>{siteConfig.author}</span>
        <span style={{ color: accent, fontSize: 26 }}>{new URL(siteConfig.url).host}</span>
      </div>
    </div>,
    { width: 1200, height: 630 }
  );
}
