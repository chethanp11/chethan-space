export function chooseFormat(json: number, toon: number | null, minimum: number) {
  return toon !== null && json - toon >= minimum ? 'TOON' : 'JSON';
}

export const packets = [
  { budget: 2, used: 2, segments: [], note: 'Only the empty JSON array fits. All three candidates are still in the store.' },
  { budget: 256, used: 241, segments: [241], note: 'The arrival time fits. The assistant still lacks the delivery instructions.' },
  { budget: 512, used: 512, segments: [241, 271], note: 'The message preference fits too. Fetch the omitted pickup note before confirming collection.' },
  { budget: 1024, used: 789, segments: [241, 271, 277], note: 'All three current records fit. The earlier 8 am revision is available separately by ID and version.' }
];
