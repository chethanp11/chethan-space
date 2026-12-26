// Same scenarios and synthetic prices as routing-assessment-framework/demo/build.py.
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

// Synthetic coding cases from demo/build.py. Scores are hundredths and prices
// are millionths of a dollar. Only the last two cases include an approved reserve.
const primaries = [
  { id: 'C', score: 83, price: 2160, buffered: 2400 },
  { id: 'D', score: 91, price: 7200, buffered: 8000 }
];
const reserve = { id: 'E', score: 88, price: 5400, buffered: 6000 };

export function traceCoding(floor: number, budget?: number) {
  function check(model: typeof reserve) {
    const verdict = model.score < floor ? 'Below minimum'
      : budget !== undefined && model.buffered > budget ? 'Over budget' : 'Eligible';
    return { ...model, verdict };
  }
  const rows = primaries.map(check);
  const eligible = rows.filter(row => row.verdict === 'Eligible').sort((a, b) => a.price - b.price);
  if (eligible.length) {
    return {
      rows, result: 'Use ' + eligible[0].id,
      reason: eligible.length === 2 ? 'Both qualify. C costs less per call.' : 'C falls below the required score. D qualifies.'
    };
  }
  const fallback = check(reserve);
  rows.push(fallback);
  return fallback.verdict === 'Eligible'
    ? { rows, result: 'Use fallback E', reason: 'C misses the minimum. D needs $0.00800. E passes the same checks at $0.00600, including room for a longer answer.' }
    : { rows, result: 'Request review', reason: 'Even E needs $0.00600. The app can set this request aside for review and take the next one. No model is called.' };
}
