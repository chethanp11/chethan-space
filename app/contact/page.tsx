import { Icon } from '@/components/icons';
import { HomeBack } from '@/components/home-back';
import { PageBanner } from '@/components/page-banner';
import { createPageMetadata } from '@/lib/content-metadata';
import { siteConfig } from '@/lib/site';

export const metadata = createPageMetadata('Contact', 'Reach Chethan Puttegowda on LinkedIn, X or GitHub.', '/contact');

export default function ContactPage() {
  return (
    <>
      <HomeBack />
      <PageBanner tone="contact" eyebrow="Contact" title="Get in touch" description="For workshop enquiries, use the free workshop form. For public projects, you can find me on GitHub.">
        <a className="more" href="/workshop-interest">Free workshop form →</a>
        <a className="more ml-4" href={siteConfig.links.x}>X · @chethanp1109</a>
        <a className="more ml-4" href={siteConfig.links.github}><Icon name="github" />GitHub</a>
      </PageBanner>
      <div className="h-16" />
    </>
  );
}
