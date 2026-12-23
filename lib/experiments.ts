export type Receipt = 'draft' | 'timeout' | 'confirmed';

export function nextAction(available: boolean, approved: boolean, receipt: Receipt) {
  if (receipt === 'confirmed') return ['Done', 'The calendar returned an event ID. Keep it with the request and do not send again.'];
  if (receipt === 'timeout') return ['Check the calendar', 'The invitation may already exist. Look up the original request before considering a retry.'];
  if (!available) return ['Check availability', 'Refresh the calendars. If the time changes, the revised invitation needs fresh approval.'];
  if (!approved) return ['Keep the draft', 'Show the time, time zone and recipients. Ask the organiser to approve this exact invitation.'];
  return ['Ready to send once', 'Use a unique request ID and retain it until the calendar confirms the outcome.'];
}

export function selectGuide(year: number, missing: boolean, conflict: boolean) {
  if (year === 2025) return ['Policy A · 2025', 'The 30-day return window applies. A return on day 21 is within the window.'];
  if (missing) return ['Insufficient evidence', 'The 2026 terms are missing. Ask the policy owner for the correct edition before answering.'];
  if (conflict) return ['Conflicting sources', 'B allows 14 days and C allows 30. Ask the policy owner which version takes precedence.'];
  return ['Policy B · 2026', 'The 14-day return window applies. A return on day 21 is outside the window.'];
}

export const checks = [
  ['Relevance', 'The records describe orders for the requested business unit.'],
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
