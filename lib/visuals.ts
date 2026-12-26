// The diagrams use only the public examples in their respective articles.
type Step = [label: string, detail: string];
export type Visual = {
  coverSrc?: string;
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
  'paradox-of-abundant-intelligence': {
    ink: 'teal', symbol: 'clock', layout: 'flow', heading: "Spend the twenty minutes on a decision",
    rows: [
      ["12 minutes", "Read six two-minute briefs before anyone asks a question."],
      ["8 minutes", "Compare the evidence, hear exceptions and decide who follows up."],
      ["Alternative", "Read the shared facts once. Give the missing feed its own place on the agenda."]
    ],
    takeaway: "A shorter pack earns its place if it keeps the exceptions that change decisions."
  },
  'coordination-in-an-agentic-enterprise': {
    ink: 'blue', symbol: 'message', layout: 'flow', heading: "One invoice, two conflicting messages",
    rows: [
      ["9:55", "The reminder service queues a request for a missing invoice."],
      ["10:01", "The claims service records the upload and acknowledges it a minute later."],
      ["10:03", "The sender acts on the earlier snapshot and asks for the invoice again."]
    ],
    takeaway: "A final status check can retire an outdated request before it reaches the customer."
  },
  'independent-thinking-in-an-ai-enabled-enterprise': {
    ink: 'plum', symbol: 'people', layout: 'compare', heading: "What counts as another opinion?",
    rows: [
      ["Same source", "Five versions of the same summary all point to interest rates."],
      ["Separate checks", "Compare renewal activity, large scheduled transfers and feed completeness."]
    ],
    takeaway: "A second opinion is useful when it can uncover evidence the first one missed."
  },
  'workflow-reimagination-using-ai': {
    ink: 'blue', symbol: 'decision', layout: 'flow', heading: 'One case, two checks, one owner',
    rows: [
      ['Intake', 'The customer confirms the concerns AI identified. One owner takes the case.'],
      ['Parallel checks', 'Disputes checks the duplicate. Fraud reviews the unfamiliar transaction.'],
      ['Resolution', 'Escalate missing findings. The owner confirms both outcomes and updates the customer.']
    ],
    takeaway: 'If the customer reopens the case, use the original record to find the missed step.'
  },
  'continuous-ai-transformation': {
    ink: 'rust', symbol: 'documents', layout: 'flow', heading: "What does a filled date mean?",
    rows: [
      ["Existing reader", "A blank statement date sends the file for review."],
      ["New reader", "The reader substitutes a date found on the cover letter."],
      ["Downstream effect", "The review queue shrinks, but the statement date is still missing."]
    ],
    takeaway: "Check how exceptions move through the process before accepting a higher completion rate."
  },
  'architecture-of-trust-in-agentic-ai': {
    ink: 'blue', symbol: 'people', layout: 'compare', heading: 'Two sources of authority',
    rows: [
      ["Personal report","Recheck the relationship manager’s current client assignment."],
      ["Scheduled statement","Check the service mandate, authorised audience and expiry."]
    ],
    takeaway: 'Reassigning a client ends personal access. A separately authorised service may continue.'
  },
  'ai-context-security': {
    ink: 'teal', symbol: 'context', layout: 'flow', heading: 'What travels with a claim?',
    rows: [
      ["Source","The workshop reports that it obtained approval."],
      ["Evidence","The insurer has no independent confirmation on file."],
      ["Audience","Build the customer draft from material cleared for release."]
    ],
    takeaway: 'Keep the attribution when shortening a claim. Recheck the purpose before reusing it.'
  },
  'derived-intelligence-and-data-entitlements': {
    ink: 'plum', symbol: 'columns', layout: 'compare', heading: 'One closing date, two overlapping groups',
    rows: [
      ["12 clients · $48m","All corporate clients in the region."],
      ["11 clients · $41m","The same population excluding the sole new client."]
    ],
    takeaway: 'The $7m difference identifies one balance for a reader who knows which client joined.'
  },
  'risk-based-ai-autonomy': {
    ink: 'rust', symbol: 'decision', layout: 'flow', heading: 'Three different permissions',
    rows: [
      ["Prepare","Build a queue of 40,000 reminders for review."],
      ["Check","Verify dates, permissions and exclusions by policy edition."],
      ["Release","Send one authorised batch and hold the next until the check passes."]
    ],
    takeaway: 'A limit works only if the sender enforces it before another batch can leave.'
  },
  'governance-by-design': {
    ink: 'blue', symbol: 'documents', layout: 'flow', heading: 'Trace a delivered report back to its rule',
    rows: [
      ["Receipt","Which version reached which audience?"],
      ["Approval","Which two people signed off, and were they independent?"],
      ["Policy","Which rule and delegation were valid at release?"]
    ],
    takeaway: 'A reviewer should be able to follow these references without searching through customer conversations.'
  },
  'when-should-ai-not-be-used': {
    ink: 'rust', symbol: 'documents', layout: 'flow', heading: 'Three jobs in a deposit report',
    rows: [
      ['SQL', 'Reconcile opening and closing balances for the same branch and currency.'],
      ['Business rule', 'Flag a decline above 5% when the opening balance is positive.'],
      ['Commentary', 'Use a template for standard movements. Summarise supporting notes only where useful.']
    ],
    takeaway: 'A threshold tells us which branch to review. Explaining the movement takes evidence.'
  },
  'does-human-review-catch-mistakes': {
    ink: 'teal', symbol: 'review', layout: 'fork', heading: "What happened to ten flawed letters?",
    rows: [["Six caught", "Reviewers held six before release."], ["Four missed", "Four would have gone out with an error."]],
    takeaway: "All 100 letters received a decision. Review caught 60% of the planted errors."
  },
  'when-is-a-second-model-worth-it': {
    coverSrc: '/images/economics-01/routes.webp',
    ink: 'blue', symbol: 'routing', layout: 'bars', heading: 'Operating cost at 100,000 requests a month',
    rows: [['One medium model', 'Below the assumed consistency target.'], ['Fixed specialists', 'One capable planner and one medium drafter.'], ['Selective routing', 'Only the drafter can switch models.']],
    currency: 'USD', values: [6342, 8542, 8142],
    takeaway: 'Monthly costs before setup. Routing saves $400 a month over fixed specialists. The initial build costs $4,800.'
  },
  'testing-an-agent-with-missing-data': {
    ink: 'blue', symbol: 'calendar', layout: 'calendar', heading: "The missing week",
    rows: [["March", "31 days · 310 claims"], ["April", "23 days · 230 claims"]], values: [31, 23],
    takeaway: "The final seven days of April are missing. On the first 23 days of both months, each count is 230."
  },
  'teaching-teams-to-question-ai': {
    ink: 'teal', symbol: 'people', layout: 'flow', heading: "Teach a colleague to check the claim",
    rows: [["Draft", "Underline the sentence promising approval."], ["Evidence", "Open the decision record for that loan."], ["Replay", "Change the status and check the new wording."]],
    takeaway: "A useful test catches the same unsupported promise on the next case."
  },
  'knowledge-systems-for-ai-workflows': {
    ink: 'plum', symbol: 'documents', layout: 'compare', heading: "Same renewal date, different reminder schedules",
    rows: [["2025 edition", "Send the reminder 30 days before renewal."], ["2026 edition", "Send it 14 days before renewal."]],
    takeaway: "These illustrative service rules use the issue date. The upload date has no bearing on the applicable edition."
  },
  'human-in-the-loop-for-enterprise-ai': {
    ink: 'blue', symbol: 'review', layout: 'fork', heading: 'Does the approved audience still match?',
    rows: [['Yes · Same two people', 'The existing approval covers the audience. Check the rest of the message.'], ['No · A list was added', 'Pause sending. Show the changed recipients and ask for fresh approval.']],
    takeaway: 'Approval belongs to the version the reviewer saw.'
  },
  'from-dashboards-to-decision-systems': {
    ink: 'rust', symbol: 'columns', layout: 'flow', heading: "One staffing decision, two queues",
    rows: [["Check", "Are both fraud queues current?"], ["Act", "The lead assigns two trained reviewers for the afternoon."], ["Review", "Compare the oldest wait in both queues."]],
    takeaway: "A shorter wait in one queue can hide a longer wait in the other."
  },
  'how-long-does-review-take': {
    ink: 'blue', symbol: 'clock', layout: 'flow', heading: "Timing a term deposit enquiry",
    rows: [["Request", "Start the clock when the customer asks about renewal."], ["Checks", "Find the relevant terms and confirm the recorded instruction."], ["Ready", "Stop when the checked reply is ready to send."]],
    takeaway: "Compare elapsed time and staff effort separately."
  },
  'governance-first-ai': {
    ink: 'teal', symbol: 'message', layout: 'fork', heading: "What does the service authorise?",
    rows: [["Draft", "Prepare a message and cite the evidence for review."], ["Send", "Verify the exact recipient, authorised content and delivery request."]],
    takeaway: "Receiving a file gives the bank evidence of receipt. Settlement needs its own confirmation."
  },
  'what-should-an-agent-remember': {
    ink: 'teal', symbol: 'memory', layout: 'flow', heading: "Which system should remember what?",
    rows: [["Chat", "Keep the temporary arrival estimate in this session."], ["Card service", "Record the confirmed pickup for card C42."], ["Preference", "Save only the notification choice the customer approved."]],
    takeaway: "Closing the chat clears working notes. The accepted service request still stands."
  },
  'context-engineering-for-enterprise-ai': {
    ink: 'plum', symbol: 'columns', layout: 'compare', heading: "What can we say about these payments?",
    rows: [["Wire · 9 outside hold", "15 received and 6 held."], ["ACH · unknown", "12 received. The hold count is missing."]],
    takeaway: "Neither row confirms settlement. That needs separate payment status evidence."
  },
  'when-is-a-fix-verified': {
    ink: 'teal', symbol: 'columns', layout: 'stack', heading: "Where the 120 facility files stand",
    rows: [["Verified", "Passed review"], ["Pending", "Awaiting review"], ["Rework", "Needs another check"], ["Unexamined", "Still in the queue"]], values: [80, 10, 5, 25],
    takeaway: "95 files have been examined. Only 80 have passed verification."
  },
  'when-two-dashboards-disagree': {
    ink: 'blue', symbol: 'decision', layout: 'compare', heading: "Two dates for one card purchase",
    rows: [["Friday · Authorised", "Count the approval in the first week."], ["Monday · Posted", "Count the posted purchase in the next week."]],
    takeaway: "Choose a measure that names its event and date."
  },
  'explaining-an-alert': {
    ink: 'plum', symbol: 'review', layout: 'flow', heading: "Reconstruct the alert in order",
    rows: [["Alert", "Capture the signal and its timestamp."], ["Review", "Separate known facts from open questions."], ["Update", "Add the later response with its own timestamp."]],
    takeaway: "New evidence can change the interpretation without changing what was available earlier."
  },
  routepathopt: {
    ink: 'teal', symbol: 'routing', layout: 'bars', currency: 'USD',
    heading: 'Three monthly bills at 10,000 requests',
    rows: [['One model', 'Capable at all three stages.'], ['Fixed specialists', 'Small drafts every answer.'], ['Selective', 'Small also analyses routine cases. Includes $80 of upkeep.']],
    values: [1200, 900, 740],
    takeaway: 'The switch saves $160 against the best fixed assignment. Comparing only with the most expensive option would overstate its value.'
  },
  'agent-memory-manager': {
    ink: 'blue', symbol: 'memory', layout: 'fork', heading: 'Should this observation survive the task?',
    rows: [['Session only', 'The card is due at 9 am. Clear the temporary estimate at close.'], ['Approved for reuse', 'Copy an approved preference for card updates.']],
    takeaway: 'Keep the original source and version so an earlier answer remains explainable.'
  },
  'routing-assessment-framework': {
    coverSrc: '/images/economics-01/selector.jpg',
    ink: 'teal', symbol: 'routing', layout: 'bars', heading: 'If I change only the coding prompt',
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
    ink: 'blue', symbol: 'message', layout: 'fork', heading: 'The send timed out. Did the notice arrive?',
    rows: [['Receipt found', 'Match the request ID to the delivery receipt. Save the receipt and stop.'], ['Outcome unknown', 'Retry only with guaranteed duplicate protection. Otherwise pause for review.']],
    takeaway: 'A timeout describes what the caller heard. The service may already have accepted the notice.'
  },
  knowledgeflow: {
    ink: 'plum', symbol: 'documents', layout: 'flow', heading: 'Which sources can support an answer?',
    rows: [['Scope', 'Select authorised policies for this product and market.'], ['Effective date', 'Use the edition in force when the insurance policy was issued.'], ['Conflict check', 'If equally valid terms disagree, ask the policy owner.']],
    takeaway: 'Rank passages by relevance only after checking which editions apply.'
  },
  'context-quality-score': {
    ink: 'teal', symbol: 'decision', layout: 'compare', heading: 'Two identical scores need different fixes',
    rows: [['3 of 4 · Coverage missing', 'Recover the last seven days or compare matching dates only.'], ['3 of 4 · Authority missing', 'Ask the data owner to confirm the source before using the totals.']],
    takeaway: 'The failed check tells the reviewer what to do next.'
  }
};
