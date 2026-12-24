export type Receipt = 'draft' | 'timeout' | 'confirmed';

export function nextAction(available: boolean, approved: boolean, receipt: Receipt) {
  if (receipt === 'confirmed') return ['Done', 'Record the notice receipt and stop. Payment status remains a separate question.'];
  if (receipt === 'timeout') return ['Check the notification service', 'The service may have accepted the notice. Look up the original request before considering a retry.'];
  if (!available) return ['Check the file', 'Match the intake receipt to the file and client. A revised message needs fresh approval.'];
  if (!approved) return ['Keep the draft', 'Show the text, client and destination. Ask for approval of this version.'];
  return ['Ready to send once', 'Use a unique request ID and retain it until the service confirms acceptance.'];
}

export function selectGuide(year: number, missing: boolean, conflict: boolean) {
  if (year === 2025) return ['Policy A · 2025', 'The reminder was due nine days ago. Check the actual delivery record.'];
  if (missing) return ['Insufficient evidence', 'The 2026 terms are missing. Ask the policy owner for the correct edition before answering.'];
  if (conflict) return ['Conflicting sources', 'B says 14 days and C says 30. Ask the policy owner which version takes precedence.'];
  return ['Policy B · 2026', 'The reminder is due 14 days before renewal. That is seven days from now.'];
}

export const checks = [
  ['Relevance', 'The records describe new motor claims for the requested portfolio.'],
  ['Authority', 'The data owner has confirmed the source.'],
  ['Freshness', 'The extract includes the latest corrections.'],
  ['Coverage', 'Both months have a row for every day.']
] as const;

export function assessEvidence(passed: readonly boolean[]) {
  const missing = checks.filter((_, index) => !passed[index]).map(([label]) => label.toLowerCase());
  return [
    `${checks.length - missing.length} / ${checks.length} checks passed`,
    missing.length ? `Hold the full-month comparison. Resolve ${missing.join(', ')} first.` :
      'Compare the monthly totals. The records still cannot establish what caused a change.'
  ];
}
