import { Perspectives } from '@/components/perspectives';
import { Video } from '@/components/video';
import { videos, type VideoKey } from '@/lib/videos';
import Image from 'next/image';
import Link from 'next/link';
import { ContentCard } from '@/components/cards';
import { Frameworks } from '@/components/frameworks';
import { Icon } from '@/components/icons';
import { Education, Timeline, Interests } from '@/components/profile';
import { getCollectionMeta } from '@/lib/content';
import { siteConfig } from '@/lib/site';

export default function HomePage() {
  const projects = getCollectionMeta('projects');

  return (
    <>
      <section className="wrap hero">
        <div className="intro">
          <p className="kicker">{siteConfig.title}</p>
          <h1>Chethan<br />Puttegowda<span>.</span></h1>
          <p className="role">Senior Vice President at Citi <span>·</span> <span className="location">Bengaluru, India</span></p>
        </div>
        <div className="portrait">
          <Image src="/images/chethan-portrait.jpg" width={1079} height={1080} alt={siteConfig.author}
            sizes="(max-width: 700px) 32vw, (max-width: 1100px) 36vw, (max-width: 1275px) 408px, (max-width: 1640px) 32vw, 525px" priority />
        </div>
        <div className="hero-copy">
          <p>I write about AI economics, security and transformation in banking. I explore what AI costs, how to keep it safe and how it changes the work people do.</p>
          <div className="actions">
            <a className="action primary" href="#writing">Read my writing <Icon name="arrow" className="h-5 w-5 rotate-90" /></a>
            <a className="action" href="#projects">Explore tools</a>
          </div>
        </div>
      </section>

      <Perspectives writing={getCollectionMeta('insights')} />

      <section id="projects">
        <div className="wrap band">
          <div className="heading">
            <div><p className="kicker">Enterprise AI</p><h2>Engineering tools</h2></div>
            <Link className="more" href="/projects">Browse tools →</Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map(item => <ContentCard key={item.slug} item={item} href={`/projects/${item.slug}`} />)}
          </div>
        </div>
      </section>

      <div className="tint"><Frameworks /></div>

      <section id="videos" className="wrap band" aria-labelledby="videos-heading">
        <div className="heading">
          <div><p className="kicker">Videos</p><h2 id="videos-heading">AI concepts explained</h2></div>
          <a className="more" href={siteConfig.links.youtube}>YouTube channel <Icon name="arrow" className="h-4 w-4 -rotate-45" /></a>
        </div>
        <div className="film-grid">
          {(Object.keys(videos) as VideoKey[]).map(topic => <Video key={topic} topic={topic} listing />)}
        </div>
      </section>

      <section id="journey" className="tint">
        <div className="wrap band career">
          <div>
            <p className="kicker">Engineer and thought leader</p>
            <h2>{siteConfig.careerHeading}</h2>
            <p className="mt-5 text-ink-700">Working in model validation taught me to ask where a model fails. Leading teams added a second question. Who can spot the failure and do something about it?</p>
            <Link className="more mt-4" href="/journey">Career and credentials →</Link>
          </div>
          <Timeline />
        </div>
      </section>
      <Education />
      <section className="tint" id="beyond">
        <div className="wrap band">
          <p className="kicker">Beyond work</p>
          <h2>Farming and teaching</h2>
          <Interests />
        </div>
      </section>
    </>
  );
}
