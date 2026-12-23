import { HomeBack } from '@/components/home-back';
import { PageBanner } from '@/components/page-banner';
import { Interests } from '@/components/profile';
import { createPageMetadata } from '@/lib/content-metadata';

export const metadata = createPageMetadata('Beyond work', 'Natural farming at SiriBhoomi and a hands-on workshop for young builders.', '/beyond-work');

export default function BeyondWorkPage() {
  return (
    <>
      <HomeBack />
      <PageBanner tone="beyond" eyebrow="Beyond work" title="Farming and teaching" />
      <section className="wrap band"><Interests /></section>
    </>
  );
}
