import { useEffect, useRef } from 'react'
import { X, ArrowRight } from 'lucide-react'
import {useProgress} from './progress'
import video from '../media/how-go-works.mp4?url'
import Sketch from './Sketch'

export default function Intro({close}:{close:()=>void}) {
  const {name,lessons,href,language}=useProgress()
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const el=ref.current!
    el.showModal()
    return ()=>el.close()
  },[])
  return <dialog ref={ref} aria-labelledby="intro-title" onCancel={close} onClick={e=>{if (e.target===e.currentTarget) close()}}>
    <div className="intro">
      <div className="section-head"><h2 id="intro-title">How {name} works</h2><button className="icon-btn" aria-label="Close intro" onClick={close}><X/></button></div>
      <Sketch lesson={lessons[0]} auto/>
      <div className="end">{language==='go' && <a href={video} className="download" download="how-go-works.mp4">Save MP4</a>}<a href={href('lesson/1.1')} onClick={close} className="button primary">Start learning <ArrowRight size={18}/></a></div>
    </div>
  </dialog>
}
