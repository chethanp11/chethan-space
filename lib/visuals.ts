// The diagrams use only the public examples in their respective articles.
type Step = [label: string, detail: string];
export type Visual = {
  ink: 'blue' | 'teal' | 'plum' | 'rust';
  symbol: 'calendar' | 'documents' | 'clock' | 'decision' | 'columns' | 'memory' | 'routing' | 'context' | 'review' | 'message' | 'people';
  heading: string;
  layout: 'flow' | 'fork' | 'compare' | 'bars' | 'stack' | 'calendar';
  rows: Step[];
  values?: number[];
  currency?: 'USD';
  takeaway: string;
};

export const visuals: Record<string, Visual> = {
  'does-human-review-catch-mistakes': {
    ink: 'teal', symbol: 'review', layout: 'fork', heading: 'What happened to the ten flawed proofs?',
    rows: [['Six caught', 'The reviewer stopped the job before it reached the printer.'], ['Four missed', 'The reviewer approved a proof with a material error.']],
    takeaway: 'Review caught 60% of the planted errors. All 100 proofs received a decision.'
  },
  'when-is-a-second-model-worth-it': {
    ink: 'plum', symbol: 'decision', layout: 'bars', heading: 'What a second model costs per month',
    rows: [['One model', 'All 20,000 requests follow the original route.'], ['Two models · one release', 'Model calls, routing and one round of additional tests.'], ['Two models · two releases', 'A mid-month prompt change requires a second round of tests.']],
    currency: 'USD', values: [2000, 1900, 2200],
    takeaway: 'Illustrative monthly costs in US dollars. At the same volume, a second release turns a $100 saving into $200 of extra cost.'
  },
  'testing-an-agent-with-missing-data': {
    ink: 'blue', symbol: 'calendar', layout: 'calendar', heading: 'The missing week',
    rows: [['March', '31 days · 310 orders'], ['April', '23 days · 230 orders']],
    values: [31, 23],
    takeaway: 'The last seven days of April are missing. On the first 23 days of each month, both totals are 230.'
  },
  'teaching-teams-to-question-ai': {
    ink: 'teal', symbol: 'people', layout: 'flow', heading: 'Turn one correction into a team habit',
    rows: [['Analyst', 'Question a promised delivery date.'], ['Reviewer', 'Check the stock record and the courier schedule.'], ['Team', 'Test a Friday order before the next release.']],
    takeaway: 'The next person to review a reply can catch the same mistake earlier.'
  },
  'knowledge-systems-for-ai-workflows': {
    ink: 'plum', symbol: 'documents', layout: 'compare', heading: 'One day apart, two different answers',
    rows: [['31 Dec purchase', 'Use the December terms, even if the customer calls in January.'], ['1 Jan purchase', 'Use the revised terms that took effect on 1 January.']],
    takeaway: 'In this example, the purchase date determines the answer. Uploading an old file today should change neither result.'
  },
  'human-in-the-loop-for-enterprise-ai': {
    ink: 'blue', symbol: 'review', layout: 'fork', heading: 'Does the approved audience still match?',
    rows: [['Yes · Same two people', 'The existing approval covers the audience. Check the rest of the message.'], ['No · A list was added', 'Pause sending. Show the changed recipients and ask for fresh approval.']],
    takeaway: 'Approval belongs to the version the reviewer saw.'
  },
  'from-dashboards-to-decision-systems': {
    ink: 'rust', symbol: 'columns', layout: 'flow', heading: 'From a red indicator to a decision',
    rows: [['Check', 'Is the queue really growing, or is the feed late?'], ['Act', 'Move two people for the afternoon if demand warrants it.'], ['Review', 'Compare wait times in both queues.']],
    takeaway: 'Look for a delay that moved from one queue to another.'
  },
  'how-long-does-review-take': {
    ink: 'blue', symbol: 'clock', layout: 'flow', heading: 'Where the time goes',
    rows: [['First draft', 'Start the clock when the customer writes in.'], ['Review and rework', 'Count fact checks, corrections and handovers.'], ['Final approval', 'Stop when the reply is ready to send.']],
    takeaway: 'Compare total elapsed time and staff minutes separately. Shorter waiting time can still mean more work.'
  },
  'governance-first-ai': {
    ink: 'teal', symbol: 'message', layout: 'fork', heading: 'What can the assistant do with a reply?',
    rows: [['Draft only', 'Read the relevant thread and return a proposed response. No sending tool is available.'], ['Send after approval', 'Verify the recipients, content and approval. Record the delivery receipt.']],
    takeaway: 'Give each workflow only the tools needed for its job.'
  },
  'what-should-an-agent-remember': {
    ink: 'teal', symbol: 'memory', layout: 'flow', heading: 'Where does the instruction belong?',
    rows: [['Chat', 'Keep the reason for the change within this task.'], ['Order', 'Save the confirmed handoff point for Monday’s parcel.'], ['Preference', 'Ask before using reception for future deliveries.']],
    takeaway: 'Closing a conversation should clear temporary notes without undoing a confirmed delivery change.'
  },
  'context-engineering-for-enterprise-ai': {
    ink: 'plum', symbol: 'columns', layout: 'compare', heading: 'Can either store promise 12 chairs?',
    rows: [['North · Nine available', 'Of the 15 in stock, six are reserved.'], ['West · Unknown', 'There are 12 in stock. The reservation count is missing.']],
    takeaway: 'Both formats need to preserve the difference between zero reservations and an unknown count.'
  },
  'when-is-a-fix-verified': {
    ink: 'teal', symbol: 'columns', layout: 'stack', heading: 'Where all 120 records stand',
    rows: [['Verified', 'Passed review'], ['Awaiting review', 'Corrected'], ['Rework', 'Needs another fix'], ['Unworked', 'Still in the queue']],
    values: [80, 10, 5, 25],
    takeaway: '95 records have been worked on. Only 80 of the 120 have passed review.'
  },
  'when-two-dashboards-disagree': {
    ink: 'blue', symbol: 'decision', layout: 'compare', heading: 'Which week gets the order?',
    rows: [['Friday · Checkout', 'Sales counts demand in the week the customer placed the order.'], ['Monday · Dispatch', 'Operations counts fulfilment in the week the warehouse shipped it.']],
    takeaway: 'Both totals can be correct. Name the event and date behind each measure.'
  },
  'explaining-an-alert': {
    ink: 'plum', symbol: 'review', layout: 'flow', heading: 'Reconstructing an earlier review',
    rows: [['Evidence', 'Use the records available on the assessment date.'], ['Method', 'Identify the version that produced the signal.'], ['Judgment', 'Separate observations from questions still open.']],
    takeaway: 'A second reviewer should be able to trace the original assessment without relying on later corrections.'
  },
  'agent-memory-manager': {
    ink: 'blue', symbol: 'memory', layout: 'fork', heading: 'Should this observation survive the task?',
    rows: [['Session only', 'The courier is late today. Clear this note when the session ends.'], ['Approved for reuse', 'Save the customer’s delivery preference for the address they chose.']],
    takeaway: 'Keep the original source and version so an earlier answer remains explainable.'
  },
  'selective-routing-algorithm': {
    ink: 'plum', symbol: 'routing', layout: 'bars', heading: 'If I change only the coding prompt',
    rows: [['Fixed', 'Retest D'], ['Selective', 'Retest C and D'], ['Unrestricted', 'Retest A, B, C and D']],
    values: [100, 200, 400],
    takeaway: 'Component test runs for the changed prompt, assuming 100 cases per model. I check the routing decisions and the whole workflow separately.'
  },
  'context-optimizer-tool': {
    ink: 'teal', symbol: 'context', layout: 'flow', heading: 'Where the format changes',
    rows: [['Application', 'Keep the original JSON and the existing API.'], ['Prompt', 'Convert a copy of the rows to TOON.'], ['Evaluation', 'Compare token counts and verify both answers.']],
    takeaway: 'A smaller input only helps if the model still handles the values and the gaps correctly.'
  },
  appflow: {
    ink: 'blue', symbol: 'message', layout: 'fork', heading: 'The send timed out. Does the event exist?',
    rows: [['Event found', 'Match the request ID to the calendar event. Save the receipt and stop.'], ['Outcome unknown', 'Retry only with guaranteed duplicate protection. Otherwise pause for review.']],
    takeaway: 'A timeout describes what the caller heard. The calendar may already have saved the event.'
  },
  knowledgeflow: {
    ink: 'plum', symbol: 'documents', layout: 'flow', heading: 'Which sources can support an answer?',
    rows: [['Scope', 'Select authorised policies for this product and market.'], ['Effective date', 'Use the edition in force when the order was placed.'], ['Conflict check', 'If equally valid terms disagree, ask the policy owner.']],
    takeaway: 'Rank passages by relevance only after checking which editions apply.'
  },
  'context-quality-score': {
    ink: 'teal', symbol: 'decision', layout: 'compare', heading: 'Two identical scores need different fixes',
    rows: [['3 of 4 · Coverage missing', 'Recover the last seven days or compare matching dates only.'], ['3 of 4 · Authority missing', 'Ask the data owner to confirm the source before using the totals.']],
    takeaway: 'The failed check tells the reviewer what to do next.'
  }
};
