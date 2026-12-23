import Image from 'next/image';
import Link from 'next/link';
import { ContentCard, ReadingList } from '@/components/cards';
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
          <p>I build AI agents for analytics and reporting. I’m interested in what an agent remembers, which model it calls and how we can check its answers.</p>
          <div className="actions">
            <a className="action primary" href="#projects">View projects <Icon name="arrow" className="h-5 w-5 rotate-90" /></a>
            <a className="action" href={siteConfig.links.linkedin}><Icon name="linkedin" /> LinkedIn <Icon name="arrow" className="h-4 w-4 -rotate-45" /></a>
          </div>
        </div>
      </section>

      <section id="projects" className="tint">
        <div className="wrap band">
          <div className="heading">
            <div><p className="kicker">Independent work</p><h2>Public projects</h2></div>
            <Link className="more" href="/projects">All projects →</Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map(item => <ContentCard key={item.slug} item={item} href={`/projects/${item.slug}`} />)}
          </div>
          <h3 className="mb-4 mt-12">Checklists and experiments</h3>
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
        <div className="heading">
          <div><p className="kicker">Writing</p><h2>Field notes</h2></div>
          <Link className="more" href="/insights">Search articles →</Link>
        </div>
        <ReadingList items={getCollectionMeta('insights')} />
      </section>

      <section id="journey" className="tint">
        <div className="wrap band career">
          <div>
            <p className="kicker">Journey</p>
            <h2>From analytics to AI engineering</h2>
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
