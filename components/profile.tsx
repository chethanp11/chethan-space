import Link from 'next/link';
import { siteConfig } from '@/lib/site';
import { Icon } from './icons';

const career = [
  ['2026 – Present', siteConfig.title, 'Senior Vice President at Citi', 'I work on how teams can use AI agents in analytics and reporting. I focus on how people check the evidence, catch errors and decide when to step in.'],
  ['Jan 2025 – Dec 2026', 'AI Transformation Workgroup', 'Contributor', 'I helped teams choose where to use AI, decide which steps still needed human review and agree on what a better outcome would look like.'],
  ['2021 – 2026', 'Analytics leadership', 'Citi', 'I led analytics teams and learned how much depends on agreeing what a metric means before anyone starts building a report.'],
  ['2018 – 2021', 'Model validation', 'Citi', 'I reviewed how models performed across different groups and how clearly teams could explain their decisions.'],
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
