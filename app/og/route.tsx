import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site';

export const runtime = 'edge';

export function GET() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#10203c', color: 'white', padding: 76, borderBottom: '20px solid #416dff' }}>
      <div style={{ fontSize: 29, letterSpacing: 4, color: '#aec6ff' }}>{siteConfig.title.toUpperCase()}</div>
      <div style={{ fontSize: 94, fontWeight: 700, letterSpacing: -5 }}>{siteConfig.author}</div>
      <div style={{ fontSize: 39, color: '#e2ebff' }}>AI Economics · AI Security · AI Transformation</div>
      <div style={{ fontSize: 26, color: '#aec6ff' }}>{new URL(siteConfig.url).host}</div>
    </div>,
    { width: 1200, height: 630 }
  );
}
