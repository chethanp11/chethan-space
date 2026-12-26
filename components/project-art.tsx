/** Small schematics for the three public Python projects. */
export function ProjectArt({ repository }: { repository: string }) {
  const memory = repository === 'agent-memory-manager';
  const routing = repository === 'routing-assessment-framework';
  return (
    <div className={`art ${memory ? 'memory' : routing ? 'routing' : 'context'}`} aria-hidden="true">
      <svg viewBox="0 0 260 136" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        {memory ? (
          <>
            <path strokeDasharray="3 6" d="M8 86h52l38-18h73l32-17h49M30 44h34l38 15m51 19 43 16h29" />
            {[42, 21, 0].map(offset => (
              <g key={offset} transform={`translate(0 ${offset})`}>
                <path fill="currentColor" d="M69 44v8l61 27 61-27v-8z" />
                <path fill="white" d="m69 44 61-27 61 27-61 27z" />
              </g>
            ))}
            <path fill="currentColor" stroke="none" d="m107 44 23-10 23 10-23 10z" />
            <circle cx="28" cy="44" r="4" fill="white"/><circle cx="230" cy="94" r="4" fill="white"/>
          </>
        ) : routing ? (
          <>
            <path d="M28 68h58c44 0 34-40 76-40h62M86 68c44 0 34 40 76 40h62" />
            <path strokeDasharray="4 6" d="M90 68h134"/>
            <path d="m86 40 28 28-28 28-28-28z" fill="white"/>
            <path d="m86 56 12 12-12 12-12-12z" fill="currentColor"/>
            {[28,68,108].map(y => <rect key={y} x="193" y={y-12} width="32" height="24" rx="6" fill={y === 28 ? 'currentColor' : 'white'} />)}
            <circle cx="25" cy="68" r="8" fill="currentColor"/>
          </>
        ) : (
          <>
            {[28,48,68,88,108].map((y, i) => (
              <g key={y}>
                <path d={`M72 ${y} C119 ${y} 115 ${58 + i*5} 177 ${58 + i*5}`} strokeDasharray={i % 2 ? '3 5' : undefined}/>
                <rect x="22" y={y-5} width="54" height="10" rx="5" fill="white" />
                <path d={`M29 ${y}h${i % 2 ? 20 : 33}`} />
              </g>
            ))}
            <rect x="169" y="41" width="67" height="54" rx="8" fill="currentColor"/>
            <path d="M182 56h39m-39 12h26m-26 12h33" stroke="white" strokeWidth="3"/>
          </>
        )}
      </svg>
    </div>
  );
}
