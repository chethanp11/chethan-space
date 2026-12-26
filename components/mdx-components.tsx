import { FormatResults } from './format-results';
import { FormatLab, PacketLab } from './tool-labs';
import { ToolDiagram } from './tool-diagram';
import { Video } from './video';
import { RoutingTrace } from './routing-trace';
import { RoutingDiagram } from './routing-diagram';
import { RoutingCosts } from './routing-costs';
import { OrderComparison } from './order-comparison';
import { AppFlowDemo, KnowledgeDemo, ContextDemo } from './experiments';
import type { ComponentProps } from 'react';

export function Callout({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <aside className="my-8 rounded-2xl border border-ink-200 bg-ink-50 p-5">
      {title ? <p className="mb-2 font-semibold text-ink-950">{title}</p> : null}
      <div className="text-ink-700">{children}</div>
    </aside>
  );
}

export const mdxComponents = {
  PortfolioLab: () => (
    <div className="not-prose my-8">
      <a href="/portfolio-routing.html" target="_blank" rel="noopener noreferrer">Open the portfolio routing lab in a new tab</a>
      <iframe title="Compare costs, replay a portfolio request or plan a release" src="/portfolio-routing.html" loading="lazy" style={{width:'100%', height:'min(82vh, 880px)',border:'none', marginTop:'1rem'}} />
    </div>
  ),
  FormatResults, ToolDiagram, FormatLab, PacketLab, Video, Callout, RoutingDiagram, RoutingTrace, RoutingCosts, OrderComparison, AppFlowDemo, KnowledgeDemo, ContextDemo,
  a: (props: ComponentProps<'a'>) => <a className="rounded px-1 transition hover:bg-brand-sky hover:text-brand-navy" {...(props.href?.startsWith('https://') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...props} />,
  h2: (props: ComponentProps<'h2'>) => <h2 className="scroll-mt-24" {...props} />,
  h3: (props: ComponentProps<'h3'>) => <h3 className="scroll-mt-24" {...props} />
};
