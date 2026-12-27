import Image from 'next/image';
import type { Visual } from '@/lib/visuals';
import { ProjectArt } from './project-art';

function Drawing({ symbol }: Pick<Visual, 'symbol'>) {
  switch (symbol) {
    case 'routing':
      return <>
        <path d="M41 90H74C111 90 99 43 138 43H182C221 43 209 90 246 90H279" strokeWidth="5"/>
        <path d="M74 90C111 90 99 137 138 137H182C221 137 209 90 246 90" strokeWidth="5" strokeDasharray="5 8"/>
        {[41,279].map(x => <g key={x}><circle cx={x} cy="90" r="19" fill="white"/><circle cx={x} cy="90" r="7" fill="currentColor"/></g>)}
        {[43,137].map(y => <g key={y}>
          <rect x="129" y={y-19} width="62" height="38" rx="9" fill={y===43 ? 'currentColor' : 'white'}/>
          <path d={y===43 ? 'M147 43h26' : 'M147 131h26m-26 12h26'} stroke={y===43 ? 'white' : 'currentColor'} strokeWidth="4"/>
        </g>)}
      </>;
    case 'memory':
      return <>
        {[56,28,0].map(offset => <g key={offset} transform={`translate(0 ${offset})`}>
          <path d="M53 56l107-40 107 40-107 40z" fill="white"/>
          <path d="M53 63l107 40 107-40"/>
          <path d="M124 56l36-14 36 14-36 14z" fill="currentColor"/>
        </g>)}
      </>;
    case 'calendar':
      return <>
        <rect x="70" y="24" width="180" height="130" rx="12" fill="white"/>
        <path d="M70 53H250M106 14v20m108-20v20" />
        {Array.from({ length: 30 }, (_, i) => <rect key={i} x={87 + i%10*15} y={69+Math.floor(i/10)*26} width="10" height="17" rx="2" fill={i < 23 ? 'currentColor' : 'white'} strokeWidth={i < 23 ? 0 : 1.5} strokeDasharray="3 3" />)}
      </>;
    case 'documents':
      return <>
        {[0,1].map(i => <g key={i} transform={`translate(${67 + i*84} ${17+i*22})`}>
          <path d="M0 0h78l23 23v103H0z" fill="white"/>
          <path d="M78 0v23h23M18 46h63m-63 15h45m-45 15h54m-54 15h28"/>
          <path d="M18 22h24" strokeWidth="7"/>
        </g>)}
        <circle cx="239" cy="128" r="24" fill="currentColor"/>
        <path d="M228 128l8 8 15-18" stroke="white" strokeWidth="4"/>
      </>;
    case 'clock':
      return <>
        <path d="M32 67h51M46 90h22m-10 23h27M148 14h46m-23 0v15"/>
        <circle cx="171" cy="96" r="66" fill="white"/>
        <path d="M171 42a54 54 0 0 1 54 54" strokeWidth="9"/>
        <path d="M171 62v34l-30 20" strokeWidth="5"/>
        <circle cx="171" cy="96" r="5" fill="currentColor"/>
        <path d="M238 94h42m-49 22h23"/>
      </>;
    case 'decision':
      return <>
        <path d="M34 90h74m60 0h12q16 0 16-18V57q0-16 16-16h49M196 74v48q0 16 16 16h49"/>
        <circle cx="42" cy="90" r="13" fill="currentColor"/>
        <path d="m91 90 45-45 45 45-45 45z" fill="white"/>
        <path d="M126 78c0-15 24-15 22 0-1 10-12 7-12 18m0 10v1" strokeWidth="4"/>
        <rect x="232" y="22" width="52" height="38" rx="8" fill="currentColor"/>
        <path d="M248 40l8 8 12-15" stroke="white"/>
        <rect x="232" y="119" width="52" height="38" rx="8" fill="white"/>
        <path d="M250 138h16"/>
      </>;
    case 'columns':
      return <>
        <rect x="51" y="22" width="218" height="136" rx="12" fill="white"/>
        <path d="M51 50h218M70 36h1m10 0h1m10 0h1M74 137h171"/>
        {[28,46,38,60,51,72].map((h,i) => <rect key={i} x={79+i*28} width="17" y={137-h} height={h} rx="3" fill="currentColor" opacity={i===5 ? 1 : .42}/>)}
        <path d="M68 76h184" strokeDasharray="4 6"/>
      </>;
    case 'review':
      return <>
        <rect x="74" y="17" width="124" height="146" rx="10" fill="white"/>
        <path d="M96 46h57m-57 19h81m-81 19h81m-81 19h51m-51 19h29"/>
        <circle cx="196" cy="95" r="43" fill="white" strokeWidth="5"/>
        <path d="M227 126l30 30" strokeWidth="11"/>
        <path d="M179 96l12 12 24-27" strokeWidth="6"/>
      </>;
    case 'message':
      return <>
        <rect x="62" y="32" width="188" height="116" rx="12" fill="white"/>
        <path d="M68 42l88 65 88-65M68 139l61-51m55 0 60 51"/>
        <circle cx="237" cy="122" r="34" fill="currentColor"/>
        <path d="M222 123l10 10 21-23" stroke="white" strokeWidth="5"/>
      </>;
    case 'people':
      return <>
        <path d="M65 120q0-88 95-88t95 88" strokeDasharray="5 7"/>
        {[0,1,2].map(i=><g key={i} transform={`translate(${70+90*i} ${i===1 ? 58 : 89})`}>
          <circle cy="-4" r="22" fill="white"/>
          <path d="M-35 56a35 35 0 0 1 70 0z" fill={i===1 ? 'currentColor' : 'white'}/>
        </g>)}
      </>;
  }
}

export function Cover({ visual, repository }: { visual: Visual; repository?: string }) {
  if (repository && repository !== 'routepathopt' && !visual.coverSrc) return <ProjectArt repository={repository} />;
  if (visual.coverSrc) {
    return (
      <div className={visual.coverSrc.endsWith('selector.jpg') ? 'cover portfolio-art selector-art' : 'cover portfolio-art'} aria-hidden="true">
        <Image src={visual.coverSrc} alt="" width={760} height={760} unoptimized />
      </div>
    );
  }
  return (
    <div className={`cover palette-${visual.ink}`} aria-hidden="true">
      <svg viewBox="0 0 320 180" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
        <Drawing symbol={visual.symbol}/>
      </svg>
    </div>
  );
}
