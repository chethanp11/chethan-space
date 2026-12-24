import Link from 'next/link';

export function HomeBack({ href = '/', label = 'Back to Home' }: { href?: string; label?: string }) {
  return (
    <div className="mx-auto max-w-content px-5 pt-8">
      <Link
        href={href}
        className="inline-flex items-center gap-2 rounded-full border border-brand-copper/25 bg-white/70 px-4 py-2 text-sm font-semibold text-brand-navy shadow-sm shadow-ink-900/5 transition hover:border-brand-blue/40 hover:bg-brand-sky"
      >
        <span aria-hidden="true">←</span>
        {label}
      </Link>
    </div>
  );
}

export function ReadingEnd({ section }: { section: 'projects' | 'frameworks' | 'writing' }) {
  return (
    <nav aria-label="After reading" className="mt-10 flex max-w-prose flex-wrap justify-between gap-2 border-t border-ink-200 pt-5">
      <Link className="more" href="/">← Back to home</Link>
      <Link className="more" href={section === "writing" ? "/insights" : `/#${section}`}>{section === "projects" ? "More tools" : section === "writing" ? "All writing" : "More frameworks"} →</Link>
    </nav>
  );
}
