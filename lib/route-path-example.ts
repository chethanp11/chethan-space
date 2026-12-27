// Public three-stage example. Costs are integer cents per call.
// The first stage is always Capable. Complex analysis must also use Capable.
export type ExamplePath = 'CSS' | 'CSC' | 'CCS' | 'CCC';
const routine: ExamplePath[] = ['CSS', 'CSC', 'CCS', 'CCC'];
const complex: ExamplePath[] = ['CCS', 'CCC'];
const price = (path: ExamplePath) => [...path].reduce((sum, model) => sum + (model === 'C' ? 4 : 1), 0);

export function comparePaths(volume: number, share: number, upkeep: number, correction: boolean) {
  // Weights expressed as percentages allow fractional expected request counts.
  const choices = routine.flatMap(summary => complex.map(investigation => {
    const fixed = summary === investigation;
    const repair = correction && summary === 'CSS' ? 10 : 0;
    const weighted = (price(summary) + repair) * share + price(investigation) * (100 - share);
    const total = weighted * volume + (fixed ? 0 : upkeep * 10000);
    return { summary, investigation, fixed, total, usd: total / 10000, weighted };
  }));
  // Equal costs favour fixed assignments.
  const sorted = [...choices].sort((a,b) => a.total-b.total || Number(b.fixed)-Number(a.fixed));
  const fixed = sorted.find(item => item.fixed)!;
  const pair = sorted.find(item => !item.fixed)!;
  const saving = fixed.weighted - pair.weighted;
  return {
    choices, fixed, pair, winner: sorted[0],
    difference: Math.abs(fixed.total - pair.total) / 10000,
    threshold: saving > 0 ? Math.floor(upkeep * 10000 / saving) + 1 : null
  };
}
