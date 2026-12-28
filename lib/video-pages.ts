import { videos } from './videos.ts';

export const videoPages = [
  {
    slug: 'routing-complexity',
    topic: 'routingPlanner',
    description: 'A routine portfolio summary turns into a deeper investigation. When should the agent switch models, and when should it stop and ask for missing data?',
    alt: 'Does complexity change model routing? Two paths lead to a single block and a stack of blocks.'
  },
  {
    slug: 'routing-evaluation',
    topic: 'routing',
    description: 'How many model assignments do you need to test when one prompt changes? Count them in a worked example.',
    alt: 'Is model routing worth it? A tangle of paths illustrates the work of testing model combinations.'
  },
  {
    slug: 'routing-economics',
    topic: 'routingEconomics',
    description: 'Compare the savings on model calls with the cost of testing three releases. See what happens when consistency drops.',
    alt: 'Does AI routing save money? Three stacks of coins illustrate the cost comparison.'
  }
] as const;

export function videoPage(slug: string) {
  const page = videoPages.find(item => item.slug === slug);
  if (!page) return;
  const video = videos[page.topic];
  return {
    ...page, video,
    path: '/videos/' + slug,
    image: { url: video.poster.replace('.webp', '-card.jpg'), width: 1200, height: 630, type: 'image/jpeg', alt: page.alt }
  };
}
