import { PublicAnalytics } from '@/components/public-analytics';
import { publicPages } from '@/lib/public-pages';
import type { Metadata } from 'next';
import '@fontsource-variable/manrope/index.css';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { siteConfig } from '@/lib/site';
import { createPageMetadata } from '@/lib/content-metadata';

const homeTitle = `${siteConfig.author} — ${siteConfig.title}`;
const homeDescription = 'I share tools and practical lessons on what AI costs, how to test it and when teams can trust it.';

export const metadata: Metadata = {
  ...createPageMetadata(homeTitle, homeDescription, '/'),
  metadataBase: new URL(siteConfig.url),
  title: {
    default: homeTitle,
    template: `%s — ${siteConfig.author}`
  },
  description: siteConfig.description,
  icons: { icon: '/icon.svg', shortcut: '/icon.svg', apple: '/icon.svg' }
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
