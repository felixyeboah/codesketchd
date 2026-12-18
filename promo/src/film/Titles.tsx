import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion'
import {Brush, Cursor, kf, Lang, mono, out, sans, track} from '../lib'

const center: React.CSSProperties = {justifyContent:'center',alignItems:'center',letterSpacing:'-.058em'}
const guests: [Lang,number,number][] = [
  ['go',355,276],['python',1340,695],['rust',420,718],['javascript',1300,237],
  ['typescript',120,505],['cpp',1580,455],['zig',865,130],['csharp',910,855],['html-css',630,196],
]

export function Brand({end=false}:{end?:boolean}){
  const f=useCurrentFrame()
  const reveal=kf(f,[0,27],[0,1],out)
  const second=kf(f,[31,54],[0,1],out)
  return <AbsoluteFill style={center}>
    <div style={{display:'flex',alignItems:'center',fontSize:192,lineHeight:1,opacity:reveal,
      transform:`translateY(${64*(1-reveal)-53*second}px) scale(${.88+.12*reveal})`}}>
      <Img src={staticFile('art/notebook.svg')} style={{width:172,marginRight:27,transform:`rotate(${-24+20*reveal}deg)`}}/>
      CodeSketch
    </div>
    <div style={{position:'absolute',top:625-25*second,opacity:second,fontFamily:sans,letterSpacing:'-.04em',fontSize:56,fontWeight:500}}>
      {end?'codesketchd.vercel.app':<>Learn to code, <span style={{position:'relative'}}>visually<Brush width={173} top={58} progress={kf(f,[51,70],[0,1])}/></span>.</>}
    </div>
    {guests.slice(0,end?9:4).map(([lang,x,y],i)=>{
      const start=(i%2?1930:-300)
      const t=f-i*3
      const p=track(t,[[0,start,y*1.35],[31,x,y],[68,x+22,y-18],[96,start,y-340]])
      return <Cursor key={lang} lang={lang} {...p} scale={1.08}/>
    })}
  </AbsoluteFill>
}

export function Question(){
  const f=useCurrentFrame()
  const text='console.log(`Total: ${2 * 3 + 1} coins`);'
  const length=Math.floor(kf(f,[8,45],[0,text.length],x=>x))
  return <AbsoluteFill style={{...center,fontSize:146}}>
    <div>What does this <i>print?</i></div>
    <div style={{fontFamily:mono,fontSize:56,letterSpacing:'-.04em',marginTop:70,position:'relative'}}>
      {Array.from(text,(ch,i)=><span key={i} style={{whiteSpace:'pre',opacity:i<length?1:0,color:i<12?'#222b35':i>=20&&i<32?'#08795f':'#be502b'}}>{ch}</span>)}
      <div style={{position:'absolute',left:'53.5%',top:70}}><Brush width={277} progress={kf(f,[45,64],[0,1])}/></div>
    </div>
  </AbsoluteFill>
}

export function Change(){
  const f=useCurrentFrame()
  return <AbsoluteFill style={{...center,fontSize:159}}>
    <div>Change <i style={{position:'relative'}}>one<Brush width={218} top={161} progress={kf(f,[15,35],[0,1])}/></i> thing.</div>
  </AbsoluteFill>
}

export function Courses(){
  const f=useCurrentFrame()
  return <AbsoluteFill style={{...center,fontSize:132}}>
    <div style={{marginBottom:76}}>Nine languages to <i>explore.</i></div>
    <div style={{height:420,width:1600,display:'flex',gap:190,transform:`translateX(${kf(f,[24,48,72,96],[0,-1790,-1790,-3580])}px)`}}>
      {['picker','go','rust'].map(row=><div key={row} style={{flex:'0 0 1600px',overflow:'hidden',maskImage:'linear-gradient(black 94%,transparent)'}}>
        <Img src={staticFile('film/'+row+'.png')} style={{width:'100%'}}/>
      </div>)}
    </div>
  </AbsoluteFill>
}
