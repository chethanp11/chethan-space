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
    intro: 'What can an AI assistant do, who can authorise it, and how would we spot a failure after release?'
  },
  {
    id: 'ai-transformation', name: 'AI Transformation', icon: 'systems',
    summary: 'Use cases, workflow automation and people',
    intro: 'Which tasks should we automate? Start with a decision people make today and ask how their work would change.'
  }
] as const;

export function topicArticles(items: ContentMeta[], name: string) {
  const group = items.filter(item => item.category === name);
  if (name === 'AI Economics') group.sort((a, b) => (a.economicsPart ?? 0) - (b.economicsPart ?? 0));
  return group;
}
