import styles from './decision-figures.module.css';

const guides = 'https://github.com/chethanp11/routecostcheck/blob/main/docs/';

const cycle = [
  ['Existing application', 'Record the baseline', 'Keep the workflow fixed. Capture the summary and the breakdown.', '#architecture'],
  ['Routing Optimization', 'Which plan qualifies?', 'Compare permitted drafts on the same unseen requests at matched quality.', '/frameworks/routing-decision-engine#matched-quality'],
  ['Routing Decision', 'Will it pay back?', 'Deduct ongoing costs and check whether the remaining gain covers the build.', '/frameworks/routing-decision-engine#routing-decision'],
];

const evidence = [
  ['You supply', 'Business inputs', 'Eligible models, service limits, monthly volumes and rates for development, review and testing.', guides + 'ASSESSMENT.md'],
  ['Your tests record', 'Actual usage', 'Capture the bill per attempt or token counts with tariffs. Include elapsed time, retries and corrections.', guides + 'RECORDS.md'],
  ['The package compares', 'Decision report', 'Check cost per accepted answer, setup effort, payback and which changes would reverse the decision.', guides + 'DECISION.md'],
];

export function DecisionSteps({ kind }: { kind: 'cycle' | 'evidence' }) {
  const article = kind === 'cycle';
  return (
    <figure className={`not-prose ${styles.figure}`} aria-label={article ? 'From a fixed baseline to a tested candidate' : 'Evidence for a routing assessment'}>
      <ol className={styles.steps}>
        {(article ? cycle : evidence).map(([who, title, detail, href], i) => (
          <li key={title}>
            <span className={styles.label}>{'0' + (i + 1)} · {who}</span>
            <a href={href}>{title} →</a>
            <span>{detail}</span>
          </li>
        ))}
      </ol>
      <div className={styles.result}>{article
        ? 'Stay fixed if the gain disappears. If quality holds and the numbers still work, consider a controlled pilot.'
        : 'An unknown cost stays unknown. Supply zero only when the charge really is zero.'}</div>
    </figure>
  );
}

export function ParallelTiming() {
  return (
    <figure className={`not-prose ${styles.figure}`} aria-label="Parallel workflow timing example">
      <span className={styles.label}>Example · elapsed time in milliseconds</span>
      <div className={styles.timeline}>
        <span>Plan<br /><b>100 ms</b></span>
        <div className={styles.branches}>
          <span>Calculate breakdown <b>350 ms</b></span>
          <span>Check rule <b>200 ms</b></span>
        </div>
        <span>Draft<br /><b>50 ms</b></span>
      </div>
      <div className={styles.result}><b>500 ms total</b> · 100 + the slower check (350) + 50. Both checks contribute to cost.</div>
    </figure>
  );
}

export function QualityComparison() {
  return (
    <figure className={`not-prose ${styles.figure}`} aria-label="Two synthetic comparisons with the same pass rate">
      <span className={styles.label}>Separate test · monthly cost</span>
      <div className={styles.bills}>
        <span>Current</span><span className={styles.track}><i /></span><b>$324</b>
        <span>Candidate</span><span className={styles.track}><i /></span><b>$258</b>
      </div>
      <div className={styles.outcomes}>
        <div><span className={styles.label}>Score 90 → 90</span><strong>$66 saving supported</strong>Quality holds in the test.</div>
        <div><span className={styles.label}>Score 90 → 89</span><strong>Keep the incumbent</strong>The same pass rate hides a lower score in one group.</div>
      </div>
    </figure>
  );
}

export function TrialSteps() {
  return (
    <figure className={`not-prose ${styles.figure}`} aria-label="Local rehearsal of a change">
      <span className={styles.label}>Local rehearsal · no production traffic</span>
      <ol className={styles.steps}>
        <li><b>01 · Freeze</b><span>Record the candidate, model versions and independent approval.</span></li>
        <li><b>02 · Replay</b><span>Compare against the incumbent, then simulate a limited trial.</span></li>
        <li><b>03 · Check limits</b><span>Inspect quality, spend and service levels for each request group.</span></li>
      </ol>
      <div className={styles.outcomes}>
        <div><strong>Within limits</strong>Send the evidence for review.</div>
        <div><strong>Limit breached</strong>Stop the trial and rehearse rollback to the approved version.</div>
      </div>
    </figure>
  );
}
