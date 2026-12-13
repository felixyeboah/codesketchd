import {useLayoutEffect, useMemo, useRef, useState} from 'react'
import {highlightCode, classHighlighter} from '@lezer/highlight'
import {goLanguage} from '@codemirror/lang-go'
import {rustLanguage} from '@codemirror/lang-rust'
import {ArrowDown, ArrowRight, ChevronLeft, ChevronRight, ListOrdered, Pause, Play, RotateCcw, Route, Search} from 'lucide-react'
import {useProgress} from '../progress'
import {Words} from '../Sketch'
import {termPositions} from '../termPositions'
import type {Entry,Language} from '../course'
import {guide, type Frame} from './lineGuide'
import {traces} from './traces'
import {linesGoFirst} from './linesGoFirst'
import {linesGoLast} from './linesGoLast'
import {linesRust} from './linesRust'
import {usePlayback} from './usePlayback'
import './walkthrough.css'

function prepare(lesson:Entry,language:Language){
  const notes=language==='rust'?linesRust:lesson.chapter<8?linesGoFirst:linesGoLast
  const frames=guide(lesson,language,notes)
  const code=lesson.code
  const parser=language==='rust'?rustLanguage.parser:goLanguage.parser
  const rows:{text:string,style:string}[][]=[[]]
  highlightCode(code,parser.parse(code),classHighlighter,(text,style)=>rows.at(-1)!.push({text,style}),()=>rows.push([]))
  const positions=termPositions(code,language)
  let offset=0
  const lines=code.split('\n').map((text,i)=>{
    const from=offset
    offset+=text.length+1
    const terms=[...positions].flatMap(([word,hits])=>{
      const spans=hits.flat().filter(p=>p.from>=from && p.from<offset)
        .map(p=>({from:p.from-from,to:p.to-from}))
      return spans.length?[{word,spans}]:[]
    }).sort((a,b)=>a.spans[0].from-b.spans[0].from)
    return {text,terms,parts:rows[i],line:i+1}
  })
  return {frames,lines,trace:traces[language+'/'+lesson.id]}
}

export default function Walkthrough({lesson}:{lesson:Entry}){
  const {language}=useProgress()
  const data=useMemo(()=>prepare(lesson,language),[lesson,language])
  const [follow,setFollow]=useState(!!data.trace)
  const [start,setStart]=useState<number>()
  function mode(trace:boolean,line?:number){
    setStart(line===undefined?undefined:data.frames.findIndex(frame=>frame.line===line))
    setFollow(trace)
  }
  return <section id="lines" tabIndex={-1} aria-label="Line by line">
    <div className="walk-head">
      <h3>Line by line</h3>
      {data.trace && <div className="walk-modes">
        <button aria-pressed={follow} onClick={()=>mode(true)}><Route size={16}/>Follow the run</button>
        <button aria-pressed={!follow} onClick={()=>mode(false)}><ListOrdered size={16}/>Read in order</button>
      </div>}
    </div>
    <p className="walk-help">{follow?'Follow the calls in the original example. Tap any line to pause and explore it.':'Tap any line of the original program to pause and explore it.'}</p>
    <Film key={String(follow)} lines={data.lines} frames={follow?data.trace:data.frames} start={start} readLine={n=>mode(false,n)}/>
  </section>
}

type Rows=ReturnType<typeof prepare>['lines']

function LineDetails({row}:{row:Rows[number]}){
  const course=useProgress()
  const [chosen,select]=useState(row.terms[0])
  let end=0
  return <div className="walk-details">
    <code>{chosen.spans.map(span=>{
      const before=row.text.slice(end,span.from)
      end=span.to
      return <span key={span.from}>{before}<mark>{row.text.slice(span.from,end)}</mark></span>
    })}{row.text.slice(end)}</code>
    <div className="terms" role="group" aria-label={'Terms on line '+row.line}>
      {row.terms.map(item=><button key={item.word} aria-pressed={item===chosen}
        data-color={Object.hasOwn(course.symbols,item.word)?'lilac':'sky'} onClick={()=>select(item)}>
        <code>{item.word}</code>
      </button>)}
    </div>
    <p role="status"><strong>{chosen.word}</strong> · {course.terms.get(chosen.word)}</p>
  </div>
}

function Film({lines,frames,start,readLine}:{lines:Rows,frames:Frame[],start?:number,readLine:(line:number)=>void}){
  const {file,mascot}=useProgress()
  const {frame,panel,index,playing,progress,seek,finished,toggle,speed,setSpeed,pause}=usePlayback(frames,start)
  const [details,expand]=useState(false)
  const listing=useRef<HTMLDivElement>(null)
  const {line,note:[,label,value]}=frame
  const words=lines[line-1].terms
  const PlayIcon=finished?RotateCcw:playing?Pause:Play
  const action=finished?'Replay':playing?'Pause':'Play'
  // Scroll the listing alone. Page position belongs to the reader.
  useLayoutEffect(()=>{
    const host=listing.current!
    const reveal=()=>{
      const active=host.querySelector<HTMLElement>('[aria-current]')!
      const top=active.offsetTop
      const bottom=top+active.offsetHeight
      if(top<host.scrollTop+6 || bottom>host.scrollTop+host.clientHeight-6)
        host.scrollTop=top-(host.clientHeight-active.offsetHeight)/2
    }
    reveal()
    const resize=new ResizeObserver(reveal)
    resize.observe(host)
    return ()=>resize.disconnect()
  },[line])
  return <div className="walk-shell">
    <div className="walk-film" ref={panel}>
      <div className="walk-caption">
        <div className="walk-title">
          <img src={mascot} alt=""/>
          <strong>Line {line}</strong>
          <span>{file}</span>
          <span className="walk-count">{index+1} / {frames.length}</span>
        </div>
        <div className="walk-story" aria-live={playing?'off':'polite'}>
          {frames.map((f,i)=><p key={i} aria-hidden={index!==i}><Words text={f.note[0]}/></p>)}
        </div>
      </div>
      <div className="walk-stage dotted">
        <div className="walk-code" ref={listing} role="group" aria-label="Original program"
          onKeyDown={e=>{
            if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return
            e.preventDefault()
            const to=Math.min(frames.length-1,Math.max(0,index+(e.key==='ArrowDown'?1:-1)))
            seek(to)
            listing.current?.querySelector<HTMLButtonElement>('[data-line="'+frames[to].line+'"]')?.focus({preventScroll:true})
          }}>
          {lines.map(row=>{
            if(!row.text.trim())return <div key={row.line} className="walk-blank"/>
            const active=line===row.line
            const target=active?index:frames.findIndex(f=>f.line===row.line)
            return <button key={row.line} data-line={row.line} aria-label={'Line '+row.line+', '+row.text.trim()}
              aria-current={active?'step':undefined} tabIndex={active?0:-1}
              onClick={()=>target<0?readLine(row.line):seek(target)}>
              <span>{row.line}</span>
              <code>{row.parts.map(({style,text},i)=><span key={i} className={style}>{text}</span>)}</code>
            </button>
          })}
        </div>
        <div className="walk-effect">
          <ArrowRight className="across" size={22}/><ArrowDown className="down" size={20}/>
          <div key={index} className="walk-value">
            <span>{label}</span>
            <code>{value}</code>
          </div>
        </div>
      </div>
      <div className="walk-controls">
        <button className="walk-play" aria-label={action+' walkthrough'} title={action} onClick={()=>{expand(false);toggle()}}>
          <PlayIcon size={17} fill={finished?'none':'currentColor'}/>
        </button>
        <div className="walk-track">
          <div style={{maskSize:100/frames.length+'% 100%'}}><span ref={progress}/></div>
          <input type="range" min={0} max={frames.length-1} value={index} aria-label="Walkthrough step"
            aria-valuetext={'Step '+(index+1)+' of '+frames.length+', line '+line}
            onChange={event=>seek(event.currentTarget.valueAsNumber)}/>
        </div>
        <button className="walk-speed" title="Change playback speed" aria-label={'Playback speed '+speed+' times'}
          onClick={()=>setSpeed(speed===1?1.5:speed===1.5?2:speed===2?.75:1)}>{speed}×</button>
        <button aria-label="Previous line step" disabled={!index} onClick={()=>seek(index-1)}><ChevronLeft size={21}/></button>
        <button aria-label="Next line step" disabled={index===frames.length-1} onClick={()=>seek(index+1)}><ChevronRight size={21}/></button>
      </div>
    </div>
    {words.length>0 && <button className="walk-unpack" aria-expanded={details} onClick={()=>{pause();expand(!details)}}>
      <Search size={16}/>{details?'Hide details':'Unpack line '+line}
    </button>}
    {details && words.length>0 && <LineDetails key={line} row={lines[line-1]}/>}
  </div>
}
