import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion'
import {Audio} from '@remotion/media'
import {Brand, Change, Courses, Question} from './Titles'
import {Choose, Editor, Sketch} from './Lesson'
import {ink,kf} from '../lib'

const scenes:[number,React.ReactNode][]=[
  [0,<Brand/>],[105,<Choose/>],[210,<Question/>],[300,<Sketch/>],
  [495,<Editor/>],[600,<Change/>],[675,<Editor edit/>],[825,<Courses/>],[945,<Brand end/>],
]
export const lengthFrames=1080
function Cut({duration,last,children}:{duration:number,last:boolean,children:React.ReactNode}){
  const f=useCurrentFrame()
  const enter=kf(f,[0,10],[1,0])
  const exit=last?0:kf(f,[duration-8,duration],[0,1])
  return <AbsoluteFill style={{opacity:1-enter-exit,filter:enter+exit?`blur(${14*(enter+exit)}px)`:undefined,
    transform:`translateY(${65*(enter-exit)}px) scale(${1-.045*enter+.045*exit})`}}>{children}</AbsoluteFill>
}
const cues:[string,number,number[]][]=[
  ['mouse-click',.64,[191,327,371,420,531,700,760]],
  ['switch',.34,[19,53,220,227,234,241,248,255,617,723,963]],
  ['page-turn',.27,[295,489,669]],
  ['whoosh',.17,[99,205,595,819,857,907,939]],
  ['ding',.43,[540,767,979]],
]
export function Film(){
  return <AbsoluteFill style={{background:'#fffdf8',color:ink,fontFamily:'Georgia, serif'}}>
    <Audio src={staticFile('sfx/bed.wav')} volume={f=>kf(f,[0,12,1010,1079],[0,1,1,0])}/>
    {cues.flatMap(([sound,volume,times])=>times.map(t=>
      <Sequence key={sound+t} from={t}><Audio src={staticFile('sfx/'+sound+'.wav')} volume={volume}/></Sequence>))}
    {scenes.map(([start,scene],i)=>{
      const duration=(scenes[i+1]?.[0]??lengthFrames)-start
      return <Sequence key={start} from={start} durationInFrames={duration+8}>
        <Cut duration={duration+8} last={i===scenes.length-1}>{scene}</Cut>
      </Sequence>
    })}
  </AbsoluteFill>
}
