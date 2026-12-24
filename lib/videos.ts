export const videos = {
  routing: {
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
