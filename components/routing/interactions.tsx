'use client';

import { useEffect, useRef } from 'react';

export function RoutingInteractions({ kind }: { kind: 'article' | 'tool' }) {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = marker.current?.parentElement;
    if (!root) return;
    let cancelled = false;
    let remove: (() => void) | undefined;
    const page = kind === 'article' ? import('./article.js') : import('./tool.js');
    page.then(({ mount }) => {
      if (!cancelled) remove = mount(root);
    });
    return () => { cancelled = true; remove?.(); };
  }, [kind]);
  return <span ref={marker} hidden />;
}
