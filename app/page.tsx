import Image from 'next/image';
import Link from 'next/link';
import { ContentCard, WritingList } from '@/components/cards';
import { Icon } from '@/components/icons';
import { Timeline, Interests } from '@/components/profile';
import { getCollectionMeta } from '@/lib/content';
import { siteConfig } from '@/lib/site';

export default function HomePage() {
  const projects = getCollectionMeta('projects');
  const notes = [...getCollectionMeta('frameworks'), ...getCollectionMeta('lab')];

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
            sizes="(max-width: 700px) 32vw, (max-width: 1100px) 36vw, 408px" priority />
        </div>
        <div className="hero-copy">
          <p>I lead AI engineering for analytics and reporting. I’m interested in enterprise AI, with a focus on AI safety and evaluations.</p>
          <div className="actions">
            <a className="action primary" href="#projects">View projects <Icon name="arrow" className="h-5 w-5 rotate-90" /></a>
            <a className="action" href={siteConfig.links.linkedin}><Icon name="linkedin" /> LinkedIn <Icon name="arrow" className="h-4 w-4 -rotate-45" /></a>
          </div>
        </div>
      </section>

      <section id="projects" className="tint">
        <div className="wrap band">
          <div className="heading">
            <div><p className="kicker">Enterprise AI</p><h2>Engineering tools</h2></div>
            <Link className="more" href="/projects">All projects →</Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map(item => <ContentCard key={item.slug} item={item} href={`/projects/${item.slug}`} />)}
          </div>
          <h3 className="mb-4 mt-12">Decision guides</h3>
          <div className="grid gap-5 md:grid-cols-3">
            {notes.map(note => (
              <Link className="note" key={note.slug} href={`/${note.kind}/${note.slug}`}>
                <strong>{note.title} →</strong><p>{note.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap band" id="writing">
        <WritingList items={getCollectionMeta('insights')} home />
      </section>

      <section id="journey" className="tint">
        <div className="wrap band career">
          <div>
            <p className="kicker">Engineer and thought leader</p>
            <h2>{siteConfig.careerHeading}</h2>
            <p className="mt-5 text-ink-700">A question I keep coming back to is who will spot a mistake before it reaches a customer. It shapes how I design AI systems, test them and think about leadership.</p>
            <Link className="more mt-4" href="/journey#education">Education and credentials →</Link>
          </div>
          <Timeline />
        </div>
      </section>
      <section className="wrap band" id="beyond">
        <p className="kicker">Beyond work</p>
        <h2>Farming and teaching</h2>
        <Interests />
      </section>
    </>
  );
}
