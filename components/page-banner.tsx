import type { ReactNode } from 'react';

type PageBannerProps = {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: 'about' | 'journey' | 'projects' | 'writing' | 'frameworks' | 'lab' | 'beyond' | 'contact';
  children?: ReactNode;
  embedded?: boolean;
};

export function PageBanner({ eyebrow, title, description, children, embedded }: PageBannerProps) {
  return (
    <section className={embedded ? 'min-w-0' : 'wrap pt-9'}>
      <div className="banner">
        <p className="kicker">{eyebrow}</p>
        <h1>{title}</h1>
        {description && <p className="mt-4 max-w-3xl text-lg">{description}</p>}
        {children && <div className="mt-5">{children}</div>}
      </div>
    </section>
  );
}
