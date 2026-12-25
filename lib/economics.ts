import type { ContentMeta } from './content';

export const economicsIntro = 'What does it cost to get a report you can use? Eight decisions, from choosing a model to retiring an old dashboard.';

export function economicsSeries(items: ContentMeta[]) {
  return items
    .filter((item): item is ContentMeta & { economicsPart: number } => item.economicsPart !== undefined)
    .sort((a, b) => a.economicsPart - b.economicsPart);
}

export function partLabel(part: number) {
  return 'Part ' + String(part).padStart(2, '0');
}
