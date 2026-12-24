import { PublicAnalytics } from '@/components/public-analytics';
import { publicPages } from '@/lib/public-pages';
import type { Metadata } from 'next';
import '@fontsource-variable/manrope/index.css';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.author} — ${siteConfig.title}`,
    template: `%s — ${siteConfig.author}`
  },
  description: siteConfig.description,
  alternates: { canonical: '/' },
  icons: { icon: '/icon.svg', shortcut: '/icon.svg', apple: '/icon.svg' },
  openGraph: {
    type: 'website',
    url: siteConfig.url,
    title: `${siteConfig.author} — ${siteConfig.title}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: '/og', width: 1200, height: 630 }]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.author} — ${siteConfig.title}`,
    description: siteConfig.description,
    images: ['/og']
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body id="top" className="min-h-screen font-sans">
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <PublicAnalytics paths={[...publicPages().keys()]} />
      </body>
    </html>
  );
}
