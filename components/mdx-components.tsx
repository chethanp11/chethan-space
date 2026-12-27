import { DecisionSteps, ParallelTiming, QualityComparison, TrialSteps } from './routing/decision-figures';
import { RoutePathExample } from './route-path-example';
import { PortfolioLab } from './routing/portfolio-lab';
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
  DecisionSteps, ParallelTiming, QualityComparison, TrialSteps,
  RoutePathExample,
  PortfolioLab,
  FormatResults, ToolDiagram, FormatLab, PacketLab, Video, Callout, RoutingDiagram, RoutingTrace, RoutingCosts, OrderComparison, AppFlowDemo, KnowledgeDemo, ContextDemo,
  a: (props: ComponentProps<'a'>) => <a className="rounded px-1 transition hover:bg-brand-sky hover:text-brand-navy" {...(props.href?.startsWith('https://') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...props} />,
  h2: (props: ComponentProps<'h2'>) => <h2 className="scroll-mt-24" {...props} />,
  h3: (props: ComponentProps<'h3'>) => <h3 className="scroll-mt-24" {...props} />
};
