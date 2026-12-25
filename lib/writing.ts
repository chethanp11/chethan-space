import type { ContentMeta } from './content';

export const writingTopics = [
  {
    id: 'ai-economics', name: 'AI Economics', icon: 'analytics',
    summary: 'Model costs, quality and the value of time saved',
    intro: 'What does it cost to get a report you can use? Follow eight decisions, from choosing a model to retiring an old dashboard.'
  },
  {
    id: 'ai-security', name: 'AI Security', icon: 'governance',
    summary: 'Evaluations, guardrails, governance and monitoring',
    intro: 'Eight design decisions for banking and insurance, from testing an answer to proving who authorised its release.'
  },
  {
    id: 'ai-transformation', name: 'AI Transformation', icon: 'systems',
    summary: 'Bottlenecks, expertise and how teams adapt',
    intro: 'Eight perspectives on what changes when AI takes on more of the work. Follow the queues, the decisions and the people learning to make them.'
  }
] as const;

export function topicArticles(items: ContentMeta[], name: string) {
  const group = items.filter(item => item.category === name);
  if (group.some(item => item.seriesPart)) {
    group.sort((a, b) => (a.seriesPart ?? Number.MAX_SAFE_INTEGER) - (b.seriesPart ?? Number.MAX_SAFE_INTEGER));
  }
  return group;
}
