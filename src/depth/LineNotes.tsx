import {useLayoutEffect,useRef,useState} from 'react'
import {ArrowDown,ArrowRight,BookOpen,ChevronDown,CodeXml,PencilLine,Puzzle,X} from 'lucide-react'
import Editor from '../Editor'
import type {Entry} from '../syllabus'
import {useProgress} from '../progress'
import {Words} from '../Sketch'
import type {Frame} from './lineGuide'
import {puzzleParts,type Rows,type prepare} from './noteTools'
import {Rebuild} from './Rebuild'
import {reasonFor} from './reasons'
import './lineNotes.css'
import {Labels} from '../Labels'

type NotePosition={name?:string,line?:number}

function SourceLine({row,name}:{row:Rows[number],name?:string}){
  const hits=row.marks.filter(hit=>hit.word===name)
  let end=0
  return <code>{hits.map(hit=>{
    const before=row.text.slice(end,hit.from)
    end=hit.to
    return <span key={hit.from}>{before}<mark>{hit.word}</mark></span>
  })}{row.text.slice(end)}</code>
}

function LineNote({row,frame,lesson,name}:{row:Rows[number],frame:Frame,lesson:Entry,name?:string}){
  const {language}=useProgress()
  const [building,build]=useState(false)
  const [editing,edit]=useState<boolean>()
  const {line,note:[caption,label,value]}=frame
  const [why,change]=reasonFor(lesson,language,line)
  const pieces=puzzleParts(row.text,row.starts)
  const title='Line '+line
  return <article className="line-note" data-note={line} aria-label={title} tabIndex={-1}>
    <div className="line-heading">
      <h3>{title}</h3>
      <span>{label}</span><ArrowRight size={15}/><code>{value}</code>
    </div>
    {!building && <div className="source-strip"><SourceLine row={row} name={name}/></div>}
    {building?<Rebuild parts={pieces} clue={caption}/>:<>
      <p><Words text={caption}/></p>
      <p><Words text={why}/></p>
      <div className="line-change">
        <h4>What if?</h4>
        <p><Words text={change}/></p>
      </div>
    </>}
    {/* Rebuild comes first: "Try this change" hides while rebuilding, and nothing before it may move. */}
    <div className="line-tools">
      {pieces.length>0 && <button className="line-action" aria-label={(building?'Show original line ':'Rebuild line ')+line}
        aria-expanded={building} onClick={e=>{
          const host=e.currentTarget.closest('article')!
          build(!building)
          requestAnimationFrame(()=>{host.focus({preventScroll:true});host.scrollIntoView({block:'start'})})
        }}>
        {building?<BookOpen size={16}/>:<Puzzle size={16}/>}
        <Labels current={building?'Back to the notes':'Rebuild the line'} all={['Rebuild the line','Back to the notes']}/>
      </button>}
      {!building && <button className="line-action" aria-label={(editing?'Close editor for line ':'Try editing line ')+line}
        aria-expanded={!!editing} onClick={()=>edit(!editing)}>
        {editing?<X size={17}/>:<CodeXml size={17}/>}
        <Labels current={editing?'Close editor':'Try this change'} all={['Try this change','Close editor']}/>
      </button>}
    </div>
    {editing!==undefined && <div hidden={!editing||building} className="line-editor">
      <p>Experiment in this copy. Start on line {line}, then press <b>Run</b> to check your prediction.</p>
      <Editor lesson={lesson} startLine={line}/>
    </div>}
  </article>
}

export function LineNotes({lesson,data,position,move}:{
  lesson:Entry,data:ReturnType<typeof prepare>,position:NotePosition,move:(to:NotePosition)=>void
}){
  const {language}=useProgress()
  const {lines,frames,names}=data
  const section=useRef<HTMLElement>(null)
  const [showSetup,toggleSetup]=useState(false)
  const name=position.name
  const matches=names.find(([key])=>key===name)?.[1]
  // Let returning learners skip the familiar package and import boilerplate.
  const setupEnd=language==='go' && lesson.chapter>0?
    lines.findIndex(row=>row.text.trim().startsWith('import '))+1:0
  const start=setupEnd && lines[setupEnd-1].text.trim()==='import ('?
    lines.findIndex(row=>row.text.trim()===')')+1:setupEnd
  const expanded=showSetup || (!!position.line && position.line<=start)
  useLayoutEffect(()=>{
    if(!position.line)return
    const target=section.current?.querySelector<HTMLElement>('[data-note="'+position.line+'"]')
    target?.focus({preventScroll:true})
    target?.scrollIntoView({block:'start'})
  },[position])
  return <section ref={section} id="notes" tabIndex={-1} aria-label="Line notes">
    <div className="ink-note"><PencilLine/>At your own pace</div>
    <h2>Why each line matters</h2>
    <p>{names.length?'Pick a name to see where it appears. Read the matching lines together, then try changing one.':'Read what each line does, then try a change or put the pieces back in order.'}</p>
    {names.length>0 && <div className="follow-name" role="group" aria-label="Follow a name">
      <button aria-pressed={!name} onClick={()=>move({})}>All lines</button>
      {names.map(([word,hits])=><button key={word} aria-pressed={name===word}
        onClick={()=>move(name===word?{}:{name:word})}><code>{word}</code> <small>{hits.size}</small></button>)}
    </div>}
    <div className="note-index" role="status">
      {matches?<span>Showing <b>{name}</b> on lines {[...matches].join(', ')}</span>:<span>{frames.length} lines explained</span>}
      <button onClick={()=>document.getElementById('compare')?.scrollIntoView({block:'start'})}>Skip to experiment <ArrowDown size={14}/></button>
    </div>
    {!!start && !matches && <button className="show-setup" aria-expanded={expanded} onClick={()=>{
      move({});toggleSetup(!expanded)
    }}>Lines 1–{start} · Package and imports <ChevronDown size={17}/></button>}
    {frames.map(frame=><div key={frame.line} hidden={matches?!matches.has(frame.line):frame.line<=start&&!expanded}>
      <LineNote lesson={lesson} row={lines[frame.line-1]} frame={frame} name={name}/>
    </div>)}
    <div className="note-end">
      <button className="line-action" onClick={()=>{
        move({})
        section.current?.scrollIntoView({block:'start'})
      }}>{matches?'Show all lines':'Back to line notes'}</button>
      <button className="line-action" onClick={()=>document.getElementById('lines')?.scrollIntoView({block:'start'})}>Back to walkthrough <ArrowRight size={16}/></button>
    </div>
  </section>
}
