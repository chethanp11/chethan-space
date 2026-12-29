'use client';

import { useRef, useState } from 'react';
import { siteConfig } from '@/lib/site';

export function VideoShare({ path, title }: { path: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const link = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState(false);
  const url = new URL(path, siteConfig.url).href;
  const encoded = encodeURIComponent(url);

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
      }
    }
    dialog.current?.showModal();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      if (!dialog.current?.open) dialog.current?.showModal();
      link.current?.select();
    }
  }

  const copyButton = (
    <button type="button" className="video-action" onClick={copy} aria-label={'Copy link to ' + title}>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>
      </svg>
      <span aria-live="polite">{copied ? 'Copied!' : 'Copy link'}</span>
    </button>
  );

  return (
    <div className="video-share">
      <button type="button" className="video-action" onClick={share} aria-label={'Share ' + title}>
        <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.8" aria-hidden="true">
          <circle cx="5" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/>
          <path d="m8 10.5 7-4m-7 7 7 4"/>
        </svg>
        Share
      </button>
      {copyButton}
      <dialog ref={dialog} className="video-dialog" aria-label={'Share ' + title}>
        <div className="flex items-center justify-between">
          <strong>Share video</strong>
          <button type="button" className="video-action" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <p>{title}</p>
        <input aria-label="Video link" ref={link} readOnly value={url} onFocus={e => e.target.select()} />
        <div className="flex flex-wrap items-center gap-x-5">
          {copyButton}
          <a className="more" target="_blank" rel="noopener noreferrer" href={'https://www.linkedin.com/sharing/share-offsite/?url=' + encoded}>LinkedIn</a>
          <a className="more" target="_blank" rel="noopener noreferrer" href={'https://twitter.com/intent/tweet?url=' + encoded}>X</a>
          <a className="more" href={'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encoded}>Email</a>
        </div>
      </dialog>
    </div>
  );
}
