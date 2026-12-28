// Shared by the Toolkit cover and its link preview.
export function RoutingDrawing({ color = "currentColor", width, height }: { color?: string; width?: number; height?: number }) {
  return <svg width={width} height={height} viewBox="0 0 320 180" fill="none" stroke={color} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
    <path d="M41 90H74C111 90 99 43 138 43H182C221 43 209 90 246 90H279" strokeWidth="5"/>
    <path d="M74 90C111 90 99 137 138 137H182C221 137 209 90 246 90" strokeWidth="5" strokeDasharray="5 8"/>
    {[41,279].map(x => <g key={x}><circle cx={x} cy="90" r="19" fill="white"/><circle cx={x} cy="90" r="7" fill={color}/></g>)}
    {[43,137].map(y => <g key={y}>
      <rect x="129" y={y-19} width="62" height="38" rx="9" fill={y===43 ? color : 'white'}/>
      <path d={y===43 ? 'M147 43h26' : 'M147 131h26m-26 12h26'} stroke={y===43 ? 'white' : color} strokeWidth="4"/>
    </g>)}
  </svg>;
}
