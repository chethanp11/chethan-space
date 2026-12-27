import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export function RoutingShare({ title }: { title: string }) {

  const picture = readFileSync(join(process.cwd(), 'public/images/economics-01/selector.jpg')).toString('base64');
  return (
    <div style={{display:'flex',width:'100%',height:'100%',alignItems:'center',background:'#102441',color:'white'}}>
      <div style={{display:'flex',flexDirection:'column',width:660,paddingLeft:68,paddingRight:38}}>
        <div style={{display:'flex',color:'#85e9dc',fontSize:24,letterSpacing:3}}>FRAMEWORKS</div>
        <div style={{display:'flex',marginTop:36,fontWeight:700,fontSize:72,lineHeight:1.04,letterSpacing:-3}}>{title}</div>
        <div style={{display:'flex',marginTop:10,fontSize:38,color:'#a5f1e4'}}>Compare model choices.</div>
        <div style={{display:'flex',marginTop:32,fontSize:31,color:'#dfeafe'}}>Will the saving cover the investment?</div>
        <div style={{display:'flex',marginTop:42,fontSize:30,color:'#d8e7ff'}}>Chethan Puttegowda</div>
      </div>
      {/* ImageResponse renders embedded JPEGs directly. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img width={484} height={484} alt="" style={{borderRadius:32}} src={'data:image/jpeg;base64,'+picture} />
    </div>
  );
}

export function RoutePathShare() {
  return (
    <div style={{display:'flex',width:'100%',height:'100%',background:'#102441',color:'white',alignItems:'center',padding:'60px',borderBottom:'14px solid #62deca'}}>
      <div style={{display:'flex',flexDirection:'column',width:620}}>
        <div style={{display:'flex',fontSize:24,letterSpacing:4,color:'#85e9dc'}}>ENGINEERING TOOLS</div>
        <div style={{display:'flex',fontSize:62,letterSpacing:-4,fontWeight:700,marginTop:50}}>Model Routing Toolkit</div>
        <div style={{display:'flex',fontSize:30,color:'#a5f1e4',marginTop:4}}>Routing Optimizer + Routing Decider</div>
        <div style={{display:'flex',fontSize:31,marginTop:28,color:'#dfeafe'}}>Two Python packages, one decision.</div>
        <div style={{display:'flex',fontSize:25,color:'#dfeafe',marginTop:60}}>Chethan Puttegowda</div>
      </div>
      <div style={{display:'flex',flexDirection:'column',width:455,color:'#a5f1e4'}}>
        <svg width="455" height="240" viewBox="0 0 455 240" fill="none">
          <path d="M50 120 C152 120 95 45 185 45 H270 C360 45 303 120 405 120" stroke="#62deca" strokeWidth="7"/>
          <path d="M50 120 C152 120 95 195 185 195 H270 C360 195 303 120 405 120" stroke="#85aefe" strokeWidth="7" strokeDasharray="11 9"/>
          {[50,405].map(x=><g key={x}><circle cx={x} cy="120" r="34" fill="white"/><circle cx={x} cy="120" r="13" fill="#102441"/></g>)}
          {[45,195].map(y=><g key={y}><rect x="172" y={y-35} width="111" height="70" rx="17" fill={y===45?'#62deca':'#85aefe'}/><path d={y===45?'M201 45h53':'M201 187h53m-53 16h53'} stroke="#102441" strokeWidth="6" strokeLinecap="round"/></g>)}
        </svg>
        <div style={{display:'flex',justifyContent:'space-between',padding:'18px 18px 0',fontSize:23}}><span>Baseline</span><span>Compare</span><span>Decide</span></div>
      </div>
    </div>
  );
}
