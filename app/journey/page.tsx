import { HomeBack } from '@/components/home-back';
import { PageBanner } from '@/components/page-banner';
import { siteConfig } from '@/lib/site';
import { Education, Timeline } from '@/components/profile';
import { createPageMetadata } from '@/lib/content-metadata';

export const metadata = createPageMetadata(siteConfig.careerHeading, 'Chethan Puttegowda on engineering leadership, AI safety and evaluations.', '/journey');

export default function JourneyPage() {
  return (
    <>
      <HomeBack />
      <PageBanner tone="journey" eyebrow="Engineer and thought leader" title={siteConfig.careerHeading} />
      <section className="wrap band"><Timeline /></section>
      <div className="tint"><Education /></div>
    </>
  );
}
