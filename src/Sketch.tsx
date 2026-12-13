import {useEffect, useRef, useState} from 'react'
import {Play, Pause, ChevronLeft, ChevronRight, RotateCcw} from 'lucide-react'
import type {Entry} from './course'
import {draw, duration} from './drawing'
import './sketch.css'

export function Words({text}:{text:string}) {
  return <span>{text.split('`').map((t,i)=>i%2?<code key={i}>{t}</code>:t)}</span>
}

export default function Sketch({lesson,auto=false}:{lesson:Entry, auto?:boolean}){
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const [playing,play]=useState(auto ? !reduced : false)
  const [elapsed,seek]=useState(reduced?1.5:0)
  const current=useRef(elapsed)
  const period=duration(lesson), total=period*3
  const step=Math.max(0,Math.min(2,Math.floor(elapsed/period)))
  const end=elapsed>=total

  function jump(time:number) {
    current.current=time
    seek(time)
  }
  useEffect(()=>{
    let handle=0
    let last=performance.now()
    const tick=(now:number)=>{
      const t=current.current + Math.max(0,Math.min(.1,(now-last)/1000))
      last=now
      if(t>=total){jump(total);play(false);return}
      jump(t)
      handle=requestAnimationFrame(tick)
    }
    if(playing) handle=requestAnimationFrame(tick)
    return ()=>cancelAnimationFrame(handle)
  },[playing,total])
  useEffect(()=>{
    let live=true
    const ctx=canvas.current!.getContext('2d')!
    const paint=()=>draw(ctx,lesson,playing && !reduced ? elapsed : Math.max(elapsed,step*period+4))
    paint()
    if(document.fonts.status==='loading') document.fonts.ready.then(()=>{if(live)paint()})
    return ()=>{live=false}
  },[elapsed,step,lesson,period,playing,reduced])
  function move(to:number){
    play(false)
    jump(period*to)
  }
  function toggle(){
    if(end) jump(0)
    play(!playing)
  }
  return <div className="sketch">
    <div className="paper dotted">
      <canvas ref={canvas} width="1200" height="420" role="img" aria-label={lesson.labels.slice(0,step+1).join(' then ')}/>
    </div>
    <div className="player">
      <button className="round" aria-label={end?'Replay sketch':playing?'Pause sketch':'Play sketch'} onClick={toggle}>
        {end?<RotateCcw size={18}/>:playing?<Pause size={16} fill="currentColor"/>:<Play size={16} fill="currentColor"/>}
      </button>
      <div className="timeline">
        {lesson.labels.map((l,i)=><button aria-label={'Step '+(i+1)+' · '+l} aria-current={i===step?'step':undefined} key={i} onClick={()=>move(i)}>
          <span><i style={{width: Math.min(100,Math.max(i===step?6:0,(elapsed/period-i)*100))+'%'}}/></span>
        </button>)}
      </div>
      <span>Step {step+1} / 3</span>
      <button disabled={step===0} onClick={()=>move(step-1)} aria-label="Previous step"><ChevronLeft size={19}/></button>
      <button disabled={step===2} onClick={()=>move(step+1)} aria-label="Next step"><ChevronRight size={19}/></button>
    </div>
    <p className="explanation" aria-live="polite"><Words text={lesson.steps[step]}/></p>
  </div>
}
