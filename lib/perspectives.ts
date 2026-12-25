import type { VideoKey } from './videos';

// Each scenario changes one decision. Keep technical detail on the linked page.
type Scenario = [choice: string, observation: string, check: string, action: string, explanation: string];
export type Decision = {
  question: string;
  options: Scenario[];
  related: string;
  connection: string;
  companion: string;
  application: string;
  video: VideoKey;
};

export const decisions: Record<string, Decision> = {
  'paradox-of-abundant-intelligence': {
    question: "Which brief earns another minute?",
    options: [
      ["Repeat", "Same deposit decline", "Same source", "Combine the summaries", "Keep one copy of the figures and links to the underlying reports."],
      ["New evidence", "One large transfer", "Different explanation", "Check its contribution", "Reconcile the size and timing of the transfer before attributing the decline to it."],
      ["Missing data", "Branch feed absent", "Comparison incomplete", "Pause the conclusion", "A short exception can change whether the team should act on the headline at all."]
    ],
    related: '/projects/context-optimizer-tool',
    connection: "Compare shorter ways of presenting the same figures. Check whether the missing feed stays visible.",
    companion: '/lab/context-quality-score',
    application: "Use the coverage question to decide which gaps deserve time in the meeting.",
    video: 'memory'
  },
  'coordination-in-an-agentic-enterprise': {
    question: "What should happen to the queued reminder?",
    options: [
      ["Still missing", "No upload recorded", "Request still open", "Send one reminder", "Check that this request is still due and that no other sender has already handled it."],
      ["Just received", "Invoice arrived", "Review pending", "Cancel the old request", "An acknowledgement can confirm receipt without promising that the document passed review."],
      ["Unreadable copy", "Review complete", "Page is unclear", "Ask for a clearer scan", "Explain what the reviewer needs, so the customer knows why another copy is necessary."]
    ],
    related: '/projects/agent-memory-manager',
    connection: "Compare an earlier observation with a later update. The claims service owns the current document status.",
    companion: '/frameworks/appflow',
    application: "Follow the check before delivery and the receipt afterwards to locate duplicate requests.",
    video: 'review'
  },
  'independent-thinking-in-an-ai-enabled-enterprise': {
    question: "What would change the team’s conclusion?",
    options: [
      ["Five summaries", "Same underlying extract", "Similar wording", "One source of evidence", "Agreement may reflect shared input. Identify what the extract cannot explain."],
      ["Renewal records", "Outflows at maturity", "Compare with prior cycles", "Test the rate explanation", "A pattern around renewal dates warrants investigation. It cannot establish why customers left."],
      ["Payment calendar", "One large outflow", "Scheduled tax payment", "Reconcile the remainder", "Remove the verified contribution and check how much of the original decline is still unexplained."]
    ],
    related: '/projects/selective-routing-algorithm',
    connection: "Try assigning a second model to the review. Check what fresh evidence it can use before counting its answer as independent.",
    companion: '/lab/context-quality-score',
    application: "Compare the coverage of each source before adding another opinion.",
    video: 'routing'
  },
  'workflow-reimagination-using-ai': {
    question: 'Can the owner close this case?',
    options: [
      ['One check open', 'Duplicate explained', 'Merchant still unknown', 'Keep the case open', 'Update the customer on the duplicate. The owner follows up with the fraud team.'],
      ['Overdue check', 'Deadline missed', 'No fraud finding', 'Escalate the delay', 'The supervisor sees the outstanding check. The original owner remains responsible for the customer update.'],
      ['Both resolved', 'Both findings recorded', 'Customer updated', 'Close one case', 'Keep the two findings together. Count one resolved customer case in the monthly report.'],
      ['New evidence', 'Customer replies', 'Earlier finding disputed', 'Reopen for review', 'Link the reply to the original findings. Check whether a new test could catch the gap next time.']
    ],
    related: '/projects/selective-routing-algorithm',
    connection: 'Compare the cost of different models for reading an ambiguous message. Include cases that need another review.',
    companion: '/frameworks/appflow',
    application: 'Trace what the bank can confirm, who approves the update and how to avoid sending it twice.',
    video: 'routing'
  },
  'continuous-ai-transformation': {
    question: "Can the team change the reader independently?",
    options: [
      ["New layout", "Date in a different place", "Same source and meaning", "Test the new reader", "Confirm the extracted value, page reference and exception handling on both layouts."],
      ["Inferred date", "Only a cover letter date", "Different meaning", "Keep the review open", "The business owner needs to decide whether an inferred value is useful and how it should be labelled."],
      ["Rollback", "Previous reader restored", "Exceptions moved", "Reconcile changed files", "Switching software back does not undo decisions that teams have already taken."]
    ],
    related: '/projects/context-optimizer-tool',
    connection: "Check how a missing field survives a change in representation.",
    companion: '/frameworks/knowledgeflow',
    application: "Make the definition and applicable edition explicit before comparing two releases.",
    video: 'review'
  },
  'architecture-of-trust-in-agentic-ai': {
    question: "Which job should survive the reassignment?",
    options: [
      ["Personal request","Report queued","Manager lost access","Cancel delivery","Check the live assignment before releasing the file, even if the calculation has finished."],
      ["Standing mandate","Daily statement","Mandate still active","Send to verified recipients","The client service can continue. The former manager no longer gets a copy."],
      ["Saved result","Old download link","Access withdrawn","Deny the download","Results need a current entitlement check even when no new database query runs."]
    ],
    related: '/frameworks/appflow',
    connection: "Trace the handoff from the person making a request to the service releasing the result.",
    companion: '/projects/agent-memory-manager',
    application: "Compare the lifetime of a saved observation with the lifetime of a user’s permission to retrieve it.",
    video: 'review'
  },
  'ai-context-security': {
    question: "What can the assistant reuse?",
    options: [
      ["Internal review","Disputed estimate","Assigned investigator","Keep the source","Keep the workshop’s claim separate from what the insurer has verified."],
      ["Customer draft","Same claim","New audience","Rebuild the input","Exclude the internal assessment before the drafting request. Use the approved status record."],
      ["Expired access","Cached summary","Permission withdrawn","Discard for this task","A previously valid summary cannot authorise reuse. Check each source again."]
    ],
    related: '/frameworks/knowledgeflow',
    connection: "Follow the source and edition that support a claim before carrying it into a new task.",
    companion: '/projects/context-optimizer-tool',
    application: "Compare two shorter representations. Check whether the source and restrictions survive the transformation.",
    video: 'memory'
  },
  'derived-intelligence-and-data-entitlements': {
    question: "How much can this audience infer?",
    options: [
      ["First release","12 clients","Only a $48m total","Review the intended use","This total alone does not fix one client’s balance. Check other information already available to the audience."],
      ["Same population","$48m and $41m","One known difference","Hold the second release","The remaining $7m belongs to the sole new client. The combined disclosure exceeds the audience’s rights in this example."],
      ["Different dates","Two closing totals","Balances can move","No single-client conclusion","Movements among continuing clients can explain the change too. Review the release on its own facts."]
    ],
    related: '/frameworks/appflow',
    connection: "Locate the final point at which a report can be held before the audience receives it.",
    companion: '/projects/agent-memory-manager',
    application: "Explore how to scope retained context. A shared disclosure review also needs records of authorised releases across channels.",
    video: 'review'
  },
  'risk-based-ai-autonomy': {
    question: "How far can the reminder service go?",
    options: [
      ["One reminder","Verified policy","Current permission","Send within limits","The service can send the approved template if no other restriction applies."],
      ["Conflicting terms","Two reminder dates","No governing edition","Hold this group","A policy owner must resolve the conflict before delivery. Other verified groups can continue."],
      ["Large queue","40,000 notices","Pilot limit of 100","Release at most 100","Hold further batches until an independent check has passed. A pause button alone cannot enforce this limit."]
    ],
    related: '/frameworks/appflow',
    connection: "Separate preparation, approval and execution. Test what happens when the service cannot confirm delivery.",
    companion: '/projects/selective-routing-algorithm',
    application: "Compare model selection with permission to act. A more capable model still works within the same release limit.",
    video: 'routing'
  },
  'governance-by-design': {
    question: "Does the two-person rule hold at release?",
    options: [
      ["Independent review","Two staff members","Separate desks, valid roles","Permit this version","The reviewed file and destination must still match the outgoing package."],
      ["Second account","Two usernames","One employee","Reject sign-off","Compare stable employee identities and assignments. The preparer cannot supply the independent review."],
      ["Expired cover","Substitute signed","Mandate ended","Request fresh review","The policy in this example requires active authority at release, even if the earlier review was valid."]
    ],
    related: '/frameworks/appflow',
    connection: "Follow approval and delivery as separate records and check which decision each can support.",
    companion: '/projects/agent-memory-manager',
    application: "Compare short-lived memory with the durable approval evidence an independent reviewer will need.",
    video: 'review'
  },
  'when-should-ai-not-be-used': {
    question: 'What can the report say about this branch?',
    options: [
      ['Balances only', '$10m to $9.4m', '6% decline', 'Flag for review', 'SQL supplies the totals. The threshold triggers a flag. Neither identifies the cause.'],
      ['Verified withdrawal', '$600,000 decline', '$500,000 explained', '$100,000 still open', 'A template can state both amounts. A model can summarise supporting notes if the reviewer needs more detail.'],
      ['Missing close', 'Opening balance only', 'No closing balance', 'Request the missing data', 'A missing value is different from a zero balance. Neither a percentage change nor a cause is available.']
    ],
    companion: '/projects/selective-routing-algorithm',
    application: "Try routing just the commentary step and leave the balance calculation fixed.",
    video: 'routing',
    related: '/lab/context-quality-score',
    connection: 'Context Quality Score helps test whether the evidence supports the question. Try separating the evidence needed to flag a change from the evidence needed to explain it.'
  },
  'what-should-an-agent-remember': {
    question: "What can the next card request reuse?",
    options: [
      ["One request", "Collect card C42 at a branch", "Instruction belongs to C42", "Check the new request", "The card service keeps the confirmed instruction. It does not become the default for a future card."],
      ["Saved preference", "Text for card updates", "Same customer and permission still valid", "Suggest a text update", "The preference concerns the channel. The service still checks consent and the verified destination before sending."],
      ["Different customer", "Same assistant", "Owner has changed", "Retrieve neither note", "Check the input sent to the model. A polite reply alone cannot prove the earlier customer’s records stayed out."]
    ],
    companion: '/frameworks/knowledgeflow',
    application: "Use the effective date to check whether a saved rule still applies this month.",
    video: 'memory',
    related: '/projects/agent-memory-manager',
    connection: "Agent Memory Manager keeps a pickup note inside one task and copies a separately approved notification preference. In the walkthrough I close Monday’s session, open another for the same customer and repeat the test for a different customer."
  },
  'context-engineering-for-enterprise-ai': {
    question: "How many of the 12 ACH items are outside the hold queue?",
    options: [
      ["Unknown", "12 received", "Hold count missing", "Ask for the hold count", "The received count alone cannot tell us how many items are outside the hold queue."],
      ["Zero held", "12 received", "12 − 0", "12 outside the queue", "Zero is an observed value. These payments may still have other processing steps."],
      ["Ten held", "12 received", "12 − 10", "2 outside the queue", "A count of items outside one queue says nothing about whether funds settled."]
    ],
    companion: '/lab/context-quality-score',
    application: "Test whether a shorter prompt still contains the dates, scope and exceptions behind the answer.",
    video: 'memory',
    related: '/projects/context-optimizer-tool',
    connection: "Context Optimizer compares two representations of this payment extract. The same data took 29 tokens in compact JSON and 23 in TOON with o200k_base. In the walkthrough you can inspect six inputs, change the minimum saving and check the answer for each."
  },
  'when-is-a-second-model-worth-it': {
    question: "Which card question can take the cheaper route?",
    options: [
      ["Definition", "What is a statement date?", "Approved glossary", "Use a lookup", "A maintained definition may answer this without a model call."],
      ["Public guidance", "How do I read a statement?", "Approved product guide", "Test the cheaper route", "Only draft general guidance when the source and evaluation support that use."],
      ["Personal dispute", "Why was I charged twice?", "Account-specific evidence", "Use the dispute workflow", "Changing models cannot establish whether a charge is a duplicate. The case needs the right records and authority."]
    ],
    companion: '/lab/context-quality-score',
    application: "Check whether the evidence is complete before choosing a model for the explanation.",
    video: 'routing',
    related: '/projects/selective-routing-algorithm',
    connection: "The Selective Routing Algorithm lets me give one step a second model while keeping three steps fixed. That gives five task–model pairs to check instead of sixteen. The walkthrough lets you change volume and testing costs."
  },
  'does-human-review-catch-mistakes': {
    question: "Should this insurance claim letter go out?",
    options: [
      ["First draft", "Repair estimate v1", "New estimate arrived", "Hold the draft", "The repair amount has changed since the draft was prepared."],
      ["Revised letter", "Updated amount", "Old vehicle registration", "Return for correction", "Compare the vehicle identifier with the claim record before approving the letter."],
      ["Checked version", "Both fields match", "Reviewer sees supporting files", "Request approval", "This checks the accuracy of a communication. The claim decision is a separate process."]
    ],
    companion: '/projects/selective-routing-algorithm',
    application: "Change the cost of evaluation and see when a cheaper draft stops paying for the extra checks.",
    video: 'review',
    related: '/frameworks/appflow',
    connection: "AppFlow separates a request, its evidence, approval and a receipt. Here I’d attach approval to the exact letter and record the version accepted by the delivery service. The framework lets you test the same handoff with a corporate banking notice."
  },
  'explaining-an-alert': {
    question: "What would the fraud reviewer have seen?",
    options: [
      ["First review", "Cardholder response pending", "Only a model flag", "Ask for evidence", "A model flag is a reason to investigate. It cannot establish fraud."],
      ["Later review", "Customer recognises the payment", "New information arrives", "Update the case", "The earlier reviewer did not have that response. Preserve when it arrived and who verified it."]
    ],
    companion: '/lab/context-quality-score',
    application: "Check whether each piece of evidence was available at the time of the decision.",
    video: 'memory',
    related: '/projects/agent-memory-manager',
    connection: "Agent Memory Manager lets an investigator recover a retained observation by record ID and version. For a later formal review, I’d also keep an authorised case record outside the temporary session. A checkpoint disappears when the session closes."
  },
  'from-dashboards-to-decision-systems': {
    question: "Did moving analysts reduce the longest wait?",
    options: [
      ["Before", "Card reviews · 40 min", "Transfer reviews · 10 min", "Longest wait · 40 min", "The team wants to reduce the longest wait across both fraud queues."],
      ["After", "Card reviews · 20 min", "Transfer reviews · 45 min", "Longest wait · 45 min", "The card queue improved. Check arrivals and staffing in both queues before attributing the change to the move."]
    ],
    companion: '/projects/context-optimizer-tool',
    application: "Compare two ways to send queue counts to an assistant. Check that an unknown count stays distinct from zero.",
    video: 'routing',
    related: '/lab/context-quality-score',
    connection: "Context Quality Score asks whether the evidence covers the decision. If we measure only the card queue, we miss the cost to customers waiting in the transfer queue. I’d check both feeds for the same time window."
  },
  'governance-first-ai': {
    question: "Which corporate banking message can the assistant send?",
    options: [
      ["Receipt", "File received", "Matching intake receipt", "Confirm receipt only", "Receipt proves the file arrived. Individual payments can still fail validation."],
      ["Payment status", "Client asks about settlement", "Only an intake receipt", "Request status evidence", "The assistant needs the status of the individual instruction."],
      ["Trade documents", "Documents uploaded", "Examination pending", "Acknowledge upload", "A document list cannot establish that the documents meet the terms of a letter of credit."]
    ],
    companion: '/projects/selective-routing-algorithm',
    application: "Compare the cost of testing a shared model choice with testing a separate route for one task.",
    video: 'routing',
    related: '/frameworks/appflow',
    connection: "In AppFlow I ask teams to name the action they authorise and the evidence they need. Treasury services and trade finance can share receipt checks. Each still owns the test for the statement it makes to a client."
  },
  'how-long-does-review-take': {
    question: "Which clock are you watching?",
    options: [
      ["Staff effort", "Reviewer · 8 min", "Product specialist · 5 min", "13 staff minutes", "The ten-minute manual draft is only part of the baseline. Measure the manual checks too."],
      ["Customer wait", "Request arrives", "Checks and handoffs", "40 minutes elapsed", "The 13 staff minutes fall within this wait. Adding them to 40 would double count time."]
    ],
    companion: '/projects/selective-routing-algorithm',
    application: "Use the cost comparison to include recurring evaluation work in the savings estimate.",
    video: 'review',
    related: '/frameworks/knowledgeflow',
    connection: "KnowledgeFlow brings the correct deposit terms beside the customer’s request. I’d repeat the timing exercise with the right edition already visible, both with and without AI. That separates time saved finding the terms from time saved writing the reply."
  },
  'human-in-the-loop-for-enterprise-ai': {
    question: "Does the original approval still apply?",
    options: [
      ["Same package", "Response v3", "Recipients and files match", "Release once", "Keep a receipt with the approved package."],
      ["File replaced", "Response v3", "An attachment has an extra page", "Reopen review", "The covering note is unchanged. The reviewer still needs to check the extra page."],
      ["Timeout", "Release attempted", "No receipt yet", "Check delivery status", "The package may have arrived. A second send could create a duplicate."]
    ],
    companion: '/projects/agent-memory-manager',
    application: "Inspect how earlier versions are retained. An approval still needs its own durable record.",
    video: 'review',
    related: '/frameworks/appflow',
    connection: "AppFlow gives approval and delivery their own checkpoints. Switch the notice response to a timeout. The same question applies when an auditor may already have the evidence package."
  },
  'knowledge-systems-for-ai-workflows': {
    question: "Which renewal reminder applies?",
    options: [
      ["2025 edition", "Policy issued in 2025", "30-day lead time", "Reminder already due", "With 21 days left, the fictional 30-day reminder date passed nine days ago."],
      ["2026 edition", "Policy issued in 2026", "14-day lead time", "Due in seven days", "The 14-day reminder date is still ahead."],
      ["Conflict", "Same issue year", "14 or 30 days", "Ask the owner", "Search ranking cannot settle a conflict between equally authoritative terms."]
    ],
    companion: '/projects/agent-memory-manager',
    application: "Replay a correction and check that a saved answer cannot override the current policy edition.",
    video: 'memory',
    related: '/frameworks/knowledgeflow',
    connection: "KnowledgeFlow checks the product, market and effective date before choosing a clause. In the guide you can remove an edition or introduce a conflict and see when the assistant should ask the policy owner."
  },
  'teaching-teams-to-question-ai': {
    question: "Can the lender confirm that a home loan is approved?",
    options: [
      ["Documents received", "All files uploaded", "No decision recorded", "Acknowledge receipt", "A complete checklist establishes that files arrived."],
      ["Conditional offer", "Conditions outstanding", "Review the signed terms", "State the conditions", "The draft needs to keep every condition visible. It cannot claim that funds have been released."],
      ["Funds released", "Payment receipt available", "Verify the loan reference", "Confirm the recorded event", "Use the authorised record and timestamp for this loan. Do not infer that the recipient has been credited."]
    ],
    companion: '/projects/agent-memory-manager',
    application: "Show a new reviewer how to recover the earlier observation and compare it with the latest record.",
    video: 'review',
    related: '/lab/context-quality-score',
    connection: "I’d borrow the authority and freshness checks from Context Quality Score. Which system records the decision? Has it changed since the draft was prepared? Those two questions help a new colleague challenge an unsupported claim."
  },
  'testing-an-agent-with-missing-data': {
    question: "What if the extract ends on the right date?",
    options: [
      ["Complete", "1–30 April", "30 distinct dates", "300 claims", "At ten new claims a day the monthly count is supported."],
      ["Middle missing", "1–30 April", "15 April absent", "290 observed claims", "The first and last dates look right. Check the entire date range."],
      ["Duplicate row", "30 rows", "One date appears twice", "Inspect the 29 dates", "A repeated date can conceal a missing day. Verify the expected grain before comparing totals."]
    ],
    companion: '/projects/agent-memory-manager',
    application: "Inspect what the agent kept from its first pass before asking it to investigate the same data again.",
    video: 'memory',
    related: '/lab/context-quality-score',
    connection: "Context Quality Score separates coverage from freshness. A claims file can arrive this morning and still omit a week. Switch off coverage and then authority to see why two equal scores need different responses."
  },
  'when-is-a-fix-verified': {
    question: "How much of the risk review is complete?",
    options: [
      ["Initial scope", "95 files examined", "100 facilities known", "95% examined", "The first list missed a second portfolio."],
      ["Full scope", "95 files examined", "120 facilities known", "79.2% examined", "The denominator changed. The team’s work is unchanged."],
      ["Verified", "80 files verified", "120 facilities known", "66.7% verified", "Forty still need work or verification. That includes 25 files nobody has examined."]
    ],
    companion: '/projects/context-optimizer-tool',
    application: "Inspect how the claims example preserves an unfinished review when the input format changes.",
    video: 'review',
    related: '/lab/context-quality-score',
    connection: "I use the coverage check in Context Quality Score to ask which portfolios are included. The authority check asks who can verify an exception. Both matter before calling the review complete."
  },
  'when-two-dashboards-disagree': {
    question: "Which week gets a Friday card purchase?",
    options: [
      ["Authorisation", "Friday approval", "Use the authorisation time", "Week one", "This answers a question about approvals at the point of sale."],
      ["Posting", "Monday posting", "Use the posting time", "Week two", "This answers a question about posted account activity."],
      ["Reversal", "Approval reversed", "No posting in the example", "No posted purchase", "The approval event still occurred. A net measure needs an explicit reversal rule."]
    ],
    companion: '/projects/context-optimizer-tool',
    application: "Use the card examples to check that product codes and missing values survive a change of format.",
    video: 'memory',
    related: '/frameworks/knowledgeflow',
    connection: "KnowledgeFlow also works for definitions. I’d store each measure with its owner, effective date and a test transaction. An assistant can then ask which event matters when the word “spend” is ambiguous."
  },
};
