import { recordings, type RecordingKey } from './videos.ts';

export const videoPages = [
  {
    slug: 'routing-complexity', topic: 'routingPlanner',
    description: 'A routine portfolio summary turns into a deeper investigation. When should the agent switch models, and when should it stop and ask for missing data?',
    alt: 'Does complexity change model routing?'
  },
  {
    slug: 'routing-evaluation', topic: 'routing',
    description: 'How many model assignments do you need to test when one prompt changes? Count them in a worked example.',
    alt: 'Is model routing worth it?'
  },
  {
    slug: 'routing-economics', topic: 'routingEconomics',
    description: 'Compare the savings on model calls with the cost of testing three releases. See what happens when consistency drops.',
    alt: 'Does AI routing save money?'
  },
  {
    slug: 'best-routing-plan', topic: 'optimization',
    description: 'Eliminate plans that miss a quality requirement. Then see how a different mix of requests changes which plan wins.',
    alt: 'How do you decide which routing plan is best?'
  },
  {
    slug: 'routing-investment', topic: 'decision',
    description: 'Compare the savings with the effort to introduce and maintain the plan. What happens if the application retires early?',
    alt: 'Is the best routing plan worth implementing?'
  },
  {
    slug: 'routing-optimizer', topic: 'optimizer',
    description: 'Install Routing Optimizer, import recorded runs into Studio and compare model assignments by quality and cost per accepted answer.',
    alt: 'Getting Started with Routing Optimizer'
  },
  {
    slug: 'routing-decider', topic: 'decider',
    description: 'Import an assessment into Routing Decider Studio, supply a missing rate and compare two implementation estimates before exporting the report.',
    alt: 'Getting Started with Routing Decider'
  },
  {
    slug: 'agent-memory', topic: 'memory',
    description: 'See how an agent decides which results to carry into the next prompt and which details to retrieve when needed.',
    alt: 'Why AI agents forget'
  },
  {
    slug: 'rapid-audit-rfi', topic: 'review',
    description: 'Follow an audit request for information through RAPID, from the initial question to evidence review and approval.',
    alt: 'RAPID · Audit RFI in 2 min'
  }
] as const satisfies ReadonlyArray<{ slug: string; topic: RecordingKey; description: string; alt: string }>;

export function videoPage(slug: string) {
  const page = videoPages.find(item => item.slug === slug);
  if (!page) return;
  const video = recordings[page.topic];
  return {
    ...page, video,
    path: '/videos/' + slug,
    image: { url: video.poster.replace('.webp', '-card.jpg'), width: 1200, height: 630, type: 'image/jpeg', alt: page.alt }
  };
}
