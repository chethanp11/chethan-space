export const videos = {
  routingEconomics: {
    poster: '/images/economics-01/economics.webp',
    id: 'PkHlRWbKfAc', duration: '2:05', topic: 'Routing economics',
    title: 'When Does Model Routing Become Economically Justified?',
    article: 'when-is-a-second-model-worth-it'
  },
  routingPlanner: {
    poster: '/images/economics-01/planner.webp',
    id: 'HVwal_nJEIg', duration: '2:09', topic: 'Routing by task complexity',
    title: 'How Does Model Routing Adapt as Tasks Get Harder?',
    article: 'when-is-a-second-model-worth-it'
  },
  routing: {
    poster: '/images/economics-01/evaluation.webp',
    id: 'fV84oBQuaVo', duration: '1:31', topic: 'Model routing',
    title: 'Is model routing worth the cost of evaluation?',
    article: 'when-is-a-second-model-worth-it'
  },
  memory: {
    id: 'u-w4-buoIdg', duration: '1:31', topic: 'Agent memory',
    title: 'Why AI agents forget',
    article: 'what-should-an-agent-remember'
  },
  review: {
    id: 'uyttfOGwnt4', duration: '2:01', topic: 'RAPID',
    title: 'An audit request from submission to approval',
    article: 'human-in-the-loop-for-enterprise-ai'
  }
} as const;

export type VideoKey = keyof typeof videos;
