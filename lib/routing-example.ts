// Same scenarios and synthetic prices as selective-routing-algorithm/demo/build.py.
// Integer millionths of a dollar keep the route comparison exact before display.
export const volumes = [10000, 25000, 50000, 100000, 250000, 500000, 1000000];
export const shares = [10, 25, 50, 75, 90, 95, 99];
export const overheads = [0, 50, 100, 200, 500, 1000, 2000];

export function compareRoutes(volume: number, routinePercent: number, overhead: number) {
  const routine = Math.floor(volume * routinePercent / 100);
  const fixed = volume * 7200;
  const pair = routine * 2160 + (volume - routine) * 7200 + overhead * 1_000_000;
  return {
    routine,
    fixed: fixed / 1_000_000,
    pair: pair / 1_000_000,
    net: (fixed - pair) / 1_000_000,
    mode: pair < fixed ? 'selective' : 'fixed'
  };
}
