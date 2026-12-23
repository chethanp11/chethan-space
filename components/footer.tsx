import { siteConfig } from '@/lib/site';
import { Icon } from './icons';

export function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-7">
          <div>
            <p className="kicker">Contact</p>
            <h2>Let’s compare notes.</h2>
            <p className="mt-3 max-w-lg">Building an AI agent or testing one? I’d love to hear what surprised you.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className="action" href={siteConfig.links.email}><Icon name="email" />Email me</a>
            <a className="action" href={siteConfig.links.linkedin}><Icon name="linkedin" />LinkedIn</a>
            <a className="action" href={siteConfig.links.github}><Icon name="github" />GitHub</a>
          </div>
        </div>
        <div className="credits">
          <p>© {new Date().getFullYear()} {siteConfig.author}. Projects and views are my own.</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
