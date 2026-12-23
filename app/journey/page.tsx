import { HomeBack } from '@/components/home-back';
import { PageBanner } from '@/components/page-banner';
import { Timeline } from '@/components/profile';
import { createPageMetadata } from '@/lib/content-metadata';

export const metadata = createPageMetadata('Professional journey', 'Chethan Puttegowda’s path from customer analytics and model validation to AI engineering.', '/journey');

export default function JourneyPage() {
  return (
    <>
      <HomeBack />
      <PageBanner tone="journey" eyebrow="Engineer and thought leader" title="From analytics to AI engineering" />
      <section className="wrap band"><Timeline /></section>
      <section className="wrap band">
        <h2 id="education">Education and credentials</h2>
        <div className="mt-8 grid gap-7 md:grid-cols-2">
          <div><h3>Education</h3><p>MBA in Finance, Christ College, Bangalore University, 2009. My thesis compared mutual fund schemes.</p></div>
          <div><h3>Professional training</h3><p>Certified ScrumMaster, Scrum Alliance. SAS certifications in statistical business analysis and advanced programming. Coursework in practical machine learning at Johns Hopkins via Coursera.</p></div>
          <div><h3>Research and writing</h3><p>I presented a paper on predictive analytics using SAS in 2013 and contributed to two patent filings in risk analytics in 2017.</p></div>
          <div><h3>Recognition</h3><p>My early work on forecasting automation earned an SVP Award at Target. I also received a university merit scholarship.</p></div>
        </div>
      </section>
    </>
  );
}
