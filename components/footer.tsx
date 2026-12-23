import { siteConfig } from '@/lib/site';
import { Icon } from './icons';

export function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-7">
          <div>
            <p className="kicker">Contact</p>
            <h2>Let’s connect.</h2>
            <p className="mt-3 max-w-lg">I share my writing on LinkedIn and publish code and examples on GitHub.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className="action" href="/workshop-interest">Free workshop →</a>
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
