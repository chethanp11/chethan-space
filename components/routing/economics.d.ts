type Scenario = Record<string, number>;
export const base: Scenario;
export const presets: Record<string, Scenario>;
export function simulate(params?: Scenario): {
  rows: Array<{ first: { monthly: number } }>;
  payback: number | null;
  net: number;
  winner: string;
};
