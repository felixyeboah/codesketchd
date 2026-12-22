import {useEffect, useRef, useState} from 'react'
import {Play, Pause, ChevronLeft, ChevronRight, RotateCcw} from 'lucide-react'
import type {Entry} from './syllabus'
import {draw, duration} from './drawing'
import {useBrowserValue,prefersReducedMotion,useBeforePaint} from './browserState'
import './sketch.css'

export function Words({text}:{text:string}) {
  return <span>{text.split('`').map((t,i)=>i%2?<code key={i}>{t}</code>:t)}</span>
}

export default function Sketch({lesson,auto=false}:{lesson:Entry, auto?:boolean}){
  const frames = useRef<HTMLDivElement>(null)
  const canvases = useRef<(HTMLCanvasElement|null)[]>([])
  const [reduced,setReduced] = useBrowserValue(prefersReducedMotion,false)
  const period=duration(lesson), total=period*3
  const [clip,setClip] = useState<{end:number,speed:number}|null>(auto && !reduced ? {end:total,speed:1} : null)
  const [visible,setVisible]=useState(false)
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.intersectionRatio>=.35),{threshold:.35})
    observer.observe(frames.current!)
    return ()=>observer.disconnect()
  },[])
  const playing=clip?.end===total
  const [elapsed,seek]=useState(auto && !reduced ? 0 : 4)
  const current=useRef(elapsed)
  const step=Math.max(0,Math.min(2,Math.floor(elapsed/period)))
  const end=elapsed>=total

  function jump(time:number) {
    current.current=time
    seek(time)
  }
  // Reduced motion is known only in the browser: skip autoplay before painting.
  useBeforePaint(()=>{ if(auto && prefersReducedMotion()){ setClip(null); jump(4) } },[])
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)')
    const change=()=>{setReduced(media.matches);setClip(null)}
    media.addEventListener('change',change)
    return ()=>media.removeEventListener('change',change)
  },[])
  useEffect(()=>{
    if (!clip || !visible) return
    let handle=0
    const start=performance.now(), from=current.current
    const tick=(now:number)=>{
      const t=from + Math.floor(Math.max(0,now-start) * 24 / 1000) / 24 * clip.speed
      if(t>=clip.end){jump(clip.end);setClip(null);return}
      jump(t)
      handle=requestAnimationFrame(tick)
    }
    handle=requestAnimationFrame(tick)
    return ()=>cancelAnimationFrame(handle)
  },[clip,visible])
  useEffect(()=>{
    let live=true
    const paint=()=>canvases.current.forEach((canvas,i)=>{
      if(canvas)draw(canvas.getContext('2d')!,lesson,reduced ? step*period+4 : elapsed,i)
    })
    paint()
    // A canvas never swaps fonts by itself: repaint once its lettering face has loaded.
    const lettering='700 25px "Caveat Sketch"'
    if(!document.fonts.check(lettering)) document.fonts.load(lettering).then(()=>{if(live)paint()},()=>{})
    return ()=>{live=false}
  },[elapsed,step,lesson,period,reduced])
  function move(to:number,pointer:boolean){
    // Only replay the drawing. Hold on the explanation until the reader is ready.
    const target=period*to+4
    const animate=pointer && !reduced
    jump(animate ? period*to+.3 : target)
    setClip(animate ? {end:target,speed:2.5} : null)
  }
  function toggle(){
    if(end) jump(0)
    setClip(playing ? null : {end:total,speed:1})
  }
  return <div className="sketch">
    <div className="sketch-heading"><span>THE IDEA, DRAWN OUT</span><span>3 connected steps</span></div>
    <div className="sketch-frames" ref={frames}>
      {lesson.labels.map((label,i)=><button className="sketch-frame" key={i}
        data-active={i===step} data-complete={i<step}
        aria-label={`Show drawing ${i+1} · ${label}`} aria-pressed={i===step}
        onClick={e=>move(i,e.detail>0)}>
        <span className="sketch-frame-index">0{i+1}<span>{i===step?'NOW':i<step?'EXPLORED':'UP NEXT'}</span></span>
        <canvas ref={node=>{canvases.current[i]=node}} width="600" height="480" aria-hidden="true"/>
        <span className="sketch-frame-label"><Words text={label}/></span>
      </button>)}
    </div>
    <div className="player">
      <button className="round" aria-label={end?'Replay sketch':playing?'Pause sketch':'Play sketch'} onClick={toggle}>
        {end?<RotateCcw size={18}/>:playing?<Pause size={16} fill="currentColor"/>:<Play size={16} fill="currentColor"/>}
      </button>
      <div className="timeline">
        {lesson.labels.map((l,i)=><button aria-label={'Step '+(i+1)+' · '+l} aria-current={i===step?'step':undefined} key={i} onClick={e=>move(i,e.detail>0)}>
          <span><i style={{transform:`scaleX(${Math.min(1,Math.max(i===step ? .06 : 0, elapsed/period-i))})`}}/></span>
        </button>)}
      </div>
      <span>Step {step+1} / 3</span>
      <button disabled={step===0} onClick={e=>move(step-1,e.detail>0)} aria-label="Previous step"><ChevronLeft size={19}/></button>
      <button disabled={step===2} onClick={e=>move(step+1,e.detail>0)} aria-label="Next step"><ChevronRight size={19}/></button>
    </div>
    <p className="explanation" aria-live="polite"><Words text={lesson.steps[step]}/></p>
  </div>
}
