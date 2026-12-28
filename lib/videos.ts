export const videos = {
  routingEconomics: {
    poster: '/images/economics-01/economics.webp',
    id: 'pPp-ubfTNmI', duration: '3:07', topic: 'Routing economics',
    title: 'When Does Model Routing Become Economically Justified?',
    article: 'when-is-a-second-model-worth-it'
  },
  routingPlanner: {
    poster: '/images/economics-01/planner.webp',
    id: 'QmAGK52ahIE', duration: '3:07', topic: 'Routing by task complexity',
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

// These companions belong to the framework, outside the homepage article catalogue.
export const frameworkVideos = {
  optimization: {
    id: 'GORks4lszJc', duration: '3:00',
    title: 'How Do You Decide Which Routing Plan Is Best?',
    poster: '/images/economics-01/best-plan.webp',
    chapters: [['01:43', 'Eliminate two plans'], ['02:34', 'Change the workload']],
  },
  decision: {
    id: 'MbH34zoLi98', duration: '3:00',
    title: 'Is the Best Routing Plan Worth Implementing?',
    poster: '/images/economics-01/investment.webp',
    chapters: [['00:21', 'Compare the savings'], ['01:38', 'Check payback'], ['02:00', 'Retire early']],
  },
} as const;
