import Image from 'next/image';

// Desktop diagrams mirror chethanp11/routing-assessment-framework/docs/diagrams.
// Narrow layouts preserve the same relationships with larger labels.
const diagrams = {
  comparison: {
    height: 410, mobileHeight: 237,
    description: 'Four task and model pairs with fixed routing, five when only coding can use a second model, and sixteen with unrestricted routing.'
  },
  architecture: {
    height: 618, mobileHeight: 485,
    description: 'The planner compares candidates offline. People approve the map. If no primary qualifies, the router checks an approved fallback or requests review. The release planner uses it to identify changes.'
  },
  coding: {
    height: 329, mobileHeight: 327,
    description: 'Routine coding goes to the cheaper model C. Only D qualifies for complex coding. If both fail, check an approved fallback against the same limits or request review.'
  },
  release: {
    height: 374, mobileHeight: 326,
    description: 'A coding prompt change and a model C upgrade overlap on coding with C. Three distinct pairs need 300 runs.'
  }
};

export function RoutingDiagram({ name }: { name: keyof typeof diagrams }) {
  const diagram = diagrams[name];
  const src = `/images/routing/${name}.svg`;
  return (
    <figure className={`not-prose route-diagram route-${name}`}>
      <picture>
        <source media="(max-width: 720px)" srcSet={`/images/routing/${name}-mobile.svg`} width={340} height={diagram.mobileHeight} />
        <Image src={src} width={900} height={diagram.height} alt={diagram.description} unoptimized />
      </picture>
      <a href={src} aria-label={`Open full ${name} diagram in a new tab`} target="_blank" rel="noopener noreferrer">Open full diagram</a>
    </figure>
  );
}
