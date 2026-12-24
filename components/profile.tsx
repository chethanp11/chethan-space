import Link from 'next/link';
import { siteConfig } from '@/lib/site';
import { Icon } from './icons';

const career = [
  ['2026 – Present', siteConfig.title, 'Senior Vice President at Citi', 'I work with teams on the design and evaluation of AI agents, including how people check evidence and correct mistakes.'],
  ['Jan 2025 – Dec 2026', 'AI Transformation Workgroup', 'Contributor', 'I helped teams choose where to use AI, decide which steps still needed human review and agree on what a better outcome would look like.'],
  ['2021 – 2026', 'Analytics leadership', 'Citi', 'I led analytics teams and worked with business partners to agree on the questions that mattered and how we would measure the results.'],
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
        <p>My favourite part of teaching is watching a young builder find a bug and explain the fix. In my free 3-day workshop, learners use AI to turn their own idea into a working demo.</p>
        <Link className="more" href="/workshop-interest">Free 3-day workshop →</Link>
      </article>
    </div>
  );
}

export function Education() {
  return (
    <section id="education" className="wrap band" aria-labelledby="education-heading">
      <p className="kicker">Education</p>
      <h2 id="education-heading">Education and credentials</h2>
      <div className="credentials">
        <div>
          <h3>MBA in Finance</h3>
          <p>Christ College, Bangalore University · 2009</p>
          <p>For my thesis, I compared mutual fund schemes. I also received a university merit scholarship.</p>
        </div>
        <div>
          <h3>Professional training</h3>
          <ul>
            <li>Practical Machine Learning coursework, Johns Hopkins University via Coursera</li>
            <li>SAS certifications in statistical business analysis and advanced programming</li>
            <li>Certified ScrumMaster, Scrum Alliance</li>
          </ul>
        </div>
        <div>
          <h3>Research and recognition</h3>
          <p>I presented a paper on predictive analytics using SAS in 2013 and contributed to two patent filings in risk analytics in 2017.</p>
          <p>My work on forecasting automation earned an SVP Award at Target.</p>
        </div>
      </div>
    </section>
  );
}
