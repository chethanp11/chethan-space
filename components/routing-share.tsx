import { siteConfig } from '@/lib/site';

function Grid({ selective }: { selective: boolean }) {
  const ink = selective ? '#75f2d8' : '#b699ff';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ display: 'flex', fontSize: 25, marginBottom: 24, color: '#e0e7ff' }}>{selective ? 'Selective' : 'Unrestricted'}</div>
      {[0, 1, 2, 3].map(row =>
        <div style={{display: 'flex'}} key={row}>
          {[0, 1, 2, 3].map(col => {
            const active = !selective || row === col || (row === 3 && col === 2);
            return <div key={col} style={{ margin: 4, width: 37, height: 37, borderRadius: 8, background: active ? ink : '#304565' }} />;
          })}
        </div>
      )}
      <div style={{ display: 'flex', marginTop: 16, color: ink, fontSize: 36, fontWeight: 700 }}>{selective ? '5 pairs' : '16 pairs'}</div>
    </div>
  );
}

// Static JSX consumed by next/og. Each row is a task and each column is a model.
export function RoutingShare() {
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '56px 68px', background: 'linear-gradient(120deg,#09172e,#172d51)', color: 'white' }}>
      <div style={{ display: 'flex', alignItems: 'center', color: '#83f2dc', letterSpacing: 4, fontSize: 24 }}>
        <div style={{ width: 48, height: 4, background: '#83f2dc', marginRight: 18 }} />ENTERPRISE AI
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: 542 }}>
          <div style={{display: 'flex', fontSize: 84, fontWeight: 700, lineHeight: 1.02, letterSpacing: -4}}>Selective model routing</div>
          <div style={{display: 'flex', marginTop: 28, fontSize: 31, lineHeight: 1.3, color: '#d7e3ff'}}>Four tasks. Four models. How much do you need to retest?</div>
        </div>
        <div style={{display: 'flex', alignItems: 'center'}}>
          <Grid selective={false} />
          <svg width="67" height="42" viewBox="0 0 67 42"><path d="M11 21h43m-13-13 13 13-13 13" stroke="#ebf2ff" strokeWidth="4" fill="none" /></svg>
          <Grid selective />
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 23, borderTop: '2px solid #375172', fontSize: 27 }}>
        <span>{siteConfig.author}</span><span style={{color: '#c9d8ff'}}>{new URL(siteConfig.url).host}</span>
      </div>
    </div>
  );
}
