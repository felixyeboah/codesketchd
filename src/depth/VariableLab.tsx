import {useMemo} from 'react'
import {ChevronLeft,ChevronRight,Pause,Play,RotateCcw} from 'lucide-react'
import {useProgress} from '../progress'
import Editor from '../Editor'
import {Words} from '../Sketch'
import {Repair} from './Repair'
import {variableStories} from './variables'
import {usePlayback} from './usePlayback'
import type {Frame} from './lineGuide'
import './variables.css'

function Scoreboard(){
  const {language}=useProgress()
  const web=language==='html-css'
  const {name,start,initial,update}=variableStories[language]
  const frames=useMemo<Frame[]>(()=>web?[
    {line:1,note:['Start with `<article class="card">`. The browser attaches one class name.',name,'card']},
    {line:2,note:['Keep `card` so the element keeps its base padding, border and shadow.','Keep','card']},
    {line:2,note:['Add a space and a second class name `featured` inside the same quotes.','Add','+ featured']},
    {line:2,note:['Now both `.card` and `.featured` CSS rules apply to this element!','Applied','card featured']},
  ]:[
    {line:1,note:['Start with `'+name+'` at '+start+'. The update has yet to run.',name,String(start)]},
    {line:2,note:['Read the right side first. Look up `'+name+'` and find '+start+'.','Look up',String(start)]},
    {line:2,note:['Add one. The new result is ready, but the old count is still '+start+'.','Calculate',start+' + 1']},
    {line:2,note:['Assign the result. The next time we read `'+name+'` we get '+(start+1)+'.','Update',String(start+1)]},
  ],[web,name,start])
  const {panel,frame,index,seek,progress,playing,toggle,finished,cycleSpeed,speed}=usePlayback(frames)
  const Icon=finished?RotateCcw:playing?Pause:Play
  const split=update.indexOf('=')+1
  const shown=web?(index===3?'card + featured':'card'):String(index===3?start+1:start)
  return <div className="scoreboard" ref={panel}>
    <p aria-live={playing?'off':'polite'}><Words text={frame.note[0]}/></p>
    <div className="dotted">
      <svg viewBox="0 0 222 166" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" role="img" aria-label={name+' = '+shown}>
        <text x="104" y="37">{name}</text>
        <path d="M45 51 Q118 49 164 53 L162 128 Q101 125 44 128 Z" fill="var(--surface)"/>
        <path d="M43 131L124 130M48 48L99 47M166 81L166 126" strokeWidth="1"/>
        <text key={index===3?'after':'before'} className="tally" x="104" y="105" style={web?{fontSize:index===3?'18px':'26px'}:undefined}>{shown}</text>
        {index===1 && <path d="M129 90q34 9 70-28m-15 2 16-4-3 16" stroke="var(--blue-text)"/>}
        {index===2 && <g transform="rotate(-8 172 44)"><circle cx="172" cy="44" r="25" fill="var(--yellow)" stroke="var(--dark)"/><text x="172" y="52" style={{fill:'var(--dark)',fontSize:web?'14px':undefined}}>{web?'+cls':'+1'}</text></g>}
        {index===3 && <path d="m180 77 18-7m-15 20 24 3m-28 10 12 9M31 77 15 72m12 17-17 4" stroke="var(--blue-text)"/>}
      </svg>
      <div>
        <button onClick={()=>seek(0)}><code><mark className={index===0?'on':''}>{initial}</mark></code></button>
        <button onClick={()=>seek(index===1||index===2?index+1:1)}><code><mark className={index===3?'on':''}>{update.slice(0,split)}</mark>{web?'':' '}<mark className={index===1||index===2?'on':''}>{!web && index===2?frame.note[2]+(language==='rust'?';':''):update.slice(split).trim()}</mark></code></button>
      </div>
    </div>
    <div className="player">
      <button className="round" aria-label={finished?'Replay assignment':playing?'Pause assignment':'Play assignment'} onClick={toggle}><Icon size={16}/></button>
      <div className="score-steps"><span ref={progress}/>{frames.map((_,i)=><button key={i} aria-label={'Assignment step '+(i+1)} onClick={()=>seek(i)}/>)}</div>
      <button className="speed" onClick={cycleSpeed} aria-label={`Change assignment speed, currently ${speed}×`}>{speed}×</button>
      <button disabled={index===0} aria-label="Previous assignment step" onClick={()=>seek(index-1)}><ChevronLeft size={19}/></button>
      <button disabled={index===3} aria-label="Next assignment step" onClick={()=>seek(index+1)}><ChevronRight size={19}/></button>
    </div>
  </div>
}

export function VariableLab(){
  const {language}=useProgress()
  const s=variableStories[language]
  return <section className="variable-lab" id="variables" tabIndex={-1}>
    <h2><span>{s.heading}</span></h2>
    <p><Words text={s.intro}/></p>
    <Repair broken={s.broken} fixed={s.fixed} cause={s.cause}/>
    <p><Words text={s.lesson}/></p>
    <h2><span>{language==='html-css'?'One tag, two reusable classes':'One update, three little jobs'}</span></h2>
    <p>{language==='html-css'?'Keep the base class, add a modifier inside the same quotes, and both CSS rules layer cleanly.':'Read, calculate, assign. Follow the highlight from right to left, or tap the second line to take one step at a time.'}</p>
    <Scoreboard/>
    <h2><span>{s.typeTitle}</span></h2>
    <p><Words text={s.typeIntro}/></p>
    <Editor lesson={s.types}/>
    <p><Words text={s.typeWhy}/></p>
    <h2><span>{s.nameTitle}</span></h2>
    <p><Words text={s.nameIntro}/></p>
    <Editor lesson={s.names}/>
    <p><Words text={s.nameWhy}/></p>
    <h2><span>{s.lastTitle}</span></h2>
    <p><Words text={s.lastIntro}/></p>
    <Editor lesson={s.last}/>
    <p><Words text={s.takeaway}/></p>
  </section>
}
