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
      // A shared link can land inside one or more collapsed examples.
      const target = document.getElementById(hash.slice(1));
      if (target && page !== 2) {
        let node: HTMLElement | null = target;
        let opened = false;
        while (node) {
          if (node instanceof HTMLDetailsElement && !node.open) {
            node.open = true;
            opened = true;
          }
          node = node.parentElement;
        }
        if (opened) target.scrollIntoView();
      }
      if (page === 0) {
        const aliases: Record<string, string> = {
          '#resources': '#engineering', '#arch': '#architecture', '#architectureView': '#architecture',
          '#who': '#workflows', '#whoView': '#workflows', '#change': '#evaluation', '#impact': '#evaluation',
          '#trace': '#replay', '#case': '#replay', '#sensitivity': '#calculator', '#senseNote': '#calculator',
        };
        if (Object.hasOwn(aliases, hash)) location.replace(aliases[hash]);
      }
      if (page === 1) {
        const destinations: Record<string,string> = {
          '#coding':'#combinations', '#practice':'#quality', '#quick':'#heroView', '#floor':'#quality',
          '#runView':'#runtime', '#trial':'#path-comparison', '#evalView':'#evaluation', '#decisionJson':'#assessmentResult',
          '#retirement':'#retire', '#matrix':'#combinations', '#release':'#payback', '#nodes':'#architecture',
          '#presets':'#design', '#volume':'#design', '#months':'#design', '#routine':'#quality'
        };
        if (Object.hasOwn(destinations,hash)) location.replace(destinations[hash]);
      }
      if (page === 2 && hash === '#compare')
        location.replace('/frameworks/routing-decision-engine' + search + '#path-comparison');
    }
    follow();
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, [page]);
  return null;
}
