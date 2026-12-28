import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import type { ContentMeta } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { visuals } from '@/lib/visuals';
import { RoutingDrawing } from './routing-drawing';

// Use the same artwork as the page. Convert WebP for ImageResponse at build time.
export async function routingPreview({ slug, title, category }: ContentMeta) {
  const { coverSrc, ink } = visuals[slug];
  const cover = coverSrc && await sharp(join(process.cwd(), 'public', coverSrc))
    .resize(500, 500, { fit: 'contain' }).png().toBuffer();
  const accent = ink === 'blue' ? '#214de0' : '#007767';
  const panel = ink === 'blue' ? '#d0e9f5' : '#def5ef';
  const label = category.toUpperCase() + (slug === 'when-is-a-second-model-worth-it' ? '  /  01' : '');
  const card = new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', padding: 64,
      background: '#f5f9ff', color: '#102441' }}>
      <div style={{ display: 'flex', flexDirection: 'column', width: 572, paddingRight: 30 }}>
        <div style={{ display: 'flex', color: accent, fontSize: 25, fontWeight: 700, letterSpacing: 3 }}>{label}</div>
        <div style={{ display: 'flex', fontSize: title.length > 30 ? 73 : 78, lineHeight: 1.07,
          fontWeight: 700, letterSpacing: -3, marginTop: 32 }}>{title}</div>
        <div style={{ display: 'flex', marginTop: 44, fontSize: 30 }}>{siteConfig.author}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: panel,
        width: 500, height: 500, borderRadius: 36, overflow: 'hidden', color: accent }}>
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img style={{ borderRadius: 36 }} width={500} height={500} alt="" src={'data:image/png;base64,' + cover.toString('base64')} />
        ) : (
          <RoutingDrawing color={accent} width={500} height={281} />
        )}
      </div>
    </div>,
    { width: 1200, height: 630 }
  );
  const jpg = await sharp(await card.arrayBuffer()).jpeg({ quality: 92, chromaSubsampling: '4:4:4' }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
}
