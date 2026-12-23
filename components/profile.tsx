import Link from 'next/link';
import { siteConfig } from '@/lib/site';
import { Icon } from './icons';

const career = [
  ['2026 – Present', siteConfig.title, 'Enterprise AI', 'I’m interested in how teams decide what an AI agent can do on its own. My public writing explores that question through examples anyone can try.'],
  ['2021 – 2026', 'Team leadership', 'People and practice', 'The part of leadership I value most is helping someone develop the confidence to question an answer, including mine.'],
  ['2018 – 2021', 'Model validation', 'Independent review', 'A strong average can hide a weak result for one group. That lesson still shapes how I test AI systems.'],
  ['2012 – 2018', 'Analytics delivery', 'Tata Consultancy Services', 'I brought analysts and engineers together to build software for financial risk analysis.'],
  ['Early career', 'Customer analytics', 'HSBC and Target', 'I started with forecasting, customer segmentation and the challenge of explaining a model to the person making a decision.']
];

export function Timeline() {
  return (
    <ol className="timeline">
      {career.map(([years, role, company, description]) => (
        <li key={years}>
          <span className="period">{years}</span>
          <div>
            <h3>{role}</h3>
            <p className="employer">{company}</p>
            <p>{description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Interests() {
  return (
    <div className="interests">
      <article>
        <Icon name="farm" />
        <h3>Natural farming at SiriBhoomi</h3>
        <p>On the farm, I watch what changes between seasons. Soil, water and biodiversity reward a different pace of learning from the one I’m used to in software.</p>
        <a className="more" href="https://maps.app.goo.gl/5siHVkXdPcaBcJKt6?g_st=ac">Find SiriBhoomi on the map <Icon name="arrow" className="h-4 w-4 -rotate-45" /></a>
      </article>
      <article>
        <Icon name="education" />
        <h3>Mentoring young builders</h3>
        <p>My favourite part of teaching is watching a young builder find a bug and explain the fix. In my free 10-week workshop, learners use AI to turn their own idea into a working demo.</p>
        <Link className="more" href="/workshop-interest">Free 10-week workshop →</Link>
      </article>
    </div>
  );
}
