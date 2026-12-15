import {useEffect, useRef, useState} from 'react'
import type {Frame} from './lineGuide'
import {useBeforePaint} from '../browserState'

const motion='(prefers-reduced-motion: reduce)'
export const speeds=[1.25,1.5,2,0.75,1]
export function usePlayback(frames:Frame[],start?:number){
  const panel=useRef<HTMLDivElement>(null)
  const progress=useRef<HTMLSpanElement>(null)
  const [index,setIndex]=useState(start??0)
  const [enabled,setEnabled]=useState(start===undefined)
  const [speedIndex,setSpeedIndex]=useState(0)
  const speed=speeds[speedIndex]
  const cycleSpeed=()=>setSpeedIndex(i=>(i+1)%speeds.length)
  const [visible,setVisible]=useState(false)
  const [finished,setFinished]=useState(false)
  const [reduced,setReduced]=useState(false)
  useBeforePaint(()=>{ if(matchMedia(motion).matches){ setReduced(true); setEnabled(false) } },[])
  const fraction=useRef(0)
  const playing=enabled && visible && !finished
  const frame=frames[index]
  const duration=Math.max(5400,frame.note[0].split(/\s+/).length*340+1500)
  useEffect(()=>{
    const pref=matchMedia(motion)
    function change(){
      setReduced(pref.matches)
      if(pref.matches)setEnabled(false)
    }
    pref.addEventListener('change',change)
    return ()=>pref.removeEventListener('change',change)
  },[])
  useEffect(()=>{
    const node=panel.current!
    let observer:IntersectionObserver
    let onScreen=false
    const update=()=>setVisible(onScreen && !document.hidden)
    // A short landscape viewport can show only part of the panel at once.
    const measure=()=>{
      observer?.disconnect()
      const threshold=Math.min(.66,Math.max(.1,(innerHeight-60)*.8/node.offsetHeight))
      observer=new IntersectionObserver(([entry])=>{
        onScreen=entry.intersectionRatio>=threshold
        update()
      }, {threshold,rootMargin:'-56px 0px 0px'})
      observer.observe(node)
    }
    const resize=new ResizeObserver(measure)
    resize.observe(node)
    window.addEventListener('resize',measure)
    document.addEventListener('visibilitychange',update)
    return ()=>{
      resize.disconnect()
      observer?.disconnect()
      window.removeEventListener('resize',measure)
      document.removeEventListener('visibilitychange',update)
    }
  },[])
  useEffect(()=>{
    const draw=()=>{
      if(progress.current)progress.current.style.transform='scaleX('+((index+(reduced?1:fraction.current))/frames.length)+')'
    }
    draw()
    if(!playing)return
    let previous=performance.now(), raf=0
    const tick=(now:number)=>{
      fraction.current=Math.min(1,fraction.current+Math.max(0,now-previous)*speed/duration)
      previous=now
      if(!reduced)draw()
      if(fraction.current<1)raf=requestAnimationFrame(tick)
      else if(index+1<frames.length){
        fraction.current=0
        setIndex(index+1)
      }else setFinished(true)
    }
    raf=requestAnimationFrame(tick)
    return ()=>cancelAnimationFrame(raf)
  },[playing,index,frames.length,duration,speed,reduced])
  function seek(step:number){
    setEnabled(false)
    setFinished(false)
    fraction.current=0
    setIndex(step)
    if(progress.current)progress.current.style.transform='scaleX('+((step+(reduced?1:0))/frames.length)+')'
  }
  function toggle(){
    if(!visible)panel.current?.scrollIntoView({block:"center"})
    if(finished)seek(0)
    setEnabled(!playing)
  }
  return {frame,panel,index,playing,progress,seek,finished,toggle,speed,cycleSpeed,pause:()=>setEnabled(false)}
}
