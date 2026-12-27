'use client';

import { useEffect } from 'react';

export function LegacySection({ page }: { page: number }) {
  useEffect(() => {
    function follow() {
      const { hash, search } = window.location;
      if (page === 1 && ['#video-economics', '#video-evaluation', '#video-planner'].includes(hash))
        location.replace('/insights/when-is-a-second-model-worth-it' + search + hash);
      if (page === 1 && ['#implementation', '#python'].includes(hash))
        location.replace('/projects/model-routing-toolkit' + search + '#routing-decider');
      if (page === 1 && hash === '#path-comparison') {
        document.querySelector('details#analysis-variation')?.setAttribute('open', '');
        document.getElementById('path-comparison')?.scrollIntoView();
      }
      if (page === 1 && hash === '#coding') location.replace('#combinations');
      if (page === 2 && hash === '#compare')
        location.replace('/frameworks/routing-decision-engine' + search + '#path-comparison');
    }
    follow();
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, [page]);
  return null;
}
