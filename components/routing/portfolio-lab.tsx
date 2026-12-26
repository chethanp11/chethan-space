'use client';

import { useEffect, useRef } from 'react';

export function PortfolioLab() {
  const ref = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    let observer: ResizeObserver | undefined;
    function connect() {
      const main = frame?.contentDocument?.querySelector('main');
      if (!main || !frame) return;
      observer?.disconnect();
      observer = new ResizeObserver(() => {
        frame!.style.height = Math.ceil(main.getBoundingClientRect().height + 2) + 'px';
      });
      observer.observe(main);
    }
    frame.addEventListener('load', connect);
    connect();
    return () => { frame.removeEventListener('load', connect); observer?.disconnect(); };
  }, []);
  return <>
    <iframe ref={ref} title="Compare costs, trace a portfolio request or plan a release" src="/portfolio-routing.html" style={{width:'100%', height:820, border:0, borderRadius:16}} />
    <a href="/portfolio-routing.html" target="_blank" rel="noopener noreferrer">Open the simulator in a separate tab ↗</a>
  </>;
}
