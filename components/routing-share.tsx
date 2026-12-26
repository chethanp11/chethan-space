import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export function RoutingShare({ title }: { title: string }) {
  const picture = readFileSync(join(process.cwd(), 'public/images/economics-01/selector.jpg')).toString('base64');
  return (
    <div style={{display:'flex',width:'100%',height:'100%',alignItems:'center',background:'#102441',color:'white'}}>
      <div style={{display:'flex',flexDirection:'column',width:660,paddingLeft:68,paddingRight:38}}>
        <div style={{display:'flex',color:'#85e9dc',fontSize:24,letterSpacing:3}}>FRAMEWORKS</div>
        <div style={{display:'flex',marginTop:36,fontWeight:700,fontSize:76,lineHeight:1.04,letterSpacing:-3}}>{title}</div>
        <div style={{display:'flex',marginTop:42,fontSize:30,color:'#d8e7ff'}}>Chethan Puttegowda</div>
      </div>
      {/* ImageResponse renders embedded JPEGs directly. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img width={484} height={484} alt="" style={{borderRadius:32}} src={'data:image/jpeg;base64,'+picture} />
    </div>
  );
}
