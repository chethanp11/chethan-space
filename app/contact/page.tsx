import { Icon } from '@/components/icons';
import { HomeBack } from '@/components/home-back';
import { PageBanner } from '@/components/page-banner';
import { createPageMetadata } from '@/lib/content-metadata';
import { siteConfig } from '@/lib/site';

export const metadata = createPageMetadata('Contact', 'Reach Chethan Puttegowda by email, LinkedIn or GitHub.', '/contact');

export default function ContactPage() {
  return (
    <>
      <HomeBack />
      <PageBanner tone="contact" eyebrow="Contact" title="Get in touch" description="Have a question about a project or the workshop? Send me an email.">
        <a className="more" href={siteConfig.links.email}>{siteConfig.links.emailAddress} <Icon name="arrow" className="h-4 w-4 -rotate-45" /></a>
      </PageBanner>
      <div className="h-16" />
    </>
  );
}
